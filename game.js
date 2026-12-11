(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Wu=0,uh=1,Xu=2;var fh=1,ul=2,zi=3,ts=0,On=1,Pn=2,ss=0,Vs=1,Ss=2,dh=3,ph=4,qu=5,ys=100,Yu=101,Zu=102,Ju=103,Ku=104,$u=200,ju=201,Qu=202,ef=203,ka=204,za=205,tf=206,nf=207,sf=208,rf=209,of=210,af=211,lf=212,cf=213,hf=214,fl=0,dl=1,pl=2,Hs=3,ml=4,gl=5,xl=6,yl=7,qo=0,uf=1,ff=2,rs=0,df=1,pf=2,mf=3,gf=4,xf=5,yf=6,_f=7;var mh=300,er=301,tr=302,_l=303,vl=304,Yo=306,Lr=1e3,xs=1001,Va=1002,ti=1003,vf=1004;var Zo=1005;var ui=1006,bl=1007;var Vi=1008;var mi=1009,gh=1010,xh=1011,jr=1012,Ml=1013,ws=1014,Ci=1015,Ts=1016,Sl=1017,wl=1018,Qr=1020,yh=35902,_h=35899,vh=1021,bh=1022,bi=1023,Dr=1026,eo=1027,Tl=1028,El=1029,Mh=1030,Al=1031;var Cl=1033,Jo=33776,Ko=33777,$o=33778,jo=33779,Rl=35840,Il=35841,Pl=35842,Ll=35843,Dl=36196,Ul=37492,Fl=37496,Nl=37808,Ol=37809,Bl=37810,kl=37811,zl=37812,Vl=37813,Hl=37814,Gl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,Jl=37821,Kl=36492,$l=36494,jl=36495,Ql=36283,ec=36284,tc=36285,nc=36286;var Io=2300,Ha=2301,Oa=2302,th=2400,nh=2401,ih=2402;var bf=3200,Mf=3201;var Qo=0,Sf=1,os="",Zn="srgb",Gs="srgb-linear",Po="linear",jt="srgb";var zs=7680;var sh=519,wf=512,Tf=513,Ef=514,Sh=515,Af=516,Cf=517,Rf=518,If=519,rh=35044;var wh="300 es",Ai=2e3,Lo=2001;var ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,Ga=180/Math.PI;function ea(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function Ld(i,e){return(i%e+e)%e}function Ac(i,e,t){return(1-t)*i+t*e}function bo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let v=Math.sqrt(M),S=Math.atan2(v,p*_);m=Math.sin(m*S)/v,a=Math.sin(a*S)/v}let y=a*_;if(c=c*m+f*y,l=l*m+d*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cc.copy(this).projectOnVector(e),this.sub(Cc)}reflect(e){return this.sub(Cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new V,pu=new fi,St=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],_=s[1],M=s[4],y=s[7],v=s[2],S=s[5],E=s[8];return r[0]=o*x+a*_+c*v,r[3]=o*m+a*M+c*S,r[6]=o*p+a*y+c*E,r[1]=l*x+h*_+u*v,r[4]=l*m+h*M+u*S,r[7]=l*p+h*y+u*E,r[2]=f*x+d*_+g*v,r[5]=f*m+d*M+g*S,r[8]=f*p+d*y+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new St;function Th(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){let i=Ur("canvas");return i.style.display="block",i}var mu={};function Fr(i){i in mu||(mu[i]=!0,console.warn(i))}function Lf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gu=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){let i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===jt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===jt&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:e,whitePoint:n,transfer:Po,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:e,whitePoint:n,transfer:jt,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),i}var Vt=Dd();function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,Wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xr===void 0&&(xr=Ur("canvas")),xr.width=e.width,xr.height=e.height;let s=xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(es(t[n]/255)*255):t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ud=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=ea(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ic(s[o].image)):r.push(Ic(s[o]))}else r=Ic(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fd=0,Pc=new V,Jn=class i extends ns{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xs,s=xs,r=ui,o=Vi,a=bi,c=mi,l=i.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ea(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=mh;Jn.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(d+1)/2,v=(p+1)/2,S=(h+f)/4,E=(u+x)/4,I=(g+m)/4;return M>y&&M>v?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=E/n):y>v?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=I/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=E/r,s=I/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends ns{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Jn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Do=class extends Jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends Jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),pa.subVectors(this.max,Mo),yr.subVectors(e.a,Mo),_r.subVectors(e.b,Mo),vr.subVectors(e.c,Mo),hs.subVectors(_r,yr),us.subVectors(vr,_r),Ns.subVectors(yr,vr);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ns.z,Ns.y,hs.z,0,-hs.x,us.z,0,-us.x,Ns.z,0,-Ns.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ns.y,Ns.x,0];return!Lc(t,yr,_r,vr,pa)||(t=[1,0,0,0,1,0,0,0,1],!Lc(t,yr,_r,vr,pa))?!1:(ma.crossVectors(hs,us),t=[ma.x,ma.y,ma.z],Lc(t,yr,_r,vr,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new V,new V,new V,new V,new V,new V,new V,new V],wi=new V,da=new Oi,yr=new V,_r=new V,vr=new V,hs=new V,us=new V,Ns=new V,Mo=new V,pa=new V,ma=new V,Os=new V;function Lc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Os.fromArray(i,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=e.dot(Os),l=t.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Nd=new Oi,So=new V,Dc=new V,Bi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Dc)),this.expandByPoint(So.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ji=new V,Uc=new V,ga=new V,fs=new V,Fc=new V,xa=new V,Nc=new V,Ws=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Uc.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(Uc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ga),a=fs.dot(this.direction),c=-fs.dot(ga),l=fs.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uc).addScaledVector(ga,f),d}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,s,r){Fc.subVectors(t,e),xa.subVectors(n,e),Nc.crossVectors(Fc,xa);let o=this.direction.dot(Nc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fs.subVectors(this.origin,e);let c=a*this.direction.dot(xa.crossVectors(fs,xa));if(c<0)return null;let l=a*this.direction.dot(Fc.cross(fs));if(l<0||c+l>o)return null;let h=-a*fs.dot(Nc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),o=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Od,e,Bd)}lookAt(e,t,n){let s=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),ds.crossVectors(n,ci),ds.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),ds.crossVectors(n,ci)),ds.normalize(),ya.crossVectors(ci,ds),s[0]=ds.x,s[4]=ya.x,s[8]=ci.x,s[1]=ds.y,s[5]=ya.y,s[9]=ci.y,s[2]=ds.z,s[6]=ya.z,s[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],M=n[7],y=n[11],v=n[15],S=s[0],E=s[4],I=s[8],T=s[12],b=s[1],w=s[5],C=s[9],U=s[13],D=s[2],z=s[6],G=s[10],Z=s[14],F=s[3],W=s[7],re=s[11],Q=s[15];return r[0]=o*S+a*b+c*D+l*F,r[4]=o*E+a*w+c*z+l*W,r[8]=o*I+a*C+c*G+l*re,r[12]=o*T+a*U+c*Z+l*Q,r[1]=h*S+u*b+f*D+d*F,r[5]=h*E+u*w+f*z+d*W,r[9]=h*I+u*C+f*G+d*re,r[13]=h*T+u*U+f*Z+d*Q,r[2]=g*S+x*b+m*D+p*F,r[6]=g*E+x*w+m*z+p*W,r[10]=g*I+x*C+m*G+p*re,r[14]=g*T+x*U+m*Z+p*Q,r[3]=_*S+M*b+y*D+v*F,r[7]=_*E+M*w+y*z+v*W,r[11]=_*I+M*C+y*G+v*re,r[15]=_*T+M*U+y*Z+v*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,M=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,y=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,v=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,S=t*_+n*M+s*y+r*v;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=_*E,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*E,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*E,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*E,e[4]=M*E,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*E,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*E,e[8]=y*E,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*E,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*E,e[12]=v*E,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*E,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*E,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,_=c*l,M=c*h,y=c*u,v=n.x,S=n.y,E=n.z;return s[0]=(1-(x+p))*v,s[1]=(d+y)*v,s[2]=(g-M)*v,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+M)*E,s[9]=(m-_)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),a=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ti.copy(this);let l=1/r,h=1/o,u=1/a;return Ti.elements[0]*=l,Ti.elements[1]*=l,Ti.elements[2]*=l,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,t.setFromRotationMatrix(Ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ai,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Ai)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Lo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ai,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Ai)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Lo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new V,Ti=new Xt,Od=new V(0,0,0),Bd=new V(1,1,1),ds=new V,ya=new V,ci=new V,yu=new Xt,_u=new fi,Rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _u.setFromEuler(this),this.setFromQuaternion(_u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kd=0,vu=new V,Mr=new fi,Ki=new Xt,_a=new V,wo=new V,zd=new V,Vd=new fi,bu=new V(1,0,0),Mu=new V(0,1,0),Su=new V(0,0,1),wu={type:"added"},Hd={type:"removed"},Sr={type:"childadded",child:null},Oc={type:"childremoved",child:null},bn=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Rn,n=new fi,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new St}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(Mu,e)}rotateZ(e){return this.rotateOnAxis(Su,e)}translateOnAxis(e,t){return vu.copy(e).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(Mu,e)}translateZ(e){return this.translateOnAxis(Su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_a.copy(e):_a.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(wo,_a,this.up):Ki.lookAt(_a,wo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Ki),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wu),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hd),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wu),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,zd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,Vd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bn.DEFAULT_UP=new V(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new V,$i=new V,Bc=new V,ji=new V,wr=new V,Tr=new V,Tu=new V,kc=new V,zc=new V,Vc=new V,Hc=new $t,Gc=new $t,Wc=new $t,gs=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ei.subVectors(s,t),$i.subVectors(n,t),Bc.subVectors(e,t);let o=Ei.dot(Ei),a=Ei.dot($i),c=Ei.dot(Bc),l=$i.dot($i),h=$i.dot(Bc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ji.x),c.addScaledVector(o,ji.y),c.addScaledVector(a,ji.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Hc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hc,r.x),o.addScaledVector(Gc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(e,t,n,s){return Ei.subVectors(n,t),$i.subVectors(e,t),Ei.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Ei.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,n),Tr.subVectors(r,n),kc.subVectors(e,n);let c=wr.dot(kc),l=Tr.dot(kc);if(c<=0&&l<=0)return t.copy(n);zc.subVectors(e,s);let h=wr.dot(zc),u=Tr.dot(zc);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(wr,o);Vc.subVectors(e,r);let d=wr.dot(Vc),g=Tr.dot(Vc);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Tr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Tu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Tu,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(wr,o).addScaledVector(Tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},va={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Vt.workingColorSpace){if(e=Ld(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xc(o,r,e+1/3),this.g=Xc(o,r,e),this.b=Xc(o,r,e-1/3)}return Vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zn){let n=Df[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return Vt.workingToColorSpace(Hn.copy(this),e),Math.round(Pt(Hn.r*255,0,255))*65536+Math.round(Pt(Hn.g*255,0,255))*256+Math.round(Pt(Hn.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Vt.workingColorSpace){return Vt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Zn){Vt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,s=Hn.b;return e!==Zn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL(va);let n=Ac(ps.h,va.h,t),s=Ac(ps.s,va.s,t),r=Ac(ps.l,va.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new ft;ft.NAMES=Df;var Gd=0,ni=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=ea(),this.name="",this.type="Material",this.blending=Vs,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=za,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ka&&(n.blendSrc=this.blendSrc),this.blendDst!==za&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dt=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mn=new V,ba=new yt,Wd=0,Nn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rh,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ei(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bo(t,this.array)),t}setX(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bo(t,this.array)),t}setY(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bo(t,this.array)),t}setW(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),n=ei(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),n=ei(n,this.array),s=ei(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),n=ei(n,this.array),s=ei(s,this.array),r=ei(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rh&&(e.usage=this.usage),e}};var Uo=class extends Nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fo=class extends Nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qt=class extends Nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xd=0,_i=new Xt,qc=new bn,Er=new V,hi=new Oi,To=new Oi,Cn=new V,yn=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Th(e)?Fo:Uo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(hi.min,To.min),hi.expandByPoint(Cn),Cn.addVectors(hi.max,To.max),hi.expandByPoint(Cn)):(hi.expandByPoint(To.min),hi.expandByPoint(To.max))}hi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Cn.fromBufferAttribute(a,l),c&&(Er.fromBufferAttribute(e,l),Cn.add(Er)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new V,c[I]=new V;let l=new V,h=new V,u=new V,f=new yt,d=new yt,g=new yt,x=new V,m=new V;function p(I,T,b){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(w),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(w),a[I].add(x),a[T].add(x),a[b].add(x),c[I].add(m),c[T].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,T=_.length;I<T;++I){let b=_[I],w=b.start,C=b.count;for(let U=w,D=w+C;U<D;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new V,y=new V,v=new V,S=new V;function E(I){v.fromBufferAttribute(s,I),S.copy(v);let T=a[I];M.copy(T),M.sub(v.multiplyScalar(v.dot(T))).normalize(),y.crossVectors(S,T);let w=y.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,w)}for(let I=0,T=_.length;I<T;++I){let b=_[I],w=b.start,C=b.count;for(let U=w,D=w+C;U<D;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,h=new V,u=new V;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Nn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eu=new Xt,Bs=new Ws,Ma=new Bi,Au=new V,Sa=new V,wa=new V,Ta=new V,Yc=new V,Ea=new V,Cu=new V,Aa=new V,In=class extends bn{constructor(e=new yn,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ea.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Yc.fromBufferAttribute(u,e),o?Ea.addScaledVector(Yc,h):Ea.addScaledVector(Yc.sub(t),h))}t.add(Ea)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(Ma.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Ma,Au)===null||Bs.origin.distanceToSquared(Au)>(e.far-e.near)**2))&&(Eu.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,v=M;y<v;y+=3){let S=a.getX(y),E=a.getX(y+1),I=a.getX(y+2);s=Ca(this,p,e,n,l,h,u,S,E,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Ca(this,o,e,n,l,h,u,_,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,v=M;y<v;y+=3){let S=y,E=y+1,I=y+2;s=Ca(this,p,e,n,l,h,u,S,E,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,M=m+1,y=m+2;s=Ca(this,o,e,n,l,h,u,_,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function qd(i,e,t,n,s,r,o,a){let c;if(e.side===On?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ts,a),c===null)return null;Aa.copy(a),Aa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Aa);return l<t.near||l>t.far?null:{distance:l,point:Aa.clone(),object:i}}function Ca(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Sa),i.getVertexPosition(c,wa),i.getVertexPosition(l,Ta);let h=qd(i,e,t,n,Sa,wa,Ta,Cu);if(h){let u=new V;gs.getBarycoord(Cu,Sa,wa,Ta,u),s&&(h.uv=gs.getInterpolatedAttribute(s,a,c,l,u,new yt)),r&&(h.uv1=gs.getInterpolatedAttribute(r,a,c,l,u,new yt)),o&&(h.normal=gs.getInterpolatedAttribute(o,a,c,l,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new V,materialIndex:0};gs.getNormal(Sa,wa,Ta,f.normal),h.face=f,h.barycoord=u}return h}var _s=class i extends yn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(x,m,p,_,M,y,v,S,E,I,T){let b=y/E,w=v/I,C=y/2,U=v/2,D=S/2,z=E+1,G=I+1,Z=0,F=0,W=new V;for(let re=0;re<G;re++){let Q=re*w-U;for(let pe=0;pe<z;pe++){let de=pe*b-C;W[x]=de*_,W[m]=Q*M,W[p]=D,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(pe/E),u.push(1-re/I),Z+=1}}for(let re=0;re<I;re++)for(let Q=0;Q<E;Q++){let pe=f+Q+z*re,de=f+Q+z*(re+1),Ie=f+(Q+1)+z*(re+1),Re=f+(Q+1)+z*re;c.push(pe,de,Re),c.push(de,Ie,Re),F+=6}a.addGroup(d,F,T),d+=F,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Gn(i){let e={};for(let t=0;t<i.length;t++){let n=nr(i[t]);for(let s in n)e[s]=n[s]}return e}function Yd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}var Uf={clone:nr,merge:Gn},Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=Yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},No=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ms=new V,Ru=new yt,Iu=new yt,Fn=class extends No{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,Ru,Iu),t.subVectors(Iu,Ru)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ar=-90,Cr=1,Ya=class extends bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(Ar,Cr,e,t);s.layers=this.layers,this.add(s);let r=new Fn(Ar,Cr,e,t);r.layers=this.layers,this.add(r);let o=new Fn(Ar,Cr,e,t);o.layers=this.layers,this.add(o);let a=new Fn(Ar,Cr,e,t);a.layers=this.layers,this.add(a);let c=new Fn(Ar,Cr,e,t);c.layers=this.layers,this.add(c);let l=new Fn(Ar,Cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Oo=class extends Jn{constructor(e=[],t=er,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Za=class extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _s(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:ss});r.uniforms.tEquirect.value=t;let o=new In(s,r),a=t.minFilter;return t.minFilter===Vi&&(t.minFilter=ui),new Ya(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Qi=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kd={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ft(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zr=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Vr=class extends Jn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=ti,h=ti,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bo=class extends Nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new Xt,Pu=new Xt,Ra=[],Lu=new Oi,$d=new Xt,Eo=new In,Ao=new Bi,Hr=class extends In{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$d)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Lu.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Lu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Ao.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),e.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Pu.multiplyMatrices(n,Rr),Eo.matrixWorld=Pu,Eo.raycast(e,Ra);for(let o=0,a=Ra.length;o<a;o++){let c=Ra[o];c.instanceId=r,c.object=this,t.push(c)}Ra.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,Tl,Ci));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zc=new V,jd=new V,Qd=new St,Ni=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zc.subVectors(n,t).cross(jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qd.getNormalMatrix(e),s=this.coplanarPoint(Zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new Bi,ep=new yt(.5,.5),Ia=new V,Gr=class{constructor(e=new Ni,t=new Ni,n=new Ni,s=new Ni,r=new Ni,o=new Ni){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],M=r[13],y=r[14],v=r[15];if(s[0].setComponents(l-o,d-h,p-g,v-_).normalize(),s[1].setComponents(l+o,d+h,p+g,v+_).normalize(),s[2].setComponents(l+a,d+u,p+x,v+M).normalize(),s[3].setComponents(l-a,d-u,p-x,v-M).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,v-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,v-y).normalize(),t===Ai)s[5].setComponents(l+c,d+f,p+m,v+y).normalize();else if(t===Lo)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=ep.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ia.x=s.normal.x>0?e.max.x:e.min.x,Ia.y=s.normal.y>0?e.max.y:e.min.y,Ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xs=class extends ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ja=new V,Ka=new V,Du=new Xt,Co=new Ws,Pa=new Bi,Jc=new V,Uu=new V,Wr=class extends bn{constructor(e=new yn,t=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ja.fromBufferAttribute(t,s-1),Ka.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(Ka);e.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,e.ray.intersectsSphere(Pa)===!1)return;Du.copy(s).invert(),Co.copy(e.ray).applyMatrix4(Du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),_=h.getX(x+1),M=La(this,e,Co,c,p,_,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=La(this,e,Co,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=La(this,e,Co,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=La(this,e,Co,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function La(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ja.fromBufferAttribute(a,s),Ka.fromBufferAttribute(a,r),t.distanceSqToSegment(Ja,Ka,Jc,Uu)>n)return;Jc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Jc);if(!(l<e.near||l>e.far))return{distance:l,point:Uu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Fu=new V,Nu=new V,ko=class extends Wr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Fu.fromBufferAttribute(t,s),Nu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fu.distanceTo(Nu);e.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vs=class extends ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ou=new Xt,oh=new Ws,Da=new Bi,Ua=new V,qs=class extends bn{constructor(e=new yn,t=new vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;Ou.copy(s).invert(),oh.copy(e.ray).applyMatrix4(Ou);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Ua.fromBufferAttribute(u,m),Bu(Ua,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ua.fromBufferAttribute(u,g),Bu(Ua,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bu(i,e,t,n,s,r,o){let a=oh.distanceSqToPoint(i);if(a<t){let c=new V;oh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ys=class extends Jn{constructor(e,t,n=ws,s,r,o,a=ti,c=ti,l,h=Dr,u=1){if(h!==Dr&&h!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zo=class extends Jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var vi=class i extends yn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function _(){let y=new V,v=new V,S=0,E=(t-e)/n;for(let I=0;I<=r;I++){let T=[],b=I/r,w=b*(t-e)+e;for(let C=0;C<=s;C++){let U=C/s,D=U*c+a,z=Math.sin(D),G=Math.cos(D);v.x=w*z,v.y=-b*n+m,v.z=w*G,u.push(v.x,v.y,v.z),y.set(z,E,G).normalize(),f.push(y.x,y.y,y.z),d.push(U,1-b),T.push(g++)}x.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){let b=x[T][I],w=x[T+1][I],C=x[T+1][I+1],U=x[T][I+1];(e>0||T!==0)&&(h.push(b,w,U),S+=3),(t>0||T!==r-1)&&(h.push(w,C,U),S+=3)}l.addGroup(p,S,0),p+=S}function M(y){let v=g,S=new yt,E=new V,I=0,T=y===!0?e:t,b=y===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let w=g;for(let C=0;C<=s;C++){let D=C/s*c+a,z=Math.cos(D),G=Math.sin(D);E.x=T*G,E.y=m*b,E.z=T*z,u.push(E.x,E.y,E.z),f.push(0,b,0),S.x=z*.5+.5,S.y=G*.5*b+.5,d.push(S.x,S.y),g++}for(let C=0;C<s;C++){let U=v+C,D=w+C;y===!0?h.push(D,D+1,U):h.push(D+1,D,U),I+=3}l.addGroup(p,I,y===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xr=class i extends vi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vo=class i extends yn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new V,y=new V,v=new V;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],y),d(t[S+2],v),c(M,y,v,_)}function c(_,M,y,v){let S=v+1,E=[];for(let I=0;I<=S;I++){E[I]=[];let T=_.clone().lerp(y,I/S),b=M.clone().lerp(y,I/S),w=S-I;for(let C=0;C<=w;C++)C===0&&I===S?E[I][C]=T:E[I][C]=T.clone().lerp(b,C/w)}for(let I=0;I<S;I++)for(let T=0;T<2*(S-I)-1;T++){let b=Math.floor(T/2);T%2===0?(f(E[I][b+1]),f(E[I+1][b]),f(E[I][b])):(f(E[I][b+1]),f(E[I+1][b+1]),f(E[I+1][b]))}}function l(_){let M=new V;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new V;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,v=p(_)/Math.PI+.5;o.push(y,1-v)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],v=o[_+4],S=Math.max(M,y,v),E=Math.min(M,y,v);S>.9&&E<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),v<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let _=new V,M=new V,y=new V,v=new V,S=new yt,E=new yt,I=new yt;for(let T=0,b=0;T<r.length;T+=9,b+=6){_.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),S.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),v.copy(_).add(M).add(y).divideScalar(3);let w=m(v);x(S,b+0,_,w),x(E,b+2,M,w),x(I,b+4,y,w)}}function x(_,M,y,v){v<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=v/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var $a=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new yt:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],o=[],a=new V,c=new Xt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Pt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Pt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Ah(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Fa=new V,Kc=new Ah,$c=new Ah,jc=new Ah,qr=class extends $a{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Fa.subVectors(s[0],s[1]).add(s[0]),l=Fa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Kc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),$c.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),jc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),$c.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),jc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Kc.calc(c),$c.calc(c),jc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Zs=class i extends Vo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Js=class i extends Vo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ii=class i extends yn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*f-o;for(let M=0;M<l;M++){let y=M*u-r;g.push(y,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let M=_+l*p,y=_+l*(p+1),v=_+1+l*(p+1),S=_+1+l*p;d.push(M,y,S),d.push(y,v,S)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ki=class i extends yn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new V,f=new V,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],M=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let v=0;v<=t;v++){let S=v/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(S+y,1-M),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let M=h[p][_+1],y=h[p][_],v=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&d.push(M,y,S),(p!==n-1||c<Math.PI)&&d.push(y,v,S)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ks=class i extends yn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new V,u=new V,f=new V;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $n=class extends ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ho=class extends $n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Yr=class extends ni{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ft(16777215),this.specular=new ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $s=class extends ni{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ja=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Na(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var js=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},el=class extends js{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nh:r=e,a=2*t-n;break;case ih:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nh:o=e,c=2*n-t;break;case ih:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let v=0;v!==a;++v)r[v]=p*o[h+v]+_*o[l+v]+M*o[c+v]+y*o[u+v];return r}},tl=class extends js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},nl=class extends js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Na(t,this.TimeBufferType),this.values=Na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Na(e.times,Array),values:Na(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new el(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Io:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&tp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Ha;var bs=class extends pi{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Io;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)fi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Go=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends pi{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Io;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};ol.prototype.ValueTypeName="vector";var Ba={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},al=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ff=new al,Zr=class{constructor(e){this.manager=e!==void 0?e:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=new WeakMap,ll=class extends Zr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ba.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ir.get(o);u===void 0&&(u=[],Ir.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Ur("img");function c(){h(),t&&t(this);let u=Ir.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ir.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Ba.remove(`image:${e}`);let f=Ir.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ba.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Wo=class extends Zr{constructor(e){super(e)}load(e,t,n,s){let r=new Jn,o=new ll(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Jr=class extends bn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Kr=class extends Jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Qc=new Xt,ku=new V,zu=new V,cl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(ku),zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zu),t.updateMatrixWorld(),Qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Vu=new Xt,Ro=new V,eh=new V,ah=class extends cl{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ro.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ro),eh.copy(n.position),eh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(eh),n.updateMatrixWorld(),s.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Vu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vu,n.coordinateSystem,n.reversedDepth)}},is=class extends Jr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qs=class extends No{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lh=class extends cl{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hl=class extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ch="\\[\\]\\.:\\/",np=new RegExp("["+Ch+"]","g"),Rh="[^"+Ch+"]",ip="[^"+Ch.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",Rh),rp=/(WCOD+)?/.source.replace("WCOD",ip),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),lp=new RegExp("^"+sp+rp+op+ap+"$"),cp=["material","materials","bones","map"],ch=class{constructor(e,t,n){let s=n||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ln=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(np,"")}static parseTrackName(e){let t=lp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=ch;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zy=new Float32Array(1);var Hu=new Xt,Xo=class{constructor(e,t,n=0,s=1/0){this.ray=new Ws(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(e,t=!0,n=[]){return hh(e,this,n,t),n.sort(Gu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)hh(e[s],this,n,t);return n.sort(Gu),n}};function Gu(i,e){return i.distance-e.distance}function hh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)hh(r[o],e,t,!0)}}function Ih(i,e,t,n){let s=hp(n);switch(t){case vh:return i*e;case Tl:return i*e/s.components*s.byteLength;case El:return i*e/s.components*s.byteLength;case Mh:return i*e*2/s.components*s.byteLength;case Al:return i*e*2/s.components*s.byteLength;case bh:return i*e*3/s.components*s.byteLength;case bi:return i*e*4/s.components*s.byteLength;case Cl:return i*e*4/s.components*s.byteLength;case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $o:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:case Ll:return Math.max(i,16)*Math.max(e,8)/4;case Rl:case Pl:return Math.max(i,8)*Math.max(e,8)/2;case Dl:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kl:case $l:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ql:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tc:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hp(i){switch(i){case mi:case gh:return{byteLength:1,components:1};case jr:case xh:case Ts:return{byteLength:2,components:1};case Sl:case wl:return{byteLength:2,components:4};case ws:case Ml:case Ci:return{byteLength:4,components:1};case yh:case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fp(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_p=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Np=`#define PI 3.141592653589793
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
} // validated`,Op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h0=`PhysicalMaterial material;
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
#endif`,u0=`struct PhysicalMaterial {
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
}`,f0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
}`,vm=`#define DISTANCE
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
}`,bm=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Fm=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,km=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:dp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:xp,alphatest_pars_fragment:yp,aomap_fragment:_p,aomap_pars_fragment:vp,batching_pars_vertex:bp,batching_vertex:Mp,begin_vertex:Sp,beginnormal_vertex:wp,bsdfs:Tp,iridescence_fragment:Ep,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Pp,color_fragment:Lp,color_pars_fragment:Dp,color_pars_vertex:Up,color_vertex:Fp,common:Np,cube_uv_reflection_fragment:Op,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:zp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Hp,colorspace_fragment:Gp,colorspace_pars_fragment:Wp,envmap_fragment:Xp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Yp,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:r0,envmap_vertex:Jp,fog_vertex:Kp,fog_pars_vertex:$p,fog_fragment:jp,fog_pars_fragment:Qp,gradientmap_pars_fragment:e0,lightmap_pars_fragment:t0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:s0,lights_toon_fragment:o0,lights_toon_pars_fragment:a0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:h0,lights_physical_pars_fragment:u0,lights_fragment_begin:f0,lights_fragment_maps:d0,lights_fragment_end:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:y0,map_fragment:_0,map_pars_fragment:v0,map_particle_fragment:b0,map_particle_pars_fragment:M0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:w0,morphinstance_vertex:T0,morphcolor_vertex:E0,morphnormal_vertex:A0,morphtarget_pars_vertex:C0,morphtarget_vertex:R0,normal_fragment_begin:I0,normal_fragment_maps:P0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:U0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:k0,opaque_fragment:z0,packing:V0,premultiplied_alpha_fragment:H0,project_vertex:G0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:J0,shadowmap_vertex:K0,shadowmask_pars_fragment:$0,skinbase_vertex:j0,skinning_pars_vertex:Q0,skinning_vertex:em,skinnormal_vertex:tm,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:om,transmission_pars_fragment:am,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:fm,background_frag:dm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:xm,depth_vert:ym,depth_frag:_m,distanceRGBA_vert:vm,distanceRGBA_frag:bm,equirect_vert:Mm,equirect_frag:Sm,linedashed_vert:wm,linedashed_frag:Tm,meshbasic_vert:Em,meshbasic_frag:Am,meshlambert_vert:Cm,meshlambert_frag:Rm,meshmatcap_vert:Im,meshmatcap_frag:Pm,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Um,meshphong_frag:Fm,meshphysical_vert:Nm,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:km,points_vert:zm,points_frag:Vm,shadow_vert:Hm,shadow_frag:Gm,sprite_vert:Wm,sprite_frag:Xm},De={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Hi={basic:{uniforms:Gn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Gn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ft(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Gn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Gn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Gn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new ft(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Gn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Gn([De.points,De.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Gn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Gn([De.common,De.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Gn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Gn([De.sprite,De.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:Gn([De.common,De.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:Gn([De.lights,De.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Hi.physical={uniforms:Gn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var ic={r:0,b:0,g:0},ir=new Rn,qm=new Xt;function Ym(i,e,t,n,s,r,o){let a=new ft(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function x(M){let y=!1,v=g(M);v===null?p(a,c):v&&v.isColor&&(p(v,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let v=g(y);v&&(v.isCubeTexture||v.mapping===Yo)?(h===void 0&&(h=new In(new _s(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:nr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ir.copy(y.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(ir)),h.material.toneMapped=Vt.getTransfer(v.colorSpace)!==jt,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new In(new ii(2,2),new Kn({name:"BackgroundMaterial",uniforms:nr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(v.colorSpace)!==jt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(ic,Eh(i)),n.buffers.color.setClear(ic.r,ic.g,ic.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m,dispose:_}}function Zm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,w,C,U,D){let z=!1,G=u(U,C,w);r!==G&&(r=G,l(r.object)),z=d(b,U,C,D),z&&g(b,U,C,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(b,w,C,U),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,w,C){let U=C.wireframe===!0,D=n[b.id];D===void 0&&(D={},n[b.id]=D);let z=D[w.id];z===void 0&&(z={},D[w.id]=z);let G=z[U];return G===void 0&&(G=f(c()),z[U]=G),G}function f(b){let w=[],C=[],U=[];for(let D=0;D<t;D++)w[D]=0,C[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:C,attributeDivisors:U,object:b,attributes:{},index:null}}function d(b,w,C,U){let D=r.attributes,z=w.attributes,G=0,Z=C.getAttributes();for(let F in Z)if(Z[F].location>=0){let re=D[F],Q=z[F];if(Q===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),re===void 0||re.attribute!==Q||Q&&re.data!==Q.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function g(b,w,C,U){let D={},z=w.attributes,G=0,Z=C.getAttributes();for(let F in Z)if(Z[F].location>=0){let re=z[F];re===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(re=b.instanceColor));let Q={};Q.attribute=re,re&&re.data&&(Q.data=re.data),D[F]=Q,G++}r.attributes=D,r.attributesNum=G,r.index=U}function x(){let b=r.newAttributes;for(let w=0,C=b.length;w<C;w++)b[w]=0}function m(b){p(b,0)}function p(b,w){let C=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;C[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),D[b]!==w&&(i.vertexAttribDivisor(b,w),D[b]=w)}function _(){let b=r.newAttributes,w=r.enabledAttributes;for(let C=0,U=w.length;C<U;C++)w[C]!==b[C]&&(i.disableVertexAttribArray(C),w[C]=0)}function M(b,w,C,U,D,z,G){G===!0?i.vertexAttribIPointer(b,w,C,D,z):i.vertexAttribPointer(b,w,C,U,D,z)}function y(b,w,C,U){x();let D=U.attributes,z=C.getAttributes(),G=w.defaultAttributeValues;for(let Z in z){let F=z[Z];if(F.location>=0){let W=D[Z];if(W===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),W!==void 0){let re=W.normalized,Q=W.itemSize,pe=e.get(W);if(pe===void 0)continue;let de=pe.buffer,Ie=pe.type,Re=pe.bytesPerElement,ee=Ie===i.INT||Ie===i.UNSIGNED_INT||W.gpuType===Ml;if(W.isInterleavedBufferAttribute){let ie=W.data,we=ie.stride,We=W.offset;if(ie.isInstancedInterleavedBuffer){for(let ke=0;ke<F.locationSize;ke++)p(F.location+ke,ie.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ke=0;ke<F.locationSize;ke++)m(F.location+ke);i.bindBuffer(i.ARRAY_BUFFER,de);for(let ke=0;ke<F.locationSize;ke++)M(F.location+ke,Q/F.locationSize,Ie,re,we*Re,(We+Q/F.locationSize*ke)*Re,ee)}else{if(W.isInstancedBufferAttribute){for(let ie=0;ie<F.locationSize;ie++)p(F.location+ie,W.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ie=0;ie<F.locationSize;ie++)m(F.location+ie);i.bindBuffer(i.ARRAY_BUFFER,de);for(let ie=0;ie<F.locationSize;ie++)M(F.location+ie,Q/F.locationSize,Ie,re,Q*Re,Q/F.locationSize*ie*Re,ee)}}else if(G!==void 0){let re=G[Z];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(F.location,re);break;case 3:i.vertexAttrib3fv(F.location,re);break;case 4:i.vertexAttrib4fv(F.location,re);break;default:i.vertexAttrib1fv(F.location,re)}}}}_()}function v(){I();for(let b in n){let w=n[b];for(let C in w){let U=w[C];for(let D in U)h(U[D].object),delete U[D];delete w[C]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let w=n[b.id];for(let C in w){let U=w[C];for(let D in U)h(U[D].object),delete U[D];delete w[C]}delete n[b.id]}function E(b){for(let w in n){let C=n[w];if(C[b.id]===void 0)continue;let U=C[b.id];for(let D in U)h(U[D].object),delete U[D];delete C[b.id]}}function I(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Jm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Km(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==bi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let I=E===Ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==mi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ci&&!I)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:v,maxSamples:S}}function $m(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ni,a=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,M=_*4,y=p.clippingState||null;c.value=y,y=h(g,f,M,d);for(let v=0;v!==M;++v)y[v]=t[v];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=d;M!==x;++M,y+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function jm(i){let e=new WeakMap;function t(o,a){return a===_l?o.mapping=er:a===vl&&(o.mapping=tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_l||a===vl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Za(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var no=4,Nf=[.125,.215,.35,.446,.526,.582],or=20,Ph=new Qs,Of=new ft,Lh=null,Dh=0,Uh=0,Fh=!1,rr=(1+Math.sqrt(5))/2,to=1/rr,Bf=[new V(-rr,to,0),new V(rr,to,0),new V(-to,0,rr),new V(to,0,rr),new V(0,rr,-to),new V(0,rr,to),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Qm=new V,oc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Qm}=r;Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lh,Dh,Uh),this._renderer.xr.enabled=Fh,e.scissorTest=!1,sc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===er||e.mapping===tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Ts,format:bi,colorSpace:Gs,depthBuffer:!1},s=kf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(r)),this._blurMaterial=tg(r,e,t)}return s}_compileMaterial(e){let t=new In(this._lodPlanes[0],e);this._renderer.compile(t,Ph)}_sceneToCubeUV(e,t,n,s,r){let c=new Fn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Of),u.toneMapping=rs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Dt({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),m=new In(new _s,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(Of),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let v=this._cubeSize;sc(s,y*v,M>2?v:0,v,v),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===er||e.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new In(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;sc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ph)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bf[(s-r-1)%Bf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new In(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*or-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):or;m>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${or}`);let p=[],_=0;for(let E=0;E<or;++E){let I=E/x,T=Math.exp(-I*I/2);p.push(T),E===0?_+=T:E<m&&(_+=2*T)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let y=this._sizeLods[s],v=3*y*(s>M-no?s-M+no:0),S=4*(this._cubeSize-y);sc(t,v,S,3*y,2*y),c.setRenderTarget(t),c.render(u,Ph)}};function eg(i){let e=[],t=[],n=[],s=i,r=i-no+1+Nf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-no?c=Nf[o-i+no-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),M=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,I=S>2?0:-1,T=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];_.set(T,x*g*S),M.set(f,m*g*S);let b=[S,S,S,S,S,S];y.set(b,p*g*S)}let v=new yn;v.setAttribute("position",new Nn(_,x)),v.setAttribute("uv",new Nn(M,m)),v.setAttribute("faceIndex",new Nn(y,p)),e.push(v),s>no&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function kf(i,e,t){let n=new di(i,e,t);return n.texture.mapping=Yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function tg(i,e,t){let n=new Float32Array(or),s=new V(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function zf(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Vf(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Xh(){return`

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
	`}function ng(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===_l||c===vl,h=c===er||c===tr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new oc(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new oc(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function sg(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let M=0,y=_.length;M<y;M+=3){let v=_[M+0],S=_[M+1],E=_[M+2];f.push(v,S,S,E,E,v)}}else if(g!==void 0){let _=g.array;x=g.version;for(let M=0,y=_.length/3-1;M<y;M+=3){let v=M+0,S=M+1,E=M+2;f.push(v,S,S,E,E,v)}}else return;let m=new(Th(f)?Fo:Uo)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function rg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function og(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ag(i,e,t){let n=new WeakMap,s=new $t;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let T=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,v=1;y>e.maxTextureSize&&(v=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*v*4*u),E=new Do(S,y,v,u);E.type=Ci,E.needsUpdate=!0;let I=M*4;for(let b=0;b<u;b++){let w=m[b],C=p[b],U=_[b],D=y*v*4*b;for(let z=0;z<w.count;z++){let G=z*I;d===!0&&(s.fromBufferAttribute(w,z),S[D+G+0]=s.x,S[D+G+1]=s.y,S[D+G+2]=s.z,S[D+G+3]=0),g===!0&&(s.fromBufferAttribute(C,z),S[D+G+4]=s.x,S[D+G+5]=s.y,S[D+G+6]=s.z,S[D+G+7]=0),x===!0&&(s.fromBufferAttribute(U,z),S[D+G+8]=s.x,S[D+G+9]=s.y,S[D+G+10]=s.z,S[D+G+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new yt(y,v)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var od=new Jn,Hf=new Ys(1,1),ad=new Do,ld=new qa,cd=new Oo,Gf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function so(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),En(t,n)}}function pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),En(t,n)}}function mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),En(t,n)}}function gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hf.compareFunction=Sh,r=Hf):r=od,t.setTexture2D(e||r,s)}function Tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ld,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||cd,s)}function Ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ad,s)}function Cg(i){switch(i){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return fg;case 35674:return dg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return yg;case 35669:case 35673:return _g;case 5125:return vg;case 36294:return bg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Rg(i,e){i.uniform1fv(this.addr,e)}function Ig(i,e){let t=so(e,this.size,2);i.uniform2fv(this.addr,t)}function Pg(i,e){let t=so(e,this.size,3);i.uniform3fv(this.addr,t)}function Lg(i,e){let t=so(e,this.size,4);i.uniform4fv(this.addr,t)}function Dg(i,e){let t=so(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ug(i,e){let t=so(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fg(i,e){let t=so(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ng(i,e){i.uniform1iv(this.addr,e)}function Og(i,e){i.uniform2iv(this.addr,e)}function Bg(i,e){i.uniform3iv(this.addr,e)}function kg(i,e){i.uniform4iv(this.addr,e)}function zg(i,e){i.uniform1uiv(this.addr,e)}function Vg(i,e){i.uniform2uiv(this.addr,e)}function Hg(i,e){i.uniform3uiv(this.addr,e)}function Gg(i,e){i.uniform4uiv(this.addr,e)}function Wg(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||od,r[o])}function Xg(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ld,r[o])}function qg(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||cd,r[o])}function Yg(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ad,r[o])}function Zg(i){switch(i){case 5126:return Rg;case 35664:return Ig;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Ng;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return kg;case 5125:return zg;case 36294:return Vg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}var Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cg(t.type)}},Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zg(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function Zf(i,e){i.seq.push(e),i.map[e.id]=e}function Jg(i,e,t){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),o=Nh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zf(t,l===void 0?new Oh(a,i,e):new Bh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new kh(a),Zf(t,u)),t=u}}}var io=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Jg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Jf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Kg=37297,$g=0;function jg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Kf=new St;function Qg(i){Vt._getMatrix(Kf,Vt.workingColorSpace,i);let e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(i)){case Po:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $f(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+jg(i.getShaderSource(e),a)}else return r}function ex(i,e){let t=Qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tx(i,e){let t;switch(e){case df:t="Linear";break;case pf:t="Reinhard";break;case mf:t="Cineon";break;case gf:t="ACESFilmic";break;case yf:t="AgX";break;case _f:t="Neutral";break;case xf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rc=new V;function nx(){Vt.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function sx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ta(i){return i!==""}function jf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(ox,lx)}var ax=new Map;function lx(i,e){let t=Tt[e];if(t===void 0){let n=ax.get(e);if(n!==void 0)t=Tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zh(t)}var cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(i){return i.replace(cx,hx)}function hx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ux(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ul?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function fx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case er:case tr:e="ENVMAP_TYPE_CUBE";break;case Yo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===tr&&(e="ENVMAP_MODE_REFRACTION"),e}function px(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qo:e="ENVMAP_BLENDING_MULTIPLY";break;case uf:e="ENVMAP_BLENDING_MIX";break;case ff:e="ENVMAP_BLENDING_ADD";break}return e}function mx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ux(t),l=fx(t),h=dx(t),u=px(t),f=mx(t),d=ix(t),g=sx(r),x=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ta).join(`
`),p.length>0&&(p+=`
`)):(m=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),p=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rs?"#define TONE_MAPPING":"",t.toneMapping!==rs?Tt.tonemapping_pars_fragment:"",t.toneMapping!==rs?tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,ex("linearToOutputTexel",t.outputColorSpace),nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),o=zh(o),o=jf(o,t),o=Qf(o,t),a=zh(a),a=jf(a,t),a=Qf(a,t),o=ed(o),a=ed(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+m+o,y=_+p+a,v=Jf(s,s.VERTEX_SHADER,M),S=Jf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,v),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(w){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(S)||"",z=C.trim(),G=U.trim(),Z=D.trim(),F=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,v,S);else{let re=$f(s,v,"vertex"),Q=$f(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+re+`
`+Q)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(G===""||Z==="")&&(W=!1);W&&(w.diagnostics={runnable:F,programLog:z,vertexShader:{log:G,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(v),s.deleteShader(S),I=new io(s,x),T=rx(s,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Kg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$g++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=S,this}var xx=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hh(e),t.set(e,n)),n}},Hh=class{constructor(e){this.id=xx++,this.code=e,this.usedTimes=0}};function yx(i,e,t,n,s,r,o){let a=new Or,c=new Vh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,b,w,C,U){let D=C.fog,z=U.geometry,G=T.isMeshStandardMaterial?C.environment:null,Z=(T.isMeshStandardMaterial?t:e).get(T.envMap||G),F=Z&&Z.mapping===Yo?Z.image.height:null,W=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Q=re!==void 0?re.length:0,pe=0;z.morphAttributes.position!==void 0&&(pe=1),z.morphAttributes.normal!==void 0&&(pe=2),z.morphAttributes.color!==void 0&&(pe=3);let de,Ie,Re,ee;if(W){let Gt=Hi[W];de=Gt.vertexShader,Ie=Gt.fragmentShader}else de=T.vertexShader,Ie=T.fragmentShader,c.update(T),Re=c.getVertexShaderID(T),ee=c.getFragmentShaderID(T);let ie=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),We=U.isInstancedMesh===!0,ke=U.isBatchedMesh===!0,rt=!!T.map,kt=!!T.matcap,N=!!Z,Nt=!!T.aoMap,Me=!!T.lightMap,_e=!!T.bumpMap,Pe=!!T.normalMap,lt=!!T.displacementMap,Oe=!!T.emissiveMap,tt=!!T.metalnessMap,Ut=!!T.roughnessMap,Rt=T.anisotropy>0,P=T.clearcoat>0,A=T.dispersion>0,X=T.iridescence>0,K=T.sheen>0,ae=T.transmission>0,ne=Rt&&!!T.anisotropyMap,Xe=P&&!!T.clearcoatMap,Se=P&&!!T.clearcoatNormalMap,ze=P&&!!T.clearcoatRoughnessMap,$e=X&&!!T.iridescenceMap,ge=X&&!!T.iridescenceThicknessMap,Ce=K&&!!T.sheenColorMap,Qe=K&&!!T.sheenRoughnessMap,Ge=!!T.specularMap,Le=!!T.specularColorMap,xt=!!T.specularIntensityMap,k=ae&&!!T.transmissionMap,xe=ae&&!!T.thicknessMap,Ae=!!T.gradientMap,Ve=!!T.alphaMap,me=T.alphaTest>0,he=!!T.alphaHash,qe=!!T.extensions,ut=rs;T.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Qt={shaderID:W,shaderType:T.type,shaderName:T.name,vertexShader:de,fragmentShader:Ie,defines:T.defines,customVertexShaderID:Re,customFragmentShaderID:ee,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:ke,batchingColor:ke&&U._colorsTexture!==null,instancing:We,instancingColor:We&&U.instanceColor!==null,instancingMorph:We&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Gs,alphaToCoverage:!!T.alphaToCoverage,map:rt,matcap:kt,envMap:N,envMapMode:N&&Z.mapping,envMapCubeUVHeight:F,aoMap:Nt,lightMap:Me,bumpMap:_e,normalMap:Pe,displacementMap:f&&lt,emissiveMap:Oe,normalMapObjectSpace:Pe&&T.normalMapType===Sf,normalMapTangentSpace:Pe&&T.normalMapType===Qo,metalnessMap:tt,roughnessMap:Ut,anisotropy:Rt,anisotropyMap:ne,clearcoat:P,clearcoatMap:Xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:ze,dispersion:A,iridescence:X,iridescenceMap:$e,iridescenceThicknessMap:ge,sheen:K,sheenColorMap:Ce,sheenRoughnessMap:Qe,specularMap:Ge,specularColorMap:Le,specularIntensityMap:xt,transmission:ae,transmissionMap:k,thicknessMap:xe,gradientMap:Ae,opaque:T.transparent===!1&&T.blending===Vs&&T.alphaToCoverage===!1,alphaMap:Ve,alphaTest:me,alphaHash:he,combine:T.combine,mapUv:rt&&x(T.map.channel),aoMapUv:Nt&&x(T.aoMap.channel),lightMapUv:Me&&x(T.lightMap.channel),bumpMapUv:_e&&x(T.bumpMap.channel),normalMapUv:Pe&&x(T.normalMap.channel),displacementMapUv:lt&&x(T.displacementMap.channel),emissiveMapUv:Oe&&x(T.emissiveMap.channel),metalnessMapUv:tt&&x(T.metalnessMap.channel),roughnessMapUv:Ut&&x(T.roughnessMap.channel),anisotropyMapUv:ne&&x(T.anisotropyMap.channel),clearcoatMapUv:Xe&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Se&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:$e&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&x(T.sheenRoughnessMap.channel),specularMapUv:Ge&&x(T.specularMap.channel),specularColorMapUv:Le&&x(T.specularColorMap.channel),specularIntensityMapUv:xt&&x(T.specularIntensityMap.channel),transmissionMapUv:k&&x(T.transmissionMap.channel),thicknessMapUv:xe&&x(T.thicknessMap.channel),alphaMapUv:Ve&&x(T.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Pe||Rt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(rt||Ve),fog:!!D,useFog:T.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:pe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:rt&&T.map.isVideoTexture===!0&&Vt.getTransfer(T.map.colorSpace)===jt,decodeVideoTextureEmissive:Oe&&T.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(T.emissiveMap.colorSpace)===jt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Pn,flipSided:T.side===On,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:qe&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&T.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function p(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let w in T.defines)b.push(w),b.push(T.defines[w]);return T.isRawShaderMaterial===!1&&(_(b,T),M(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function _(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function M(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let b=g[T.type],w;if(b){let C=Hi[b];w=Uf.clone(C.uniforms)}else w=T.uniforms;return w}function v(T,b){let w;for(let C=0,U=h.length;C<U;C++){let D=h[C];if(D.cacheKey===b){w=D,++w.usedTimes;break}}return w===void 0&&(w=new gx(i,b,T,r),h.push(w)),w}function S(T){if(--T.usedTimes===0){let b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function E(T){c.remove(T)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:v,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:I}}function _x(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function vx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function id(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||vx),n.length>1&&n.sort(f||nd),s.length>1&&s.sort(f||nd)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function bx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new id,i.set(n,[o])):s>=r.length?(o=new id,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Mx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new ft};break;case"SpotLight":t={position:new V,direction:new V,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Sx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var wx=0;function Tx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ex(i){let e=new Mx,t=Sx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new Xt,o=new Xt;function a(l){let h=0,u=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,M=0,y=0,v=0,S=0,E=0;l.sort(Tx);for(let T=0,b=l.length;T<b;T++){let w=l[T],C=w.color,U=w.intensity,D=w.distance,z=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=C.r*U,u+=C.g*U,f+=C.b*U;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],U);E++}else if(w.isDirectionalLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Z=w.shadow,F=t.get(w);F.shadowIntensity=Z.intensity,F.shadowBias=Z.bias,F.shadowNormalBias=Z.normalBias,F.shadowRadius=Z.radius,F.shadowMapSize=Z.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=w.shadow.matrix,_++}n.directional[d]=G,d++}else if(w.isSpotLight){let G=e.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(C).multiplyScalar(U),G.distance=D,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[x]=G;let Z=w.shadow;if(w.map&&(n.spotLightMap[v]=w.map,v++,Z.updateMatrices(w),w.castShadow&&S++),n.spotLightMatrix[x]=Z.matrix,w.castShadow){let F=t.get(w);F.shadowIntensity=Z.intensity,F.shadowBias=Z.bias,F.shadowNormalBias=Z.normalBias,F.shadowRadius=Z.radius,F.shadowMapSize=Z.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=z,y++}x++}else if(w.isRectAreaLight){let G=e.get(w);G.color.copy(C).multiplyScalar(U),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=G,m++}else if(w.isPointLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){let Z=w.shadow,F=t.get(w);F.shadowIntensity=Z.intensity,F.shadowBias=Z.bias,F.shadowNormalBias=Z.normalBias,F.shadowRadius=Z.radius,F.shadowMapSize=Z.mapSize,F.shadowCameraNear=Z.camera.near,F.shadowCameraFar=Z.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=w.shadow.matrix,M++}n.point[g]=G,g++}else if(w.isHemisphereLight){let G=e.get(w);G.skyColor.copy(w.color).multiplyScalar(U),G.groundColor.copy(w.groundColor).multiplyScalar(U),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==_||I.numPointShadows!==M||I.numSpotShadows!==y||I.numSpotMaps!==v||I.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+v-S,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=_,I.numPointShadows=M,I.numSpotShadows=y,I.numSpotMaps=v,I.numLightProbes=E,n.version=wx++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let M=l[p];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(M.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function sd(i){let e=new Ex(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ax(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new sd(i),e.set(s,[a])):r>=o.length?(a=new sd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rx=`uniform sampler2D shadow_pass;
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
}`;function Ix(i,e,t){let n=new Gr,s=new yt,r=new yt,o=new $t,a=new ja({depthPacking:Mf}),c=new Qa,l={},h=t.maxTextureSize,u={[ts]:On,[On]:ts,[Pn]:Pn},f=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Cx,fragmentShader:Rx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new yn;g.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new In(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fh;let p=this.type;this.render=function(S,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let T=i.getRenderTarget(),b=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),C=i.state;C.setBlending(ss),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let U=p!==zi&&this.type===zi,D=p===zi&&this.type!==zi;for(let z=0,G=S.length;z<G;z++){let Z=S[z],F=Z.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let W=F.getFrameExtents();if(s.multiply(W),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,F.mapSize.y=r.y)),F.map===null||U===!0||D===!0){let Q=this.type!==zi?{minFilter:ti,magFilter:ti}:{};F.map!==null&&F.map.dispose(),F.map=new di(s.x,s.y,Q),F.map.texture.name=Z.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let re=F.getViewportCount();for(let Q=0;Q<re;Q++){let pe=F.getViewport(Q);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),C.viewport(o),F.updateMatrices(Z,Q),n=F.getFrustum(),y(E,I,F.camera,Z,this.type)}F.isPointLightShadow!==!0&&this.type===zi&&_(F,I),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,b,w)};function _(S,E){let I=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new di(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,I,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,I,d,x,null)}function M(S,E,I,T){let b=null,w=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)b=w;else if(b=I.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let C=b.uuid,U=E.uuid,D=l[C];D===void 0&&(D={},l[C]=D);let z=D[U];z===void 0&&(z=b.clone(),D[U]=z,E.addEventListener("dispose",v)),b=z}if(b.visible=E.visible,b.wireframe=E.wireframe,T===zi?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=i.properties.get(b);C.light=I}return b}function y(S,E,I,T,b){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===zi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let U=e.update(S),D=S.material;if(Array.isArray(D)){let z=U.groups;for(let G=0,Z=z.length;G<Z;G++){let F=z[G],W=D[F.materialIndex];if(W&&W.visible){let re=M(S,W,T,b);S.onBeforeShadow(i,S,E,I,U,re,F),i.renderBufferDirect(I,null,U,re,S,F),S.onAfterShadow(i,S,E,I,U,re,F)}}}else if(D.visible){let z=M(S,D,T,b);S.onBeforeShadow(i,S,E,I,U,z,null),i.renderBufferDirect(I,null,U,z,S,null),S.onAfterShadow(i,S,E,I,U,z,null)}}let C=S.children;for(let U=0,D=C.length;U<D;U++)y(C[U],E,I,T,b)}function v(S){S.target.removeEventListener("dispose",v);for(let I in l){let T=l[I],b=S.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var Px={[fl]:dl,[pl]:xl,[ml]:yl,[Hs]:gl,[dl]:fl,[xl]:pl,[yl]:ml,[gl]:Hs};function Lx(i,e){function t(){let k=!1,xe=new $t,Ae=null,Ve=new $t(0,0,0,0);return{setMask:function(me){Ae!==me&&!k&&(i.colorMask(me,me,me,me),Ae=me)},setLocked:function(me){k=me},setClear:function(me,he,qe,ut,Qt){Qt===!0&&(me*=ut,he*=ut,qe*=ut),xe.set(me,he,qe,ut),Ve.equals(xe)===!1&&(i.clearColor(me,he,qe,ut),Ve.copy(xe))},reset:function(){k=!1,Ae=null,Ve.set(-1,0,0,0)}}}function n(){let k=!1,xe=!1,Ae=null,Ve=null,me=null;return{setReversed:function(he){if(xe!==he){let qe=e.get("EXT_clip_control");he?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),xe=he;let ut=me;me=null,this.setClear(ut)}},getReversed:function(){return xe},setTest:function(he){he?ie(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(he){Ae!==he&&!k&&(i.depthMask(he),Ae=he)},setFunc:function(he){if(xe&&(he=Px[he]),Ve!==he){switch(he){case fl:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ve=he}},setLocked:function(he){k=he},setClear:function(he){me!==he&&(xe&&(he=1-he),i.clearDepth(he),me=he)},reset:function(){k=!1,Ae=null,Ve=null,me=null,xe=!1}}}function s(){let k=!1,xe=null,Ae=null,Ve=null,me=null,he=null,qe=null,ut=null,Qt=null;return{setTest:function(Gt){k||(Gt?ie(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Gt){xe!==Gt&&!k&&(i.stencilMask(Gt),xe=Gt)},setFunc:function(Gt,H,ue){(Ae!==Gt||Ve!==H||me!==ue)&&(i.stencilFunc(Gt,H,ue),Ae=Gt,Ve=H,me=ue)},setOp:function(Gt,H,ue){(he!==Gt||qe!==H||ut!==ue)&&(i.stencilOp(Gt,H,ue),he=Gt,qe=H,ut=ue)},setLocked:function(Gt){k=Gt},setClear:function(Gt){Qt!==Gt&&(i.clearStencil(Gt),Qt=Gt)},reset:function(){k=!1,xe=null,Ae=null,Ve=null,me=null,he=null,qe=null,ut=null,Qt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,M=null,y=null,v=null,S=null,E=new ft(0,0,0),I=0,T=!1,b=null,w=null,C=null,U=null,D=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(F)[1]),G=Z>=1):F.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),G=Z>=2);let W=null,re={},Q=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),de=new $t().fromArray(Q),Ie=new $t().fromArray(pe);function Re(k,xe,Ae,Ve){let me=new Uint8Array(4),he=i.createTexture();i.bindTexture(k,he),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<Ae;qe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(xe+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return he}let ee={};ee[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(Hs),_e(!1),Pe(uh),ie(i.CULL_FACE),Nt(ss);function ie(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function we(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function We(k,xe){return u[k]!==xe?(i.bindFramebuffer(k,xe),u[k]=xe,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xe),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function ke(k,xe){let Ae=d,Ve=!1;if(k){Ae=f.get(xe),Ae===void 0&&(Ae=[],f.set(xe,Ae));let me=k.textures;if(Ae.length!==me.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let he=0,qe=me.length;he<qe;he++)Ae[he]=i.COLOR_ATTACHMENT0+he;Ae.length=me.length,Ve=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Ve=!0);Ve&&i.drawBuffers(Ae)}function rt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let kt={[ys]:i.FUNC_ADD,[Yu]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};kt[Ju]=i.MIN,kt[Ku]=i.MAX;let N={[$u]:i.ZERO,[ju]:i.ONE,[Qu]:i.SRC_COLOR,[ka]:i.SRC_ALPHA,[of]:i.SRC_ALPHA_SATURATE,[sf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[ef]:i.ONE_MINUS_SRC_COLOR,[za]:i.ONE_MINUS_SRC_ALPHA,[rf]:i.ONE_MINUS_DST_COLOR,[nf]:i.ONE_MINUS_DST_ALPHA,[af]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[hf]:i.ONE_MINUS_CONSTANT_ALPHA};function Nt(k,xe,Ae,Ve,me,he,qe,ut,Qt,Gt){if(k===ss){x===!0&&(we(i.BLEND),x=!1);return}if(x===!1&&(ie(i.BLEND),x=!0),k!==qu){if(k!==m||Gt!==T){if((p!==ys||y!==ys)&&(i.blendEquation(i.FUNC_ADD),p=ys,y=ys),Gt)switch(k){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFunc(i.ONE,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,M=null,v=null,S=null,E.set(0,0,0),I=0,m=k,T=Gt}return}me=me||xe,he=he||Ae,qe=qe||Ve,(xe!==p||me!==y)&&(i.blendEquationSeparate(kt[xe],kt[me]),p=xe,y=me),(Ae!==_||Ve!==M||he!==v||qe!==S)&&(i.blendFuncSeparate(N[Ae],N[Ve],N[he],N[qe]),_=Ae,M=Ve,v=he,S=qe),(ut.equals(E)===!1||Qt!==I)&&(i.blendColor(ut.r,ut.g,ut.b,Qt),E.copy(ut),I=Qt),m=k,T=!1}function Me(k,xe){k.side===Pn?we(i.CULL_FACE):ie(i.CULL_FACE);let Ae=k.side===On;xe&&(Ae=!Ae),_e(Ae),k.blending===Vs&&k.transparent===!1?Nt(ss):Nt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ve=k.stencilWrite;a.setTest(Ve),Ve&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Oe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function Pe(k){k!==Wu?(ie(i.CULL_FACE),k!==w&&(k===uh?i.cullFace(i.BACK):k===Xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),w=k}function lt(k){k!==C&&(G&&i.lineWidth(k),C=k)}function Oe(k,xe,Ae){k?(ie(i.POLYGON_OFFSET_FILL),(U!==xe||D!==Ae)&&(i.polygonOffset(xe,Ae),U=xe,D=Ae)):we(i.POLYGON_OFFSET_FILL)}function tt(k){k?ie(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function Ut(k){k===void 0&&(k=i.TEXTURE0+z-1),W!==k&&(i.activeTexture(k),W=k)}function Rt(k,xe,Ae){Ae===void 0&&(W===null?Ae=i.TEXTURE0+z-1:Ae=W);let Ve=re[Ae];Ve===void 0&&(Ve={type:void 0,texture:void 0},re[Ae]=Ve),(Ve.type!==k||Ve.texture!==xe)&&(W!==Ae&&(i.activeTexture(Ae),W=Ae),i.bindTexture(k,xe||ee[k]),Ve.type=k,Ve.texture=xe)}function P(){let k=re[W];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ze(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $e(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(k){de.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),de.copy(k))}function Qe(k){Ie.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Ie.copy(k))}function Ge(k,xe){let Ae=l.get(xe);Ae===void 0&&(Ae=new WeakMap,l.set(xe,Ae));let Ve=Ae.get(k);Ve===void 0&&(Ve=i.getUniformBlockIndex(xe,k.name),Ae.set(k,Ve))}function Le(k,xe){let Ve=l.get(xe).get(k);c.get(xe)!==Ve&&(i.uniformBlockBinding(xe,Ve,k.__bindingPointIndex),c.set(xe,Ve))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,re={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,M=null,y=null,v=null,S=null,E=new ft(0,0,0),I=0,T=!1,b=null,w=null,C=null,U=null,D=null,de.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:we,bindFramebuffer:We,drawBuffers:ke,useProgram:rt,setBlending:Nt,setMaterial:Me,setFlipSided:_e,setCullFace:Pe,setLineWidth:lt,setPolygonOffset:Oe,setScissorTest:tt,activeTexture:Ut,bindTexture:Rt,unbindTexture:P,compressedTexImage2D:A,compressedTexImage3D:X,texImage2D:$e,texImage3D:ge,updateUBOMapping:Ge,uniformBlockBinding:Le,texStorage2D:Se,texStorage3D:ze,texSubImage2D:K,texSubImage3D:ae,compressedTexSubImage2D:ne,compressedTexSubImage3D:Xe,scissor:Ce,viewport:Qe,reset:xt}}function Dx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,A){return d?new OffscreenCanvas(P,A):Ur("canvas")}function x(P,A,X){let K=1,ae=Rt(P);if((ae.width>X||ae.height>X)&&(K=X/Math.max(ae.width,ae.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ne=Math.floor(K*ae.width),Xe=Math.floor(K*ae.height);u===void 0&&(u=g(ne,Xe));let Se=A?g(ne,Xe):u;return Se.width=ne,Se.height=Xe,Se.getContext("2d").drawImage(P,0,0,ne,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ne+"x"+Xe+")."),Se}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,A,X,K,ae=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne=A;if(A===i.RED&&(X===i.FLOAT&&(ne=i.R32F),X===i.HALF_FLOAT&&(ne=i.R16F),X===i.UNSIGNED_BYTE&&(ne=i.R8)),A===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.R8UI),X===i.UNSIGNED_SHORT&&(ne=i.R16UI),X===i.UNSIGNED_INT&&(ne=i.R32UI),X===i.BYTE&&(ne=i.R8I),X===i.SHORT&&(ne=i.R16I),X===i.INT&&(ne=i.R32I)),A===i.RG&&(X===i.FLOAT&&(ne=i.RG32F),X===i.HALF_FLOAT&&(ne=i.RG16F),X===i.UNSIGNED_BYTE&&(ne=i.RG8)),A===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RG8UI),X===i.UNSIGNED_SHORT&&(ne=i.RG16UI),X===i.UNSIGNED_INT&&(ne=i.RG32UI),X===i.BYTE&&(ne=i.RG8I),X===i.SHORT&&(ne=i.RG16I),X===i.INT&&(ne=i.RG32I)),A===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),X===i.UNSIGNED_INT&&(ne=i.RGB32UI),X===i.BYTE&&(ne=i.RGB8I),X===i.SHORT&&(ne=i.RGB16I),X===i.INT&&(ne=i.RGB32I)),A===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),X===i.UNSIGNED_INT&&(ne=i.RGBA32UI),X===i.BYTE&&(ne=i.RGBA8I),X===i.SHORT&&(ne=i.RGBA16I),X===i.INT&&(ne=i.RGBA32I)),A===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),A===i.RGBA){let Xe=ae?Po:Vt.getTransfer(K);X===i.FLOAT&&(ne=i.RGBA32F),X===i.HALF_FLOAT&&(ne=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ne=Xe===jt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(P,A){let X;return P?A===null||A===ws||A===Qr?X=i.DEPTH24_STENCIL8:A===Ci?X=i.DEPTH32F_STENCIL8:A===jr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ws||A===Qr?X=i.DEPTH_COMPONENT24:A===Ci?X=i.DEPTH_COMPONENT32F:A===jr&&(X=i.DEPTH_COMPONENT16),X}function v(P,A){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==ti&&P.minFilter!==ui?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function S(P){let A=P.target;A.removeEventListener("dispose",S),I(A),A.isVideoTexture&&h.delete(A)}function E(P){let A=P.target;A.removeEventListener("dispose",E),b(A)}function I(P){let A=n.get(P);if(A.__webglInit===void 0)return;let X=P.source,K=f.get(X);if(K){let ae=K[A.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&T(P),Object.keys(K).length===0&&f.delete(X)}n.remove(P)}function T(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let X=P.source,K=f.get(X);delete K[A.__cacheKey],o.memory.textures--}function b(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let ae=0;ae<A.__webglFramebuffer[K].length;ae++)i.deleteFramebuffer(A.__webglFramebuffer[K][ae]);else i.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)i.deleteFramebuffer(A.__webglFramebuffer[K]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let X=P.textures;for(let K=0,ae=X.length;K<ae;K++){let ne=n.get(X[K]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(X[K])}n.remove(P)}let w=0;function C(){w=0}function U(){let P=w;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),w+=1,P}function D(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function z(P,A){let X=n.get(P);if(P.isVideoTexture&&tt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(X,P,A);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+A)}function G(P,A){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){ee(X,P,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+A)}function Z(P,A){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){ee(X,P,A);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+A)}function F(P,A){let X=n.get(P);if(P.version>0&&X.__version!==P.version){ie(X,P,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+A)}let W={[Lr]:i.REPEAT,[xs]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},re={[ti]:i.NEAREST,[vf]:i.NEAREST_MIPMAP_NEAREST,[Zo]:i.NEAREST_MIPMAP_LINEAR,[ui]:i.LINEAR,[bl]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},Q={[wf]:i.NEVER,[If]:i.ALWAYS,[Tf]:i.LESS,[Sh]:i.LEQUAL,[Ef]:i.EQUAL,[Rf]:i.GEQUAL,[Af]:i.GREATER,[Cf]:i.NOTEQUAL};function pe(P,A){if(A.type===Ci&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ui||A.magFilter===bl||A.magFilter===Zo||A.magFilter===Vi||A.minFilter===ui||A.minFilter===bl||A.minFilter===Zo||A.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,W[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,W[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,W[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,re[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,re[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Q[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ti||A.minFilter!==Zo&&A.minFilter!==Vi||A.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function de(P,A){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",S));let K=A.source,ae=f.get(K);ae===void 0&&(ae={},f.set(K,ae));let ne=D(A);if(ne!==P.__cacheKey){ae[ne]===void 0&&(ae[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ae[ne].usedTimes++;let Xe=ae[P.__cacheKey];Xe!==void 0&&(ae[P.__cacheKey].usedTimes--,Xe.usedTimes===0&&T(A)),P.__cacheKey=ne,P.__webglTexture=ae[ne].texture}return X}function Ie(P,A,X){return Math.floor(Math.floor(P/X)/A)}function Re(P,A,X,K){let ne=P.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,X,K,A.data);else{ne.sort((ge,Ce)=>ge.start-Ce.start);let Xe=0;for(let ge=1;ge<ne.length;ge++){let Ce=ne[Xe],Qe=ne[ge],Ge=Ce.start+Ce.count,Le=Ie(Qe.start,A.width,4),xt=Ie(Ce.start,A.width,4);Qe.start<=Ge+1&&Le===xt&&Ie(Qe.start+Qe.count-1,A.width,4)===Le?Ce.count=Math.max(Ce.count,Qe.start+Qe.count-Ce.start):(++Xe,ne[Xe]=Qe)}ne.length=Xe+1;let Se=i.getParameter(i.UNPACK_ROW_LENGTH),ze=i.getParameter(i.UNPACK_SKIP_PIXELS),$e=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ge=0,Ce=ne.length;ge<Ce;ge++){let Qe=ne[ge],Ge=Math.floor(Qe.start/4),Le=Math.ceil(Qe.count/4),xt=Ge%A.width,k=Math.floor(Ge/A.width),xe=Le,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,xt,k,xe,Ae,X,K,A.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,$e)}}function ee(P,A,X){let K=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=i.TEXTURE_3D);let ae=de(P,A),ne=A.source;t.bindTexture(K,P.__webglTexture,i.TEXTURE0+X);let Xe=n.get(ne);if(ne.version!==Xe.__version||ae===!0){t.activeTexture(i.TEXTURE0+X);let Se=Vt.getPrimaries(Vt.workingColorSpace),ze=A.colorSpace===os?null:Vt.getPrimaries(A.colorSpace),$e=A.colorSpace===os||Se===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ge=x(A.image,!1,s.maxTextureSize);ge=Ut(A,ge);let Ce=r.convert(A.format,A.colorSpace),Qe=r.convert(A.type),Ge=M(A.internalFormat,Ce,Qe,A.colorSpace,A.isVideoTexture);pe(K,A);let Le,xt=A.mipmaps,k=A.isVideoTexture!==!0,xe=Xe.__version===void 0||ae===!0,Ae=ne.dataReady,Ve=v(A,ge);if(A.isDepthTexture)Ge=y(A.format===eo,A.type),xe&&(k?t.texStorage2D(i.TEXTURE_2D,1,Ge,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Ge,ge.width,ge.height,0,Ce,Qe,null));else if(A.isDataTexture)if(xt.length>0){k&&xe&&t.texStorage2D(i.TEXTURE_2D,Ve,Ge,xt[0].width,xt[0].height);for(let me=0,he=xt.length;me<he;me++)Le=xt[me],k?Ae&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Le.width,Le.height,Ce,Qe,Le.data):t.texImage2D(i.TEXTURE_2D,me,Ge,Le.width,Le.height,0,Ce,Qe,Le.data);A.generateMipmaps=!1}else k?(xe&&t.texStorage2D(i.TEXTURE_2D,Ve,Ge,ge.width,ge.height),Ae&&Re(A,ge,Ce,Qe)):t.texImage2D(i.TEXTURE_2D,0,Ge,ge.width,ge.height,0,Ce,Qe,ge.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){k&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Ge,xt[0].width,xt[0].height,ge.depth);for(let me=0,he=xt.length;me<he;me++)if(Le=xt[me],A.format!==bi)if(Ce!==null)if(k){if(Ae)if(A.layerUpdates.size>0){let qe=Ih(Le.width,Le.height,A.format,A.type);for(let ut of A.layerUpdates){let Qt=Le.data.subarray(ut*qe/Le.data.BYTES_PER_ELEMENT,(ut+1)*qe/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,ut,Le.width,Le.height,1,Ce,Qt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Le.width,Le.height,ge.depth,Ce,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,Ge,Le.width,Le.height,ge.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Le.width,Le.height,ge.depth,Ce,Qe,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,Ge,Le.width,Le.height,ge.depth,0,Ce,Qe,Le.data)}else{k&&xe&&t.texStorage2D(i.TEXTURE_2D,Ve,Ge,xt[0].width,xt[0].height);for(let me=0,he=xt.length;me<he;me++)Le=xt[me],A.format!==bi?Ce!==null?k?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,Le.width,Le.height,Ce,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,me,Ge,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Ae&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Le.width,Le.height,Ce,Qe,Le.data):t.texImage2D(i.TEXTURE_2D,me,Ge,Le.width,Le.height,0,Ce,Qe,Le.data)}else if(A.isDataArrayTexture)if(k){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Ge,ge.width,ge.height,ge.depth),Ae)if(A.layerUpdates.size>0){let me=Ih(ge.width,ge.height,A.format,A.type);for(let he of A.layerUpdates){let qe=ge.data.subarray(he*me/ge.data.BYTES_PER_ELEMENT,(he+1)*me/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ge.width,ge.height,1,Ce,Qe,qe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ce,Qe,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,ge.width,ge.height,ge.depth,0,Ce,Qe,ge.data);else if(A.isData3DTexture)k?(xe&&t.texStorage3D(i.TEXTURE_3D,Ve,Ge,ge.width,ge.height,ge.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ce,Qe,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,ge.width,ge.height,ge.depth,0,Ce,Qe,ge.data);else if(A.isFramebufferTexture){if(xe)if(k)t.texStorage2D(i.TEXTURE_2D,Ve,Ge,ge.width,ge.height);else{let me=ge.width,he=ge.height;for(let qe=0;qe<Ve;qe++)t.texImage2D(i.TEXTURE_2D,qe,Ge,me,he,0,Ce,Qe,null),me>>=1,he>>=1}}else if(xt.length>0){if(k&&xe){let me=Rt(xt[0]);t.texStorage2D(i.TEXTURE_2D,Ve,Ge,me.width,me.height)}for(let me=0,he=xt.length;me<he;me++)Le=xt[me],k?Ae&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ce,Qe,Le):t.texImage2D(i.TEXTURE_2D,me,Ge,Ce,Qe,Le);A.generateMipmaps=!1}else if(k){if(xe){let me=Rt(ge);t.texStorage2D(i.TEXTURE_2D,Ve,Ge,me.width,me.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Qe,ge)}else t.texImage2D(i.TEXTURE_2D,0,Ge,Ce,Qe,ge);m(A)&&p(K),Xe.__version=ne.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function ie(P,A,X){if(A.image.length!==6)return;let K=de(P,A),ae=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);let ne=n.get(ae);if(ae.version!==ne.__version||K===!0){t.activeTexture(i.TEXTURE0+X);let Xe=Vt.getPrimaries(Vt.workingColorSpace),Se=A.colorSpace===os?null:Vt.getPrimaries(A.colorSpace),ze=A.colorSpace===os||Xe===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let $e=A.isCompressedTexture||A.image[0].isCompressedTexture,ge=A.image[0]&&A.image[0].isDataTexture,Ce=[];for(let he=0;he<6;he++)!$e&&!ge?Ce[he]=x(A.image[he],!0,s.maxCubemapSize):Ce[he]=ge?A.image[he].image:A.image[he],Ce[he]=Ut(A,Ce[he]);let Qe=Ce[0],Ge=r.convert(A.format,A.colorSpace),Le=r.convert(A.type),xt=M(A.internalFormat,Ge,Le,A.colorSpace),k=A.isVideoTexture!==!0,xe=ne.__version===void 0||K===!0,Ae=ae.dataReady,Ve=v(A,Qe);pe(i.TEXTURE_CUBE_MAP,A);let me;if($e){k&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,xt,Qe.width,Qe.height);for(let he=0;he<6;he++){me=Ce[he].mipmaps;for(let qe=0;qe<me.length;qe++){let ut=me[qe];A.format!==bi?Ge!==null?k?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,0,0,ut.width,ut.height,Ge,ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,xt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,0,0,ut.width,ut.height,Ge,Le,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,xt,ut.width,ut.height,0,Ge,Le,ut.data)}}}else{if(me=A.mipmaps,k&&xe){me.length>0&&Ve++;let he=Rt(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,xt,he.width,he.height)}for(let he=0;he<6;he++)if(ge){k?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ce[he].width,Ce[he].height,Ge,Le,Ce[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,xt,Ce[he].width,Ce[he].height,0,Ge,Le,Ce[he].data);for(let qe=0;qe<me.length;qe++){let Qt=me[qe].image[he].image;k?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,0,0,Qt.width,Qt.height,Ge,Le,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,xt,Qt.width,Qt.height,0,Ge,Le,Qt.data)}}else{k?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ge,Le,Ce[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,xt,Ge,Le,Ce[he]);for(let qe=0;qe<me.length;qe++){let ut=me[qe];k?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,0,0,Ge,Le,ut.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,xt,Ge,Le,ut.image[he])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),ne.__version=ae.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function we(P,A,X,K,ae,ne){let Xe=r.convert(X.format,X.colorSpace),Se=r.convert(X.type),ze=M(X.internalFormat,Xe,Se,X.colorSpace),$e=n.get(A),ge=n.get(X);if(ge.__renderTarget=A,!$e.__hasExternalTextures){let Ce=Math.max(1,A.width>>ne),Qe=Math.max(1,A.height>>ne);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ne,ze,Ce,Qe,A.depth,0,Xe,Se,null):t.texImage2D(ae,ne,ze,Ce,Qe,0,Xe,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Oe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ae,ge.__webglTexture,0,lt(A)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ae,ge.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(P,A,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let K=A.depthTexture,ae=K&&K.isDepthTexture?K.type:null,ne=y(A.stencilBuffer,ae),Xe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=lt(A);Oe(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ne,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ne,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ne,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xe,i.RENDERBUFFER,P)}else{let K=A.textures;for(let ae=0;ae<K.length;ae++){let ne=K[ae],Xe=r.convert(ne.format,ne.colorSpace),Se=r.convert(ne.type),ze=M(ne.internalFormat,Xe,Se,ne.colorSpace),$e=lt(A);X&&Oe(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,ze,A.width,A.height):Oe(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,ze,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ze,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z(A.depthTexture,0);let ae=K.__webglTexture,ne=lt(A);if(A.depthTexture.format===Dr)Oe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(A.depthTexture.format===eo)Oe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function rt(P){let A=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let ae=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",ae)};K.addEventListener("dispose",ae),A.__depthDisposeCallback=ae}A.__boundDepthTexture=K}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?ke(A.__webglFramebuffer[0],P):ke(A.__webglFramebuffer,P)}else if(X){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=i.createRenderbuffer(),We(A.__webglDepthbuffer[K],P,!1);else{let ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ne)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),We(A.__webglDepthbuffer,P,!1);else{let ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(P,A,X){let K=n.get(P);A!==void 0&&we(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&rt(P)}function N(P){let A=P.texture,X=n.get(P),K=n.get(A);P.addEventListener("dispose",E);let ae=P.textures,ne=P.isWebGLCubeRenderTarget===!0,Xe=ae.length>1;if(Xe||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=A.version,o.memory.textures++),ne){X.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[Se]=[];for(let ze=0;ze<A.mipmaps.length;ze++)X.__webglFramebuffer[Se][ze]=i.createFramebuffer()}else X.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let Se=0;Se<A.mipmaps.length;Se++)X.__webglFramebuffer[Se]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Xe)for(let Se=0,ze=ae.length;Se<ze;Se++){let $e=n.get(ae[Se]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Oe(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Se=0;Se<ae.length;Se++){let ze=ae[Se];X.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Se]);let $e=r.convert(ze.format,ze.colorSpace),ge=r.convert(ze.type),Ce=M(ze.internalFormat,$e,ge,ze.colorSpace,P.isXRRenderTarget===!0),Qe=lt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,Ce,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,X.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),We(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),pe(i.TEXTURE_CUBE_MAP,A);for(let Se=0;Se<6;Se++)if(A.mipmaps&&A.mipmaps.length>0)for(let ze=0;ze<A.mipmaps.length;ze++)we(X.__webglFramebuffer[Se][ze],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ze);else we(X.__webglFramebuffer[Se],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let Se=0,ze=ae.length;Se<ze;Se++){let $e=ae[Se],ge=n.get($e),Ce=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ce=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ge.__webglTexture),pe(Ce,$e),we(X.__webglFramebuffer,P,$e,i.COLOR_ATTACHMENT0+Se,Ce,0),m($e)&&p(Ce)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,K.__webglTexture),pe(Se,A),A.mipmaps&&A.mipmaps.length>0)for(let ze=0;ze<A.mipmaps.length;ze++)we(X.__webglFramebuffer[ze],P,A,i.COLOR_ATTACHMENT0,Se,ze);else we(X.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,Se,0);m(A)&&p(Se),t.unbindTexture()}P.depthBuffer&&rt(P)}function Nt(P){let A=P.textures;for(let X=0,K=A.length;X<K;X++){let ae=A[X];if(m(ae)){let ne=_(P),Xe=n.get(ae).__webglTexture;t.bindTexture(ne,Xe),p(ne),t.unbindTexture()}}}let Me=[],_e=[];function Pe(P){if(P.samples>0){if(Oe(P)===!1){let A=P.textures,X=P.width,K=P.height,ae=i.COLOR_BUFFER_BIT,ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xe=n.get(P),Se=A.length>1;if(Se)for(let $e=0;$e<A.length;$e++)t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer);let ze=P.texture.mipmaps;ze&&ze.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let $e=0;$e<A.length;$e++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xe.__webglColorRenderbuffer[$e]);let ge=n.get(A[$e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,X,K,0,0,X,K,ae,i.NEAREST),c===!0&&(Me.length=0,_e.length=0,Me.push(i.COLOR_ATTACHMENT0+$e),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Me.push(ne),_e.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,_e)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let $e=0;$e<A.length;$e++){t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.RENDERBUFFER,Xe.__webglColorRenderbuffer[$e]);let ge=n.get(A[$e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function lt(P){return Math.min(s.maxSamples,P.samples)}function Oe(P){let A=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function tt(P){let A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function Ut(P,A){let X=P.colorSpace,K=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Gs&&X!==os&&(Vt.getTransfer(X)===jt?(K!==bi||ae!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=C,this.setTexture2D=z,this.setTexture2DArray=G,this.setTexture3D=Z,this.setTextureCube=F,this.rebindTextures=kt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Oe}function Ux(i,e){function t(n,s=os){let r,o=Vt.getTransfer(s);if(n===mi)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===xh)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===Ci)return i.FLOAT;if(n===Ts)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===bh)return i.RGB;if(n===bi)return i.RGBA;if(n===Dr)return i.DEPTH_COMPONENT;if(n===eo)return i.DEPTH_STENCIL;if(n===Tl)return i.RED;if(n===El)return i.RED_INTEGER;if(n===Mh)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===Cl)return i.RGBA_INTEGER;if(n===Jo||n===Ko||n===$o||n===jo)if(o===jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Il||n===Pl||n===Ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Ul||n===Fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Ul)return o===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nl||n===Ol||n===Bl||n===kl||n===zl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nl)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===$l||n===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return o===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===ec||n===tc||n===nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kn({vertexShader:Fx,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new In(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends ns{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gh,p={},_=t.getContextAttributes(),M=null,y=null,v=[],S=[],E=new yt,I=null,T=new Fn;T.viewport=new $t;let b=new Fn;b.viewport=new $t;let w=[T,b],C=new hl,U=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ie=v[ee];return ie===void 0&&(ie=new Br,v[ee]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(ee){let ie=v[ee];return ie===void 0&&(ie=new Br,v[ee]=ie),ie.getGripSpace()},this.getHand=function(ee){let ie=v[ee];return ie===void 0&&(ie=new Br,v[ee]=ie),ie.getHandSpace()};function z(ee){let ie=S.indexOf(ee.inputSource);if(ie===-1)return;let we=v[ie];we!==void 0&&(we.update(ee.inputSource,ee.frame,l||o),we.dispatchEvent({type:ee.type,data:ee.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let ee=0;ee<v.length;ee++){let ie=S[ee];ie!==null&&(S[ee]=null,v[ee].disconnect(ie))}U=null,D=null,m.reset();for(let ee in p)delete p[ee];e.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,We=null,ke=null;_.depth&&(ke=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=_.stencil?eo:Dr,We=_.stencil?Qr:ws);let rt={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(rt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new di(f.textureWidth,f.textureHeight,{format:bi,type:mi,depthTexture:new Ys(f.textureWidth,f.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new di(d.framebufferWidth,d.framebufferHeight,{format:bi,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(ee){for(let ie=0;ie<ee.removed.length;ie++){let we=ee.removed[ie],We=S.indexOf(we);We>=0&&(S[We]=null,v[We].disconnect(we))}for(let ie=0;ie<ee.added.length;ie++){let we=ee.added[ie],We=S.indexOf(we);if(We===-1){for(let rt=0;rt<v.length;rt++)if(rt>=S.length){S.push(we),We=rt;break}else if(S[rt]===null){S[rt]=we,We=rt;break}if(We===-1)break}let ke=v[We];ke&&ke.connect(we)}}let F=new V,W=new V;function re(ee,ie,we){F.setFromMatrixPosition(ie.matrixWorld),W.setFromMatrixPosition(we.matrixWorld);let We=F.distanceTo(W),ke=ie.projectionMatrix.elements,rt=we.projectionMatrix.elements,kt=ke[14]/(ke[10]-1),N=ke[14]/(ke[10]+1),Nt=(ke[9]+1)/ke[5],Me=(ke[9]-1)/ke[5],_e=(ke[8]-1)/ke[0],Pe=(rt[8]+1)/rt[0],lt=kt*_e,Oe=kt*Pe,tt=We/(-_e+Pe),Ut=tt*-_e;if(ie.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Ut),ee.translateZ(tt),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ke[10]===-1)ee.projectionMatrix.copy(ie.projectionMatrix),ee.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Rt=kt+tt,P=N+tt,A=lt-Ut,X=Oe+(We-Ut),K=Nt*N/P*Rt,ae=Me*N/P*Rt;ee.projectionMatrix.makePerspective(A,X,K,ae,Rt,P),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function Q(ee,ie){ie===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ie.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ie=ee.near,we=ee.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(we=m.depthFar)),C.near=b.near=T.near=ie,C.far=b.far=T.far=we,(U!==C.near||D!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),U=C.near,D=C.far),C.layers.mask=ee.layers.mask|6,T.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;let We=ee.parent,ke=C.cameras;Q(C,We);for(let rt=0;rt<ke.length;rt++)Q(ke[rt],We);ke.length===2?re(C,T,b):C.projectionMatrix.copy(T.projectionMatrix),pe(ee,C,We)};function pe(ee,ie,we){we===null?ee.matrix.copy(ie.matrixWorld):(ee.matrix.copy(we.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ie.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ie.projectionMatrix),ee.projectionMatrixInverse.copy(ie.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ga*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ee){c=ee,f!==null&&(f.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(ee){return p[ee]};let de=null;function Ie(ee,ie){if(h=ie.getViewerPose(l||o),g=ie,h!==null){let we=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let We=!1;we.length!==C.cameras.length&&(C.cameras.length=0,We=!0);for(let N=0;N<we.length;N++){let Nt=we[N],Me=null;if(d!==null)Me=d.getViewport(Nt);else{let Pe=u.getViewSubImage(f,Nt);Me=Pe.viewport,N===0&&(e.setRenderTargetTextures(y,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(y))}let _e=w[N];_e===void 0&&(_e=new Fn,_e.layers.enable(N),_e.viewport=new $t,w[N]=_e),_e.matrix.fromArray(Nt.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Nt.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Me.x,Me.y,Me.width,Me.height),N===0&&(C.matrix.copy(_e.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),We===!0&&C.cameras.push(_e)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let N=u.getDepthInformation(we[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(ke&&ke.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<we.length;N++){let Nt=we[N].camera;if(Nt){let Me=p[Nt];Me||(Me=new zo,p[Nt]=Me);let _e=u.getCameraImage(Nt);Me.sourceTexture=_e}}}}for(let we=0;we<v.length;we++){let We=S[we],ke=v[we];We!==null&&ke!==void 0&&ke.update(We,ie,l||o)}de&&de(ee,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let Re=new rd;Re.setAnimationLoop(Ie),this.setAnimationLoop=function(ee){de=ee},this.dispose=function(){}}},sr=new Rn,Ox=new Xt;function Bx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Eh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===On&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===On&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,sr.copy(y),sr.x*=-1,sr.y*=-1,sr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),m.envMapRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(sr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===On&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){let y=M.program;n.uniformBlockBinding(_,y)}function l(_,M){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));let v=M.program;n.updateUBOMapping(_,v);let S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function h(_){let M=u();_.__bindingPointIndex=M;let y=i.createBuffer(),v=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let M=s[_.id],y=_.uniforms,v=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,E=y.length;S<E;S++){let I=Array.isArray(y[S])?y[S]:[y[S]];for(let T=0,b=I.length;T<b;T++){let w=I[T];if(d(w,S,T,v)===!0){let C=w.__offset,U=Array.isArray(w.value)?w.value:[w.value],D=0;for(let z=0;z<U.length;z++){let G=U[z],Z=x(G);typeof G=="number"||typeof G=="boolean"?(w.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,C+D,w.__data)):G.isMatrix3?(w.__data[0]=G.elements[0],w.__data[1]=G.elements[1],w.__data[2]=G.elements[2],w.__data[3]=0,w.__data[4]=G.elements[3],w.__data[5]=G.elements[4],w.__data[6]=G.elements[5],w.__data[7]=0,w.__data[8]=G.elements[6],w.__data[9]=G.elements[7],w.__data[10]=G.elements[8],w.__data[11]=0):(G.toArray(w.__data,D),D+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,M,y,v){let S=_.value,E=M+"_"+y;if(v[E]===void 0)return typeof S=="number"||typeof S=="boolean"?v[E]=S:v[E]=S.clone(),!0;{let I=v[E];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return v[E]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function g(_){let M=_.uniforms,y=0,v=16;for(let E=0,I=M.length;E<I;E++){let T=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,w=T.length;b<w;b++){let C=T[b],U=Array.isArray(C.value)?C.value:[C.value];for(let D=0,z=U.length;D<z;D++){let G=U[D],Z=x(G),F=y%v,W=F%Z.boundary,re=F+W;y+=W,re!==0&&v-re<Z.storage&&(y+=v-re),C.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=Z.storage}}}let S=y%v;return S>0&&(y+=v-S),_.__size=y,_.__cache={},this}function x(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ac=class{constructor(e={}){let{canvas:t=Pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,v=!1;this._outputColorSpace=Zn;let S=0,E=0,I=null,T=-1,b=null,w=new $t,C=new $t,U=null,D=new ft(0),z=0,G=t.width,Z=t.height,F=1,W=null,re=null,Q=new $t(0,0,G,Z),pe=new $t(0,0,G,Z),de=!1,Ie=new Gr,Re=!1,ee=!1,ie=new Xt,we=new V,We=new $t,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function kt(){return I===null?F:1}let N=n;function Nt(R,q){return t.getContext(R,q)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",me,!1),N===null){let q="webgl2";if(N=Nt(q,R),N===null)throw Nt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Me,_e,Pe,lt,Oe,tt,Ut,Rt,P,A,X,K,ae,ne,Xe,Se,ze,$e,ge,Ce,Qe,Ge,Le,xt;function k(){Me=new ig(N),Me.init(),Ge=new Ux(N,Me),_e=new Km(N,Me,e,Ge),Pe=new Lx(N,Me),_e.reversedDepthBuffer&&f&&Pe.buffers.depth.setReversed(!0),lt=new og(N),Oe=new _x,tt=new Dx(N,Me,Pe,Oe,_e,Ge,lt),Ut=new jm(y),Rt=new ng(y),P=new fp(N),Le=new Zm(N,P),A=new sg(N,P,lt,Le),X=new lg(N,A,P,lt),ge=new ag(N,_e,tt),Se=new $m(Oe),K=new yx(y,Ut,Rt,Me,_e,Le,Se),ae=new Bx(y,Oe),ne=new bx,Xe=new Ax(Me),$e=new Ym(y,Ut,Rt,Pe,X,d,c),ze=new Ix(y,X,_e),xt=new kx(N,lt,_e,Pe),Ce=new Jm(N,Me,lt),Qe=new rg(N,Me,lt),lt.programs=K.programs,y.capabilities=_e,y.extensions=Me,y.properties=Oe,y.renderLists=ne,y.shadowMap=ze,y.state=Pe,y.info=lt}k();let xe=new Wh(y,N);this.xr=xe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=Me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(G,Z,!1))},this.getSize=function(R){return R.set(G,Z)},this.setSize=function(R,q,j=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,Z=q,t.width=Math.floor(R*F),t.height=Math.floor(q*F),j===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(G*F,Z*F).floor()},this.setDrawingBufferSize=function(R,q,j){G=R,Z=q,F=j,t.width=Math.floor(R*j),t.height=Math.floor(q*j),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(Q)},this.setViewport=function(R,q,j,te){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,q,j,te),Pe.viewport(w.copy(Q).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy(pe)},this.setScissor=function(R,q,j,te){R.isVector4?pe.set(R.x,R.y,R.z,R.w):pe.set(R,q,j,te),Pe.scissor(C.copy(pe).multiplyScalar(F).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(R){Pe.setScissorTest(de=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,j=!0){let te=0;if(R){let Y=!1;if(I!==null){let ve=I.texture.format;Y=ve===Cl||ve===Al||ve===El}if(Y){let ve=I.texture.type,Ne=ve===mi||ve===ws||ve===jr||ve===Qr||ve===Sl||ve===wl,Ye=$e.getClearColor(),He=$e.getClearAlpha(),ct=Ye.r,pt=Ye.g,nt=Ye.b;Ne?(g[0]=ct,g[1]=pt,g[2]=nt,g[3]=He,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=ct,x[1]=pt,x[2]=nt,x[3]=He,N.clearBufferiv(N.COLOR,0,x))}else te|=N.COLOR_BUFFER_BIT}q&&(te|=N.DEPTH_BUFFER_BIT),j&&(te|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",me,!1),$e.dispose(),ne.dispose(),Xe.dispose(),Oe.dispose(),Ut.dispose(),Rt.dispose(),X.dispose(),Le.dispose(),xt.dispose(),K.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",ue),xe.removeEventListener("sessionend",Fe),_t.stop()};function Ae(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let R=lt.autoReset,q=ze.enabled,j=ze.autoUpdate,te=ze.needsUpdate,Y=ze.type;k(),lt.autoReset=R,ze.enabled=q,ze.autoUpdate=j,ze.needsUpdate=te,ze.type=Y}function me(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){let q=R.target;q.removeEventListener("dispose",he),qe(q)}function qe(R){ut(R),Oe.remove(R)}function ut(R){let q=Oe.get(R).programs;q!==void 0&&(q.forEach(function(j){K.releaseProgram(j)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,j,te,Y,ve){q===null&&(q=ke);let Ne=Y.isMesh&&Y.matrixWorld.determinant()<0,Ye=bt(R,q,j,te,Y);Pe.setMaterial(te,Ne);let He=j.index,ct=1;if(te.wireframe===!0){if(He=A.getWireframeAttribute(j),He===void 0)return;ct=2}let pt=j.drawRange,nt=j.attributes.position,Ft=pt.start*ct,en=(pt.start+pt.count)*ct;ve!==null&&(Ft=Math.max(Ft,ve.start*ct),en=Math.min(en,(ve.start+ve.count)*ct)),He!==null?(Ft=Math.max(Ft,0),en=Math.min(en,He.count)):nt!=null&&(Ft=Math.max(Ft,0),en=Math.min(en,nt.count));let xn=en-Ft;if(xn<0||xn===1/0)return;Le.setup(Y,te,Ye,j,He);let an,tn=Ce;if(He!==null&&(an=P.get(He),tn=Qe,tn.setIndex(an)),Y.isMesh)te.wireframe===!0?(Pe.setLineWidth(te.wireframeLinewidth*kt()),tn.setMode(N.LINES)):tn.setMode(N.TRIANGLES);else if(Y.isLine){let ot=te.linewidth;ot===void 0&&(ot=1),Pe.setLineWidth(ot*kt()),Y.isLineSegments?tn.setMode(N.LINES):Y.isLineLoop?tn.setMode(N.LINE_LOOP):tn.setMode(N.LINE_STRIP)}else Y.isPoints?tn.setMode(N.POINTS):Y.isSprite&&tn.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tn.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))tn.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ot=Y._multiDrawStarts,dn=Y._multiDrawCounts,Wt=Y._multiDrawCount,ai=He?P.get(He).bytesPerElement:1,gr=Oe.get(te).currentProgram.getUniforms();for(let li=0;li<Wt;li++)gr.setValue(N,"_gl_DrawID",li),tn.render(ot[li]/ai,dn[li])}else if(Y.isInstancedMesh)tn.renderInstances(Ft,xn,Y.count);else if(j.isInstancedBufferGeometry){let ot=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,dn=Math.min(j.instanceCount,ot);tn.renderInstances(Ft,xn,dn)}else tn.render(Ft,xn)};function Qt(R,q,j){R.transparent===!0&&R.side===Pn&&R.forceSinglePass===!1?(R.side=On,R.needsUpdate=!0,Un(R,q,j),R.side=ts,R.needsUpdate=!0,Un(R,q,j),R.side=Pn):Un(R,q,j)}this.compile=function(R,q,j=null){j===null&&(j=R),p=Xe.get(j),p.init(q),M.push(p),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),R!==j&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let te=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ve=Y.material;if(ve)if(Array.isArray(ve))for(let Ne=0;Ne<ve.length;Ne++){let Ye=ve[Ne];Qt(Ye,j,Y),te.add(Ye)}else Qt(ve,j,Y),te.add(ve)}),p=M.pop(),te},this.compileAsync=function(R,q,j=null){let te=this.compile(R,q,j);return new Promise(Y=>{function ve(){if(te.forEach(function(Ne){Oe.get(Ne).currentProgram.isReady()&&te.delete(Ne)}),te.size===0){Y(R);return}setTimeout(ve,10)}Me.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Gt=null;function H(R){Gt&&Gt(R)}function ue(){_t.stop()}function Fe(){_t.start()}let _t=new rd;_t.setAnimationLoop(H),typeof self<"u"&&_t.setContext(self),this.setAnimationLoop=function(R){Gt=R,xe.setAnimationLoop(R),R===null?_t.stop():_t.start()},xe.addEventListener("sessionstart",ue),xe.addEventListener("sessionend",Fe),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(q),q=xe.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,q,I),p=Xe.get(R,M.length),p.init(q),M.push(p),ie.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Ie.setFromProjectionMatrix(ie,Ai,q.reversedDepth),ee=this.localClippingEnabled,Re=Se.init(this.clippingPlanes,ee),m=ne.get(R,_.length),m.init(),_.push(m),xe.enabled===!0&&xe.isPresenting===!0){let ve=y.xr.getDepthSensingMesh();ve!==null&&it(ve,q,-1/0,y.sortObjects)}it(R,q,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(W,re),rt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,rt&&$e.addToRenderList(m,R),this.info.render.frame++,Re===!0&&Se.beginShadows();let j=p.state.shadowsArray;ze.render(j,R,q),Re===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,Y=m.transmissive;if(p.setupLights(),q.isArrayCamera){let ve=q.cameras;if(Y.length>0)for(let Ne=0,Ye=ve.length;Ne<Ye;Ne++){let He=ve[Ne];wn(te,Y,R,He)}rt&&$e.render(R);for(let Ne=0,Ye=ve.length;Ne<Ye;Ne++){let He=ve[Ne];gn(m,R,He,He.viewport)}}else Y.length>0&&wn(te,Y,R,q),rt&&$e.render(R),gn(m,R,q);I!==null&&E===0&&(tt.updateMultisampleRenderTarget(I),tt.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(y,R,q),Le.resetDefaultState(),T=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],Re===!0&&Se.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function it(R,q,j,te){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ie.intersectsSprite(R)){te&&We.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ie);let Ne=X.update(R),Ye=R.material;Ye.visible&&m.push(R,Ne,Ye,j,We.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ie.intersectsObject(R))){let Ne=X.update(R),Ye=R.material;if(te&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),We.copy(R.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),We.copy(Ne.boundingSphere.center)),We.applyMatrix4(R.matrixWorld).applyMatrix4(ie)),Array.isArray(Ye)){let He=Ne.groups;for(let ct=0,pt=He.length;ct<pt;ct++){let nt=He[ct],Ft=Ye[nt.materialIndex];Ft&&Ft.visible&&m.push(R,Ne,Ft,j,We.z,nt)}}else Ye.visible&&m.push(R,Ne,Ye,j,We.z,null)}}let ve=R.children;for(let Ne=0,Ye=ve.length;Ne<Ye;Ne++)it(ve[Ne],q,j,te)}function gn(R,q,j,te){let Y=R.opaque,ve=R.transmissive,Ne=R.transparent;p.setupLightsView(j),Re===!0&&Se.setGlobalState(y.clippingPlanes,j),te&&Pe.viewport(w.copy(te)),Y.length>0&&zt(Y,q,j),ve.length>0&&zt(ve,q,j),Ne.length>0&&zt(Ne,q,j),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function wn(R,q,j,te){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new di(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?Ts:mi,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));let ve=p.state.transmissionRenderTarget[te.id],Ne=te.viewport||w;ve.setSize(Ne.z*y.transmissionResolutionScale,Ne.w*y.transmissionResolutionScale);let Ye=y.getRenderTarget(),He=y.getActiveCubeFace(),ct=y.getActiveMipmapLevel();y.setRenderTarget(ve),y.getClearColor(D),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),rt&&$e.render(j);let pt=y.toneMapping;y.toneMapping=rs;let nt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),Re===!0&&Se.setGlobalState(y.clippingPlanes,te),zt(R,j,te),tt.updateMultisampleRenderTarget(ve),tt.updateRenderTargetMipmap(ve),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let en=0,xn=q.length;en<xn;en++){let an=q[en],tn=an.object,ot=an.geometry,dn=an.material,Wt=an.group;if(dn.side===Pn&&tn.layers.test(te.layers)){let ai=dn.side;dn.side=On,dn.needsUpdate=!0,fn(tn,j,te,ot,dn,Wt),dn.side=ai,dn.needsUpdate=!0,Ft=!0}}Ft===!0&&(tt.updateMultisampleRenderTarget(ve),tt.updateRenderTargetMipmap(ve))}y.setRenderTarget(Ye,He,ct),y.setClearColor(D,z),nt!==void 0&&(te.viewport=nt),y.toneMapping=pt}function zt(R,q,j){let te=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,ve=R.length;Y<ve;Y++){let Ne=R[Y],Ye=Ne.object,He=Ne.geometry,ct=Ne.group,pt=Ne.material;pt.allowOverride===!0&&te!==null&&(pt=te),Ye.layers.test(j.layers)&&fn(Ye,q,j,He,pt,ct)}}function fn(R,q,j,te,Y,ve){R.onBeforeRender(y,q,j,te,Y,ve),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(y,q,j,te,R,ve),Y.transparent===!0&&Y.side===Pn&&Y.forceSinglePass===!1?(Y.side=On,Y.needsUpdate=!0,y.renderBufferDirect(j,q,te,Y,R,ve),Y.side=ts,Y.needsUpdate=!0,y.renderBufferDirect(j,q,te,Y,R,ve),Y.side=Pn):y.renderBufferDirect(j,q,te,Y,R,ve),R.onAfterRender(y,q,j,te,Y,ve)}function Un(R,q,j){q.isScene!==!0&&(q=ke);let te=Oe.get(R),Y=p.state.lights,ve=p.state.shadowsArray,Ne=Y.state.version,Ye=K.getParameters(R,Y.state,ve,q,j),He=K.getProgramCacheKey(Ye),ct=te.programs;te.environment=R.isMeshStandardMaterial?q.environment:null,te.fog=q.fog,te.envMap=(R.isMeshStandardMaterial?Rt:Ut).get(R.envMap||te.environment),te.envMapRotation=te.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,ct===void 0&&(R.addEventListener("dispose",he),ct=new Map,te.programs=ct);let pt=ct.get(He);if(pt!==void 0){if(te.currentProgram===pt&&te.lightsStateVersion===Ne)return je(R,Ye),pt}else Ye.uniforms=K.getUniforms(R),R.onBeforeCompile(Ye,y),pt=K.acquireProgram(Ye,He),ct.set(He,pt),te.uniforms=Ye.uniforms;let nt=te.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(nt.clippingPlanes=Se.uniform),je(R,Ye),te.needsLights=Yi(R),te.lightsStateVersion=Ne,te.needsLights&&(nt.ambientLightColor.value=Y.state.ambient,nt.lightProbe.value=Y.state.probe,nt.directionalLights.value=Y.state.directional,nt.directionalLightShadows.value=Y.state.directionalShadow,nt.spotLights.value=Y.state.spot,nt.spotLightShadows.value=Y.state.spotShadow,nt.rectAreaLights.value=Y.state.rectArea,nt.ltc_1.value=Y.state.rectAreaLTC1,nt.ltc_2.value=Y.state.rectAreaLTC2,nt.pointLights.value=Y.state.point,nt.pointLightShadows.value=Y.state.pointShadow,nt.hemisphereLights.value=Y.state.hemi,nt.directionalShadowMap.value=Y.state.directionalShadowMap,nt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,nt.spotShadowMap.value=Y.state.spotShadowMap,nt.spotLightMatrix.value=Y.state.spotLightMatrix,nt.spotLightMap.value=Y.state.spotLightMap,nt.pointShadowMap.value=Y.state.pointShadowMap,nt.pointShadowMatrix.value=Y.state.pointShadowMatrix),te.currentProgram=pt,te.uniformsList=null,pt}function zn(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=io.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function je(R,q){let j=Oe.get(R);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.batchingColor=q.batchingColor,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.instancingMorph=q.instancingMorph,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function bt(R,q,j,te,Y){q.isScene!==!0&&(q=ke),tt.resetTextureUnits();let ve=q.fog,Ne=te.isMeshStandardMaterial?q.environment:null,Ye=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Gs,He=(te.isMeshStandardMaterial?Rt:Ut).get(te.envMap||Ne),ct=te.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pt=!!j.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),nt=!!j.morphAttributes.position,Ft=!!j.morphAttributes.normal,en=!!j.morphAttributes.color,xn=rs;te.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xn=y.toneMapping);let an=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,tn=an!==void 0?an.length:0,ot=Oe.get(te),dn=p.state.lights;if(Re===!0&&(ee===!0||R!==b)){let Yn=R===b&&te.id===T;Se.setState(te,R,Yn)}let Wt=!1;te.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==dn.state.version||ot.outputColorSpace!==Ye||Y.isBatchedMesh&&ot.batching===!1||!Y.isBatchedMesh&&ot.batching===!0||Y.isBatchedMesh&&ot.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ot.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ot.instancing===!1||!Y.isInstancedMesh&&ot.instancing===!0||Y.isSkinnedMesh&&ot.skinning===!1||!Y.isSkinnedMesh&&ot.skinning===!0||Y.isInstancedMesh&&ot.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ot.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ot.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ot.instancingMorph===!1&&Y.morphTexture!==null||ot.envMap!==He||te.fog===!0&&ot.fog!==ve||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==Se.numPlanes||ot.numIntersection!==Se.numIntersection)||ot.vertexAlphas!==ct||ot.vertexTangents!==pt||ot.morphTargets!==nt||ot.morphNormals!==Ft||ot.morphColors!==en||ot.toneMapping!==xn||ot.morphTargetsCount!==tn)&&(Wt=!0):(Wt=!0,ot.__version=te.version);let ai=ot.currentProgram;Wt===!0&&(ai=Un(te,q,Y));let gr=!1,li=!1,vo=!1,pn=ai.getUniforms(),xi=ot.uniforms;if(Pe.useProgram(ai.program)&&(gr=!0,li=!0,vo=!0),te.id!==T&&(T=te.id,li=!0),gr||b!==R){Pe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),pn.setValue(N,"projectionMatrix",R.projectionMatrix),pn.setValue(N,"viewMatrix",R.matrixWorldInverse);let Qn=pn.map.cameraPosition;Qn!==void 0&&Qn.setValue(N,we.setFromMatrixPosition(R.matrixWorld)),_e.logarithmicDepthBuffer&&pn.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&pn.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,li=!0,vo=!0)}if(Y.isSkinnedMesh){pn.setOptional(N,Y,"bindMatrix"),pn.setOptional(N,Y,"bindMatrixInverse");let Yn=Y.skeleton;Yn&&(Yn.boneTexture===null&&Yn.computeBoneTexture(),pn.setValue(N,"boneTexture",Yn.boneTexture,tt))}Y.isBatchedMesh&&(pn.setOptional(N,Y,"batchingTexture"),pn.setValue(N,"batchingTexture",Y._matricesTexture,tt),pn.setOptional(N,Y,"batchingIdTexture"),pn.setValue(N,"batchingIdTexture",Y._indirectTexture,tt),pn.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pn.setValue(N,"batchingColorTexture",Y._colorsTexture,tt));let yi=j.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&ge.update(Y,j,ai),(li||ot.receiveShadow!==Y.receiveShadow)&&(ot.receiveShadow=Y.receiveShadow,pn.setValue(N,"receiveShadow",Y.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(xi.envMap.value=He,xi.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&q.environment!==null&&(xi.envMapIntensity.value=q.environmentIntensity),li&&(pn.setValue(N,"toneMappingExposure",y.toneMappingExposure),ot.needsLights&&An(xi,vo),ve&&te.fog===!0&&ae.refreshFogUniforms(xi,ve),ae.refreshMaterialUniforms(xi,te,F,Z,p.state.transmissionRenderTarget[R.id]),io.upload(N,zn(ot),xi,tt)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(io.upload(N,zn(ot),xi,tt),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&pn.setValue(N,"center",Y.center),pn.setValue(N,"modelViewMatrix",Y.modelViewMatrix),pn.setValue(N,"normalMatrix",Y.normalMatrix),pn.setValue(N,"modelMatrix",Y.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Yn=te.uniformsGroups;for(let Qn=0,Tc=Yn.length;Qn<Tc;Qn++){let Fs=Yn[Qn];xt.update(Fs,ai),xt.bind(Fs,ai)}}return ai}function An(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function Yi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,q,j){let te=Oe.get(R);te.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Oe.get(R.texture).__webglTexture=q,Oe.get(R.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:j,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let j=Oe.get(R);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0};let Ds=N.createFramebuffer();this.setRenderTarget=function(R,q=0,j=0){I=R,S=q,E=j;let te=!0,Y=null,ve=!1,Ne=!1;if(R){let He=Oe.get(R);if(He.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(N.FRAMEBUFFER,null),te=!1;else if(He.__webglFramebuffer===void 0)tt.setupRenderTarget(R);else if(He.__hasExternalTextures)tt.rebindTextures(R,Oe.get(R.texture).__webglTexture,Oe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let nt=R.depthTexture;if(He.__boundDepthTexture!==nt){if(nt!==null&&Oe.has(nt)&&(R.width!==nt.image.width||R.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(R)}}let ct=R.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Ne=!0);let pt=Oe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(pt[q])?Y=pt[q][j]:Y=pt[q],ve=!0):R.samples>0&&tt.useMultisampledRTT(R)===!1?Y=Oe.get(R).__webglMultisampledFramebuffer:Array.isArray(pt)?Y=pt[j]:Y=pt,w.copy(R.viewport),C.copy(R.scissor),U=R.scissorTest}else w.copy(Q).multiplyScalar(F).floor(),C.copy(pe).multiplyScalar(F).floor(),U=de;if(j!==0&&(Y=Ds),Pe.bindFramebuffer(N.FRAMEBUFFER,Y)&&te&&Pe.drawBuffers(R,Y),Pe.viewport(w),Pe.scissor(C),Pe.setScissorTest(U),ve){let He=Oe.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,He.__webglTexture,j)}else if(Ne){let He=q;for(let ct=0;ct<R.textures.length;ct++){let pt=Oe.get(R.textures[ct]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ct,pt.__webglTexture,j,He)}}else if(R!==null&&j!==0){let He=Oe.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,He.__webglTexture,j)}T=-1},this.readRenderTargetPixels=function(R,q,j,te,Y,ve,Ne,Ye=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Oe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(He=He[Ne]),He){Pe.bindFramebuffer(N.FRAMEBUFFER,He);try{let ct=R.textures[Ye],pt=ct.format,nt=ct.type;if(!_e.textureFormatReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-te&&j>=0&&j<=R.height-Y&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ye),N.readPixels(q,j,te,Y,Ge.convert(pt),Ge.convert(nt),ve))}finally{let ct=I!==null?Oe.get(I).__webglFramebuffer:null;Pe.bindFramebuffer(N.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(R,q,j,te,Y,ve,Ne,Ye=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Oe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(He=He[Ne]),He)if(q>=0&&q<=R.width-te&&j>=0&&j<=R.height-Y){Pe.bindFramebuffer(N.FRAMEBUFFER,He);let ct=R.textures[Ye],pt=ct.format,nt=ct.type;if(!_e.textureFormatReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ft),N.bufferData(N.PIXEL_PACK_BUFFER,ve.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ye),N.readPixels(q,j,te,Y,Ge.convert(pt),Ge.convert(nt),0);let en=I!==null?Oe.get(I).__webglFramebuffer:null;Pe.bindFramebuffer(N.FRAMEBUFFER,en);let xn=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Lf(N,xn,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ft),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ve),N.deleteBuffer(Ft),N.deleteSync(xn),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,j=0){let te=Math.pow(2,-j),Y=Math.floor(R.image.width*te),ve=Math.floor(R.image.height*te),Ne=q!==null?q.x:0,Ye=q!==null?q.y:0;tt.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Ne,Ye,Y,ve),Pe.unbindTexture()};let Us=N.createFramebuffer(),Pd=N.createFramebuffer();this.copyTextureToTexture=function(R,q,j=null,te=null,Y=0,ve=null){ve===null&&(Y!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=Y,Y=0):ve=0);let Ne,Ye,He,ct,pt,nt,Ft,en,xn,an=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(j!==null)Ne=j.max.x-j.min.x,Ye=j.max.y-j.min.y,He=j.isBox3?j.max.z-j.min.z:1,ct=j.min.x,pt=j.min.y,nt=j.isBox3?j.min.z:0;else{let yi=Math.pow(2,-Y);Ne=Math.floor(an.width*yi),Ye=Math.floor(an.height*yi),R.isDataArrayTexture?He=an.depth:R.isData3DTexture?He=Math.floor(an.depth*yi):He=1,ct=0,pt=0,nt=0}te!==null?(Ft=te.x,en=te.y,xn=te.z):(Ft=0,en=0,xn=0);let tn=Ge.convert(q.format),ot=Ge.convert(q.type),dn;q.isData3DTexture?(tt.setTexture3D(q,0),dn=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(tt.setTexture2DArray(q,0),dn=N.TEXTURE_2D_ARRAY):(tt.setTexture2D(q,0),dn=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);let Wt=N.getParameter(N.UNPACK_ROW_LENGTH),ai=N.getParameter(N.UNPACK_IMAGE_HEIGHT),gr=N.getParameter(N.UNPACK_SKIP_PIXELS),li=N.getParameter(N.UNPACK_SKIP_ROWS),vo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,an.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,an.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ct),N.pixelStorei(N.UNPACK_SKIP_ROWS,pt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,nt);let pn=R.isDataArrayTexture||R.isData3DTexture,xi=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let yi=Oe.get(R),Yn=Oe.get(q),Qn=Oe.get(yi.__renderTarget),Tc=Oe.get(Yn.__renderTarget);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Tc.__webglFramebuffer);for(let Fs=0;Fs<He;Fs++)pn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(R).__webglTexture,Y,nt+Fs),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(q).__webglTexture,ve,xn+Fs)),N.blitFramebuffer(ct,pt,Ne,Ye,Ft,en,Ne,Ye,N.DEPTH_BUFFER_BIT,N.NEAREST);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||Oe.has(R)){let yi=Oe.get(R),Yn=Oe.get(q);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,Us),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Pd);for(let Qn=0;Qn<He;Qn++)pn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yi.__webglTexture,Y,nt+Qn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yi.__webglTexture,Y),xi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Yn.__webglTexture,ve,xn+Qn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Yn.__webglTexture,ve),Y!==0?N.blitFramebuffer(ct,pt,Ne,Ye,Ft,en,Ne,Ye,N.COLOR_BUFFER_BIT,N.NEAREST):xi?N.copyTexSubImage3D(dn,ve,Ft,en,xn+Qn,ct,pt,Ne,Ye):N.copyTexSubImage2D(dn,ve,Ft,en,ct,pt,Ne,Ye);Pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else xi?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(dn,ve,Ft,en,xn,Ne,Ye,He,tn,ot,an.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(dn,ve,Ft,en,xn,Ne,Ye,He,tn,an.data):N.texSubImage3D(dn,ve,Ft,en,xn,Ne,Ye,He,tn,ot,an):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ve,Ft,en,Ne,Ye,tn,ot,an.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ve,Ft,en,an.width,an.height,tn,an.data):N.texSubImage2D(N.TEXTURE_2D,ve,Ft,en,Ne,Ye,tn,ot,an);N.pixelStorei(N.UNPACK_ROW_LENGTH,Wt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ai),N.pixelStorei(N.UNPACK_SKIP_PIXELS,gr),N.pixelStorei(N.UNPACK_SKIP_ROWS,li),N.pixelStorei(N.UNPACK_SKIP_IMAGES,vo),ve===0&&q.generateMipmaps&&N.generateMipmap(dn),Pe.unbindTexture()},this.initRenderTarget=function(R){Oe.get(R).__webglFramebuffer===void 0&&tt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?tt.setTextureCube(R,0):R.isData3DTexture?tt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?tt.setTexture2DArray(R,0):tt.setTexture2D(R,0),Pe.unbindTexture()},this.resetState=function(){S=0,E=0,I=null,Pe.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}};var $=i=>document.querySelector(i),qn=$("canvas"),Wn=$("input"),un=$("#action"),nn={},_c=["Eons","Falling Up","Soulshift","Worlds Within","Afterlife"],ce=(...i)=>new V(...i),ri=i=>new ft(i),{sin:O,cos:oe,PI:ye,abs:Ze,sqrt:nu,min:on,max:Mt,exp:hn}=Math,sn=2*ye,gt=(i,e=0,t=1)=>Mt(e,on(i,t)),mn=(i,e,t)=>i+(e-i)*t,Et=(i,e,t)=>(t=gt((t-i)/(e-i)),t*t*(3-2*t)),ao=13;function fe(i=0,e=1){return ao=ao*16807%2147483647,mn(i,e,ao/2147483647)}var si=new ac({canvas:qn,antialias:!0,powerPreference:"high-performance"}),Ee=new Fn(64,1,.055,850),hd=new Xo;si.shadowMap.enabled=!0;si.shadowMap.type=ul;function sa(){return gt(2*Math.atan(.86/(innerWidth/innerHeight))*180/ye,64,126)}function md(){Ee.fov=sa(),si.setPixelRatio(on(devicePixelRatio,1.55,1800/innerWidth)),si.setSize(innerWidth,innerHeight),Ee.aspect=innerWidth/innerHeight,Ee.updateProjectionMatrix()}md();onresize=md;var J,Yt,_n,lr,Je,ht=0,At,Xn,lo,co=[],oa=[],L=ce(),Ke,Ct,Wi,Li=[0,0],Sn,cr,Es=!1,mc=0,ud=0,hc;function at(i,e=3){if(!Es)return;let t=cr.createOscillator(),n=cr.createGain(),s=cr.currentTime;t.frequency.value=110*2**(i/12),n.gain.setValueAtTime(0,s),n.gain.linearRampToValueAtTime(.068,s+.09),n.gain.exponentialRampToValueAtTime(1e-4,s+e),t.connect(n).connect(hc),t.start(),t.stop(s+e)}$("#sound").onclick=()=>{cr||(cr=new AudioContext,hc=cr.createGain(),hc.connect(cr.destination)),Es=!Es,hc.gain.value=+Es,$("#sound").textContent=Es?"Sound on":"Sound off",at(19)};function dt(i){$("#toast").textContent=i,mc=3,at(24),at(31)}function Ot(i){$("#mission").textContent!==i&&($("#mission").textContent=i)}function Kt(i){$("#meter").textContent!==i&&($("#meter").textContent=i)}function kn(i,e){un.hidden=!i,un.textContent!==i&&(un.textContent=i),lo=e}un.onclick=()=>lo?.();function se(i=J,e=0,t=0,n=0){let s=new Qi;return i.add(s),s.position.set(e,t,n),s}var Ht=new _s,wt=new Zs(1,0),be=new Zs(1,1),Zt=new Xr(1,1,9),Be=new vi(1,1,1,12),aa={};function B(i,e,t,n=0,s=0,r=0,o=1,a=o,c=o,l=!1){let h=t.isMaterial?t:aa[t+l]??=l?new Dt({color:t}):new $n({color:t,flatShading:!0,roughness:.86}),u=new In(e,h);return i.add(u),u.position.set(n,s,r),u.scale.set(o,a,c),u.castShadow=u.receiveShadow=!l,u}function Te(i,...e){return B(i,Ht,...e)}function st(i,e,t,n,s,r=16768392){return B(i,new Ks(s,s*.017,6,80),r,e,t,n,1,1,1,!0)}function vn(i,e,t,n=1,s=150){let r=document.createElement("button");r.className="tag",r.textContent=e,$("#tags").append(r),r.onclick=t;let o={el:r,obj:i,dy:n,range:s,fn:t,enabled:!0};return co.push(o),oa.push(o),o}function Vx(i){if(et)return;let e=new yt(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2);hd.setFromCamera(e,Ee);let t=oa.filter(s=>s.enabled&&s.obj.visible&&Ee.position.distanceTo(s.obj.getWorldPosition(ce()))<s.range),n=hd.intersectObjects(t.map(s=>s.obj),!0)[0];if(n){let s=n.object;for(;s;){let r=t.find(o=>o.obj===s);if(r){r.fn();return}s=s.parent}}}function Is(){if(et)return ce();let i=+!!(nn.KeyD||nn.ArrowRight)-!!(nn.KeyA||nn.ArrowLeft)+Li[0],e=+!!(nn.KeyS||nn.ArrowDown)-!!(nn.KeyW||nn.ArrowUp)+Li[1];return ce(i,0,e).clampLength(0,1).applyAxisAngle(ce(0,1,0),Ke)}function ra(i,e=Ct){Ee.position.copy(i),Ee.rotation.set(e,Ke,0,"YXZ")}function Hx(i,e,t=7,n=46){L.addScaledVector(Is(),i*t*(nn.ShiftLeft?1.85:1)),L.x=gt(L.x,-n,n),L.z=gt(L.z,-n,n),L.y=e(L.x,L.z)+2.25,ra(L)}function Ps(i,e,t=.012){J.fog=new kr(e,t),lr=new Kr(16774888,12101570,1.63),J.add(lr),_n=new $r(16769198,2.22),_n.position.set(42,53,-38),_n.castShadow=!0,_n.shadow.mapSize.set(2048,2048),Object.assign(_n.shadow.camera,{left:-52,right:52,bottom:-52,top:52,near:.5,far:180}),_n.shadow.normalBias=.04,_n.shadow.bias=-24e-5,J.add(_n),Yt=B(J,new ki(610,48,32),new Kn({side:On,depthWrite:!1,uniforms:{high:{value:ri(i)},low:{value:ri(e)},time:{value:0},night:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
}`})),Yt.castShadow=!1,Yt.receiveShadow=!1}function iu(i){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a *= 1.-smoothstep(.06,.5,length(gl_PointCoord-.5));`)},i.depthWrite=!1,i}function Cs(i=1200,e=16772523,t=.082){let n=new yn,s=[];for(let o=0;o<i;o++)s.push(fe(-44,44),fe(.4,22),fe(-44,44));n.setAttribute("position",new qt(s,3));let r=new qs(n,iu(new vs({size:t*1.32,color:e,transparent:!0,opacity:.83})));return J.add(r),r}function Ue(i,e,t,n=!0,s=new $n({flatShading:!0})){let r=new Hr(e,s,t.length),o=new bn;return t.forEach(([a,c,l,h,u,f,d,g=0,x=0,m=0],p)=>{o.position.set(a,c,l),o.scale.set(h,u,f),o.rotation.set(g,x,m),o.updateMatrix(),r.setMatrixAt(p,o.matrix),r.setColorAt(p,ri(d))}),r.castShadow=n,r.receiveShadow=!0,i.add(r),r}function gd(i=6913432){let e=[];for(let t=0;t<130;t++){let n=fe(0,sn),s=fe(78,165),r=fe(13,50);e.push([O(n)*s,-15,oe(n)*s,r,fe(23,70),r,i,fe(-.2,.2),n,fe(-.3,.3)])}Ue(J,wt,e,!1)}function su(i,e,t=170,n=156){let s=new ii(t,t,n,n);s.rotateX(-ye/2);let r=s.attributes.position,o=[];for(let c=0;c<r.count;c++){let l=r.getX(c),h=r.getZ(c),u=i(l,h);r.setY(c,u),o.push(...ri(e(l,h,u)).multiplyScalar(fe(.79,1.02)).toArray())}s.setAttribute("color",new qt(o,3)),s.computeVertexNormals();let a=B(J,s,new $n({flatShading:!0,vertexColors:!0}));return a.castShadow=!1,pr(a,0,t/6,t/6,.12),a}function qi(i,e,t){let n=[],s=[];for(let[r,o,a,c]of e){n.push([r,o+1.8*c,a,.32*c,4.5*c,.31*c,5519417,0,0,.05]);for(let l=0;l<9;l++){let h=l*2.4,u=l/9*2.5*c;s.push([r+u*oe(h),o+(5-l*.17)*c,a+u*O(h),c*fe(1,2),c*fe(.85,1.5),c*fe(1,1.9),t[l%t.length],0,h,.15])}}Ue(i,Be,n),Ue(i,be,s),vy(i,s)}function ru(i,e,t,n=27e3){let s=[],r=[];for(let a=0;a<n;a++){let c=fe(-40,40),l=fe(-36,39);if(!t(c,l))continue;let h=e(c,l),u=fe(.12,.61);s.push([c,h+u*.35,l,.041,u,.043,[10399300,8493372,15125351,6587701][a%4],.14,0,fe(-.45,.45)]),a%9==0&&r.push([c,h+u*.73,l,.091,.067,.091,[16772283,16225863,16763305,16777215][a%4]])}let o=new $s;o.onBeforeCompile=a=>{a.uniforms.clock=yo,a.vertexShader=`uniform float clock;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x+=sin(clock*1.7+instanceMatrix[3].x*.77+instanceMatrix[3].z*.3)*.85*(position.y+.5);`)},Ue(i,Zt,s,!1,o),Ue(i,wt,r,!1)}var yo={value:0};function la(i,e){let t=B(J,new ii(380,380),Md(i),0,e,0);return t.rotation.x=-ye/2,t.castShadow=t.receiveShadow=!1,t}function Ln(i,e,t,n,s=16771733){let r=se(i,e,t,n);return B(r,new Js(1),s,0,0,0,.36,.85,.36,!0),st(r,0,0,0,1.07,s),st(r,0,0,0,.93,s).rotation.y=1.2,r}function Gx(){Ps(3440574,16767667,.013),gd();let i=(y,v)=>.45*O(.18*y+.1*v)+.34*oe(.34*v)+.21*O(.55*y)+.023*Mt(0,Ze(y)-10)**1.89+Mt(0,v-12)*.38-2.4*hn(-((y-7*O(v*.13))**2)/17),e=su(i,()=>16777215),t=la(2006186,-1.3),n=se(),s=se(),r=Cs(),o=[];for(let y=0;y<230;y++){let v=fe(-44,44),S=fe(-39,35);Ze(v)<9||i(v,S)<.3||S>9&&Ze(v)<14||o.push([v,i(v,S),S,fe(.45,1.32)])}qi(J,o.filter(y=>y[2]>12),[6914122,10068548,7635780]),qi(n,o,[6586934,12364611,11188286,5406279]),ru(n,i,(y,v)=>i(y,v)>-.3);let a=[],c=[],l=[];for(let y=0;y<125;y++){let v=fe(-33,33),S=fe(-37,9),E=fe(1.4,3.6),I=fe(2,12);if(!(Ze(v)<9||Ze(v)>23&&S>0)){for(let T=1;T<I-1;T+=1.6)for(let b of[-1,1])l.push([v+b*E*.21,T,S+E*.5,.31,.78,.055,6504246]),l.push([v+b*E*.5,T,S,.055,.78,.44,5847353]);a.push([v,I*.5-1,S,E,I+2,E,16767908]),c.push([v,I,S,E+.27,.42,E+.27,11557688]),y%3==0&&B(s,Zt,1475464,v,I+1.3,S,E*.68,2.8,E*.68)}}Ue(s,Ht,l),pr(Ue(s,Ht,a),1,.66,1.7,.06),Ue(s,Ht,c);for(let y of[-1,1]){for(let v=0;v<7;v++){let S=-12-v*2;B(s,Be,16769198,y*5,4,S,.68,12,.68),Te(s,16757584,y*5,10,S,1.8,.55,2)}Te(s,16769965,y*5,10.65,-18,2,1,15);for(let v=0;v<5;v++)Te(s,15051893,y*10,1-v*.4,-13,5+v,3,7+v)}Te(s,16764289,0,10.7,-12,13,1.45,2.1),B(s,new ki(5.3,28,12,0,sn,0,ye/2),1343107,0,11,-18),B(s,Zt,16760918,0,17,-18,.48,5,.48);for(let y=0;y<6;y++)Te(s,16766617,0,.32-y*.24,-15+y*.53,13+y*.35,2,8);let h=st(s,0,5.5,-12,3,16773546),u=["Dune sea","Sun dynasty","Wildwood","Inland sea"],f=[14063701,12362586,7838271,6327672],d=[10248524,2526402,1469320,2699370],g=[16764576,16769972,12446680,16756116],x=.33;L.set(0,0,34),Ct=-.156,Wn.hidden=!1,Wn.value=330;let m=ry(s,i),p=Sy(s,t),_=py(i,t,s,n,u),M=ey(i,t);Xn=y=>{x=mn(x,+Wn.value/1e3,1-hn(-4*y));let v=x*3,S=on(2,Math.floor(v)),E=Et(0,1,v-S),I=Math.round(v),T=Et(.82,1.9,v),b=Et(2.04,3,v),w=C=>ri(C[S]).lerp(ri(C[S+1]),E);e.material.color.copy(w(f)),Yt.material.uniforms.high.value.copy(w(d)),Yt.material.uniforms.low.value.copy(w(g)),J.fog.color.copy(w(g)),_n.position.set(42*oe(x*3.6),20+35*O(x*ye),-35),t.position.y=-3.5+2.64*Et(0,.89,v)+6*b,s.scale.y=.001+Et(.05,.92,v)*(1-.81*Et(1.06,2.12,v)),s.visible=v>.09,n.scale.y=.001+T,n.visible=T>.03,h.rotation.y=ht*.28,r.rotation.y=ht*.012,Hx(y,(C,U)=>Mt(i(C,U),t.position.y-.54),8,35),p(ht),m(At),_(v,x),M(y,v)}}function Wx(){Ps(2565724,16758664,.004),Yt.material.uniforms.night.value=.54,Cs(2300);let i=[],e=[],t=0,n=null,s=new Set([0]),r=ce(0,1,0),o=ce(0,0,-1),a=0,c=[[0,-12,20,12,8957788,"Home"],[-21,6,-29,11,16489829,"Ember"],[20,19,-50,16,5942168,"Jade"],[48,-10,6,10,11323125,"Frost"],[-42,32,19,9,14323917,"Rose"]];function l(f){if(f===t||n)return;let d=e[f],g=L.clone().sub(d.position).normalize(),x=d.position.clone().addScaledVector(g,c[f][3]+1.7),m=g.clone().cross(r);m.length()<.1&&(m=ce(1,0,0)),n={t:0,start:L.clone(),end:x,i:f,normal:g,side:m.normalize(),rot:Ee.quaternion.clone()},at(7,4)}c.forEach(([f,d,g,x,m,p],_)=>{let M=se(J,f,d,g);e.push(M),vc(M,x,m);let y=[],v=[];for(let S=0;S<74;S++){let E=new fi().setFromUnitVectors(ce(0,1,0),ce(fe(-1,1),fe(-1,1),fe(-1,1)).normalize()),I=ce(0,1,0).applyQuaternion(E);if(I.y>.66)continue;let T=I.multiplyScalar(x),b=new Rn().setFromQuaternion(E);v.push([...T.toArray(),fe(.5,2),fe(1,5),fe(.65,2),S%3?m:4608104,b.x,b.y,b.z])}if(Ue(M,Zt,v),st(M,0,0,0,x*1.35).rotation.x=1.3,_>0){let S=st(M,0,x+2,0,2.7);S.rotation.y=-.4}vn(M,p,()=>l(_),x*.45,200)});for(let f=0;f<480;f++){let d=fe(0,sn),g=fe(65,150);i.push([oe(d)*g,fe(-65,55),O(d)*g,fe(.1,2.1),fe(.25,4),fe(.23,2),7431818,d,d])}Ue(J,wt,i,!1),L.set(0,1.7,20),Ct=.18;let h=my(e,c,l),u=ty(e,c,l);Xn=f=>{if(n){let d=n;d.t=on(1,d.t+f*.49);let g=Et(0,1,d.t);L.lerpVectors(d.start,d.end,g).addScaledVector(d.side,O(ye*g)*7).addScaledVector(r,O(ye*g)*8),Ee.position.copy(L),Ee.up.copy(r.clone().lerp(d.normal,g).normalize()),Ee.lookAt(e[d.i].position),Ee.quaternion.slerp(d.rot,1-Et(0,.45,g));let x=ce(0,1,0).projectOnPlane(d.normal);x.length()<.1&&(x=ce(0,0,-1).projectOnPlane(d.normal));let m=new fi().setFromRotationMatrix(new Xt().lookAt(ce(),x.normalize().addScaledVector(d.normal,-.13),d.normal));Ee.quaternion.slerp(m,Et(.56,1,g)),Ee.fov=sa()+O(ye*g)*on(28,137-sa()),Ee.updateProjectionMatrix(),d.t>=1&&(t=d.i,r.copy(d.normal),o.copy(ce(0,1,0).projectOnPlane(r)),o.length()<.1&&o.copy(ce(0,0,-1).projectOnPlane(r)),o.normalize(),Ct=-.13,Ke=a=0,s.add(t),n=null,dt(s.size===5?"Five skies, one orbit":c[t][5]),s.size===5&&Ot("All five worlds visited. Walk around any horizon."))}else{o.applyAxisAngle(r,Ke-a),a=Ke;let d=o.clone().cross(r).normalize(),g=Is().applyAxisAngle(ce(0,1,0),-Ke);L.addScaledVector(d,g.x*f*7).addScaledVector(o,-g.z*f*7);let x=L.clone().sub(e[t].position).normalize();o.applyQuaternion(new fi().setFromUnitVectors(r,x)),r.copy(x),L.copy(e[t].position).addScaledVector(r,c[t][3]+1.7),Ee.position.copy(L),Ee.up.copy(r),Ee.lookAt(L.clone().addScaledVector(o,oe(Ct)).addScaledVector(r,O(Ct)))}co.slice(0,5).forEach((d,g)=>d.enabled=g!==t&&!n),h(f,t,r,o,n),u(f,t,n)}}function fd(i,e){let t=se(e),n=14111265,s=16771006,r=2694192,o=[];if(i===0){B(t,be,n,0,.69,0,.39,.43,.84),B(t,be,n,0,1.09,-.67,.51,.47,.45),B(t,wt,s,0,.97,-1,.35,.23,.32),B(t,wt,r,0,.99,-1.24,.12);for(let c of[-1,1]){B(t,Zt,n,c*.32,1.55,-.63,.19,.54,.18).rotation.z=-c*.24,B(t,wt,r,c*.235,1.16,-1,.06);for(let l of[-.43,.43])o.push(B(t,Be,r,.22*c,.32,l,.094,.66,.12))}let a=se(t,0,.72,.57);B(a,be,n,0,0,.46,.25,.27,.72),B(a,be,s,0,0,.99,.18,.18,.31),a.rotation.x=-.31,o.push(a)}else if(i===1){B(t,be,4534069,0,.1,0,.28,.31,.74),B(t,be,s,0,.27,-.53,.29,.32,.29),B(t,Zt,16491826,0,.21,-.89,.16,.37,.14).rotation.x=-ye/2;for(let a of[-1,1]){let c=se(t,a*.16,.13,0);o.push(c),B(c,be,7751740,a*.94,0,0,1.2,.13,.45);for(let l=0;l<8;l++)B(c,wt,l>4?s:3418169,a*(.4+l*.24),0,.31,.235,.087,.65).rotation.y=a*.38}}else{B(t,be,r,0,0,0,.18,.21,.38),B(t,be,16772983,0,0,.29,.19,.2,.23,!0);for(let c of[-1,1])o.push(B(t,be,11534335,c*.28,.08,0,.31,.045,.18,!0));let a=new is(16766529,5,4);t.add(a)}return t.tick=(a,c)=>{i?o.forEach((l,h)=>l.rotation.z=(h?1:-1)*.56*O(a*(i==1?5:34))):o.forEach((l,h)=>{h<4?l.rotation.x=c?.65*O(12*a+(h==1||h==2?ye:0)):0:l.rotation.y=.31*O(5*a)})},t}function Xx(i,e){let t=se(i),n=[6325875,12245503,15041358,10644430][e];B(t,be,n,0,-.43,0,2,.53,1.82);for(let r=0;r<22;r++){let o=fe(0,sn),a=fe(.15,1.57),c=a*oe(o),l=a*O(o),h=fe(.17,.46);if(e==0&&(B(t,Be,6897974,c,.14,l,.048,.46,.048),B(t,Zt,2249794,c,h+.16,l,h,2*h,h)),e==1&&(B(t,Zt,r%3?13168383:5740239,c,.46,l,h,4*h,h).rotation.z=c*.18),e==2&&(Te(t,16763289,c,h,l,h,h*2,h),B(t,Zt,11877175,c,2*h+.17,l,h,.48,h)),e==3){let u=B(t,be,r%2?15569604:11764986,c,h,l,h);st(u,0,0,0,1.43).rotation.x=1.22}}let s=B(t,new ki(2.12,32,18),new Yr({color:11067391,transparent:!0,opacity:.092,depthWrite:!1,shininess:35}),0,0,0);return s.castShadow=!1,st(t,0,0,0,2.11,16771757),st(t,0,-.41,0,2.11).rotation.x=ye*.5,t}function qx(){Ps(1512501,5849448,.014),Yt.material.uniforms.night.value=1;let i=Cs(2400),e=[],t=[],n=[],s=null,r=0,o=0,a=["Observatory","Rain garden","Glass winter","Ember city","Star nursery"],c=[2102835,3896422,9025504,12279351,4535907],l=[11233163,16769184,16312306,16763012,14912701];for(let m=0;m<5;m++){let p=se();e.push(p),p.visible=!m,pr(B(p,Be,new $n({color:c[m],roughness:.56,metalness:.24}),0,-1,0,20,1.9,20),1,4,4,.046);for(let _=0;_<5;_++)hr(p,3.92+_*2.84,.02,.032,9919801);for(let _=0;_<33;_++){let M=_*sn/33,y=O(M)*17,v=oe(M)*17,S=fe(5,18);m===1?(B(p,Be,4338745,y,S*.33,v,.6,S,.6),B(p,be,4286530,y,S*.84,v,2.4,1.5,2.4)):m===2?B(p,Zt,12315647,y,2,v,2.7,S,2.7):m!==3&&(B(p,Be,2696256,y,S*.25,v,.45,S,.45),B(p,be,16767895,y,S*.75,v,.53,.53,.53,!0))}if(m==4)for(let _=0;_<6;_++)st(p,0,3,-8,2+_*.63).rotation.x=.4*_;else for(let _ of[-1,1]){let M=m===0?_<0?1:2:m===1?_<0?2:3:m===2?_<0?3:1:_<0?1:4,y=Xx(p,M-1);y.position.set(_*3,3,-4),B(p,Be,3681868,_*3,.55,-4,1.25,1.1,1.25),st(p,_*3,1.14,-4,1.2).rotation.x=ye/2,t.push({a:y,from:m,to:M})}}let h=ay(e),u=gy(e,a);function f(m){if(!(s||!u.allowed(m))){if(n.length>=7){dt("Return one level to make room");return}u.enter(m.to),s={q:m,t:0,from:Ee.position.clone()},at(16)}}for(let m of t)m.tag=vn(m.a,m.to==5?"Take star":a[m.to],()=>f(m),-1.24);function d(){s||!n.length||(r=n.pop(),L.set(0,2.65,6.2),Wi=1,Ke=0,Ct=0,at(7),r===0&&o&&dt("A new sun for the observatory"))}let g=Ln(e[0],0,4,-6);kn("Return",d);let x=Qx(e);L.set(0,2.65,6.2),Xn=m=>{Yt.material.uniforms.high.value.set(c[r]),Yt.material.uniforms.low.value.set(l[r]),J.fog.color.set(l[r]),Yt.material.uniforms.night.value=r===0||r===4?.95:.1,e.forEach((p,_)=>p.visible=_===r),i.rotation.y=ht*.03,g.visible=!!o,g.rotation.y=ht;for(let p of t)p.tag.enabled=p.from===r&&!s&&!(p.to===5&&o),p.a.visible=p.tag.enabled||p===s?.q,p.a.position.y=3+.14*O(ht),p.a.rotation.y=.48*O(ht*.45),p.a.rotation.z=.06*oe(ht*.52);if(un.hidden=n.length===0||!!s,un.textContent="\u2191 Return to "+a[n.at(-1)],o=u.tick(m,r,n,s),h(At),x(m,r,s))for(let p of co)p.enabled=!1;if(!s){L.addScaledVector(Is(),m*(nn.ShiftLeft?8:5));let p=Math.hypot(L.x,L.z);p>14&&(L.x*=14/p,L.z*=14/p),ra(L)}if(s){let p=s;p.t+=m*.86,Ee.position.lerpVectors(p.from,p.q.a.position,Et(0,1,p.t)),Ee.lookAt(p.q.a.position),p.t>.76&&(Wi=gt((p.t-.76)*5)),p.t>=1&&(n.push(r),r=p.q.to,L.set(0,2.65,6.2),s=null,Ke=Ct=0,Wi=1,at(24))}}}function Yx(){let i=on(uc.length-1,le.step||0),e=uc[i],t=e.length-2,n=[2,4,5].includes(i),s=[20,19,18,16,15,14][i];Dn=()=>(!le.promises?.[i]&&le.step!==6?"<p>Talk to Ivo before recording an echo. He can hold the first seal or lend you five seconds on every loop in that room.</p>":"")+"<p>Click a seal to walk there. Rewind while standing on it. A replay holds the last position you recorded. In a numbered room, record the seals in order. Your body must be free to exit.</p><p>Open a gate to start a spirit rescue. Collect three pink lights before time runs out. You have saved "+(le.rescued?.length||0)+" of 6 spirits.</p>"+Mi("Six chambers",uc.map((F,W)=>F[0]+(W<(le.step||0)?". "+F[1]:"")+(le.promises?.[W]==="lead"?" Ivo holds the first seal.":le.promises?.[W]==="lend"?" Ivo lends you five seconds each loop.":"")),F=>F<(le.step||0)),Ps(529475,15567207,.018),Yt.material.uniforms.night.value=.89,gd(5784421);let r=Cs(1900);la(3947623,-.32);let o=5523033,a=[];for(let F=-7;F<=7;F++)for(let W=-9;W<=8;W++)a.push([F*2,-.46,W*2,1.97,.9,1.97,W%2?5589080:5852512]);Ue(J,Ht,a);for(let F of[-1,1]){Te(J,3417913,F*8,3,-7,12,6,1.2);for(let W=-5;W<=5;W++){let re=fe(3,11);if(B(J,Be,o,F*14,re*.5,3*W,.68,re,.68),B(J,Be,16761972,F*14,re-.33,3*W,.73,.13,.73,!0),W<0){let Q=st(J,F*8,3,-6.34,2.4+.24*W);Q.rotation.z=W*.2}}}for(let F of[-12,-4,-2.25,2.25,4,12])Te(J,5785178,F,3,-6.21,.32,6.5,.32),Te(J,16768398,F,3,-6,.044,5.8,.035,!0);for(let F=0;F<4;F++)st(J,0,4,-8-F*.18,5+F*.73);for(let F=0;F<2;F++)for(let W=0;W<20;W++){let re=(F?1:-1)*(W%2?.78:1.1);Te(J,16575686,re,.019,12-W*.94,.09,.015,.09,!0).rotation.y=.76}let c=Te(J,9462589,0,3,-7,4,6,.7);st(c,0,0,.52,.35).scale.set(1,2/3,1);let l=e.slice(2).map(([F,W])=>ce(F,0,W)),h=l.map((F,W)=>{let re=se(J,F.x,0,F.z);B(re,Be,11833429,0,.09,0,2,.17,2);let Q=st(re,0,.2,0,1.91);Q.rotation.x=ye/2;let pe=Ln(re,0,1.3,0);return pe.scale.setScalar(.55),{a:re,b:Q,c:pe,label:vn(re,"Seal "+(W+1),()=>{p=F.clone()},2.5)}}),u=Ln(J,0,2,-13),f=st(J,0,2.2,-14,3),d=vn(u,"Sanctum",()=>{y=!0,p=ce(0,0,-13)},1.7),g=[],x=[],m=0,p=null,_=le.step===6,M=!1,y=!1,v=Array.from({length:t},(F,W)=>{let re=se();for(let Q=0;Q<10;Q++)B(re,wt,7982586,0,0,0,.098,.098,.098,!0);return re}),S=st(J,0,4,-6,2.9);S.material=new Dt({color:16767649});let E=vt("Next seal",()=>{let F=l.findIndex((W,re)=>!g.some(Q=>Q.site===re));F>=0?p=l[F].clone():M&&(y=!0,p=ce(0,0,-13))}),I=vt("Undo echo",()=>{if(g.length<=z.first)return;let F=g.pop();F&&(J.remove(F.a),g.forEach(W=>W.index=0),C())}),T=i>0?Array.from({length:i%3+1},(F,W)=>{let re=se(J,0,.4,7-W*3.25),Q=Te(re,16741442,0,0,0,5,.13,.16,!0);return B(re,wt,16769674,0,0,0,.29,.29,.29,!0),re}):[];Yt.material.uniforms.high.value.set([529475,2507344,6366269,1591356,4528449,10503746][i]);function b(F=!1){let W=se(),re=new Dt({color:8190719,transparent:!0,opacity:.7});F&&re.color.set(16758106);let Q=Bn(F);return W.add(Q),Q.traverse(pe=>{pe.isMesh&&(pe.material=re)}),W.pose=(pe,de)=>{Q.tick(pe,de),F&&Q.wave(pe,!de)},st(W,0,2.62,0,.37,F?16761991:9894655).rotation.x=ye/2,W}let w=Gy(i,F=>{y=!1,p=F});function C(){w.reset(),y=!1,m=0,x=[],g.forEach(F=>F.index=0),L.set(0,1.85,13),Ke=0,Ct=-.13,p=null}function U(){if(z.talking)return;if(_){le.step>=6&&(le.step=0,delete le.promises,Bt()),Si(4);return}if(m<.1)return;if(x.every(W=>W.p.distanceToSquared(L)<.02)){g.forEach(W=>W.index=0),C();return}let F=l.findIndex(W=>Math.hypot(L.x-W.x,L.z-W.z)<2);if(F<0){dt("Stand on a seal to leave an echo"),g.forEach(W=>W.index=0),C();return}if(g.length===t){dt("Walk to the gate.");return}if(n&&F!==g.length){dt("Record seal "+(g.length+1)+" first"),g.forEach(W=>W.index=0),C();return}if(g.some(W=>W.site===F)){dt("That seal already has an echo.");return}g.push({a:b(),trail:x,site:F}),g.forEach(W=>W.index=0),C(),Wi=.8,dt("Echo "+g.length+" awakens")}C();let D=Zx(i),z=Jx(i,l,g,b,C);kn("Rewind",U),_&&(w.tick(!1,!0),ra(L),Ot("Your brother is free."),Kt("6 of 6"),un.textContent="Play again",E.hidden=I.hidden=!0,c.position.y=10),Xn=F=>{if(r.rotation.y=ht*.018,u.rotation.y=ht,f.rotation.z=ht,_){z.tick(At,!0);return}if(D(At),z.tick(At,_),z.talking){un.hidden=!0,E.hidden=I.hidden=!0;return}un.hidden=E.hidden=!1,m+=F;let W=Is();W.length()&&(p=null,y=!1),y&&(p=ce(0,0,L.z>.4?0:-13)),S.rotation.z=ht*.2,T.forEach((de,Ie)=>{de.position.x=O(m*(1.4+i*.11)+Ie*2)*10,de.rotation.y=.36*oe(m*3)}),M?T.forEach(de=>de.visible=!1):T.forEach(de=>de.visible=!0),v.forEach((de,Ie)=>{de.visible=Ie<g.length,de.visible&&de.children.forEach((Re,ee)=>{Re.position.copy(g[Ie].trail[Math.floor(ee*g[Ie].trail.length/10)].p),Re.position.y=.3})}),p&&(W.copy(p).sub(L),W.y=0,W.length()<.15?(p=null,W.set(0,0,0)):W.normalize());let re=L.clone();if(L.addScaledVector(W,F*6.7),L.x=gt(L.x,-13,13),L.z=gt(L.z,-17,15),Ze(L.z+7)<1.02&&(!M||Ze(L.x)>1.75)&&(L.z=re.z,Ze(L.z+7)<1.02&&(L.x=re.x)),!M&&!l.some(de=>Math.hypot(de.x-L.x,de.z-L.z)<1.8)&&T.some(de=>Ze(de.position.x-L.x)<2.45&&Ze(L.z-de.position.z)<.32)){g.forEach(de=>de.index=0),C(),dt("The beam caught you. Your echoes remain."),Wi=.43;return}x.push({t:m,p:L.clone()}),g.forEach(de=>{let Ie=de.index||0;for(;Ie+1<de.trail.length&&de.trail[Ie+1].t<m;)Ie++;de.index=Ie;let Re=de.trail[Ie],ee=de.trail[Ie+1]||Re,ie=ee.p.clone().sub(Re.p);ie.lengthSq()>1e-5&&(de.a.rotation.y=Math.atan2(-ie.x,-ie.z)),de.a.pose(m,ie.lengthSq()>1e-5),de.a.position.lerpVectors(Re.p,ee.p,gt((m-Re.t)/Mt(1e-4,ee.t-Re.t))),de.a.visible=m>.21||de.brother,de.a.position.y=.12*O(4*ht)});let Q=0;h.forEach(({a:de,b:Ie,c:Re,label:ee},ie)=>{let we=[L,...g.map(We=>We.a.position)].some(We=>Math.hypot(We.x-de.position.x,We.z-de.position.z)<2);we&&Q++,Re.rotation.y=ht,Re.visible=!we,Ie.material=we?G:Z,ee.el.textContent=we?"Held":"Seal "+(ie+1)}),Q===t&&!M&&at(24),M=Q===t&&g.length===t,d.enabled=M,c.position.y=mn(c.position.y,M?9.5:3,1-hn(-6*F));let pe=l.findIndex(de=>Math.hypot(L.x-de.x,L.z-de.z)<2);ra(L),Kt(Mt(0,s+z.bonus-m).toFixed(1)+" s    "+Q+" of "+t+" seals    "+g.length+(g.length===1?" echo":" echoes")),rn("Chamber "+(i+1)+" of 6    "+e[0]),E.textContent=g.length===t?"Enter gate":"Next seal",I.hidden=g.length<=z.first,Ot(M?"Enter the sanctum.":g.length===t?"Wait for the echoes to arrive.":pe>=0?"Rewind to leave an echo.":(n?"Record seal "+(g.length+1)+" next. ":"Stand on a seal and rewind. ")+(i?"Dodge the sweeping beams.":"")),w.tick(M,_),L.z<-11&&Ze(L.x)<3&&(w.tick(!1,!0),_=!0,le.step=i+1,Bt(),Jt(e[0],i===5&&le.rescued?.length===6?"Seven shadows stretch across the pier. Your brother steps aboard last. No one is left behind.":z.finalLine(e[1]),u.position.clone(),5),Ot(i===5?"Your brother is free.":"Beyond the door, another bell."),Kt(g.length+" echoes"),E.hidden=I.hidden=!0,un.textContent=i===5?"Play again":"Next chamber"),m>=s+z.bonus&&!_&&(g.forEach(de=>de.index=0),C(),dt("The bell turns back time."))};let G=new Dt({color:7471091}),Z=new Dt({color:16768392})}var dd=[["Ivo","I know that look. You\u2019re about to run back for me. Let me help this time."],["The crossing","The keeper takes a second each time we cross. I kept a few in my sleeve."],["The orchard","Do you remember the pear tree? You used to climb first and tell me where to put my feet."],["Low tide","I can hear the sea through these boards. Our boat must still be out there."],["The choir","Those voices belong to the people we left behind. We still have time to turn back."],["One more morning","This is the door I held for you. I want to know what it feels like to walk through it."]];function Zx(i){let n=[],s=[3417147,1655896,4282433,2314342,4793673,8475214],r=[],o=[];for(let a=-8;a<=8;a++)for(let c of[-1,1])r.push([c*13.2,.018,a*1.8,1.28,.034,1.65,s[i]]),o.push([c*12.4,.034,a*1.8,.045,.03,1.78,i%2?9172716:16761971]);if(i===0){let a=se(J,0,11,-7);B(a,new vi(1.1,2.3,3.1,32),12875826,0,-1.5,0),st(a,0,-3,0,2.34,16761971).rotation.x=ye/2,B(a,be,16761971,0,-3.3,0,.48,.8,.48,!0),n.push(c=>a.rotation.z=.22*O(c*1.7));for(let c of[-1,1])for(let l=0;l<5;l++){let h=se(J,c*(5+l*2),7+l%3,4-l*2);B(h,Be,10307120,0,0,0,.41,1.3,.41),B(h,be,16758614,0,.03,0,.52,.57,.52,!0),n.push(u=>h.position.y=6+l%3+.53*O(u+l))}}else if(i===1)for(let a=-11;a<16;a+=5){let c=st(J,0,0,a,15,9172716);c.scale.y=.81;for(let l of[-1,1])for(let h=0;h<8;h++){let u=(h+.5)*ye/16;r.push([l*15*oe(u),12.4*O(u),a,1.4,3.1,1.2,3499139,0,0,u*l])}}else if(i===2){let a=[];for(let l of[-1,1])for(let h=0;h<8;h++)a.push([l*(15+h%2*3),0,13-h*3.7,1.4+h%3*.35]);qi(J,a,[14106659,16751429,12000822]);let c=Ue(J,wt,It(440,()=>[fe(-14,14),fe(0,10),fe(-8,15),.09,.03,.16,16755275,fe(0,3),fe(0,6)]),!1,new Dt);n.push(l=>{c.rotation.y=l*.048,c.position.y=O(l*.5)*1.4})}else if(i===3){for(let a=0;a<18;a++){let c=se(J,(a%2?1:-1)*(16+a%3*3),0,14-a*1.65);B(c,wt,7482919,0,0,0,1.4,.74,3.6),B(c,Be,3680054,0,2,0,.082,5,.082),B(c,Zt,a%3?16502448:13521718,0,2.8,.8,.09,3.8,1.18),n.push(l=>{c.position.y=O(l+a)*.48,c.rotation.z=.17*O(l+a)})}for(let a=0;a<28;a++)r.push([0,.022,14-a,24,.03,.96,a%2?3496053:4022394])}else if(i===4)for(let a of[-1,1])for(let c=0;c<26;c++){let l=a*(3+c*.52),h=7+O(c*.53)*3+c*.29,u=se(J,l,h*.5,-8.8);B(u,Be,12285777,0,0,0,.23,h,.23),B(u,Be,16761971,0,h*.5,0,.25,.24,.25,!0),n.push(f=>u.position.y=h*.5+.9*O(3*f+c*.5))}else{let a=B(J,be,16762233,0,14,-56,10,10,10,!0);n.push(c=>a.position.y=14+O(c*.16)*2);for(let c=0;c<14;c++){let l=st(J,0,0,-18-c*2,10+c*.35,16761971);l.scale.y=1.5}for(let c of[-1,1])for(let l=0;l<60;l++)o.push([c*(3+fe(0,11)),fe(7,15),fe(-14,15),.08,.45,.08,16761971])}return Ue(J,Ht,r),Ue(J,Ht,o,!1,new Dt),a=>n.forEach(c=>c(a))}function Jx(i,e,t,n,s){let r=Bn(!0);J.add(r),r.position.set(3.6,.06,6),r.rotation.y=ye;let o=vn(r,"Talk to Ivo",x,2.8,30),a=le.promises||{},c=!1,l=a[i]||"",h=0,u=vt("Ivo takes the first seal",()=>p("lead")),f=vt("Borrow five seconds",()=>p("lend")),d=vt("Decide later",()=>{c=!1,g()});function g(){document.body.classList.toggle("conversation",c),$("h1").textContent=c?"Ivo":"Afterlife",$("#chapter").textContent=c?uc[i][0]:uo[4][0],u.hidden=f.hidden=d.hidden=!c,c&&(Ot(dd[i][1]),rn(i>0&&a[i-1]==="lead"?"Ivo remembers leading you through the last gate.":"Ivo is waiting for your answer."),Kt("Choose what Ivo does"))}function x(){!o.enabled||et||(c=!0,h=At,Fi(),g())}function m(){if(t.length)return;let _=e[0],M=[];for(let y=0;y<=60;y++){let v=y/60;M.push({t:v*2.7,p:ce(3.6,1.85,6).lerp(ce(_.x,1.85,_.z),v)})}t.push({a:n(!0),trail:M,site:0,brother:!0}),s()}function p(_){c&&(l=_,a[i]=_,le.promises=a,Bt(),c=!1,o.enabled=!1,g(),ra(L),_==="lead"?m():s(),Jt(dd[i][0],_==="lead"?"Follow my footsteps. I\u2019ll keep the first seal lit.":"Take five of my seconds. Spend them on someone who needs them.",r.position.clone().add(ce(0,1.3,0)),4,3))}return g(),l==="lead"&&m(),{get talking(){return c},get bonus(){return l==="lend"?5:0},get first(){return l==="lead"?1:0},tick(_,M){if(c){let y=Et(0,.58,_-h),v=r.position.clone().add(ce(0,1.6,0));Ee.position.copy(L).lerp(v.clone().add(ce(-1.35,.28,3.15)),y),Ee.lookAt(v)}o.enabled=!M&&!l&&!c&&!t.length,r.visible=o.enabled||c||!M&&l==="lend",r.visible&&(r.tick(_,!1),r.rotation.y=Math.atan2(r.position.x-L.x,r.position.z-L.z),r.wave?.(_,o.enabled||c))},finalLine(_){let M=Object.values(a).filter(y=>y==="lead").length;return i===5&&Object.keys(a).length>=5?M>=3?"Ivo steps onto the boat first. He turns and holds out his hand. This time we leave together.":"The bell falls silent. Ivo gives me one last second. We spend it watching the sun rise.":l==="lead"?"Ivo kept his promise. "+_:l==="lend"?"The keeper crosses five seconds off his ledger. "+_:_}}}var Xi=!1,ho=()=>Je===4&&!mt&&!cn&&!Xi;$("#shore").onclick=()=>{Xi=!Xi,Si(4)};var Kx=["My brother held the gate. I ran for the boat.","I jumped overboard when I heard him calling.","The drowned gave me their wings. Now I can go back."],na=[[0,0,64,13,"The ferry landing"],[-48,-105,47,22,"The windmill"],[106,-68,62,34,"Cinder village"],[-138,36,58,16,"The lavender grove"],[76,143,64,26,"The observatory"],[0,-236,51,28,"The gate"],[-166,-187,46,47,"West crag"],[182,32,40,14,"The shallows"]];function Ri(i,e){let t=-4;for(let[n,s,r,o]of na){let a=(i-n)/r,c=(e-s)/r,l=a*a+c*c;l<1.4&&(t=Mt(t,o*(1-Et(.04,1.18,l))-4))}return t+(.48*O(i*.24+e*.09)+.34*oe(e*.38)+1.2*O(i*.1)*oe(e*.13))*Et(0,10,Math.hypot(i,e))}function $x(i){Ps(1589108,16762005,.0046);let e=su(Ri,(m,p,_)=>_<1.5?15978132:_>36?13422294:_>24?7959155:m<-80?9594760:p<-175?4814455:9674825,650,352);e.material.flatShading=!1;let t=B(J,new ii(1480,1480).rotateX(-ye/2),Md(552579));t.castShadow=t.receiveShadow=!1;let n=[],s=[],r=[],o=[],a=[],c=[],l=[],h=[],u=[];for(let m=0;m<240;m++){let p=m*2.4,_=fe(313,474),M=fe(40,174);u.push([_*O(p),-14,_*oe(p),fe(30,89),M*(.6+.4*O(5*p))*(.26+.74*Et(.04,.5,Ze(O(p)))),fe(34,82),3950950,.08,p,fe(-.26,.26)])}for(let[m,p,_,M]of na)for(let y=0;y<490;y++){let v=fe(0,sn),S=_*nu(fe(.05,1.16)),E=m+S*O(v),I=p+S*oe(v),T=Ri(E,I),b=fe(.25,2.5);if(T<2)s.push([E,T-.64,I,b,b*.72,b*.89,5525862,v,y,.16]);else if(y%4===0&&Ze(E)>7){let w=fe(.65,1.6);if(m===-138&&y%16===0)h.push([E,T,I,w]);else{c.push([E,T+w,I,.2*w,4*w,.2*w,4796472]);for(let C=0;C<21;C++){let U=C*2.4,D=w*(1.25-C*.043);n.push([E+D*.72*oe(U),T+(1.8+C*.18)*w,I+D*.72*O(U),D*.54,w*.63,D*.86,[2050373,2973782,4421993][C%3],.54,-U+ye/2,.12])}for(let C=0;C<4;C++)a.push([E,T+(2.1+C)*w,I,(1.7-.29*C)*w,3*w,(1.7-.29*C)*w,[1326915,2512470,3699301,6456919][C]])}}else if(T>2)for(let w=0;w<7;w++)l.push([E+fe(-.8,.8),T+fe(.01,.26),I+fe(-.8,.8),.13,.17,.12,y%3?16760675:16774349])}ru(J,Ri,(m,p)=>Ri(m,p)>1,19e3),qi(J,h,[15234958,15115463,10970784]);for(let m=0;m<12;m++){let p=25,_=-29-m*16,M=32+m*.68;if(!(m===5||m===8)&&(i.push({x:p,z:_,w:2.5,d:2,top:M+.75}),r.push([p,M/2-3,_,5,M+6,4,5589080],[p,M,_,6,1.5,6,11565651]),![4,7,11].includes(m))){i.push({x:p,z:_-8,w:2.5,d:8.05,top:M+1.6,low:M-.2});for(let y=0;y<18;y++){let v=ye*(y+.5)/18;r.push([p,M-9+8*O(v),_-8+8*oe(v),4.6,2.1,1.48,y%3?9857105:15121026,-v+ye/2])}r.push([p,M+1,_-8,5,1.2,16.1,4734033]),o.push([p-2.52,M+1,_-8,.12,.16,16,16761959])}}for(let m=0;m<24;m++){let p=m*2.4,_=fe(12,41),M=106+O(p)*_,y=-68+oe(p)*_,v=Ri(M,y),S=fe(4,10);i.push({x:M,z:y,w:2.5,d:2.5,top:v+S+.35}),r.push([M,v+S/2-3,y,5,S+6,5,11950915],[M,v+S,y,6,.65,6,4467269]),a.push([M,v+S+2,y,4,4,4,5321809]);for(let E=0;E<3;E++)for(let I of[-1,1])o.push([M+I*1.22,v+S-1.5-E*2,y+2.52,.68,1.1,.09,16763749])}let f=se(J,-55,Ri(-55,-105),-105);B(f,new vi(2.3,4,16,18),15520940,0,6,0),B(f,Zt,10371138,0,16,0,3.7,5,3.7);let d=se(f,0,12,3.5);for(let m=0;m<4;m++){let p=se(d);p.rotation.z=m*ye/2,Te(p,4667202,0,5,0,.27,10,.3),Te(p,16768430,1,6,0,1.8,7,.1);for(let _=3;_<10;_++)Te(p,8538417,1,_,.1,2,.11,.1)}let g=se(J,84,Ri(84,143)+9,143);for(let m=0;m<7;m++)st(g,0,0,0,8+m*.2,16759651).rotation.y=m*.46;for(let m of[-1,1])for(let p=0;p<5;p++){let _=m*(13+p*4),M=60-p*9;r.push([_,M/2,-242,4,M,9,2699848]),a.push([_,M+5,-242,3,12,4,14460774])}let x=se(J,0,56,-246);B(x,be,1445671,0,0,0,19,19,3,!0);for(let m=0;m<5;m++)st(x,0,0,0,19+m*.8,16759656).rotation.x=.06*m;for(let m=0;m<70;m++){let p=m*sn/70;Te(x,16766360,25*O(p),25*oe(p),0,.14,m%5?2:7,.2,!0).rotation.z=-p}return Ue(J,new vi(.13,1,2,7),u,!1),Ue(J,wt,n,!1),Ue(J,wt,s,!1),pr(Ue(J,Ht,r),1,1.5,2,.065),Ue(J,Zt,a),Ue(J,Be,c),Ue(J,wt,l,!1),Ue(J,Ht,o,!1,new Dt),m=>{d.rotation.z=m*.47,g.rotation.y=m*.34,x.rotation.z=m*.06}}function jx(){let i=[],e=$x(i),t=Bn(),n=Bn(!0),s=ce(),r=Q=>{let[pe,de]=na[Q];return ce(pe,Ri(pe,de),de)},o=r(5);n.position.copy(o),n.rotation.y=ye;let a=le.rescues??=[],c=new Set(le.caught||[]),l=!1,h=0,u=null,f=!1,d=c.size;L.copy(r(0)),Ct=-.065,$("#chapter").textContent="The drowned coast";let g=new qr([[-10,15,-13],[-68,37,-96],[-153,68,-184],[0,75,-224],[92,58,-80],[164,45,32],[70,51,141],[-125,36,48]].map(Q=>ce(...Q)),!0),x=pc(J,xo[4].colors,!0);x.scale.setScalar(3.2);let m=!1,p=0,_=!1;function M(){et||f||m||L.distanceTo(x.position)>46||(m=!0,l=!1,_=!1,s.set(0,0,0),at(26),dt("Space to jump off and fly"))}let y=vn(x,"Ride the sky ray",M,2.9,52),v=[-1,1].map(Q=>{let pe=se(t,0,1.48,0);for(let de=0;de<16;de++){let Ie=de/15,Re=B(pe,be,de%3?16771770:8452095,Q*(.32+Ie*3.1),.8*O(Ie*2.55),.5+.3*Ie,.163,.105,1.36-.74*Ie,!0);Re.rotation.y=Q*(.08+.56*Ie)}return pe}),S=[["Neri","The wind tore my letters out of my hands. Will you catch them?","One envelope has your name on it. Ivo paid for two tickets."],["Sol","The fire took our roofs. I can still hear the swifts under the tiles.","Three small hearts beat inside your coat. Ivo opened the cages before the fire."],["Ona","I planted a tree for each of my daughters. Follow the blooms to find them.","They\u2019re taller than I am now. Tell Ivo I kept his scarf."],["Tavi","My constellations drifted out to sea. Bring me the brightest three.","I watched your brother turn the ferry around. He was looking for you."]],E=S.map(([Q,pe,de],Ie)=>{let Re=r(Ie+1),ee=Bn();ee.position.copy(Re);let ie=se(J,Re.x,Re.y+4,Re.z);B(ie,be,16762726,0,0,0,.64,1,.64,!0),st(ie,0,0,0,1.55,16766327);let we=Array.from({length:3},(ke,rt)=>{let kt=se();kt.name="voice";let N=[16772012,10354175,16746685,16768084][Ie];B(kt,be,N,0,0,0,.43,.43,.43,!0);for(let Nt of[-1,1])B(kt,be,N,Nt*.72,0,0,.87,.09,.37,!0);return kt}),We=vn(ee,"Hear "+Q,()=>{et||L.distanceTo(Re)>17||(_=!1,u=Ie,d=0,c.clear(),le.caught=[],le.focus=Ie,Bt(),Jt(Q,pe,Re.clone().add(ce(0,1.7,0)),5,4))},3,24);return{origin:Re,host:ee,lamp:ie,motes:we,mark:We,name:Q,finish:de}});Number.isInteger(le.focus)&&!a.includes(le.focus)&&(u=le.focus);let I=vn(n,"Talk to Ivo",()=>{et||L.distanceTo(o)>18||(f=!0,Jt("Ivo",a.length===4?"Every light is back. We can leave the gate open for whoever comes next.":"I stayed so the others could cross. Will you stay with me, or take me home?",o.clone().add(ce(0,1.5,0)),5,4))},3,26);function T(Q){f&&(f=!1,le.fate=Q,Bt(),Jt("The last ferry",Q==="stay"?"We light two lanterns on the pier. In the dark, a third answers.":a.length===4?"The ferry is full of familiar voices. For the first time in years, my brother sleeps.":"Ivo steps aboard. For miles we hear the wind calling out the names of those still lost.",n.position.clone(),7,10))}let b=vt("Keep the lighthouse",()=>T("stay")),w=vt("Sail together",()=>T("sail")),C=vt("Keep exploring",()=>f=!1),U=o;function D(){_=u!==null,!m&&z()}function z(){let Q=U.clone().sub(L);Ke=Math.atan2(-Q.x,-Q.z),Ct=gt(Math.atan2(Q.y,Math.hypot(Q.x,Q.z))-.065,-.7,.55)}let G=vt("Face call",D);cs=Q=>{Q==="KeyF"&&D()};function Z(){m&&(m=!1,L.y+=3,s.set(0,0,0)),l=!l,s.y=l?9:-5,at(l?24:12)}Dn=()=>"<p>Find Ivo beneath the eclipse. You can fly straight to him or help the islanders first. Return to him whenever you like.</p><p>Spread your wings and move forward. Look up to climb or down to dive. Fold your wings to land. Skim the sea on foot. Select Face call to track a flying light as you move. Drag to steer freely. Click the passing sky ray for a ride. Jump off above any island.</p>"+S.map(([Q,,pe],de)=>"<h3>"+na[de+1][4]+"</h3><p>"+Q+". "+(a.includes(de)?pe:"Listen for a call near the lantern.")+"</p>").join("")+(le.fate?"<p>"+(le.fate==="stay"?"You keep the lighthouse with Ivo.":"Ivo sails with you.")+"</p>":"");let F=Array.from({length:36},()=>B(J,wt,16768929,0,0,0,.08,.08,.08,!0)),W=ce(),re=iy();Xn=Q=>{let pe=At;if(e(pe),re(Q,m||f)){G.hidden=!0,y.enabled=!1,I.enabled=!1,b.hidden=C.hidden=w.hidden=!0;for(let Me of E)Me.mark.enabled=!1;l=!1,_=!1,s.set(0,0,0),t.position.copy(L).add(ce(0,0,-2).applyAxisAngle(ce(0,1,0),Ke)),t.rotation.set(0,Ke,0),t.tick(pe,!1);for(let Me of[...v,...F])Me.visible=!1;return}for(let Me of v)Me.visible=!0;(m||p>0||L.lengthSq()>245)&&(p=(p+Q/82)%1),x.position.copy(g.getPointAt(p));let de=g.getTangentAt(p);x.rotation.y=Math.atan2(-de.x,-de.z),x.flap(pe*.55,!1,.2),x.rotation.z=.08*O(pe*.7),y.enabled=!m&&!f&&L.distanceTo(x.position)<46,_&&u!==null&&!Sn&&Ze(Di)+Ze(Ui)<.005?z():(Sn||Ze(Di)+Ze(Ui)>.005)&&(_=!1),m&&(Ke=x.rotation.y,Ct=-.24);let Ie=m?ce():Is(),Re=Ie.lengthSq()>.01,ee=nn.ShiftLeft||nn.ShiftRight;f&&Re&&(f=!1);let ie=(Me,_e)=>Mt(.08,Ri(Me,_e)),we=l?ee?41:23:ie(L.x,L.z)<.2?16:ee?12:7;W.set(-O(Ke),0,-oe(Ke));let We=l?Ie.dot(W)*O(Ct+.065)*we:0;s.x=mn(s.x,Ie.x*we,1-hn(-Q*8)),s.z=mn(s.z,Ie.z*we,1-hn(-Q*8)),s.y=l?mn(s.y,We,1-hn(-Q*3)):Mt(-36,s.y-Q*32),L.addScaledVector(s,Q),L.x=gt(L.x,-277,277),L.z=gt(L.z,-277,277);let ke=ie(L.x,L.z);if(!m)for(let Me of i){let _e=L.x-Me.x,Pe=L.z-Me.z,lt=Me.w+.35-Ze(_e),Oe=Me.d+.35-Ze(Pe);lt<=0||Oe<=0||L.y+2<(Me.low??-1/0)||(L.y-s.y*Q>=Me.top-1.1?ke=Mt(ke,Me.top):lt<Oe?(L.x+=Math.sign(_e||1)*lt,s.x=0):(L.z+=Math.sign(Pe||1)*Oe,s.z=0))}if(L.y<ke+(l?2.2:0)&&(L.y=ke+(l?2.2:0),s.y=Mt(s.y,0)),L.y=on(L.y,126),m&&(L.copy(x.position),L.y+=1.32,s.set(0,0,0),t.rotation.y=Ke),t.position.copy(L),t.tick(pe,Re&&!l),Re){let Me=Math.atan2(-Ie.x,-Ie.z)-t.rotation.y;t.rotation.y+=Math.atan2(O(Me),oe(Me))*(1-hn(-Q*12))}t.rotation.x=mn(t.rotation.x,l&&Re?-.62:0,1-hn(-Q*7)),t.rotation.z=mn(t.rotation.z,l?.35*(Ie.z*O(Ke)-Ie.x*oe(Ke)):0,1-hn(-Q*6)),h=mn(h,l?1:.001,1-hn(-Q*8)),v.forEach((Me,_e)=>{Me.scale.setScalar(h),Me.rotation.z=(_e?1:-1)*O(pe*5)*.28}),F.forEach((Me,_e)=>{let Pe=_e<2?L:F[_e-2].position;_e<2?Me.position.copy(t.localToWorld(ce((_e?1:-1)*h*3.1,1.5,.6))):Me.position.lerp(Pe,1-hn(-Q*22)),Me.visible=Re&&(l||ke<.2),Me.scale.setScalar((1-_e/36)*.16)}),_n.target.position.copy(L),_n.target.updateMatrixWorld(),_n.position.copy(L).add(ce(45,38,-65)),Yt.material.uniforms.night.value=.18+.13*O(pe*.017),le.fate==="stay"?(Yt.material.uniforms.night.value=.72,_n.intensity=1.6):_n.intensity=3.15,le.fate==="sail"?(n.position.lerp(L.clone().add(ce(2,0,1)),1-hn(-Q*3)),n.rotation.y=t.rotation.y):n.position.copy(o),n.tick(pe,le.fate==="sail"&&Re),n.wave(pe,le.fate!=="sail"),I.enabled=!m&&!f&&L.distanceTo(o)<18;let rt=I.enabled?I:null,kt=1/0;U=o;for(let[Me,_e]of E.entries()){let Pe=L.distanceTo(_e.origin),lt=a.includes(Me),Oe=u===Me;_e.host.tick(pe,!1),_e.host.wave(pe,!lt),_e.host.rotation.y=Math.atan2(_e.origin.x-L.x,_e.origin.z-L.z),_e.lamp.rotation.y=pe,_e.lamp.position.y=_e.origin.y+4+.35*O(pe*2),_e.lamp.visible=!lt,_e.mark.enabled=!m&&!lt&&!Oe&&Pe<17,_e.mark.enabled&&(rt=_e.mark),!lt&&u===null&&Pe<kt&&(U=_e.origin,kt=Pe),_e.motes.forEach((tt,Ut)=>{if(tt.visible=Oe&&!c.has(Ut),!tt.visible)return;let Rt=Ut*2.1+pe*[.17,.38,.13,.24][Me],P=[21,31,17,46][Me]+Ut*3;tt.position.copy(_e.origin).add(ce(P*oe(Rt),[6,13,3,22][Me]+Ut*2+O(Rt*3)*2,P*O(Rt))),tt.rotation.y=-Rt,tt.rotation.z=O(pe*7)*.26,!m&&L.distanceTo(tt.position)<6&&(_=!1,tt.visible=!1,c.add(Ut),d=c.size,le.caught=[...c],Bt(),at(21+d*4),d===3?(a.push(Me),u=null,delete le.focus,delete le.caught,Bt(),Jt(_e.name,_e.finish,_e.origin,5,7)):dt(d+" of 3 voices"))})}if(u!==null){let Me=E[u];U=Me.motes.find(_e=>_e.visible)?.position||Me.origin}u===null&&L.distanceTo(o)<45&&(U=o);let N=na.find(([Me,_e,Pe])=>Math.hypot(Me-L.x,_e-L.z)<Pe);rn(N?.[4]||"The open sea"),Ot(m?"Jump off above any island. Your wings open automatically.":f?"What do we do now?":rt?rt.el.textContent:u!==null?"Fly through the lights for "+E[u].name+".  "+d+" of 3":le.fate?"Explore the coast.":a.length===4?"Return to Ivo beneath the eclipse.":"Find Ivo beneath the eclipse or follow a call."),Kt(f?"":Pi(U)+"    "+a.length+" of 4 stories"),b.hidden=w.hidden=C.hidden=!f,G.hidden=f||m,kn(m?"Jump off":f?"":rt?rt.el.textContent:l?"Fold wings":"Spread wings",rt?rt.fn:Z);let Nt=(m?19:l?10:6)*dr;Ee.position.copy(L).addScaledVector(W,-Nt*oe(Ct)),Ee.position.y+=2.3-Nt*O(Ct),Ee.position.y=Mt(Ee.position.y,ie(Ee.position.x,Ee.position.z)+1.12),Ee.lookAt(L.clone().add(ce(0,1.5,0)))}}function ca(i,e){let t=Dn;Dn=()=>"<h3>"+i+"</h3><p>"+e()+"</p>"+(t?.()||"")}function hr(i,e,t,n,s){let r=new Ks(e,n,7,120),o=B(i,r,s,0,t,0);return o.rotation.x=ye/2,o}function Qx(i){let s=[[0,"Read the timetable","An extra stop is pencilled in. \u2018Mara, age eight. Wait by the pump in Rain garden.\u2019"],[1,"Prime the pump","Water rushes under the table. Across the glass, a wheel starts turning in Glass winter."],[2,"Turn the heater on","A mitten thaws on the rail. The name inside it is mine. Find the engine in Ember city."],[3,"Start the engine","Grandfather drove this train every winter. I used to think the noise was thunder. Go back to the observatory."],[0,"Ring the station bell","He steps off with a paper bag. \u2018Plums,\u2019 he says. \u2018You always ate the red ones first.\u2019"]],r=le.rail||0,o=se(),a=[],c=[],l=[],h=[];for(let b=0;b<220;b++){let w=b*sn/220;c.push([11*O(w),.07,11*oe(w),.21,.12,1.53,5319736,0,w])}Ue(o,Ht,c,!1);for(let b of[10.57,11.43])a.push(hr(o,b,.18,.065,14393939));let u=It(5,b=>{let w=se(o),C=se(w,0,.51,11);Te(C,5319736,0,.13,0,2.57,.29,1.3);for(let U of[-1,1])for(let D of[-.83,.83])B(C,Be,2105399,D,-.015,.51*U,.29,.11,.29).rotation.x=ye/2,B(C,Be,14393939,D,-.015,.58*U,.16,.05,.16).rotation.x=ye/2;if(b===0)B(C,Be,1466724,.22,.8,0,.5,1.9,.5).rotation.z=ye/2,B(C,Be,2105399,.82,1.42,0,.17,.8,.17),B(C,Be,14393939,.82,1.84,0,.24,.12,.24),Te(C,9516586,-.78,1,0,.92,1.48,1.19),B(C,be,16772250,1.21,.84,0,.18,.18,.18,!0);else{Te(C,1264211,0,.92,0,2.38,1.4,1.18);for(let U of[-1,1])for(let D of[-.81,-.27,.27,.81])Te(C,16766085,D,1.12,U*.6,.39,.56,.04,!0)}return Te(C,14393939,b?0:-.78,1.76,0,b?2.54:1.22,.13,1.38),w}),f=It(14,()=>B(o,be,new Dt({color:16772305,transparent:!0,depthWrite:!1}))),d=Bn(!0);i[0].add(d),d.position.set(-1.55,0,1.4),d.rotation.y=ye;let g=se(d,.49,.69,-.25);Te(g,14064981,0,0,0,.38,.47,.28);for(let b=0;b<5;b++)B(g,be,b%2?9578308:11807533,.119*O(b*2.4),.24+.027*b,.07*oe(b*2.4),.085);B(d,be,12760484,0,1.76,-.208,.198,.17,.126);for(let b of[-1,1]){let w=B(d,new Ks(.088,.012,5,16),12098912,b*.11,1.97,-.267);w.rotation.y=-b*.24}for(let b=0;b<24;b++){let w=b*sn/24,C=15.6*O(w),U=15.6*oe(w);for(let D=0;D<3;D++){l.push([C,2.2+4*D,U,.41,4.1,.41,2105399,0,w],[C,4.1+4*D,U,.74,.21,.74,14393939,0,w]);for(let z=0;z<9;z++){let G=(b+z/9)*sn/24;l.push([15.6*O(G),3.68+4*D+1.41*O(ye*z/9),15.6*oe(G),.54,.27,.39,5319736,0,G,Math.atan(-oe(ye*z/9))])}}h.push([C,6.9,U,.27,1.6,.27,16763506])}Ue(i[0],Ht,l),Ue(i[0],Be,h,!1,new Dt);let x=se(i[0],0,7.3,-12.6);for(let b=0;b<4;b++)st(x,0,0,-b*.11,3.72+b*.15,15185525);let m=[];for(let b=0;b<60;b++){let w=sn*b/60;m.push([3.42*O(w),3.42*oe(w),0,.07,b%5?.18:.55,.08,16767622,0,0,-w])}Ue(x,Ht,m,!1,new Dt);let p=se(x);Te(p,14393939,0,1.4,.1,.12,3.8,.12);for(let[b,w]of i.entries()){let C=[],U=[];for(let D=0;D<120;D++){let z=D*sn/120;C.push([7.6*O(z),0,7.6*oe(z),.38,.055,4.55,[5782083,8609857,6656677,6438206,5325683][b],0,z]),U.push([9.55*O(z),.06,9.55*oe(z),.06,.06,.06,14393939])}Ue(w,Ht,C,!1),Ue(w,be,U,!1);for(let D of[5.28,9.91,12.34])hr(w,D,.06,.05,14393939)}let _=[1,2,3,4].map(b=>{let w=new yn,C=[];for(let D=0;D<1350;D++)C.push(fe(-16,16),fe(0,15),fe(-16,16));w.setAttribute("position",new qt(C,3));let U=new qs(w,new vs({color:[0,8711423,16777215,16750899,11522559][b],size:[0,.038,.082,.06,.04][b]}));return U.material.transparent=!0,iu(U.material),i[b].add(U),w.attributes.position}),M=i.map((b,w)=>{let C=se(b,-4.25,0,.25);if(B(C,Be,2105399,0,.61,0,.61,1.22,.61),hr(C,.61,1.2,.066,14393939),w===0){Te(C,5319736,0,1.72,0,1.48,.98,.16);for(let U=0;U<5;U++)Te(C,16767645,-.09,1.39+U*.16,.1,.84+.31*O(U*7),.048,.032,!0)}else w===1?(B(C,Be,2646101,0,1.65,0,.24,1,.24),Te(C,14393939,.24,2.16,0,.98,.08,.16).rotation.z=.22):w===2?B(C,Zt,11723258,0,2,0,.59,1.88,.59):B(C,be,14393939,0,1.72,0,.4);return vn(C,"",()=>{if(et||!s[r]||s[r][0]!==w)return;let[,U,D]=s[r++];le.rail=r,Bt(),d.visible=r===5,Jt(U,D,r===5?d.position.clone().add(ce(0,1,0)):C.position.clone().add(ce(0,1,0)),6,2.4)},1.17,18)}),y=se(i[2],0,4,-9);for(let b=0;b<14;b++)Te(y,14393939,0,0,0,.13,6.3,.3).rotation.z=b*ye/14;st(y,0,0,0,3.18,7794687);let v=ye/2,S=!1,E=0,I=vt("Ride the train",()=>{at(19,1.5),at(26,1.6),S=!S,S?(Ct=-.22,Ke=v-.257,dt("Drag to look around. Walk to leave the train.")):(L.set(0,2.65,6.2),Ke=Ct=0)}),T=vt("Face portals",()=>{L.set(0,2.65,6.2),Ke=Ct=0});return ca("The plum train",()=>r===5?"Grandfather made it home with the plums. I can still ride his train.":s[r][1]+" in "+["the observatory","Rain garden","Glass winter","Ember city"][s[r][0]]+". Look left of the portals."),(b,w,C)=>{(C||w!==E||Is().lengthSq()>.001)&&(S=!1),E=w,I.hidden=r<4||!!C;let U=S?"Leave train":"Ride the train";if(I.textContent!==U&&(I.textContent=U),T.hidden=S||!!C||L.distanceTo(ce(0,2.65,6.2))<2&&Ze(Ke)<.7,p.rotation.z=-At*.23,d.visible=r===5,d.tick(At,!1),d.wave(At,!0),r>=2&&(y.rotation.z+=b*.63),y.position.y=r>=3?7:4,M.forEach((D,z)=>{D.enabled=!C&&z===w&&s[r]?.[0]===z,D.enabled&&D.el.textContent!==s[r][1]&&(D.el.textContent=s[r][1])}),w){let D=_[w-1];for(let z=0;z<D.count;z++)D.setY(z,(D.getY(z)+15+b*[0,-6,-1.4,1.16,.4][w])%15);D.needsUpdate=!0}return r>=4&&(v+=b*.38),S&&(L.set(11*O(v-.257),3.24,11*oe(v-.257)),Ke+=b*.38),u.forEach((D,z)=>D.rotation.y=v-z*.257),f.forEach((D,z)=>{D.visible=r>=4;let G=(At*.64+z/14)%1,Z=v+.073-G*.42;D.position.set(11*O(Z),2.38+G*3.78,11*oe(Z)),D.scale.setScalar(.17+.68*G),D.material.opacity=.45*(1-G)}),S}}function xd(i,e){let t=se(i);for(let r of[-1,1])B(t,be,6371884,r*.49,.24,0,.34,.38,2.13),Te(t,14587981,r*.68,.46,0,.08,.09,3.05);Te(t,10315829,0,.28,0,1.28,.18,3.29),B(t,Be,4666170,0,2.04,0,.056,4,.056);let n=new ii(1,1,8,10),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r)+.5,a=s.getY(r)+.5;s.setXYZ(r,(o-.5)*(2.64-1.96*a),.86+2.83*a,.06-.62*O(o*ye)*O(a*ye))}return n.computeVertexNormals(),B(t,n,new $n({side:Pn,color:e})),Te(t,16734519,.38,3.97,0,.82,.18,.03),B(t,be,16768634,0,.72,-1.42,.13,.21,.13,!0),t}function ey(i,e){let t=se(J,5,2.8,20),n=8,s=21,r=i(n,s),o=6500137;for(let x of[-1,1]){let m=hr(t,3.1,0,.145,o);m.rotation.set(0,ye/2,0),m.position.x=x*.78,Te(J,o,5+x*1.04,1,20,.29,5,.32)}for(let x=0;x<20;x++){let m=se(t);m.rotation.x=sn*x/20,Te(m,12416315,0,3.12,0,1.93,.17,.82),Te(m,o,0,1.57,0,.18,3.21,.16)}B(t,Be,9328194,0,0,0,.24,3.25,.24).rotation.z=ye/2;let a=se(J,n+2,r,s);for(let x=0;x<16;x++)Te(a,x%2?9789509:7620146,0,.3*x-1,0,4.5,.28,3);for(let x of[-1,1]){Te(a,2639185,x*1.29,4,0,3.14,.2,4.13).rotation.z=-x*.48;for(let m=0;m<3;m++)Te(a,16764533,x*1.25,.94+m*.45,1.53,.92,.34,.09,!0)}Te(a,o,0,1,1.6,1,2.36,.14);let c=Bn(!0);c.position.set(7.1,i(7.1,24),24);let l=It(5,x=>xd(J,[15757622,16308369,2602939,16613722,3303566][x])),h=1,u=vn(c,"Meet Nara",()=>{le.sluice||(le.sluice="asked",Bt()),Jt("Nara, the miller","I counted five roofs under the flood. My children sleep in one of them. Where should I cut the spillway? Look in the Dune sea.",c.position.clone(),6,3)},2.7,20),f=[-1,1].map((x,m)=>{let p=se(J,5+x*4,i(5+x*4,19),19);return Te(p,o,0,1,0,.16,2,.16),Te(p,16037465,x*.4,1.77,0,.87,.49,.1,!0),vn(p,m?"Flood the fields":"Flood the square",()=>{h||le.sluice!=="asked"||(le.sluice=m?"fields":"square",Bt(),Jt("The first cut",m?"She breaks the bank with a spade. The city keeps its school. Her family loses its harvest. Move time to the Inland sea.":"She puts the spade in my hands. At dawn we turn the market into a harbour. Move time to the Inland sea.",p.position.clone(),5,3))},2.6,29)}),d=0,g=vn(l[0],"Read the sail",()=>{le.sail=!0,Bt(),Jt("Five roofs",le.sluice==="square"?"The children drew windows on their sails. Five boats head for the floating market.":"The teacher sewed five names into the sail. Every child made it to school.",l[0].position.clone(),5,4)},4.55,70);return ca("Five roofs",()=>le.sail?"I found the five names on the sail.":le.sluice?le.sluice==="asked"?"Go to the Dune sea. Select which bank to cut by the wheel.":"Look for the orange sail in the Inland sea. You flooded the "+le.sluice+".":"Look for the miller on the right as you leave the hill in the Sun dynasty."),(x,m)=>{h=Math.round(m);let p=["fields","square"].includes(le.sluice);u.enabled=c.visible=h===1&&!p,c.tick(At,!1),c.wave(At,!0),c.rotation.y=Math.atan2(c.position.x-L.x,c.position.z-L.z),f.forEach(_=>_.enabled=_.obj.visible=h===0&&le.sluice==="asked"),t.rotation.x+=x*(p?1.85:.24)*Et(.35,1,m),a.visible=h===1,d+=x*.18,l.forEach((_,M)=>{_.visible=p&&h===3;let y=d+M*1.25;_.position.set((le.sluice==="square"?0:11)+9*O(y),e.position.y+.13*O(2*y),5+11*oe(y)),_.rotation.y=y-ye/2,_.rotation.z=.067*O(y*4)}),g.enabled=l[0].visible&&!le.sail}}function ty(i,e,t){let s=se();B(s,Be,15259327,0,0,0,.62,3.12,.62).rotation.z=ye/2;for(let g of[-1,1]){B(s,be,2371147,g*1.48,0,0,.64,.61,.61);for(let x=0;x<6;x++)Te(s,2642313,0,.07,g*(.97+x*.5),2.6,.14,.46);Te(s,10870015,0,.19,g*2.12,.08,.09,3.1,!0)}let r=B(s,be,16744002,0,.73,0,.2,.2,.2,!0),o=new Wr(new yn().setFromPoints([ce(),ce()]),new Xs({color:16759649}));o.frustumCulled=!1,J.add(o);let a=i.map((g,x)=>{let m=se(g),p=e[x][3];m.position.set(0,p,0);let _=[],M=[];for(let S=0;S<26;S++){let E=S*2.4,I=3.6+2.72*O(S*2.6)**2,T=I*oe(E),b=I*O(E);if(b>1&&Ze(T)<2||b<0&&Ze(T)<2)continue;let w=1.16+.8*O(S*7);_.push([T,w*.5-1,b,1.41,w+2,1.19,11709610,0,-E],[T,w,b,1.52,.19,1.37,2371147,0,-E]),M.push([T,w-.35,b,1.44,.12,1.22,9497343,0,-E])}oy(m,_),pr(Ue(m,Ht,_),2,1,1,.045),Ue(m,Ht,M,!1,new Dt);let y=se(m,3,.2,-2);B(y,Be,2371147,0,1.62,0,.1,5,.1);let v=se(y,0,4,0);return B(v,new ki(1.42,20,10,0,sn,1.9,1.24),new $n({color:15789793,side:Pn})).rotation.x=-.84,B(v,be,16746339,0,.5,-.54,.15,.15,.15,!0),v}),c=0,l=!1,h=le.pilot||0,u=0,f=vt("Hail the shuttle",()=>{if(!(l||et)){if(!h){h=le.pilot=1,Bt(),Jt("Pilot Aru","My daughter is on Jade. If I try to land, the cabin splits. Catch my line as I pass overhead.",s.position.clone(),5,2);return}if(h===1){if(s.position.distanceTo(L)>13)return dt("Wait until the shuttle is within 13 metres.");h=le.pilot=2,Bt(),dt("Line caught. Fall to Jade.")}else{if(h===2&&c!==2)return t(2);if(h===3&&c!==0)return t(0);h===2&&c===2?(h=le.pilot=3,Bt(),Jt("Aru","She knows that scratch on the hull. She put it there with her first bicycle. Take us home.",s.position.clone(),5,2)):h===3&&c===0&&(h=le.pilot=4,Bt(),Jt("Landing lights","Every apartment goes dark. A moment later, a little row of bicycle lamps flickers along the runway.",i[0].position.clone().add(ce(0,14,0)),6,3))}}}),d=It(16,g=>B(i[0],be,16765812,g%2?1:-1,12.12,3-Math.floor(g/2)*.68,.075,.075,.075,!0));return ca("Aru\u2019s last run",()=>["Hail the passing shuttle.","Stand near the north colony. Catch the shuttle within 13 metres.","Take the shuttle to Jade. Open the airlock.","Return to Home and release the tow.","Two bicycles lean against the old hangar."][h]),(g,x,m)=>{c=x,l=!!m,a.forEach((y,v)=>y.rotation.y=At*.69+v),u+=g*.52;let p=i[c].position,_=e[c][3]+4;if(h<2)s.position.copy(p).add(ce(_*O(u),_*oe(u),-2.3)),s.rotation.z=-u;else if(h<4){let y=L.clone().add(ce(3,1.2,-6).applyQuaternion(Ee.quaternion));s.position.lerp(y,1-hn(-g*4)),s.quaternion.slerp(Ee.quaternion,1-hn(-g*3))}else s.position.set(0,.81,23.6),s.rotation.set(0,0,0);if(o.visible=h===2||h===3,o.visible){let y=L.clone().add(ce(.37,-.42,-.72).applyQuaternion(Ee.quaternion)),v=o.geometry.attributes.position;v.setXYZ(0,y.x,y.y,y.z),v.setXYZ(1,s.position.x,s.position.y,s.position.z),v.needsUpdate=!0}r.visible=O(At*8)>0,d.forEach((y,v)=>y.visible=h===4&&O(v*.6-At*3)>-.6),f.hidden=l||h===4;let M=["Hail the shuttle","Catch line   "+Math.round(s.position.distanceTo(L))+" m",c===2?"Open airlock":"Tow to Jade",c===0?"Release tow":"Return home"][h];M&&f.textContent!==M&&(f.textContent=M)}}function ny(i){let e=(p,_)=>ce(p,i(p,_),_),t=e(-39,-46),n=e(-6,-5),s=mo(1),r=mo(1);s.scale.multiplyScalar(.52),r.position.copy(t);let o=se(J,...t.toArray()),a=[],c=[],l=[];for(let p=0;p<70;p++){let _=ye*(p%14)/13,M=Math.floor(p/14);a.push([3*oe(_),3.4*O(_)-.4,-M,1.03,.89,.87,4866377,_,M,.1]),p%14>1&&p%14<12&&c.push([3.1*oe(_),3.72*O(_),-M,.94,.68,.84,6918219,_,M])}for(let p=0;p<180;p++){let _=p*2.4,M=3.6+2*O(p*3.87),y=M*oe(_),v=M*O(_)+2;l.push([y,i(t.x+y,t.z+v)-t.y+.19,v,.19,.12,.19,p%2?16742450:16769948])}Ue(o,wt,a),Ue(o,be,c),Ue(o,be,l,!1,new Dt);let h=Cs(85,16766845,.08);h.position.copy(t),h.scale.setScalar(.085);let u=It(50,p=>{let _=p/50,M=mn(n.x,t.x,_)+O(_*sn)*5,y=mn(n.z,t.z,_);return B(J,be,9764844,M,i(M,y)+.35,y,.081,.092,.18,!0)}),f=le.cub||0,d=0;s.position.copy(f===2?t:f===1?L:n);let g=vn(s,"Call the cub",()=>{if(!(et||f!==0)){if(f===0&&d!==1){dt("The cub shies away. Inhabit a fox and call again.");return}f=le.cub=1,Bt(),at(32,1),at(39,1),Jt("A borrowed voice","My sister taught this cub our breakfast whistle. He answers twice. Lead him along the green tracks as a fox.",s.position.clone(),6,2)}},1.66,21);g.el.classList.add("bell");let x=vt("Face den",()=>{if(!f){Ke=Math.atan2(L.x-s.position.x,L.z-s.position.z),Ct=-.19,g.fn();return}Ke=Math.atan2(L.x-t.x,L.z-t.z),Ct=-.18}),m=vn(r,"Untie the ribbon",()=>{f!==1||et||s.position.distanceTo(t)>8||(f=le.cub=2,Bt(),Jt("The lining","Inside the ribbon is a hand drawn map of every house we ever lived in. The last house has four paws.",t.clone(),6,3))},2.4,17);return m.el.classList.add("bell"),ca("Breakfast whistle",()=>["A cub waits west of Ribbon grass. Call it as a fox.","Stay in fox form to lead the cub. Follow the green tracks to the den and check the mother\u2019s ribbon.","Two foxes sleep at the den. My sister marked this place as home."][f]),(p,_,M)=>{d=_;let y=At;g.enabled=!M&&f===0,x.hidden=!!M||f===2||f===0&&(_!==1||L.distanceTo(s.position)>19);let v=f===0?"Whistle":"Face den";x.textContent!==v&&(x.textContent=v),m.enabled=f===1&&!M&&s.position.distanceTo(t)<8,u.forEach((T,b)=>{T.visible=f===1,T.scale.y=.12+.09*O(y*4-b*.72)}),h.rotation.y=y*.22;let S=f===2?t.clone().add(ce(1.6*oe(y),0,1.6*O(y))):f===1?L:n,E=s.position.distanceTo(S),I=E>(f===2?.2:1.8)&&(f===2||_===1&&!M);I&&s.position.lerp(S,on(1,p*13/Mt(E,.01))),s.position.y=i(s.position.x,s.position.z),s.rotation.y=Math.atan2(s.position.x-S.x,s.position.z-S.z),r.rotation.y=Math.atan2(t.x-L.x,t.z-L.z),r.tick(y,!1),s.tick(y,I)}}function iy(){let i=ce(-8,0,-58),e=se(J,i.x,0,i.z),t=[],n=[];for(let v=0;v<26;v++){let S=Mt(.72,Ri(-8,-58+v)+.18);if(t.push([0,S,v,3.12,.2,.94,v%2?11301700:9789243]),v%3===0)for(let E of[-1,1])n.push([E*1.51,S/2,v,.145,S+2,.145,5256502])}Ue(e,Ht,t),Ue(e,Be,n);for(let v of[-1,1])B(e,be,16759107,v*1.5,2.2,0,.26,.46,.26,!0);let s=xd(J,15621944);s.scale.setScalar(2.15),s.position.set(-4,0,-59);let r=new qr([[-4,-59],[10,-67],[17,-98],[0,-132],[-25,-162],[-32,-187]].map(([v,S])=>ce(v,.32,S))),o=Bn(!0),a=!1,c=!1,l=le.ferry||0,h=0,u=0,f=0,d=r.getPointAt(1),g=Bn();g.position.copy(d).add(ce(3,.38,-4)),g.rotation.y=ye;let x=se(J,d.x,0,d.z);for(let v=0;v<14;v++)Te(x,10049583,3,.54,-v,3.6,.21,.92);for(let v=0;v<5;v++)B(x,Be,5714737,4.59,.28,-v*3,.17,3,.17);l===2&&(s.position.copy(d),h=1);let m=se(J,d.x,0,d.z);B(m,Be,9712177,0,1,0,.45,3,.45),B(m,be,16771979,0,2.8,0,.46,.5,.46,!0);let p=vn(s,"Take the ferry",()=>{a||et||!p.enabled||(a=!0,u=0,c=!1,l||(Ee.position.copy(s.position).add(ce(8,6,12)),Ee.lookAt(s.position.clone().add(ce(0,2,0))),l=le.ferry=1,Bt(),Jt("The empty seat","The ferryman\u2019s daughter has been waiting since the tide turned. Take her to the yellow buoy south of the gate.",s.position.clone(),6,5)),Ke=f,Ct=-.32)},8,100),_=It(24,()=>B(J,be,11856356,0,0,0,.1,.03,.12,!0)),M=vt("Follow channel",()=>{if(a&&(c=!c,c)){let v=1/0;for(let S=0;S<=100;S++){let E=s.position.distanceTo(r.getPointAt(S/100));E<v&&(v=E,h=S/100)}}});function y(){a=c=!1,L.copy(s.position),L.x+=2.7,L.y=1}return ca("The empty seat",()=>l===2?"The ferryman and his daughter are together. The boat is yours.":"Look for the red sail off the ferry landing. Steer with A and D. Use W to sail and S to reverse. Follow channel can steer for you. Press Space to leave."),(v,S)=>{g.tick(At,!1),g.wave(At,l===2||L.distanceTo(d)<30),S&&(a=!1),p.enabled=!S&&!a&&s.position.distanceTo(L)<93,M.hidden=!a;let E=c?"Take helm":"Follow channel";if(M.textContent!==E&&(M.textContent=E),o.position.copy(l===2?d:s.position).add(l===2?ce(2,.37,0):ce(0,.86,2.12).applyAxisAngle(ce(0,1,0),f)),o.tick(At,!1),o.wave(At,!a),s.rotation.z=.054*O(At*1.7),s.position.y=.22+.15*O(At*1.6),m.position.y=.2*oe(At*2),_.forEach((b,w)=>{if(b.visible=a&&(c||Ze(u)>1),!b.visible)return;let C=(At*.69+(w>>1)/12)%1;b.position.set((w%2?1:-1)*(1.2+C*2.3),.14,1.5+C*9).applyAxisAngle(ce(0,1,0),f),b.position.x+=s.position.x,b.position.z+=s.position.z,b.scale.set(.27*(1-C),.048,.42)}),!a)return!1;let I=Is().applyAxisAngle(ce(0,1,0),-Ke);if(I.lengthSq()>.04&&(c=!1),c){let w=r.getPointAt(h).sub(s.position);w.y=0,w.length()<2&&(h=gt(h+v*.085)),w.length()>.01&&(f+=Math.atan2(O(Math.atan2(-w.x,-w.z)-f),oe(Math.atan2(-w.x,-w.z)-f))*(1-hn(-v*5)),s.position.addScaledVector(w,on(1,v*17/w.length())))}else{f-=I.x*v*1.45,u=mn(u,-I.z*16,1-hn(-v*3));let b=s.position.x-v*u*O(f),w=s.position.z-v*u*oe(f);Ze(b)<270&&Ze(w)<270&&Ri(b,w)<.2?s.position.set(b,s.position.y,w):u=0}s.rotation.y=f,L.copy(s.position).add(ce(0,1,0)),Ke+=Math.atan2(O(f-Ke),oe(f-Ke))*(1-hn(-v*5));let T=ce(O(Ke),.54,oe(Ke));return Ee.position.copy(L).addScaledVector(T,17),Ee.lookAt(L.clone().add(ce(0,2,0))),l===1&&L.distanceTo(d)<5&&(l=le.ferry=2,Bt(),c=!1,o.position.copy(d).add(ce(2,.37,0)),o.rotation.y=0,Jt("The yellow buoy","She pulls a rope from the water. The bell rings far above us. From the gate her father rings back.",d,6,5)),Ot(l===2?"The boat is yours.":"Sail to the yellow buoy."),rn(c?"Following the channel":"ontouchstart"in document?"Use the stick to steer":"W to sail    A and D to steer"),Kt(l===2?"The open sea":Pi(d)),kn("Leave ferry",y),!0}}var qh=new Map;function sy(i){if(qh.has(i))return qh.get(i);let e=512,t=mr(3425+i),n=new Float32Array(e*e);for(let o=4;o<=e;o*=2){let a=Float32Array.from({length:o*o},()=>t()-.5),c=(l,h)=>a[h%o*o+l%o];for(let l=0;l<e;l++){let h=l*o/e,u=Math.floor(h),f=Et(0,1,h-u);for(let d=0;d<e;d++){let g=d*o/e,x=Math.floor(g),m=Et(0,1,g-x);n[l*e+d]+=mn(mn(c(x,u),c(x+1,u),m),mn(c(x,u+1),c(x+1,u+1),m),f)*.62/Math.pow(o,.32)}}}for(let o=0;o<2700;o++){let a=Math.floor(t(e)),c=Math.floor(t(e)),l=1+Math.floor(t()**4*9),h=t(sn),u=t(.38)-.09;for(let f=-l;f<=l;f++)for(let d=-l;d<=l;d++){let g=((d*oe(h)+f*O(h))**2+((f*oe(h)-d*O(h))*1.65)**2)/(l*l);g<1&&(n[(c+f+e)%e*e+(a+d+e)%e]+=u*nu(1-g))}}let s=new Uint8Array(n.length*4);for(let o=0;o<n.length;o++){let a=o%e,c=Math.floor(o/e),l=n[o];if(i===1){let u=on((a+32*(Math.floor(c/32)%2))%64,c%32);l=l*.56+(u<1?-.38:u<2?.14:0)}else if(i===2){let u=on(a%128,c%128);l=l*.16+(u<2?-.56:u<4?.18:0),a%128>7&&a%128<11&&c%128>7&&c%128<11&&(l=-.4)}let h=gt(196+l*144,30,255);s.set([h,h,h,255],4*o)}let r=new Vr(s,e,e);return r.wrapS=r.wrapT=Lr,r.magFilter=ui,r.minFilter=Vi,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,qh.set(i,r),r}function pr(i,e,t,n,s){let r=i.material;if(typeof window>"u")return;let o=sy(e),a=i.geometry.clone(),c=a.attributes.uv;for(let l=0;l<c.count;l++)c.setXY(l,c.getX(l)*t,c.getY(l)*n);i.geometry=a,r.map=r.bumpMap=o,r.bumpScale=s,r.color.multiplyScalar(1.18),r.needsUpdate=!0}function ry(i,e){let t=[],n=[],s=[],r=[];for(let a of[-1,1])for(let c=0;c<8;c++){let l=11-2.7*c,h=a*(8.8+.6*O(c)),u=e(h,l);for(let f=0;f<4;f++)t.push([h,u-.8-f*.21,l+f*.16,2+f*.22,1.65,2.6,14855800]);r.push([h-.8*a,u+1.28,l-1,.07,2.93,.07,5322034],[h+.8*a,u+1.28,l+1,.07,2.93,.07,5322034]);for(let f=0;f<9;f++)s.push([h,u+2.62,l-1.15+f*.28,2.63,.065,.29,f%2?16768426:c%3?11285797:2129280,0,0,.14*a]);for(let f=0;f<5;f++)n.push([h-.9*a,u+.32,l+.39*f-.78,.37,.32,.35,[14043160,13150773,4488244][(c+f)%3]])}Ue(i,Ht,t),Ue(i,Ht,s),Ue(i,Be,r),Ue(i,be,n);let o=It(6,a=>{let c=Bn(a%2===0);return i.add(c),c.scale.setScalar(.86),c});return a=>o.forEach((c,l)=>{let h=.22*a+l*1.92,u=(l%2?1:-1)*(7.11+.46*O(h*2)),f=2+8.3*O(h);c.position.set(u,Mt(e(u,f),-.8),f),c.rotation.y=oe(h)>0?ye:0,c.tick(a+l,!0)})}function oy(i,e){let t=[],n=[],s=[];for(let r=0;r<e.length;r+=2){let[o,,a,,,,,,c]=e[r],l=e[r+1][1];for(let h of[-1,1])for(let u of[-1,1]){let f=.69*h,d=.58*u;s.push([o+f*oe(c)+d*O(c),l*.5-1,a-f*O(c)+d*oe(c),.094,l+2.15,.094,14124345,0,c])}n.push([o,l+.17,a,.84,.13,.72,5596786,0,c]);for(let h=0;h<5;h++)n.push([o,l+.25,a-.22+.11*h,.48,.054,.064,1583163]);t.push([o+.4,l+.43,a-.21,.036,.98,.036,15983302])}Ue(i,Ht,n),Ue(i,Ht,s),Ue(i,Be,t)}function ay(i){let e=mr(1949),t=[],n=[],s=[],r=[],o=[],a=[],c=[],l=[],h=[];for(let g=0;g<31;g++){let x=sn*g/31,m=17.8+e(1.7),p=m*oe(x),_=m*O(x),M=5+e(9);for(let v=0;v<6;v++){let S=x+v*2.4,E=p+oe(S)*1.78,I=_+O(S)*1.78,T=M*.67+e(2);s.push([p+.82*oe(S),T-1.04,_+.82*O(S),.19,3,.19,4601140,0,-S,-.69]),t.push([E,T,I,2.45,1.04,2.37,[2709057,4686673,6918984][v%3],.12,x,.04]);for(let b=0;b<12;b++){let w=b*sn/12,C=b%2?7316545:4417079;for(let U=0;U<6;U++)n.push([E+oe(w)*1.85+.18*O(U),T-U*.47,I+O(w)*1.86,.17,.39,.1,C,.24,S,.31])}}for(let v=0;v<6;v++){let S=e(sn),E=e(3),I=M*(v?.14+e(.65):1);r.push([p+oe(S)*E,I*.49,_+O(S)*E,.32+e(1.44),I,.5+e(1.2),[5737401,8701417,13560815][v%3],.23*oe(S),x,.27*O(S)]),o.push([p+oe(S)*E,.18,_+O(S)*E,2.4,1.06,2.7,14216447])}let y=M*.83;l.push([p,y*.5,_,2.9,y,2.84,g%2?10045237:14654816,0,-x],[p+.52,y+1,_,.37,3.5,.34,6436410]),c.push([p,y+1,_,2.45,2.46,2.45,6040900,0,-x+.785]);for(let v=0;v<y-1;v+=1.37)for(let S of[-.78,0,.78])a.push([p-1.47*oe(x)-S*O(x),v+.8,_-1.47*O(x)+S*oe(x),.07,.81,.37,e()>.31?16762976:4203062,0,-x]);for(let v=0;v<34;v++){let S=e(.14)+.03;h.push([p+e(6)-3,7+O(x*3)*2+e(3),_+e(6)-3,S,S,S,v%2?16308615:9691135])}}Ue(i[1],Be,s),Ue(i[1],be,t);let u=Ue(i[1],wt,n,!1);Ue(i[2],new vi(.08,1,1,5),r),Ue(i[2],be,o),pr(Ue(i[3],Ht,l),1,.62,1.77,.075),Ue(i[3],new Xr(1,1,4),c),Ue(i[3],Ht,a,!1,new Dt);let f=Ue(i[4],be,h,!1,new Dt),d=[];for(let g of[-1,1]){let x=se(i[1],g*6,0,-4);B(x,Be,1598835,0,.14,0,2.33,.18,2.33),hr(x,2.38,.27,.11,11370584);let m=[],p=[];for(let _=0;_<20;_++){let M=_*2.4,y=.7+e(1.3),v=y*oe(M),S=y*O(M);if(m.push([v,.26,S,.31,.04,.32,4355144]),_%3===0)for(let E=0;E<7;E++)p.push([v+oe(E*.9)*.09,.36,S+O(E*.9)*.09,.055,.13,.08,16756894,.6,-E*.9,.17])}Ue(x,Be,m),Ue(x,be,p),d.push(hr(x,.62,.25,.012,10811887))}return g=>{u.rotation.y=.012*O(g*1.6),f.rotation.y=g*.066,d.forEach((x,m)=>x.scale.setScalar(.04+3.2*((g*.62+m*.4)%1)))}}var ly=[["The first warning came in a paper boat.","The ink was still wet. I knew my own handwriting.","\u201COpen the river before they build the city.\u201D"],["At midnight the last ferry missed its turn.","Five transmitters went quiet, one after another.","Then a child broke the silence. \u201CCan anybody hear us?\u201D"],["My sister tied her red ribbon to my wrist before she left.","By sunrise, the knot had come undone.","A fox stepped out of the trees. It was wearing her ribbon."],["Grandfather made a tiny winter for every year he was away.","On the last night, a star fell out of the smallest globe.","His note said, \u201CBuild it a home before you bring it back.\u201D"],["My brother held the gate. I ran for the boat.","The bell rang once. Then I was back where I started.","This time I saw myself running. I knew how to get him out."]];function cy(i){let e=new zr,t=16764535,n=1644596,s=[13462608,1052207,13929064,3155011,1644864][i];e.fog=new kr(s,[.034,.007,.039,.05,.024][i]),e.background=ri(s);let r=new $r(16767895,2.5);r.position.set(-3,7,4),e.add(r,new Kr(13363967,11625834,1.17));function o(g,x,m,p,_){let M=new is(p,_,18);return M.position.set(g,x,m),e.add(M),M}let a=o(-2,3,1,t,28),c=mr(i+593),l=It(800,()=>[c(34)-17,c(22)-3,c(36)-25,.019,.019,.019,i===3?11988991:t]),h=Ue(e,wt,l,!1,new Dt),u=(g,x,m,p)=>(e.add(g),g.position.set(x,m,p),g),f=B(e,be,i===4?10021631:16768913,-6,8,-24,4,4,4,!0),d;if(i===0){let g=Te(e,3176320,0,-.6,0,80,1,80),x=Ue(e,Ht,It(490,()=>[c(32)-16,0,c(27)-18,.13+c(2),.012,.045,c()<.25?16764035:7388601]),!1,new Dt),m=se(e);for(let v=-6;v<=6;v++){let S=2+c(6),E=v*2.2;Te(m,15382152,E,S/2,-10,2,S,3),B(m,Zt,1600116,E,S+1,-10,1.57,2.42,1.6);for(let I=0;I<3;I++)Te(m,t,E,S-1-I*1.5,-8.47,.38,.73,.1,!0)}let p=se(e,0,5,-6);B(p,Be,5649715,0,0,0,2.1,.55,2.1).rotation.x=ye*.5,st(p,0,0,.36,2,t);for(let v=0;v<12;v++)Te(p,t,1.78*O(v*ye/6),1.78*oe(v*ye/6),.37,.048,.22,.045,!0).rotation.z=-v*ye/6;for(let v of[-1,1])B(e,Be,8929067,v*1.15,1,-6,.25,5,.25);let _=se(p);Te(_,t,0,.8,.45,.12,1.75,.1,!0);let M=se(e);for(let v of[-1,1]){let S=Te(M,16772553,0,.23,.25*v,2,.53,.033);S.rotation.x=v*.5,B(M,Zt,16766623,v*.34,.48,0,.59,.98,.18).rotation.z=-v*.3}let y=B(M,be,13513247,0,.29,.33,.16,.16,.05);d=(v,S,E)=>{let I=Et(7,16,v)*2.8+.04*O(v*3);g.position.y=I-.52,x.position.y=I,x.position.x=O(v*.65),M.position.set(mn(-3,1,Et(0,12,v)),I+.06,-3+4*Et(0,11,v)),M.rotation.set(.1*O(v*2),.3*O(v*.73),.08*oe(v*2.4)),y.rotation.z=v,_.rotation.z=-v*.75;let T=M.position;return S?S===1?[[T.x+1.9-E*2,T.y+1.1,T.z+2.3],[T.x,T.y+.38,T.z]]:[[-3+E*5,2+I*.7,5],[0,4,-6]]:[[8-E*5,7-E*4,10],[0,2,-5]]}}else if(i===1){f.visible=!1;let g=se(e,0,-18,-24);vc(g,21,13325369);for(let _=0;_<6;_++)st(g,0,0,0,26+_*.87,15248509).rotation.x=1.31;g.rotation.z=.28;let x=[];for(let _=0;_<5;_++){let M=se(e,(_-2)*4,0,-9+Ze(_-2)*1.2);B(M,Be,6058646,0,-1,0,.14,5,.14),st(M,0,1,0,.78,11001087),x.push(B(M,be,8780543,0,1,0,.5,.5,.5,!0))}let m=se(e);B(m,be,15262922,0,0,0,1.48,.74,.75);for(let _ of[-1,1]){Te(m,2706290,0,.13,_*1.5,1.7,.1,2.6);for(let M=0;M<6;M++)Te(m,9428991,-.8+M*.31,.21,_*1.5,.03,.02,2.45,!0)}B(m,be,9240063,-1.29,0,0,.35,.46,.46,!0);let p=st(m,0,0,0,1,9240575);d=(_,M,y)=>(m.position.set(-5+9*Et(0,16,_),3+.7*O(_),1),m.rotation.z=-.18+.18*O(_),x.forEach((v,S)=>v.visible=_<5.6+S*.92||_>13&&S===2),p.visible=M===2,p.scale.setScalar(.5+_*2%5),M?M===1?[[-5+y*10,2,1],[0,.5,-9]]:[[m.position.x+3,5.6,6-y*2],[m.position.x,m.position.y,1]]:[[3,9-y*4,14],[0,2,-8]])}else if(i===2){Te(e,7833409,0,-.15,0,56,.3,56),qi(e,It(80,()=>[(c(13)+4)*(c(2)>1?1:-1),0,c(28)-19,1+c(1.7)]),[15569462,10893353,16760139]),Ue(e,Zt,It(2800,()=>[c(27)-13,.1,c(24)-16,.042,.16+c(.25),.035,c()<.07?16772512:10400596,.32,0,.17]));let g=u(Bn(),-1,0,0),x=u(mo(1),0,0,0),m=new ii(1,1,1,42),p=B(e,m,new $n({color:15344667,side:Pn}));p.frustumCulled=!1;let _=o(1,3,-3,16759897,45);d=(M,y,v)=>{g.visible=M<9,g.position.set(-1,0,-1.55*M),g.tick(M,!0),x.visible=M>8,x.position.set(.45*O(.75*M),0,-8+8*Et(8,14,M)),x.rotation.y=ye+.18*O(M),x.tick(M,M<14),p.visible=M<10.5;let S=m.attributes.position;for(let E=0;E<=42;E++){let I=E/42,T=gt((M-I*1.3)/9.6),b=-1+.38*O(M*2-I*4)+T,w=1.5+2.25*O(T*ye)+.35*O(I*7+M*2)-T*.42;for(let C=0;C<2;C++){let U=C?.12:-.12;S.setXYZ(E*2+C,b+U*oe(M+I*4),w+U*O(M+I*4),1.2-T*8+I*2.6)}}return S.needsUpdate=!0,m.computeVertexNormals(),_.position.z=x.position.z,y?y===1?[[2.5,3.4,-2-v*1.5],ce().fromBufferAttribute(S,38).toArray()]:[[1.7-v*.7,1.25,x.position.z+4.1-v],x.position.clone().add(ce(0,.96,0)).toArray()]:[[2.4-v*3,2.3,4-v*3],[-1,1.5,-M*.8]]}}else if(i===3){Te(e,5451570,0,-.5,0,30,1,30);for(let p=0;p<26;p++){let _=c(28)-14,M=c(4);Te(e,3481921,_,M,-7,.8,8,1.4),Te(e,t,_,M+2,-6.25,.7,.09,.05,!0)}let g=[-1,0,1].map(p=>{let _=se(e,p*4,1.82,Ze(p)*-1.7);B(_,Be,11895111,0,-1.58,0,1.55,.45,1.55);let M=B(_,be,new Yr({color:11525631,opacity:.14,transparent:!0,depthWrite:!1,shininess:95}),0,0,0,1.86);st(_,0,0,0,1.87,16765062),B(_,be,15508853,0,-.95,0,1.5,.45,1.5);for(let y=-1;y<=1;y++)B(_,Zt,2382179,y*.71,-.15,0,.52,1.7,.52);return _}),x=Ln(e,0,0,0,16763990),m=o(0,3,1,t,25);d=(p,_,M)=>(g.forEach((y,v)=>y.rotation.y=.38*O(.55*p+v)),x.position.set(Et(7,13,p)*2.18,2.6+O(p)*.18+O(ye*Et(6,14,p))*2.3-Et(11,15,p)*2,1.3*Et(8,14,p)),x.rotation.y=p*1.8,x.scale.setScalar(.42),m.position.copy(x.position),_?_===1?[[2.5,3.5,4.5],x.position.toArray()]:[[4.2,2.7-M*1.7,5],x.position.clone().add(ce(-.45,0,0)).toArray()]:[[-8+M*6,5,8],[0,1.9,0]])}else{Te(e,1651784,0,-.89,0,90,1,90);for(let y=-8;y<=10;y++)Te(e,6768970,0,0,y,5,.22,.95);for(let y of[-3,3]){Te(e,3355982,y,5,-5,1.3,10,2),Te(e,t,y,5,-3.95,.17,10,.11,!0);for(let v=0;v<6;v++)B(e,Be,5653568,y,0,v*2,.22,3,.22)}Te(e,n,0,10,-5,8,1,3);let g=Te(e,8537137,0,8,-5,5,8,.46),x=se(e,0,9,-3.7);B(x,new vi(.52,1.16,2,24),14258481,0,-1,0),st(x,0,-2,0,1.17,t).rotation.x=ye/2;let m=u(Bn(!0),1,.12,-4),p=u(Bn(),0,.12,0),_=u(Bn(),0,.12,0),M=new Dt({transparent:!0,opacity:.48,color:7012347});_.traverse(y=>{y.isMesh&&(y.material=M)}),d=(y,v,S)=>(m.tick(y,!1),m.wave(y,!0),m.rotation.y=ye,p.tick(y,!0),_.tick(y,!0),p.rotation.y=_.rotation.y=ye,p.position.z=-4+y%10.6*1.4,_.position.set(-1,.13,-4+(y-10.6)*1.85),_.visible=v===2,g.position.y=8-Et(6,8,y)*4,x.rotation.z=.73*O(y*4)*Et(4,7,y),v?v===1?[[-1,5,2],[0,6,-4]]:[[-3+S*4,2,p.position.z+5],[0,1.4,p.position.z]]:[[4-S*2,3,10],[0,1.8,p.position.z-1]])}return{set:e,frame(g){let x=on(2,Math.floor(g/5.3)),m=gt((g-5.3*x)/5.3),[p,_]=d(g,x,m);return h.rotation.y=g*.056,a.intensity=24+O(g*3)*4,Ee.up.set(0,1,0),Ee.position.set(...p),Ee.lookAt(..._),x}}}var et=null,le={},Dn,cs,hy,$h,uo=[["The water clock","The last letter from the capital arrived wet. It was dated three thousand years from tomorrow."],["A broken orbit","Five colonies drift in silence. Their emergency transmitters are buried just over the horizon."],["Borrowed breath","My sister walked into the valley as a human. At dawn a fox came back wearing her ribbon."],["The glassmaker","Grandfather left me a box of winters and a note. \u201CNever bring a naked star home.\u201D"],["The bell keeper","The bell tolls every twenty seconds. The dead repeat their last walk. Tonight, I need them to remember mine."]];function Bt(){try{localStorage.setItem($h,JSON.stringify(le))}catch{}}function Jt(i,e,t=null,n=5.6,s=0){Rs(!1),Fi(),et={title:i,line:e,t:0,duration:n,pos:Ee.position.clone(),q:Ee.quaternion.clone(),focus:t,wide:s},et.up=Ee.up.clone(),et.paused=!1,et.lastBeat=-1,$("#hold").textContent="Pause",$("#filmSound").textContent=Es?"Sound on":"Sound off",$("#elapsed").style.transform="scaleX(0)",document.body.classList.remove("switching"),Object.keys(nn).forEach(r=>nn[r]=!1),Li=[0,0],$("#subtitle").textContent=e,$("#sceneName").textContent=i,document.body.classList.add("movie"),at(7),at(19)}function fr(){if(et){if(Ee.up.copy(et.up),et.stage){let i=new Set([Ht,wt,be,Be,Zt,...Object.values(aa)]),e=new Set;et.stage.set.traverse(t=>{t.geometry&&e.add(t.geometry),t.material&&e.add(t.material),t.isInstancedMesh&&t.dispose()}),e.forEach(t=>{i.has(t)||t.dispose()}),le.seen=!0,Bt()}Ee.position.copy(et.pos),Ee.quaternion.copy(et.q),et=null,document.body.classList.remove("movie")}}function ou(i){let e=et;if(e.paused||document.hidden)return;e.t+=i;let t=gt(e.t/e.duration),n=Et(0,1,t),s=1-n;if($("#elapsed").style.transform="scaleX("+t+")",e.stage){let c=e.stage.frame(e.t);c!==e.lastBeat&&(e.lastBeat=c,$("#subtitle").textContent=(ho()?Kx:ly[Je])[c],$("#sceneName").textContent=c===0?uo[Je][0]:"",at([14,22,19][c]),at([21,26,31][c])),t>=1&&fr();return}let r=ce(0,0,-1).applyQuaternion(e.q),o=e.focus||e.pos.clone().addScaledVector(r,Je===3?10:16),a=ce(1,0,0).applyQuaternion(e.q).multiplyScalar((e.wide||6)*s);Ee.position.copy(e.pos).add(a).addScaledVector(Ee.up,(e.wide||5)*s*.71).addScaledVector(r,s*(Je===3?3:4)),Ee.lookAt(o),Ee.quaternion.slerp(e.q,Et(.43,1,t)),t===1&&fr()}function Pi(i){let e=i.x-L.x,t=i.z-L.z,n=Math.atan2(e,-t)+Ke;return["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(n*4/ye)%8+8)%8]+" "+Math.round(Math.hypot(e,t))+" m"}function rn(i){$("#status").textContent!==i&&($("#status").textContent=i)}function uy(i){fr(),document.body.classList.remove("conversation"),$("#book").hidden=!0,$("#status").textContent="",$("#tools").replaceChildren(),Dn=cs=hy=null,$h="elsewhere.story.2."+(i===4&&!Xi&&!cn&&!mt?"coast":i),le={};try{le=JSON.parse(localStorage.getItem($h))||{}}catch{}document.body.classList.remove("switching")}function vt(i,e){let t=document.createElement("button");return t.textContent=i,t.onclick=e,$("#tools").append(t),t}function au(i){$("#entries").hidden=i!=="log",$("#manual").hidden=i!=="input",$("#session").hidden=i!=="time",$("#replay").hidden=i!=="log",$("#fresh").hidden=i!=="log"||!!mt||cn;for(let e of["log","input","time"])$("#"+e+"Tab").setAttribute?.("aria-pressed",String(i===e));$("#book").scrollTop=0}for(let i of["log","input","time"])$("#"+i+"Tab").onclick=()=>au(i);function fo(){et&&fr(),Rs(!1),Fi();let i=$("#book");if(i.hidden=!i.hidden,i.hidden)return;$("#cameraSettings").hidden=_o(),$("#tabs").hidden=!1,au("log"),$("#session").innerHTML=fu.report();let e=cn?xo[Je].name:mt?go[Je][0]:ho()?"The drowned coast":uo[Je][0],t=cn?xo[Je].start:mt?go[Je][1]:ho()?"Ivo traded his place on the last ferry for mine. I came back for him.":uo[Je][1];$("#entries").innerHTML="<small>"+_c[Je]+"</small><h2>"+e+"</h2><p>"+t+"</p><div id='objective'><small>Current task</small><p>"+$("#mission").textContent+"</p></div>"+(Dn?.()||"")}$("#journal").onclick=fo;$("#close").onclick=fo;$("#skip").onclick=fr;$("#fresh").onclick=()=>{confirm("Start this story over? This clears its saved progress on this device.")&&(le={},Bt(),Si(Je))};var po=new Set;function yd(){et&&fr(),$("#book").hidden=!0;let i=ao;Jt(...uo[Je],null,15.9),et.stage=cy(Je),ao=i,ou(0)}function fy(){(!po.has(Je)||!le.seen)&&(po.add(Je),yd())}function _d(){et&&(et.paused=!et.paused,$("#hold").textContent=et.paused?"Resume":"Pause")}$("#hold").onclick=_d;$("#filmSound").onclick=()=>{$("#sound").onclick(),$("#filmSound").textContent=Es?"Sound on":"Sound off"};$("#rewatch").onclick=()=>{et&&(et.t=0,et.lastBeat=-1,et.paused=!1,$("#hold").textContent="Pause",ou(0))};$("#replay").onclick=$("#opening").onclick=yd;function Mi(i,e,t){return"<h3>"+i+"</h3>"+e.map((n,s)=>'<p style="opacity:'+(t(s)?1:.62)+'">'+(t(s)?"\u25C6 ":"\u25C7 ")+n+"</p>").join("")}function Bn(i=!1){let e=se(),t=se(e,0,1.03,0),n=[],s=i?14121253:1855575,r=2365748,o=10904392,a=2956325;B(t,Be,s,0,.27,0,.33,.76,.24),B(t,be,o,0,.92,-.035,.248,.298,.24),B(t,be,a,0,1,.034,.285,.296,.27),i||B(t,be,a,0,1.27,.13,.169,.17,.16),i&&(B(t,be,2311774,0,1.17,0,.32,.23,.32),B(t,Be,3696513,0,1.07,0,.34,.09,.34),e.scale.setScalar(.91));let c=[];for(let h of[-1,1])c.push(B(t,be,2431008,h*.108,.927,-.25,.027,.046,.018)),B(t,be,o,h*.235,.925,0,.053,.082,.05),Te(t,a,h*.105,.998,-.243,.077,.018,.017);B(t,be,7025444,0,.825,-.251,.045,.012,.012),B(t,Be,i?4426400:14632994,0,.68,0,.345,.17,.31),B(t,Be,14653769,0,.026,0,.346,.083,.245),Te(t,7354659,0,.34,.275,.49,.51,.18),Te(t,13139777,0,.46,.33,.52,.23,.16),Te(t,16764003,0,.36,.42,.09,.14,.036);for(let h of[-1,1]){let u=se(t,.161*h,-.05,0),f=se(t,.389*h,.55,0);B(u,Be,3485760,0,-.32,0,.139,.65,.133),B(u,Be,r,0,-.76,0,.132,.36,.131),B(u,be,r,0,-.9,-.06,.137,.115,.21),B(f,Be,s,0,-.245,0,.112,.59,.113),B(f,be,o,0,-.62,0,.094,.15,.095),n.push(u,f)}let l=se(t,-.19,.64,.3);for(let h=0;h<8;h++){let u=se(l,0,0,.15);Te(u,i?5618640:15680793,0,0,0,.16,.025,.185),l=u}return e.wave=(h,u)=>{u?(n[1].rotation.x=2.36+.25*O(h*4),n[1].rotation.z=-.32+.17*oe(4*h)):n[1].rotation.z=0},e.tick=(h,u)=>{for(let g of c)g.scale.y=.046*(1-.94*Et(.988,1,oe(h*1.9)));t.rotation.y=u?.084*O(10*h):.08*O(h*1.1),t.rotation.z=.021*O(h*(u?10:1.7));let f=u?O(h*10):.035*O(h*2);t.position.y=1.03+Ze(f)*.06,n.forEach((g,x)=>g.rotation.x=f*(x===0||x===3?.65:-.65));let d=l;for(let g=0;g<8;g++,d=d.parent)d.rotation.x=.13*O(5*h+g*.5)+(g===7?u?.2:.84:0),d.rotation.y=.15*oe(h*3-g*.42)},e}var as=["Human","Fox","Stag","Eagle","Hare","Bear","Owl","Wolf","Moth","Ibex","Raven","Lynx"];function mo(i){if(!i)return Bn();if(i===1){let h=fd(0,J);return B(h,Be,15680793,0,1,-.54,.44,.13,.42),h}if([3,6,8,10].includes(i)){let h=fd(i===8?2:1,J);if(i===8&&(h.scale.setScalar(1.4),h.remove(...h.children.filter(u=>u.isLight))),i===6||i===10)if(h.traverse(u=>{u.isMesh&&(u.material=dy(i===6?13087639:2303548))}),i===6){B(h,be,16772557,0,.34,-.54,.42,.4,.32);for(let u of[-1,1])B(h,be,16756007,u*.145,.37,-.81,.092)}else h.scale.setScalar(.67);return h}let e=se(),t=i===4?.47:i===5?1.48:i===2?1.27:1,n=[0,0,10375987,0,14138020,5715497,0,7172483,0,9594183,0,14060359][i],s=2826802;e.scale.setScalar(t);let r=[],o=i===2||i===9,a=i===5,c=o?1.25:.88;B(e,be,n,0,c,0,a?.7:.41,a?.65:.45,.96);let l=se(e,0,c+(o?.67:.33),-.74);B(e,be,n,0,c+.21,-.58,.36,o?.67:.44,.41),B(l,be,n,0,0,0,.42,.43,.42),B(l,be,15386528,0,-.11,-.31,.26,.22,.32),B(l,wt,s,0,-.06,-.59,.114);for(let h of[-1,1]){if(B(l,wt,s,.235*h,.09,-.32,.058),B(l,a||i===4?be:Zt,n,h*.26,i===4?.75:.39,0,.135,i===4?.55:.32,.12).rotation.z=-h*.26,o){let u=se(l,h*.24,.25,0);u.rotation.z=-.42*h;for(let f=0;f<4;f++)B(u,Be,15389091,0,f*.21,0,.06,.28,.06).rotation.x=.25,i===2&&f>0&&(B(u,Zt,16700821,h*.13,f*.21,0,.06,.43,.06).rotation.z=-h*.78)}for(let u of[-1,1]){let f=se(e,h*(a?.38:.227),c,u*.53);B(f,Be,n,0,-c*.47,0,a?.19:.107,c,.117),B(f,be,s,0,-c+.074,-.04,.125,.11,.18),r.push(f)}}return B(e,be,i===4?16777215:n,0,c,.93,.18,.21,i===7?.67:.23),e.tick=(h,u)=>{r.forEach((f,d)=>f.rotation.x=u?.58*O(h*9+(d===1||d===2?ye:0)):0),l.rotation.y=.24*O(h*1.5),l.rotation.x=.12*oe(h*2)},e}function dy(i){return aa[i]??=new $n({color:i,flatShading:!0})}function vd(i=null){Ps(2450076,16767917,.0036);let e=[[1,-3,-12,"Ribbon grass","Track scent","The ribbon smells of pine. A hoofprint cuts across the trail."],[2,46,-89,"Antler pass","Leap","Her footprints end at the cliff. A feather turns in the wind."],[3,148,-211,"Wind cathedral","Ride thermals","Above the trees I see her signal. Three fires in a triangle."],[4,347,-129,"Burrow hill","Burrow","She hid her notebook underground. The first page is a map of the drowned road."],[5,521,56,"Honey falls","Break stone","Behind the broken wall I hear a lullaby. It plays only after dark."],[6,370,287,"Moon orchard","Night sight","She was trying to wake the valley. She gave each animal a piece of her voice."],[7,46,495,"The long howl","Call pack","The wolves answer in harmony. One note is still missing."],[8,-247,371,"Lantern fen","Illuminate","A thousand wings light the way to the spine of the world."],[9,-540,151,"Knife ridge","Bound","On the ridge I find a nest lined with pages from home."],[10,-623,-216,"Black sails","Dive","The last page reads, \u201CFind the cat who walks without a shadow.\u201D"],[11,-290,-464,"Silent steps","Stalk","My sister is waiting under the first tree. She asks for my own voice."],[0,0,0,"The home tree","Call home","We sing the missing note together. The valley answers in twelve voices."]],t=["Juniper coast","Copper wood","White teeth","Iris marsh","Redleaf basin","Honey terraces","Starfall cliffs","Lavender reach","Saffron flats"],n=i?0:le.step||0,s=new Set(le.animals||[]),r=0,o,a=null,c=0,l=0,h=0,u=0,f=0,d=[],g=[],x=H=>[3,6,8,10].includes(H),m=(H,ue)=>gt(Math.floor((H+900)/600),0,2)+3*gt(Math.floor((ue+900)/600),0,2);function p(H,ue){let Fe=Math.hypot(H,ue),_t=O(H*.011+ue*.004)*19+O(ue*.016)*12+O(H*.041+oe(ue*.024))*4+oe(ue*.047)*3,it=72*hn(-((H+480)**2+(ue-156)**2)/43e3)+54*hn(-((H-192)**2+(ue+320)**2)/28e3);return 5+O(.14*H)*.38+oe(.15*ue)*.37+Et(19,180,Fe)*(_t+it+6)+Et(820,1080,Fe)*65}let _=(H,ue)=>Mt(.18,p(H,ue)),M=[5470036,12236623,7772044,9017704,9349960,13477210,5342062,8815012,13936973];su(p,(H,ue,Fe)=>Fe>60?15001049:Fe>43?9210233:Fe<1.3?14797204:M[m(H,ue)],2200,370);let y=My(p,m);la(1604752,0).scale.setScalar(7);let S=[],E=[],I=[],T=[];for(let H=0;H<13400;H++){let ue=fe(-1e3,1e3),Fe=fe(-1e3,1e3),_t=p(ue,Fe),it=fe(2.3,7.8),gn=m(ue,Fe);if(_t<.8||Ze(ue)<6&&Ze(Fe)<32||e.some(zt=>Math.hypot(ue-zt[1],Fe-zt[2])<15))continue;if(H%4===0||_t>56){I.push([ue,_t-1,Fe,it,it*fe(.5,2.4),it*1.4,7498099,fe(),fe(),fe()]);continue}if(O(ue*.038)+oe(Fe*.047)<-.45)continue;S.push([ue,_t+it*.5-1,Fe,it*.117,it*1.5,it*.12,6308666]);let wn=[2647644,15633208,2646376,9918105,14772771,14062119,2711368,11689097,12932656][gn];if(H%3===0||gn===2)for(let zt=0;zt<3;zt++)T.push([ue,_t+it*(1+zt*.5),Fe,it*(.81-zt*.17),it*1.51,it*(.81-zt*.17),2381138]);else for(let zt=0;zt<3;zt++)E.push([ue+oe(zt*2)*it*.37,_t+it*(1.55-.24*zt),Fe+O(zt*2)*it*.37,it*.76,it*.65,it*.82,zt==1?16759380:wn,0,ue,.23])}for(let[H,ue]of[[Be,S],[wt,E],[Zt,T],[wt,I]]){let Fe=new Map;for(let _t of ue){let it=Math.floor(_t[0]/220)*100+Math.floor(_t[2]/220);Fe.has(it)||Fe.set(it,[]),Fe.get(it).push(_t)}for(let _t of Fe.values())Ue(J,H,_t)}let b=[];for(let H=0;H<210;H++){let ue=fe(0,sn),Fe=fe(48,139);b.push([oe(ue)*1100,0,O(ue)*1100,Fe,fe(100,290),Fe,12171457,0,ue,.1])}Ue(J,Zt,b,!1);let w=[];for(let H=0;H<70;H++){let ue=fe(-57,57),Fe=fe(-60,34);Ze(ue)>9&&w.push([ue,p(ue,Fe),Fe,fe(1,3)])}qi(J,w,[15896368,11156260,14982199,14111770]),ru(J,p,(H,ue)=>Ze(H+O(ue*.13)*2)>1.7,41e3);let C=[],U=2696502;for(let H=0;H<26;H++){let ue=se();for(let Fe of[-1,1])B(ue,wt,U,Fe*.65,0,0,.78,.053,.19);C.push(ue)}let D=Cs(1200),z=B(J,new ki(60,40,24),16772548,-132,114,-376,1,1,1,!0),G=st(J,0,0,0,75);G.rotation.z=.5,G.rotation.x=1.18;let Z=se(),F=Ln(Z,0,4,0),W=[];for(let H=0;H<8;H++){let ue=H*sn/8;B(Z,Be,5784633,oe(ue)*6,1,O(ue)*6,.53,3,.53);let Fe=B(Z,Be,16770967,oe(ue)*6,2.6,O(ue)*6,.57,.1,.57,!0);W.push(Fe)}st(Z,0,.22,0,6).rotation.x=ye*.5;let re=B(Z,Be,new Dt({color:16772509,transparent:!0,opacity:.16,depthWrite:!1}),0,52,0,.46,104,.46),Q=B(J,be,16777147,0,0,0,.33,.33,.33,!0),pe=st(J,0,0,0,1);pe.rotation.x=ye/2;let de=["Call home","Track scent","Leap","Ride thermals","Burrow","Break stone","Night sight","Call pack","Illuminate","Bound","Dive","Stalk"],Ie=[7,13,18,37,11,10,23,19,12,17,41,21],Re=Array.from({length:18},()=>B(J,wt,16772025,0,0,0,.12,.09,.32,!0));function ee(H,ue,Fe,_t=1){let it={id:H,x:ue,z:Fe,offset:fe(0,sn),model:null,scale:_t};return d.push(it),it}for(let H of e)H[0]&&ee(H[0],H[0]===1?0:H[1]+8,H[0]===1?-6:H[2]+3);for(let H=0;H<720;H++)ee(1+H%11,fe(-966,966),fe(-966,966));for(let[H,ue,Fe]of[[2,8,-16],[3,-16,-30],[4,11,5],[7,-24,21],[10,19,-41],[8,-8,23]])ee(H,ue,Fe);let ie=new Map;function we(H){H.model&&(H.model.visible=!1,H.label.enabled=!1,H.label.el.hidden=!0,(ie.get(H.id)||ie.set(H.id,[]).get(H.id)).push([H.model,H.label]),H.model=null)}function We(H){let ue=ie.get(H.id)?.pop();ue?([H.model,H.label]=ue,H.model.visible=!0):(H.model=mo(H.id),J.add(H.model),H.label=vn(H.model,as[H.id],null,x(H.id)?1.12:2.54,52)),H.label.fn=()=>xe(H),H.label.el.onclick=H.label.fn}function ke(H){o&&(o.visible=!1),rt[H]||(rt[H]=mo(H),J.add(rt[H])),o=rt[H],o.visible=!0,r=H,c=x(H)?H===8?2:8:0,l=0,f=0}let rt=[];ke(0);let kt=e[Mt(0,n-1)];L.set(n?kt[1]:0,0,n?kt[2]+5:3),L.y=_(L.x,L.z),Ct=-.14;let N=[],Nt=[],Me=[],_e=[15259820,11565656,7557471,5735813,13745041];for(let[H,ue,Fe]of e){let _t=_(ue,Fe);if(H!==0){for(let it=0;it<10;it++){let gn=it*2.3999,wn=ue+oe(gn)*(17+3*it),zt=Fe+O(gn)*(17+3*it),fn=3+(it*17+H*5)%16,Un=_(wn,zt),zn=.64+.25*(H%3);if([1,4,7].includes(H)){Me.push([wn,Un,zt,2,fn*.26,2,5065027,0,gn,.3]);continue}N.push([wn,Un+fn*.47,zt,zn,fn,zn,_e[H%5]]),Nt.push([wn,Un+fn*.9,zt,zn+.15,.28,zn+.15,16768900])}if([2,3,5,8,10].includes(H))for(let it=0;it<4;it++){let gn=st(J,ue,_t+5+H*.7,Fe-it*4,10+it*1.75,[16770961,8716268,16747607][H%3]);gn.rotation.x=it*.11,gn.rotation.y=H*.46}}}Ue(J,Be,N),Ue(J,Be,Nt,!1,new Dt),Ue(J,wt,Me);let Pe=Cs(850,16767592,.15),lt=[],Oe=[],tt=[];for(let H=0;H<9;H++){let ue=(H%3-1)*648+124,Fe=(Math.floor(H/3)-1)*648-121,_t=_(ue,Fe),it=Ln(J,ue,_t+9,Fe,9437166);it.scale.setScalar(3.5);let gn=[],wn={stone:it,id:H};lt.push(wn);for(let zt=0;zt<9;zt++){let fn=zt*2.4,Un=fe(15,50),zn=ue+Un*oe(fn),je=Fe+Un*O(fn),bt=_(zn,je),An=fe(4,15);tt.push([zn,bt+An*.47,je,5,An,5,_e[H%5],0,fn]);for(let Yi of[-1,1]){let Ds=zn+Yi*2.53*O(fn),Us=je+Yi*2.53*oe(fn);gn.push([Ds,bt+2,Us,1.12,1.57,.09,16761433,0,fn]),An>8&&gn.push([Ds,bt+5,Us,1.6,1.2,.09,16768661,0,fn])}Oe.push([zn,bt+An+1.5,je,4,5,4,9717809,0,fn])}wn.windows=Ue(J,Ht,gn,!1,new Dt),wn.windows.visible=!1}Ue(J,Ht,tt),Ue(J,Zt,Oe);let Ut=new Set(le.routes||[]),Rt=!1,P=null,A=le.trial||0,X=se(),K=st(X,0,0,0,3.5,10092529),ae=Ln(X,0,0,0,11272142),ne=se(X),Xe=[];for(let H=0;H<11;H++)Xe.push(B(ne,wt,8417901,O(H*2.4)*2,H%4-1,oe(H*2.4)*2,1.4,1.9,1.3));let Se=["","Leap through the jade arches.","Fly through the hanging rings. Look up to climb.","Burrow through three root walls.","Break each rock pile at close range.","Use night sight to read the glyphs.","Howl beside the three pack stones.","Light the lost lanterns.","Bound up through the mountain gates.","Dive through the low rings.","Stalk through the three watch posts."];function ze(){if(!n||n>10||A>=3||e[n][0]!==r)return null;let[,H,ue]=e[n],Fe=n*2.16+A*1.67,_t=[31,54,26][A],it=H+_t*O(Fe),gn=ue+_t*oe(Fe),wn=n===2?[10,21,8][A]:n===9?3:2.3;return ce(it,_(it,gn)+wn,gn)}function $e(){let H=ze();if(X.visible=!!H,!H)return;X.position.copy(H),K.lookAt(Ee.position),ae.rotation.y=ht;let ue=Math.hypot(L.x-H.x,L.z-H.z),Fe=Ze(L.y-H.y);ne.visible=n===4||n===3,!(ue>5.8||a||![!1,c>1.1,Fe<5,f>1.3,h>.4,u>0,h>.45,u>0,c>1.6,Fe<4,f>.3][n])&&(le.trial=++A,Bt(),at(22+A*3),Wi=.25,dt(A<3?"Memory "+A+" of 3":"Return to the golden circle"),Qe())}function ge(){return lt.filter(ue=>!Ut.has(ue.id)).sort((ue,Fe)=>L.distanceTo(ue.stone.position)-L.distanceTo(Fe.stone.position))[0]?.stone.position}let Ce=null;function Qe(){if(Di=Ui=0,Ce)return Ce.face();let H=e[n];H?Z.position.set(H[1],_(H[1],H[2]),H[2]):Z.visible=!1;let ue=g.find(_t=>_t.id===H?.[0]&&_t.label.enabled);if(!Rt&&ue){let _t=ue.model.position;Ke=Math.atan2(L.x-_t.x,L.z-_t.z),Ct=gt(Math.atan2(_t.y-L.y-1,Math.hypot(L.x-_t.x,L.z-_t.z)),-.72,.6);return}let Fe=Rt&&ge()||ze()||H&&Z.position;Fe&&(Ke=Math.atan2(L.x-Fe.x,L.z-Fe.z),Ct=-.14)}Qe(),n||(Ke=0,Ct=-.1);let Ge=vt("Lost towns",()=>{Rt=!Rt,Qe()}),Le=vt("Face trail",()=>{Qe(),Ct=-.14}),xt=vt("Return to human",()=>xe(null));Le.dataset&&(Le.dataset.key="F",xt.dataset.key="H",Ge.dataset.key="T");let k=i?null:ky(lt,Ut,t,_,()=>{Rt=Ut.size<9,Qe()});function xe(H){k?.active||a||et||H&&(!H.model||H.id===r||H.model.position.distanceTo(L)>48)||!H&&!r||(Qh(!0),a={b:H,from:L.clone(),to:H?H.model.position.clone():L.clone().setY(_(L.x,L.z)),u:0,dir:Ke},at(19),at(26),h=0)}function Ae(){if(k?.active)return k.listen();if(a||(h=1,at(16),f=3,[2,4,9].includes(r)&&(l=r===9?20:13),r===3&&!i&&(c=on(125,c+9)),r===10&&(c=1),(r===6||r===8)&&(u=18),r===7&&d.length<798&&ee(7,L.x+O(-Ke)*10,L.z-oe(Ke)*10),i))return;let H=e[n];if(H)if(r===H[0]&&Math.hypot(L.x-H[1],L.z-H[2])<16){if(n>0&&n<11&&A<3){Qe();return}le.trial=A=0,n++,le.step=n,Bt(),Jt(H[3],n===12&&Ut.size===9?"She sings one note. Nine towns sing it back. By morning every window in the valley burns gold.":H[5],Z.position.clone().add(ce(0,3,0)),5.4,9),Qe()}else r?r===1&&dt("Follow the golden scent."):dt("Click a nearby animal to borrow its body.")}kn("Call home",Ae),cs=H=>{if(!a){if(H==="KeyQ"){k?.toggle();return}if(k?.active){let ue=["KeyZ","KeyX","KeyC"].indexOf(H);ue>=0&&k.play(ue);return}H==="KeyT"&&!i&&Ge.onclick(),H==="KeyC"&&Ce&&Ce.call(),H==="KeyH"&&xe(null),H==="KeyF"&&Qe()}},Dn=()=>"<p>Click a nearby animal or its name. Walk to the gold circle in the indicated form and use its ability. Hold Shift to sprint. Fly with W and steer by looking up or down. F faces the trail. H returns you to human form.</p>"+Mi("Field guide    "+s.size+" of 11",as.slice(1).map((H,ue)=>H+". "+de[ue+1]),H=>s.has(H+1))+Mi("Lost towns    "+Ut.size+" of 9",t.map((H,ue)=>H+(Ut.has(ue)?". "+oo[ue][2]:"")),H=>Ut.has(H))+Mi("The lost voice",e.map((H,ue)=>H[3]+(n>ue?". "+H[5]:"")),H=>H<n);let Ve=0,me=Bn();me.scale.setScalar(.96);let he=se(J,0,_(0,0),0),qe=se(he,7,0,9);qi(qe,[[0,0,0,3.6]],[15907648,15494433,13320497]),me.position.set(2,_(2,0),0);let ut=new is(16764280,0,14);J.add(ut);let Qt=By(_),Gt=i?null:ny(_);i&&(Le.hidden=Ge.hidden=!0,Ce=Fy(i,_,ee,Z,x,de)),Xn=H=>{if(k?.active){k.tick(H);return}$("h1").textContent="Soulshift";let ue=At,Fe=e[n],_t=Is(),it=_t.length()>.05;if(ue>=Ve&&!a){Ve=ue+.38;let je=d.filter(bt=>Math.hypot(L.x-bt.x,L.z-bt.z)<99).sort((bt,An)=>Math.hypot(L.x-bt.x,L.z-bt.z)-Math.hypot(L.x-An.x,L.z-An.z)).slice(0,14);g.forEach(bt=>{je.includes(bt)||we(bt)}),g=je;for(let bt of g)bt.model||We(bt)}for(let je of g){let bt=je.model,An=je.offset+ue*(x(je.id)?.44:.25),Yi=je.id===1?1.15:4,Ds=je.x+oe(An)*Yi,Us=je.z+O(An)*Yi;bt.position.set(Ds,_(Ds,Us)+(x(je.id)?(je.id===8?1.4:4)+O(An*3):0),Us),bt.rotation.y=ye-An,bt.tick(ue+je.offset,!0),je.label.priority=je.id===(Ce?.species||Fe?.[0]),je.label.enabled=!a&&je.id!==r&&bt.position.distanceTo(L)<43}if(f=Mt(0,f-H),h=Mt(0,h-H*.8),u=Mt(0,u-H),!a){let je=nn.ShiftLeft||f>0&&[4,5,7,10,11].includes(r);L.addScaledVector(_t,Ie[r]*H*(je?1.65:1)),L.x=gt(L.x,-994,994),L.z=gt(L.z,-994,994),x(r)?it&&(c=gt(c+H*Ie[r]*O(Ct+.12),1.15,125)):(l-=32*H,c=Mt(0,c+l*H),c||(l=0)),L.y=mn(L.y,_(L.x,L.z)+c,1-hn(-H*15))}if(Gt?.(H,r,a),$e(),y(),Pe.position.copy(Z.position),Pe.rotation.y=.09*ue,k)k.check();else for(let je of lt)je.stone.visible=!1;let gn=Fe?Math.hypot(Fe[1]-L.x,Fe[2]-L.z):0;o.position.copy(L),o.rotation.y=Ke,o.tick(ue,it),r===4&&f>2&&(o.position.y-=.48),r===11&&f>0?o.scale.y=.68:r===11&&(o.scale.y=1);let wn=ce(0,0,-1).applyEuler(new Rn(Ct,Ke,0,"YXZ")),zt=L.clone().add(ce(0,x(r)?.5:1.46,0)),fn=zt.clone().addScaledVector(wn,(x(r)?-8:-5.8)*dr);if(fn.addScaledVector(ce(oe(Ke),0,-O(Ke)),.98),fn.y=Mt(fn.y+.65,_(fn.x,fn.z)+1.1),Ee.position.copy(fn),Ee.lookAt(zt.clone().addScaledVector(wn,6)),me.visible=n>=11,me.visible&&(me.tick(ue,!1),me.rotation.y=Math.atan2(me.position.x-L.x,me.position.z-L.z)),Q.visible=!!a,ut.intensity=a?24:r===8?14:0,ut.position.copy(zt),a){let je=a;if(je.u=gt(je.u+H/1.36),je.b&&je.to.copy(je.b.model.position),Qt(je,wn,Q,ut,x(je.b?.id)),je.u===1){Qh(!1);let bt=je.b?.id||0;ke(bt),L.copy(je.to),bt&&(s.add(bt),we(je.b),g=g.filter(An=>An!==je.b),d.splice(d.indexOf(je.b),1),ee(bt,je.b.x+5,je.b.z-4)),i||(le.animals=[...s],Bt()),a=null,at(31),o.position.copy(L),dt(as[bt])}}pe.visible=h>0,pe.position.copy(L),pe.position.y+=.55,pe.scale.setScalar(.25+(1-h)*21);let Un=u?1:.5-.5*oe(ue*.019);Yt.material.uniforms.night.value=Un,Yt.material.uniforms.high.value.set(2522563).lerp(ri(529484),Un),J.fog.color.set(16768443).lerp(ri(5592962),Un),Yt.material.uniforms.low.value.copy(J.fog.color),lr.intensity=1.54-Un*.81,_n.intensity=2.33-Un*1.83,_n.target.position.copy(L),_n.target.updateMatrixWorld(),_n.position.copy(L).add(ce(35,44,-22)),z.position.copy(L).add(ce(-132,114,-376)),G.position.copy(z.position),D.position.copy(L),D.rotation.y=ue*.06,C.forEach((je,bt)=>{je.position.set(59*O(ue*.13+bt*.032),35+bt*.4,60*oe(ue*.13+bt*.032)-56+bt),je.rotation.y=ue*.13,je.children.forEach((An,Yi)=>An.rotation.z=(Yi?1:-1)*O(ue*5+bt)*.49)}),F.rotation.y=ue,F.position.y=4+O(ue),re.material.opacity=.13+.07*O(ue*2);for(let je=0;je<Re.length;je++){let bt=Re[je];bt.visible=!!Fe&&(r===1||r===6||r===8||gn<35),bt.visible&&(bt.position.lerpVectors(L,Z.position,(je+.5)/19),bt.position.y=_(bt.position.x,bt.position.z)+.51+.16*O(je+ue*3),bt.rotation.y=Ke)}if(un.textContent=de[r],un.hidden=!r&&(!!i||n!==11),xt.hidden=!r,Ce){Re.forEach(je=>je.visible=!1),Ce.tick(H,r,a,h,c,xt);return}Le.hidden=!Fe&&!Rt,Ge.hidden=Ut.size>=9,Ge.textContent=Rt?"Story":"Lost towns",$("#chapter").textContent=t[m(L.x,L.z)],Kt(as[r]),Ot(Fe?r!==Fe[0]?Fe[0]?"Find a "+as[Fe[0]].toLowerCase()+" near "+Fe[3]+". Click it to change bodies.":"Return to human form at the home tree.":gn<16?"Use "+Fe[4]+" inside the circle.":"Reach "+Fe[3]+" as a "+as[r].toLowerCase()+".":"Your sister is home. Explore the valley."),rn(Fe?Fe[3]+"   "+Pi(Z.position):s.size+" species discovered");let zn=ze();zn&&(Ot(Se[n]),rn("Memory "+(A+1)+" of 3    "+Pi(zn)+(n===2?"    "+Math.round(zn.y-L.y)+" m vertical":""))),Rt&&ge()&&(Ot("Find the blue ember and listen to the town\u2019s song."),rn(Ut.size+" of 9 towns    "+Pi(ge())),Z.visible=!1,Re.forEach(je=>je.visible=!1)),k.nearby&&!a&&(Ot("Listen to the lanterns to bring the town back to life."),rn(oo[k.nearby.id][0]))}}function py(i,e,t,n,s){let r=[[1,1,15,"Read the flood letter","The water reached the tower from below. Someone had sealed the old river."],[0,-12,5,"Excavate the buried spring","In the dry sand a stone wheel still turns."],[1,-5,-13,"Open the temple sluice","The river wakes under the market. A seed drifts to the shore."],[2,7,10,"Gather the last acorn","The tree bears a copper tag. It carries your name."],[0,13,-17,"Plant the acorn before the city","Roots grip the cliff where the east wall will stand."],[2,13,-17,"Climb the memory tree","From its crown you see a roof above the coming flood."],[3,0,-24,"Salvage the brass bell","A family of swifts is nesting in the bell."],[1,0,-9,"Warn the people","The bell rings three thousand years early. Lanterns climb the hill."],[3,-21,16,"Count the survivors","Everyone escaped except the keeper of the clock."],[0,-23,-17,"Uncover the keeper\u2019s sundial","A shadow points north, even at noon."],[2,3,-30,"Follow the shadow","The keeper carved a choice into the bark. One city or a living sea."],[1,0,-12,"Return to the sluice","The river is yours to name."]],o=le.step||0,a=Ln(J,0,0,0),c=se(),l=le.anchor,h=se(),u=[],f=1,d=!1;qi(h,[[13,i(13,-17),-17,2.6]],[16756003,13457450,16767091]);for(let y=0;y<60;y++)u.push(B(J,wt,16769179,fe(-24,24),fe(6,13),fe(10,29),.17,.26,.17,!0));let g=vn(a,"",p,1.65,15);function x(){let y=r[o];y&&(Ke=Math.atan2(L.x-y[1],L.z-y[2])),Ct=-.15}function m(y,v){le.ending=y,Bt(),le.orchard===6&&(le.ending="The living archive",Bt(),y=le.ending,v="The hive floats the archive above the water. At dawn the swifts return to the roof."),Wn.value=le.ending==="The high city"?333:1e3,Jt(y,v,a.position.clone(),6),un.hidden=_.hidden=!0}function p(){if(M.use(f)||le.ending)return;if(o===r.length){m("The high city","You divert the river. The archive survives. The swifts never return.");return}if(!d){x();return}let y=r[o];if(f!==y[0])return dt("Move time to "+s[y[0]]);if(o===5&&!l)return dt("Pin the oak in Wildwood before the flood.");le.step=++o,Bt(),at(26),[1,3,5,6,8,11,12].includes(o)?Jt(y[3],y[4],a.position.clone(),4.7):dt(y[4]),x()}kn("Face the trail",p);let _=vt("Pin oak",()=>{if(o===r.length)return m("The floating city","You leave the gates open. The city sails on the branches of a tree you planted.");o===5&&f===2&&d&&(le.anchor=l=!0,Bt(),dt("This tree will survive the flood."))}),M=zy(i,e,s);if(Dn=()=>Mi("River bees",ar.map((y,v)=>v<(le.orchard||0)?y[4]:y[3]),y=>y<(le.orchard||0))+Mi("Letters from the flood",r.map((y,v)=>s[y[0]]+"    "+y[3]+(v<o?". "+y[4]:"")),y=>y<o),o){let y=r[o-1];L.set(y[1],0,y[2]+4),Wn.value=y[0]*333,x()}return(y,v)=>{f=Math.round(y);let S=r[o];if(h.visible=o>=5,h.scale.y=l?1:Mt(.02,Et(0,2,y)),u.forEach((w,C)=>{w.visible=o>=8,w.position.y=8+O(ht*.6+C)*2+C%9}),_.hidden=!(o===5&&d&&f===2&&!l||!S&&!le.ending),M.tick(f)){_.hidden=g.enabled=a.visible=!1;return}if(!S){a.visible=g.enabled=!1,Ot(le.ending||"Choose what survives when the water returns."),Kt("The keeper\u2019s choice"),rn("12 of 12    "+s[f]),un.hidden=!!le.ending,un.textContent="Save the archive",_.textContent="Let the river run";return}let[E,I,T,b]=S;a.position.set(I,Mt(i(I,T),e.position.y)+1.7+.23*O(ht*2),T),a.rotation.y=ht,d=Math.hypot(I-L.x,T-L.z)<6,g.enabled=a.visible=E===f,g.el.textContent=d?b:"Approach",un.textContent=d?E===f?b:"Find "+s[E]:"Face the trail",Kt(s[f]+"    "+Math.round(-5e3+y*3e3).toLocaleString("en-US")+" yr"),Ot(b+". "+(f===E?"Approach the gold marker.":"Move time to "+s[E]+".")),rn(Pi(a.position)+"    "+o+" of 12    "+(o>=7?"Brass bell":l?"Oak pinned":o>=4?"Acorn":"Flood letter"))}}function my(i,e,t){let n=le.step||0,s=[0,1,1,2,3,3,4,2,1,4,0,0],r=["We stopped receiving weather reports before the stars went dark.","The mine is intact. Someone stripped its transmitter.","A child has scratched the frequency into a window.","The signal points to a hospital ship trapped in orbit.","The hull is cold. The flight recorder still has power.","A voice says, \u201CDo not bring us home until you find the cure.\u201D","A violet lichen grows on the sunless side of Rose.","The greenhouses can grow enough for all five colonies.","The furnace lights. The first capsules leave the surface.","The ship has answered. Two hundred heartbeats.","There is one last cable under the old observatory.","The radio fills with voices. For the first time in years, nobody is alone."],o=se(),a=Ln(o,0,3,0),c=B(o,Be,11828555,0,1,0,.23,2,.23),l=vn(a,"Tune",v,1.6,18),h=!1,u=0,f=0,d=0,g=!1,x=0,m=0,p=ce(),_=!1;for(let S=0;S<3;S++)st(o,0,3,0,1.4+S*.23,16763779).rotation.x=ye/2;let M=Vy(i,e),y=!1;function v(){if(y||n>=12||_)return;if(u!==s[n])return t(s[n]);if(f>.28){h=!h;return}if(!g){g=!0,x=0,m=0;return}if(Ze(O(m))<.43?(x++,at(17+x*4),m=ye*.5):(dt("Wait for the center"),x=Mt(0,x-1)),x>=1+Math.floor(n/4)){let E=n++;g=!1,h=!1,le.step=n,Bt(),Jt(e[u][5]+"    Transmission "+(E+1),E===11&&le.signals?.length===5?"Five rescue ships turn toward home. A gardener finally hears his daughter sing.":r[E],a.getWorldPosition(ce()),4.6,3)}}return kn("Approach",v),Dn=()=>"<p>Walk around the planet or use Follow bearing. Start tuning beside the station. Pulse when the cursor crosses the middle of the dial. Later transmitters need consecutive pulses.</p>"+Mi("Passengers",Cd.map((S,E)=>le.signals?.includes(E)?S:e[E][5]),S=>le.signals?.includes(S))+Mi("Radio log",r.map((S,E)=>E<n?S:e[s[E]][5]),S=>S<n),(S,E,I,T,b)=>{_=!!b,u=E;let w=s[n];if(o.visible=l.enabled=!1,$("#tuner").hidden=!0,y=M(S,u,_),y){h=g=!1;return}if(un.hidden=!1,w===void 0){Ot("Radio link restored. Explore the five colonies."),rn("12 of 12"),Kt(e[u][5]),un.hidden=!0;return}if(_||w!==u){g=h=!1,Ot("Take the signal to "+e[w][5]+"."),rn(n+" of 12"),un.textContent="Fall to "+e[w][5],Kt(_?"Free fall":e[u][5]);return}let C=ce(O(n*2.74+.4),oe(n*1.82+.8),-oe(n*2.12)).normalize();if(f=I.angleTo(C),p.copy(C).projectOnPlane(I).normalize(),f<.23&&(h=!1),h&&S>0){let D=I.clone().applyAxisAngle(I.clone().cross(p).normalize(),on(S*.48,f));I.copy(D),T.copy(C).projectOnPlane(I).normalize(),L.copy(i[w].position).addScaledVector(I,e[w][3]+1.7)}o.visible=!0,o.position.copy(i[w].position).addScaledVector(C,e[w][3]),o.quaternion.setFromUnitVectors(ce(0,1,0),C),a.rotation.y=ht,l.enabled=f<.28,f>.28&&(g=!1);let U=Math.atan2(p.dot(T.clone().cross(I)),p.dot(T));un.textContent=g?"Pulse":f<.28?"Tune transmitter":h?"Stop":"Follow bearing",rn(e[w][5]+"    "+n+" of 12    "+Math.ceil(f*e[w][3])+" m"),g?(m+=S*(1.63+n*.09),Rd(O(m)),Kt("Pulses    "+x+" of "+(1+Math.floor(n/4))),Ot(Ze(O(m))<.43?"Pulse now!":"Wait for the center.")):(Ot("Walk around the planet to reach the transmitter."),Kt(f<.28?"Signal locked":Ze(U)<.36?"\u2191 Straight ahead":U>0?"\u21BB Turn right":"\u21BA Turn left"))}}function gy(i,e){let t=[["A lens for the blind","Dew","Ice","Lens",[1,2,3,0],"Through the lens, a tiny city appears in the ash."],["A fire that can travel","Cinder","Coal","Lantern",[3,2,1,0],"Light returns to the glassmaker\u2019s desk. A moth circles it."],["A tree that remembers","Pip","Sprout","Frost pine",[1,3,2,0],"A tree grows a branch for each winter he spent alone."],["A shell for the sun","Quartz","Glass","Cradle",[2,3,1,0],"The shell opens. It is just big enough for a star."],["A new constellation","Star","Blue star","Living sun",[4,2,1,0],"The old man was building a morning. Now you can finish it."]],n=le.step||0,s=le.craft||0,r=[],o=0;for(let[x,m]of i.entries()){let p=Ln(m,0,2,-2.8,[16760688,10221468,12053759,16745305,16769186][x]);p.scale.setScalar(.56),r.push({pedestal:p,t:vn(p,"Work",l,.04)})}let a=0,c=!1;function l(){if(f.active)return;let x=t[n];if(!(!x||c)){if(a!==x[4][s])return dt("You need "+e[x[4][s]]);s++,at(14+s*3),s===4?(n++,s=0,Jt(x[0],n===5&&le.garden===4?"Your grandfather steps out of the night garden. The sun rises for both of you.":x[5],r[a].pedestal.position.clone(),4.6)):dt(x[s]+" acquired"),le.step=n,le.craft=s,Bt()}}function h(){let x=t[n];return x?s===0?"Gather "+x[1]:s===3?"Install "+x[3]:"Make "+x[s+1]:"Dawn restored"}let u=vt("Gather",l),f=Hy(i[0],e);Dn=()=>"<p>Carry one material between worlds. Use the center crystal to change it. Return through the same portals to install your work. The last portal opens after you build the cradle.</p>"+Mi("Winter garden",dc.map(([x,,m],p)=>p<(le.garden||0)?m:x),x=>x<(le.garden||0))+Mi("Glassmaker\u2019s notebook",t.map(x=>x[0]+". "+x[4].map(m=>e[m]).join(" \u2192 ")),x=>x<n);let d=se(i[0]),g=t.map((x,m)=>{let p=Ln(d,(m-2)*1.26,5.4,-3,[10025727,16757849,11333753,16748735,16769423][m]);return p.scale.setScalar(.31),p});return{enter:f.enter,allowed:x=>x.to===4&&n<4?(dt("Build the cradle first"),!1):!0,tick(x,m,p,_){a=m,c=!!_;let M=t[n],y=M?.[4][s];if(g.forEach((v,S)=>{v.visible=S<n,v.rotation.y=ht}),r.forEach(({pedestal:v,t:S},E)=>{v.rotation.y=ht,v.visible=S.enabled=E===m&&E===y&&!c,S.el.textContent=h()}),u.hidden=c||!M||a!==y,u.textContent=h(),Ot(M?M[0]+"    "+h()+" in "+e[y]+".":"The sun is home. Every world is open."),Kt(e[m]+"    Depth "+p.length+"    "+n+" of 5"),rn("Carrying "+(M?s?M[s].toLowerCase():"nothing":"sunlight")+(p.length?"    "+p.map(v=>e[v]).join(" \u203A "):"")),f.tick(m,p,_,n)){u.hidden=!0;for(let v of r)v.t.enabled=v.pedestal.visible=!1}return n===5&&(Yt.material.uniforms.low.value.set(16767371),Yt.material.uniforms.high.value.set(5676008)),n===5}}}var uc=[["The bell","My brother held the west door until his hands bled. This time I can hold it for him.",[-7,2],[7,2]],["The crossing","The keeper stole a second from everyone who entered. Follow the cold light.",[-10,-3],[0,4],[10,-3]],["The orchard","I planted three bells here. The roots remember the order.",[9,5],[-9,-3],[-3,2]],["Low tide","The tide recedes only when all four voices sing.",[-11,3],[-5,-3],[5,-3],[11,3]],["The choir","The youngest voice always starts last. Cross the amber marks before the blue ones.",[10,-4],[-10,4],[9,5],[-7,-3]],["One more morning","At last I hear his footsteps beyond the gate. He was holding it from the other side.",[-10,-3],[10,-3],[-5,3],[5,3],[0,-2]]],Yh,bd=()=>{},ia=!0;function xy(){let i=Yt.material.uniforms;i.realm={value:Je},Yt.material.fragmentShader=Yt.material.fragmentShader.replace("void main()",`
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
 gl_FragColor=vec4(c,1.);`),by(i),lr.groundColor.set(10781046),lr.color.set(12968703),_n.color.set(16767895),_n.shadow.radius=2;let e=[],t=[];J.traverse(c=>{c.isPoints&&(t.push(c),c.material.blending=Ss,c.material.depthWrite=!1),c.geometry?.type==="TorusGeometry"&&e.push(c)});let n=Je===2?.83:Je===0?.81:1.12;Je!==2&&(lr.intensity=1.12,_n.intensity=3.15);let s=new Set;J.traverse(c=>{let l=c.material;!l||s.has(l)||!l.isMeshStandardMaterial||l.onBeforeCompile!==ni.prototype.onBeforeCompile||(s.add(l),l.onBeforeCompile=h=>{h.uniforms.sunClock=yo,h.vertexShader=`varying vec3 stonePos;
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
 #include <opaque_fragment>`)})});let r=[];function o(c,l,h,u,f,d){let g=new is(u,f,d);g.position.set(c,l,h),J.add(g),r.push(g)}if(!cn&&!mt&&(Je===4&&Xi||Je===3)){for(let h of[-1,1])o(h*(Je===4?7:3),3,Je===4?2:-4,h<0?5300991:16750645,90,17);o(0,6,-10,16763750,165,24);let c=[],l=[];for(let h=0;h<170;h++){let u=h*2.4,f=26+h%23*2.2,d=6+27*(.5+.5*oe(h*2.8)),g=O(u)*f,x=oe(u)*f;c.push([g,d*.42-8,x,1.7,d,1.7,2105657,0,u,.06]),l.push([g,d*.92-8,x,1.77,.08,1.77,16763778,0,u])}if(Ue(J,Ht,c,!1),Ue(J,Ht,l,!1,new Dt),Je===4){let h=se(J,0,12,-25);for(let u=0;u<9;u++)st(h,0,0,-u*.5,6+u*.88,u%2?16169829:8578047);for(let u=0;u<72;u++){let f=u*ye/36;Te(h,16764805,10*oe(f),10*O(f),0,u%6?1:4,.079,.1,!0).rotation.z=f}h.name="orrery"}}!mt&&Je===0&&o(0,6,-9,16755257,220,26);for(let c of e)c.material.isMeshBasicMaterial&&c.material.color.r>.7&&!c.material.userData.hot&&(c.material.color.multiplyScalar(1.8),c.material.userData.hot=!0);let a=J.getObjectByName("orrery");bd=()=>{a&&(a.rotation.z=ht*.056),Je===2&&(lr.intensity=n+.32*(1-i.night.value),_n.intensity=3.33-2.57*i.night.value);for(let c=0;c<t.length;c++)t[c].material.opacity=.68+.22*O(c+ht*.85)}}function yy(){let i=new di(1,1,{type:si.extensions.has("EXT_color_buffer_float")?Ts:mi,depthTexture:new Ys(1,1),samples:0}),e=new di(1,1,{depthBuffer:!1}),t=e.clone(),n=new In(new ii(2,2)),s=new Qs(-1,1,1,-1,0,1);n.frustumCulled=!1;let r={src:{value:i.texture},lightMap:{value:e.texture},depthMap:{value:i.depthTexture},texel:{value:new yt},axis:{value:new yt},flare:{value:new V},realm:{value:0}};function o(l){return new Kn({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform sampler2D src,depthMap,lightMap;uniform vec2 texel,axis;uniform vec3 flare;uniform float realm;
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
 }`);return()=>{let l=qn.width,h=qn.height;(i.width!==l||i.height!==h)&&(i.setSize(l,h),e.setSize(Math.ceil(l/4),Math.ceil(h/4)),t.setSize(e.width,e.height),r.texel.value.set(1/l,1/h));let u=ce(.48,.34,-1).add(Ee.position).project(Ee);r.flare.value.set(u.x*.5+.5,u.y*.5+.5,u.z<1?1:0),si.setRenderTarget(i),si.render(et?.stage?.set||J,Ee),n.material=a,r.src.value=i.texture,r.axis.value.set(3/l,0),si.setRenderTarget(t),si.render(n,s),r.src.value=t.texture,r.axis.value.set(0,3/h),si.setRenderTarget(e),si.render(n,s),r.src.value=i.texture,n.material=c,si.setRenderTarget(null),si.render(n,s)}}function _y(){if(bd(),!ia)return si.render(et?.stage?.set||J,Ee);Yh||(Yh=yy()),Yh()}function vc(i,e,t){let n=B(i,new Zs(1,5),t,0,0,0,e);return n.material=n.material.clone(),n.material.flatShading=!1,pr(n,0,16,8,.14),n.material.onBeforeCompile=s=>{s.vertexShader=`varying vec3 globePosition;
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
 #include <opaque_fragment>`)},n}function vy(i,e){let t=[],n=[],s=mr(333);for(let[r,o,a,c,l,h,u]of e){for(let f=0;f<48;f++){let d=f*2.39996,g=s(2)-1,x=nu(1-g*g),m=.16+s(.21);t.push([r+oe(d)*x*c,o+g*l,a+O(d)*x*h,c*m,l*m*.62,h*m,u,s(.83),d,s(1)-.5])}n.push([r,o-l*.9,a,.12*c,l*1.8,.12*h,5649719,.3,r,.5])}Ue(i,wt,t,!1,new $s),Ue(i,Be,n)}var Zh;function by(i){typeof window>"u"||(Zh??=new Wo().load(new URL("firmament.png",document.currentScript?.src||document.querySelector('script[src*="game.js"]')?.src||location.href).href),Zh.colorSpace=Zn,i.stars={value:Zh},i.board={value:+!!mt},Yt.material.fragmentShader=`uniform sampler2D stars;uniform float board;
`+Yt.material.fragmentShader.replace("gl_FragColor=vec4(c,1.);",`
 vec3 facing=normalize(v*mat3(viewMatrix));
 vec2 galactic=vec2(.5+atan(v.x,-v.z)/6.283185,.5+asin(clamp(v.y,-1.,1.))/3.14159);
 vec2 envelope=.5+facing.xy*vec2(.62,.81);
 vec2 skyUV=mix(galactic,envelope,board);
 vec3 vapor=texture2D(stars,skyUV).rgb;
 float blendAmount=board>.5?1.:smoothstep(0.,.1,min(galactic.x,1.-galactic.x));
 float exposed=realm==1.?1.:(realm==3.||realm==4.? .68:night*.65);
 vec3 ink=realm==3.?vec3(1.8,.56,1.56):realm==4.?vec3(.61,.8,1.47):vec3(1.1);
 c=mix(c,c*(board>.5?.06:.33)+vapor*ink*1.6,exposed*blendAmount);
 gl_FragColor=vec4(c,1.);`))}function Md(i){return new Kn({transparent:!0,depthWrite:!1,uniforms:{sea:{value:ri(i)},clock:yo,fogLight:{value:J.fog.color}},vertexShader:`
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
 }`})}function My(i,e){let n=[],s=[8690262,13804355,10857347,9665953,11514942,14853715,7639649,11898550,13481559],r="",o=new bn,a=new yn;a.setAttribute("position",new qt([-.046,0,0,.046,0,0,-.03,.62,.073,.03,.62,.073,0,1,.215],3)),a.setIndex([0,2,1,1,2,3,2,4,3]),a.computeVertexNormals();let c=new $s({side:Pn});c.onBeforeCompile=l=>{l.uniforms.clock=yo,l.vertexShader=`uniform float clock;
`+l.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 vec3 stem=instanceMatrix[3].xyz;
 transformed.x+=.18*sin(clock*2.+stem.x*.68+stem.z*.31)*position.y*position.y;`)};for(let l=0;l<9;l++){let h=new Hr(a,c,2400);h.receiveShadow=!0,h.frustumCulled=!1,J.add(h),n.push(h)}return()=>{let l=Math.round(L.x/16),h=Math.round(L.z/16),u=l+"/"+h,f=ia&&L.y-i(L.x,L.z)<20;for(let g of n)g.visible=f;if(!f||u===r)return;r=u;let d=[];for(let g=l-1;g<=l+1;g++)for(let x=h-1;x<=h+1;x++){let m=n.find(y=>y.userData.x===g&&y.userData.z===x);if(m){d.push(m);continue}let p=n.find(y=>!d.includes(y)&&(y.userData.x==null||Ze(y.userData.x-l)>1||Ze(y.userData.z-h)>1));p.userData={x:g,z:x},d.push(p);let _=mr(14e4+g*491+x),M=0;for(let y=0;y<2400;y++){let v=(g+_()-.5)*16,S=(x+_()-.5)*16,E=i(v,S);E<.28||E>58||Ze(v)<36&&Ze(S)<36||(o.position.set(v,E-.062,S),o.rotation.y=_(sn),o.scale.set(1.1,.3+_(.72),1),o.updateMatrix(),p.setMatrixAt(M,o.matrix),p.setColorAt(M++,ri(s[e(v,S)]).multiplyScalar(.46+_(.84))))}p.count=M,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0)}}}function Sy(i,e){let t=se(),n=[13189670,16767619,1602415],s=[];for(let o=0;o<7;o++){let a=se(t);s.push(a),B(a,be,6764849,0,.06,0,.43,.28,1.43),B(a,Be,6963253,0,1.21,0,.04,2.4,.04);let c=new yn;c.setAttribute("position",new qt([0,.57,-.06,0,2.37,0,.16,.74,1.12,-.09,.6,-.84,0,2.28,-.04,0,.61,0],3)),c.computeVertexNormals(),B(a,c,new $n({color:n[o%3],side:Pn}))}let r=[];for(let o=0;o<18;o++){let a=o%2?1:-1,c=a*(6.52+o%3*.12),l=9-o*1.92;B(i,Be,7554600,c,2,l,.053,6,.053);let h=Te(i,n[o%3],c+a*.53,4.27,l,1.06,1.37,.048);r.push(h),Te(i,16758595,c+a*.53,3.67,l,1.12,.084,.067,!0)}return o=>{t.visible=e.position.y>-1.51,t.position.y=e.position.y,s.forEach((a,c)=>{let l=39-(o*1.4+c*12)%84;a.position.set(7*O(l*.13)+O(c*3.45)*.47,.065*O(o*1.7+c),l),a.rotation.set(.032*O(c+o),Math.atan(.91*oe(l*.13)),.065*oe(o*1.7+c))}),r.forEach((a,c)=>a.rotation.y=.29*O(o*2+c))}}function Sd(i){let t=new Float32Array(5850),n=new yn,s=new Nn(t,3);n.setAttribute("position",s);let r=i.region===10||i.region===1,o=new ko(n,new Xs({color:r?16777215:10676479,opacity:r?.59:.38,transparent:!0,depthWrite:!1})),a=mr(i.code+37),c=It(975,()=>[a(46),a(30),a(48)]);return o.frustumCulled=!1,J.add(o),(l,h)=>{if(o.visible=h,!!h){for(let u=0;u<975;u++){let[f,d,g]=c[u],x=6*u,m=(f+l*4)%46-23,p=15-(d+l*(r?3:20))%30;t[x]=m,t[x+1]=p,t[x+2]=g-24,t[x+3]=m+(r?.072:.151),t[x+4]=p-(r?.08:.79),t[x+5]=g-24}s.needsUpdate=!0,o.position.copy(L)}}}var bc=-999,jn=null,mt=!1,cc=0,Jh=0,Lt;var lu=[["Salt delta","River of glass","Cradle valley","Rose quarry","Stone gardens","Wind terraces","Floodplain","Amber caves","Twin marshes","Clock forest","Sunken capital","Headwaters"],["Perihelion","Pale giants","Reef of moons","The divide","Coronal sea","Nebula nine","Graveyard","Hall of ice","Falling stars","Red tide","Binary dawn","Aphelion"],["Redleaf basin","Starfall cliffs","Juniper coast","Knife ridge","Honey terraces","Copper wood","Lavender reach","Wind cathedral","Iris marsh","Black sails","White teeth","Saffron flats"],["Sea glass","Moth lantern","Winter seed","Black mirror","Fountain","Paper sun","Cloud pearl","Ivory tower","Rain barrel","Snow globe","Prism garden","Grand Orrery"],["The pier","Embalmer","Ash fields","Priory","Silent wells","The vault","Chapel","Iron bridge","Lighthouse","River mouth","The choir","Last crossing"]],go=[["Water remembers","The inland sea has receded. Reach back into the past and reroute the aqueducts before the wells run dry.","A heron lands beside the first full cistern. A village can return."],["Drift pilots","The last courier missed her burn. Trace her route and carry her cargo through the gravity wells.","The mail pod opens. Families read their first letters in years."],["The great migration","Something is driving the animals out of their homes. Lead the stragglers across the valley before the herds separate.","At the edge of the valley, the herd answers your call."],["The light inside","A mirror broke inside the last snow globe. Restore the paths of light that keep the sleeping cities warm.","The smallest window in the smallest house lights up."],["The ferryman","Each door remembers who stood at its threshold. Leave echoes at the seals to guide the lost through the maze.","A boat slips from the pier with every seat filled."]];function mr(i){let e=(i+1)*1597334677>>>0;return(t=1)=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296*t)}function It(i,e){return Array.from({length:i},(t,n)=>e(n))}var wd=i=>"elsewhere.atlas.1."+i;function Td(i){try{return JSON.parse(localStorage.getItem(wd(i)))||{}}catch{return{}}}function wy(){try{localStorage.setItem(wd(Je),JSON.stringify(jn))}catch{}}function Gi(){mt&&(jn.runs[mt-1]=Lt,wy())}function fc(i){mt&&Gi(),cn=!1,mt=i,Si(Je)}function Ty(i){if(jn=Td(i),jn.runs??={},Wn.oninput=null,Wn.setAttribute?.("aria-label",mt&&i===1?"Heading":"Time"),cc=0,Jh=4,$("#trips").textContent=mt?"Atlas":"Expeditions",$("#choose").textContent=mt?"Story":"Games",$("#reset").textContent=mt?"Retry leg":"\u21BB Retry",$("#fresh").hidden=!!mt,$("#replay").hidden=!!mt,!mt){[Gx,Wx,vd,qx,Xi?Yx:jx][i]();return}let e=mt-1,t=Math.floor(e/12),n=e%12;Lt=jn.runs[e]??={leg:0,seconds:0,errors:0},jn.recent=e,Lt.done&&(Lt.leg=0,Lt.done=!1,Lt.errors=Lt.seconds=0,Lt.camp=0,Lt.assists=0);let s=Lt.leg,r=6+Math.floor(n/3)+Math.floor(t/4),o=Math.min(11,Math.floor((t+n)/2)+Math.floor(s/4)),a={id:e,region:t,index:n,leg:s,count:r,difficulty:o,name:lu[i][t],code:1+e*37+s+Je*100003};a.random=mr(a.code);let c=a.name+"    Route "+(n+1);$("#chapter").textContent=c;let l=go[i],h=!1;a.hint=()=>{Lt.assists=(Lt.assists||0)+1,Gi()},a.fail=()=>{Lt.errors++,Gi()},a.advance=()=>{if(h)return;h=!0,Lt.leg++,Lt.best=Lt.leg===r?on(Lt.best||1/0,Lt.seconds):Lt.best,Lt.leg===r&&(Lt.done=!0,Lt.clean=Lt.clean||!Lt.errors&&!Lt.assists),Gi(),at(19),at(26),$("#tools").replaceChildren(),Wn.hidden=!0;let d=Lt.done;for(let g of oa)g.enabled=!1;cs=null,Ot(d?l[2]:"Checkpoint saved. Continue when ready."),Kt(d?"Expedition complete":Lt.leg+" of "+r+" complete"),rn(c+"    "+gc(Lt.seconds)+"    "+Lt.errors+" misses    "+(Lt.assists||0)+" assists"),Xn=()=>{},kn(d?"Return to atlas":"Continue",()=>{d?cu():Si(Je)}),d&&Jt(a.name,l[2],null,4.4)},a.status=d=>rn(s+1+" of "+r+"    "+d),[Ay,Iy,Uy,Cy,Ly][i](a);let u=Xn;Xn=d=>{h||(!document.hidden&&d>0&&(ht-bc<24||Object.values(nn).some(Boolean)||Li.some(Boolean))&&(Lt.seconds+=d,jn.active=(jn.active||0)+d,cc+=d,cc>Jh&&(Jh=cc+5,Gi())),u(d))};let f=Dn;Dn=()=>"<h3>"+c+"</h3><p>"+l[1]+"</p><p>Leg "+(s+1)+" of "+r+"    "+gc(Lt.seconds)+" in this expedition    "+Lt.errors+" misses    "+(Lt.assists||0)+" assists</p>"+(f?.()||""),Gi()}function gc(i){return Math.floor(i/60)+"m "+Math.floor(i%60)+"s"}function cu(){if(!$("#book").hidden){$("#book").hidden=!0;return}fo(),$("#replay").hidden=$("#fresh").hidden=!0,$("#manual").hidden=!0,$("#tabs").hidden=!0;let i=jn.recent||0,e=Object.values(jn.runs),t=e.filter(s=>s.best!=null).length,n=s=>{$("#entries").innerHTML="<small>"+_c[Je]+" expeditions</small><h2>"+go[Je][0]+"</h2><p>"+go[Je][1]+"</p><p>"+t+" of 144 finished    "+e.filter(a=>a.clean).length+" flawless    "+gc(jn.active||0)+' active</p><div class="row" id="quick"></div><hr><div class="row" id="region"></div><div id="atlasGrid"></div><p>Choose any route. Each leg saves automatically when you finish it. Your story has a separate save.</p>';function r(a,c,l){let h=document.createElement("button");return h.textContent=c,h.onclick=l,$(a).append(h),h}r("#quick",mt?"Back to story":"Keep playing story",()=>{cn?wc(!1):mt?fc(0):fo()});let o=jn.runs[i];o?.done||(r("#quick",o?"Continue route "+(i+1):"Begin route 1",()=>fc(i+1)).className="active"),r("#region","\u2039 Prev",()=>n((s+11)%12)),r("#region",s+1+"    "+lu[Je][s],()=>{}),r("#region","Next \u203A",()=>n((s+1)%12));for(let a=0;a<12;a++){let c=s*12+a,l=jn.runs[c],h=6+Math.floor(a/3)+Math.floor(s/4),u=l?.done?"Replay    "+gc(l.best):l?.leg?"Resume    "+l.leg+" of "+h:h+" legs",f=r("#atlasGrid","",()=>fc(c+1));f.innerHTML="<strong>"+String(c+1).padStart(3,"0")+(l?.clean?" \u2726":l?.best?" \u2713":"")+"</strong>"+u,l&&!l.done&&(f.className="active")}};n(Math.floor(i/12))}$("#trips").onclick=cu;$("#choose").onclick=()=>{Rs(!1),cn?wc(!1):mt?fc(0):document.body.classList.toggle("switching")};$("#quality").onclick=()=>{ia=!ia,$("#quality").textContent=ia?"FX on":"FX off"};function Ey(){if(!mt){fy();return}let i="arrival"+Je;Lt.seen&&po.has(i)||(po.add(i),Lt.seen=!0,Gi(),Jt(lu[Je][Math.floor((mt-1)/12)],go[Je][1],null,5))}function Mc(i){Ps(...[[1325928,16757619],[395300,4079710],[2381945,15445129],[2364478,13330321],[1052969,6771301]][Je],.006),Yt.material.uniforms.night.value=Je===0?.18:.86,Cs(2200);let t=[];for(let s=0;s<160;s++){let r=fe(0,sn),o=fe(48,115),a=fe(1,4),c=fe(3,26);t.push([o*O(r),-8,o*oe(r),a,c,a,3028294,0,r,.09])}(Je===0||Je===4)&&Ue(J,Je===4?Ht:wt,t,!1),Yt.material.uniforms.high.value.offsetHSL(i.region*.037,0,0),Yt.material.uniforms.low.value.offsetHSL(i.region*.037,0,0);let n=new is([16760680,9038591,16768899,16752093,7065087][Je],240,38);n.position.set(-5,9,-4),J.add(n)}function Sc(i,e=.8){let t=i*(1.1+Mt(0,1.38-Ee.aspect)*.4);Ee.position.set(0,t*O(e),t*oe(e)),Ee.lookAt(0,0,0)}function hu(i,e){let t={obj:i,fn:e,enabled:!0,range:300};return oa.push(t),t}var xc=[[0,-1],[1,0],[0,1],[-1,0]];function As(i,e,t){let n=i%t+xc[e][0],s=Math.floor(i/t)+xc[e][1];return n<0||s<0||n>=t||s>=t?-1:s*t+n}function Ed(i,e){let t=Math.floor(e(i*i)),n=It(i*i,()=>[]),s=new Set([t]),r=[t];for(;r.length;){let o=Math.floor(e(r.length)),a=r[o],c=It(4,u=>u).filter(u=>As(a,u,i)>=0&&!s.has(As(a,u,i)));if(!c.length){r.splice(o,1);continue}let l=c[Math.floor(e(c.length))],h=As(a,l,i);s.add(h),r.push(h),n[a].push(l),n[h].push((l+2)%4)}return{start:t,lanes:n}}function Ay(i){Mc(i);let e=4+Math.floor(i.difficulty/3),t=i.random,{start:n,lanes:s}=Ed(e,t),r=It(e*e,S=>S===n?0:Math.floor(t(4))),o=2.25,a=[],c=0,l=[],h=[],u=0,f=0,d=-1;la(1467515,-1.8);let g=se(),x=[12810568,3971205,6317198],m=i.difficulty<2?1:i.difficulty<7?2:3,p=It(e*e,S=>S%m),_=vt("Next era",()=>{c=(c+1)%m,y()});_.hidden=m===1;function M(S){if(S!==n){if(p[S]!==c){dt("Switch to "+["dawn","noon","dusk"][p[S]]);return}a.push(S),r[S]=(r[S]+1)%4,at(10+S%e),f++,y()}}for(let S=0;S<e*e;S++){let E=(S%e-(e-1)/2)*o,I=(Math.floor(S/e)-(e-1)/2)*o,T=se(g,E,0,I),b=se(T),w=se(b);Te(T,2503489,0,-1.12,0,2.17,2.2,2.17);let C=Te(T,x[p[S]],0,0,0,2.11,.19,2.11),U=new Dt({color:16245171});B(w,Be,U,0,.15,0,.24,.13,.24);for(let G of s[S]){let Z=se(w);Z.rotation.y=-G*ye/2,Te(Z,3159108,0,.12,-.54,.53,.12,1.14),Te(Z,U,0,.2,-.54,.24,.06,1.14)}let D=se(T);S===n?Ln(D,0,.95,0,10289151).scale.setScalar(.51):s[S].length===1&&(B(D,Be,16767650,0,.51,0,.28,.68,.28),B(D,Zt,14052152,0,1,0,.46,.48,.46));let z=B(T,wt,x[p[S]],-.76,.19,-.76,.12,.12,.12,!0);hu(T,()=>M(S)),l.push({a:w,light:U,top:C,crown:D,marker:z,tile:T})}function y(){let S=new Set([n]);for(let E of S)for(let I of s[E]){let T=(I+r[E])%4,b=As(E,T,e);b>=0&&s[b].includes((T+6-r[b])%4)&&S.add(b)}u=S.size,l.forEach(({a:E,light:I,top:T,marker:b},w)=>{E.rotation.y=-r[w]*ye/2,I.color.set(S.has(w)?3599359:16770474).multiplyScalar(S.has(w)?2.15:.83),T.material=aa[x[p[w]]+!1],T.visible=p[w]===c||w===n,b.visible=!T.visible}),u===e*e&&i.advance()}kn("Undo",()=>{if(!a.length)return;let S=a.pop();r[S]=(r[S]+3)%4,y()}),vt("Trace fault",()=>{let S=s.findIndex((E,I)=>E.some(T=>!E.includes((T+r[I])%4)));S>=0&&(d=S,c=p[S],y(),dt("Turn the raised tile "+(4-r[S])+" times"),i.hint())}),Dn=()=>"<p>Turn tiles to connect every channel to the crystal. Blue channels carry water. In later regions each era unlocks a different set of raised tiles. All three eras share one network.</p>",$("#keys").textContent="Click a tile to turn it clockwise    Space undoes one turn";function v(){Sc(e*2.88,1.12);for(let[S,E]of l.entries())E.tile.position.y=mn(E.tile.position.y,S===d?.38:E.top.visible?.12:0,.16),S===d&&!s[S].some(I=>!s[S].includes((I+r[S])%4))&&(d=-1);Yt.material.uniforms.night.value=c*.34,Ot(m===1?"Turn the aqueducts. Supply every tile with blue water.":"Turn raised tiles. Change era to reach the others."),i.status(u+" of "+e*e+" irrigated"),Kt(["Dawn","Noon","Dusk"][c]+"    "+f+" turns")}Xn=v,v(),y()}function Cy(i){Mc(i);let e=i.random,t=4+Math.floor(i.difficulty/4),n=i.difficulty>=7?3:2,s=i.index%4,r=["Cross","Diagonals","Row and column","Ring"][s],o=It(t*t,_=>It(t*t,M=>{let y=Ze(_%t-M%t),v=Ze(Math.floor(_/t)-Math.floor(M/t));return[y+v<=1,y===v&&y<=1,y===0||v===0,Mt(y,v)<=1][s]?M:-1}).filter(M=>M>=0)),a=It(t*t,()=>0),c=[],l=It(t*t,()=>0),h=-1,u=0;function f(_,M){for(let y of o[_])l[y]=(l[y]+n+M)%n;a[_]=(a[_]+n+M)%n}function d(){if(l.flatMap((M,y)=>M?[y]:[]).length<4)return!0;for(let M=0;M<a.length;M++){f(M,1);let y=l.flatMap((S,E)=>S?[E]:[]),v=y.length===0||y.every(S=>l[S]===n-1)&&o.some(S=>S.length===y.length&&S.every((E,I)=>y[I]===E));if(f(M,-1),v)return!0}return!1}for(let _=0;_<64;_++){a.fill(0),l.fill(0);for(let M=0;M<6+i.difficulty+i.leg+i.id%3;M++)f(Math.floor(e(t*t)),1);if(!d())break}let g=[],x=[16762730,5560831,16671932];function m(_){c.push(_),f(_,1),h=-1,u++,at(12+2*(_%t)),l.every(M=>!M)&&i.advance()}let p=se();for(let _=0;_<t*t;_++){let M=_%t,y=Math.floor(_/t),v=se(p,(M-(t-1)/2)*3,0,(y-(t-1)/2)*3),S=B(v,Be,1382199,0,-.48,0,1.23,.77,1.23),E=B(v,new ki(1.04,24,18),new Ho({color:11262716,transparent:!0,opacity:.18,depthWrite:!1,roughness:.12,metalness:.42}),0,.74,0),I=se(v,0,.6,0),T=new Dt({color:16777215}),b=st(v,0,.04,0,1.16);b.material=T,b.rotation.x=ye/2;let w=B(I,new Js(.64),T);for(let U=0;U<7;U++)B(I,wt,T,.72*oe(U*.9),.09*O(U*2),.72*O(U*.9),.067);let C=st(v,0,.77,0,.92);C.material=T,hu(v,()=>m(_)),g.push({m:T,inner:I,a:v,satellite:C,gemShape:w})}kn("Undo",()=>{c.length&&f(c.pop(),-1),h=-1}),vt("Reveal move",()=>{h=a.findIndex(_=>_!==0),h>=0&&(i.hint(),dt("Turn the raised star "+(n-a[h])+" time"+(n-a[h]>1?"s":"")))}),Dn=()=>"<p>A click changes the selected globe and its neighbors in the indicated pattern. Turn every globe gold. The late puzzles add pink between blue and gold. The raised hint always has a route back to gold.</p>",$("#keys").textContent="Click to change a group    Space to undo",Xn=()=>{Sc(t*3.94,1.1);let _=0;g.forEach(({a:M,m:y,inner:v,satellite:S,gemShape:E},I)=>{let T=l[I];T||_++,y.color.set(x[T]).multiplyScalar(1.64),v.rotation.y=ht*(T+1)*.36,S.rotation.x=T===0?1.55:T===1?.19:-.72,M.position.y=mn(M.position.y,I===h?.85:0,.12),E.scale.y=T===0?.58:1.16}),Ot("Turn every globe gold. Each move affects a "+r.toLowerCase()+"."),i.status(_+" of "+l.length+" restored"),Kt(r+"    "+u+" turns    "+(n===2?"Blue \u2192 gold":"Blue \u2192 pink \u2192 gold"))}}function jh(i,e,t,n=ce(-11,.65,0)){let s=n.x,r=n.z,o=oe(e)*t,a=O(e)*t,c=[ce(s,.65,r)];for(let l=0;l<900;l++){for(let h of i){let u=h.x-s,f=h.z-r,d=u*u+f*f;if(d<h.s*h.s)return c;let g=h.mass/((d+.24)**1.5*90);o+=u*g,a+=f*g}if(s+=o/90,r+=a/90,Ze(r)>9.7||Ze(s)>12.5)return c;c.push(ce(s,.65,r))}return c}function Ry(i){let e=i.random;for(let n=0;n<40;n++){let s=It(2+Math.floor(i.difficulty/4),l=>({x:-5+3.7*l+e(1.6),z:(l%2===0?-1:1)*(1.5+e(4.3)),s:.82+e(1.05),mass:28+e(65)})),r=(Math.floor(e(101))-50)*ye/180,o=5+Math.floor(e(60))*.1,a=jh(s,r,o),c=a.findIndex(l=>l.x>9.4);if(c>0)return{wells:s,angle:r,power:o,trace:a.slice(0,c+1)}}let t=[{x:0,z:-4,s:1.5,mass:42},{x:0,z:4,s:1.5,mass:42}];return{wells:t,angle:0,power:9,trace:jh(t,0,9).filter(n=>n.x<=10)}}function Iy(i){Mc(i);let e=Ry(i),{wells:t}=e,n=It(2+Math.floor(i.difficulty/4),b=>e.trace[Math.round((e.trace.length-1)*(b+1)/(2+Math.floor(i.difficulty/4)))]),s=[];for(let[b,w]of t.entries()){let C=se(J,w.x,.65,w.z);vc(C,w.s,[14179897,5416644,12089009,7843455][b]);let U=st(C,0,0,0,w.s*1.43);U.rotation.x=1.24,U.rotation.y=b,s.push(C)}let r=n.map((b,w)=>{let C=se(J,...b.toArray()),U=st(C,0,0,0,.92,10158079);U.rotation.x=ye*.5;let D=st(C,0,0,0,.77,16318463);return D.rotation.x=ye*.5,w===n.length-1&&Ln(C,0,0,0).scale.setScalar(.52),C}),o=se();B(o,Zt,16774064,0,0,0,.22,.91,.22,!0).rotation.z=-ye/2;let a=B(o,wt,6155775,-.48,0,0,.29,.12,.14,!0),c=[],l=It(100,()=>B(J,wt,14743551,0,0,0,.044,.044,.044,!0)),h=0,u=8,f=0,d=0,g=!1,x=!1,m=i.difficulty>=2||i.leg>=2,p=ce(-11,.65,0),_=()=>{if(!d)return[e.angle*180/ye,e.power];let b=e.trace.indexOf(n[d-1]),w=e.trace[b].clone().sub(e.trace[b-1]).multiplyScalar(90);return[Math.atan2(w.z,w.x)*180/ye,w.length()]};function M(){[h,u]=_(),x=!0,S(),dt("Flight computer aligned")}let y=se(o);for(let b of[-1,1])B(y,wt,8112895,-.14,0,b*.23,.39,.08,.14,!0),B(y,Zt,16756066,-.5,0,b*.23,.1,.56,.1,!0).rotation.z=ye/2;let v=It(28,()=>B(J,wt,7536639,0,0,0,.1,.06,.1,!0));function S(){c=jh(t,h*ye/180,u,p),l.forEach((b,w)=>{b.visible=w*4<c.length,b.visible&&b.position.copy(c[w*4])}),Wn.value=500+h/(d?.36:.14),o.position.copy(c[0]),o.rotation.y=-h*ye/180}function E(b,w){if(g)return;x=!1;let C=d?180:70;h=gt(h+b,-C,C),u=gt(Math.round((u+w)*10)/10,d?1:4,d?30:13),S()}function I(){if(g){T();return}f=0,g=!0,at(16)}function T(){g=!1,x&&(d=0,p=ce(-11,.65,0),x=!1),i.fail(),dt(d+" gates cleared. Adjust your course."),m||(d=0),f=0,S()}kn("Launch",I),vt("\u2212 2\xB0",()=>E(-2,0)),vt("+ 2\xB0",()=>E(2,0)),vt("\u2212 thrust",()=>E(0,-.25)),vt("+ thrust",()=>E(0,.25)),vt("Navigator",()=>{g||(i.hint(),M())}),Wn.hidden=!1,Wn.value=500,Wn.oninput=()=>E(Math.round((+Wn.value-500)*(d?.36:.14))-h,0),cs=b=>{b==="KeyA"&&E(-1,0),b==="KeyD"&&E(1,0),b==="KeyW"&&E(0,.1),b==="KeyS"&&E(0,-.1)},Dn=()=>"<p>Set your heading and thrust to cross the gates from left to right. Dots preview the first part of your trajectory. Heavy worlds bend the route. Later routes dock at each ring. Set a new heading and speed before you leave. Navigator flies a valid route and counts as an assist.</p>",$("#keys").textContent="A and D heading    W and S thrust    Space launch or abort",S(),Xn=b=>{if(Sc(24,1.38),v.forEach((w,C)=>{let U=Math.floor(f)-C*2;w.visible=g&&U>=0&&U<c.length,w.visible&&(w.position.copy(c[U]),w.scale.setScalar(.094*(1-C/28)))}),s.forEach((w,C)=>w.rotation.y=ht*.09*(C+1)),r.forEach((w,C)=>{w.rotation.y=ht,w.visible=C>=d}),a.scale.x=.34+.16*O(ht*37),g){let w=f+b*90;for(let C=Math.floor(f)+1;C<=Math.floor(w);C++){if(C>=c.length){T();return}o.position.copy(c[C]);let U=c[C].clone().sub(c[C-1]);if(o.rotation.y=-Math.atan2(U.z,U.x),c[C].distanceTo(n[d])<.91){if(at(14+d*4),d++,d===n.length){i.advance();return}if(m&&!x){p=n[d-1],f=0,g=!1,h=0,u=8,S(),dt("Docked. Set the next burn.");return}}}f=w}Ot(m?"Dock at each ring. Adjust your next burn before launch.":"Bend your flight through all "+n.length+" rings. Avoid the planets."),i.status(d+" of "+n.length+" gates"),Kt(Math.round(h)+"\xB0    "+u.toFixed(1)+" thrust"),un.textContent=g?"Abort":"Launch"}}function Py(i){let e=6+Math.floor(i.difficulty*.5),t=i.random,{start:n,lanes:s}=Ed(e,t),r=[n],o={};o[n]=-1;for(let u of r)for(let f of s[u]){let d=As(u,f,e);o[d]===void 0&&(o[d]=u,r.push(d))}let a=r.pop(),l=r.filter(u=>u!==n&&s[u].length===1).concat(r.filter(u=>u!==n&&s[u].length>1)),h=[];for(;h.length<2+Math.floor(i.difficulty/3);)h.push(l.splice(Math.floor(t(on(l.length,8))),1)[0]);return{n:e,start:n,lanes:s,seals:h,exit:a,pred:o}}function Ly(i){Mc(i);let{n:e,start:t,lanes:n,seals:s,exit:r}=Py(i),o=t,a=[t],c=[],l=0,h=o,u=D=>ce((D%e-(e-1)/2)*2,.56,(Math.floor(D/e)-(e-1)/2)*2),f=[],d=[],g=[],x=[];n.forEach((D,z)=>{let G=u(z);d.push([G.x,-.48,G.z,1.98,.86,1.98,z%2?3556958:2502729]);let Z=Te(J,new Dt({transparent:!0,opacity:0,depthWrite:!1}),G.x,.16,G.z,1.96,.04,1.96);hu(Z,()=>{v.length||l>0||(v=m(z))});for(let F of[0,1,2,3]){if(D.includes(F)||F===0&&z>=e||F===3&&z%e!==0)continue;let W=G.x+xc[F][0],re=G.z+xc[F][1];f.push([W,.38,re,F%2?.14:2.06,.85,F%2?2.06:.14,8939612]),g.push([W,.83,re,F%2?.06:2,.042,F%2?2:.06,16759157])}}),Ue(J,Ht,f),Ue(J,Ht,d),Ue(J,Ht,g,!1,new Dt);function m(D){let z=new Map([[o,[]]]);for(let[G,Z]of z){if(G===D)return Z;for(let F of n[G]){let W=As(G,F,e);z.has(W)||z.set(W,[...Z,W])}}return[]}function p(D){let z=se();return B(z,Zt,D,0,0,0,.38,1,.38,!0),B(z,be,D,0,.54,0,.24,.24,.24,!0),z}let _=p(16740918);_.position.copy(u(o));let M=st(J,...u(t).toArray(),.67);M.rotation.x=ye/2;let y=Ln(J,...u(r).toArray());y.scale.setScalar(.6);let v=[],S=0,E=0,I=s.map(D=>{let z=st(J,...u(D).toArray(),.69,9299967);return z.rotation.x=ye/2,z}),T=It(Math.min(4,Math.floor((i.difficulty+1)/3)),D=>{let z=se();B(z,be,16724553,0,0,0,.39,.39,.39,!0),st(z,0,0,0,.6,16724553).rotation.x=ye/2;let G=It(e*e,W=>W).filter(W=>W!==t&&W!==r&&!s.includes(W)),Z=G[Math.floor(i.random(G.length))],F=[Z];for(let W=0;W<5;W++){let re=n[Z];Z=As(Z,re[Math.floor(i.random(re.length))],e),F.push(Z)}return{t:z,route:F.concat(F.slice(1,-1).reverse())}});function b(){if(s.indexOf(o)<0||l>0||c.some(z=>z.end===o)){dt("Stop on an empty cyan seal first");return}c.push({end:o,steps:a.slice(),pawn:p(8519679)}),w(),at(22)}function w(){v=[],o=h=t,_.position.copy(u(t)),a=[t],l=S=0}kn("Rewind",b),vt("Return to entrance",w),vt("Undo echo",()=>{c.length&&J.remove(c.pop().pawn),w()});function C(D){l>0||!n[o].includes(D)||(v=[As(o,D,e)])}cs=D=>C(["KeyW","KeyD","KeyS","KeyA"].indexOf(D)),$("#keys").textContent="Click a floor tile to walk    WASD step    Space rewind",vt("Freeze sentries",()=>{T.length&&(i.hint(),T.forEach(D=>D.t.visible=!1),T.length=0,dt("Sentries frozen"))}).hidden=!T.length,Dn=()=>"<p>Send the orange keeper to a cyan ring. Rewind to leave a copy. Once all rings hold echoes, reach the gold exit. Red sentries reset the active walk. You can make short moves to wait for a gap.</p>",Xn=D=>{Sc(e*2.77,1.29),S+=D,!l&&v.length&&(h=o,o=v.shift(),l=.21,a.push(o)),l=Mt(0,l-D),_.position.lerpVectors(u(h),u(o),1-l/.21),c.forEach(G=>{let Z=S/.21,F=on(G.steps.length-1,Math.floor(Z));G.pawn.position.lerpVectors(u(G.steps[F]),u(G.steps[on(F+1,G.steps.length-1)]),Z%1)}),E=0,I.forEach((G,Z)=>{let F=c.some(W=>W.end===s[Z]&&S>=(W.steps.length-1)*.21);F&&E++,G.visible=!F});let z=E===s.length;for(let[G,Z]of T.entries()){let F=S*(1.2+G*.2),W=Math.floor(F)%Z.route.length;Z.t.position.lerpVectors(u(Z.route[W]),u(Z.route[(W+1)%Z.route.length]),F%1),!z&&o!==t&&!s.includes(o)&&_.position.distanceTo(Z.t.position)<.57&&(w(),i.fail(),dt("Caught. Your echoes remain."))}if(y.rotation.y=ht,y.scale.setScalar(z?.88:.39),!l&&o===r&&z){i.advance();return}Ot(z?"Reach the gold exit.":c.length===I.length?"Wait for the echoes to arrive.":"Walk to each cyan seal and rewind."+(T.length?" Dodge red sentries.":"")),i.status(E+" of "+I.length+" seals"),Kt(U())};function U(){return a.length-1+" steps    "+c.length+" echoes"}}function Dy(i){let e=i.random,t=[[0,0],[-500,570],[-615,-610],[-495,154],[624,23],[10,-635],[-20,650],[158,-318],[-652,3],[-655,-316],[632,-595],[647,689]],[n,s]=t[i.region];n+=e(290)-145,s+=e(290)-145;let r=e(sn),o=4+Math.floor(i.difficulty/3),a=It(o,(l,h)=>{r+=e(1.95)-.975;let u=118+e(128);function f(d){return Ze(d)>923?Math.sign(d)*(1846-Ze(d)):d}return n=f(n+O(r)*u),s=f(s+oe(r)*u),[n,s]}),c=1+(i.index+i.region*3+i.leg*5)%11;return{points:a,species:c}}function Uy(i){vd(i)}function Fy(i,e,t,n,s,r){let{points:o,species:a}=Dy(i),c=s(a),l=Lt.camp||0,h=It(3,w=>{let C=mo(a);return J.add(C),C.scale.multiplyScalar(.63+w*.065),C}),u=Ln(J,0,0,0,10747869),f=!1,d=0,g=!1,x=0,m=0,p=It(26,()=>B(J,wt,10485759,0,0,0,.115,.1,.27,!0)),_=st(J,0,0,0,7,9502707);_.rotation.x=ye/2;let M=o[Mt(0,l-1)],y=ce(),v=Sd(i);L.set(M[0],e(...M),M[1]+18);function S(){let w=o[l];y.set(w[0],e(...w),w[1]),n.visible=!0,n.position.copy(y),_.position.copy(y),_.position.y+=.51}S();function E(){let w=f?y:u.position;Ke=Math.atan2(L.x-w.x,L.z-w.z),Ct=f?-.13:gt(Math.atan2(w.y-L.y-5,11),-.8,.5)}function I(){let w=L.x+2,C=L.z-11;t(a,w,C),u.position.set(w,e(w,C)+5,C)}I(),E(),h.forEach((w,C)=>w.position.copy(L).add(ce((C-1)*2,0,4)));let T=vt("Face trail",E);T.dataset&&(T.dataset.key="F");let b=vt("Call herd",()=>{x>0||(d=6,x=11,at(24))});return b.dataset&&(b.dataset.key="C"),Dn=()=>"<p>Storms slow the herd. Whistle when they fall behind, then let your call recharge. In bird form, descend before using your ability. Inhabit the animal beneath the blue light. Cross the valley with all three young animals. Lost animals follow your whistle. Use your ability at each spring when all three have caught up. Shift sprints. F faces the spring.</p>",{face:E,species:a,call:()=>b.onclick(),tick(w,C,U,D,z,G){if(g)return;T.hidden=!1,b.hidden=!f,G.hidden=!C,!U&&C===a&&!f&&(f=!0,u.visible=!1,dt("Three young follow your footsteps")),f&&C!==a&&(f=!1,I(),u.visible=!0,E());let Z=i.difficulty>=2&&O(At*.16+i.leg)>.22;v(At,Z),x=Mt(0,x-w),b.textContent=x>0?"Call in "+Math.ceil(x)+"s":"Call herd",J.fog.density=mn(J.fog.density,Z?.012:.0036,w);let F=0,W=0;d=Mt(0,d-w);for(let[Ie,Re]of h.entries()){let ie=L.clone().add(ce((Ie-1)*2.45,0,3+Ie*.77).applyAxisAngle(ce(0,1,0),Ke)).sub(Re.position);ie.y=0;let we=ie.length();if(f&&we>.45){let We=(c?35:17)*(d>0?2.6:Z?.54:.9);Re.position.addScaledVector(ie,on(1,We*w/we)),Re.rotation.y=Math.atan2(-ie.x,-ie.z)}Re.position.y=e(Re.position.x,Re.position.z)+(c?2+Ie+O(ht*3+Ie)*.45:0),Re.tick(ht+Ie,f&&we>.45),Math.hypot(Re.position.x-y.x,Re.position.z-y.z)<18&&W++,F=Mt(we,F)}let re=Math.hypot(y.x-L.x,y.z-L.z);u.rotation.y=ht,p.forEach((Ie,Re)=>{Ie.visible=f,f&&(Ie.position.lerpVectors(L,y,on(1,(Re+1)*2.6/Mt(re,1))),Ie.position.y=e(Ie.position.x,Ie.position.z)+.83+O(ht*3+Re*.6)*.27,Ie.rotation.y=Math.atan2(y.x-L.x,y.z-L.z))});let Q=f&&re<11&&W===3,pe=c&&z>15,de=[2,9].includes(C);if(Q&&pe&&Ot("Descend below 15 m to meet the herd."),Ot(f?F>32?"Slow down and call the young back to you.":Q?pe?"Descend below 15 m to meet the herd.":"Use "+r[C]+" to awaken the spring.":re<11?"Wait for the entire herd.":"Guide all three young to the golden spring.":"Find the "+as[a].toLowerCase()+" near the blue light. Click to inhabit it."),i.status("Spring "+(l+1)+" of "+o.length+"    "+Pi(f?y:u.position)),Kt(as[C]+"    "+(f?(Z?"Storm    ":"")+"Herd distance "+Math.ceil(F)+" m"+(c?"    Height "+Math.ceil(z)+" m":""):"Seeking "+as[a])),Q&&!pe&&(!de||z>1.1)&&D>.51&&!U){if(l++,Lt.camp=l%o.length,Gi(),l===o.length){g=!0,i.advance();return}S(),E(),dt("The spring runs clear")}}}}var oi=!1,ha=0,ua=0,Di=0,Ui=0,dr=1,yc=1,ro=100,gi=!1,Ls=!1,Ii=null,ls=null;function _o(){return!!mt&&Je!==2}function Fi(){oi=!1,ha=ua=0,Di=Ui=0,Sn=null,document.pointerLockElement===qn&&document.exitPointerLock()}function Rs(i){$("#options").hidden=!i,$("#menu").setAttribute?.("aria-expanded",String(i)),i&&Fi()}function Kh(){et||!$("#book").hidden||_o()||(oi=!0,ls=null,ha=ua=0,dt("Move the pointer from center to turn. Esc releases it."))}function Ny(){if(!(_o()||et||!$("#book").hidden||Ls)){if(gi||oi)return Fi();if(!qn.requestPointerLock)return Kh();try{qn.requestPointerLock()?.catch(Kh)}catch{Kh()}}}function Qh(i){Ls=i,document.body.classList.toggle("shifting",i),Di=Ui=0,Ii=null}if(typeof window<"u"){try{ro=gt(Number(localStorage.getItem("elsewhere.look"))||100,25,200)}catch{}let i=$("#sensitivity");i.value=ro,i.oninput=()=>{ro=+i.value;try{localStorage.setItem("elsewhere.look",ro)}catch{}},$("#menu").onclick=()=>Rs($("#options").hidden),$("#guide").onclick=()=>{fo(),au("input")},document.addEventListener("pointerlockchange",()=>{oi=!1,gi=document.pointerLockElement===qn,ls=Sn=null,Di=Ui=0,gi&&dt("Press Esc to release the mouse")}),document.addEventListener("pointerdown",e=>{e.target.closest("aside")||Rs(!1)})}function eu(i,e){Ls||et||document.body.classList.contains("listening")||_o()||(Di-=i*ro*36e-6,Ui-=e*ro*32e-6)}function Oy(i){if(oi){let t=n=>Math.sign(n)*Math.pow(Mt(0,Ze(n)-.1),1.5);eu(t(ha)*820*i,t(ua)*510*i)}let e=1-hn(-32*i);Ke+=Di*e,Ct=gt(Ct+Ui*e,Je===2?-1.12:-1.42,Je===2?1.1:1.42),Di*=1-e,Ui*=1-e,dr=mn(dr,yc,1-hn(-12*i))}function uu(){let i=Je===2&&!cn,e=innerWidth/2,t=innerHeight/2,n=$("#sight");n.hidden=_o()||!i&&!gi&&!oi;let s=1/0,r=null,o=1/0;Ii=null;let a=Ee.getWorldDirection(ce());for(let c of co){if(!c.enabled||!c.obj.visible){c.el.hidden||(c.el.hidden=!0);continue}if(document.body.classList.contains("listening")&&!c.el.classList.contains("bell")){c.el.hidden=!0;continue}let l=c.obj.getWorldPosition(ce()),h=l.clone().sub(Ee.position);if(h.dot(a)<=0||h.length()>=c.range){c.el.hidden=!0;continue}let u=l.clone();if(u.y+=i&&!c.el.classList.contains("bell")?c.dy*.32:c.el.classList.contains("bell")?2:0,u.project(Ee),l.y+=c.dy,l.project(Ee),Ze(l.x)>.99||Ze(u.y)>.98){c.el.hidden=!0;continue}let f=e*(1+u.x),d=t*(1-u.y),g=Math.hypot(f-e,d-t),x=i?gt(1.75*t/h.length(),44,92):36;if(g<x&&g<s&&(Ii=c,s=g),ls&&!gi&&!oi&&!Sn){let p=Math.hypot(ls.x-f,ls.y-d);p<x&&p<o&&(r=c,o=p)}c.el.hidden&&(c.el.hidden=!1);let m=Math.min(e,Math.max(48,12+c.el.textContent.length*3.8));c.el.style.left=gt(e*(1+l.x),m,innerWidth-m)+"px",c.el.style.top=gt(c.el.classList.contains("bell")?t*(1-l.y):Math.min(t*(1-l.y),d-(i?32:0)),18,innerHeight-28)+"px"}if(n.classList.toggle("ready",!!Ii),i){for(let l of co){if(l.el.hidden)continue;let h=l===(r||Ii)||l.priority||l.el.classList.contains("bell");l.el.classList.toggle("point",!h),l.el.classList.toggle("focused",h)}qn.style.cursor=Sn?"grabbing":r?"pointer":"grab";let c=matchMedia("(pointer:coarse)").matches?"Drag to look. Tap an animal to switch.":r||Ii?"E   "+((r||Ii).el.classList.contains("bell")?"":"Inhabit ")+(r||Ii).el.textContent:oi?"Move from center to turn. Esc to exit":gi?"Aim at wildlife to switch":"Drag to look. Press L for free look.";$("#hint").textContent!==c&&($("#hint").textContent=c)}return r}function Ad(i){if(Ls||et||!$("#book").hidden)return;!gi&&!oi&&(ls={x:i.clientX,y:i.clientY});let e=uu();if((gi||oi)&&Ii)return Ii.fn();if(Je===2&&e)return e.fn();Vx(gi||oi?{clientX:innerWidth/2,clientY:innerHeight/2}:i)}function By(i){let e=se();e.visible=!1;let t=It(4,u=>{let f=new ii(1,1,1,60),d=new Dt({color:[8190719,16767849,16775392,8781774][u],transparent:!0,depthWrite:!1,side:Pn,blending:Ss}),g=new In(f,d);return g.frustumCulled=!1,e.add(g),g}),n=It(3,u=>st(e,0,0,0,1,new Dt({color:u===1?6291445:16769441,transparent:!0,depthWrite:!1,blending:Ss}))),s=380,r=new yn,o=new Nn(new Float32Array(s*3),3);r.setAttribute("position",o);let a=new qs(r,iu(new vs({color:16770729,size:.093,transparent:!0,depthWrite:!1,blending:Ss})));a.frustumCulled=!1,e.add(a);let c=ce(),l=ce(),h=ce(0,1,0);return function(u,f,d,g,x){e.visible=u.u<1;let m=u.u,p=Et(.05,.93,m),_=O(p*ye),M=u.from.distanceTo(u.to);l.set(oe(u.dir),0,-O(u.dir));let y=gt(M*.17,2.3,7);function v(b){return c.lerpVectors(u.from,u.to,b).addScaledVector(l,O(b*ye)*on(3,M*.24)*oe(b*ye)),c.y=Mt(c.y,i(c.x,c.z))+mn(1.25,.74,b)+y*O(b*ye),c}let S=v(p).clone();d.position.copy(S),g.position.copy(S),g.intensity=35+_*82,d.scale.setScalar(.16+.23*_),t.forEach((b,w)=>{let C=b.geometry.attributes.position;for(let U=0;U<=60;U++){let D=U/60,z=gt(p-D*.65*(1-Et(.71,1,m))),G=12*z+m*5+w*ye*.5,Z=(.1+.52*O(ye*z))*(1-D),F=(w===0?.13:.076)*(1-D)*(.45+_),W=v(z).addScaledVector(l,oe(G)*Z).addScaledVector(h,O(G)*Z);for(let re=0;re<2;re++){let Q=(re?1:-1)*F;C.setXYZ(U*2+re,W.x+l.x*Q,W.y+Q*O(G+1),W.z+l.z*Q)}}C.needsUpdate=!0,b.material.opacity=.87*(1-Et(.85,1,m))});for(let b=0;b<s;b++){let w=(b*.61803+m*.9)%1,C=gt(p-w*.46),U=b*2.39996+5*m,D=w*(.33+2*_+Et(.68,.96,m)*3),z=v(C).addScaledVector(l,D*oe(U));o.setXYZ(b,z.x+.55*D*O(b*37),z.y+D*O(U),z.z+.55*D*oe(b*34))}o.needsUpdate=!0,a.material.opacity=1-Et(.84,1,m),n.forEach((b,w)=>{let C=gt((m-.56-w*.056)*3.25);b.position.copy(u.to),b.position.y+=.7+C*(w===1?1:.24),b.scale.setScalar(.01+5*(1-(1-C)**2)),b.rotation.x=ye/2+(w-1)*.26,b.rotation.y=.24*O(w+m*3),b.material.opacity=O(C*ye)});let E=u.to.clone().addScaledVector(h,x?.5:1.46),I=Ee.position.clone().lerp(E.clone().addScaledVector(f,-(x?8:5.8)*dr).addScaledVector(h,.65).addScaledVector(l,.98),p);I.addScaledVector(l,_*on(4,1.4+M*.13)).addScaledVector(h,_*(y+.7)),I.y=Mt(I.y,i(I.x,I.z)+1.1);let T=u.from.clone().addScaledVector(h,1.46).lerp(E,p).addScaledVector(f,6).lerp(S,_*.94);Ee.position.copy(I),Ee.lookAt(T),Ee.rotateZ(.065*O(sn*p)*_),Ee.fov=sa()+_*14,Ee.updateProjectionMatrix(),!u.chime&&m>.67&&(u.chime=!0,at(38,1.3))}}var oo=[["The ferryman","The last boat left in fog. Ring the bells from the far shore back to the pier.","A ferry knocks against the jetty. Its passenger is a fox with a ribbon in its teeth.","31221","reverse"],["Copper leaves","Each autumn the trees keep one note for themselves. Play the missing beat where the light fades.","A hundred copper leaves turn over. Each one bears a name.","121323","silent"],["The snow line","The mountain answers each low note with a high one. The middle note stays the same.","Snow slips off the roofs. Someone left two pairs of boots beside the door.","1332123","mirror"],["Water glass","The rushes lean with the wind. Answer the bells in reverse order.","A woman stands in the reeds. She holds a paper boat your sister made.","32312","reverse"],["The empty chair","A child has been tapping the same three notes on the kitchen table. Answer her.","The shutters fly open. A small voice asks if you will stay for supper.","132","echo"],["The beekeeper","The hive hums in two voices. Swap the low and high notes.","The beekeeper puts a jar on the sill. A single bee circles the sun.","21233","mirror"],["The falling star","Read the lanterns even when their sound falls away.","A falling star stops above the town. For the first time in years, it casts a shadow.","3112321","silent"],["The night garden","Repeat the gardener\u2019s tune. Watch for the double note.","The gate swings inward. Nine rows of lavender bend toward the mountain.","221312","echo"],["The last loom","Unpick the weaver\u2019s song. Start at the last note and work back to the first.","A strip of red cloth runs through every window. The loose end is tied around your wrist.","13231221","reverse"]];function pd([,,,i,e]){return e==="reverse"?[...i].reverse().join(""):e==="mirror"?[...i].map(t=>4-Number(t)).join(""):i}function ky(i,e,t,n,s){let r=[12,16,19],o=[7207166,16764004,16748736],a=se(),c=se(a);a.visible=!1;let l=It(3,w=>{let C=se(c,(w-1)*3,0,0);B(C,Be,4405322,0,1,0,.23,4,.23),B(C,Zt,4016212,0,3.7,0,1.34,1.1,1.34);for(let G of[.75,3.2])B(C,Be,11893561,0,G,0,1,.15,1);let U=B(C,be,o[w],0,2,0,.65,1.04,.65,!0),D=st(C,0,2,0,1.2,o[w]),z=vn(C,["Z    Low","X    Middle","C    High"][w],()=>I(w),-.5,55);return z.el.className="tag bell",z.enabled=!1,{g:C,core:U,rim:D,label:z}}),h=null,u=null,f=0,d=-1,g="",x=-1,m=0,p=0,_=vt("Listen",v);_.hidden=!0,_.dataset&&(_.dataset.key="Q");let M=vt("Repeat tune",y);M.hidden=!0,M.dataset&&(M.dataset.key="Space");function y(){f=-.65,d=-1,g="",x=-1,p++}function v(){if(h){S();return}if(!u||Ls||et)return;Fi(),h=u;let w=h.stone.position;a.position.set(w.x,w.y-7,w.z),a.visible=!0,h.stone.visible=!1,l.forEach(C=>C.label.enabled=!0),document.body.classList.add("listening"),_.className=M.className="song",_.textContent="Leave",M.hidden=!1,p=0,y()}function S(){l.forEach(w=>w.label.enabled=!1),a.visible=!1,h=null,M.hidden=!0,_.textContent="Listen",document.body.classList.remove("listening")}function E(w,C=!0){x=w,m=.52,C&&at(r[w],1.5)}function I(w){if(!h||et||f<oo[h.id][3].length*.79)return;let C=oo[h.id],U=pd(C);if(U[g.length]!==String(w+1)){at(3),dt("Listen again"),y();return}if(E(w),g+=String(w+1),g===U){let D=h.id;e.add(D),le.routes=[...e],Bt(),h.windows.visible=!0,S(),_.hidden=!0,u=null,s(),Jt(t[D],C[2]+(e.size===9?" The valley remembers every name.":""),a.position.clone(),6,13)}}function T(){u=null;for(let w of i){if(w.windows.visible=e.has(w.id),w.stone.visible=!w.windows.visible&&h!==w,!w.stone.visible)continue;w.stone.rotation.y=At*.6;let C=w.stone.position;Math.hypot(L.x-C.x,L.z-C.z)<16&&Ze(L.y-C.y)<22&&(u=w)}_.hidden=!u&&!h}function b(w){let[C,U,,D,z]=oo[h.id];f+=w,m-=w;let G=Math.floor(f/.79),Z=G<D.length;G!==d&&Z&&G>=0&&(d=G,E(+D[G]-1,z!=="silent"||G%2===0)),l.forEach(({core:W,g:re,rim:Q},pe)=>{let de=pe===x?gt(m*2):0;W.scale.setScalar(.43+.62*de),W.scale.y*=1.5,re.position.y=.13*O(ht*1.5+pe)+de*.4,Q.scale.setScalar(1+.6*de),Q.rotation.y=.26*O(ht+pe)}),Ee.position.copy(a.position).add(ce(0,4.3,10.5)),Ee.lookAt(a.position.clone().add(ce(0,1.9,0))),$("#chapter").textContent=t[h.id],$("h1").textContent=C,Ot(U),rn(Z?"Listen and watch":"Play your answer");let F=p>=3?pd(oo[h.id]):"";Kt([...D].map((W,re)=>re<g.length?"\u25C6":F?"ZXC"[+F[re]-1]:"\u25C7").join("    "))}return{check:T,tick:b,play:I,get active(){return!!h},get nearby(){return u},toggle:v,listen:y}}var ar=[[0,22,21,"Bury the pear seeds","The children packed their last lunch in this tin. A note inside asks for shade."],[2,22,21,"Graft a branch","A bee lands on your thumb. Its wings are dusted with blue pollen."],[1,-23,23,"Give pollen to the mason","She presses the pollen into wet clay. The bricks will bloom underwater."],[3,-23,23,"Dive for the clay hive","The bees have learned to breathe in silver bubbles."],[0,-25,-19,"Hide the hive in the cliff","The cliff starts to hum. Even the keeper can hear it."],[2,-25,-19,"Release the river bees","The first white flower opens on the roof of the archive."]];function zy(i,e,t){let n=!1,s=le.orchard||0,r=Ln(J,0,0,0,8519665),o=se(),a=It(3,d=>{let[,g,x]=ar[d*2],m=se(o,g,i(g,x),x);return qi(m,[[0,0,0,1.32],[4,0,3,.86],[-5,0,-3,1.04]],[16759981,16768966,16159657]),m}),c=It(32,()=>B(o,wt,16767561,0,0,0,.066,.058,.11,!0)),l=vt("River bees",()=>{n=!n,l.textContent=n?"Main story":"River bees",h()});function h(){if(!n)return;let[,d,g]=ar[s];Ke=Math.atan2(L.x-d,L.z-g),Ct=-.1}function u(d){if(!n)return!1;let[g,x,m,p,_]=ar[s];return d!==g?(dt("Set time to "+t[g]),!0):Math.hypot(L.x-x,L.z-m)>5?(h(),!0):(le.orchard=++s,Bt(),Jt(p,_,r.position.clone(),4,4),s===ar.length?(n=!1,l.hidden=!0):h(),!0)}function f(d){if(l.hidden=s===ar.length||!!le.ending,a.forEach((_,M)=>{_.visible=s>=M*2+1,_.scale.y=.24+d*.43,_.position.y=Mt(i(_.position.x,_.position.z),e.position.y-.5)}),c.forEach((_,M)=>{_.visible=s>=2;let y=a[M%Math.floor(Mt(s,2)/2)].position;_.position.set(y.x+O(ht+M*7)*4,y.y+2+O(ht*3+M),y.z+oe(ht*.73+M)*3)}),r.visible=n,!n)return!1;let[g,x,m,p]=ar[s];return r.position.set(x,Mt(i(x,m),e.position.y)+1.8,m),r.rotation.y=At,Ot(p+" in "+t[g]+"."),rn("River bees    "+(s+1)+" of 6    "+Pi(r.position)),Kt(t[d]),un.hidden=!1,un.textContent=d!==g?"Find "+t[g]:Math.hypot(L.x-x,L.z-m)>5?"Face the grove":p,!0}return{use:u,tick:f}}var Cd=["A gardener whistles the tune he taught his daughter before launch.","An engineer taps the hull. Three knocks mean the air still holds.","A nursery sends the sound of rain to children born in orbit.","The pilot asks you to leave one light burning on the landing strip.","A small voice answers the gardener. She knows the second verse."];function Vy(i,e){let t=!1,n=0,s=0,r=-1,o=new Set(le.signals||[]),a=vt("Search radio",()=>{t=!t,s=n=0}),c=i.map((l,h)=>{let u=se(l);for(let f=0;f<4;f++){let d=se(u);d.rotation.y=f*ye/2;let g=se(d,e[h][3]+5,0,0);B(g,be,16772039,0,0,0,.36,.44,1),Te(g,9895935,0,0,0,1.78,.075,.42,!0)}return u});return function(l,h,u){if(c.forEach((x,m)=>{x.visible=o.has(m),x.rotation.set(m*.53,At*.23,m*1.13)}),(r!==h||u)&&(t=!1,s=n=0,r=h),a.hidden=u||o.has(h),a.textContent=t?"Cancel search":"Search radio",!t)return!1;let f=O(n*1.27+h)*.76;n+=l*(.65+.08*h);let g=Ze(O(n*2.3)-f)<.29;return Ot("Hold Space or press the dial while the needle is inside the band. Release outside it."),Kt("Reception    "+Math.floor(s*100)+"%"),rn(e[h][5]+"    "+o.size+" of 5 recordings"),Rd(O(n*2.3),f,.29),un.hidden=!0,(nn.Space||fa)&&(s=gt(s+l*(g?.46:-.32))),s>=1&&(o.add(h),le.signals=[...o],Bt(),t=!1,Jt("A voice from "+e[h][5],Cd[h],null,5)),!0}}var fa=!1;function Rd(i,e=0,t=.43){let n=$("#tuner");n.hidden=!1,n.style.left="50%",$("#band").style.width=t*100+"%",$("#band").style.left=50*(1+e-t)+"%",$("#needle").style.left=50*(i+1)+"%",$("#needle").style.background=Ze(i-e)<t?"#8dffcf":"white"}$("#tuner").onpointerdown=i=>{i.currentTarget.setPointerCapture(i.pointerId),fa=!0};$("#tuner").onpointerup=$("#tuner").onpointercancel=()=>fa=!1;var dc=[["Rain fern",[1,2,3],"Cold dew wakes the fern. It feeds on cinders."],["Glass orchid",[2,1,3,1],"A flower grows a second window. You can see your grandfather waving."],["Cinder vine",[1,3,1,2,3],"A vine stitches the crack in the ceiling. Warm rain falls on the desk."],["Night fruit",[2,3,1,2,3,4],"A tiny moon ripens in your hand. It will keep the sun company."]];function Hy(i,e){let t=le.garden||0,n=!1,s=0,r=dc.map((a,c)=>{let l=se(i,(c-1.5)*2,0,-.3);for(let h=0;h<12;h++){let u=se(l,0,.13*h,0);u.rotation.y=h*2.4,B(u,Be,5535320,0,0,0,.035,.19,.035),B(u,be,h<6?6008697:[6422514,16751317,16760440,14071295][c],.24,0,0,.29,.056,.1,h>=6).rotation.z=.38}return l}),o=vt("Winter garden",()=>{n=!n,s=0});return{enter(a){if(!n)return;let c=dc[t][1];if(!(s>=c.length)){if(c[s]!==a){s=0,dt("The seed cooled. Return to the observatory.");return}s++,at(18+s*2)}},tick(a,c,l,h){if(r.forEach((g,x)=>{g.visible=x<t,g.rotation.y=O(ht+x)*.34}),o.hidden=t===4||!!l||!n&&(a!==0||t===3&&h<4),o.textContent=n?"Put seed away":"Winter garden",!n)return!1;let[u,f,d]=dc[t];return!l&&a===0&&s===f.length?(le.garden=++t,Bt(),n=!1,Jt(u,d,r[t-1].position.clone(),5,3),!1):(!a&&s>0&&s<f.length&&!l&&(s=0),Ot(s===f.length?"Bring the seed back to the observatory.":s===0&&a!==0?"Return home to collect a new seed.":"Carry the seed through these worlds in order."),rn(s===f.length?"Return home":f.slice(s).map(g=>e[g]).join(" then ")),Kt(u+"    "+s+" of "+f.length),!0)},get active(){return n}}}function Gy(i,e){let t=new Set(le.rescued||[]),n=!1,s=0,r=vt("Rescue a spirit",()=>{n=!n,s=0}),o=It(3,a=>{let c=[-8,7,-5][a]*(i%2?-1:1),l=[10,6,-3][a],h=Ln(J,c,1.52,l,16746448),u=vn(h,"Follow",()=>e(ce(c,0,l)),1.1);return{a:h,label:u}});return{reset(){s=0},tick(a,c){r.hidden=c||!a||t.has(i),r.hidden&&(n=!1),r.textContent=n?"Leave the spirit":"Rescue a spirit",o.forEach(({a:l,label:h},u)=>{l.visible=h.enabled=n&&s===u,l.rotation.y=ht,l.visible&&Math.hypot(l.position.x-L.x,l.position.z-L.z)<1.8&&(l.visible=h.enabled=!1,s++,at(17+u*5))}),n&&(s===3?(t.add(i),le.rescued=[...t],Bt(),dt("A spirit follows you through the gate"),n=!1):(Ot("Catch all three pink lights before the bell rings."),rn("Spirit "+(i+1)+"    "+(s+1)+" of 3    "+Pi(o[s].a.position))))}}}var fu=(()=>{let i=["Story","Sky story","Expeditions"],e=0,t="",n=-1/0;function s(h,u){return"elsewhere.active.1."+h+"."+u}function r(h){try{return Mt(0,Number(localStorage.getItem(h))||0)}catch{return 0}}function o(){if(e&&t){try{localStorage.setItem(t,String(r(t)+e))}catch{}e=0}}function a(h,u,f){let d=h-n;n=h;let g=s(Je,cn?1:mt?2:0);if(t!==g){o(),t=g;return}!f||!u||d<=0||d>.75||(e+=d,e>=10&&o())}typeof window<"u"&&(window.addEventListener("pagehide",o),window.addEventListener("blur",o));function c(){o();let h=i.map((d,g)=>r(s(Je,g))),u=h.reduce((d,g)=>d+g,0),f=d=>d>=3600?Math.floor(d/3600)+" h "+Math.floor(d%3600/60)+" min":d>=60?Math.floor(d/60)+" min":Math.floor(d)+" s";return"<h3>Active play on this device</h3><p>"+f(u)+" in "+l()+"</p>"+i.map((d,g)=>"<div>"+d+"    "+f(h[g])+"</div>").join("")+"<p>Estimates include retries. The timer stops in menus, during films and after 15 seconds without input. Only this browser stores the times.</p>"}function l(){return $("h1").textContent}return{frame:a,flush:o,report:c}})(),cn=!1,du=null,tu=null,xo=[{name:"The drowned meridian",start:"At noon the sea climbed the clock tower. My mother is still up there, winding it by hand.",colors:[6834529,16757868,1332326,16102499,9060661],night:.14,stops:[["The brass quay",0,14,-36,"The tide runs backwards when I touch the hour hand."],["The dry cistern",-74,8,-69,"Below the water, a second town still waits for sunrise."],["The sundial",59,43,-91,"Mother has two keys. One opens the locks. The other stops time."]],choice:["Open the locks","Stop the clock"],fork:[["The spillway",92,10,28,"The lower town empties into a river. Someone rings a school bell."],["The frozen wave",-94,56,33,"Every drop hangs in the air. Mother walks across the water."]],end:["The minute hand",0,65,-118],ends:["Across the new river, two towns build a bridge from the old clock hands.","Mother puts the spring in my palm. Tomorrow, she says, we can take our time."]},{name:"The long return",start:"Four people left the orbital nursery. The launch manifest has five names. Find the missing pressure suit.",colors:[1643341,7423844,2103372,8711679,13323554],night:1,stops:[["Service dock",0,21,-41,"Oxygen is still flowing into the fifth suit."],["Relay seven",83,48,-24,"A tiny voice counts the stars. Someone is hiding in the service pod."],["Cold storage",-43,14,-94,"The child will come out if we promise to take the greenhouse too."]],choice:["Tow the greenhouse","Carry the seeds"],fork:[["The freight arm",89,60,53,"The greenhouse is heavy. Our engines are running hot."],["The seed vault",-89,10,31,"She makes me count all forty envelopes before we leave."]],end:["Docking cradle",0,77,-115],ends:["The first thing the rescue crew sees is a lemon tree drifting through the airlock.","We plant the first seed in a boot. She writes her name on the side."]},{name:"The wind nursery",start:"My sister taught me the call of the sailback. Tonight a calf answers from the other side of the storm.",colors:[2384267,16763025,1267556,8781789,15690054],night:.18,stops:[["Reed island",0,17,-34,"A strip of red cloth hangs from a fin. My sister found this calf before I did."],["The kelp forest",-73,8,-49,"It can hear me, but it is afraid to cross the open water."],["Cloud shelf",68,49,-83,"Two calls answer. Its mother is high above us. The rest of the pod has gone south."]],choice:["Follow its mother","Lead the pod back"],fork:[["The nesting cliff",-86,67,-91,"Its mother circles once and lowers a wing."],["Shelter bay",81,11,55,"One by one the missing sailbacks rise from the mist."]],end:["The crown",0,70,-122],ends:["The calf falls asleep against her wing. For a moment I feel my sister\u2019s hand in mine.","The whole pod takes up our call. Nine towns hear the tune before morning."]},{name:"The glass ocean",start:"A hairline crack runs across Grandfather\u2019s last globe. Inside it, the people have started to see our sky.",colors:[2500955,16625083,5780597,16762608,7366616],night:.68,stops:[["The prism",0,18,-38,"The first shard holds a street. Every door has my number."],["The rose window",74,37,-65,"A girl in the glass copies every move I make except one. She waves."],["The blue kiln",-64,13,-70,"She asks me to leave a way out. The glassmaker taught me never to leave a seam."]],choice:["Cut a doorway","Make a window"],fork:[["The thin place",-94,47,50,"There is a warm breeze on both sides of the glass."],["The lens",84,22,36,"She draws a map in the condensation. A second sun shines through."]],end:["The inner sky",0,56,-118],ends:["In the morning two sets of footprints cross the glassmaker\u2019s desk.","Every night she lights a lamp. Every night I light one too."]},{name:"The last crossing",start:"The ferryman counted six souls on the pier. A seventh shadow keeps pace with my boat.",colors:[530493,9397647,1517376,9694463,5069191],night:.96,stops:[["The jetty",0,10,-32,"A bell rings where the boat was a moment ago."],["The drowned choir",-76,20,-65,"The shadow follows my old footsteps. It knows my brother\u2019s name."],["Vigil tower",67,39,-78,"I remember now. The seventh shadow is the part of me that stayed with him."]],choice:["Invite it aboard","Give it the boat"],fork:[["The quiet bend",78,9,40,"It sits beside me. For once the oars dip together."],["The far shore",-84,29,42,"It sails away alone. I find I can walk on the river."]],end:["The seventh bell",0,59,-109],ends:["The ferryman counts again. Six souls. My shadow is finally under my feet.","Long after I have gone home, a lamp moves on the river. Someone else is getting a ride."]}];function pc(i,e,t=!1){let n=(l,h,u)=>Math.atan((.028*O(h-l*.27)-l*.00756*oe(h-l*.27)-u*.054)/.24),s=se(i),r=[],o=[],a=e[4],c=e[3];B(s,be,a,0,0,.15,.85,.44,1.82),B(s,be,16772557,0,-.18,-.16,.8,.29,1.54);for(let l of[-1,1]){B(s,be,1318968,.61*l,.07,-.83,.19,.14,.25),B(s,be,c,.735*l,.1,-.95,.085,.075,.106,!0);let h=new ii(1,1,32,12),u=h.attributes.position,f=h.attributes.uv,d=[];for(let x=0;x<u.count;x++){let m=f.getX(x),p=f.getY(x),_=ri(a).lerp(ri(c),Et(.52,.96,m)*.84);(p<.12||p>.94||Ze(m-.7)<.03)&&(_=ri(16770732)),d.push(..._.toArray())}h.setAttribute("color",new qt(d,3));let g=B(s,h,new $n({vertexColors:!0,side:Pn,roughness:.56,metalness:.2}));g.frustumCulled=!1,r.push({side:l,shape:h,pos:u,uv:f})}for(let l=0;l<19;l++){let h=.25*(1-l/22);o.push(B(s,be,l%5===0?c:a,0,0,1+l*.24,h,h,.24,l%5===0))}if(!t){let l=Bn();s.add(l),l.scale.setScalar(.48),l.position.set(0,.28,0),l.tick(0,!1),s.rider=l}return s.flap=(l,h,u)=>{let f=l*2.7;for(let{side:d,shape:g,pos:x,uv:m}of r){for(let p=0;p<x.count;p++){let _=m.getX(p),M=m.getY(p),y=O(f-_*2.5+M*.65);x.setXYZ(p,d*(.28+_*4.5),_*(.28+y*(h?1.45:.73)+u*d*.42)+O(M*ye)*.23,(M-.5)*(3.1*(1-_**1.32)+.06)+_*_*1.65-.2)}x.needsUpdate=!0,g.computeVertexNormals()}o.forEach((d,g)=>{d.position.x=g*.028*O(f-g*.27)-u*g*.054,d.position.y=g*.022*oe(f*.7-g*.22),d.rotation.y=n(g,f,u)}),s.rider&&(s.rider.tick(l,!1),s.rider.rotation.x=-.29+(h?-.2:0),s.rider.rotation.z=u*.28)},s}function Wy(i,e){let t=[7354181,3418963,3425875,7423856,2570062][i],n=[],s=[],r=[],o=[],a=se(J,0,0,-161),c=[];function l(u,f,d,g,x=0){let m=st(u,0,d,0,f,g);return m.rotation.x=x,m}for(let u=0;u<65;u++){let f=u*2.4,d=O(f)*fe(185,279),g=oe(f)*fe(183,252),x=fe(18,102);g<0&&Ze(d)<90||s.push([d,0,g,fe(14,37),x,32,t,0,f,.12*oe(f)])}if(i===0){for(let d=-3;d<=3;d++){let g=d*21,x=82-Ze(d)*11;Te(a,t,g,x/2,0,16,x,15),B(a,Zt,3438963,g,x+9,0,11,23,11);for(let m=0;m<x-4;m+=8)Te(a,e[3],g,m,0,17,.51,16,!0)}let u=se(a,0,74,13);for(let d=0;d<12;d++)Te(u,16773056,23*O(d*ye/6),23*oe(d*ye/6),0,1,4,1,!0).rotation.z=-d*ye/6;l(u,26,0,e[3]),l(u,22,0,e[3]);let f=se(u);Te(f,e[3],0,10,1,1,21,1,!0),c.push(d=>f.rotation.z=-d*.36)}else if(i===1){let u=se(a,0,108,-57);vc(u,68,14111284);for(let d=0;d<8;d++)l(u,85+d*2.1,0,d%3===0?e[3]:12083550,1.25).rotation.z=.4;u.rotation.z=.4;let f=se(a,0,57,0);l(f,46,0,e[3]);for(let d=0;d<8;d++){let g=se(f);g.rotation.z=d*ye/4,Te(g,t,0,24,0,2,45,3),Te(g,16767661,0,46,0,18,7,6),Te(g,e[3],0,46,3.1,15,1,1,!0)}c.push(d=>f.rotation.z=d*.085)}else if(i===2){for(let u of[-1,1]){let f=se(a,u*35,0,0);for(let d=0;d<10;d++){let g=-u*32*(d/10)**3;B(f,wt,6633520,g,10*d+2,0,16-d*.65,18,16-d*.55);for(let x=0;x<4;x++){let m=x*1.57+d*.8;d>=6&&r.push([u*35+g+oe(m)*19,10*d+3,-161+O(m)*19,3.8])}}}for(let u=0;u<15;u++){let f=fe(24,72),d=fe(-62,62),g=se(a,d,102,fe(-14,14));B(g,Be,3230038,0,-f/2,0,.18,f,.18),B(g,be,e[3],0,-f,0,.86,1.9,.86,!0),c.push(x=>g.rotation.z=.05*O(x+u))}}else if(i===3){for(let u=0;u<5;u++){let f=se(a,0,52,0);f.rotation.z=u*.66,l(f,35+u*6,0,u%2?16747137:e[3]);for(let d=0;d<8;d++)B(f,new Js(1),e[4],(35+u*6)*oe(d*.7854),(35+u*6)*O(d*.7854),0,3,6,3);c.push(d=>f.rotation.y=.94*O(d*.26+u))}B(a,be,16773044,0,52,0,20,20,20,!0)}else{for(let f=-4;f<=4;f++){let d=100-Ze(f)*13;Te(a,t,f*18,d*.5,0,9,d,10),B(a,Zt,4007766,f*18,d+14,0,9,32,9);for(let g=0;g<3;g++)Te(a,e[3],f*18+g*2-2,d-17,5.1,.38,25,1,!0)}let u=se(a,0,65,23);B(u,new vi(7,15,24,32),12086837,0,-8,0),l(u,15,-20,16759910,ye/2),B(u,be,e[3],0,-24,0,4,4,4,!0),c.push(f=>u.rotation.z=O(f)*.31)}for(let u=0;u<70;u++){let f=u*2.3999,d=fe(42,173),g=O(f)*d,x=oe(f)*d,m=fe(1,10);Ze(g)<14||x<-135||(s.push([g,-.7,x,8,m,8,t,0,f,0]),i===2||i===0?r.push([g,m-.9,x,fe(.7,1.7)]):n.push([g,m+2,x,2,fe(6,19),2,t,0,f,.1]))}for(let u=0;u<200;u++){let f=fe(-128,128),d=fe(-128,120),g=fe(1,5);o.push([f,g,d,.13,.52,.13,e[3]])}r.length&&qi(J,r,i===2?[13785142,16758844,15426348]:[2388325,3446657,7648877]),n.length&&Ue(J,Ht,n),Ue(J,wt,s);let h=Ue(J,be,o,!1,new Dt);return u=>{for(let f of c)f(u);h.position.y=.67*O(u),h.rotation.y=u*.01}}function Xy(i){let e=xo[i],t=e.colors;Ps(t[0],t[1],.0039),Yt.material.uniforms.night.value=e.night;let n=la(t[2],0);n.scale.setScalar(3);let s={value:0},r=Wy(i,t),o=pc(J,t),a=pc(J,t,!0);a.scale.setScalar(.54);let c="elsewhere.flight.1."+i,l={leg:0,choice:-1,history:[]};try{Object.assign(l,JSON.parse(localStorage.getItem(c)||"{}"))}catch{}let h=()=>{try{localStorage.setItem(c,JSON.stringify(l))}catch{}},u=l.leg,f=l.choice,d=!1,g=!1,x=()=>[...e.stops,e.fork[Mt(0,f)],e.end],m=P=>ce(...x()[P].slice(1,4)),p=ce(),_=ce(),M=0,y=0,v=0,S=!1,E=!1,I=se(),T=st(I,0,0,0,6,new Dt({color:t[3]})),b=Ln(I,0,0,0,16773042),w=9,C=vn(b,"Fly here",()=>{E?lo?.():ke()},3,360),U=It(18,P=>B(J,wt,t[3],0,0,0,.12,.1,.35,!0)),D=se(),z=It(26,P=>B(D,wt,t[3],0,0,0,.14,.14,.14,!0)),G=["Set the hour","Cool engines","Call the calf","Turn prism","Leave echo"],Z=l.choice===1&&i===0,F=vt(e.choice[0],()=>rt(0)),W=vt(e.choice[1],()=>rt(1)),re=vt("Main story",()=>wc(!1)),Q=0,pe=0,de=!1,Ie=["Advance the clock to the requested hour.","Brake and hold still to dock. Tap to vent heat.","Call when the calf comes close to you.","Match the colours in the lantern.","Leave an echo and fly clear. Return after it lights up."],Re=[8185595,16755783,16744879,13565830],ee=["blue","amber","rose","green"],ie=()=>u===0?ce(0,19,36):m(u-1);function we(){p.copy(m(on(u,4))),I.position.copy(p),y=Q=pe=0,v=0,de=S=!1,_.set(0,0,0),We()}function We(){let P=p.clone().sub(L);Ke=Math.atan2(-P.x,-P.z),Ct=Math.atan2(P.y,Math.hypot(P.x,P.z)),Di=Ui=0}function ke(){if(!(d||g)){if(S){S=!1;return}We(),S=!0}}function rt(P){!d||et||(l.choice=f=P,d=!1,h(),we(),Z=f===1&&i===0,dt(e.choice[P]),Pe())}function kt(){if(g||d||et)return;let P=x()[u];u++,l.leg=u,h(),at(19),at(26),u===3&&f<0&&(d=!0),u===5&&(g=!0,l.history=[...new Set([...l.history,f])],h()),!d&&!g?we():(_.set(0,0,0),S=!1),Pe(),Jt(P[0],g?e.ends[f]:P[4],o.position.clone(),5.5,7)}function N(){if(!(et||d)){if(g){l.leg=0,l.choice=-1,h(),Si(i);return}if(!E){ke();return}i===0&&(pe=(pe+1)%12,at(13+pe),pe===(u*5+2+(f===1?3:0))%12&&kt()),i===1&&(y=on(1,y+.18),_.multiplyScalar(.25),at(13+Math.floor(y*10))),i===2&&(a.position.distanceTo(L)<6?(Q++,at(19+Q*3),v=0,Q>=2&&kt()):dt("Wait for the calf to fold its wings")),i===3&&(pe=(pe+1)%4,at(14+pe*4)),i===4&&!de&&(de=!0,S=!1,at(15))}}function Nt(){!E||i!==3||d||g||et||(pe===Me()?(Q++,at(24),Q===3&&kt()):(Q=0,dt("The lantern went dark. Try the first colour again.")))}function Me(){return(u+Q*(f===1?3:1)+1)%4}let _e=vt("Seal colour",Nt);cs=P=>{if(lt.active){P==="KeyF"&&lt.pointAtGate();return}P==="KeyF"&&We(),P==="KeyQ"&&Nt()};function Pe(){if(E=L.distanceTo(p)<w,C.el.textContent=E?G[i]:"Fly here",I.visible=C.enabled=!d&&!g,F.hidden=W.hidden=!d,_e.hidden=i!==3||!E||d||g,re.hidden=!g,kn(g?"Fly again":d?"":E?G[i]:S?"Brake":"Fly to beacon",N),d){Ot(e.stops[2][4]),rn("Choose your course"),Kt("");return}if(g){Ot(e.ends[f]),rn("Landing complete"),Kt(l.history.length+" of 2 endings");return}let P=p.distanceTo(L),A=Math.round(p.y-L.y);rn(x()[u][0]+"    "+Math.ceil(P)+" m    "+Pi(p).split(" ")[0]+(Ze(A)>3?"    "+Ze(A)+" m "+(A>0?"above":"below"):""));let X=E?Ie[i]:"Follow the lights or select the beacon to glide there.",K="";i===0&&E&&(K="Hand "+(pe||12)+"    Set to "+((u*5+2+(f===1?3:0))%12||12)),i===1&&E&&(K="Docking    "+Math.floor(y*100)+"%"),i===2&&E&&(K="Calls    "+Q+" of 2",a.position.distanceTo(L)<6&&(X="Call now while the calf is close.")),i===3&&E&&(K="Prism    "+ee[pe]+"    Need "+ee[Me()],X="Turn to "+ee[Me()]+", then seal the colour. "+Q+" of 3 sealed."),i===4&&de&&(X=y?"Return to the echo.":"Move at least 15 m away from the echo.",y||kn("Fly clear",()=>{_.set(0,0,135),S=!1,Ct=0,Ke=0}),K=y?"Echo awake":"Echo waiting"),Ot(X),Kt(K||"Crossing "+(u+1)+" of 5")}u>=5&&(g=!0),d=u===3&&f<0,L.copy(ie()),we(),$("#chapter").textContent="Sky story",$("h1").textContent=e.name,$("#keys").textContent="WASD   Fly and turn    Drag to steer    Space   Interact    F   Face beacon    Shift   Accelerate"+(i===3?"    Q   Seal colour":""),$("#choose").textContent="Main story",$("#reset").textContent="Retry crossing",$("#trips").textContent="Expeditions",Dn=()=>"<h3>"+e.name+"</h3><p>"+e.start+"</p><p>"+Ie[i]+"</p>"+Mi("Flight log",x().map((P,A)=>u>A?P[4]||e.ends[f]:"Undiscovered"),P=>P<u)+Mi("Endings",e.choice,P=>l.history.includes(P));let lt=Yy(i,l,h,_,()=>{L.copy(ie()),we(),Pe()}),Oe=Sd({region:i===3?10:3,code:235+i}),tt=Ke,Ut=i===2?It(3,P=>{let A=pc(J,[...t.slice(0,4),1730439],!0);return A.scale.setScalar(P===0?4:1.4),A}):[],Rt=P=>{r(P);let A=!lt.active&&!g&&u===2&&(i===2||i===3||i===4);Oe(P,A),J.fog.density=A?.007:.0039,Ut.forEach((K,ae)=>{if(K.visible=u>=3&&(ae===0||f===1),!K.visible)return;let ne=P*.24+ae*.34;K.position.set(54*oe(ne),53+5*O(ne*3)-ae*6,-90+21*O(ne)+ae*7),K.rotation.y=ye-ne,K.flap(P*.53+ae,!1,0)}),o.flap(P,_.length()>13,M),a.flap(P+1.1,a.position.distanceTo(L)>6,-M);let X=i===2&&E?8+5*oe(v*2.25):6;a.position.copy(L).add(ce(oe(P*.45)*X,1.4+O(P*2),O(P*.45)*X)),a.rotation.y=-P*.45,a.visible=i===2||u>=3,I.lookAt(Ee.position),b.rotation.y=P,T.rotation.z=P*.3,i===3&&T.material.color.set(Re[pe]),i===0&&(n.material.uniforms.clock=Z?s:yo,n.material.uniforms.sea.value.set(Z?8969706:t[2]))};du=Rt,Xn=P=>{if(lt.active?!lt.over:!d&&!g){let K=+!!nn.KeyD-+!!nn.KeyA+Li[0],ae=+!!nn.KeyW-+!!nn.KeyS-Li[1];Ze(ae)+Ze(K)>.08&&(S=!1),Ke-=K*P*1.55;let ne=ce(0,0,-1).applyEuler(new Rn(Ct,Ke,0,"YXZ")),Xe=ce(),Se=nn.ShiftLeft?37:19;if(i===1&&f===0&&(Se*=.7),S&&!lt.active){let ze=p.clone().sub(L);ze.length()<4?(S=!1,_.multiplyScalar(.15)):Xe.copy(ze).normalize().multiplyScalar(on(Se,ze.length()*1.7))}else Xe.copy(ne).multiplyScalar(ae*Se);_.lerp(Xe,1-hn(-P*5.8)),L.addScaledVector(_,P),L.x=gt(L.x,-145,145),L.z=gt(L.z,-137,146),L.y=gt(L.y,4,118),M=mn(M,gt((Ke-tt)*9,-.62,.62),1-hn(-P*5)),tt=Ke}o.position.copy(L),o.rotation.set(Ct*.66,Ke,M,"YXZ");let A=ce(0,0,-1).applyEuler(new Rn(Ct,Ke,0,"YXZ"));if(Ee.position.copy(L).addScaledVector(A,-12*dr),Ee.position.y=Mt(2.2,Ee.position.y+4.7),Ee.lookAt(L.clone().addScaledVector(A,9).add(ce(0,2,0))),lt.active){S=!1,I.visible=C.enabled=!1,F.hidden=W.hidden=_e.hidden=re.hidden=!0,D.visible=!1,U.forEach(K=>K.visible=!1),lt.animate(P),lt.show(),Rt(At);return}lt.show();let X=L.distanceTo(p);U.forEach((K,ae)=>{K.visible=!g&&!d&&X>w,K.position.lerpVectors(L,p,(ae+At%1)/19),K.lookAt(p)}),E=X<w,v+=P,i===1&&E&&!d&&!g&&(y=gt(y+(_.length()<1.8?.19:-.1)*P),y>=1&&kt()),i===4&&de&&!g&&!d&&(X>15&&(y=1),y&&E&&kt()),D.position.copy(p),D.visible=de&&!d&&!g,z.forEach((K,ae)=>K.position.set(4*oe(ae*.242+At),4*O(ae*.242+At),O(At*2+ae))),y&&i===4&&D.scale.setScalar(1.6),Rt(At),Pe()},tu=l}function wc(i){mt&&Gi(),mt=0,cn=i,Si(Je)}$("#flight").onclick=()=>wc(!cn);var qy=[[[0,19,-19],[-35,17,-50],[-78,12,-92],[-46,40,-103],[18,65,-88],[69,48,-64],[86,17,16],[52,10,71],[-42,17,94],[0,19,36]],[[0,29,-19],[36,54,-47],[94,74,-63],[104,38,-9],[73,24,66],[0,49,103],[-62,83,60],[-76,44,1],[-52,17,-75],[0,19,36]],[[0,15,-20],[28,12,-51],[65,36,-89],[28,67,-105],[-21,71,-104],[-75,37,-75],[-105,17,-18],[-73,25,37],[-39,42,89],[0,19,36]],[[0,24,-21],[-27,42,-63],[-78,61,-62],[-87,26,10],[-24,11,49],[41,36,51],[92,64,-4],[68,31,-63],[21,21,-91],[0,19,36]],[[0,14,-22],[20,10,-65],[58,24,-92],[94,52,-41],[61,39,8],[22,15,57],[-38,23,81],[-87,40,49],[-58,17,-19],[0,19,36]]];function Yy(i,e,t,n,s){let r=qy[i].map(y=>ce(...y)),o=!1,a=0,c=0,l=[],h=!1,u=se();u.visible=!1;let f=r.map((y,v)=>{let S=se(u);return S.position.copy(y),S.lookAt(r[(v+r.length-1)%r.length]),st(S,0,0,0,8.5,new Dt({color:10288618,transparent:!0,opacity:.42}))}),d=se(u);for(let y of[-1,1])B(d,be,10747894,y*1.4,0,0,1.94,.15,.75,!0).rotation.z=.25*y;let g=vt("Time trial",m),x=vt("Leave trial",()=>{o=!1,u.visible=!1,s()});x.hidden=!0;function m(){Fi(),o=!0,h=!1,c=0,l=[],a=0,L.set(0,19,36),n.set(0,0,0),u.visible=!0,p(),at(14),_()}function p(){let y=r[a].clone().sub(L);Ke=Math.atan2(-y.x,-y.z),Ct=Math.atan2(y.y,Math.hypot(y.x,y.z)),Di=Ui=0}function _(){if(g.hidden=o,x.hidden=!o,!o)return;let y=e.bestTime?"Best "+e.bestTime.toFixed(2)+" s":"First attempt";if(h){kn("Try again",m),Ot("Circuit complete. Race your fastest flight."),Kt(c.toFixed(2)+" s"),rn(y);return}let v=r[a];kn("Face next gate",p),Ot("Fly through the gold gates. Hold W to fly and Shift to sprint."),rn("Gate "+(a+1)+" of 10    "+Pi(v)+"    "+Math.round(v.y-L.y)+" m vertical"),Kt(c.toFixed(2)+" s    "+y)}function M(y){if(h)return;(n.length()>.05||c)&&(c+=y),l.length<3e3&&l.length<=c*8&&l.push(L.toArray().map(E=>Math.round(E*10)/10));let v=e.track,S=c*8|0;if(d.visible=!!v?.[S+1],d.visible){let E=ce(...v[S+1]);d.position.set(...v[S]).lerp(E,c*8-S),d.lookAt(E)}L.distanceTo(r[a])<8.5&&(at(15+a*2),++a===r.length&&(h=!0,n.set(0,0,0),(!e.bestTime||c<e.bestTime)&&(e.bestTime=c,e.track=l,t()))),f.forEach((E,I)=>{E.visible=I>=a,E.material.opacity=I===a?1:.23,E.material.color.set(I===a?16763480:9106431)})}return{show:_,animate:M,pointAtGate:p,get active(){return o},get over(){return h}}}if(typeof window<"u"){for(let i of["keydown","pointerdown","wheel"])window.addEventListener(i,()=>bc=ht,{passive:!0});window.addEventListener("pagehide",()=>{mt&&Gi()})}function Si(i){if(fu.flush(),bc=-1/0,qn.style.cursor="",Fi(),Qh(!1),Rs(!1),dr=yc=1,ls=null,document.body.classList.toggle("wild",i===2&&!cn),$("#hint").textContent="",document.body.classList.remove("listening"),$("#tuner").hidden=!0,fa=!1,du=tu=null,mt&&(cn=!1),$("#flight").textContent=cn?"Main story":"Sky story",i!==4&&(Xi=!1),$("#shore").hidden=i!==4||!!mt||cn,$("#shore").textContent=Xi?"Open coast":"Echo chambers",uy(i),document.body.classList.toggle("board",!!mt&&i!==2),document.body.classList.toggle("helm",!!mt&&i===1),J){let t=new Set;J.traverse(n=>{n.geometry&&t.add(n.geometry),n.material&&t.add(n.material),n.shadow?.dispose()}),t.forEach(n=>n.dispose())}Je=i,J=new zr,Ee.up.set(0,1,0),Ee.fov=sa(),Ee.updateProjectionMatrix(),L=ce(),Ke=Ct=At=0,ao=1101,co=[],oa=[],aa={},$("#tags").replaceChildren(),Wn.hidden=!0,kn("",null),Kt(""),mc=0,Wi=.35,Li=[0,0],document.querySelectorAll("nav button").forEach((t,n)=>t.classList.toggle("on",n===i)),$("h1").textContent=_c[i],$("#chapter").textContent=uo[i][0],$("#keys").textContent=["WASD to explore    Drag to look    Scroll to change time","WASD to walk    Drag to look    Click to fall","WASD move    Drag to look    Click wildlife    Space ability","WASD to walk    Drag to look    Click a miniature to enter    Backspace to return","WASD to move    Drag to look    Space to rewind"][i],ho()&&($("#keys").textContent="WASD   Move    Drag   Look    Space   Spread or fold wings    Shift   Surge    F   Face the next call    E   Interact"),cn?(jn=Td(i),jn.runs??={},Xy(i)):Ty(i),$("#keys").textContent=$("#keys").textContent.replace(/ {3,}/g,`
`)+`
J   Journal
X   Expeditions`,i===2&&!cn&&($("#keys").textContent+=`
E   Inhabit the highlighted animal
Wheel   Zoom
H   Return to human form
F   Face the trail
Shift   Sprint`+(mt?`
C   Call herd`:`
T   Lost towns`)),xy(),Xn(0),cn?((!tu.leg||!po.has("sky"+i))&&Jt(xo[i].name,xo[i].start,null,8,12),po.add("sky"+i)):Ey();let e=cn?"?chapter=sky":ho()?"":Je===4&&Xi&&!mt?"?chapter=chambers":mt?"?route="+mt:"";try{location.protocol==="file:"?history.replaceState(null,"","?variant="+(i+1)+e.replace("?","&")):document.body.dataset.start?history.replaceState(null,"","../"+["eons","falling-up","soulshift","worlds-within","afterlife"][i]+"/"+e):history.replaceState(null,"","?variant="+(i+1)+e.replace("?","&"))}catch{}}_c.forEach((i,e)=>{let t=document.createElement("button");t.innerHTML="<b>0"+(e+1)+"</b>"+i,t.onclick=()=>{mt=0,Si(e)},$("nav").append(t)});$("#reset").onclick=()=>Si(Je);onkeydown=i=>{if(!(i.ctrlKey||i.metaKey||i.altKey)){if(et){if(i.repeat)return;if(i.code==="Space"){i.preventDefault(),_d();return}if(i.code==="KeyR"){$("#rewatch").onclick();return}["Escape","Enter"].includes(i.code)&&(i.preventDefault(),fr());return}if(i.code==="Escape"&&(gi||oi)){Fi();return}if(i.code==="Escape"&&!$("#options").hidden){Rs(!1);return}if(i.repeat&&["KeyX","KeyJ","Escape","Space"].includes(i.code)){i.preventDefault();return}if(i.code==="KeyX"&&!document.body.classList.contains("listening")){cu();return}if(i.code==="KeyJ"||i.code==="Escape"){i.code==="KeyJ"||!$("#book").hidden?fo():document.body.classList.contains("switching")?document.body.classList.remove("switching"):Rs(!0);return}if(!(!$("#book").hidden||!$("#options").hidden)&&!document.body.classList.contains("conversation")&&(nn[i.code]=!0,!i.repeat)){if(document.body.classList.contains("listening")){i.code==="Space"?(i.preventDefault(),lo?.()):cs?.(i.code);return}if(i.code==="KeyL")return Ny();if(i.code==="KeyE"&&!_o()&&!Ls){(uu()||Ii)?.fn();return}cs?.(i.code),i.code==="Space"&&(i.preventDefault(),lo?.()),i.key==="Backspace"&&Je===3&&!cn&&(i.preventDefault(),lo?.()),i.code==="KeyR"&&Si(Je),/^[1-5]$/.test(i.key)&&(mt=0,Si(+i.key-1))}}};onkeyup=i=>nn[i.code]=!1;onblur=()=>{Object.keys(nn).forEach(i=>nn[i]=!1),Li=[0,0],fa=!1,Sn=null,Fi()};qn.oncontextmenu=i=>i.preventDefault();qn.onpointerdown=i=>{if(!(et||Ls||document.body.classList.contains("conversation"))){if(gi||oi){i.button===0?Ad(i):i.button===2&&Fi();return}qn.setPointerCapture(i.pointerId),Sn={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1}}};qn.onpointermove=i=>{if(oi){ha=i.clientX*2/innerWidth-1,ua=i.clientY*2/innerHeight-1;return}if(gi){eu(i.movementX,i.movementY);return}if(i.pointerType==="mouse"&&(ls={x:i.clientX,y:i.clientY}),!Sn||Sn.id!==i.pointerId)return;let e=i.clientX-Sn.x,t=i.clientY-Sn.y;!Sn.moved&&Math.hypot(e,t)<5||(Sn.moved=!0,eu(e,t),Sn.x=i.clientX,Sn.y=i.clientY)};qn.onpointerleave=()=>{ls=null,ha=ua=0};qn.onpointerup=i=>{if(gi||Sn?.id!==i.pointerId)return;let e=!Sn.moved&&i.button===0;Sn=null,e&&Ad(i)};qn.onpointercancel=()=>Sn=null;onwheel=i=>{et||!$("#book").hidden||Ls||((Je===2||cn||ho())&&(yc=gt(yc*Math.exp(gt(i.deltaY,-150,150)*.0015),.62,2.6)),Je===0&&!mt&&!cn&&(Wn.value=gt(+Wn.value+i.deltaY*.7,0,1e3)))};var ur=$("#pad");ur.onpointerdown=i=>{ur.setPointerCapture(i.pointerId),ur.onpointermove(i)};ur.onpointermove=i=>{if(i.buttons){let e=ur.getBoundingClientRect();Li=[(i.clientX-e.x-e.width/2)/25,(i.clientY-e.y-e.height/2)/25]}};ur.onpointerup=ur.onpointercancel=()=>Li=[0,0];function Id(i){let e=on(.06,i*.001-ht);ht=i*.001,yo.value=ht,fu.frame(ht,ht-bc<15||Object.values(nn).some(Boolean)||Li.some(Boolean),document.hasFocus()&&!document.hidden&&!et&&$("#book").hidden&&$("#options").hidden&&!document.body.classList.contains("switching")),et?(et.stage||du?.(At+et.t),ou(e)):$("#book").hidden&&$("#options").hidden&&!document.body.classList.contains("switching")&&!document.hidden&&(Oy(e),At+=e,Xn(e)),Yt.position.copy(Ee.position),Yt.material.uniforms.time.value=ht,Ee.updateMatrixWorld(),!et&&$("#book").hidden&&uu(),mc-=e,$("#toast").style.opacity=mc>0?1:0,Wi=Mt(0,Wi-e*1.6),$("#veil").style.opacity=Wi,Es&&!et&&ht>ud&&(ud=ht+1.8,at([0,7,12,16,19,24][Math.floor(fe(0,6))],5)),_y(),requestAnimationFrame(Id)}mt=Number(new URLSearchParams(location.search).get("route"));Xi=new URLSearchParams(location.search).get("chapter")==="chambers";cn=!mt&&new URLSearchParams(location.search).get("chapter")==="sky";(!Number.isInteger(mt)||mt<1||mt>144)&&(mt=0);Si(gt(parseInt(new URLSearchParams(location.search).get("variant"))||Number(document.body.dataset.start)||1,1,5)-1);requestAnimationFrame(Id);})();
