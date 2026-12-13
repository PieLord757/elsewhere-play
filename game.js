(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var pf=0,Ah=1,mf=2;var Ch=1,Sl=2,is=3,xs=0,Jn=1,xn=2,_s=0,rr=1,ji=2,Rh=3,Ih=4,gf=5,zs=100,xf=101,yf=102,vf=103,_f=104,bf=200,Mf=201,wf=202,Sf=203,Qa=204,el=205,Tf=206,Ef=207,Af=208,Cf=209,Rf=210,If=211,Pf=212,Lf=213,Df=214,Tl=0,El=1,Al=2,or=3,Cl=4,Rl=5,Il=6,Pl=7,la=0,Ff=1,Uf=2,bs=0,kf=1,Nf=2,zf=3,Bf=4,Of=5,Vf=6,Gf=7;var Ph=300,xr=301,yr=302,Ll=303,Dl=304,ca=306,ar=1e3,Ns=1001,tl=1002,yi=1003,Hf=1004;var ha=1005;var ai=1006,Fl=1007;var Ki=1008;var vi=1009,Lh=1010,Dh=1011,mo=1012,Ul=1013,Xs=1014,$i=1015,Ms=1016,kl=1017,Nl=1018,go=1020,Fh=35902,Uh=35899,kh=1021,Nh=1022,ki=1023,jr=1026,xo=1027,zl=1028,Bl=1029,zh=1030,Ol=1031;var Vl=1033,ua=33776,fa=33777,da=33778,pa=33779,Gl=35840,Hl=35841,Wl=35842,Xl=35843,ql=36196,Yl=37492,Zl=37496,Jl=37808,jl=37809,Kl=37810,$l=37811,Ql=37812,ec=37813,tc=37814,nc=37815,ic=37816,sc=37817,rc=37818,oc=37819,ac=37820,lc=37821,cc=36492,hc=36494,uc=36495,fc=36283,dc=36284,pc=36285,mc=36286;var qo=2300,nl=2301,Ka=2302,xh=2400,yh=2401,vh=2402;var Wf=3200,Xf=3201;var ma=0,qf=1,ws="",oi="srgb",lr="srgb-linear",Yo="linear",hn="srgb";var sr=7680;var _h=519,Yf=512,Zf=513,Jf=514,Bh=515,jf=516,Kf=517,$f=518,Qf=519,bh=35044,Oh=35048;var Vh="300 es",Yi=2e3,Zo=2001;var ys=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gc=Math.PI/180,il=180/Math.PI;function ga(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qn[i&255]+Qn[i>>8&255]+Qn[i>>16&255]+Qn[i>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]).toLowerCase()}function qt(i,e,t){return Math.max(e,Math.min(t,i))}function r0(i,e){return(i%e+e)%e}function Hc(i,e,t){return(1-t)*i+t*e}function No(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Et=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*v,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let w=Math.sqrt(b),S=Math.atan2(w,p*y);m=Math.sin(m*S)/w,a=Math.sin(a*S)/w}let x=a*y;if(c=c*m+f*x,l=l*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},te=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this.z=qt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this.z=qt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new te,Nu=new Kn,Ot=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],b=s[4],x=s[7],w=s[2],S=s[5],E=s[8];return r[0]=o*v+a*y+c*w,r[3]=o*m+a*b+c*S,r[6]=o*p+a*x+c*E,r[1]=l*v+h*y+u*w,r[4]=l*m+h*b+u*S,r[7]=l*p+h*x+u*E,r[2]=f*v+d*y+g*w,r[5]=f*m+d*b+g*S,r[8]=f*p+d*x+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new Ot;function Gh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ed(){let i=Kr("canvas");return i.style.display="block",i}var zu={};function $r(i){i in zu||(zu[i]=!0,console.warn(i))}function td(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bu=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o0(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===hn&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===hn&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?Yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:e,whitePoint:n,transfer:Yo,toXYZ:Bu,fromXYZ:Ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:n,transfer:hn,toXYZ:Bu,fromXYZ:Ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),i}var tn=o0();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ur,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ur===void 0&&(Ur=Kr("canvas")),Ur.width=e.width,Ur.height=e.height;let s=Ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gs(t[n]/255)*255):t[n]=gs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},a0=0,Qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ga(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qc(s[o].image)):r.push(qc(s[o]))}else r=qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var l0=0,Yc=new te,li=class i extends ys{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ns,s=Ns,r=ai,o=Ki,a=ki,c=vi,l=i.DEFAULT_ANISOTROPY,h=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=ga(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x=e.x-Math.floor(e.x);break;case Ns:e.x=e.x<0?0:1;break;case tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y=e.y-Math.floor(e.y);break;case Ns:e.y=e.y<0?0:1;break;case tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=Ph;li.DEFAULT_ANISOTROPY=1;var rn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,x=(d+1)/2,w=(p+1)/2,S=(h+f)/4,E=(u+v)/4,A=(g+m)/4;return b>x&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=E/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=E/r,s=A/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this.z=qt(this.z,e.z,t.z),this.w=qt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this.z=qt(this.z,e,t),this.w=qt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends ys{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new li(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jo=class extends li{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var eo=class extends li{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yi,this.minFilter=yi,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class{constructor(e=new te(1/0,1/0,1/0),t=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wi):Wi.fromBufferAttribute(r,o),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),Ca.subVectors(this.max,zo),kr.subVectors(e.a,zo),Nr.subVectors(e.b,zo),zr.subVectors(e.c,zo),Is.subVectors(Nr,kr),Ps.subVectors(zr,Nr),er.subVectors(kr,zr);let t=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-er.z,er.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,er.z,0,-er.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-er.y,er.x,0];return!Zc(t,kr,Nr,zr,Ca)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,kr,Nr,zr,Ca))?!1:(Ra.crossVectors(Is,Ps),t=[Ra.x,Ra.y,Ra.z],Zc(t,kr,Nr,zr,Ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new te,new te,new te,new te,new te,new te,new te,new te],Wi=new te,Aa=new Ai,kr=new te,Nr=new te,zr=new te,Is=new te,Ps=new te,er=new te,zo=new te,Ca=new te,Ra=new te,tr=new te;function Zc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){tr.fromArray(i,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),c=e.dot(tr),l=t.dot(tr),h=n.dot(tr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var c0=new Ai,Bo=new te,Jc=new te,Fi=class{constructor(e=new te,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):c0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);let t=Bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(Jc)),this.expandByPoint(Bo.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},us=new te,jc=new te,Ia=new te,Ls=new te,Kc=new te,Pa=new te,$c=new te,cr=class{constructor(e=new te,t=new te(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jc.copy(e).add(t).multiplyScalar(.5),Ia.copy(t).sub(e).normalize(),Ls.copy(this.origin).sub(jc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ia),a=Ls.dot(this.direction),c=-Ls.dot(Ia),l=Ls.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jc).addScaledVector(Ia,f),d}intersectSphere(e,t){us.subVectors(e.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,s,r){Kc.subVectors(t,e),Pa.subVectors(n,e),$c.crossVectors(Kc,Pa);let o=this.direction.dot($c),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ls.subVectors(this.origin,e);let c=a*this.direction.dot(Pa.crossVectors(Ls,Pa));if(c<0)return null;let l=a*this.direction.dot(Kc.cross(Ls));if(l<0||c+l>o)return null;let h=-a*Ls.dot($c);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,v,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(h0,e,u0)}lookAt(e,t,n){let s=this.elements;return Ti.subVectors(e,t),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),Ds.crossVectors(n,Ti),Ds.lengthSq()===0&&(Math.abs(n.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),Ds.crossVectors(n,Ti)),Ds.normalize(),La.crossVectors(Ti,Ds),s[0]=Ds.x,s[4]=La.x,s[8]=Ti.x,s[1]=Ds.y,s[5]=La.y,s[9]=Ti.y,s[2]=Ds.z,s[6]=La.z,s[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],b=n[7],x=n[11],w=n[15],S=s[0],E=s[4],A=s[8],M=s[12],_=s[1],T=s[5],C=s[9],R=s[13],P=s[2],k=s[6],O=s[10],G=s[14],N=s[3],D=s[7],H=s[11],Z=s[15];return r[0]=o*S+a*_+c*P+l*N,r[4]=o*E+a*T+c*k+l*D,r[8]=o*A+a*C+c*O+l*H,r[12]=o*M+a*R+c*G+l*Z,r[1]=h*S+u*_+f*P+d*N,r[5]=h*E+u*T+f*k+d*D,r[9]=h*A+u*C+f*O+d*H,r[13]=h*M+u*R+f*G+d*Z,r[2]=g*S+v*_+m*P+p*N,r[6]=g*E+v*T+m*k+p*D,r[10]=g*A+v*C+m*O+p*H,r[14]=g*M+v*R+m*G+p*Z,r[3]=y*S+b*_+x*P+w*N,r[7]=y*E+b*T+x*k+w*D,r[11]=y*A+b*C+x*O+w*H,r[15]=y*M+b*R+x*G+w*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=u*m*l-v*f*l+v*c*d-a*m*d-u*c*p+a*f*p,b=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,x=h*v*l-g*u*l+g*a*d-o*v*d-h*a*p+o*u*p,w=g*u*c-h*v*c-g*a*f+o*v*f+h*a*m-o*u*m,S=t*y+n*b+s*x+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=y*E,e[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*E,e[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*E,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*E,e[4]=b*E,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*E,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*E,e[8]=x*E,e[9]=(g*u*r-h*v*r-g*n*d+t*v*d+h*n*p-t*u*p)*E,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*E,e[12]=w*E,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*m+t*u*m)*E,e[14]=(g*a*s-o*v*s-g*n*c+t*v*c+o*n*m-t*a*m)*E,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,v=o*h,m=o*u,p=a*u,y=c*l,b=c*h,x=c*u,w=n.x,S=n.y,E=n.z;return s[0]=(1-(v+p))*w,s[1]=(d+x)*w,s[2]=(g-b)*w,s[3]=0,s[4]=(d-x)*S,s[5]=(1-(f+p))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+b)*E,s[9]=(m-y)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Br.set(s[0],s[1],s[2]).length(),o=Br.set(s[4],s[5],s[6]).length(),a=Br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xi.copy(this);let l=1/r,h=1/o,u=1/a;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=u,Xi.elements[9]*=u,Xi.elements[10]*=u,t.setFromRotationMatrix(Xi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Yi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Yi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Zo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Yi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Yi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Zo)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Br=new te,Xi=new $t,h0=new te(0,0,0),u0=new te(1,1,1),Ds=new te,La=new te,Ti=new te,Vu=new $t,Gu=new Kn,An=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},f0=0,Hu=new te,Or=new Kn,fs=new $t,Da=new te,Oo=new te,d0=new te,p0=new Kn,Wu=new te(1,0,0),Xu=new te(0,1,0),qu=new te(0,0,1),Yu={type:"added"},m0={type:"removed"},Vr={type:"childadded",child:null},Qc={type:"childremoved",child:null},In=class i extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new te,t=new An,n=new Kn,s=new te(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Ot}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Wu,e)}rotateY(e){return this.rotateOnAxis(Xu,e)}rotateZ(e){return this.rotateOnAxis(qu,e)}translateOnAxis(e,t){return Hu.copy(e).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wu,e)}translateY(e){return this.translateOnAxis(Xu,e)}translateZ(e){return this.translateOnAxis(qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Oo,Da,this.up):fs.lookAt(Da,Oo,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(fs),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yu),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(m0),Qc.child=e,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yu),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,e,d0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,p0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};In.DEFAULT_UP=new te(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qi=new te,ds=new te,eh=new te,ps=new te,Gr=new te,Hr=new te,Zu=new te,th=new te,nh=new te,ih=new te,sh=new rn,rh=new rn,oh=new rn,ks=class i{constructor(e=new te,t=new te,n=new te){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qi.subVectors(e,t),s.cross(qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qi.subVectors(s,t),ds.subVectors(n,t),eh.subVectors(e,t);let o=qi.dot(qi),a=qi.dot(ds),c=qi.dot(eh),l=ds.dot(ds),h=ds.dot(eh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ps.x),c.addScaledVector(o,ps.y),c.addScaledVector(a,ps.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return sh.setScalar(0),rh.setScalar(0),oh.setScalar(0),sh.fromBufferAttribute(e,t),rh.fromBufferAttribute(e,n),oh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sh,r.x),o.addScaledVector(rh,r.y),o.addScaledVector(oh,r.z),o}static isFrontFacing(e,t,n,s){return qi.subVectors(n,t),ds.subVectors(e,t),qi.cross(ds).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),qi.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Gr.subVectors(s,n),Hr.subVectors(r,n),th.subVectors(e,n);let c=Gr.dot(th),l=Hr.dot(th);if(c<=0&&l<=0)return t.copy(n);nh.subVectors(e,s);let h=Gr.dot(nh),u=Hr.dot(nh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Gr,o);ih.subVectors(e,r);let d=Gr.dot(ih),g=Hr.dot(ih);if(g>=0&&d<=g)return t.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Hr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Zu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Zu,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Gr,o).addScaledVector(Hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function ah(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tn.workingColorSpace){return this.r=e,this.g=t,this.b=n,tn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tn.workingColorSpace){if(e=r0(e,1),t=qt(t,0,1),n=qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ah(o,r,e+1/3),this.g=ah(o,r,e),this.b=ah(o,r,e-1/3)}return tn.colorSpaceToWorking(this,s),this}setStyle(e,t=oi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){let n=nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return tn.workingToColorSpace(ei.copy(this),e),Math.round(qt(ei.r*255,0,255))*65536+Math.round(qt(ei.g*255,0,255))*256+Math.round(qt(ei.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tn.workingColorSpace){tn.workingToColorSpace(ei.copy(this),t);let n=ei.r,s=ei.g,r=ei.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tn.workingColorSpace){return tn.workingToColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=oi){tn.workingToColorSpace(ei.copy(this),e);let t=ei.r,n=ei.g,s=ei.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fs),this.setHSL(Fs.h+e,Fs.s+t,Fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fs),e.getHSL(Fa);let n=Hc(Fs.h,Fa.h,t),s=Hc(Fs.s,Fa.s,t),r=Hc(Fs.l,Fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new Pt;Pt.NAMES=nd;var g0=0,hi=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=ga(),this.name="",this.type="Material",this.blending=rr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=el,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==xs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qa&&(n.blendSrc=this.blendSrc),this.blendDst!==el&&(n.blendDst=this.blendDst),this.blendEquation!==zs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yt=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Fn=new te,Ua=new Et,x0=0,Zn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix3(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=No(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xi(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=No(t,this.array)),t}setX(e,t){return this.normalized&&(t=xi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=No(t,this.array)),t}setY(e,t){return this.normalized&&(t=xi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=No(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=No(t,this.array)),t}setW(e,t){return this.normalized&&(t=xi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xi(t,this.array),n=xi(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=xi(t,this.array),n=xi(n,this.array),s=xi(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=xi(t,this.array),n=xi(n,this.array),s=xi(s,this.array),r=xi(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bh&&(e.usage=this.usage),e}};var jo=class extends Zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ko=class extends Zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends Zn{constructor(e,t,n){super(new Float32Array(e),t,n)}},y0=0,Li=new $t,lh=new In,Wr=new te,Ei=new Ai,Vo=new Ai,qn=new te,cn=class i extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?Ko:jo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,t,n){return Li.makeTranslation(e,t,n),this.applyMatrix4(Li),this}scale(e,t,n){return Li.makeScale(e,t,n),this.applyMatrix4(Li),this}lookAt(e){return lh.lookAt(e),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(qn.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(qn),qn.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(qn)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){let n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(qn.addVectors(Ei.min,Vo.min),Ei.expandByPoint(qn),qn.addVectors(Ei.max,Vo.max),Ei.expandByPoint(qn)):(Ei.expandByPoint(Vo.min),Ei.expandByPoint(Vo.max))}Ei.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)qn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qn.fromBufferAttribute(a,l),c&&(Wr.fromBufferAttribute(e,l),qn.add(Wr)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new te,c[A]=new te;let l=new te,h=new te,u=new te,f=new Et,d=new Et,g=new Et,v=new te,m=new te;function p(A,M,_){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),a[A].add(v),a[M].add(v),a[_].add(v),c[A].add(m),c[M].add(m),c[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,M=y.length;A<M;++A){let _=y[A],T=_.start,C=_.count;for(let R=T,P=T+C;R<P;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new te,x=new te,w=new te,S=new te;function E(A){w.fromBufferAttribute(s,A),S.copy(w);let M=a[A];b.copy(M),b.sub(w.multiplyScalar(w.dot(M))).normalize(),x.crossVectors(S,M);let T=x.dot(c[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,T)}for(let A=0,M=y.length;A<M;++A){let _=y[A],T=_.start,C=_.count;for(let R=T,P=T+C;R<P;R+=3)E(e.getX(R+0)),E(e.getX(R+1)),E(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new te,r=new te,o=new te,a=new te,c=new te,l=new te,h=new te,u=new te;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qn.fromBufferAttribute(e,t),qn.normalize(),e.setXYZ(t,qn.x,qn.y,qn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Zn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ju=new $t,nr=new cr,ka=new Fi,ju=new te,Na=new te,za=new te,Ba=new te,ch=new te,Oa=new te,Ku=new te,Va=new te,Mn=class extends In{constructor(e=new cn,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ch.fromBufferAttribute(u,e),o?Oa.addScaledVector(ch,h):Oa.addScaledVector(ch.sub(t),h))}t.add(Oa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),nr.copy(e.ray).recast(e.near),!(ka.containsPoint(nr.origin)===!1&&(nr.intersectSphere(ka,ju)===null||nr.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&(Ju.copy(r).invert(),nr.copy(e.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,w=b;x<w;x+=3){let S=a.getX(x),E=a.getX(x+1),A=a.getX(x+2);s=Ga(this,p,e,n,l,h,u,S,E,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=a.getX(m),b=a.getX(m+1),x=a.getX(m+2);s=Ga(this,o,e,n,l,h,u,y,b,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,w=b;x<w;x+=3){let S=x,E=x+1,A=x+2;s=Ga(this,p,e,n,l,h,u,S,E,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let y=m,b=m+1,x=m+2;s=Ga(this,o,e,n,l,h,u,y,b,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function v0(i,e,t,n,s,r,o,a){let c;if(e.side===Jn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===xs,a),c===null)return null;Va.copy(a),Va.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Va);return l<t.near||l>t.far?null:{distance:l,point:Va.clone(),object:i}}function Ga(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Na),i.getVertexPosition(c,za),i.getVertexPosition(l,Ba);let h=v0(i,e,t,n,Na,za,Ba,Ku);if(h){let u=new te;ks.getBarycoord(Ku,Na,za,Ba,u),s&&(h.uv=ks.getInterpolatedAttribute(s,a,c,l,u,new Et)),r&&(h.uv1=ks.getInterpolatedAttribute(r,a,c,l,u,new Et)),o&&(h.normal=ks.getInterpolatedAttribute(o,a,c,l,u,new te),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new te,materialIndex:0};ks.getNormal(Na,za,Ba,f.normal),h.face=f,h.barycoord=u}return h}var Bs=class i extends cn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(v,m,p,y,b,x,w,S,E,A,M){let _=x/E,T=w/A,C=x/2,R=w/2,P=S/2,k=E+1,O=A+1,G=0,N=0,D=new te;for(let H=0;H<O;H++){let Z=H*T-R;for(let J=0;J<k;J++){let q=J*_-C;D[v]=q*y,D[m]=Z*b,D[p]=P,l.push(D.x,D.y,D.z),D[v]=0,D[m]=0,D[p]=S>0?1:-1,h.push(D.x,D.y,D.z),u.push(J/E),u.push(1-H/A),G+=1}}for(let H=0;H<A;H++)for(let Z=0;Z<E;Z++){let J=f+Z+k*H,q=f+Z+k*(H+1),j=f+(Z+1)+k*(H+1),le=f+(Z+1)+k*H;c.push(J,q,le),c.push(q,j,le),N+=6}a.addGroup(d,N,M),d+=N,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ti(i){let e={};for(let t=0;t<i.length;t++){let n=vr(i[t]);for(let s in n)e[s]=n[s]}return e}function _0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tn.workingColorSpace}var id={clone:vr,merge:ti},b0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=_0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$o=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Us=new te,$u=new Et,Qu=new Et,Yn=class extends $o{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=il*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return il*2*Math.atan(Math.tan(Gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,$u,Qu),t.subVectors(Qu,$u)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xr=-90,qr=1,ol=class extends In{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yn(Xr,qr,e,t);s.layers=this.layers,this.add(s);let r=new Yn(Xr,qr,e,t);r.layers=this.layers,this.add(r);let o=new Yn(Xr,qr,e,t);o.layers=this.layers,this.add(o);let a=new Yn(Xr,qr,e,t);a.layers=this.layers,this.add(a);let c=new Yn(Xr,qr,e,t);c.layers=this.layers,this.add(c);let l=new Yn(Xr,qr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qo=class extends li{constructor(e=[],t=xr,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},al=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bs(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:_s});r.uniforms.tEquirect.value=t;let o=new Mn(s,r),a=t.minFilter;return t.minFilter===Ki&&(t.minFilter=ai),new ol(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ms=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ms;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var io=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var hr=class extends li{constructor(e=null,t=1,n=1,s,r,o,a,c,l=yi,h=yi,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ea=class extends Zn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yr=new $t,ef=new $t,Ha=[],tf=new Ai,S0=new $t,Go=new Mn,Ho=new Fi,so=class extends Mn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,S0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),tf.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),Ho.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(n),e.ray.intersectsSphere(Ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yr),ef.multiplyMatrices(n,Yr),Go.matrixWorld=ef,Go.raycast(e,Ha);for(let o=0,a=Ha.length;o<a;o++){let c=Ha[o];c.instanceId=r,c.object=this,t.push(c)}Ha.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,zl,$i));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hh=new te,T0=new te,E0=new Ot,Di=class{constructor(e=new te(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hh.subVectors(n,t).cross(T0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||E0.getNormalMatrix(e),s=this.coplanarPoint(hh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new Fi,A0=new Et(.5,.5),Wa=new te,ro=class{constructor(e=new Di,t=new Di,n=new Di,s=new Di,r=new Di,o=new Di){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],y=r[12],b=r[13],x=r[14],w=r[15];if(s[0].setComponents(l-o,d-h,p-g,w-y).normalize(),s[1].setComponents(l+o,d+h,p+g,w+y).normalize(),s[2].setComponents(l+a,d+u,p+v,w+b).normalize(),s[3].setComponents(l-a,d-u,p-v,w-b).normalize(),n)s[4].setComponents(c,f,m,x).normalize(),s[5].setComponents(l-c,d-f,p-m,w-x).normalize();else if(s[4].setComponents(l-c,d-f,p-m,w-x).normalize(),t===Yi)s[5].setComponents(l+c,d+f,p+m,w+x).normalize();else if(t===Zo)s[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=A0.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wa.x=s.normal.x>0?e.max.x:e.min.x,Wa.y=s.normal.y>0?e.max.y:e.min.y,Wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ur=class extends hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new te,cl=new te,nf=new $t,Wo=new cr,Xa=new Fi,uh=new te,sf=new te,oo=class extends In{constructor(e=new cn,t=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ll.fromBufferAttribute(t,s-1),cl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ll.distanceTo(cl);e.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;nf.copy(s).invert(),Wo.copy(e.ray).applyMatrix4(nf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){let p=h.getX(v),y=h.getX(v+1),b=qa(this,e,Wo,c,p,y,v);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),p=qa(this,e,Wo,c,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){let p=qa(this,e,Wo,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=qa(this,e,Wo,c,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ll.fromBufferAttribute(a,s),cl.fromBufferAttribute(a,r),t.distanceSqToSegment(ll,cl,uh,sf)>n)return;uh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(uh);if(!(l<e.near||l>e.far))return{distance:l,point:sf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var rf=new te,of=new te,ta=class extends oo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)rf.fromBufferAttribute(t,s),of.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rf.distanceTo(of);e.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Os=class extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},af=new $t,Mh=new cr,Ya=new Fi,Za=new te,Vs=class extends In{constructor(e=new cn,t=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,e.ray.intersectsSphere(Ya)===!1)return;af.copy(s).invert(),Mh.copy(e.ray).applyMatrix4(af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=l.getX(g);Za.fromBufferAttribute(u,m),lf(Za,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Za.fromBufferAttribute(u,g),lf(Za,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lf(i,e,t,n,s,r,o){let a=Mh.distanceSqToPoint(i);if(a<t){let c=new te;Mh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fr=class extends li{constructor(e,t,n=Xs,s,r,o,a=yi,c=yi,l,h=jr,u=1){if(h!==jr&&h!==xo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},na=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ln=class i extends cn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function y(){let x=new te,w=new te,S=0,E=(t-e)/n;for(let A=0;A<=r;A++){let M=[],_=A/r,T=_*(t-e)+e;for(let C=0;C<=s;C++){let R=C/s,P=R*c+a,k=Math.sin(P),O=Math.cos(P);w.x=T*k,w.y=-_*n+m,w.z=T*O,u.push(w.x,w.y,w.z),x.set(k,E,O).normalize(),f.push(x.x,x.y,x.z),d.push(R,1-_),M.push(g++)}v.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let _=v[M][A],T=v[M+1][A],C=v[M+1][A+1],R=v[M][A+1];(e>0||M!==0)&&(h.push(_,T,R),S+=3),(t>0||M!==r-1)&&(h.push(T,C,R),S+=3)}l.addGroup(p,S,0),p+=S}function b(x){let w=g,S=new Et,E=new te,A=0,M=x===!0?e:t,_=x===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let T=g;for(let C=0;C<=s;C++){let P=C/s*c+a,k=Math.cos(P),O=Math.sin(P);E.x=M*O,E.y=m*_,E.z=M*k,u.push(E.x,E.y,E.z),f.push(0,_,0),S.x=k*.5+.5,S.y=O*.5*_+.5,d.push(S.x,S.y),g++}for(let C=0;C<s;C++){let R=w+C,P=T+C;x===!0?h.push(P,P+1,R):h.push(P+1,P,R),A+=3}l.addGroup(p,A,x===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dr=class i extends Ln{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ia=class i extends cn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new te,x=new te,w=new te;for(let S=0;S<t.length;S+=3)d(t[S+0],b),d(t[S+1],x),d(t[S+2],w),c(b,x,w,y)}function c(y,b,x,w){let S=w+1,E=[];for(let A=0;A<=S;A++){E[A]=[];let M=y.clone().lerp(x,A/S),_=b.clone().lerp(x,A/S),T=S-A;for(let C=0;C<=T;C++)C===0&&A===S?E[A][C]=M:E[A][C]=M.clone().lerp(_,C/T)}for(let A=0;A<S;A++)for(let M=0;M<2*(S-A)-1;M++){let _=Math.floor(M/2);M%2===0?(f(E[A][_+1]),f(E[A+1][_]),f(E[A][_])):(f(E[A][_+1]),f(E[A+1][_+1]),f(E[A+1][_]))}}function l(y){let b=new te;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(y),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function h(){let y=new te;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let x=m(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;o.push(x,1-w)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],x=o[y+2],w=o[y+4],S=Math.max(b,x,w),E=Math.min(b,x,w);S>.9&&E<.1&&(b<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){let x=y*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function g(){let y=new te,b=new te,x=new te,w=new te,S=new Et,E=new Et,A=new Et;for(let M=0,_=0;M<r.length;M+=9,_+=6){y.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),S.set(o[_+0],o[_+1]),E.set(o[_+2],o[_+3]),A.set(o[_+4],o[_+5]),w.copy(y).add(b).add(x).divideScalar(3);let T=m(w);v(S,_+0,y,T),v(E,_+2,b,T),v(A,_+4,x,T)}}function v(y,b,x,w){w<0&&y.x===1&&(o[b]=y.x-1),x.x===0&&x.z===0&&(o[b]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var hl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Et:new te);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new te,s=[],r=[],o=[],a=new te,c=new $t;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new te)}r[0]=new te,o[0]=new te;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(qt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Wh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ja=new te,fh=new Wh,dh=new Wh,ph=new Wh,ao=class extends hl{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new te){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ja.subVectors(s[0],s[1]).add(s[0]),l=Ja);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ja.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ja),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),fh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,m),dh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,m),ph.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),dh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ph.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(fh.calc(c),dh.calc(c),ph.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new te().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var pr=class i extends ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},lo=class i extends cn{constructor(e=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=qt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new te,f=new Et,d=new te,g=new te,v=new te,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let y=0;y<=t;y++){let b=n+y*h*s,x=Math.sin(b),w=Math.cos(b);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*x,u.y=e[S].y,u.z=e[S].x*w,o.push(u.x,u.y,u.z),f.x=y/t,f.y=S/(e.length-1),a.push(f.x,f.y);let E=c[3*S+0]*x,A=c[3*S+1],M=c[3*S+0]*w;l.push(E,A,M)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let x=b+y*e.length,w=x,S=x+e.length,E=x+e.length+1,A=x+1;r.push(w,S,A),r.push(E,A,S)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("uv",new Bt(a,2)),this.setAttribute("normal",new Bt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Gs=class i extends ia{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Un=class i extends cn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let b=0;b<l;b++){let x=b*u-r;g.push(x,-y,0),v.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let b=y+l*p,x=y+l*(p+1),w=y+1+l*(p+1),S=y+1+l*p;d.push(b,x,S),d.push(x,w,S)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zi=class i extends cn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new te,f=new te,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],b=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let S=w/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(S+x,1-b),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let b=h[p][y+1],x=h[p][y],w=h[p+1][y],S=h[p+1][y+1];(p!==0||o>0)&&d.push(b,x,S),(p!==n-1||c<Math.PI)&&d.push(x,w,S)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ji=class i extends cn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new te,u=new te,f=new te;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var gn=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sa=class extends gn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},co=class extends hi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pt(16777215),this.specular=new Pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ui=class extends hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ul=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ja(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function C0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var mr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dl=class extends mr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yh:r=e,a=2*t-n;break;case vh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yh:o=e,c=2*n-t;break;case vh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*v+.5*g,x=d*m-d*v;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+y*o[l+w]+b*o[c+w]+x*o[u+w];return r}},pl=class extends mr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},ml=class extends mr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ci=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ja(t,this.TimeBufferType),this.values=ja(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ja(e.times,Array),values:ja(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qo:t=this.InterpolantFactoryMethodDiscrete;break;case nl:t=this.InterpolantFactoryMethodLinear;break;case Ka:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&C0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ka,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=nl;var Hs=class extends Ci{constructor(e,t,n){super(e,t,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=qo;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}};gl.prototype.ValueTypeName="color";var xl=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}};xl.prototype.ValueTypeName="number";var yl=class extends mr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ra=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends Ci{constructor(e,t,n){super(e,t,n)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=qo;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}};vl.prototype.ValueTypeName="vector";var $a={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},_l=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sd=new _l,ho=class{constructor(e){this.manager=e!==void 0?e:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=new WeakMap,bl=class extends ho{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$a.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Zr.get(o);u===void 0&&(u=[],Zr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Kr("img");function c(){h(),t&&t(this);let u=Zr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Zr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),$a.remove(`image:${e}`);let f=Zr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Zr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$a.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var oa=class extends ho{constructor(e){super(e)}load(e,t,n,s){let r=new li,o=new bl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},uo=class extends In{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fo=class extends uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},mh=new $t,cf=new te,hf=new te,Ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ro,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(cf),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var uf=new $t,Xo=new te,gh=new te,wh=class extends Ml{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new rn(2,1,1,1),new rn(0,1,1,1),new rn(3,1,1,1),new rn(1,1,1,1),new rn(3,0,1,1),new rn(1,0,1,1)],this._cubeDirections=[new te(1,0,0),new te(-1,0,0),new te(0,0,1),new te(0,0,-1),new te(0,1,0),new te(0,-1,0)],this._cubeUps=[new te(0,1,0),new te(0,1,0),new te(0,1,0),new te(0,1,0),new te(0,0,1),new te(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Xo),gh.copy(n.position),gh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gh),n.updateMatrixWorld(),s.makeTranslation(-Xo.x,-Xo.y,-Xo.z),uf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uf,n.coordinateSystem,n.reversedDepth)}},Ui=class extends uo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gr=class extends $o{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sh=class extends Ml{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wl=class extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Xh="\\[\\]\\.:\\/",R0=new RegExp("["+Xh+"]","g"),qh="[^"+Xh+"]",I0="[^"+Xh.replace("\\.","")+"]",P0=/((?:WC+[\/:])*)/.source.replace("WC",qh),L0=/(WCOD+)?/.source.replace("WCOD",I0),D0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),F0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),U0=new RegExp("^"+P0+L0+D0+F0+"$"),k0=["material","materials","bones","map"],Th=class{constructor(e,t,n){let s=n||vn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(R0,"")}static parseTrackName(e){let t=U0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=Th;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rv=new Float32Array(1);var ff=new $t,aa=class{constructor(e,t,n=0,s=1/0){this.ray=new cr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new to,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ff.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ff),this}intersectObject(e,t=!0,n=[]){return Eh(e,this,n,t),n.sort(df),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Eh(e[s],this,n,t);return n.sort(df),n}};function df(i,e){return i.distance-e.distance}function Eh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Eh(r[o],e,t,!0)}}function Yh(i,e,t,n){let s=N0(n);switch(t){case kh:return i*e;case zl:return i*e/s.components*s.byteLength;case Bl:return i*e/s.components*s.byteLength;case zh:return i*e*2/s.components*s.byteLength;case Ol:return i*e*2/s.components*s.byteLength;case Nh:return i*e*3/s.components*s.byteLength;case ki:return i*e*4/s.components*s.byteLength;case Vl:return i*e*4/s.components*s.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Xl:return Math.max(i,16)*Math.max(e,8)/4;case Gl:case Wl:return Math.max(i,8)*Math.max(e,8)/2;case ql:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cc:case hc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N0(i){switch(i){case vi:case Lh:return{byteLength:1,components:1};case mo:case Dh:case Ms:return{byteLength:2,components:1};case kl:case Nl:return{byteLength:2,components:4};case Xs:case Ul:case $i:return{byteLength:4,components:1};case Fh:case Uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function B0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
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
#endif`,G0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q0=`#ifdef USE_AOMAP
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
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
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
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q0=`#ifdef USE_IRIDESCENCE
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
#endif`,ep=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Np=`PhysicalMaterial material;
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
#endif`,zp=`struct PhysicalMaterial {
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
}`,Bp=`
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,ug=`#define TOON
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
}`,fg=`#define TOON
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
}`,dg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:O0,alphahash_pars_fragment:V0,alphamap_fragment:G0,alphamap_pars_fragment:H0,alphatest_fragment:W0,alphatest_pars_fragment:X0,aomap_fragment:q0,aomap_pars_fragment:Y0,batching_pars_vertex:Z0,batching_vertex:J0,begin_vertex:j0,beginnormal_vertex:K0,bsdfs:$0,iridescence_fragment:Q0,bumpmap_pars_fragment:ep,clipping_planes_fragment:tp,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:op,color_pars_vertex:ap,color_vertex:lp,common:cp,cube_uv_reflection_fragment:hp,defaultnormal_vertex:up,displacementmap_pars_vertex:fp,displacementmap_vertex:dp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:xp,envmap_fragment:yp,envmap_common_pars_fragment:vp,envmap_pars_fragment:_p,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Lp,envmap_vertex:Mp,fog_vertex:wp,fog_pars_vertex:Sp,fog_fragment:Tp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Cp,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Pp,lights_toon_fragment:Dp,lights_toon_pars_fragment:Fp,lights_phong_fragment:Up,lights_phong_pars_fragment:kp,lights_physical_fragment:Np,lights_physical_pars_fragment:zp,lights_fragment_begin:Bp,lights_fragment_maps:Op,lights_fragment_end:Vp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:Zp,map_particle_pars_fragment:Jp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:$p,morphcolor_vertex:Qp,morphnormal_vertex:em,morphtarget_pars_vertex:tm,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:om,normal_vertex:am,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:fm,opaque_fragment:dm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:xm,dithering_pars_fragment:ym,roughnessmap_fragment:vm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:bm,shadowmap_pars_vertex:Mm,shadowmap_vertex:wm,shadowmask_pars_fragment:Sm,skinbase_vertex:Tm,skinning_pars_vertex:Em,skinning_vertex:Am,skinnormal_vertex:Cm,specularmap_fragment:Rm,specularmap_pars_fragment:Im,tonemapping_fragment:Pm,tonemapping_pars_fragment:Lm,transmission_fragment:Dm,transmission_pars_fragment:Fm,uv_pars_fragment:Um,uv_pars_vertex:km,uv_vertex:Nm,worldpos_vertex:zm,background_vert:Bm,background_frag:Om,backgroundCube_vert:Vm,backgroundCube_frag:Gm,cube_vert:Hm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distanceRGBA_vert:Ym,distanceRGBA_frag:Zm,equirect_vert:Jm,equirect_frag:jm,linedashed_vert:Km,linedashed_frag:$m,meshbasic_vert:Qm,meshbasic_frag:eg,meshlambert_vert:tg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:og,meshphong_vert:ag,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:fg,points_vert:dg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:xg,sprite_frag:yg},Ke={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},ss={basic:{uniforms:ti([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:ti([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:ti([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:ti([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:ti([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:ti([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:ti([Ke.points,Ke.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:ti([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:ti([Ke.common,Ke.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:ti([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:ti([Ke.sprite,Ke.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:ti([Ke.common,Ke.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:ti([Ke.lights,Ke.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};ss.physical={uniforms:ti([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var gc={r:0,b:0,g:0},_r=new An,vg=new $t;function _g(i,e,t,n,s,r,o){let a=new Pt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function v(b){let x=!1,w=g(b);w===null?p(a,c):w&&w.isColor&&(p(w,1),x=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,x){let w=g(x);w&&(w.isCubeTexture||w.mapping===ca)?(h===void 0&&(h=new Mn(new Bs(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:vr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_r.copy(x.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(_r)),h.material.toneMapped=tn.getTransfer(w.colorSpace)!==hn,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Mn(new Un(2,2),new Vn({name:"BackgroundMaterial",uniforms:vr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=tn.getTransfer(w.colorSpace)!==hn,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,x){b.getRGB(gc,Hh(i)),n.buffers.color.setClear(gc.r,gc.g,gc.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:v,addToRenderList:m,dispose:y}}function bg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,T,C,R,P){let k=!1,O=u(R,C,T);r!==O&&(r=O,l(r.object)),k=d(_,R,C,P),k&&g(_,R,C,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,x(_,T,C,R),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,T,C){let R=C.wireframe===!0,P=n[_.id];P===void 0&&(P={},n[_.id]=P);let k=P[T.id];k===void 0&&(k={},P[T.id]=k);let O=k[R];return O===void 0&&(O=f(c()),k[R]=O),O}function f(_){let T=[],C=[],R=[];for(let P=0;P<t;P++)T[P]=0,C[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:C,attributeDivisors:R,object:_,attributes:{},index:null}}function d(_,T,C,R){let P=r.attributes,k=T.attributes,O=0,G=C.getAttributes();for(let N in G)if(G[N].location>=0){let H=P[N],Z=k[N];if(Z===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),H===void 0||H.attribute!==Z||Z&&H.data!==Z.data)return!0;O++}return r.attributesNum!==O||r.index!==R}function g(_,T,C,R){let P={},k=T.attributes,O=0,G=C.getAttributes();for(let N in G)if(G[N].location>=0){let H=k[N];H===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(H=_.instanceColor));let Z={};Z.attribute=H,H&&H.data&&(Z.data=H.data),P[N]=Z,O++}r.attributes=P,r.attributesNum=O,r.index=R}function v(){let _=r.newAttributes;for(let T=0,C=_.length;T<C;T++)_[T]=0}function m(_){p(_,0)}function p(_,T){let C=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;C[_]=1,R[_]===0&&(i.enableVertexAttribArray(_),R[_]=1),P[_]!==T&&(i.vertexAttribDivisor(_,T),P[_]=T)}function y(){let _=r.newAttributes,T=r.enabledAttributes;for(let C=0,R=T.length;C<R;C++)T[C]!==_[C]&&(i.disableVertexAttribArray(C),T[C]=0)}function b(_,T,C,R,P,k,O){O===!0?i.vertexAttribIPointer(_,T,C,P,k):i.vertexAttribPointer(_,T,C,R,P,k)}function x(_,T,C,R){v();let P=R.attributes,k=C.getAttributes(),O=T.defaultAttributeValues;for(let G in k){let N=k[G];if(N.location>=0){let D=P[G];if(D===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(D=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(D=_.instanceColor)),D!==void 0){let H=D.normalized,Z=D.itemSize,J=e.get(D);if(J===void 0)continue;let q=J.buffer,j=J.type,le=J.bytesPerElement,W=j===i.INT||j===i.UNSIGNED_INT||D.gpuType===Ul;if(D.isInterleavedBufferAttribute){let K=D.data,Y=K.stride,Q=D.offset;if(K.isInstancedInterleavedBuffer){for(let ge=0;ge<N.locationSize;ge++)p(N.location+ge,K.meshPerAttribute);_.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ge=0;ge<N.locationSize;ge++)m(N.location+ge);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ge=0;ge<N.locationSize;ge++)b(N.location+ge,Z/N.locationSize,j,H,Y*le,(Q+Z/N.locationSize*ge)*le,W)}else{if(D.isInstancedBufferAttribute){for(let K=0;K<N.locationSize;K++)p(N.location+K,D.meshPerAttribute);_.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let K=0;K<N.locationSize;K++)m(N.location+K);i.bindBuffer(i.ARRAY_BUFFER,q);for(let K=0;K<N.locationSize;K++)b(N.location+K,Z/N.locationSize,j,H,Z*le,Z/N.locationSize*K*le,W)}}else if(O!==void 0){let H=O[G];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(N.location,H);break;case 3:i.vertexAttrib3fv(N.location,H);break;case 4:i.vertexAttrib4fv(N.location,H);break;default:i.vertexAttrib1fv(N.location,H)}}}}y()}function w(){A();for(let _ in n){let T=n[_];for(let C in T){let R=T[C];for(let P in R)h(R[P].object),delete R[P];delete T[C]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let C in T){let R=T[C];for(let P in R)h(R[P].object),delete R[P];delete T[C]}delete n[_.id]}function E(_){for(let T in n){let C=n[T];if(C[_.id]===void 0)continue;let R=C[_.id];for(let P in R)h(R[P].object),delete R[P];delete C[_.id]}}function A(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Mg(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function wg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==ki&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===Ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==vi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==$i&&!A)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:w,maxSamples:S}}function Sg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Di,a=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,b=y*4,x=p.clippingState||null;c.value=x,x=h(g,f,b,d);for(let w=0;w!==b;++w)x[w]=t[w];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,x=d;b!==v;++b,x+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Tg(i){let e=new WeakMap;function t(o,a){return a===Ll?o.mapping=xr:a===Dl&&(o.mapping=yr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ll||a===Dl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new al(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vo=4,rd=[.125,.215,.35,.446,.526,.582],wr=20,Zh=new gr,od=new Pt,Jh=null,jh=0,Kh=0,$h=!1,Mr=(1+Math.sqrt(5))/2,yo=1/Mr,ad=[new te(-Mr,yo,0),new te(Mr,yo,0),new te(-yo,0,Mr),new te(yo,0,Mr),new te(0,Mr,-yo),new te(0,Mr,yo),new te(-1,1,-1),new te(1,1,-1),new te(-1,1,1),new te(1,1,1)],Eg=new te,vc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Eg}=r;Jh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),$h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jh,jh,Kh),this._renderer.xr.enabled=$h,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xr||e.mapping===yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),$h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:Ms,format:ki,colorSpace:lr,depthBuffer:!1},s=ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ag(r)),this._blurMaterial=Cg(r,e,t)}return s}_compileMaterial(e){let t=new Mn(this._lodPlanes[0],e);this._renderer.compile(t,Zh)}_sceneToCubeUV(e,t,n,s,r){let c=new Yn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(od),u.toneMapping=bs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new yt({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),m=new Mn(new Bs,v),p=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,p=!0):(v.color.copy(od),p=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):x===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let w=this._cubeSize;xc(s,x*w,b>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===xr||e.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Mn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;xc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Zh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ad[(s-r-1)%ad.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Mn(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*wr-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):wr;m>wr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wr}`);let p=[],y=0;for(let E=0;E<wr;++E){let A=E/v,M=Math.exp(-A*A/2);p.push(M),E===0?y+=M:E<m&&(y+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let x=this._sizeLods[s],w=3*x*(s>b-vo?s-b+vo:0),S=4*(this._cubeSize-x);xc(t,w,S,3*x,2*x),c.setRenderTarget(t),c.render(u,Zh)}};function Ag(i){let e=[],t=[],n=[],s=i,r=i-vo+1+rd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-vo?c=rd[o-i+vo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),b=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,A=S>2?0:-1,M=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];y.set(M,v*g*S),b.set(f,m*g*S);let _=[S,S,S,S,S,S];x.set(_,p*g*S)}let w=new cn;w.setAttribute("position",new Zn(y,v)),w.setAttribute("uv",new Zn(b,m)),w.setAttribute("faceIndex",new Zn(x,p)),e.push(w),s>vo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ld(i,e,t){let n=new ci(i,e,t);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Cg(i,e,t){let n=new Float32Array(wr),s=new te(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:wr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lu(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function cd(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lu(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function hd(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function lu(){return`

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
	`}function Rg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ll||c===Dl,h=c===xr||c===yr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new vc(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new vc(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Pg(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let y=d.array;v=d.version;for(let b=0,x=y.length;b<x;b+=3){let w=y[b+0],S=y[b+1],E=y[b+2];f.push(w,S,S,E,E,w)}}else if(g!==void 0){let y=g.array;v=g.version;for(let b=0,x=y.length/3-1;b<x;b+=3){let w=b+0,S=b+1,E=b+2;f.push(w,S,S,E,E,w)}}else return;let m=new(Gh(f)?Ko:jo)(f,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Lg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fg(i,e,t){let n=new WeakMap,s=new rn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let x=a.attributes.position.count*b,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*w*4*u),E=new Jo(S,x,w,u);E.type=$i,E.needsUpdate=!0;let A=b*4;for(let _=0;_<u;_++){let T=m[_],C=p[_],R=y[_],P=x*w*4*_;for(let k=0;k<T.count;k++){let O=k*A;d===!0&&(s.fromBufferAttribute(T,k),S[P+O+0]=s.x,S[P+O+1]=s.y,S[P+O+2]=s.z,S[P+O+3]=0),g===!0&&(s.fromBufferAttribute(C,k),S[P+O+4]=s.x,S[P+O+5]=s.y,S[P+O+6]=s.z,S[P+O+7]=0),v===!0&&(s.fromBufferAttribute(R,k),S[P+O+8]=s.x,S[P+O+9]=s.y,S[P+O+10]=s.z,S[P+O+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Et(x,w)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ug(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Rd=new li,ud=new fr(1,1),Id=new Jo,Pd=new eo,Ld=new Qo,fd=[],dd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fd[s];if(r===void 0&&(r=new Float32Array(s),fd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bc(i,e){let t=dd[e];t===void 0&&(t=new Int32Array(e),dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;i.uniform2fv(this.addr,e),Hn(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gn(t,e))return;i.uniform3fv(this.addr,e),Hn(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;i.uniform4fv(this.addr,e),Hn(t,e)}}function Og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Hn(t,e)}else{if(Gn(t,n))return;gd.set(n),i.uniformMatrix2fv(this.addr,!1,gd),Hn(t,n)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Hn(t,e)}else{if(Gn(t,n))return;md.set(n),i.uniformMatrix3fv(this.addr,!1,md),Hn(t,n)}}function Gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Hn(t,e)}else{if(Gn(t,n))return;pd.set(n),i.uniformMatrix4fv(this.addr,!1,pd),Hn(t,n)}}function Hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;i.uniform2iv(this.addr,e),Hn(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;i.uniform3iv(this.addr,e),Hn(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;i.uniform4iv(this.addr,e),Hn(t,e)}}function Yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;i.uniform2uiv(this.addr,e),Hn(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;i.uniform3uiv(this.addr,e),Hn(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;i.uniform4uiv(this.addr,e),Hn(t,e)}}function Kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ud.compareFunction=Bh,r=ud):r=Rd,t.setTexture2D(e||r,s)}function $g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Pd,s)}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ld,s)}function e1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Id,s)}function t1(i){switch(i){case 5126:return kg;case 35664:return Ng;case 35665:return zg;case 35666:return Bg;case 35674:return Og;case 35675:return Vg;case 35676:return Gg;case 5124:case 35670:return Hg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return Zg;case 36295:return Jg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return e1}}function n1(i,e){i.uniform1fv(this.addr,e)}function i1(i,e){let t=bo(e,this.size,2);i.uniform2fv(this.addr,t)}function s1(i,e){let t=bo(e,this.size,3);i.uniform3fv(this.addr,t)}function r1(i,e){let t=bo(e,this.size,4);i.uniform4fv(this.addr,t)}function o1(i,e){let t=bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function a1(i,e){let t=bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function l1(i,e){let t=bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function c1(i,e){i.uniform1iv(this.addr,e)}function h1(i,e){i.uniform2iv(this.addr,e)}function u1(i,e){i.uniform3iv(this.addr,e)}function f1(i,e){i.uniform4iv(this.addr,e)}function d1(i,e){i.uniform1uiv(this.addr,e)}function p1(i,e){i.uniform2uiv(this.addr,e)}function m1(i,e){i.uniform3uiv(this.addr,e)}function g1(i,e){i.uniform4uiv(this.addr,e)}function x1(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Rd,r[o])}function y1(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pd,r[o])}function v1(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ld,r[o])}function _1(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);Gn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Id,r[o])}function b1(i){switch(i){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return r1;case 35674:return o1;case 35675:return a1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return h1;case 35668:case 35672:return u1;case 35669:case 35673:return f1;case 5125:return d1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return _1}}var eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=t1(t.type)}},tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b1(t.type)}},nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Qh=/(\w+)(\])?(\[|\.)?/g;function xd(i,e){i.seq.push(e),i.map[e.id]=e}function M1(i,e,t){let n=i.name,s=n.length;for(Qh.lastIndex=0;;){let r=Qh.exec(n),o=Qh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){xd(t,l===void 0?new eu(a,i,e):new tu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new nu(a),xd(t,u)),t=u}}}var _o=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);M1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function yd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var w1=37297,S1=0;function T1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vd=new Ot;function E1(i){tn._getMatrix(vd,tn.workingColorSpace,i);let e=`mat3( ${vd.elements.map(t=>t.toFixed(4))} )`;switch(tn.getTransfer(i)){case Yo:return[e,"LinearTransferOETF"];case hn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _d(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+T1(i.getShaderSource(e),a)}else return r}function A1(i,e){let t=E1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function C1(i,e){let t;switch(e){case kf:t="Linear";break;case Nf:t="Reinhard";break;case zf:t="Cineon";break;case Bf:t="ACESFilmic";break;case Vf:t="AgX";break;case Gf:t="Neutral";break;case Of:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yc=new te;function R1(){tn.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function P1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function xa(i){return i!==""}function bd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Md(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var D1=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(i){return i.replace(D1,U1)}var F1=new Map;function U1(i,e){let t=Ht[e];if(t===void 0){let n=F1.get(e);if(n!==void 0)t=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return iu(t)}var k1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(i){return i.replace(k1,N1)}function N1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function z1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ch?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===is&&(e="SHADOWMAP_TYPE_VSM"),e}function B1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case yr:e="ENVMAP_TYPE_CUBE";break;case ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===yr&&(e="ENVMAP_MODE_REFRACTION"),e}function V1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case la:e="ENVMAP_BLENDING_MULTIPLY";break;case Ff:e="ENVMAP_BLENDING_MIX";break;case Uf:e="ENVMAP_BLENDING_ADD";break}return e}function G1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function H1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=z1(t),l=B1(t),h=O1(t),u=V1(t),f=G1(t),d=I1(t),g=P1(r),v=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(m=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bs?"#define TONE_MAPPING":"",t.toneMapping!==bs?Ht.tonemapping_pars_fragment:"",t.toneMapping!==bs?C1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,A1("linearToOutputTexel",t.outputColorSpace),R1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),o=iu(o),o=bd(o,t),o=Md(o,t),a=iu(a),a=bd(a,t),a=Md(a,t),o=wd(o),a=wd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+m+o,x=y+p+a,w=yd(s,s.VERTEX_SHADER,b),S=yd(s,s.FRAGMENT_SHADER,x);s.attachShader(v,w),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(v)||"",R=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(S)||"",k=C.trim(),O=R.trim(),G=P.trim(),N=!0,D=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,S);else{let H=_d(s,w,"vertex"),Z=_d(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+H+`
`+Z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||G==="")&&(D=!1);D&&(T.diagnostics={runnable:N,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(w),s.deleteShader(S),A=new _o(s,v),M=L1(s,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,w1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}var W1=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ru(e),t.set(e,n)),n}},ru=class{constructor(e){this.id=W1++,this.code=e,this.usedTimes=0}};function X1(i,e,t,n,s,r,o){let a=new to,c=new su,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,_,T,C,R){let P=C.fog,k=R.geometry,O=M.isMeshStandardMaterial?C.environment:null,G=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),N=G&&G.mapping===ca?G.image.height:null,D=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let H=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Z=H!==void 0?H.length:0,J=0;k.morphAttributes.position!==void 0&&(J=1),k.morphAttributes.normal!==void 0&&(J=2),k.morphAttributes.color!==void 0&&(J=3);let q,j,le,W;if(D){let Qt=ss[D];q=Qt.vertexShader,j=Qt.fragmentShader}else q=M.vertexShader,j=M.fragmentShader,c.update(M),le=c.getVertexShaderID(M),W=c.getFragmentShaderID(M);let K=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),Q=R.isInstancedMesh===!0,ge=R.isBatchedMesh===!0,Se=!!M.map,Te=!!M.matcap,L=!!G,X=!!M.aoMap,re=!!M.lightMap,ue=!!M.bumpMap,xe=!!M.normalMap,De=!!M.displacementMap,me=!!M.emissiveMap,Ae=!!M.metalnessMap,Ie=!!M.roughnessMap,nt=M.anisotropy>0,z=M.clearcoat>0,I=M.dispersion>0,ee=M.iridescence>0,pe=M.sheen>0,Ee=M.transmission>0,Me=nt&&!!M.anisotropyMap,rt=z&&!!M.clearcoatMap,ze=z&&!!M.clearcoatNormalMap,ot=z&&!!M.clearcoatRoughnessMap,mt=ee&&!!M.iridescenceMap,Be=ee&&!!M.iridescenceThicknessMap,Xe=pe&&!!M.sheenColorMap,_t=pe&&!!M.sheenRoughnessMap,ut=!!M.specularMap,Ze=!!M.specularColorMap,Ut=!!M.specularIntensityMap,$=Ee&&!!M.transmissionMap,Oe=Ee&&!!M.thicknessMap,We=!!M.gradientMap,at=!!M.alphaMap,ke=M.alphaTest>0,Pe=!!M.alphaHash,ft=!!M.extensions,Lt=bs;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Lt=i.toneMapping);let fn={shaderID:D,shaderType:M.type,shaderName:M.name,vertexShader:q,fragmentShader:j,defines:M.defines,customVertexShaderID:le,customFragmentShaderID:W,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ge,batchingColor:ge&&R._colorsTexture!==null,instancing:Q,instancingColor:Q&&R.instanceColor!==null,instancingMorph:Q&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:lr,alphaToCoverage:!!M.alphaToCoverage,map:Se,matcap:Te,envMap:L,envMapMode:L&&G.mapping,envMapCubeUVHeight:N,aoMap:X,lightMap:re,bumpMap:ue,normalMap:xe,displacementMap:f&&De,emissiveMap:me,normalMapObjectSpace:xe&&M.normalMapType===qf,normalMapTangentSpace:xe&&M.normalMapType===ma,metalnessMap:Ae,roughnessMap:Ie,anisotropy:nt,anisotropyMap:Me,clearcoat:z,clearcoatMap:rt,clearcoatNormalMap:ze,clearcoatRoughnessMap:ot,dispersion:I,iridescence:ee,iridescenceMap:mt,iridescenceThicknessMap:Be,sheen:pe,sheenColorMap:Xe,sheenRoughnessMap:_t,specularMap:ut,specularColorMap:Ze,specularIntensityMap:Ut,transmission:Ee,transmissionMap:$,thicknessMap:Oe,gradientMap:We,opaque:M.transparent===!1&&M.blending===rr&&M.alphaToCoverage===!1,alphaMap:at,alphaTest:ke,alphaHash:Pe,combine:M.combine,mapUv:Se&&v(M.map.channel),aoMapUv:X&&v(M.aoMap.channel),lightMapUv:re&&v(M.lightMap.channel),bumpMapUv:ue&&v(M.bumpMap.channel),normalMapUv:xe&&v(M.normalMap.channel),displacementMapUv:De&&v(M.displacementMap.channel),emissiveMapUv:me&&v(M.emissiveMap.channel),metalnessMapUv:Ae&&v(M.metalnessMap.channel),roughnessMapUv:Ie&&v(M.roughnessMap.channel),anisotropyMapUv:Me&&v(M.anisotropyMap.channel),clearcoatMapUv:rt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ze&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(M.sheenRoughnessMap.channel),specularMapUv:ut&&v(M.specularMap.channel),specularColorMapUv:Ze&&v(M.specularColorMap.channel),specularIntensityMapUv:Ut&&v(M.specularIntensityMap.channel),transmissionMapUv:$&&v(M.transmissionMap.channel),thicknessMapUv:Oe&&v(M.thicknessMap.channel),alphaMapUv:at&&v(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(xe||nt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!k.attributes.uv&&(Se||at),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:R.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:J,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:Se&&M.map.isVideoTexture===!0&&tn.getTransfer(M.map.colorSpace)===hn,decodeVideoTextureEmissive:me&&M.emissiveMap.isVideoTexture===!0&&tn.getTransfer(M.emissiveMap.colorSpace)===hn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xn,flipSided:M.side===Jn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ft&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&M.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return fn.vertexUv1s=l.has(1),fn.vertexUv2s=l.has(2),fn.vertexUv3s=l.has(3),l.clear(),fn}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)_.push(T),_.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(y(_,M),b(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function y(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function b(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let _=g[M.type],T;if(_){let C=ss[_];T=id.clone(C.uniforms)}else T=M.uniforms;return T}function w(M,_){let T;for(let C=0,R=h.length;C<R;C++){let P=h[C];if(P.cacheKey===_){T=P,++T.usedTimes;break}}return T===void 0&&(T=new H1(i,_,M,r),h.push(T)),T}function S(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:A}}function q1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Y1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ed(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Y1),n.length>1&&n.sort(f||Td),s.length>1&&s.sort(f||Td)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Z1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ed,i.set(n,[o])):s>=r.length?(o=new Ed,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function J1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new te,color:new Pt};break;case"SpotLight":t={position:new te,direction:new te,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":t={color:new Pt,position:new te,halfWidth:new te,halfHeight:new te};break}return i[e.id]=t,t}}}function j1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var K1=0;function $1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Q1(i){let e=new J1,t=j1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new te);let s=new te,r=new $t,o=new $t;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,b=0,x=0,w=0,S=0,E=0;l.sort($1);for(let M=0,_=l.length;M<_;M++){let T=l[M],C=T.color,R=T.intensity,P=T.distance,k=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=C.r*R,u+=C.g*R,f+=C.b*R;else if(T.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(T.sh.coefficients[O],R);E++}else if(T.isDirectionalLight){let O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,N=t.get(T);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=T.shadow.matrix,y++}n.directional[d]=O,d++}else if(T.isSpotLight){let O=e.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(C).multiplyScalar(R),O.distance=P,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,n.spot[v]=O;let G=T.shadow;if(T.map&&(n.spotLightMap[w]=T.map,w++,G.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[v]=G.matrix,T.castShadow){let N=t.get(T);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=k,x++}v++}else if(T.isRectAreaLight){let O=e.get(T);O.color.copy(C).multiplyScalar(R),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=O,m++}else if(T.isPointLight){let O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){let G=T.shadow,N=t.get(T);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,N.shadowCameraNear=G.camera.near,N.shadowCameraFar=G.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=T.shadow.matrix,b++}n.point[g]=O,g++}else if(T.isHemisphereLight){let O=e.get(T);O.skyColor.copy(T.color).multiplyScalar(R),O.groundColor.copy(T.groundColor).multiplyScalar(R),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==w||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=w,A.numLightProbes=E,n.version=K1++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let b=l[p];if(b.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(b.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Ad(i){let e=new Q1(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ex(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ad(i),e.set(s,[a])):r>=o.length?(a=new Ad(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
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
}`;function ix(i,e,t){let n=new ro,s=new Et,r=new Et,o=new rn,a=new ul({depthPacking:Xf}),c=new fl,l={},h=t.maxTextureSize,u={[xs]:Jn,[Jn]:xs,[xn]:xn},f=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:tx,fragmentShader:nx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new cn;g.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Mn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let p=this.type;this.render=function(S,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),C=i.state;C.setBlending(_s),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=p!==is&&this.type===is,P=p===is&&this.type!==is;for(let k=0,O=S.length;k<O;k++){let G=S[k],N=G.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let D=N.getFrameExtents();if(s.multiply(D),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,N.mapSize.y=r.y)),N.map===null||R===!0||P===!0){let Z=this.type!==is?{minFilter:yi,magFilter:yi}:{};N.map!==null&&N.map.dispose(),N.map=new ci(s.x,s.y,Z),N.map.texture.name=G.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let H=N.getViewportCount();for(let Z=0;Z<H;Z++){let J=N.getViewport(Z);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),C.viewport(o),N.updateMatrices(G,Z),n=N.getFrustum(),x(E,A,N.camera,G,this.type)}N.isPointLightShadow!==!0&&this.type===is&&y(N,A),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,T)};function y(S,E){let A=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ci(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,A,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,A,d,v,null)}function b(S,E,A,M){let _=null,T=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)_=T;else if(_=A.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let C=_.uuid,R=E.uuid,P=l[C];P===void 0&&(P={},l[C]=P);let k=P[R];k===void 0&&(k=_.clone(),P[R]=k,E.addEventListener("dispose",w)),_=k}if(_.visible=E.visible,_.wireframe=E.wireframe,M===is?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let C=i.properties.get(_);C.light=A}return _}function x(S,E,A,M,_){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===is)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let R=e.update(S),P=S.material;if(Array.isArray(P)){let k=R.groups;for(let O=0,G=k.length;O<G;O++){let N=k[O],D=P[N.materialIndex];if(D&&D.visible){let H=b(S,D,M,_);S.onBeforeShadow(i,S,E,A,R,H,N),i.renderBufferDirect(A,null,R,H,S,N),S.onAfterShadow(i,S,E,A,R,H,N)}}}else if(P.visible){let k=b(S,P,M,_);S.onBeforeShadow(i,S,E,A,R,k,null),i.renderBufferDirect(A,null,R,k,S,null),S.onAfterShadow(i,S,E,A,R,k,null)}}let C=S.children;for(let R=0,P=C.length;R<P;R++)x(C[R],E,A,M,_)}function w(S){S.target.removeEventListener("dispose",w);for(let A in l){let M=l[A],_=S.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var sx={[Tl]:El,[Al]:Il,[Cl]:Pl,[or]:Rl,[El]:Tl,[Il]:Al,[Pl]:Cl,[Rl]:or};function rx(i,e){function t(){let $=!1,Oe=new rn,We=null,at=new rn(0,0,0,0);return{setMask:function(ke){We!==ke&&!$&&(i.colorMask(ke,ke,ke,ke),We=ke)},setLocked:function(ke){$=ke},setClear:function(ke,Pe,ft,Lt,fn){fn===!0&&(ke*=Lt,Pe*=Lt,ft*=Lt),Oe.set(ke,Pe,ft,Lt),at.equals(Oe)===!1&&(i.clearColor(ke,Pe,ft,Lt),at.copy(Oe))},reset:function(){$=!1,We=null,at.set(-1,0,0,0)}}}function n(){let $=!1,Oe=!1,We=null,at=null,ke=null;return{setReversed:function(Pe){if(Oe!==Pe){let ft=e.get("EXT_clip_control");Pe?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT),Oe=Pe;let Lt=ke;ke=null,this.setClear(Lt)}},getReversed:function(){return Oe},setTest:function(Pe){Pe?K(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(Pe){We!==Pe&&!$&&(i.depthMask(Pe),We=Pe)},setFunc:function(Pe){if(Oe&&(Pe=sx[Pe]),at!==Pe){switch(Pe){case Tl:i.depthFunc(i.NEVER);break;case El:i.depthFunc(i.ALWAYS);break;case Al:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Cl:i.depthFunc(i.EQUAL);break;case Rl:i.depthFunc(i.GEQUAL);break;case Il:i.depthFunc(i.GREATER);break;case Pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=Pe}},setLocked:function(Pe){$=Pe},setClear:function(Pe){ke!==Pe&&(Oe&&(Pe=1-Pe),i.clearDepth(Pe),ke=Pe)},reset:function(){$=!1,We=null,at=null,ke=null,Oe=!1}}}function s(){let $=!1,Oe=null,We=null,at=null,ke=null,Pe=null,ft=null,Lt=null,fn=null;return{setTest:function(Qt){$||(Qt?K(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(Qt){Oe!==Qt&&!$&&(i.stencilMask(Qt),Oe=Qt)},setFunc:function(Qt,Hi,Mi){(We!==Qt||at!==Hi||ke!==Mi)&&(i.stencilFunc(Qt,Hi,Mi),We=Qt,at=Hi,ke=Mi)},setOp:function(Qt,Hi,Mi){(Pe!==Qt||ft!==Hi||Lt!==Mi)&&(i.stencilOp(Qt,Hi,Mi),Pe=Qt,ft=Hi,Lt=Mi)},setLocked:function(Qt){$=Qt},setClear:function(Qt){fn!==Qt&&(i.clearStencil(Qt),fn=Qt)},reset:function(){$=!1,Oe=null,We=null,at=null,ke=null,Pe=null,ft=null,Lt=null,fn=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,b=null,x=null,w=null,S=null,E=new Pt(0,0,0),A=0,M=!1,_=null,T=null,C=null,R=null,P=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=G>=1):N.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=G>=2);let D=null,H={},Z=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),q=new rn().fromArray(Z),j=new rn().fromArray(J);function le($,Oe,We,at){let ke=new Uint8Array(4),Pe=i.createTexture();i.bindTexture($,Pe),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<We;ft++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Oe,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,ke):i.texImage2D(Oe+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ke);return Pe}let W={};W[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(or),ue(!1),xe(Ah),K(i.CULL_FACE),X(_s);function K($){h[$]!==!0&&(i.enable($),h[$]=!0)}function Y($){h[$]!==!1&&(i.disable($),h[$]=!1)}function Q($,Oe){return u[$]!==Oe?(i.bindFramebuffer($,Oe),u[$]=Oe,$===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Oe),$===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Oe),!0):!1}function ge($,Oe){let We=d,at=!1;if($){We=f.get(Oe),We===void 0&&(We=[],f.set(Oe,We));let ke=$.textures;if(We.length!==ke.length||We[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,ft=ke.length;Pe<ft;Pe++)We[Pe]=i.COLOR_ATTACHMENT0+Pe;We.length=ke.length,at=!0}}else We[0]!==i.BACK&&(We[0]=i.BACK,at=!0);at&&i.drawBuffers(We)}function Se($){return g!==$?(i.useProgram($),g=$,!0):!1}let Te={[zs]:i.FUNC_ADD,[xf]:i.FUNC_SUBTRACT,[yf]:i.FUNC_REVERSE_SUBTRACT};Te[vf]=i.MIN,Te[_f]=i.MAX;let L={[bf]:i.ZERO,[Mf]:i.ONE,[wf]:i.SRC_COLOR,[Qa]:i.SRC_ALPHA,[Rf]:i.SRC_ALPHA_SATURATE,[Af]:i.DST_COLOR,[Tf]:i.DST_ALPHA,[Sf]:i.ONE_MINUS_SRC_COLOR,[el]:i.ONE_MINUS_SRC_ALPHA,[Cf]:i.ONE_MINUS_DST_COLOR,[Ef]:i.ONE_MINUS_DST_ALPHA,[If]:i.CONSTANT_COLOR,[Pf]:i.ONE_MINUS_CONSTANT_COLOR,[Lf]:i.CONSTANT_ALPHA,[Df]:i.ONE_MINUS_CONSTANT_ALPHA};function X($,Oe,We,at,ke,Pe,ft,Lt,fn,Qt){if($===_s){v===!0&&(Y(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),$!==gf){if($!==m||Qt!==M){if((p!==zs||x!==zs)&&(i.blendEquation(i.FUNC_ADD),p=zs,x=zs),Qt)switch($){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}y=null,b=null,w=null,S=null,E.set(0,0,0),A=0,m=$,M=Qt}return}ke=ke||Oe,Pe=Pe||We,ft=ft||at,(Oe!==p||ke!==x)&&(i.blendEquationSeparate(Te[Oe],Te[ke]),p=Oe,x=ke),(We!==y||at!==b||Pe!==w||ft!==S)&&(i.blendFuncSeparate(L[We],L[at],L[Pe],L[ft]),y=We,b=at,w=Pe,S=ft),(Lt.equals(E)===!1||fn!==A)&&(i.blendColor(Lt.r,Lt.g,Lt.b,fn),E.copy(Lt),A=fn),m=$,M=!1}function re($,Oe){$.side===xn?Y(i.CULL_FACE):K(i.CULL_FACE);let We=$.side===Jn;Oe&&(We=!We),ue(We),$.blending===rr&&$.transparent===!1?X(_s):X($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let at=$.stencilWrite;a.setTest(at),at&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),me($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue($){_!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),_=$)}function xe($){$!==pf?(K(i.CULL_FACE),$!==T&&($===Ah?i.cullFace(i.BACK):$===mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),T=$}function De($){$!==C&&(O&&i.lineWidth($),C=$)}function me($,Oe,We){$?(K(i.POLYGON_OFFSET_FILL),(R!==Oe||P!==We)&&(i.polygonOffset(Oe,We),R=Oe,P=We)):Y(i.POLYGON_OFFSET_FILL)}function Ae($){$?K(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function Ie($){$===void 0&&($=i.TEXTURE0+k-1),D!==$&&(i.activeTexture($),D=$)}function nt($,Oe,We){We===void 0&&(D===null?We=i.TEXTURE0+k-1:We=D);let at=H[We];at===void 0&&(at={type:void 0,texture:void 0},H[We]=at),(at.type!==$||at.texture!==Oe)&&(D!==We&&(i.activeTexture(We),D=We),i.bindTexture($,Oe||W[$]),at.type=$,at.texture=Oe)}function z(){let $=H[D];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function I(){try{i.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function pe(){try{i.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ee(){try{i.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Me(){try{i.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ze(){try{i.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ot(){try{i.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function mt(){try{i.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Be(){try{i.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Xe($){q.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),q.copy($))}function _t($){j.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),j.copy($))}function ut($,Oe){let We=l.get(Oe);We===void 0&&(We=new WeakMap,l.set(Oe,We));let at=We.get($);at===void 0&&(at=i.getUniformBlockIndex(Oe,$.name),We.set($,at))}function Ze($,Oe){let at=l.get(Oe).get($);c.get(Oe)!==at&&(i.uniformBlockBinding(Oe,at,$.__bindingPointIndex),c.set(Oe,at))}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},D=null,H={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,b=null,x=null,w=null,S=null,E=new Pt(0,0,0),A=0,M=!1,_=null,T=null,C=null,R=null,P=null,q.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:Y,bindFramebuffer:Q,drawBuffers:ge,useProgram:Se,setBlending:X,setMaterial:re,setFlipSided:ue,setCullFace:xe,setLineWidth:De,setPolygonOffset:me,setScissorTest:Ae,activeTexture:Ie,bindTexture:nt,unbindTexture:z,compressedTexImage2D:I,compressedTexImage3D:ee,texImage2D:mt,texImage3D:Be,updateUBOMapping:ut,uniformBlockBinding:Ze,texStorage2D:ze,texStorage3D:ot,texSubImage2D:pe,texSubImage3D:Ee,compressedTexSubImage2D:Me,compressedTexSubImage3D:rt,scissor:Xe,viewport:_t,reset:Ut}}function ox(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,I){return d?new OffscreenCanvas(z,I):Kr("canvas")}function v(z,I,ee){let pe=1,Ee=nt(z);if((Ee.width>ee||Ee.height>ee)&&(pe=ee/Math.max(Ee.width,Ee.height)),pe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Me=Math.floor(pe*Ee.width),rt=Math.floor(pe*Ee.height);u===void 0&&(u=g(Me,rt));let ze=I?g(Me,rt):u;return ze.width=Me,ze.height=rt,ze.getContext("2d").drawImage(z,0,0,Me,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+Me+"x"+rt+")."),ze}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),z;return z}function m(z){return z.generateMipmaps}function p(z){i.generateMipmap(z)}function y(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(z,I,ee,pe,Ee=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Me=I;if(I===i.RED&&(ee===i.FLOAT&&(Me=i.R32F),ee===i.HALF_FLOAT&&(Me=i.R16F),ee===i.UNSIGNED_BYTE&&(Me=i.R8)),I===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(Me=i.R8UI),ee===i.UNSIGNED_SHORT&&(Me=i.R16UI),ee===i.UNSIGNED_INT&&(Me=i.R32UI),ee===i.BYTE&&(Me=i.R8I),ee===i.SHORT&&(Me=i.R16I),ee===i.INT&&(Me=i.R32I)),I===i.RG&&(ee===i.FLOAT&&(Me=i.RG32F),ee===i.HALF_FLOAT&&(Me=i.RG16F),ee===i.UNSIGNED_BYTE&&(Me=i.RG8)),I===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(Me=i.RG8UI),ee===i.UNSIGNED_SHORT&&(Me=i.RG16UI),ee===i.UNSIGNED_INT&&(Me=i.RG32UI),ee===i.BYTE&&(Me=i.RG8I),ee===i.SHORT&&(Me=i.RG16I),ee===i.INT&&(Me=i.RG32I)),I===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(Me=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(Me=i.RGB16UI),ee===i.UNSIGNED_INT&&(Me=i.RGB32UI),ee===i.BYTE&&(Me=i.RGB8I),ee===i.SHORT&&(Me=i.RGB16I),ee===i.INT&&(Me=i.RGB32I)),I===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(Me=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(Me=i.RGBA16UI),ee===i.UNSIGNED_INT&&(Me=i.RGBA32UI),ee===i.BYTE&&(Me=i.RGBA8I),ee===i.SHORT&&(Me=i.RGBA16I),ee===i.INT&&(Me=i.RGBA32I)),I===i.RGB&&(ee===i.UNSIGNED_INT_5_9_9_9_REV&&(Me=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(Me=i.R11F_G11F_B10F)),I===i.RGBA){let rt=Ee?Yo:tn.getTransfer(pe);ee===i.FLOAT&&(Me=i.RGBA32F),ee===i.HALF_FLOAT&&(Me=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(Me=rt===hn?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(Me=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(Me=i.RGB5_A1)}return(Me===i.R16F||Me===i.R32F||Me===i.RG16F||Me===i.RG32F||Me===i.RGBA16F||Me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Me}function x(z,I){let ee;return z?I===null||I===Xs||I===go?ee=i.DEPTH24_STENCIL8:I===$i?ee=i.DEPTH32F_STENCIL8:I===mo&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Xs||I===go?ee=i.DEPTH_COMPONENT24:I===$i?ee=i.DEPTH_COMPONENT32F:I===mo&&(ee=i.DEPTH_COMPONENT16),ee}function w(z,I){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==yi&&z.minFilter!==ai?Math.log2(Math.max(I.width,I.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?I.mipmaps.length:1}function S(z){let I=z.target;I.removeEventListener("dispose",S),A(I),I.isVideoTexture&&h.delete(I)}function E(z){let I=z.target;I.removeEventListener("dispose",E),_(I)}function A(z){let I=n.get(z);if(I.__webglInit===void 0)return;let ee=z.source,pe=f.get(ee);if(pe){let Ee=pe[I.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&M(z),Object.keys(pe).length===0&&f.delete(ee)}n.remove(z)}function M(z){let I=n.get(z);i.deleteTexture(I.__webglTexture);let ee=z.source,pe=f.get(ee);delete pe[I.__cacheKey],o.memory.textures--}function _(z){let I=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(I.__webglFramebuffer[pe]))for(let Ee=0;Ee<I.__webglFramebuffer[pe].length;Ee++)i.deleteFramebuffer(I.__webglFramebuffer[pe][Ee]);else i.deleteFramebuffer(I.__webglFramebuffer[pe]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[pe])}else{if(Array.isArray(I.__webglFramebuffer))for(let pe=0;pe<I.__webglFramebuffer.length;pe++)i.deleteFramebuffer(I.__webglFramebuffer[pe]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let pe=0;pe<I.__webglColorRenderbuffer.length;pe++)I.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[pe]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let ee=z.textures;for(let pe=0,Ee=ee.length;pe<Ee;pe++){let Me=n.get(ee[pe]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(ee[pe])}n.remove(z)}let T=0;function C(){T=0}function R(){let z=T;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),T+=1,z}function P(z){let I=[];return I.push(z.wrapS),I.push(z.wrapT),I.push(z.wrapR||0),I.push(z.magFilter),I.push(z.minFilter),I.push(z.anisotropy),I.push(z.internalFormat),I.push(z.format),I.push(z.type),I.push(z.generateMipmaps),I.push(z.premultiplyAlpha),I.push(z.flipY),I.push(z.unpackAlignment),I.push(z.colorSpace),I.join()}function k(z,I){let ee=n.get(z);if(z.isVideoTexture&&Ae(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ee.__version!==z.version){let pe=z.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(ee,z,I);return}}else z.isExternalTexture&&(ee.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+I)}function O(z,I){let ee=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ee.__version!==z.version){W(ee,z,I);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+I)}function G(z,I){let ee=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ee.__version!==z.version){W(ee,z,I);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+I)}function N(z,I){let ee=n.get(z);if(z.version>0&&ee.__version!==z.version){K(ee,z,I);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+I)}let D={[ar]:i.REPEAT,[Ns]:i.CLAMP_TO_EDGE,[tl]:i.MIRRORED_REPEAT},H={[yi]:i.NEAREST,[Hf]:i.NEAREST_MIPMAP_NEAREST,[ha]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[Fl]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},Z={[Yf]:i.NEVER,[Qf]:i.ALWAYS,[Zf]:i.LESS,[Bh]:i.LEQUAL,[Jf]:i.EQUAL,[$f]:i.GEQUAL,[jf]:i.GREATER,[Kf]:i.NOTEQUAL};function J(z,I){if(I.type===$i&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===ai||I.magFilter===Fl||I.magFilter===ha||I.magFilter===Ki||I.minFilter===ai||I.minFilter===Fl||I.minFilter===ha||I.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,D[I.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,D[I.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,D[I.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,H[I.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,H[I.minFilter]),I.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Z[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===yi||I.minFilter!==ha&&I.minFilter!==Ki||I.type===$i&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function q(z,I){let ee=!1;z.__webglInit===void 0&&(z.__webglInit=!0,I.addEventListener("dispose",S));let pe=I.source,Ee=f.get(pe);Ee===void 0&&(Ee={},f.set(pe,Ee));let Me=P(I);if(Me!==z.__cacheKey){Ee[Me]===void 0&&(Ee[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),Ee[Me].usedTimes++;let rt=Ee[z.__cacheKey];rt!==void 0&&(Ee[z.__cacheKey].usedTimes--,rt.usedTimes===0&&M(I)),z.__cacheKey=Me,z.__webglTexture=Ee[Me].texture}return ee}function j(z,I,ee){return Math.floor(Math.floor(z/ee)/I)}function le(z,I,ee,pe){let Me=z.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,ee,pe,I.data);else{Me.sort((Be,Xe)=>Be.start-Xe.start);let rt=0;for(let Be=1;Be<Me.length;Be++){let Xe=Me[rt],_t=Me[Be],ut=Xe.start+Xe.count,Ze=j(_t.start,I.width,4),Ut=j(Xe.start,I.width,4);_t.start<=ut+1&&Ze===Ut&&j(_t.start+_t.count-1,I.width,4)===Ze?Xe.count=Math.max(Xe.count,_t.start+_t.count-Xe.start):(++rt,Me[rt]=_t)}Me.length=rt+1;let ze=i.getParameter(i.UNPACK_ROW_LENGTH),ot=i.getParameter(i.UNPACK_SKIP_PIXELS),mt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let Be=0,Xe=Me.length;Be<Xe;Be++){let _t=Me[Be],ut=Math.floor(_t.start/4),Ze=Math.ceil(_t.count/4),Ut=ut%I.width,$=Math.floor(ut/I.width),Oe=Ze,We=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,$),t.texSubImage2D(i.TEXTURE_2D,0,Ut,$,Oe,We,ee,pe,I.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ze),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function W(z,I,ee){let pe=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(pe=i.TEXTURE_3D);let Ee=q(z,I),Me=I.source;t.bindTexture(pe,z.__webglTexture,i.TEXTURE0+ee);let rt=n.get(Me);if(Me.version!==rt.__version||Ee===!0){t.activeTexture(i.TEXTURE0+ee);let ze=tn.getPrimaries(tn.workingColorSpace),ot=I.colorSpace===ws?null:tn.getPrimaries(I.colorSpace),mt=I.colorSpace===ws||ze===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Be=v(I.image,!1,s.maxTextureSize);Be=Ie(I,Be);let Xe=r.convert(I.format,I.colorSpace),_t=r.convert(I.type),ut=b(I.internalFormat,Xe,_t,I.colorSpace,I.isVideoTexture);J(pe,I);let Ze,Ut=I.mipmaps,$=I.isVideoTexture!==!0,Oe=rt.__version===void 0||Ee===!0,We=Me.dataReady,at=w(I,Be);if(I.isDepthTexture)ut=x(I.format===xo,I.type),Oe&&($?t.texStorage2D(i.TEXTURE_2D,1,ut,Be.width,Be.height):t.texImage2D(i.TEXTURE_2D,0,ut,Be.width,Be.height,0,Xe,_t,null));else if(I.isDataTexture)if(Ut.length>0){$&&Oe&&t.texStorage2D(i.TEXTURE_2D,at,ut,Ut[0].width,Ut[0].height);for(let ke=0,Pe=Ut.length;ke<Pe;ke++)Ze=Ut[ke],$?We&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,Ze.width,Ze.height,Xe,_t,Ze.data):t.texImage2D(i.TEXTURE_2D,ke,ut,Ze.width,Ze.height,0,Xe,_t,Ze.data);I.generateMipmaps=!1}else $?(Oe&&t.texStorage2D(i.TEXTURE_2D,at,ut,Be.width,Be.height),We&&le(I,Be,Xe,_t)):t.texImage2D(i.TEXTURE_2D,0,ut,Be.width,Be.height,0,Xe,_t,Be.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){$&&Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,ut,Ut[0].width,Ut[0].height,Be.depth);for(let ke=0,Pe=Ut.length;ke<Pe;ke++)if(Ze=Ut[ke],I.format!==ki)if(Xe!==null)if($){if(We)if(I.layerUpdates.size>0){let ft=Yh(Ze.width,Ze.height,I.format,I.type);for(let Lt of I.layerUpdates){let fn=Ze.data.subarray(Lt*ft/Ze.data.BYTES_PER_ELEMENT,(Lt+1)*ft/Ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,Lt,Ze.width,Ze.height,1,Xe,fn)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,0,Ze.width,Ze.height,Be.depth,Xe,Ze.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ke,ut,Ze.width,Ze.height,Be.depth,0,Ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ke,0,0,0,Ze.width,Ze.height,Be.depth,Xe,_t,Ze.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ke,ut,Ze.width,Ze.height,Be.depth,0,Xe,_t,Ze.data)}else{$&&Oe&&t.texStorage2D(i.TEXTURE_2D,at,ut,Ut[0].width,Ut[0].height);for(let ke=0,Pe=Ut.length;ke<Pe;ke++)Ze=Ut[ke],I.format!==ki?Xe!==null?$?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,ke,0,0,Ze.width,Ze.height,Xe,Ze.data):t.compressedTexImage2D(i.TEXTURE_2D,ke,ut,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?We&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,Ze.width,Ze.height,Xe,_t,Ze.data):t.texImage2D(i.TEXTURE_2D,ke,ut,Ze.width,Ze.height,0,Xe,_t,Ze.data)}else if(I.isDataArrayTexture)if($){if(Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,ut,Be.width,Be.height,Be.depth),We)if(I.layerUpdates.size>0){let ke=Yh(Be.width,Be.height,I.format,I.type);for(let Pe of I.layerUpdates){let ft=Be.data.subarray(Pe*ke/Be.data.BYTES_PER_ELEMENT,(Pe+1)*ke/Be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,Be.width,Be.height,1,Xe,_t,ft)}I.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Be.width,Be.height,Be.depth,Xe,_t,Be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ut,Be.width,Be.height,Be.depth,0,Xe,_t,Be.data);else if(I.isData3DTexture)$?(Oe&&t.texStorage3D(i.TEXTURE_3D,at,ut,Be.width,Be.height,Be.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Be.width,Be.height,Be.depth,Xe,_t,Be.data)):t.texImage3D(i.TEXTURE_3D,0,ut,Be.width,Be.height,Be.depth,0,Xe,_t,Be.data);else if(I.isFramebufferTexture){if(Oe)if($)t.texStorage2D(i.TEXTURE_2D,at,ut,Be.width,Be.height);else{let ke=Be.width,Pe=Be.height;for(let ft=0;ft<at;ft++)t.texImage2D(i.TEXTURE_2D,ft,ut,ke,Pe,0,Xe,_t,null),ke>>=1,Pe>>=1}}else if(Ut.length>0){if($&&Oe){let ke=nt(Ut[0]);t.texStorage2D(i.TEXTURE_2D,at,ut,ke.width,ke.height)}for(let ke=0,Pe=Ut.length;ke<Pe;ke++)Ze=Ut[ke],$?We&&t.texSubImage2D(i.TEXTURE_2D,ke,0,0,Xe,_t,Ze):t.texImage2D(i.TEXTURE_2D,ke,ut,Xe,_t,Ze);I.generateMipmaps=!1}else if($){if(Oe){let ke=nt(Be);t.texStorage2D(i.TEXTURE_2D,at,ut,ke.width,ke.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Xe,_t,Be)}else t.texImage2D(i.TEXTURE_2D,0,ut,Xe,_t,Be);m(I)&&p(pe),rt.__version=Me.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function K(z,I,ee){if(I.image.length!==6)return;let pe=q(z,I),Ee=I.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+ee);let Me=n.get(Ee);if(Ee.version!==Me.__version||pe===!0){t.activeTexture(i.TEXTURE0+ee);let rt=tn.getPrimaries(tn.workingColorSpace),ze=I.colorSpace===ws?null:tn.getPrimaries(I.colorSpace),ot=I.colorSpace===ws||rt===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let mt=I.isCompressedTexture||I.image[0].isCompressedTexture,Be=I.image[0]&&I.image[0].isDataTexture,Xe=[];for(let Pe=0;Pe<6;Pe++)!mt&&!Be?Xe[Pe]=v(I.image[Pe],!0,s.maxCubemapSize):Xe[Pe]=Be?I.image[Pe].image:I.image[Pe],Xe[Pe]=Ie(I,Xe[Pe]);let _t=Xe[0],ut=r.convert(I.format,I.colorSpace),Ze=r.convert(I.type),Ut=b(I.internalFormat,ut,Ze,I.colorSpace),$=I.isVideoTexture!==!0,Oe=Me.__version===void 0||pe===!0,We=Ee.dataReady,at=w(I,_t);J(i.TEXTURE_CUBE_MAP,I);let ke;if(mt){$&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ut,_t.width,_t.height);for(let Pe=0;Pe<6;Pe++){ke=Xe[Pe].mipmaps;for(let ft=0;ft<ke.length;ft++){let Lt=ke[ft];I.format!==ki?ut!==null?$?We&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft,0,0,Lt.width,Lt.height,ut,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft,Ut,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?We&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft,0,0,Lt.width,Lt.height,ut,Ze,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft,Ut,Lt.width,Lt.height,0,ut,Ze,Lt.data)}}}else{if(ke=I.mipmaps,$&&Oe){ke.length>0&&at++;let Pe=nt(Xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ut,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Be){$?We&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Xe[Pe].width,Xe[Pe].height,ut,Ze,Xe[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ut,Xe[Pe].width,Xe[Pe].height,0,ut,Ze,Xe[Pe].data);for(let ft=0;ft<ke.length;ft++){let fn=ke[ft].image[Pe].image;$?We&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft+1,0,0,fn.width,fn.height,ut,Ze,fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft+1,Ut,fn.width,fn.height,0,ut,Ze,fn.data)}}else{$?We&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ut,Ze,Xe[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ut,ut,Ze,Xe[Pe]);for(let ft=0;ft<ke.length;ft++){let Lt=ke[ft];$?We&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft+1,0,0,ut,Ze,Lt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft+1,Ut,ut,Ze,Lt.image[Pe])}}}m(I)&&p(i.TEXTURE_CUBE_MAP),Me.__version=Ee.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function Y(z,I,ee,pe,Ee,Me){let rt=r.convert(ee.format,ee.colorSpace),ze=r.convert(ee.type),ot=b(ee.internalFormat,rt,ze,ee.colorSpace),mt=n.get(I),Be=n.get(ee);if(Be.__renderTarget=I,!mt.__hasExternalTextures){let Xe=Math.max(1,I.width>>Me),_t=Math.max(1,I.height>>Me);Ee===i.TEXTURE_3D||Ee===i.TEXTURE_2D_ARRAY?t.texImage3D(Ee,Me,ot,Xe,_t,I.depth,0,rt,ze,null):t.texImage2D(Ee,Me,ot,Xe,_t,0,rt,ze,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),me(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Ee,Be.__webglTexture,0,De(I)):(Ee===i.TEXTURE_2D||Ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,Ee,Be.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(z,I,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,z),I.depthBuffer){let pe=I.depthTexture,Ee=pe&&pe.isDepthTexture?pe.type:null,Me=x(I.stencilBuffer,Ee),rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=De(I);me(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,Me,I.width,I.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Me,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Me,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,z)}else{let pe=I.textures;for(let Ee=0;Ee<pe.length;Ee++){let Me=pe[Ee],rt=r.convert(Me.format,Me.colorSpace),ze=r.convert(Me.type),ot=b(Me.internalFormat,rt,ze,Me.colorSpace),mt=De(I);ee&&me(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,ot,I.width,I.height):me(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,ot,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,ot,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(z,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=n.get(I.depthTexture);pe.__renderTarget=I,(!pe.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),k(I.depthTexture,0);let Ee=pe.__webglTexture,Me=De(I);if(I.depthTexture.format===jr)me(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0,Me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ee,0);else if(I.depthTexture.format===xo)me(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0,Me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function Se(z){let I=n.get(z),ee=z.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==z.depthTexture){let pe=z.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),pe){let Ee=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,pe.removeEventListener("dispose",Ee)};pe.addEventListener("dispose",Ee),I.__depthDisposeCallback=Ee}I.__boundDepthTexture=pe}if(z.depthTexture&&!I.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");let pe=z.texture.mipmaps;pe&&pe.length>0?ge(I.__webglFramebuffer[0],z):ge(I.__webglFramebuffer,z)}else if(ee){I.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[pe]),I.__webglDepthbuffer[pe]===void 0)I.__webglDepthbuffer[pe]=i.createRenderbuffer(),Q(I.__webglDepthbuffer[pe],z,!1);else{let Ee=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=I.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,Me)}}else{let pe=z.texture.mipmaps;if(pe&&pe.length>0?t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),Q(I.__webglDepthbuffer,z,!1);else{let Ee=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,Me)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(z,I,ee){let pe=n.get(z);I!==void 0&&Y(pe.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Se(z)}function L(z){let I=z.texture,ee=n.get(z),pe=n.get(I);z.addEventListener("dispose",E);let Ee=z.textures,Me=z.isWebGLCubeRenderTarget===!0,rt=Ee.length>1;if(rt||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=I.version,o.memory.textures++),Me){ee.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(I.mipmaps&&I.mipmaps.length>0){ee.__webglFramebuffer[ze]=[];for(let ot=0;ot<I.mipmaps.length;ot++)ee.__webglFramebuffer[ze][ot]=i.createFramebuffer()}else ee.__webglFramebuffer[ze]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ze=0;ze<I.mipmaps.length;ze++)ee.__webglFramebuffer[ze]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(rt)for(let ze=0,ot=Ee.length;ze<ot;ze++){let mt=n.get(Ee[ze]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&me(z)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ze=0;ze<Ee.length;ze++){let ot=Ee[ze];ee.__webglColorRenderbuffer[ze]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[ze]);let mt=r.convert(ot.format,ot.colorSpace),Be=r.convert(ot.type),Xe=b(ot.internalFormat,mt,Be,ot.colorSpace,z.isXRRenderTarget===!0),_t=De(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,Xe,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ze])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(ee.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),J(i.TEXTURE_CUBE_MAP,I);for(let ze=0;ze<6;ze++)if(I.mipmaps&&I.mipmaps.length>0)for(let ot=0;ot<I.mipmaps.length;ot++)Y(ee.__webglFramebuffer[ze][ot],z,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,ot);else Y(ee.__webglFramebuffer[ze],z,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);m(I)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(rt){for(let ze=0,ot=Ee.length;ze<ot;ze++){let mt=Ee[ze],Be=n.get(mt),Xe=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Xe=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Xe,Be.__webglTexture),J(Xe,mt),Y(ee.__webglFramebuffer,z,mt,i.COLOR_ATTACHMENT0+ze,Xe,0),m(mt)&&p(Xe)}t.unbindTexture()}else{let ze=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ze=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ze,pe.__webglTexture),J(ze,I),I.mipmaps&&I.mipmaps.length>0)for(let ot=0;ot<I.mipmaps.length;ot++)Y(ee.__webglFramebuffer[ot],z,I,i.COLOR_ATTACHMENT0,ze,ot);else Y(ee.__webglFramebuffer,z,I,i.COLOR_ATTACHMENT0,ze,0);m(I)&&p(ze),t.unbindTexture()}z.depthBuffer&&Se(z)}function X(z){let I=z.textures;for(let ee=0,pe=I.length;ee<pe;ee++){let Ee=I[ee];if(m(Ee)){let Me=y(z),rt=n.get(Ee).__webglTexture;t.bindTexture(Me,rt),p(Me),t.unbindTexture()}}}let re=[],ue=[];function xe(z){if(z.samples>0){if(me(z)===!1){let I=z.textures,ee=z.width,pe=z.height,Ee=i.COLOR_BUFFER_BIT,Me=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(z),ze=I.length>1;if(ze)for(let mt=0;mt<I.length;mt++)t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer);let ot=z.texture.mipmaps;ot&&ot.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let mt=0;mt<I.length;mt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Ee|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Ee|=i.STENCIL_BUFFER_BIT)),ze){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[mt]);let Be=n.get(I[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,ee,pe,0,0,ee,pe,Ee,i.NEAREST),c===!0&&(re.length=0,ue.length=0,re.push(i.COLOR_ATTACHMENT0+mt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(re.push(Me),ue.push(Me),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ze)for(let mt=0;mt<I.length;mt++){t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,rt.__webglColorRenderbuffer[mt]);let Be=n.get(I[mt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){let I=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function De(z){return Math.min(s.maxSamples,z.samples)}function me(z){let I=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Ae(z){let I=o.render.frame;h.get(z)!==I&&(h.set(z,I),z.update())}function Ie(z,I){let ee=z.colorSpace,pe=z.format,Ee=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ee!==lr&&ee!==ws&&(tn.getTransfer(ee)===hn?(pe!==ki||Ee!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),I}function nt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=N,this.rebindTextures=Te,this.setupRenderTarget=L,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=me}function ax(i,e){function t(n,s=ws){let r,o=tn.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===Xs)return i.UNSIGNED_INT;if(n===$i)return i.FLOAT;if(n===Ms)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Nh)return i.RGB;if(n===ki)return i.RGBA;if(n===jr)return i.DEPTH_COMPONENT;if(n===xo)return i.DEPTH_STENCIL;if(n===zl)return i.RED;if(n===Bl)return i.RED_INTEGER;if(n===zh)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===ua||n===fa||n===da||n===pa)if(o===hn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Hl||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Yl||n===Zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Yl)return o===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jl||n===jl||n===Kl||n===$l||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jl)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jl)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ql)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return o===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cc||n===hc||n===uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cc)return o===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===go?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vn({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mn(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends ys{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new ou,p={},y=t.getContextAttributes(),b=null,x=null,w=[],S=[],E=new Et,A=null,M=new Yn;M.viewport=new rn;let _=new Yn;_.viewport=new rn;let T=[M,_],C=new wl,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=w[W];return K===void 0&&(K=new no,w[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=w[W];return K===void 0&&(K=new no,w[W]=K),K.getGripSpace()},this.getHand=function(W){let K=w[W];return K===void 0&&(K=new no,w[W]=K),K.getHandSpace()};function k(W){let K=S.indexOf(W.inputSource);if(K===-1)return;let Y=w[K];Y!==void 0&&(Y.update(W.inputSource,W.frame,l||o),Y.dispatchEvent({type:W.type,data:W.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",G);for(let W=0;W<w.length;W++){let K=S[W];K!==null&&(S[W]=null,w[W].disconnect(K))}R=null,P=null,m.reset();for(let W in p)delete p[W];e.setRenderTarget(b),d=null,f=null,u=null,s=null,x=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,Q=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=y.stencil?xo:jr,Q=y.stencil?go:Xs);let Se={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ci(f.textureWidth,f.textureHeight,{format:ki,type:vi,depthTexture:new fr(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Y={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ci(d.framebufferWidth,d.framebufferHeight,{format:ki,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(W){for(let K=0;K<W.removed.length;K++){let Y=W.removed[K],Q=S.indexOf(Y);Q>=0&&(S[Q]=null,w[Q].disconnect(Y))}for(let K=0;K<W.added.length;K++){let Y=W.added[K],Q=S.indexOf(Y);if(Q===-1){for(let Se=0;Se<w.length;Se++)if(Se>=S.length){S.push(Y),Q=Se;break}else if(S[Se]===null){S[Se]=Y,Q=Se;break}if(Q===-1)break}let ge=w[Q];ge&&ge.connect(Y)}}let N=new te,D=new te;function H(W,K,Y){N.setFromMatrixPosition(K.matrixWorld),D.setFromMatrixPosition(Y.matrixWorld);let Q=N.distanceTo(D),ge=K.projectionMatrix.elements,Se=Y.projectionMatrix.elements,Te=ge[14]/(ge[10]-1),L=ge[14]/(ge[10]+1),X=(ge[9]+1)/ge[5],re=(ge[9]-1)/ge[5],ue=(ge[8]-1)/ge[0],xe=(Se[8]+1)/Se[0],De=Te*ue,me=Te*xe,Ae=Q/(-ue+xe),Ie=Ae*-ue;if(K.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ie),W.translateZ(Ae),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ge[10]===-1)W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let nt=Te+Ae,z=L+Ae,I=De-Ie,ee=me+(Q-Ie),pe=X*L/z*nt,Ee=re*L/z*nt;W.projectionMatrix.makePerspective(I,ee,pe,Ee,nt,z),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Z(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let K=W.near,Y=W.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),C.near=_.near=M.near=K,C.far=_.far=M.far=Y,(R!==C.near||P!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,P=C.far),C.layers.mask=W.layers.mask|6,M.layers.mask=C.layers.mask&3,_.layers.mask=C.layers.mask&5;let Q=W.parent,ge=C.cameras;Z(C,Q);for(let Se=0;Se<ge.length;Se++)Z(ge[Se],Q);ge.length===2?H(C,M,_):C.projectionMatrix.copy(M.projectionMatrix),J(W,C,Q)};function J(W,K,Y){Y===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(Y.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=il*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(W){return p[W]};let q=null;function j(W,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let Y=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Q=!1;Y.length!==C.cameras.length&&(C.cameras.length=0,Q=!0);for(let L=0;L<Y.length;L++){let X=Y[L],re=null;if(d!==null)re=d.getViewport(X);else{let xe=u.getViewSubImage(f,X);re=xe.viewport,L===0&&(e.setRenderTargetTextures(x,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(x))}let ue=T[L];ue===void 0&&(ue=new Yn,ue.layers.enable(L),ue.viewport=new rn,T[L]=ue),ue.matrix.fromArray(X.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(X.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(re.x,re.y,re.width,re.height),L===0&&(C.matrix.copy(ue.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Q===!0&&C.cameras.push(ue)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let L=u.getDepthInformation(Y[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<Y.length;L++){let X=Y[L].camera;if(X){let re=p[X];re||(re=new na,p[X]=re);let ue=u.getCameraImage(X);re.sourceTexture=ue}}}}for(let Y=0;Y<w.length;Y++){let Q=S[Y],ge=w[Y];Q!==null&&ge!==void 0&&ge.update(Q,K,l||o)}q&&q(W,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let le=new Cd;le.setAnimationLoop(j),this.setAnimationLoop=function(W){q=W},this.dispose=function(){}}},br=new An,hx=new $t;function ux(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,b,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),b=y.envMap,x=y.envMapRotation;b&&(m.envMap.value=b,br.copy(x),br.x*=-1,br.y*=-1,br.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),m.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler(br)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let x=b.program;n.uniformBlockBinding(y,x)}function l(y,b){let x=s[y.id];x===void 0&&(g(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",m));let w=b.program;n.updateUBOMapping(y,w);let S=e.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function h(y){let b=u();y.__bindingPointIndex=b;let x=i.createBuffer(),w=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let b=s[y.id],x=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,E=x.length;S<E;S++){let A=Array.isArray(x[S])?x[S]:[x[S]];for(let M=0,_=A.length;M<_;M++){let T=A[M];if(d(T,S,M,w)===!0){let C=T.__offset,R=Array.isArray(T.value)?T.value:[T.value],P=0;for(let k=0;k<R.length;k++){let O=R[k],G=v(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,C+P,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,P),P+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,b,x,w){let S=y.value,E=b+"_"+x;if(w[E]===void 0)return typeof S=="number"||typeof S=="boolean"?w[E]=S:w[E]=S.clone(),!0;{let A=w[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return w[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(y){let b=y.uniforms,x=0,w=16;for(let E=0,A=b.length;E<A;E++){let M=Array.isArray(b[E])?b[E]:[b[E]];for(let _=0,T=M.length;_<T;_++){let C=M[_],R=Array.isArray(C.value)?C.value:[C.value];for(let P=0,k=R.length;P<k;P++){let O=R[P],G=v(O),N=x%w,D=N%G.boundary,H=N+D;x+=D,H!==0&&w-H<G.storage&&(x+=w-H),C.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=G.storage}}}let S=x%w;return S>0&&(x+=w-S),y.__size=x,y.__cache={},this}function v(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var _c=class{constructor(e={}){let{canvas:t=ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=oi;let S=0,E=0,A=null,M=-1,_=null,T=new rn,C=new rn,R=null,P=new Pt(0),k=0,O=t.width,G=t.height,N=1,D=null,H=null,Z=new rn(0,0,O,G),J=new rn(0,0,O,G),q=!1,j=new ro,le=!1,W=!1,K=new $t,Y=new te,Q=new rn,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Te(){return A===null?N:1}let L=n;function X(B,he){return t.getContext(B,he)}try{let B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",ke,!1),L===null){let he="webgl2";if(L=X(he,B),L===null)throw X(he)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let re,ue,xe,De,me,Ae,Ie,nt,z,I,ee,pe,Ee,Me,rt,ze,ot,mt,Be,Xe,_t,ut,Ze,Ut;function $(){re=new Ig(L),re.init(),ut=new ax(L,re),ue=new wg(L,re,e,ut),xe=new rx(L,re),ue.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),De=new Dg(L),me=new q1,Ae=new ox(L,re,xe,me,ue,ut,De),Ie=new Tg(x),nt=new Rg(x),z=new B0(L),Ze=new bg(L,z),I=new Pg(L,z,De,Ze),ee=new Ug(L,I,z,De),Be=new Fg(L,ue,Ae),ze=new Sg(me),pe=new X1(x,Ie,nt,re,ue,Ze,ze),Ee=new ux(x,me),Me=new Z1,rt=new ex(re),mt=new _g(x,Ie,nt,xe,ee,d,c),ot=new ix(x,ee,ue),Ut=new fx(L,De,ue,xe),Xe=new Mg(L,re,De),_t=new Lg(L,re,De),De.programs=pe.programs,x.capabilities=ue,x.extensions=re,x.properties=me,x.renderLists=Me,x.shadowMap=ot,x.state=xe,x.info=De}$();let Oe=new au(x,L);this.xr=Oe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let B=re.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=re.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(B){B!==void 0&&(N=B,this.setSize(O,G,!1))},this.getSize=function(B){return B.set(O,G)},this.setSize=function(B,he,ve=!0){if(Oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=B,G=he,t.width=Math.floor(B*N),t.height=Math.floor(he*N),ve===!0&&(t.style.width=B+"px",t.style.height=he+"px"),this.setViewport(0,0,B,he)},this.getDrawingBufferSize=function(B){return B.set(O*N,G*N).floor()},this.setDrawingBufferSize=function(B,he,ve){O=B,G=he,N=ve,t.width=Math.floor(B*ve),t.height=Math.floor(he*ve),this.setViewport(0,0,B,he)},this.getCurrentViewport=function(B){return B.copy(T)},this.getViewport=function(B){return B.copy(Z)},this.setViewport=function(B,he,ve,be){B.isVector4?Z.set(B.x,B.y,B.z,B.w):Z.set(B,he,ve,be),xe.viewport(T.copy(Z).multiplyScalar(N).round())},this.getScissor=function(B){return B.copy(J)},this.setScissor=function(B,he,ve,be){B.isVector4?J.set(B.x,B.y,B.z,B.w):J.set(B,he,ve,be),xe.scissor(C.copy(J).multiplyScalar(N).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(B){xe.setScissorTest(q=B)},this.setOpaqueSort=function(B){D=B},this.setTransparentSort=function(B){H=B},this.getClearColor=function(B){return B.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(B=!0,he=!0,ve=!0){let be=0;if(B){let fe=!1;if(A!==null){let Ve=A.texture.format;fe=Ve===Vl||Ve===Ol||Ve===Bl}if(fe){let Ve=A.texture.type,Qe=Ve===vi||Ve===Xs||Ve===mo||Ve===go||Ve===kl||Ve===Nl,dt=mt.getClearColor(),ct=mt.getClearAlpha(),It=dt.r,Dt=dt.g,Tt=dt.b;Qe?(g[0]=It,g[1]=Dt,g[2]=Tt,g[3]=ct,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=It,v[1]=Dt,v[2]=Tt,v[3]=ct,L.clearBufferiv(L.COLOR,0,v))}else be|=L.COLOR_BUFFER_BIT}he&&(be|=L.DEPTH_BUFFER_BIT),ve&&(be|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(be)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),mt.dispose(),Me.dispose(),rt.dispose(),me.dispose(),Ie.dispose(),nt.dispose(),ee.dispose(),Ze.dispose(),Ut.dispose(),pe.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Mi),Oe.removeEventListener("sessionend",oe),Ce.stop()};function We(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function at(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let B=De.autoReset,he=ot.enabled,ve=ot.autoUpdate,be=ot.needsUpdate,fe=ot.type;$(),De.autoReset=B,ot.enabled=he,ot.autoUpdate=ve,ot.needsUpdate=be,ot.type=fe}function ke(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Pe(B){let he=B.target;he.removeEventListener("dispose",Pe),ft(he)}function ft(B){Lt(B),me.remove(B)}function Lt(B){let he=me.get(B).programs;he!==void 0&&(he.forEach(function(ve){pe.releaseProgram(ve)}),B.isShaderMaterial&&pe.releaseShaderCache(B))}this.renderBufferDirect=function(B,he,ve,be,fe,Ve){he===null&&(he=ge);let Qe=fe.isMesh&&fe.matrixWorld.determinant()<0,dt=si(B,he,ve,be,fe);xe.setMaterial(be,Qe);let ct=ve.index,It=1;if(be.wireframe===!0){if(ct=I.getWireframeAttribute(ve),ct===void 0)return;It=2}let Dt=ve.drawRange,Tt=ve.attributes.position,Kt=Dt.start*It,dn=(Dt.start+Dt.count)*It;Ve!==null&&(Kt=Math.max(Kt,Ve.start*It),dn=Math.min(dn,(Ve.start+Ve.count)*It)),ct!==null?(Kt=Math.max(Kt,0),dn=Math.min(dn,ct.count)):Tt!=null&&(Kt=Math.max(Kt,0),dn=Math.min(dn,Tt.count));let Rn=dn-Kt;if(Rn<0||Rn===1/0)return;Ze.setup(fe,be,dt,ve,ct);let yn,mn=Xe;if(ct!==null&&(yn=z.get(ct),mn=_t,mn.setIndex(yn)),fe.isMesh)be.wireframe===!0?(xe.setLineWidth(be.wireframeLinewidth*Te()),mn.setMode(L.LINES)):mn.setMode(L.TRIANGLES);else if(fe.isLine){let At=be.linewidth;At===void 0&&(At=1),xe.setLineWidth(At*Te()),fe.isLineSegments?mn.setMode(L.LINES):fe.isLineLoop?mn.setMode(L.LINE_LOOP):mn.setMode(L.LINE_STRIP)}else fe.isPoints?mn.setMode(L.POINTS):fe.isSprite&&mn.setMode(L.TRIANGLES);if(fe.isBatchedMesh)if(fe._multiDrawInstances!==null)$r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mn.renderMultiDrawInstances(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount,fe._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))mn.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{let At=fe._multiDrawStarts,Tn=fe._multiDrawCounts,sn=fe._multiDrawCount,wi=ct?z.get(ct).bytesPerElement:1,Fr=me.get(be).currentProgram.getUniforms();for(let Si=0;Si<sn;Si++)Fr.setValue(L,"_gl_DrawID",Si),mn.render(At[Si]/wi,Tn[Si])}else if(fe.isInstancedMesh)mn.renderInstances(Kt,Rn,fe.count);else if(ve.isInstancedBufferGeometry){let At=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,Tn=Math.min(ve.instanceCount,At);mn.renderInstances(Kt,Rn,Tn)}else mn.render(Kt,Rn)};function fn(B,he,ve){B.transparent===!0&&B.side===xn&&B.forceSinglePass===!1?(B.side=Jn,B.needsUpdate=!0,en(B,he,ve),B.side=xs,B.needsUpdate=!0,en(B,he,ve),B.side=xn):en(B,he,ve)}this.compile=function(B,he,ve=null){ve===null&&(ve=B),p=rt.get(ve),p.init(he),b.push(p),ve.traverseVisible(function(fe){fe.isLight&&fe.layers.test(he.layers)&&(p.pushLight(fe),fe.castShadow&&p.pushShadow(fe))}),B!==ve&&B.traverseVisible(function(fe){fe.isLight&&fe.layers.test(he.layers)&&(p.pushLight(fe),fe.castShadow&&p.pushShadow(fe))}),p.setupLights();let be=new Set;return B.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;let Ve=fe.material;if(Ve)if(Array.isArray(Ve))for(let Qe=0;Qe<Ve.length;Qe++){let dt=Ve[Qe];fn(dt,ve,fe),be.add(dt)}else fn(Ve,ve,fe),be.add(Ve)}),p=b.pop(),be},this.compileAsync=function(B,he,ve=null){let be=this.compile(B,he,ve);return new Promise(fe=>{function Ve(){if(be.forEach(function(Qe){me.get(Qe).currentProgram.isReady()&&be.delete(Qe)}),be.size===0){fe(B);return}setTimeout(Ve,10)}re.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let Qt=null;function Hi(B){Qt&&Qt(B)}function Mi(){Ce.stop()}function oe(){Ce.start()}let Ce=new Cd;Ce.setAnimationLoop(Hi),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(B){Qt=B,Oe.setAnimationLoop(B),B===null?Ce.stop():Ce.start()},Oe.addEventListener("sessionstart",Mi),Oe.addEventListener("sessionend",oe),this.render=function(B,he){if(he!==void 0&&he.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),he.parent===null&&he.matrixWorldAutoUpdate===!0&&he.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(he),he=Oe.getCamera()),B.isScene===!0&&B.onBeforeRender(x,B,he,A),p=rt.get(B,b.length),p.init(he),b.push(p),K.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),j.setFromProjectionMatrix(K,Yi,he.reversedDepth),W=this.localClippingEnabled,le=ze.init(this.clippingPlanes,W),m=Me.get(B,y.length),m.init(),y.push(m),Oe.enabled===!0&&Oe.isPresenting===!0){let Ve=x.xr.getDepthSensingMesh();Ve!==null&&je(Ve,he,-1/0,x.sortObjects)}je(B,he,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(D,H),Se=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,Se&&mt.addToRenderList(m,B),this.info.render.frame++,le===!0&&ze.beginShadows();let ve=p.state.shadowsArray;ot.render(ve,B,he),le===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let be=m.opaque,fe=m.transmissive;if(p.setupLights(),he.isArrayCamera){let Ve=he.cameras;if(fe.length>0)for(let Qe=0,dt=Ve.length;Qe<dt;Qe++){let ct=Ve[Qe];St(be,fe,B,ct)}Se&&mt.render(B);for(let Qe=0,dt=Ve.length;Qe<dt;Qe++){let ct=Ve[Qe];Xt(m,B,ct,ct.viewport)}}else fe.length>0&&St(be,fe,B,he),Se&&mt.render(B),Xt(m,B,he);A!==null&&E===0&&(Ae.updateMultisampleRenderTarget(A),Ae.updateRenderTargetMipmap(A)),B.isScene===!0&&B.onAfterRender(x,B,he),Ze.resetDefaultState(),M=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],le===!0&&ze.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function je(B,he,ve,be){if(B.visible===!1)return;if(B.layers.test(he.layers)){if(B.isGroup)ve=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(he);else if(B.isLight)p.pushLight(B),B.castShadow&&p.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||j.intersectsSprite(B)){be&&Q.setFromMatrixPosition(B.matrixWorld).applyMatrix4(K);let Qe=ee.update(B),dt=B.material;dt.visible&&m.push(B,Qe,dt,ve,Q.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||j.intersectsObject(B))){let Qe=ee.update(B),dt=B.material;if(be&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),Q.copy(B.boundingSphere.center)):(Qe.boundingSphere===null&&Qe.computeBoundingSphere(),Q.copy(Qe.boundingSphere.center)),Q.applyMatrix4(B.matrixWorld).applyMatrix4(K)),Array.isArray(dt)){let ct=Qe.groups;for(let It=0,Dt=ct.length;It<Dt;It++){let Tt=ct[It],Kt=dt[Tt.materialIndex];Kt&&Kt.visible&&m.push(B,Qe,Kt,ve,Q.z,Tt)}}else dt.visible&&m.push(B,Qe,dt,ve,Q.z,null)}}let Ve=B.children;for(let Qe=0,dt=Ve.length;Qe<dt;Qe++)je(Ve[Qe],he,ve,be)}function Xt(B,he,ve,be){let fe=B.opaque,Ve=B.transmissive,Qe=B.transparent;p.setupLightsView(ve),le===!0&&ze.setGlobalState(x.clippingPlanes,ve),be&&xe.viewport(T.copy(be)),fe.length>0&&bn(fe,he,ve),Ve.length>0&&bn(Ve,he,ve),Qe.length>0&&bn(Qe,he,ve),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function St(B,he,ve,be){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[be.id]===void 0&&(p.state.transmissionRenderTarget[be.id]=new ci(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Ms:vi,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tn.workingColorSpace}));let Ve=p.state.transmissionRenderTarget[be.id],Qe=be.viewport||T;Ve.setSize(Qe.z*x.transmissionResolutionScale,Qe.w*x.transmissionResolutionScale);let dt=x.getRenderTarget(),ct=x.getActiveCubeFace(),It=x.getActiveMipmapLevel();x.setRenderTarget(Ve),x.getClearColor(P),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),Se&&mt.render(ve);let Dt=x.toneMapping;x.toneMapping=bs;let Tt=be.viewport;if(be.viewport!==void 0&&(be.viewport=void 0),p.setupLightsView(be),le===!0&&ze.setGlobalState(x.clippingPlanes,be),bn(B,ve,be),Ae.updateMultisampleRenderTarget(Ve),Ae.updateRenderTargetMipmap(Ve),re.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let dn=0,Rn=he.length;dn<Rn;dn++){let yn=he[dn],mn=yn.object,At=yn.geometry,Tn=yn.material,sn=yn.group;if(Tn.side===xn&&mn.layers.test(be.layers)){let wi=Tn.side;Tn.side=Jn,Tn.needsUpdate=!0,On(mn,ve,be,At,Tn,sn),Tn.side=wi,Tn.needsUpdate=!0,Kt=!0}}Kt===!0&&(Ae.updateMultisampleRenderTarget(Ve),Ae.updateRenderTargetMipmap(Ve))}x.setRenderTarget(dt,ct,It),x.setClearColor(P,k),Tt!==void 0&&(be.viewport=Tt),x.toneMapping=Dt}function bn(B,he,ve){let be=he.isScene===!0?he.overrideMaterial:null;for(let fe=0,Ve=B.length;fe<Ve;fe++){let Qe=B[fe],dt=Qe.object,ct=Qe.geometry,It=Qe.group,Dt=Qe.material;Dt.allowOverride===!0&&be!==null&&(Dt=be),dt.layers.test(ve.layers)&&On(dt,he,ve,ct,Dt,It)}}function On(B,he,ve,be,fe,Ve){B.onBeforeRender(x,he,ve,be,fe,Ve),B.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),fe.onBeforeRender(x,he,ve,be,B,Ve),fe.transparent===!0&&fe.side===xn&&fe.forceSinglePass===!1?(fe.side=Jn,fe.needsUpdate=!0,x.renderBufferDirect(ve,he,be,fe,B,Ve),fe.side=xs,fe.needsUpdate=!0,x.renderBufferDirect(ve,he,be,fe,B,Ve),fe.side=xn):x.renderBufferDirect(ve,he,be,fe,B,Ve),B.onAfterRender(x,he,ve,be,fe,Ve)}function en(B,he,ve){he.isScene!==!0&&(he=ge);let be=me.get(B),fe=p.state.lights,Ve=p.state.shadowsArray,Qe=fe.state.version,dt=pe.getParameters(B,fe.state,Ve,he,ve),ct=pe.getProgramCacheKey(dt),It=be.programs;be.environment=B.isMeshStandardMaterial?he.environment:null,be.fog=he.fog,be.envMap=(B.isMeshStandardMaterial?nt:Ie).get(B.envMap||be.environment),be.envMapRotation=be.environment!==null&&B.envMap===null?he.environmentRotation:B.envMapRotation,It===void 0&&(B.addEventListener("dispose",Pe),It=new Map,be.programs=It);let Dt=It.get(ct);if(Dt!==void 0){if(be.currentProgram===Dt&&be.lightsStateVersion===Qe)return ii(B,dt),Dt}else dt.uniforms=pe.getUniforms(B),B.onBeforeCompile(dt,x),Dt=pe.acquireProgram(dt,ct),It.set(ct,Dt),be.uniforms=dt.uniforms;let Tt=be.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Tt.clippingPlanes=ze.uniform),ii(B,dt),be.needsLights=zt(B),be.lightsStateVersion=Qe,be.needsLights&&(Tt.ambientLightColor.value=fe.state.ambient,Tt.lightProbe.value=fe.state.probe,Tt.directionalLights.value=fe.state.directional,Tt.directionalLightShadows.value=fe.state.directionalShadow,Tt.spotLights.value=fe.state.spot,Tt.spotLightShadows.value=fe.state.spotShadow,Tt.rectAreaLights.value=fe.state.rectArea,Tt.ltc_1.value=fe.state.rectAreaLTC1,Tt.ltc_2.value=fe.state.rectAreaLTC2,Tt.pointLights.value=fe.state.point,Tt.pointLightShadows.value=fe.state.pointShadow,Tt.hemisphereLights.value=fe.state.hemi,Tt.directionalShadowMap.value=fe.state.directionalShadowMap,Tt.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,Tt.spotShadowMap.value=fe.state.spotShadowMap,Tt.spotLightMatrix.value=fe.state.spotLightMatrix,Tt.spotLightMap.value=fe.state.spotLightMap,Tt.pointShadowMap.value=fe.state.pointShadowMap,Tt.pointShadowMatrix.value=fe.state.pointShadowMatrix),be.currentProgram=Dt,be.uniformsList=null,Dt}function Sn(B){if(B.uniformsList===null){let he=B.currentProgram.getUniforms();B.uniformsList=_o.seqWithValue(he.seq,B.uniforms)}return B.uniformsList}function ii(B,he){let ve=me.get(B);ve.outputColorSpace=he.outputColorSpace,ve.batching=he.batching,ve.batchingColor=he.batchingColor,ve.instancing=he.instancing,ve.instancingColor=he.instancingColor,ve.instancingMorph=he.instancingMorph,ve.skinning=he.skinning,ve.morphTargets=he.morphTargets,ve.morphNormals=he.morphNormals,ve.morphColors=he.morphColors,ve.morphTargetsCount=he.morphTargetsCount,ve.numClippingPlanes=he.numClippingPlanes,ve.numIntersection=he.numClipIntersection,ve.vertexAlphas=he.vertexAlphas,ve.vertexTangents=he.vertexTangents,ve.toneMapping=he.toneMapping}function si(B,he,ve,be,fe){he.isScene!==!0&&(he=ge),Ae.resetTextureUnits();let Ve=he.fog,Qe=be.isMeshStandardMaterial?he.environment:null,dt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:lr,ct=(be.isMeshStandardMaterial?nt:Ie).get(be.envMap||Qe),It=be.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,Dt=!!ve.attributes.tangent&&(!!be.normalMap||be.anisotropy>0),Tt=!!ve.morphAttributes.position,Kt=!!ve.morphAttributes.normal,dn=!!ve.morphAttributes.color,Rn=bs;be.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Rn=x.toneMapping);let yn=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,mn=yn!==void 0?yn.length:0,At=me.get(be),Tn=p.state.lights;if(le===!0&&(W===!0||B!==_)){let ri=B===_&&be.id===M;ze.setState(be,B,ri)}let sn=!1;be.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Tn.state.version||At.outputColorSpace!==dt||fe.isBatchedMesh&&At.batching===!1||!fe.isBatchedMesh&&At.batching===!0||fe.isBatchedMesh&&At.batchingColor===!0&&fe.colorTexture===null||fe.isBatchedMesh&&At.batchingColor===!1&&fe.colorTexture!==null||fe.isInstancedMesh&&At.instancing===!1||!fe.isInstancedMesh&&At.instancing===!0||fe.isSkinnedMesh&&At.skinning===!1||!fe.isSkinnedMesh&&At.skinning===!0||fe.isInstancedMesh&&At.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&At.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&At.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&At.instancingMorph===!1&&fe.morphTexture!==null||At.envMap!==ct||be.fog===!0&&At.fog!==Ve||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==ze.numPlanes||At.numIntersection!==ze.numIntersection)||At.vertexAlphas!==It||At.vertexTangents!==Dt||At.morphTargets!==Tt||At.morphNormals!==Kt||At.morphColors!==dn||At.toneMapping!==Rn||At.morphTargetsCount!==mn)&&(sn=!0):(sn=!0,At.__version=be.version);let wi=At.currentProgram;sn===!0&&(wi=en(be,he,fe));let Fr=!1,Si=!1,ko=!1,En=wi.getUniforms(),Ii=At.uniforms;if(xe.useProgram(wi.program)&&(Fr=!0,Si=!0,ko=!0),be.id!==M&&(M=be.id,Si=!0),Fr||_!==B){xe.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),En.setValue(L,"projectionMatrix",B.projectionMatrix),En.setValue(L,"viewMatrix",B.matrixWorldInverse);let gi=En.map.cameraPosition;gi!==void 0&&gi.setValue(L,Y.setFromMatrixPosition(B.matrixWorld)),ue.logarithmicDepthBuffer&&En.setValue(L,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(be.isMeshPhongMaterial||be.isMeshToonMaterial||be.isMeshLambertMaterial||be.isMeshBasicMaterial||be.isMeshStandardMaterial||be.isShaderMaterial)&&En.setValue(L,"isOrthographic",B.isOrthographicCamera===!0),_!==B&&(_=B,Si=!0,ko=!0)}if(fe.isSkinnedMesh){En.setOptional(L,fe,"bindMatrix"),En.setOptional(L,fe,"bindMatrixInverse");let ri=fe.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),En.setValue(L,"boneTexture",ri.boneTexture,Ae))}fe.isBatchedMesh&&(En.setOptional(L,fe,"batchingTexture"),En.setValue(L,"batchingTexture",fe._matricesTexture,Ae),En.setOptional(L,fe,"batchingIdTexture"),En.setValue(L,"batchingIdTexture",fe._indirectTexture,Ae),En.setOptional(L,fe,"batchingColorTexture"),fe._colorsTexture!==null&&En.setValue(L,"batchingColorTexture",fe._colorsTexture,Ae));let Pi=ve.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&Be.update(fe,ve,wi),(Si||At.receiveShadow!==fe.receiveShadow)&&(At.receiveShadow=fe.receiveShadow,En.setValue(L,"receiveShadow",fe.receiveShadow)),be.isMeshGouraudMaterial&&be.envMap!==null&&(Ii.envMap.value=ct,Ii.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===!1?-1:1),be.isMeshStandardMaterial&&be.envMap===null&&he.environment!==null&&(Ii.envMapIntensity.value=he.environmentIntensity),Si&&(En.setValue(L,"toneMappingExposure",x.toneMappingExposure),At.needsLights&&bt(Ii,ko),Ve&&be.fog===!0&&Ee.refreshFogUniforms(Ii,Ve),Ee.refreshMaterialUniforms(Ii,be,N,G,p.state.transmissionRenderTarget[B.id]),_o.upload(L,Sn(At),Ii,Ae)),be.isShaderMaterial&&be.uniformsNeedUpdate===!0&&(_o.upload(L,Sn(At),Ii,Ae),be.uniformsNeedUpdate=!1),be.isSpriteMaterial&&En.setValue(L,"center",fe.center),En.setValue(L,"modelViewMatrix",fe.modelViewMatrix),En.setValue(L,"normalMatrix",fe.normalMatrix),En.setValue(L,"modelMatrix",fe.matrixWorld),be.isShaderMaterial||be.isRawShaderMaterial){let ri=be.uniformsGroups;for(let gi=0,Vc=ri.length;gi<Vc;gi++){let Qs=ri[gi];Ut.update(Qs,wi),Ut.bind(Qs,wi)}}return wi}function bt(B,he){B.ambientLightColor.needsUpdate=he,B.lightProbe.needsUpdate=he,B.directionalLights.needsUpdate=he,B.directionalLightShadows.needsUpdate=he,B.pointLights.needsUpdate=he,B.pointLightShadows.needsUpdate=he,B.spotLights.needsUpdate=he,B.spotLightShadows.needsUpdate=he,B.rectAreaLights.needsUpdate=he,B.hemisphereLights.needsUpdate=he}function zt(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(B,he,ve){let be=me.get(B);be.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,be.__autoAllocateDepthBuffer===!1&&(be.__useRenderToTexture=!1),me.get(B.texture).__webglTexture=he,me.get(B.depthTexture).__webglTexture=be.__autoAllocateDepthBuffer?void 0:ve,be.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,he){let ve=me.get(B);ve.__webglFramebuffer=he,ve.__useDefaultFramebuffer=he===void 0};let Xn=L.createFramebuffer();this.setRenderTarget=function(B,he=0,ve=0){A=B,S=he,E=ve;let be=!0,fe=null,Ve=!1,Qe=!1;if(B){let ct=me.get(B);if(ct.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(L.FRAMEBUFFER,null),be=!1;else if(ct.__webglFramebuffer===void 0)Ae.setupRenderTarget(B);else if(ct.__hasExternalTextures)Ae.rebindTextures(B,me.get(B.texture).__webglTexture,me.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let Tt=B.depthTexture;if(ct.__boundDepthTexture!==Tt){if(Tt!==null&&me.has(Tt)&&(B.width!==Tt.image.width||B.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(B)}}let It=B.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Qe=!0);let Dt=me.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Dt[he])?fe=Dt[he][ve]:fe=Dt[he],Ve=!0):B.samples>0&&Ae.useMultisampledRTT(B)===!1?fe=me.get(B).__webglMultisampledFramebuffer:Array.isArray(Dt)?fe=Dt[ve]:fe=Dt,T.copy(B.viewport),C.copy(B.scissor),R=B.scissorTest}else T.copy(Z).multiplyScalar(N).floor(),C.copy(J).multiplyScalar(N).floor(),R=q;if(ve!==0&&(fe=Xn),xe.bindFramebuffer(L.FRAMEBUFFER,fe)&&be&&xe.drawBuffers(B,fe),xe.viewport(T),xe.scissor(C),xe.setScissorTest(R),Ve){let ct=me.get(B.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+he,ct.__webglTexture,ve)}else if(Qe){let ct=he;for(let It=0;It<B.textures.length;It++){let Dt=me.get(B.textures[It]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+It,Dt.__webglTexture,ve,ct)}}else if(B!==null&&ve!==0){let ct=me.get(B.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ct.__webglTexture,ve)}M=-1},this.readRenderTargetPixels=function(B,he,ve,be,fe,Ve,Qe,dt=0){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=me.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Qe!==void 0&&(ct=ct[Qe]),ct){xe.bindFramebuffer(L.FRAMEBUFFER,ct);try{let It=B.textures[dt],Dt=It.format,Tt=It.type;if(!ue.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}he>=0&&he<=B.width-be&&ve>=0&&ve<=B.height-fe&&(B.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt),L.readPixels(he,ve,be,fe,ut.convert(Dt),ut.convert(Tt),Ve))}finally{let It=A!==null?me.get(A).__webglFramebuffer:null;xe.bindFramebuffer(L.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(B,he,ve,be,fe,Ve,Qe,dt=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=me.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Qe!==void 0&&(ct=ct[Qe]),ct)if(he>=0&&he<=B.width-be&&ve>=0&&ve<=B.height-fe){xe.bindFramebuffer(L.FRAMEBUFFER,ct);let It=B.textures[dt],Dt=It.format,Tt=It.type;if(!ue.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.bufferData(L.PIXEL_PACK_BUFFER,Ve.byteLength,L.STREAM_READ),B.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt),L.readPixels(he,ve,be,fe,ut.convert(Dt),ut.convert(Tt),0);let dn=A!==null?me.get(A).__webglFramebuffer:null;xe.bindFramebuffer(L.FRAMEBUFFER,dn);let Rn=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await td(L,Rn,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ve),L.deleteBuffer(Kt),L.deleteSync(Rn),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,he=null,ve=0){let be=Math.pow(2,-ve),fe=Math.floor(B.image.width*be),Ve=Math.floor(B.image.height*be),Qe=he!==null?he.x:0,dt=he!==null?he.y:0;Ae.setTexture2D(B,0),L.copyTexSubImage2D(L.TEXTURE_2D,ve,0,0,Qe,dt,fe,Ve),xe.unbindTexture()};let cs=L.createFramebuffer(),$s=L.createFramebuffer();this.copyTextureToTexture=function(B,he,ve=null,be=null,fe=0,Ve=null){Ve===null&&(fe!==0?($r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ve=fe,fe=0):Ve=0);let Qe,dt,ct,It,Dt,Tt,Kt,dn,Rn,yn=B.isCompressedTexture?B.mipmaps[Ve]:B.image;if(ve!==null)Qe=ve.max.x-ve.min.x,dt=ve.max.y-ve.min.y,ct=ve.isBox3?ve.max.z-ve.min.z:1,It=ve.min.x,Dt=ve.min.y,Tt=ve.isBox3?ve.min.z:0;else{let Pi=Math.pow(2,-fe);Qe=Math.floor(yn.width*Pi),dt=Math.floor(yn.height*Pi),B.isDataArrayTexture?ct=yn.depth:B.isData3DTexture?ct=Math.floor(yn.depth*Pi):ct=1,It=0,Dt=0,Tt=0}be!==null?(Kt=be.x,dn=be.y,Rn=be.z):(Kt=0,dn=0,Rn=0);let mn=ut.convert(he.format),At=ut.convert(he.type),Tn;he.isData3DTexture?(Ae.setTexture3D(he,0),Tn=L.TEXTURE_3D):he.isDataArrayTexture||he.isCompressedArrayTexture?(Ae.setTexture2DArray(he,0),Tn=L.TEXTURE_2D_ARRAY):(Ae.setTexture2D(he,0),Tn=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,he.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,he.unpackAlignment);let sn=L.getParameter(L.UNPACK_ROW_LENGTH),wi=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Fr=L.getParameter(L.UNPACK_SKIP_PIXELS),Si=L.getParameter(L.UNPACK_SKIP_ROWS),ko=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,yn.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yn.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,It),L.pixelStorei(L.UNPACK_SKIP_ROWS,Dt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Tt);let En=B.isDataArrayTexture||B.isData3DTexture,Ii=he.isDataArrayTexture||he.isData3DTexture;if(B.isDepthTexture){let Pi=me.get(B),ri=me.get(he),gi=me.get(Pi.__renderTarget),Vc=me.get(ri.__renderTarget);xe.bindFramebuffer(L.READ_FRAMEBUFFER,gi.__webglFramebuffer),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,Vc.__webglFramebuffer);for(let Qs=0;Qs<ct;Qs++)En&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,me.get(B).__webglTexture,fe,Tt+Qs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,me.get(he).__webglTexture,Ve,Rn+Qs)),L.blitFramebuffer(It,Dt,Qe,dt,Kt,dn,Qe,dt,L.DEPTH_BUFFER_BIT,L.NEAREST);xe.bindFramebuffer(L.READ_FRAMEBUFFER,null),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(fe!==0||B.isRenderTargetTexture||me.has(B)){let Pi=me.get(B),ri=me.get(he);xe.bindFramebuffer(L.READ_FRAMEBUFFER,cs),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,$s);for(let gi=0;gi<ct;gi++)En?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pi.__webglTexture,fe,Tt+gi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pi.__webglTexture,fe),Ii?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ri.__webglTexture,Ve,Rn+gi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ri.__webglTexture,Ve),fe!==0?L.blitFramebuffer(It,Dt,Qe,dt,Kt,dn,Qe,dt,L.COLOR_BUFFER_BIT,L.NEAREST):Ii?L.copyTexSubImage3D(Tn,Ve,Kt,dn,Rn+gi,It,Dt,Qe,dt):L.copyTexSubImage2D(Tn,Ve,Kt,dn,It,Dt,Qe,dt);xe.bindFramebuffer(L.READ_FRAMEBUFFER,null),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ii?B.isDataTexture||B.isData3DTexture?L.texSubImage3D(Tn,Ve,Kt,dn,Rn,Qe,dt,ct,mn,At,yn.data):he.isCompressedArrayTexture?L.compressedTexSubImage3D(Tn,Ve,Kt,dn,Rn,Qe,dt,ct,mn,yn.data):L.texSubImage3D(Tn,Ve,Kt,dn,Rn,Qe,dt,ct,mn,At,yn):B.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ve,Kt,dn,Qe,dt,mn,At,yn.data):B.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ve,Kt,dn,yn.width,yn.height,mn,yn.data):L.texSubImage2D(L.TEXTURE_2D,Ve,Kt,dn,Qe,dt,mn,At,yn);L.pixelStorei(L.UNPACK_ROW_LENGTH,sn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,wi),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fr),L.pixelStorei(L.UNPACK_SKIP_ROWS,Si),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ko),Ve===0&&he.generateMipmaps&&L.generateMipmap(Tn),xe.unbindTexture()},this.initRenderTarget=function(B){me.get(B).__webglFramebuffer===void 0&&Ae.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Ae.setTextureCube(B,0):B.isData3DTexture?Ae.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Ae.setTexture2DArray(B,0):Ae.setTexture2D(B,0),xe.unbindTexture()},this.resetState=function(){S=0,E=0,A=null,xe.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tn._getDrawingBufferColorSpace(e),t.unpackColorSpace=tn._getUnpackColorSpace()}};function px(i=!1){let e=i?3:0,t=null,n=0,s=0,r=0,o=0,a=0;function c(){t=null,n=s=r=o=0}function l(h,u){if(!u)return c(),!1;let f=t===null?0:h-t;if(t=h,f<=0)return!1;if(a>0)return a-=f,!1;if(n+=Jt(f,.4),s++,n<.8||s<3)return!1;let d=s/n;if(n=s=0,r=d<[48,36,28,0][e]?r+1:0,o=d>55?o+1:0,r>=2)e=d<12?3:e+1;else if(e>(i?3:0)&&o>=10)e--;else return!1;return c(),a=1.5,!0}return{get level(){return e},sample:l,reset:c}}function mx(i){let e=i.getContext?.(),t=e?.getExtension("WEBGL_debug_renderer_info");return!!t&&/swiftshader|llvmpipe|software rasterizer|microsoft basic render/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL))}function gx(i,e,t,n){return Jt(n,1.55,1800/e,Math.sqrt(21e5/(e*t)))*[1,.81,.62,.36][i]}function Bd(){let i=[2048,1024,512,0][mi.level];_n.shadowMap.enabled=i!==0,Nt.shadow.mapSize.x!==i&&(Nt.shadow.map?.dispose(),Nt.shadow.map=null,i&&Nt.shadow.mapSize.set(i,i)),Nt.castShadow=!!i}var Dc=[];function Ys(i,e,t,n,s){if(gt)return;let r=new Map;for(let o of t){let a=Math.floor(o[0]/16)+":"+Math.floor(o[2]/16);r.has(a)||r.set(a,[]),r.get(a).push(o)}for(let o of r.values()){let a=_e(i,e,o,!1,n);a.computeBoundingSphere(),Dc.push({mesh:a,total:o.length,range:s})}}var Dd=new te,bu=[];function Od(i,e){i.isInstancedMesh&&i.computeBoundingSphere(),bu.push({mesh:i,range:e,bounds:i.boundingSphere||i.geometry.boundingSphere})}function xx(){for(let{mesh:e,range:t,bounds:n}of bu)e.visible=n.center.distanceTo(Re.position)<t+n.radius;let i=mi.level;for(let{mesh:e,total:t,range:n}of Dc){let s=e.parent;if(!s.visible||s.scale.y<.2||i===3){e.visible=!1;continue}s.updateWorldMatrix(!0,!1),Dd.copy(e.boundingSphere.center).applyMatrix4(s.matrixWorld);let o=lt(0,Dd.distanceTo(Re.position)-e.boundingSphere.radius)/(n*[1,.76,.52][i]);e.visible=o<1,e.visible&&(e.count=Math.ceil(t*(1-$e(.2,1,o))*[1,.68,.32][i]))}}function yx(i,e,t){let n=i.geometry,s=16*t,r=new te;for(let o=0;o<e;o+=s)for(let a=0;a<e;a+=s){let c=new cn,l=new Ai,h=[];for(let[f,d]of Object.entries(n.attributes))c.setAttribute(f,d);for(let f=o;f<=Jt(e,o+s);f+=t)for(let d=a;d<=Jt(e,a+s);d+=t){let g=f*(e+1)+d,v=g+t*(e+1);l.expandByPoint(r.fromBufferAttribute(n.attributes.position,g)),f<Jt(e,o+s)&&d<Jt(e,a+s)&&h.push(g,v,g+t,v,v+t,g+t)}c.setIndex(h),c.boundingSphere=l.getBoundingSphere(new Fi);let u=new Mn(c,i.material);ne.add(u),Od(u,2/ne.fog.density)}ne.remove(i)}var de=i=>document.querySelector(i),zn=de("canvas"),Wn=de("input"),wn=de("#action"),un={},Fc=["Eons","Falling Up","Soulshift","Worlds Within","Afterlife"],ae=(...i)=>new te(...i),Pn=i=>new Pt(i),{sin:U,cos:ie,PI:ye,abs:Ne,sqrt:Uc,min:Jt,max:lt,exp:Wt}=Math,Mt=2*ye,ht=(i,e=0,t=1)=>lt(e,Jt(i,t)),Vt=(i,e,t)=>i+(e-i)*t,$e=(i,e,t)=>(t=ht((t-i)/(e-i)),t*t*(3-2*t)),To=13;function Fe(i=0,e=1){return To=To*16807%2147483647,Vt(i,e,To/2147483647)}var _n=new _c({canvas:zn,antialias:!1,powerPreference:"high-performance"}),Re=new Yn(64,1,.055,850),Fd=new aa,gt=mx(_n),mi=px(gt);_n.shadowMap.enabled=!gt;_n.shadowMap.type=Sl;function _a(){return ht(2*Math.atan(.86/(innerWidth/innerHeight))*180/ye,64,126)}function Mu(){Re.fov=_a(),_n.setPixelRatio(gx(mi.level,innerWidth,innerHeight,devicePixelRatio)),_n.setSize(innerWidth,innerHeight),Re.aspect=innerWidth/innerHeight,Re.updateProjectionMatrix()}Mu();onresize=Mu;var ne,jt,Nt,Tr,qe,xt=0,st,ni,Eo,Cr=[],Ma=[],F=ae(),et,Ft,Ni,Bi=[0,0],Nn,kn,Ts=!1,Cc=0,Ud=0,Ao;function He(i,e=3){if(!Ts)return;let t=kn.createOscillator(),n=kn.createGain(),s=kn.currentTime;t.frequency.value=110*2**(i/12),n.gain.setValueAtTime(0,s),n.gain.linearRampToValueAtTime(.068,s+.09),n.gain.exponentialRampToValueAtTime(1e-4,s+e),t.connect(n).connect(Ao),t.start(),t.stop(s+e)}de("#sound").onclick=()=>{kn||(kn=new AudioContext,Ao=kn.createGain(),Ao.connect(kn.destination)),Ts=!Ts,Ao.gain.value=+Ts,de("#sound").textContent=Ts?"Sound on":"Sound off",He(19)};function Je(i){de("#toast").textContent=i,Cc=3,He(24),He(31)}function Gt(i){de("#mission").textContent!==i&&(de("#mission").textContent=i)}function ln(i){de("#meter").textContent!==i&&(de("#meter").textContent=i)}function $n(i,e){wn.hidden=!i,wn.textContent!==i&&(wn.textContent=i),Eo=e}wn.onclick=()=>Eo?.();function se(i=ne,e=0,t=0,n=0){let s=new ms;return i.add(s),s.position.set(e,t,n),s}var Ge=new Bs,tt=new pr(1,0),we=new pr(1,gt?0:1),Rt=new dr(1,1,gt?5:9),Le=new Ln(1,1,1,gt?5:12),Dr={};function V(i,e,t,n=0,s=0,r=0,o=1,a=o,c=o,l=!1){let h=t.isMaterial?t:Dr[t+l]??=l?new yt({color:t}):new gn({color:t,flatShading:!0,roughness:.86}),u=new Mn(e,h);return i.add(u),u.position.set(n,s,r),u.scale.set(o,a,c),u.castShadow=u.receiveShadow=!l,u}function Ue(i,...e){return V(i,Ge,...e)}function it(i,e,t,n,s,r=16768392){return V(i,new Ji(s,s*.017,gt?3:6,gt?32:80),r,e,t,n,1,1,1,!0)}function pn(i,e,t,n=1,s=150){let r=document.createElement("button");r.className="tag",r.textContent=e,de("#tags").append(r),r.onclick=t;let o={el:r,obj:i,dy:n,range:s,fn:t,enabled:!0};return Cr.push(o),Ma.push(o),o}function vx(i){if(Ye)return;let e=new Et(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2);Fd.setFromCamera(e,Re);let t=Ma.filter(s=>s.enabled&&s.obj.visible&&Re.position.distanceTo(s.obj.getWorldPosition(ae()))<s.range),n=Fd.intersectObjects(t.map(s=>s.obj),!0)[0];if(n){let s=n.object;for(;s;){let r=t.find(o=>o.obj===s);if(r){r.fn();return}s=s.parent}}}function Vi(){if(Ye)return ae();let i=+!!(un.KeyD||un.ArrowRight)-!!(un.KeyA||un.ArrowLeft)+Bi[0],e=+!!(un.KeyS||un.ArrowDown)-!!(un.KeyW||un.ArrowUp)+Bi[1];return ae(i,0,e).clampLength(0,1).applyAxisAngle(ae(0,1,0),et)}function ba(i,e=Ft){Re.position.copy(i),Re.rotation.set(e,et,0,"YXZ")}function _x(i,e,t=7,n=46){F.addScaledVector(Vi(),i*t*(un.ShiftLeft?1.85:1)),F.x=ht(F.x,-n,n),F.z=ht(F.z,-n,n),F.y=e(F.x,F.z)+2.25,ba(F)}function js(i,e,t=.012){ne.fog=new vs(e,t),Tr=new fo(16774888,12101570,1.63),ne.add(Tr),Nt=new po(16769198,2.22),Nt.position.set(42,53,-38),Nt.castShadow=!0,Bd(),Object.assign(Nt.shadow.camera,{left:-52,right:52,bottom:-52,top:52,near:.5,far:180}),Nt.shadow.normalBias=.04,Nt.shadow.bias=-24e-5,ne.add(Nt),jt=V(ne,new Zi(610,48,32),new Vn({side:Jn,depthWrite:!1,uniforms:{high:{value:Pn(i)},low:{value:Pn(e)},time:{value:0},night:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
}`})),jt.castShadow=!1,jt.receiveShadow=!1}function wu(i){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a *= 1.-smoothstep(.06,.5,length(gl_PointCoord-.5));`)},i.depthWrite=!1,i}function Zs(i=1200,e=16772523,t=.082){let n=new cn,s=[];for(let o=0;o<i;o++)s.push(Fe(-44,44),Fe(.4,22),Fe(-44,44));n.setAttribute("position",new Bt(s,3));let r=new Vs(n,wu(new Os({size:t*1.32,color:e,transparent:!0,opacity:.83})));return ne.add(r),r}function _e(i,e,t,n=!0,s=new gn({flatShading:!0})){let r=new so(e,s,t.length),o=new In;return t.forEach(([a,c,l,h,u,f,d,g=0,v=0,m=0],p)=>{o.position.set(a,c,l),o.scale.set(h,u,f),o.rotation.set(g,v,m),o.updateMatrix(),r.setMatrixAt(p,o.matrix),r.setColorAt(p,Pn(d))}),r.castShadow=n,r.receiveShadow=!0,i.add(r),r}function bx(i=6913432){let e=[];for(let t=0;t<130;t++){let n=Fe(0,Mt),s=Fe(78,165),r=Fe(13,50);e.push([U(n)*s,-15,ie(n)*s,r,Fe(23,70),r,i,Fe(-.2,.2),n,Fe(-.3,.3)])}_e(ne,tt,e,!1)}function Su(i,e,t=170,n=156){let s=new Un(t,t,n,n);s.rotateX(-ye/2);let r=s.attributes.position,o=[];for(let c=0;c<r.count;c++){let l=r.getX(c),h=r.getZ(c),u=i(l,h);r.setY(c,u),o.push(...Pn(e(l,h,u)).multiplyScalar(Fe(.79,1.02)).toArray())}if(gt&&n%2===0&&t!==2200){let c=[];for(let l=0;l<n;l+=2)for(let h=0;h<n;h+=2){let u=l*(n+1)+h,f=u+2*(n+1);c.push(u,f,u+2,f,f+2,u+2)}s.setIndex(c)}s.setAttribute("color",new Bt(o,3)),s.computeVertexNormals();let a=V(ne,s,new gn({flatShading:!0,vertexColors:!0}));return a.castShadow=!1,gt&&t>170&&yx(a,n,t===2200?1:2),Fo(a,0,t/6,t/6,.12),a}function ls(i,e,t){let n=[],s=[];for(let[r,o,a,c]of e){n.push([r,o+1.8*c,a,.32*c,4.5*c,.31*c,5519417,0,0,.05]);for(let l=0;l<9;l++){let h=l*2.4,u=l/9*2.5*c;s.push([r+u*ie(h),o+(5-l*.17)*c,a+u*U(h),c*Fe(1,2),c*Fe(.85,1.5),c*Fe(1,1.9),t[l%t.length],0,h,.15])}}_e(i,Le,n),_e(i,qe===0&&e.length>65?tt:we,s),dy(i,s)}function Tu(i,e,t,n=27e3){let s=[],r=[];for(let a=0;a<n;a++){let c=Fe(-40,40),l=Fe(-36,39);if(!t(c,l))continue;let h=e(c,l),u=Fe(.12,.61);s.push([c,h+u*.35,l,.041,u,.043,[10399300,8493372,15125351,6587701][a%4],.14,0,Fe(-.45,.45)]),a%9==0&&r.push([c,h+u*.73,l,.091,.067,.091,[16772283,16225863,16763305,16777215][a%4]])}let o=new ui;o.onBeforeCompile=a=>{a.uniforms.clock=Cs,a.vertexShader=`uniform float clock;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x+=sin(clock*1.7+instanceMatrix[3].x*.77+instanceMatrix[3].z*.3)*.85*(position.y+.5);`)},Ys(i,new dr(1,1,3,1,!0),s,o,48),Ys(i,tt,r,new ui,45)}var Cs={value:0};function wa(i,e){let t=V(ne,new Un(380,380),Zd(i),0,e,0);return t.rotation.x=-ye/2,t.castShadow=t.receiveShadow=!1,t}function Dn(i,e,t,n,s=16771733){let r=se(i,e,t,n);return V(r,new Gs(1),s,0,0,0,.36,.85,.36,!0),it(r,0,0,0,1.07,s),it(r,0,0,0,.93,s).rotation.y=1.2,r}function Mx(){js(3440574,16767667,.0095);let i=(x,w)=>.45*U(.18*x+.1*w)+.34*ie(.34*w)+.21*U(.55*x)+.023*lt(0,Ne(x)-10)**1.89+lt(0,w-12)*.38-2.4*Wt(-((x-7*U(w*.13))**2)/17),e=Su(i,()=>16777215),t=wa(2006186,-1.3),n=se(),s=se(),r=Zs(),o=[];Vy(i,s);for(let x=0;x<230;x++){let w=Fe(-44,44),S=Fe(-39,35);Ne(w)<9||i(w,S)<.3||S>9&&Ne(w)<14||o.push([w,i(w,S),S,Fe(.45,1.32)])}ls(ne,o.filter(x=>x[2]>12),[6914122,10068548,7635780]),ls(n,o,[6586934,12364611,11188286,5406279]),Tu(n,i,(x,w)=>i(x,w)>-.3);let a=Xy(s,i);for(let x=0;x<500;x++)Fe();let c=["Dune sea","Sun dynasty","Wildwood","Inland sea"],l=[14063701,10717525,7838271,6327672],h=[10248524,1927317,1469320,2699370],u=[16764576,16768432,12446680,16756116],f=.33;F.set(0,0,34),Ft=-.156,Wn.hidden=!1,Wn.value=330;let d=Ox(s,i),g=gy(s,t),v=ay(i,t,s,n,c),m=Ux(i,t),p=Yx(i,t,s),y=Gy(i,t),b=nv(ne,i);ni=x=>{f=Vt(f,+Wn.value/1e3,1-Wt(-4*x));let w=f*3,S=Jt(2,Math.floor(w)),E=$e(0,1,w-S),A=Math.round(w),M=$e(.82,1.9,w),_=$e(2.04,3,w),T=C=>Pn(C[S]).lerp(Pn(C[S+1]),E);e.material.color.copy(T(l)),jt.material.uniforms.high.value.copy(T(h)),jt.material.uniforms.low.value.copy(T(u)),ne.fog.color.copy(T(u)),Nt.position.set(42*ie(f*3.6),13+16*U(f*ye),-45),t.position.y=-3.5+2.64*$e(0,.89,w)+6*_,s.scale.y=.001+$e(.05,.92,w)*(1-.81*$e(1.06,2.12,w)),s.visible=w>.09,n.scale.y=.001+M,n.visible=M>.14,r.rotation.y=xt*.012,p.before(w),_x(x,(C,R)=>lt(i(C,R),t.position.y-.54),8,35),a(w),g(xt),d(st),v(w,f),m(x,w),p.after(),y(w),b(w)}}function wx(){js(2565724,16758664,.004),jt.material.uniforms.night.value=.54,Zs(2300);let i=[],e=[],t=0,n=null,s=new Set([0]),r=ae(0,1,0),o=ae(0,0,-1),a=0,c=[[0,-12,20,12,8957788,"Home"],[-21,6,-29,11,16489829,"Ember"],[20,19,-50,16,5942168,"Jade"],[48,-10,6,10,11323125,"Frost"],[-42,32,19,9,14323917,"Rose"]];function l(v){if(v===t||n)return;let m=e[v],p=F.clone().sub(m.position).normalize(),y=m.position.clone().addScaledVector(p,c[v][3]+1.7),b=p.clone().cross(r);b.length()<.1&&(b=ae(1,0,0)),n={t:0,start:F.clone(),end:y,i:v,normal:p,side:b.normalize(),rot:Re.quaternion.clone()},He(7,4)}c.forEach(([v,m,p,y,b,x],w)=>{let S=se(ne,v,m,p);e.push(S),kc(S,y,b);let E=[],A=[];for(let M=0;M<74;M++){let _=new Kn().setFromUnitVectors(ae(0,1,0),ae(Fe(-1,1),Fe(-1,1),Fe(-1,1)).normalize()),T=ae(0,1,0).applyQuaternion(_);if(T.y>.66)continue;let C=T.multiplyScalar(y),R=new An().setFromQuaternion(_);A.push([...C.toArray(),Fe(.5,2),Fe(1,5),Fe(.65,2),M%3?b:4608104,R.x,R.y,R.z])}if(Zy(S,y,w,A),w>0){let M=it(S,0,y+2,0,2.7);M.rotation.y=-.4}pn(S,x,()=>l(w),y*.45,200)});for(let v=0;v<480;v++){let m=Fe(0,Mt),p=Fe(65,150);i.push([ie(m)*p,Fe(-65,55),U(m)*p,Fe(.1,2.1),Fe(.25,4),Fe(.23,2),7431818,m,m])}_e(ne,tt,i,!1),F.set(0,1.7,20),Ft=.18;let h=ly(e,c,l),u=kx(e,c,l);bi("Lifeboat",()=>"Choose Pilot skiff on each planet. Steer with WASD. Brake with Space to collect a crew below 5 m per second. Dock below 4. Each crew can tune one transmitter for you. Spend two cells at the green dock with Q to improve thrust. "+(ce.fleet?.jobs.length||0)+" of 15 crews. Cells "+(ce.fleet?.cells||0)+".");let f=jx(e),d=jy(e,c),g=pt("Pilot skiff",()=>{!n&&!Zt&&Zx(t,c)});ni=v=>{if(Zt)return Zt.update(v);if(f(t,n),g.hidden=!!n,n){let m=n;m.t=Jt(1,m.t+v*.49);let p=$e(0,1,m.t);F.lerpVectors(m.start,m.end,p).addScaledVector(m.side,U(ye*p)*7).addScaledVector(r,U(ye*p)*8),Re.position.copy(F),Re.up.copy(r.clone().lerp(m.normal,p).normalize()),Re.lookAt(e[m.i].position),Re.quaternion.slerp(m.rot,1-$e(0,.45,p));let y=ae(0,1,0).projectOnPlane(m.normal);y.length()<.1&&(y=ae(0,0,-1).projectOnPlane(m.normal));let b=new Kn().setFromRotationMatrix(new $t().lookAt(ae(),y.normalize().addScaledVector(m.normal,-.13),m.normal));Re.quaternion.slerp(b,$e(.56,1,p)),Re.fov=_a()+U(ye*p)*Jt(28,137-_a()),Re.updateProjectionMatrix(),m.t>=1&&(t=m.i,r.copy(m.normal),o.copy(ae(0,1,0).projectOnPlane(r)),o.length()<.1&&o.copy(ae(0,0,-1).projectOnPlane(r)),o.normalize(),Ft=-.13,et=a=0,s.add(t),n=null,Je(s.size===5?"Five skies, one orbit":c[t][5]),s.size===5&&Gt("All five worlds visited. Walk around any horizon."))}else{o.applyAxisAngle(r,et-a),a=et;let m=o.clone().cross(r).normalize(),p=Vi().applyAxisAngle(ae(0,1,0),-et);F.addScaledVector(m,p.x*v*7).addScaledVector(o,-p.z*v*7);let y=F.clone().sub(e[t].position).normalize();o.applyQuaternion(new Kn().setFromUnitVectors(r,y)),r.copy(y),F.copy(e[t].position).addScaledVector(r,c[t][3]+1.7),Re.position.copy(F),Re.up.copy(r),Re.lookAt(F.clone().addScaledVector(o,ie(Ft)).addScaledVector(r,U(Ft)))}Cr.slice(0,5).forEach((m,p)=>m.enabled=p!==t&&!n),ne.userData.airborne=!!n,d(v,t,n),h(v,t,r,o,n),u(v,t,n)}}function kd(i,e){let t=se(e),n=14111265,s=16771006,r=2694192,o=[];if(i===0){V(t,we,n,0,.69,0,.39,.43,.84),V(t,we,n,0,1.09,-.67,.51,.47,.45),V(t,tt,s,0,.97,-1,.35,.23,.32),V(t,tt,r,0,.99,-1.24,.12);for(let c of[-1,1]){V(t,Rt,n,c*.32,1.55,-.63,.19,.54,.18).rotation.z=-c*.24,V(t,tt,r,c*.235,1.16,-1,.06);for(let l of[-.43,.43])o.push(V(t,Le,r,.22*c,.32,l,.094,.66,.12))}let a=se(t,0,.72,.57);V(a,we,n,0,0,.46,.25,.27,.72),V(a,we,s,0,0,.99,.18,.18,.31),a.rotation.x=-.31,o.push(a)}else if(i===1){V(t,we,4534069,0,.1,0,.28,.31,.74),V(t,we,s,0,.27,-.53,.29,.32,.29),V(t,Rt,16491826,0,.21,-.89,.16,.37,.14).rotation.x=-ye/2;for(let a of[-1,1]){let c=se(t,a*.16,.13,0);o.push(c),V(c,we,7751740,a*.94,0,0,1.2,.13,.45);for(let l=0;l<8;l++)V(c,tt,l>4?s:3418169,a*(.4+l*.24),0,.31,.235,.087,.65).rotation.y=a*.38}}else{V(t,we,r,0,0,0,.18,.21,.38),V(t,we,16772983,0,0,.29,.19,.2,.23,!0);for(let c of[-1,1])o.push(V(t,we,11534335,c*.28,.08,0,.31,.045,.18,!0));let a=new Ui(16766529,5,4);t.add(a)}return t.tick=(a,c)=>{i?o.forEach((l,h)=>l.rotation.z=(h?1:-1)*.56*U(a*(i==1?5:34))):o.forEach((l,h)=>{h<4?l.rotation.x=c?.65*U(12*a+(h==1||h==2?ye:0)):0:l.rotation.y=.31*U(5*a)})},t}function Sx(i,e){let t=se(i),n=[6325875,12245503,15041358,10644430][e];V(t,we,n,0,-.43,0,2,.53,1.82);for(let r=0;r<22;r++){let o=Fe(0,Mt),a=Fe(.15,1.57),c=a*ie(o),l=a*U(o),h=Fe(.17,.46);if(e==0&&(V(t,Le,6897974,c,.14,l,.048,.46,.048),V(t,Rt,2249794,c,h+.16,l,h,2*h,h)),e==1&&(V(t,Rt,r%3?13168383:5740239,c,.46,l,h,4*h,h).rotation.z=c*.18),e==2&&(Ue(t,16763289,c,h,l,h,h*2,h),V(t,Rt,11877175,c,2*h+.17,l,h,.48,h)),e==3){let u=V(t,we,r%2?15569604:11764986,c,h,l,h);it(u,0,0,0,1.43).rotation.x=1.22}}let s=V(t,new Zi(2.12,32,18),new co({color:11067391,transparent:!0,opacity:.092,depthWrite:!1,shininess:35}),0,0,0);return s.castShadow=!1,it(t,0,0,0,2.11,16771757),it(t,0,-.41,0,2.11).rotation.x=ye*.5,t}function Tx(){js(1512501,5849448,.014),jt.material.uniforms.night.value=1;let i=Zs(2400),e=[],t=[],n=[],s=null,r=0,o=0,a=["Observatory","Rain garden","Glass winter","Ember city","Star nursery"],c=[2102835,3896422,9025504,12279351,4535907],l=[11233163,16769184,16312306,16763012,14912701];for(let y=0;y<5;y++){let b=se();e.push(b),b.visible=!y,Fo(V(b,Le,new gn({color:c[y],roughness:.56,metalness:.24}),0,-1,0,20,1.9,20),1,4,4,.046);for(let x=0;x<5;x++)Es(b,3.92+x*2.84,.02,.032,9919801);for(let x=0;x<33;x++){let w=x*Mt/33,S=U(w)*17,E=ie(w)*17,A=Fe(5,18);y===1?(V(b,Le,4338745,S,A*.33,E,.6,A,.6),V(b,we,4286530,S,A*.84,E,2.4,1.5,2.4)):y===2?V(b,Rt,12315647,S,2,E,2.7,A,2.7):y!==3&&(V(b,Le,2696256,S,A*.25,E,.45,A,.45),V(b,we,16767895,S,A*.75,E,.53,.53,.53,!0))}if(y==4)for(let x=0;x<6;x++)it(b,0,3,-8,2+x*.63).rotation.x=.4*x;else for(let x of[-1,1]){let w=y===0?x<0?1:2:y===1?x<0?2:3:y===2?x<0?3:1:x<0?1:4,S=Sx(b,w-1);S.position.set(x*3,3,-4),V(b,Le,3681868,x*3,.55,-4,1.25,1.1,1.25),it(b,x*3,1.14,-4,1.2).rotation.x=ye/2,t.push({a:S,from:y,to:w})}}let h=Gx(e),u=cy(e,a);function f(y){if(!(s||!u.allowed(y))){if(n.length>=7){Je("Return one level to make room");return}u.enter(y.to),s={q:y,t:0,from:Re.position.clone()},He(16)}}for(let y of t)y.tag=pn(y.a,y.to==5?"Take star":a[y.to],()=>f(y),-1.24);function d(){s||!n.length||(r=n.pop(),F.set(0,2.65,6.2),Ni=1,et=0,Ft=0,He(7),r===0&&o&&Je("A new sun for the observatory"))}let g=Dn(e[0],0,4,-6);$n("Return",d);let v=Fx(e),m=qx(e),p=pt("Play",()=>{let y=t.find(b=>b.from===r&&b.to===u.next());y&&f(y)});F.set(0,2.65,6.2),ni=y=>{if(Zt){Zt.update(y);return}jt.material.uniforms.high.value.set(c[r]),jt.material.uniforms.low.value.set(l[r]),ne.fog.color.set(l[r]),jt.material.uniforms.night.value=r===0||r===4?.95:.1,e.forEach((x,w)=>x.visible=w===r),i.rotation.y=xt*.03,g.visible=!!o,g.rotation.y=xt;for(let x of t)x.tag.enabled=x.from===r&&!s&&!(x.to===5&&o),x.a.visible=x.tag.enabled||x===s?.q,x.a.position.y=3+.14*U(xt),x.a.rotation.y=.48*U(xt*.45),x.a.rotation.z=.06*ie(xt*.52);wn.hidden=n.length===0||!!s,wn.textContent="\u2191 Return to "+a[n.at(-1)],o=u.tick(y,r,n,s);let b=t.find(x=>x.from===r&&x.to===u.next());if(p.hidden=!!s||!b,b&&(p.textContent="Enter "+a[b.to]),h(st),m(y,r,s),v(y,r,s))for(let x of Cr)x.enabled=!1;if(!s){F.addScaledVector(Vi(),y*(un.ShiftLeft?8:5));let x=Math.hypot(F.x,F.z);x>14&&(F.x*=14/x,F.z*=14/x),ba(F)}if(s){let x=s;x.t+=y*.86,Re.position.lerpVectors(x.from,x.q.a.position,$e(0,1,x.t)),Re.lookAt(x.q.a.position),x.t>.76&&(Ni=ht((x.t-.76)*5)),x.t>=1&&(n.push(r),r=x.q.to,F.set(0,2.65,6.2),s=null,et=Ft=0,Ni=1,He(24),u.arrived(r))}}}function Ex(){let i=Jt(wc.length-1,ce.step||0),e=wc[i],t=e.length-2,n=[2,4,5].includes(i),s=[20,19,18,16,15,14][i];jn=()=>(!ce.promises?.[i]&&ce.step!==6?"<p>Talk to Ivo before recording an echo. He can hold the first seal or lend you five seconds on every loop in that room.</p>":"")+"<p>Click a seal to walk there. Rewind while standing on it. A replay holds the last position you recorded. In a numbered room, record the seals in order. Your body must be free to exit.</p><p>Open a gate to start a spirit rescue. Collect three pink lights before time runs out. You have saved "+(ce.rescued?.length||0)+" of 6 spirits.</p>"+zi("Six chambers",wc.map((N,D)=>N[0]+(D<(ce.step||0)?". "+N[1]:"")+(ce.promises?.[D]==="lead"?" Ivo holds the first seal.":ce.promises?.[D]==="lend"?" Ivo lends you five seconds each loop.":"")),N=>N<(ce.step||0)),js(529475,15567207,.018),jt.material.uniforms.night.value=.89,bx(5784421);let r=Zs(1900);wa(3947623,-.32);let o=5523033,a=[];for(let N=-7;N<=7;N++)for(let D=-9;D<=8;D++)a.push([N*2,-.46,D*2,1.97,.9,1.97,D%2?5589080:5852512]);_e(ne,Ge,a);for(let N of[-1,1]){Ue(ne,3417913,N*8,3,-7,12,6,1.2);for(let D=-5;D<=5;D++){let H=Fe(3,11);if(V(ne,Le,o,N*14,H*.5,3*D,.68,H,.68),V(ne,Le,16761972,N*14,H-.33,3*D,.73,.13,.73,!0),D<0){let Z=it(ne,N*8,3,-6.34,2.4+.24*D);Z.rotation.z=D*.2}}}for(let N of[-12,-4,-2.25,2.25,4,12])Ue(ne,5785178,N,3,-6.21,.32,6.5,.32),Ue(ne,16768398,N,3,-6,.044,5.8,.035,!0);for(let N=0;N<4;N++)it(ne,0,4,-8-N*.18,5+N*.73);for(let N=0;N<2;N++)for(let D=0;D<20;D++){let H=(N?1:-1)*(D%2?.78:1.1);Ue(ne,16575686,H,.019,12-D*.94,.09,.015,.09,!0).rotation.y=.76}let c=Ue(ne,9462589,0,3,-7,4,6,.7);it(c,0,0,.52,.35).scale.set(1,2/3,1);let l=e.slice(2).map(([N,D])=>ae(N,0,D)),h=l.map((N,D)=>{let H=se(ne,N.x,0,N.z);V(H,Le,11833429,0,.09,0,2,.17,2);let Z=it(H,0,.2,0,1.91);Z.rotation.x=ye/2;let J=Dn(H,0,1.3,0);return J.scale.setScalar(.55),{a:H,b:Z,c:J,label:pn(H,"Seal "+(D+1),()=>{p=N.clone()},2.5)}}),u=Dn(ne,0,2,-13),f=it(ne,0,2.2,-14,3),d=pn(u,"Sanctum",()=>{x=!0,p=ae(0,0,-13)},1.7),g=[],v=[],m=0,p=null,y=ce.step===6,b=!1,x=!1,w=Array.from({length:t},(N,D)=>{let H=se();for(let Z=0;Z<10;Z++)V(H,tt,7982586,0,0,0,.098,.098,.098,!0);return H}),S=it(ne,0,4,-6,2.9);S.material=new yt({color:16767649});let E=pt("Next seal",()=>{let N=l.findIndex((D,H)=>!g.some(Z=>Z.site===H));N>=0?p=l[N].clone():b&&(x=!0,p=ae(0,0,-13))}),A=pt("Undo echo",()=>{if(g.length<=k.first)return;let N=g.pop();N&&(ne.remove(N.a),g.forEach(D=>D.index=0),C())}),M=i>0?Array.from({length:i%3+1},(N,D)=>{let H=se(ne,0,.4,7-D*3.25),Z=Ue(H,16741442,0,0,0,5,.13,.16,!0);return V(H,tt,16769674,0,0,0,.29,.29,.29,!0),H}):[];jt.material.uniforms.high.value.set([529475,2507344,6366269,1591356,4528449,10503746][i]);function _(N=!1){let D=se(),H=new yt({color:8190719,transparent:!0,opacity:.7});N&&H.color.set(16758106);let Z=Bn(N);return D.add(Z),Z.traverse(J=>{J.isMesh&&(J.material=H)}),D.pose=(J,q)=>{Z.tick(J,q),N&&Z.wave(J,!q)},it(D,0,2.62,0,.37,N?16761991:9894655).rotation.x=ye/2,D}let T=ky(i,N=>{x=!1,p=N});function C(){T.reset(),x=!1,m=0,v=[],g.forEach(N=>N.index=0),F.set(0,1.85,13),et=0,Ft=-.13,p=null}function R(){if(k.talking)return;if(y){ce.step>=6&&(ce.step=0,delete ce.promises,vt()),Oi(4);return}if(m<.1)return;if(v.every(D=>D.p.distanceToSquared(F)<.02)){g.forEach(D=>D.index=0),C();return}let N=l.findIndex(D=>Math.hypot(F.x-D.x,F.z-D.z)<2);if(N<0){Je("Stand on a seal to leave an echo"),g.forEach(D=>D.index=0),C();return}if(g.length===t){Je("Walk to the gate.");return}if(n&&N!==g.length){Je("Record seal "+(g.length+1)+" first"),g.forEach(D=>D.index=0),C();return}if(g.some(D=>D.site===N)){Je("That seal already has an echo.");return}g.push({a:_(),trail:v,site:N}),g.forEach(D=>D.index=0),C(),Ni=.8,Je("Echo "+g.length+" awakens")}C();let P=Ax(i),k=Cx(i,l,g,_,C);$n("Rewind",R),y&&(T.tick(!1,!0),ba(F),Gt("Your brother is free."),ln("6 of 6"),wn.textContent="Play again",E.hidden=A.hidden=!0,c.position.y=10),ni=N=>{if(r.rotation.y=xt*.018,u.rotation.y=xt,f.rotation.z=xt,y){k.tick(st,!0);return}if(P(st),k.tick(st,y),k.talking){wn.hidden=!0,E.hidden=A.hidden=!0;return}wn.hidden=E.hidden=!1,m+=N;let D=Vi();D.length()&&(p=null,x=!1),x&&(p=ae(0,0,F.z>.4?0:-13)),S.rotation.z=xt*.2,M.forEach((q,j)=>{q.position.x=U(m*(1.4+i*.11)+j*2)*10,q.rotation.y=.36*ie(m*3)}),b?M.forEach(q=>q.visible=!1):M.forEach(q=>q.visible=!0),w.forEach((q,j)=>{q.visible=j<g.length,q.visible&&q.children.forEach((le,W)=>{le.position.copy(g[j].trail[Math.floor(W*g[j].trail.length/10)].p),le.position.y=.3})}),p&&(D.copy(p).sub(F),D.y=0,D.length()<.15?(p=null,D.set(0,0,0)):D.normalize());let H=F.clone();if(F.addScaledVector(D,N*6.7),F.x=ht(F.x,-13,13),F.z=ht(F.z,-17,15),Ne(F.z+7)<1.02&&(!b||Ne(F.x)>1.75)&&(F.z=H.z,Ne(F.z+7)<1.02&&(F.x=H.x)),!b&&!l.some(q=>Math.hypot(q.x-F.x,q.z-F.z)<1.8)&&M.some(q=>Ne(q.position.x-F.x)<2.45&&Ne(F.z-q.position.z)<.32)){g.forEach(q=>q.index=0),C(),Je("The beam caught you. Your echoes remain."),Ni=.43;return}v.push({t:m,p:F.clone()}),g.forEach(q=>{let j=q.index||0;for(;j+1<q.trail.length&&q.trail[j+1].t<m;)j++;q.index=j;let le=q.trail[j],W=q.trail[j+1]||le,K=W.p.clone().sub(le.p);K.lengthSq()>1e-5&&(q.a.rotation.y=Math.atan2(-K.x,-K.z)),q.a.pose(m,K.lengthSq()>1e-5),q.a.position.lerpVectors(le.p,W.p,ht((m-le.t)/lt(1e-4,W.t-le.t))),q.a.visible=m>.21||q.brother,q.a.position.y=.12*U(4*xt)});let Z=0;h.forEach(({a:q,b:j,c:le,label:W},K)=>{let Y=[F,...g.map(Q=>Q.a.position)].some(Q=>Math.hypot(Q.x-q.position.x,Q.z-q.position.z)<2);Y&&Z++,le.rotation.y=xt,le.visible=!Y,j.material=Y?O:G,W.el.textContent=Y?"Held":"Seal "+(K+1)}),Z===t&&!b&&He(24),b=Z===t&&g.length===t,d.enabled=b,c.position.y=Vt(c.position.y,b?9.5:3,1-Wt(-6*N));let J=l.findIndex(q=>Math.hypot(F.x-q.x,F.z-q.z)<2);ba(F),ln(lt(0,s+k.bonus-m).toFixed(1)+" s    "+Z+" of "+t+" seals    "+g.length+(g.length===1?" echo":" echoes")),on("Chamber "+(i+1)+" of 6    "+e[0]),E.textContent=g.length===t?"Enter gate":"Next seal",A.hidden=g.length<=k.first,Gt(b?"Enter the sanctum.":g.length===t?"Wait for the echoes to arrive.":J>=0?"Rewind to leave an echo.":(n?"Record seal "+(g.length+1)+" next. ":"Stand on a seal and rewind. ")+(i?"Dodge the sweeping beams.":"")),T.tick(b,y),F.z<-11&&Ne(F.x)<3&&(T.tick(!1,!0),y=!0,ce.step=i+1,vt(),kt(e[0],i===5&&ce.rescued?.length===6?"Seven shadows stretch across the pier. Your brother steps aboard last. No one is left behind.":k.finalLine(e[1]),u.position.clone(),5),Gt(i===5?"Your brother is free.":"Beyond the door, another bell."),ln(g.length+" echoes"),E.hidden=A.hidden=!0,wn.textContent=i===5?"Play again":"Next chamber"),m>=s+k.bonus&&!y&&(g.forEach(q=>q.index=0),C(),Je("The bell turns back time."))};let O=new yt({color:7471091}),G=new yt({color:16768392})}var Nd=[["Ivo","I know that look. You\u2019re about to run back for me. Let me help this time."],["The crossing","The keeper takes a second each time we cross. I kept a few in my sleeve."],["The orchard","Do you remember the pear tree? You used to climb first and tell me where to put my feet."],["Low tide","I can hear the sea through these boards. Our boat must still be out there."],["The choir","Those voices belong to the people we left behind. We still have time to turn back."],["One more morning","This is the door I held for you. I want to know what it feels like to walk through it."]];function Ax(i){let n=[],s=[3417147,1655896,4282433,2314342,4793673,8475214],r=[],o=[];for(let a=-8;a<=8;a++)for(let c of[-1,1])r.push([c*13.2,.018,a*1.8,1.28,.034,1.65,s[i]]),o.push([c*12.4,.034,a*1.8,.045,.03,1.78,i%2?9172716:16761971]);if(i===0){let a=se(ne,0,11,-7);V(a,new Ln(1.1,2.3,3.1,32),12875826,0,-1.5,0),it(a,0,-3,0,2.34,16761971).rotation.x=ye/2,V(a,we,16761971,0,-3.3,0,.48,.8,.48,!0),n.push(c=>a.rotation.z=.22*U(c*1.7));for(let c of[-1,1])for(let l=0;l<5;l++){let h=se(ne,c*(5+l*2),7+l%3,4-l*2);V(h,Le,10307120,0,0,0,.41,1.3,.41),V(h,we,16758614,0,.03,0,.52,.57,.52,!0),n.push(u=>h.position.y=6+l%3+.53*U(u+l))}}else if(i===1)for(let a=-11;a<16;a+=5){let c=it(ne,0,0,a,15,9172716);c.scale.y=.81;for(let l of[-1,1])for(let h=0;h<8;h++){let u=(h+.5)*ye/16;r.push([l*15*ie(u),12.4*U(u),a,1.4,3.1,1.2,3499139,0,0,u*l])}}else if(i===2){let a=[];for(let l of[-1,1])for(let h=0;h<8;h++)a.push([l*(15+h%2*3),0,13-h*3.7,1.4+h%3*.35]);ls(ne,a,[14106659,16751429,12000822]);let c=_e(ne,tt,Ct(440,()=>[Fe(-14,14),Fe(0,10),Fe(-8,15),.09,.03,.16,16755275,Fe(0,3),Fe(0,6)]),!1,new yt);n.push(l=>{c.rotation.y=l*.048,c.position.y=U(l*.5)*1.4})}else if(i===3){for(let a=0;a<18;a++){let c=se(ne,(a%2?1:-1)*(16+a%3*3),0,14-a*1.65);V(c,tt,7482919,0,0,0,1.4,.74,3.6),V(c,Le,3680054,0,2,0,.082,5,.082),V(c,Rt,a%3?16502448:13521718,0,2.8,.8,.09,3.8,1.18),n.push(l=>{c.position.y=U(l+a)*.48,c.rotation.z=.17*U(l+a)})}for(let a=0;a<28;a++)r.push([0,.022,14-a,24,.03,.96,a%2?3496053:4022394])}else if(i===4)for(let a of[-1,1])for(let c=0;c<26;c++){let l=a*(3+c*.52),h=7+U(c*.53)*3+c*.29,u=se(ne,l,h*.5,-8.8);V(u,Le,12285777,0,0,0,.23,h,.23),V(u,Le,16761971,0,h*.5,0,.25,.24,.25,!0),n.push(f=>u.position.y=h*.5+.9*U(3*f+c*.5))}else{let a=V(ne,we,16762233,0,14,-56,10,10,10,!0);n.push(c=>a.position.y=14+U(c*.16)*2);for(let c=0;c<14;c++){let l=it(ne,0,0,-18-c*2,10+c*.35,16761971);l.scale.y=1.5}for(let c of[-1,1])for(let l=0;l<60;l++)o.push([c*(3+Fe(0,11)),Fe(7,15),Fe(-14,15),.08,.45,.08,16761971])}return _e(ne,Ge,r),_e(ne,Ge,o,!1,new yt),a=>n.forEach(c=>c(a))}function Cx(i,e,t,n,s){let r=Bn(!0);ne.add(r),r.position.set(3.6,.06,6),r.rotation.y=ye;let o=pn(r,"Talk to Ivo",v,2.8,30),a=ce.promises||{},c=!1,l=a[i]||"",h=0,u=pt("Ivo takes the first seal",()=>p("lead")),f=pt("Borrow five seconds",()=>p("lend")),d=pt("Decide later",()=>{c=!1,g()});function g(){document.body.classList.toggle("conversation",c),de("h1").textContent=c?"Ivo":"Afterlife",de("#chapter").textContent=c?wc[i][0]:Ro[4][0],u.hidden=f.hidden=d.hidden=!c,c&&(Gt(Nd[i][1]),on(i>0&&a[i-1]==="lead"?"Ivo remembers leading you through the last gate.":"Ivo is waiting for your answer."),ln("Choose what Ivo does"))}function v(){!o.enabled||Ye||(c=!0,h=st,Gi(),g())}function m(){if(t.length)return;let y=e[0],b=[];for(let x=0;x<=60;x++){let w=x/60;b.push({t:w*2.7,p:ae(3.6,1.85,6).lerp(ae(y.x,1.85,y.z),w)})}t.push({a:n(!0),trail:b,site:0,brother:!0}),s()}function p(y){c&&(l=y,a[i]=y,ce.promises=a,vt(),c=!1,o.enabled=!1,g(),ba(F),y==="lead"?m():s(),kt(Nd[i][0],y==="lead"?"Follow my footsteps. I\u2019ll keep the first seal lit.":"Take five of my seconds. Spend them on someone who needs them.",r.position.clone().add(ae(0,1.3,0)),4,3))}return g(),l==="lead"&&m(),{get talking(){return c},get bonus(){return l==="lend"?5:0},get first(){return l==="lead"?1:0},tick(y,b){if(c){let x=$e(0,.58,y-h),w=r.position.clone().add(ae(0,1.6,0));Re.position.copy(F).lerp(w.clone().add(ae(-1.35,.28,3.15)),x),Re.lookAt(w)}o.enabled=!b&&!l&&!c&&!t.length,r.visible=o.enabled||c||!b&&l==="lend",r.visible&&(r.tick(y,!1),r.rotation.y=Math.atan2(r.position.x-F.x,r.position.z-F.z),r.wave?.(y,o.enabled||c))},finalLine(y){let b=Object.values(a).filter(x=>x==="lead").length;return i===5&&Object.keys(a).length>=5?b>=3?"Ivo steps onto the boat first. He turns and holds out his hand. This time we leave together.":"The bell falls silent. Ivo gives me one last second. We spend it watching the sun rise.":l==="lead"?"Ivo kept his promise. "+y:l==="lend"?"The keeper crosses five seconds off his ledger. "+y:y}}}var as=!1,Rs=()=>qe===4&&!wt&&!nn&&!as;de("#shore").onclick=()=>{as=!as,Oi(4)};var Rx=["My brother held the gate. I ran for the boat.","I jumped overboard when I heard him calling.","The drowned gave me their wings. Now I can go back."],Er=[[0,0,64,13,"The ferry landing"],[-48,-105,47,22,"The windmill"],[106,-68,62,34,"Cinder village"],[-138,36,58,16,"The lavender grove"],[76,143,64,26,"The observatory"],[0,-236,51,28,"The gate"],[-166,-187,46,47,"West crag"],[182,32,40,14,"The shallows"]];function fi(i,e){let t=-4;for(let[n,s,r,o]of Er){let a=(i-n)/r,c=(e-s)/r,l=a*a+c*c;l<1.4&&(t=lt(t,o*(1-$e(.04,1.18,l))-4))}return t+(.48*U(i*.24+e*.09)+.34*ie(e*.38)+1.2*U(i*.1)*ie(e*.13))*$e(0,10,Math.hypot(i,e))}function Ix(i){js(1589108,16762005,.0046);let e=Su(fi,(m,p,y)=>y<1.5?15978132:y>36?13422294:y>24?7959155:m<-80?9594760:p<-175?4814455:9674825,650,352);e.material.flatShading=!1;let t=V(ne,new Un(1480,1480).rotateX(-ye/2),Zd(552579));t.castShadow=t.receiveShadow=!1;let n=[],s=[],r=[],o=[],a=[],c=[],l=[],h=[],u=[];for(let m=0;m<240;m++){let p=m*2.4,y=Fe(313,474),b=Fe(40,174);u.push([y*U(p),-14,y*ie(p),Fe(30,89),b*(.6+.4*U(5*p))*(.26+.74*$e(.04,.5,Ne(U(p)))),Fe(34,82),3950950,.08,p,Fe(-.26,.26)])}for(let[m,p,y,b]of Er)for(let x=0;x<490;x++){let w=Fe(0,Mt),S=y*Uc(Fe(.05,1.16)),E=m+S*U(w),A=p+S*ie(w),M=fi(E,A),_=Fe(.25,2.5);if(M<2)s.push([E,M-.64,A,_,_*.72,_*.89,5525862,w,x,.16]);else if(x%4===0&&Ne(E)>7){let T=Fe(.65,1.6);if(m===-138&&x%16===0)h.push([E,M,A,T]);else{c.push([E,M+T,A,.2*T,4*T,.2*T,4796472]);for(let C=0;C<21;C++){let R=C*2.4,P=T*(1.25-C*.043);n.push([E+P*.72*ie(R),M+(1.8+C*.18)*T,A+P*.72*U(R),P*.54,T*.63,P*.86,[2050373,2973782,4421993][C%3],.54,-R+ye/2,.12])}for(let C=0;C<4;C++)a.push([E,M+(2.1+C)*T,A,(1.7-.29*C)*T,3*T,(1.7-.29*C)*T,[1326915,2512470,3699301,6456919][C]])}}else if(M>2)for(let T=0;T<7;T++)l.push([E+Fe(-.8,.8),M+Fe(.01,.26),A+Fe(-.8,.8),.13,.17,.12,x%3?16760675:16774349])}Tu(ne,fi,(m,p)=>fi(m,p)>1,19e3),ls(ne,h,[15234958,15115463,10970784]);for(let m=0;m<12;m++){let p=25,y=-29-m*16,b=32+m*.68;if(!(m===5||m===8)&&(i.push({x:p,z:y,w:2.5,d:2,top:b+.75}),r.push([p,b/2-3,y,5,b+6,4,5589080],[p,b,y,6,1.5,6,11565651]),![4,7,11].includes(m))){i.push({x:p,z:y-8,w:2.5,d:8.05,top:b+1.6,low:b-.2});for(let x=0;x<18;x++){let w=ye*(x+.5)/18;r.push([p,b-9+8*U(w),y-8+8*ie(w),4.6,2.1,1.48,x%3?9857105:15121026,-w+ye/2])}r.push([p,b+1,y-8,5,1.2,16.1,4734033]),o.push([p-2.52,b+1,y-8,.12,.16,16,16761959])}}for(let m=0;m<24;m++){let p=m*2.4,y=Fe(12,41),b=106+U(p)*y,x=-68+ie(p)*y,w=fi(b,x),S=Fe(4,10);i.push({x:b,z:x,w:2.5,d:2.5,top:w+S+.35}),r.push([b,w+S/2-3,x,5,S+6,5,11950915],[b,w+S,x,6,.65,6,4467269]),a.push([b,w+S+2,x,4,4,4,5321809]);for(let E=0;E<3;E++)for(let A of[-1,1])o.push([b+A*1.22,w+S-1.5-E*2,x+2.52,.68,1.1,.09,16763749])}let f=se(ne,-55,fi(-55,-105),-105);V(f,new Ln(2.3,4,16,18),15520940,0,6,0),V(f,Rt,10371138,0,16,0,3.7,5,3.7);let d=se(f,0,12,3.5);for(let m=0;m<4;m++){let p=se(d);p.rotation.z=m*ye/2,Ue(p,4667202,0,5,0,.27,10,.3),Ue(p,16768430,1,6,0,1.8,7,.1);for(let y=3;y<10;y++)Ue(p,8538417,1,y,.1,2,.11,.1)}let g=se(ne,84,fi(84,143)+9,143);for(let m=0;m<7;m++)it(g,0,0,0,8+m*.2,16759651).rotation.y=m*.46;for(let m of[-1,1])for(let p=0;p<5;p++){let y=m*(13+p*4),b=60-p*9;r.push([y,b/2,-242,4,b,9,2699848]),a.push([y,b+5,-242,3,12,4,14460774])}let v=se(ne,0,56,-246);V(v,we,1445671,0,0,0,19,19,3,!0);for(let m=0;m<5;m++)it(v,0,0,0,19+m*.8,16759656).rotation.x=.06*m;for(let m=0;m<70;m++){let p=m*Mt/70;Ue(v,16766360,25*U(p),25*ie(p),0,.14,m%5?2:7,.2,!0).rotation.z=-p}if(_e(ne,new Ln(.13,1,2,7),u,!1),Ys(ne,tt,n,new gn({flatShading:!0}),120),gt||_e(ne,tt,s,!1),Fo(_e(ne,Ge,r),1,1.5,2,.065),gt){let m=c.map(([p,y,b,x])=>{let w=x*5;return[p,y+2.6*w,b,1.85*w,6*w,1.85*w,2512470]});_e(ne,Rt,m)}else _e(ne,Rt,a);return _e(ne,Le,c),Ys(ne,tt,l,new gn({flatShading:!0}),75),_e(ne,Ge,o,!1,new yt),m=>{d.rotation.z=m*.47,g.rotation.y=m*.34,v.rotation.z=m*.06}}function Px(){let i=[],e=Ix(i),t=n0(),n=Bn(!0),s=ae(),r=j=>{let[le,W]=Er[j];return ae(le,fi(le,W),W)},o=r(5);n.position.copy(o),n.rotation.y=ye;let a=ce.rescues??=[],c=new Set(ce.caught||[]),l=!1,h=0,u=null,f=!1,d=c.size;F.copy(r(0)),Ft=-.065,de("#chapter").textContent="The drowned coast";let g=new ao([[-10,15,-13],[-68,37,-96],[-153,68,-184],[0,75,-224],[92,58,-80],[164,45,32],[70,51,141],[-125,36,48]].map(j=>ae(...j)),!0),v=Ec(ne,Do[4].colors,!0);v.scale.setScalar(3.2);let m=!1,p=0,y=!1;function b(){Ye||f||m||F.distanceTo(v.position)>46||(m=!0,l=!1,y=!1,s.set(0,0,0),He(26),Je("Space to jump off and fly"))}let x=pn(v,"Ride the sky ray",b,2.9,52),w=[-1,1].map(j=>{let le=se(t,0,1.48,0);for(let W=0;W<16;W++){let K=W/15,Y=V(le,we,W%3?16771770:8452095,j*(.32+K*3.1),.8*U(K*2.55),.5+.3*K,.163,.105,1.36-.74*K,!0);Y.rotation.y=j*(.08+.56*K)}return le}),S=[["Neri","The wind tore my letters out of my hands. Will you catch them?","One envelope has your name on it. Ivo paid for two tickets."],["Sol","The fire took our roofs. I can still hear the swifts under the tiles.","Three small hearts beat inside your coat. Ivo opened the cages before the fire."],["Ona","I planted a tree for each of my daughters. Follow the blooms to find them.","They\u2019re taller than I am now. Tell Ivo I kept his scarf."],["Tavi","My constellations drifted out to sea. Bring me the brightest three.","I watched your brother turn the ferry around. He was looking for you."]],E=S.map(([j,le,W],K)=>{let Y=r(K+1),Q=Bn();Q.position.copy(Y);let ge=se(ne,Y.x,Y.y+4,Y.z);V(ge,we,16762726,0,0,0,.64,1,.64,!0),it(ge,0,0,0,1.55,16766327);let Se=Array.from({length:3},(L,X)=>{let re=se();re.name="voice";let ue=[16772012,10354175,16746685,16768084][K];V(re,we,ue,0,0,0,.43,.43,.43,!0);for(let xe of[-1,1])V(re,we,ue,xe*.72,0,0,.87,.09,.37,!0);return re}),Te=pn(Q,"Hear "+j,()=>{Ye||F.distanceTo(Y)>17||(y=!1,u=K,d=0,c.clear(),ce.caught=[],ce.focus=K,vt(),kt(j,le,Y.clone().add(ae(0,1.7,0)),5,4))},3,24);return{origin:Y,host:Q,lamp:ge,motes:Se,mark:Te,name:j,finish:W}});Number.isInteger(ce.focus)&&!a.includes(ce.focus)&&(u=ce.focus);let A=pn(n,"Talk to Ivo",()=>{Ye||F.distanceTo(o)>18||(f=!0,kt("Ivo",a.length===4?"Every light is back. We can leave the gate open for whoever comes next.":"I stayed so the others could cross. Will you stay with me, or take me home?",o.clone().add(ae(0,1.5,0)),5,4))},3,26);function M(j){f&&(f=!1,ce.fate=j,vt(),kt("The last ferry",ce.passages?.length===3?j==="stay"?ce.passages.includes(0)?"Ada, Sol and Kit marked a new route between the lamps. Ivo and I take the first watch.":"All three travelers sailed. Ivo and I keep the lamps burning in the empty harbor.":ce.passages.includes(1)?"Our friends kept two seats on the ferry. Ivo falls asleep before the shore disappears.":"Three households wave us off. For once Ivo lets the islanders tend the lighthouse.":j==="stay"?"We light two lanterns on the pier. In the dark, a third answers.":a.length===4?"The ferry is full of familiar voices. For the first time in years, my brother sleeps.":"Ivo steps aboard. For miles we hear the wind calling out the names of those still lost.",n.position.clone(),7,10))}let _=pt("Keep the lighthouse",()=>M("stay")),T=pt("Sail together",()=>M("sail")),C=pt("Keep exploring",()=>f=!1),R=o;function P(){y=u!==null,!m&&k()}function k(){let j=R.clone().sub(F);et=Math.atan2(-j.x,-j.z),Ft=ht(Math.atan2(j.y,Math.hypot(j.x,j.z))-.065,-.7,.55)}let O=pt("Face call",P);es=j=>{j==="KeyF"&&P()};function G(){m&&(m=!1,F.y+=3,s.set(0,0,0)),l=!l,s.y=l?9:-5,He(l?24:12)}jn=()=>"<p>Find Ivo beneath the eclipse. You can fly straight to him or help the islanders first. Return to him whenever you like.</p><p>Spread your wings and move forward. Look up to climb or down to dive. Fold your wings to land. Skim the sea on foot. Select Face call to track a flying light as you move. Drag to steer freely. Click the passing sky ray for a ride. Jump off above any island.</p>"+S.map(([j,,le],W)=>"<h3>"+Er[W+1][4]+"</h3><p>"+j+". "+(a.includes(W)?le:"Listen for a call near the lantern.")+"</p>").join("")+(ce.fate?"<p>"+(ce.fate==="stay"?"You keep the lighthouse with Ivo.":"Ivo sails with you.")+"</p>":"");let N=Array.from({length:36},()=>V(ne,tt,16768929,0,0,0,.08,.08,.08,!0)),D=ae(),H=Lx(i),Z=Dx(),J=zx(),q=Jx(r);ni=j=>{let le=st;if(e(le),H(le),J(j,m||f)){Z.tick(j,!0,!1),ne.userData.airborne=!0,q(j,!0),O.hidden=!0,x.enabled=!1,A.enabled=!1,_.hidden=C.hidden=T.hidden=!0;for(let me of E)me.mark.enabled=!1;l=!1,y=!1,s.set(0,0,0),t.position.copy(F).add(ae(0,0,-2).applyAxisAngle(ae(0,1,0),et)),t.rotation.set(0,et,0),t.tick(le,!1);for(let me of[...w,...N])me.visible=!1;return}for(let me of w)me.visible=!0;(m||p>0||F.lengthSq()>245)&&(p=(p+j/82)%1),v.position.copy(g.getPointAt(p));let W=g.getTangentAt(p);v.rotation.y=Math.atan2(-W.x,-W.z),v.flap(le*.55,!1,.2),v.rotation.z=.08*U(le*.7),x.enabled=!m&&!f&&F.distanceTo(v.position)<46,y&&u!==null&&!Nn&&Ne(ts)+Ne(ns)<.005?k():(Nn||Ne(ts)+Ne(ns)>.005)&&(y=!1),m&&(et=v.rotation.y,Ft=-.24);let K=m?ae():Vi(),Y=K.lengthSq()>.01,Q=un.ShiftLeft||un.ShiftRight;f&&Y&&(f=!1);let ge=(me,Ae)=>lt(.08,fi(me,Ae)),Se=l?Q?41:23:ge(F.x,F.z)<.2?16:Q?12:7;D.set(-U(et),0,-ie(et));let Te=l?K.dot(D)*U(Ft+.065)*Se:0;l&&Z.lift&&!q.active&&K.z<-.3&&Ft>-.25&&(Te=lt(22,Te)),s.x=Vt(s.x,K.x*Se,1-Wt(-j*8)),s.z=Vt(s.z,K.z*Se,1-Wt(-j*8)),s.y=l?Vt(s.y,Te,1-Wt(-j*3)):lt(-36,s.y-j*32),F.addScaledVector(s,j),F.x=ht(F.x,-277,277),F.z=ht(F.z,-277,277);let L=ge(F.x,F.z);if(!m)for(let me of i){let Ae=F.x-me.x,Ie=F.z-me.z,nt=me.w+.35-Ne(Ae),z=me.d+.35-Ne(Ie);nt<=0||z<=0||F.y+2<(me.low??-1/0)||(F.y-s.y*j>=me.top-1.1?L=lt(L,me.top):nt<z?(F.x+=Math.sign(Ae||1)*nt,s.x=0):(F.z+=Math.sign(Ie||1)*z,s.z=0))}if(F.y<L+(l?2.2:0)&&(F.y=L+(l?2.2:0),s.y=lt(s.y,0)),F.y=Jt(F.y,126),m&&(F.copy(v.position),F.y+=1.32,s.set(0,0,0),t.rotation.y=et),ne.userData.airborne=l||m||F.y>L+.3,t.position.copy(F),t.tick(le,Y&&!l),Y){let me=Math.atan2(-K.x,-K.z)-t.rotation.y;t.rotation.y+=Math.atan2(U(me),ie(me))*(1-Wt(-j*12))}t.rotation.x=Vt(t.rotation.x,l&&Y?-.62:0,1-Wt(-j*7)),t.rotation.z=Vt(t.rotation.z,l?.35*(K.z*U(et)-K.x*ie(et)):0,1-Wt(-j*6)),h=Vt(h,l?1:.001,1-Wt(-j*8)),w.forEach((me,Ae)=>{me.scale.setScalar(h),me.rotation.z=(Ae?1:-1)*U(le*5)*.28}),N.forEach((me,Ae)=>{let Ie=Ae<2?F:N[Ae-2].position;Ae<2?me.position.copy(t.localToWorld(ae((Ae?1:-1)*h*3.1,1.5,.6))):me.position.lerp(Ie,1-Wt(-j*22)),me.visible=Y&&(l||L<.2),me.scale.setScalar((1-Ae/36)*.16)}),Nt.target.position.copy(F),Nt.target.updateMatrixWorld(),Nt.position.copy(F).add(ae(45,38,-65)),jt.material.uniforms.night.value=.18+.13*U(le*.017),ce.fate==="stay"?(jt.material.uniforms.night.value=.72,Nt.intensity=1.6):Nt.intensity=3.15,ce.fate==="sail"?(n.position.lerp(F.clone().add(ae(2,0,1)),1-Wt(-j*3)),n.rotation.y=t.rotation.y):n.position.copy(o),n.tick(le,ce.fate==="sail"&&Y),n.wave(le,ce.fate!=="sail"),A.enabled=!q.active&&!m&&!f&&F.distanceTo(o)<18;let X=A.enabled?A:null,re=1/0;R=o;for(let[me,Ae]of E.entries()){let Ie=F.distanceTo(Ae.origin),nt=a.includes(me),z=!q.active&&u===me;Ae.host.tick(le,!1),Ae.host.wave(le,!nt),Ae.host.rotation.y=Math.atan2(Ae.origin.x-F.x,Ae.origin.z-F.z),Ae.lamp.rotation.y=le,Ae.lamp.position.y=Ae.origin.y+4+.35*U(le*2),Ae.lamp.visible=!nt,Ae.mark.enabled=!q.active&&!m&&!nt&&!z&&Ie<17,Ae.mark.enabled&&(X=Ae.mark),!nt&&u===null&&Ie<re&&(R=Ae.origin,re=Ie),Ae.motes.forEach((I,ee)=>{if(I.visible=z&&!c.has(ee),!I.visible)return;let pe=ee*2.1+le*[.17,.38,.13,.24][me],Ee=[21,31,17,46][me]+ee*3;I.position.copy(Ae.origin).add(ae(Ee*ie(pe),[6,13,3,22][me]+ee*2+U(pe*3)*2,Ee*U(pe))),I.rotation.y=-pe,I.rotation.z=U(le*7)*.26,!m&&F.distanceTo(I.position)<6&&(y=!1,I.visible=!1,c.add(ee),d=c.size,ce.caught=[...c],vt(),He(21+d*4),d===3?(a.push(me),u=null,delete ce.focus,delete ce.caught,vt(),kt(Ae.name,Ae.finish,Ae.origin,5,7)):Je(d+" of 3 voices"))})}if(u!==null){let me=E[u];R=me.motes.find(Ae=>Ae.visible)?.position||me.origin}Z.tick(j,q.active||m||f||u!==null,l);let ue=Z.destination;u===null&&ue&&!q.active&&!f&&!m?R=ue:u===null&&F.distanceTo(o)<45&&(R=o);let xe=Er.find(([me,Ae,Ie])=>Math.hypot(me-F.x,Ae-F.z)<Ie);on(xe?.[4]||"The open sea"),Gt(m?"Jump off above any island. Your wings open automatically.":f?"What do we do now?":X?X.el.textContent:u!==null?"Fly through the lights for "+E[u].name+".  "+d+" of 3":ue&&!q.active?"Fly through Ivo\u2019s golden echo. "+(ce.bellPassage-1)+" of 5":ce.fate?"Explore the coast.":a.length===4?"Return to Ivo beneath the eclipse.":"Find Ivo beneath the eclipse or follow a call."),ln(f?"":pi(R)+"    "+a.length+" of 4 stories"),_.hidden=T.hidden=C.hidden=!f,O.hidden=f||m||q.active,q.active&&(y=!1,ln("")),$n(m?"Jump off":f?"":X?X.el.textContent:l?"Fold wings":"Spread wings",X?X.fn:G),q(j,f||m);let De=(m?19:l?10:6)*Lr;Re.position.copy(F).addScaledVector(D,-De*ie(Ft)),Re.position.y+=2.3-De*U(Ft),Re.position.y=lt(Re.position.y,ge(Re.position.x,Re.position.z)+1.12),Re.lookAt(F.clone().add(ae(0,1.5,0)))}}function Lx(i){let e=Cn(1782),t=[],n=[],s=[],r=[],o=[],a=[],c=[],l=[],h=13469761,u=2827825,f=5516587,d=16768139,g=(S,E,A,M,_,T,C=f,R=0)=>t.push([S,E,A,M,_,T,C,0,0,R]);function v(S,E,A,M){o.push([S,E,A,.23*M,.62*M,.23*M,e()>.38?16760145:16742454]);for(let _ of[-1,1])s.push([S,E+_*.324*M,A,.37*M,.074*M,.37*M,u]);s.push([S,E-.52*M,A,.049*M,.33*M,.049*M,9906203]),gt||l.push(S,E,A)}for(let S=0;S<27;S++){let E=3-S*.75;for(let A=-2;A<=2;A++){let M=A*.83+.14*(S%2),_=fi(M,E);Ne(A)===2&&e()<.28||(n.push([M,_-.142+e(.022),E,.8,.36,.718,[7891050,11900028,9141108,10978928][Math.floor(e(4))],0,.052*(e()-.5)]),!gt&&S<17&&A===0&&S%2===0&&s.push([M,_+.06,E,.16,.012,.16,h,0,ye/4]))}}for(let S of[-1,1])for(let E=0;E<4;E++){let A=S*(4.45+.45*E),M=-2-5.4*E,_=fi(A,M),T=5.4-.65*E,C=_+T;i.push({x:A,z:M,w:.48,d:.48,top:C+.95}),n.push([A,_+.14,M,1.18,1.21,1.18,6575459],[A,_+.76,M,1.29,.18,1.29,11438179]),g(A,_+T*.5,M,.53,T,.53);for(let R of[.92,1.28,T-.76,T-.34,T])s.push([A,_+R,M,.596,.11,.596,h]);g(A,C-.39,M,2.68,.22,.38,u);for(let R of[-1,1]){g(A+.63*R,C-.89,M,.185,1.43,.2,f,-R*.83),v(A+R*1.15,C-.99,M,.98-.1*E);for(let P=0;P<4;P++)r.push([A+R*(.17+.32*P),C+.14+.046*(P-2.3)**2,M,.37,.128,1.48,3166554,0,0,R*(P-2.3)*.19]);s.push([A+R*1.29,C+.29,M,.072,.26,1.51,h])}if(g(A,C+.49,M,.21,.18,1.61),s.push([A,C+.76,M,.17,.55,.17,h,0,ye/4]),E===0){let R=new Un(1.08,3.12,gt?3:16,gt?5:22),P=R.attributes.position;for(let O=0;O<P.count;O++){let G=P.getX(O),N=P.getY(O);P.setZ(O,.08*U(G*13+N)+.07*U(N*4)),P.setY(O,N+.62*lt(0,.5-Ne(G))*(1.56-N)/3.12)}R.computeVertexNormals();let k=V(ne,R,new gn({side:xn,color:10955558}),A,C-2.15,M+.44);an(k,"cloth",1,2),c.push(k);for(let O of[-.44,.44])s.push([A+O,C-2.07,M+.63,.029,2.9,.02,h]);for(let O=0;O<18;O++){let G=O*Mt/18;s.push([A+.26*ie(G),C-1.88+.26*U(G),M+.63,.05,.104,.04,d,0,0,G])}s.push([A,C-1.88,M+.63,.2,.2,.025,h,0,0,ye/4])}if(E<3&&!gt){let R=fi(A+S*.45,M-5.4)+T-.65,P=k=>ae(A+S*.45*k,Vt(C,R,k)-.42-3.5*k*(1-k),M-5.4*k);for(let k=0;k<12;k++){let O=P(k/12),G=P((k+1)/12),N=G.clone().sub(O),D=O.lerp(G,.5),H=new An().setFromQuaternion(new Kn().setFromUnitVectors(ae(0,1,0),N.clone().normalize()));a.push([...D.toArray(),.022,N.length()+.012,.022,u,H.x,H.y,H.z]),k%4===2&&v(D.x,D.y-.31,D.z,.84)}}for(let R=0;R<(gt?3:13);R++){let P=A-S*(.78+e(.83)),k=M+e(2)-1,O=fi(P,k),G=.1+e(.32);R%3===0?g(P,O+.14,k,.22,.58,.075,12218450,(e()-.5)*.48):(n.push([P,O+G*.5-.05,k,.098,G+.1,.098,16174751]),o.push([P,O+G+.06,k,.028,.092,.028,16764251]))}}for(let[S,E]of[[n,"limestone"],[t,"wood"],[s,"bronze"],[r,"slate"]]){let A=_e(ne,Ge,S);an(A,E,1,1)}gt||_e(ne,Le,a,!1);let m=new yt({color:Pn(16777215).multiplyScalar(2.3)});_e(ne,new Ln(1,.91,1,8),o,!1,m);let p=new cn;p.setAttribute("position",new Bt(l,3));let y=new Vs(p,new Vn({transparent:!0,depthWrite:!1,blending:ji,vertexShader:"void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(1480./max(1.,-v.z),1.,270.);gl_Position=projectionMatrix*v;}",fragmentShader:"void main(){vec2 q=gl_PointCoord-0.5;gl_FragColor=vec4(1.,.34,.06,.29*exp(-dot(q,q)*18.));}"}));ne.add(y);let b=se(),x=[],w=[];for(let S=0;S<(gt?28:180);S++){let E=.32+e(.73),A=e(158)-79,M=4+e(64),_=-28-e(163);x.push([A,M,_,.44*E,E,.44*E,S%4?16750646:16767608]),w.push([A,M-.55*E,_,.64*E,.11*E,.64*E,f])}return _e(b,new Ln(1,.72,1,6),x,!1,m),_e(b,Ge,w,!1),S=>{y.visible=!gt&&mi.level<2,b.position.set(4*U(.13*S),2.5*U(.34*S),2*ie(.2*S));for(let[E,A]of c.entries())A.rotation.x=.044*U(2.7*S+E*2)}}function Dx(){let i=se(ne,3.32,11.1,-4.2),e=[[.01,.44],[.16,.42],[.25,.29],[.31,-.09],[.43,-.32],[.51,-.39],[.51,-.45],[.43,-.45],[.25,-.17],[.12,.33],[.01,.36]].map(([l,h])=>new Et(l,h));an(V(i,new lo(e,22),16233819),"bronze"),V(i,Le,3614267,0,.75,0,.044,.68,.044),V(i,we,16762714,0,-.54,0,.13,.21,.13,!0),V(i,Le,10567474,0,-.92,0,.034,.56,.034);let t=_e(ne,Ge,[[4.54,10.18,-4.2,.27,4.82,.27,4794418],[3.92,12.26,-4.2,1.92,.18,.28,6502712],[4.22,11.82,-4.2,.16,.99,.16,3746347,0,0,.72]]);an(t,"wood");let n=[ae(0,15,-27),ae(-11,22,-64),ae(3,33,-109),ae(-21,42,-155),ae(0,41,-208)],s=n.map((l,h)=>{let u=se(ne,...l.toArray());it(u,0,0,0,6.4,16759376);let f=[];for(let d=0;d<24;d++){let g=d*Mt/24;f.push([7*U(g),7*ie(g),0,.19,d%4?.52:2,.2,16768125,0,0,-g])}return _e(u,Ge,f,!1,new yt),u.name="Wind chime "+(h+1),u}),r=0,o=ce.bellPassage||0;function a(){Ye||!c.enabled||(r=1,He(7,5),He(19,4),He(26,3),o?Je(o>5?"Fly north through the lanterns to ride the updraft.":"Follow the golden echoes toward the gate."):(o=ce.bellPassage=1,vt(),kt("The departure bell","Ivo rang it five times when I was late. Fly through the golden echoes to finish his call.",n[0],5,2)))}let c=pn(i,"Ring the departure bell",a,.72,15);return bi("The departure bell",()=>o?o<=5?"Fly through the echoes toward the gate. Face call points to the next one. You have reached "+(o-1)+" of 5.":"You finished Ivo\u2019s call. Fly north from the lantern path for a lift above the islands.":"Ring the bronze bell to the right of the lantern path."),{get destination(){return n[o-1]},get lift(){return o>5&&Ne(F.x)<5&&F.z<0&&F.z>-31&&F.y<35},tick(l,h,u){r=lt(0,r-l*.48),i.rotation.z=r*.4*U(15*st),c.enabled=!h&&i.position.distanceTo(F)<9,!h&&u&&n[o-1]?.distanceTo(F)<6.5&&(He(12+o*3),He(24+o*3),ce.bellPassage=++o,vt(),o>5?kt("The fifth echo","One note comes back from the gate. Ivo heard me. The wind will carry us up from the lantern path now.",ae(0,56,-246),5,4):Je(o-1+" of 5 echoes")),s.forEach((f,d)=>{f.visible=o===d+1&&!h,f.rotation.z=.21*st})}}}function bi(i,e){let t=jn;jn=()=>"<h3>"+i+"</h3><p>"+e()+"</p>"+(t?.()||"")}function Es(i,e,t,n,s){let r=new Ji(e,n,7,120),o=V(i,r,s,0,t,0);return o.rotation.x=ye/2,o}function Fx(i){let s=[[0,"Read the timetable","An extra stop is pencilled in. \u2018Mara, age eight. Wait by the pump in Rain garden.\u2019"],[1,"Prime the pump","Water rushes under the table. Across the glass, a wheel starts turning in Glass winter."],[2,"Turn the heater on","A mitten thaws on the rail. The name inside it is mine. Find the engine in Ember city."],[3,"Start the engine","Grandfather drove this train every winter. I used to think the noise was thunder. Go back to the observatory."],[0,"Ring the station bell","He steps off with a paper bag. \u2018Plums,\u2019 he says. \u2018You always ate the red ones first.\u2019"]],r=ce.rail||0,o=se(),a=[],c=[],l=[],h=[];for(let _=0;_<220;_++){let T=_*Mt/220;c.push([11*U(T),.07,11*ie(T),.21,.12,1.53,5319736,0,T])}_e(o,Ge,c,!1);for(let _ of[10.57,11.43])a.push(Es(o,_,.18,.065,14393939));let u=Ct(5,_=>{let T=se(o),C=se(T,0,.51,11);Ue(C,5319736,0,.13,0,2.57,.29,1.3);for(let R of[-1,1])for(let P of[-.83,.83])V(C,Le,2105399,P,-.015,.51*R,.29,.11,.29).rotation.x=ye/2,V(C,Le,14393939,P,-.015,.58*R,.16,.05,.16).rotation.x=ye/2;if(_===0)V(C,Le,1466724,.22,.8,0,.5,1.9,.5).rotation.z=ye/2,V(C,Le,2105399,.82,1.42,0,.17,.8,.17),V(C,Le,14393939,.82,1.84,0,.24,.12,.24),Ue(C,9516586,-.78,1,0,.92,1.48,1.19),V(C,we,16772250,1.21,.84,0,.18,.18,.18,!0);else{Ue(C,1264211,0,.92,0,2.38,1.4,1.18);for(let R of[-1,1])for(let P of[-.81,-.27,.27,.81])Ue(C,16766085,P,1.12,R*.6,.39,.56,.04,!0)}return Ue(C,14393939,_?0:-.78,1.76,0,_?2.54:1.22,.13,1.38),T}),f=Ct(14,()=>V(o,we,new yt({color:16772305,transparent:!0,depthWrite:!1}))),d=Bn(!0);i[0].add(d),d.position.set(-1.55,0,1.4),d.rotation.y=ye;let g=se(d,.49,.69,-.25);Ue(g,14064981,0,0,0,.38,.47,.28);for(let _=0;_<5;_++)V(g,we,_%2?9578308:11807533,.119*U(_*2.4),.24+.027*_,.07*ie(_*2.4),.085);V(d,we,12760484,0,1.76,-.208,.198,.17,.126);for(let _ of[-1,1]){let T=V(d,new Ji(.088,.012,5,16),12098912,_*.11,1.97,-.267);T.rotation.y=-_*.24}for(let _=0;_<24;_++){let T=_*Mt/24,C=15.6*U(T),R=15.6*ie(T);for(let P=0;P<3;P++){l.push([C,2.2+4*P,R,.41,4.1,.41,2105399,0,T],[C,4.1+4*P,R,.74,.21,.74,14393939,0,T]);for(let k=0;k<9;k++){let O=(_+k/9)*Mt/24;l.push([15.6*U(O),3.68+4*P+1.41*U(ye*k/9),15.6*ie(O),.54,.27,.39,5319736,0,O,Math.atan(-ie(ye*k/9))])}}h.push([C,6.9,R,.27,1.6,.27,16763506])}_e(i[0],Ge,l),_e(i[0],Le,h,!1,new yt);let v=se(i[0],0,7.3,-12.6);for(let _=0;_<4;_++)it(v,0,0,-_*.11,3.72+_*.15,15185525);let m=[];for(let _=0;_<60;_++){let T=Mt*_/60;m.push([3.42*U(T),3.42*ie(T),0,.07,_%5?.18:.55,.08,16767622,0,0,-T])}_e(v,Ge,m,!1,new yt);let p=se(v);Ue(p,14393939,0,1.4,.1,.12,3.8,.12);for(let[_,T]of i.entries()){let C=[],R=[];for(let P=0;P<120;P++){let k=P*Mt/120;C.push([7.6*U(k),0,7.6*ie(k),.38,.055,4.55,[5782083,8609857,6656677,6438206,5325683][_],0,k]),R.push([9.55*U(k),.06,9.55*ie(k),.06,.06,.06,14393939])}_e(T,Ge,C,!1),_e(T,we,R,!1);for(let P of[5.28,9.91,12.34])Es(T,P,.06,.05,14393939)}let y=[1,2,3,4].map(_=>{let T=new cn,C=[];for(let P=0;P<1350;P++)C.push(Fe(-16,16),Fe(0,15),Fe(-16,16));T.setAttribute("position",new Bt(C,3));let R=new Vs(T,new Os({color:[0,8711423,16777215,16750899,11522559][_],size:[0,.038,.082,.06,.04][_]}));return R.material.transparent=!0,wu(R.material),i[_].add(R),T.attributes.position}),b=i.map((_,T)=>{let C=se(_,-4.25,0,.25);if(V(C,Le,2105399,0,.61,0,.61,1.22,.61),Es(C,.61,1.2,.066,14393939),T===0){Ue(C,5319736,0,1.72,0,1.48,.98,.16);for(let R=0;R<5;R++)Ue(C,16767645,-.09,1.39+R*.16,.1,.84+.31*U(R*7),.048,.032,!0)}else T===1?(V(C,Le,2646101,0,1.65,0,.24,1,.24),Ue(C,14393939,.24,2.16,0,.98,.08,.16).rotation.z=.22):T===2?V(C,Rt,11723258,0,2,0,.59,1.88,.59):V(C,we,14393939,0,1.72,0,.4);return pn(C,"",()=>{if(Ye||!s[r]||s[r][0]!==T)return;let[,R,P]=s[r++];ce.rail=r,vt(),d.visible=r===5,kt(R,P,r===5?d.position.clone().add(ae(0,1,0)):C.position.clone().add(ae(0,1,0)),6,2.4)},1.17,18)}),x=se(i[2],0,4,-9);for(let _=0;_<14;_++)Ue(x,14393939,0,0,0,.13,6.3,.3).rotation.z=_*ye/14;it(x,0,0,0,3.18,7794687);let w=ye/2,S=!1,E=0,A=pt("Ride the train",()=>{He(19,1.5),He(26,1.6),S=!S,S?(Ft=-.22,et=w-.257,Je("Drag to look around. Walk to leave the train.")):(F.set(0,2.65,6.2),et=Ft=0)}),M=pt("Face portals",()=>{F.set(0,2.65,6.2),et=Ft=0});return bi("The plum train",()=>r===5?"Grandfather made it home with the plums. I can still ride his train.":s[r][1]+" in "+["the observatory","Rain garden","Glass winter","Ember city"][s[r][0]]+". Look left of the portals."),(_,T,C)=>{(C||T!==E||Vi().lengthSq()>.001)&&(S=!1),E=T,A.hidden=r<4||!!C;let R=S?"Leave train":"Ride the train";if(A.textContent!==R&&(A.textContent=R),M.hidden=S||!!C||F.distanceTo(ae(0,2.65,6.2))<2&&Ne(et)<.7,p.rotation.z=-st*.23,d.visible=r===5,d.tick(st,!1),d.wave(st,!0),r>=2&&(x.rotation.z+=_*.63),x.position.y=r>=3?7:4,b.forEach((P,k)=>{P.enabled=!C&&k===T&&s[r]?.[0]===k,P.enabled&&P.el.textContent!==s[r][1]&&(P.el.textContent=s[r][1])}),T){let P=y[T-1];for(let k=0;k<P.count;k++)P.setY(k,(P.getY(k)+15+_*[0,-6,-1.4,1.16,.4][T])%15);P.needsUpdate=!0}return r>=4&&(w+=_*.38),S&&(F.set(11*U(w-.257),3.24,11*ie(w-.257)),et+=_*.38),u.forEach((P,k)=>P.rotation.y=w-k*.257),f.forEach((P,k)=>{P.visible=r>=4;let O=(st*.64+k/14)%1,G=w+.073-O*.42;P.position.set(11*U(G),2.38+O*3.78,11*ie(G)),P.scale.setScalar(.17+.68*O),P.material.opacity=.45*(1-O)}),S}}function Vd(i,e){let t=se(i);for(let r of[-1,1])V(t,we,6371884,r*.49,.24,0,.34,.38,2.13),Ue(t,14587981,r*.68,.46,0,.08,.09,3.05);Ue(t,10315829,0,.28,0,1.28,.18,3.29),V(t,Le,4666170,0,2.04,0,.056,4,.056);let n=new Un(1,1,8,10),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r)+.5,a=s.getY(r)+.5;s.setXYZ(r,(o-.5)*(2.64-1.96*a),.86+2.83*a,.06-.62*U(o*ye)*U(a*ye))}return n.computeVertexNormals(),V(t,n,new gn({side:xn,color:e})),Ue(t,16734519,.38,3.97,0,.82,.18,.03),V(t,we,16768634,0,.72,-1.42,.13,.21,.13,!0),t}function Ux(i,e){let t=se(ne,5,2.8,20),n=8,s=21,r=i(n,s),o=6500137;for(let v of[-1,1]){let m=Es(t,3.1,0,.145,o);m.rotation.set(0,ye/2,0),m.position.x=v*.78,Ue(ne,o,5+v*1.04,1,20,.29,5,.32)}for(let v=0;v<20;v++){let m=se(t);m.rotation.x=Mt*v/20,Ue(m,12416315,0,3.12,0,1.93,.17,.82),Ue(m,o,0,1.57,0,.18,3.21,.16)}V(t,Le,9328194,0,0,0,.24,3.25,.24).rotation.z=ye/2;let a=se(ne,n+2,r,s);t.traverse(v=>{v.isMesh&&an(v,"wood",1,2)});for(let v=0;v<16;v++)Ue(a,v%2?9789509:7620146,0,.3*v-1,0,4.5,.28,3);for(let v of[-1,1]){Ue(a,2639185,v*1.29,4,0,3.14,.2,4.13).rotation.z=-v*.48;for(let m=0;m<3;m++)Ue(a,16764533,v*1.25,.94+m*.45,1.53,.92,.34,.09,!0)}Ue(a,o,0,1,1.6,1,2.36,.14),a.traverse(v=>{v.isMesh&&an(v,v.position.y===4?"slate":"wood",2,1)});let c=Bn(!0);c.position.set(7.1,i(7.1,24),24);let l=Ct(5,v=>Vd(ne,[15757622,16308369,2602939,16613722,3303566][v])),h=1,u=pn(c,"Meet Nara",()=>{ce.sluice||(ce.sluice="asked",vt()),kt("Nara, the miller","I counted five roofs under the flood. My children sleep in one of them. Where should I cut the spillway? Look in the Dune sea.",c.position.clone(),6,3)},2.7,20),f=[-1,1].map((v,m)=>{let p=se(ne,5+v*4,i(5+v*4,19),19);return Ue(p,o,0,1,0,.16,2,.16),Ue(p,16037465,v*.4,1.77,0,.87,.49,.1,!0),pn(p,m?"Flood the fields":"Flood the square",()=>{h||ce.sluice!=="asked"||(ce.sluice=m?"fields":"square",vt(),kt("The first cut",m?"She breaks the bank with a spade. The city keeps its school. Her family loses its harvest. Move time to the Inland sea.":"She puts the spade in my hands. At dawn we turn the market into a harbour. Move time to the Inland sea.",p.position.clone(),5,3))},2.6,29)}),d=0,g=pn(l[0],"Read the sail",()=>{ce.sail=!0,vt(),kt("Five roofs",ce.sluice==="square"?"The children drew windows on their sails. Five boats head for the floating market.":"The teacher sewed five names into the sail. Every child made it to school.",l[0].position.clone(),5,4)},4.55,70);return bi("Five roofs",()=>ce.sail?"I found the five names on the sail.":ce.sluice?ce.sluice==="asked"?"Go to the Dune sea. Select which bank to cut by the wheel.":"Look for the orange sail in the Inland sea. You flooded the "+ce.sluice+".":"Look for the miller on the right as you leave the hill in the Sun dynasty."),(v,m)=>{h=Math.round(m);let p=["fields","square"].includes(ce.sluice);u.enabled=c.visible=h===1&&!p,c.tick(st,!1),c.wave(st,!0),c.rotation.y=Math.atan2(c.position.x-F.x,c.position.z-F.z),f.forEach(y=>y.enabled=y.obj.visible=h===0&&ce.sluice==="asked"),t.rotation.x+=v*(p?1.85:.24)*$e(.35,1,m),t.visible=h!==0,a.visible=h===1,d+=v*.18,l.forEach((y,b)=>{y.visible=p&&h===3;let x=d+b*1.25;y.position.set((ce.sluice==="square"?0:11)+9*U(x),e.position.y+.13*U(2*x),5+11*ie(x)),y.rotation.y=x-ye/2,y.rotation.z=.067*U(x*4)}),g.enabled=l[0].visible&&!ce.sail}}function kx(i,e,t){let s=se();V(s,Le,15259327,0,0,0,.62,3.12,.62).rotation.z=ye/2;for(let g of[-1,1]){V(s,we,2371147,g*1.48,0,0,.64,.61,.61);for(let v=0;v<6;v++)Ue(s,2642313,0,.07,g*(.97+v*.5),2.6,.14,.46);Ue(s,10870015,0,.19,g*2.12,.08,.09,3.1,!0)}let r=V(s,we,16744002,0,.73,0,.2,.2,.2,!0),o=new oo(new cn().setFromPoints([ae(),ae()]),new ur({color:16759649}));o.frustumCulled=!1,ne.add(o);let a=i.map((g,v)=>{let m=se(g),p=e[v][3];m.position.set(0,p,0);let y=[],b=[];for(let S=0;S<26;S++){let E=S*2.4,A=3.6+2.72*U(S*2.6)**2,M=A*ie(E),_=A*U(E);if(_>1&&Ne(M)<2||_<0&&Ne(M)<2)continue;let T=1.16+.8*U(S*7);y.push([M,T*.5-1,_,1.41,T+2,1.19,11709610,0,-E],[M,T,_,1.52,.19,1.37,2371147,0,-E]),b.push([M,T-.35,_,1.44,.12,1.22,9497343,0,-E])}Vx(m,y),Fo(_e(m,Ge,y),2,1,1,.045),_e(m,Ge,b,!1,new yt);let x=se(m,3,.2,-2);V(x,Le,2371147,0,1.62,0,.1,5,.1);let w=se(x,0,4,0);return V(w,new Zi(1.42,20,10,0,Mt,1.9,1.24),new gn({color:15789793,side:xn})).rotation.x=-.84,V(w,we,16746339,0,.5,-.54,.15,.15,.15,!0),w}),c=0,l=!1,h=ce.pilot||0,u=-.46,f=pt("Hail the shuttle",()=>{if(!(l||Ye)){if(!h){h=ce.pilot=1,vt(),kt("Pilot Aru","My daughter is on Jade. If I try to land, the cabin splits. Catch my line as I pass overhead.",s.position.clone(),5,2);return}if(h===1){if(s.position.distanceTo(F)>13)return Je("Wait until the shuttle is within 13 metres.");h=ce.pilot=2,vt(),Je("Line caught. Fall to Jade.")}else{if(h===2&&c!==2)return t(2);if(h===3&&c!==0)return t(0);h===2&&c===2?(h=ce.pilot=3,vt(),kt("Aru","She knows that scratch on the hull. She put it there with her first bicycle. Take us home.",s.position.clone(),5,2)):h===3&&c===0&&(h=ce.pilot=4,vt(),kt("Landing lights","Every apartment goes dark. A moment later, a little row of bicycle lamps flickers along the runway.",i[0].position.clone().add(ae(0,14,0)),6,3))}}}),d=Ct(16,g=>V(i[0],we,16765812,g%2?1:-1,12.12,3-Math.floor(g/2)*.68,.075,.075,.075,!0));return bi("Aru\u2019s last run",()=>["Hail the passing shuttle.","Stand near the north colony. Catch the shuttle within 13 metres.","Take the shuttle to Jade. Open the airlock.","Return to Home and release the tow.","Two bicycles lean against the old hangar."][h]),(g,v,m)=>{c=v,l=!!m,a.forEach((x,w)=>x.rotation.y=st*.69+w),u+=g*.52;let p=i[c].position,y=e[c][3]+4;if(h<2)s.position.copy(p).add(ae(y*U(u),y*ie(u),-2.3)),s.rotation.z=-u;else if(h<4){let x=F.clone().add(ae(3,1.2,-6).applyQuaternion(Re.quaternion));s.position.lerp(x,1-Wt(-g*4)),s.quaternion.slerp(Re.quaternion,1-Wt(-g*3))}else s.position.set(0,.81,23.6),s.rotation.set(0,0,0);if(o.visible=h===2||h===3,o.visible){let x=F.clone().add(ae(.37,-.42,-.72).applyQuaternion(Re.quaternion)),w=o.geometry.attributes.position;w.setXYZ(0,x.x,x.y,x.z),w.setXYZ(1,s.position.x,s.position.y,s.position.z),w.needsUpdate=!0}r.visible=U(st*8)>0,d.forEach((x,w)=>x.visible=h===4&&U(w*.6-st*3)>-.6),f.hidden=l||h===4;let b=["Hail the shuttle","Catch line   "+Math.round(s.position.distanceTo(F))+" m",c===2?"Open airlock":"Tow to Jade",c===0?"Release tow":"Return home"][h];b&&f.textContent!==b&&(f.textContent=b)}}function Nx(i){let e=(p,y)=>ae(p,i(p,y),y),t=e(-39,-46),n=e(-6,-5),s=Pr(1),r=Pr(1);s.scale.multiplyScalar(.52),r.position.copy(t);let o=se(ne,...t.toArray()),a=[],c=[],l=[];for(let p=0;p<70;p++){let y=ye*(p%14)/13,b=Math.floor(p/14);a.push([3*ie(y),3.4*U(y)-.4,-b,1.03,.89,.87,4866377,y,b,.1]),p%14>1&&p%14<12&&c.push([3.1*ie(y),3.72*U(y),-b,.94,.68,.84,6918219,y,b])}for(let p=0;p<180;p++){let y=p*2.4,b=3.6+2*U(p*3.87),x=b*ie(y),w=b*U(y)+2;l.push([x,i(t.x+x,t.z+w)-t.y+.19,w,.19,.12,.19,p%2?16742450:16769948])}_e(o,tt,a),_e(o,we,c),_e(o,we,l,!1,new yt);let h=Zs(85,16766845,.08);h.position.copy(t),h.scale.setScalar(.085);let u=Ct(50,p=>{let y=p/50,b=Vt(n.x,t.x,y)+U(y*Mt)*5,x=Vt(n.z,t.z,y);return V(ne,we,9764844,b,i(b,x)+.35,x,.081,.092,.18,!0)}),f=ce.cub||0,d=0;s.position.copy(f===2?t:f===1?F:n);let g=pn(s,"Call the cub",()=>{if(!(Ye||f!==0)){if(f===0&&d!==1){Je("The cub shies away. Inhabit a fox and call again.");return}f=ce.cub=1,vt(),He(32,1),He(39,1),kt("A borrowed voice","My sister taught this cub our breakfast whistle. He answers twice. Lead him along the green tracks as a fox.",s.position.clone(),6,2)}},1.66,21);g.el.classList.add("bell");let v=pt("Face den",()=>{if(!f){et=Math.atan2(F.x-s.position.x,F.z-s.position.z),Ft=-.19,g.fn();return}et=Math.atan2(F.x-t.x,F.z-t.z),Ft=-.18}),m=pn(r,"Untie the ribbon",()=>{f!==1||Ye||s.position.distanceTo(t)>8||(f=ce.cub=2,vt(),kt("The lining","Inside the ribbon is a hand drawn map of every house we ever lived in. The last house has four paws.",t.clone(),6,3))},2.4,17);return m.el.classList.add("bell"),bi("Breakfast whistle",()=>["A cub waits west of Ribbon grass. Call it as a fox.","Stay in fox form to lead the cub. Follow the green tracks to the den and check the mother\u2019s ribbon.","Two foxes sleep at the den. My sister marked this place as home."][f]),(p,y,b)=>{d=y;let x=st;g.enabled=!b&&f===0,v.hidden=!!b||f===2||f===0&&(y!==1||F.distanceTo(s.position)>19);let w=f===0?"Whistle":"Face den";v.textContent!==w&&(v.textContent=w),m.enabled=f===1&&!b&&s.position.distanceTo(t)<8,u.forEach((M,_)=>{M.visible=f===1,M.scale.y=.12+.09*U(x*4-_*.72)}),h.rotation.y=x*.22;let S=f===2?t.clone().add(ae(1.6*ie(x),0,1.6*U(x))):f===1?F:n,E=s.position.distanceTo(S),A=E>(f===2?.2:1.8)&&(f===2||y===1&&!b);A&&s.position.lerp(S,Jt(1,p*13/lt(E,.01))),s.position.y=i(s.position.x,s.position.z),s.rotation.y=Math.atan2(s.position.x-S.x,s.position.z-S.z),r.rotation.y=Math.atan2(t.x-F.x,t.z-F.z),r.tick(x,!1),s.tick(x,A)}}function zx(){let i=ae(-8,0,-58),e=se(ne,i.x,0,i.z),t=[],n=[];for(let w=0;w<26;w++){let S=lt(.72,fi(-8,-58+w)+.18);if(t.push([0,S,w,3.12,.2,.94,w%2?11301700:9789243]),w%3===0)for(let E of[-1,1])n.push([E*1.51,S/2,w,.145,S+2,.145,5256502])}_e(e,Ge,t),_e(e,Le,n);for(let w of[-1,1])V(e,we,16759107,w*1.5,2.2,0,.26,.46,.26,!0);let s=Vd(ne,15621944);s.scale.setScalar(2.15),s.position.set(-4,0,-59);let r=new ao([[-4,-59],[10,-67],[17,-98],[0,-132],[-25,-162],[-32,-187]].map(([w,S])=>ae(w,.32,S))),o=Bn(!0),a=!1,c=!1,l=ce.ferry||0,h=0,u=0,f=0,d=r.getPointAt(1),g=Bn();g.position.copy(d).add(ae(3,.38,-4)),g.rotation.y=ye;let v=se(ne,d.x,0,d.z);for(let w=0;w<14;w++)Ue(v,10049583,3,.54,-w,3.6,.21,.92);for(let w=0;w<5;w++)V(v,Le,5714737,4.59,.28,-w*3,.17,3,.17);l===2&&(s.position.copy(d),h=1);let m=se(ne,d.x,0,d.z);V(m,Le,9712177,0,1,0,.45,3,.45),V(m,we,16771979,0,2.8,0,.46,.5,.46,!0);let p=pn(s,"Take the ferry",()=>{a||Ye||!p.enabled||(a=!0,u=0,c=!1,l||(Re.position.copy(s.position).add(ae(8,6,12)),Re.lookAt(s.position.clone().add(ae(0,2,0))),l=ce.ferry=1,vt(),kt("The empty seat","The ferryman\u2019s daughter has been waiting since the tide turned. Take her to the yellow buoy south of the gate.",s.position.clone(),6,5)),et=f,Ft=-.32)},8,100),y=Ct(24,()=>V(ne,we,11856356,0,0,0,.1,.03,.12,!0)),b=pt("Follow channel",()=>{if(a&&(c=!c,c)){let w=1/0;for(let S=0;S<=100;S++){let E=s.position.distanceTo(r.getPointAt(S/100));E<w&&(w=E,h=S/100)}}});function x(){a=c=!1,F.copy(s.position),F.x+=2.7,F.y=1}return bi("The empty seat",()=>l===2?"The ferryman and his daughter are together. The boat is yours.":"Look for the red sail off the ferry landing. Steer with A and D. Use W to sail and S to reverse. Follow channel can steer for you. Press Space to leave."),(w,S)=>{g.tick(st,!1),g.wave(st,l===2||F.distanceTo(d)<30),S&&(a=!1),p.enabled=!S&&!a&&s.position.distanceTo(F)<93,b.hidden=!a;let E=c?"Take helm":"Follow channel";if(b.textContent!==E&&(b.textContent=E),o.position.copy(l===2?d:s.position).add(l===2?ae(2,.37,0):ae(0,.86,2.12).applyAxisAngle(ae(0,1,0),f)),o.tick(st,!1),o.wave(st,!a),s.rotation.z=.054*U(st*1.7),s.position.y=.22+.15*U(st*1.6),m.position.y=.2*ie(st*2),y.forEach((_,T)=>{if(_.visible=a&&(c||Ne(u)>1),!_.visible)return;let C=(st*.69+(T>>1)/12)%1;_.position.set((T%2?1:-1)*(1.2+C*2.3),.14,1.5+C*9).applyAxisAngle(ae(0,1,0),f),_.position.x+=s.position.x,_.position.z+=s.position.z,_.scale.set(.27*(1-C),.048,.42)}),!a)return!1;let A=Vi().applyAxisAngle(ae(0,1,0),-et);if(A.lengthSq()>.04&&(c=!1),c){let T=r.getPointAt(h).sub(s.position);T.y=0,T.length()<2&&(h=ht(h+w*.085)),T.length()>.01&&(f+=Math.atan2(U(Math.atan2(-T.x,-T.z)-f),ie(Math.atan2(-T.x,-T.z)-f))*(1-Wt(-w*5)),s.position.addScaledVector(T,Jt(1,w*17/T.length())))}else{f-=A.x*w*1.45,u=Vt(u,-A.z*16,1-Wt(-w*3));let _=s.position.x-w*u*U(f),T=s.position.z-w*u*ie(f);Ne(_)<270&&Ne(T)<270&&fi(_,T)<.2?s.position.set(_,s.position.y,T):u=0}s.rotation.y=f,F.copy(s.position).add(ae(0,1,0)),et+=Math.atan2(U(f-et),ie(f-et))*(1-Wt(-w*5));let M=ae(U(et),.54,ie(et));return Re.position.copy(F).addScaledVector(M,17),Re.lookAt(F.clone().add(ae(0,2,0))),l===1&&F.distanceTo(d)<5&&(l=ce.ferry=2,vt(),c=!1,o.position.copy(d).add(ae(2,.37,0)),o.rotation.y=0,kt("The yellow buoy","She pulls a rope from the water. The bell rings far above us. From the gate her father rings back.",d,6,5)),Gt(l===2?"The boat is yours.":"Sail to the yellow buoy."),on(c?"Following the channel":"ontouchstart"in document?"Use the stick to steer":"W to sail    A and D to steer"),ln(l===2?"The open sea":pi(d)),$n("Leave ferry",x),!0}}var cu=new Map;function Bx(i){if(cu.has(i))return cu.get(i);let e=512,t=Cn(3425+i),n=new Float32Array(e*e);for(let o=4;o<=e;o*=2){let a=Float32Array.from({length:o*o},()=>t()-.5),c=(l,h)=>a[h%o*o+l%o];for(let l=0;l<e;l++){let h=l*o/e,u=Math.floor(h),f=$e(0,1,h-u);for(let d=0;d<e;d++){let g=d*o/e,v=Math.floor(g),m=$e(0,1,g-v);n[l*e+d]+=Vt(Vt(c(v,u),c(v+1,u),m),Vt(c(v,u+1),c(v+1,u+1),m),f)*.62/Math.pow(o,.32)}}}for(let o=0;o<2700;o++){let a=Math.floor(t(e)),c=Math.floor(t(e)),l=1+Math.floor(t()**4*9),h=t(Mt),u=t(.38)-.09;for(let f=-l;f<=l;f++)for(let d=-l;d<=l;d++){let g=((d*ie(h)+f*U(h))**2+((f*ie(h)-d*U(h))*1.65)**2)/(l*l);g<1&&(n[(c+f+e)%e*e+(a+d+e)%e]+=u*Uc(1-g))}}let s=new Uint8Array(n.length*4);for(let o=0;o<n.length;o++){let a=o%e,c=Math.floor(o/e),l=n[o];if(i===1){let u=Jt((a+32*(Math.floor(c/32)%2))%64,c%32);l=l*.56+(u<1?-.38:u<2?.14:0)}else if(i===2){let u=Jt(a%128,c%128);l=l*.16+(u<2?-.56:u<4?.18:0),a%128>7&&a%128<11&&c%128>7&&c%128<11&&(l=-.4)}let h=ht(196+l*144,30,255);s.set([h,h,h,255],4*o)}let r=new hr(s,e,e);return r.wrapS=r.wrapT=ar,r.magFilter=ai,r.minFilter=Ki,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,cu.set(i,r),r}function Fo(i,e,t,n,s){let r=i.material;if(gt||typeof window>"u")return;let o=Bx(e),a=i.geometry.clone(),c=a.attributes.uv;for(let l=0;l<c.count;l++)c.setXY(l,c.getX(l)*t,c.getY(l)*n);i.geometry=a,r.map=r.bumpMap=o,r.bumpScale=s,r.color.multiplyScalar(1.18),r.needsUpdate=!0}function Ox(i,e){let t=[],n=[],s=[],r=[];for(let a of[-1,1])for(let c=0;c<8;c++){let l=11-2.7*c,h=a*(8.8+.6*U(c)),u=e(h,l);for(let f=0;f<4;f++)t.push([h,u-.8-f*.21,l+f*.16,2+f*.22,1.65,2.6,14855800]);r.push([h-.8*a,u+1.28,l-1,.07,2.93,.07,5322034],[h+.8*a,u+1.28,l+1,.07,2.93,.07,5322034]);for(let f=0;f<9;f++)s.push([h,u+2.62,l-1.15+f*.28,2.63,.065,.29,f%2?16768426:c%3?11285797:2129280,0,0,.14*a]);for(let f=0;f<5;f++)n.push([h-.9*a,u+.32,l+.39*f-.78,.37,.32,.35,[14043160,13150773,4488244][(c+f)%3]])}an(_e(i,Ge,t),"limestone",1,1),an(_e(i,Ge,s),"cloth",3,1),an(_e(i,Le,r),"wood",1,3),_e(i,we,n);let o=Ct(6,a=>{let c=Bn(a%2===0);return i.add(c),c.scale.setScalar(.86),c});return a=>o.forEach((c,l)=>{let h=.22*a+l*1.92,u=(l%2?1:-1)*(7.11+.46*U(h*2)),f=2+8.3*U(h);c.position.set(u,lt(e(u,f),-.8),f),c.rotation.y=ie(h)>0?ye:0,c.tick(a+l,!0)})}function Vx(i,e){let t=[],n=[],s=[];for(let r=0;r<e.length;r+=2){let[o,,a,,,,,,c]=e[r],l=e[r+1][1];for(let h of[-1,1])for(let u of[-1,1]){let f=.69*h,d=.58*u;s.push([o+f*ie(c)+d*U(c),l*.5-1,a-f*U(c)+d*ie(c),.094,l+2.15,.094,14124345,0,c])}n.push([o,l+.17,a,.84,.13,.72,5596786,0,c]);for(let h=0;h<5;h++)n.push([o,l+.25,a-.22+.11*h,.48,.054,.064,1583163]);t.push([o+.4,l+.43,a-.21,.036,.98,.036,15983302])}_e(i,Ge,n),_e(i,Ge,s),_e(i,Le,t)}function Gx(i){let e=Cn(1949),t=[],n=[],s=[],r=[],o=[],a=[],c=[],l=[],h=[];for(let g=0;g<31;g++){let v=Mt*g/31,m=17.8+e(1.7),p=m*ie(v),y=m*U(v),b=5+e(9);for(let w=0;w<6;w++){let S=v+w*2.4,E=p+ie(S)*1.78,A=y+U(S)*1.78,M=b*.67+e(2);s.push([p+.82*ie(S),M-1.04,y+.82*U(S),.19,3,.19,4601140,0,-S,-.69]),t.push([E,M,A,2.45,1.04,2.37,[2709057,4686673,6918984][w%3],.12,v,.04]);for(let _=0;_<12;_++){let T=_*Mt/12,C=_%2?7316545:4417079;for(let R=0;R<6;R++)n.push([E+ie(T)*1.85+.18*U(R),M-R*.47,A+U(T)*1.86,.17,.39,.1,C,.24,S,.31])}}for(let w=0;w<6;w++){let S=e(Mt),E=e(3),A=b*(w?.14+e(.65):1);r.push([p+ie(S)*E,A*.49,y+U(S)*E,.32+e(1.44),A,.5+e(1.2),[5737401,8701417,13560815][w%3],.23*ie(S),v,.27*U(S)]),o.push([p+ie(S)*E,.18,y+U(S)*E,2.4,1.06,2.7,14216447])}let x=b*.83;l.push([p,x*.5,y,2.9,x,2.84,g%2?10045237:14654816,0,-v],[p+.52,x+1,y,.37,3.5,.34,6436410]),c.push([p,x+1,y,2.45,2.46,2.45,6040900,0,-v+.785]);for(let w=0;w<x-1;w+=1.37)for(let S of[-.78,0,.78])a.push([p-1.47*ie(v)-S*U(v),w+.8,y-1.47*U(v)+S*ie(v),.07,.81,.37,e()>.31?16762976:4203062,0,-v]);for(let w=0;w<34;w++){let S=e(.14)+.03;h.push([p+e(6)-3,7+U(v*3)*2+e(3),y+e(6)-3,S,S,S,w%2?16308615:9691135])}}_e(i[1],Le,s),_e(i[1],we,t);let u=_e(i[1],tt,n,!1);_e(i[2],new Ln(.08,1,1,5),r),_e(i[2],we,o),Fo(_e(i[3],Ge,l),1,.62,1.77,.075),_e(i[3],new dr(1,1,4),c),_e(i[3],Ge,a,!1,new yt);let f=_e(i[4],we,h,!1,new yt),d=[];for(let g of[-1,1]){let v=se(i[1],g*6,0,-4);V(v,Le,1598835,0,.14,0,2.33,.18,2.33),Es(v,2.38,.27,.11,11370584);let m=[],p=[];for(let y=0;y<20;y++){let b=y*2.4,x=.7+e(1.3),w=x*ie(b),S=x*U(b);if(m.push([w,.26,S,.31,.04,.32,4355144]),y%3===0)for(let E=0;E<7;E++)p.push([w+ie(E*.9)*.09,.36,S+U(E*.9)*.09,.055,.13,.08,16756894,.6,-E*.9,.17])}_e(v,Le,m),_e(v,we,p),d.push(Es(v,.62,.25,.012,10811887))}return g=>{u.rotation.y=.012*U(g*1.6),f.rotation.y=g*.066,d.forEach((v,m)=>v.scale.setScalar(.04+3.2*((g*.62+m*.4)%1)))}}var Zt=null,va=[["Dewfall",1],["The frozen lock",2],["Kiln mouth",3],["Coal tram",3],["Blue hour",2],["Lantern marsh",1],["The root bridge",1],["Chimney road",3],["Glacier tongue",2],["Quartz fault",2],["The foundry",3],["Floodplain",1],["Star nursery",4],["The last winter",2],["Daybreak",1]],Gd=["Observatory","Rain garden","Glass winter","Ember city","Star nursery"],Hd=["Grandfather taught me to blow glass with a straw and a bowl of soapy water.","In winter we pressed the bubbles against the window. Some lasted until breakfast.","The year I turned eight, he put a door in one.","We had to keep the stove lit. The walls were only a breath thick.","A boy tapped on the other side of the ice. I tapped back.","He said their nights grew longer every time we turned down the lamp.","I planted a plum stone beside his house. By supper it was a forest.","Grandfather measured the rings. A minute here cost them a year.","The boy had grown old before I could ask his name.","I begged Grandfather to crack the glass. He asked what they would breathe.","He built a furnace inside the city. They sent back a drawing of the sun.","There was a little empty chair beside it, just my size.","I know where he went now. Someone had to hold the sky up.","I found the straw in his coat. There was still a bubble on the end.","I opened my hand. Inside the bubble, a girl and her grandfather were making a door."];function Hx(){return"<h3>The mirror sea</h3><p>"+Object.values(ce.boroughs||{}).reduce((e,t)=>e+t,0)+" of 45 neighborhoods saved. Rescue one to earn a material. Gold increases towing speed. Blue delays the tide beast after a strike. Each bonus stacks five times. Stay for the rest or return through the atlas. Press R to return to the nearest keeper.</p>"+Hd.map((e,t)=>ce.boroughs?.[t]>=2||ce.prisms?.[t]?"<p>"+e+"</p>":"").join("")}function Wx(){let i=document.createElement("div");i.id="courseList",i.innerHTML="<h3>Town atlas</h3><p>Visit a town to save more families. Follow the story portal to earn a material.</p>",va.forEach(([e,t],n)=>{let s=document.createElement("button");s.innerHTML="<span>"+e+"</span><small>"+Gd[t]+"   "+(ce.boroughs?.[n]||0)+" of 3</small>",s.onclick=()=>{Ye||Zt||(de("#book").hidden=!0,mu(t,n,null))},i.append(s)}),de("#entries").append(i)}function Eu(i,e,t){Gi();let n=ne.children.filter(a=>a.visible&&a!==jt&&!a.isLight);n.forEach(a=>a.visible=!1);let s={fog:ne.fog,up:Re.up.clone(),pos:Re.position.clone(),q:Re.quaternion.clone(),yaw:et,pitch:Ft,h:de("h1").textContent,ch:de("#chapter").textContent,light:Nt.position.clone(),target:Nt.target.position.clone()};et=Ft=0,Re.up.set(0,1,0),ne.fog=t;let r=se();de("h1").textContent=i,de("#chapter").textContent=e,document.body.classList.add("rolling"),de("#rollHUD").hidden=!1,de("#leapGlass").onclick=()=>Zt?.use(),de("#resizeGlass").onclick=()=>Zt?.change(),de("#quitGlass").onclick=()=>Zt?.leave(!1);function o(){document.body.classList.remove("rolling"),de("#rollHUD").hidden=!0,n.forEach(c=>c.visible=!0);let a=new Set([tt,we,Le,Rt,Ge,...Object.values(Dr)]);r.traverse(c=>{c.geometry&&!a.has(c.geometry)&&c.geometry.dispose(),c.material&&!a.has(c.material)&&c.material.dispose(),c.isInstancedMesh&&c.dispose()}),ne.remove(r),ne.fog=s.fog,Re.up.copy(s.up),Re.position.copy(s.pos),Re.quaternion.copy(s.q),Nt.position.copy(s.light),Nt.target.position.copy(s.target),Nt.target.updateMatrixWorld(),et=s.yaw,Ft=s.pitch,de("h1").textContent=s.h,de("#chapter").textContent=s.ch,Zt=null,Bi=[0,0],Object.keys(un).forEach(c=>un[c]=!1)}return{root:r,close:o}}function Au(i,e,t,n,s){Gt(i),on(e);for(let[r,o]of[["#rollStats",""],["#resizeGlass",t],["#leapGlass",n],["#quitGlass",s]]){let a=de(r);a.textContent!==o&&(a.textContent=o)}}function Xx(i,e){let t=e.x-i.x,n=e.z-i.z;return["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(Math.atan2(t,-n)*4/ye)+8)%8]+" "+Math.round(Math.hypot(t,n))+" m"}function mu(i,e,t){let[n,s]=va[e];if(i!==s)throw Error("Town mismatch");let r=[0,1205089,3430013,7351865,2167877][s],o=[0,8184495,13104127,16757596,12227839][s],{root:a,close:c}=Eu(n,Gd[s],new vs([0,11390909,11259117,13665383,5786515][s],.012)),l=Cn(620+e),h=Bn(),u=ae(0,0,7),f=ae();a.add(h);let d=(ce.harbors??={})[e]??={};ce.boroughs??={};let g=null,v=!1,m=1,p=null,y=0,b=!!ce.boroughs[e],x=ce.meridian===4,w=0,S=L=>Jt(5,Object.values(ce.harbors).flatMap(Object.values).filter(X=>X===L).length),E=Ue(a,r,0,-1.29,0,370,1.9,370);E.castShadow=!1;let A=[],M=[],_=[];for(let L=0;L<180;L++){let X=l(Mt),re=60+l(90),ue=re*ie(X),xe=re*U(X),De=6+l(41),me=3+l(10);A.push([ue,De*.34-4,xe,me,De,me,r,0,X]),M.push([ue,De*.83-4,xe,me*.78,De*.26,me*.78,o,0,X])}for(let L=0;L<1100;L++)_.push([l(136)-68,-.29,l(136)-68,.26+l(1.7),.017,.054,L%4?o:16768934]);_e(a,Le,A,!1),_e(a,Rt,M,!1);let T=_e(a,Ge,_,!1,new yt),C=[ae(-25,0,21),ae(25,0,21)],R=16764500,P=8048383;C.forEach((L,X)=>{let re=X?P:R;for(let ue=0;ue<3;ue++)it(a,L.x,.05+ue*.12,L.z,6+ue*.43,re).rotation.x=ye/2;for(let ue of[-1,1])V(a,Le,7162174,L.x+ue*6,2,L.z,.27,5,.27),V(a,we,re,L.x+ue*6,5,L.z,.6,1,.6,!0)});let O=["Pip","Orla","Jun","Ada","Sol","Kit","Bram","Anya","Lu","Mira","Tom","Bea","Finn","Noor","Joe","Maz","Val","Fleur","Ari","Basil","Lin","Ola","Fern","Iris","Jo","Tao","Mel","Ava","Ruth","Elio","Lena","Nik","Suri","Ben","Dil","Wren","Xia","Cal","Etta","Jin","Asha","Sage","Yara","Gus","Oren"].slice(e*3,e*3+3),G=[["Our children need bread. Take the mill to gold.","Blue has the last safe place for my maps.","My family lives on both shores. You decide."],["My brother is frozen in the grain store. The gold furnaces could thaw him.","Keep our winter songs safe in the blue library.","The lake froze over while I was fishing. Is home still there?"],["Gold can turn our last coal into heat for hundreds.","My ledger lists every miner still below. Blue can send help.","We lost the kiln. All I have left is its key."],["The little suns need flour to burn. Gold has enough.","That blue beacon is my mother's handwriting.","We keep finding tiny copies of our own town inside the stars."]],N=Ct(2+D(),L=>{let X=(L%2?1:-1)*(10+Math.floor(L/2)*7),re=6+Math.floor(L/2)*7,ue=se(a,X,0,re),xe=[0,6413777,11262975,16740661,14518783][s];for(let me=0;me<3;me++){let Ae=it(ue,0,.12+me*.11,0,3.9-me,xe);Ae.rotation.x=ye/2}let De=V(ue,s===2?Rt:we,s===2?12577535:xe,0,.18,0,1.8,.46,1.8,s!==2);return{a:ue,core:De,i:L}});function D(){return Math.floor(e/5)}let H=[null,"Currents pull sideways.","Ice carries your momentum.","Avoid the fire vents.","Gravity wells bend your path."][s],Z=Ct(3,L=>{let X=se(a),re=ae(L===0?0:L===1?-23:23,0,L===0?-5:-14-l(15));X.position.copy(re),V(X,Le,7881778,0,-.88,0,6.4,1.56,6.4),V(X,Le,o,0,-.09,0,6.5,.18,6.5);let ue=[],xe=[],De=[];for(let ee=0;ee<8;ee++){let pe=-2.18+ee*.614,Ee=4.6*U(pe),Me=-4.6*ie(pe),rt=1.9+l(4.5);xe.push([Ee,rt/2,Me,1.83,rt,1.76,ee%2?16772563:12028001,0,-pe]),De.push([Ee,rt+.87,Me,1.8,2,1.8,[9645107,1457232,14842931][L],0,pe]);for(let ze=1;ze<rt;ze+=1.34)ue.push([Ee-.91*U(pe),ze,Me+.91*ie(pe),.53,.68,.13,16761945,0,-pe])}an(_e(X,Ge,xe),s===3?"limestone":"plaster",1,2),an(_e(X,Rt,De),"slate",2,1),_e(X,Ge,ue,!1,new yt);let me=[],Ae=[];for(let ee=0;ee<6;ee++){let pe=(ee%2?1:-1)*(1.7+l(1.6)),Ee=2+l(1.5);Ae.push([pe,.72,Ee,.13,1.5,.13,6766897]),me.push([pe,1.8,Ee,.76,i===2?2.1:1.08,.76,[0,3315301,15335423,5781576,10574268][i]])}_e(X,Le,Ae),_e(X,i===1?we:Rt,me);let Ie=Bn(!0);X.add(Ie),Ie.position.set(0,0,2),Ie.rotation.y=ye;let nt=Dn(X,0,3.7,2,R),z=se(X,0,6.1,-2);V(X,Le,7881778,0,3,-2.2,.28,6,.28);for(let ee=0;ee<4;ee++){let pe=se(z);pe.rotation.z=ee*ye/2,Ue(pe,16771258,.22,1.43,0,.58,2.64,.11)}let I=d[L]!==void 0;return I&&X.position.copy(C[d[L]]).add(ae((L-1)*14,0,17)),{node:X,npc:Ie,lamp:nt,origin:re,blade:z,i:L,safe:I,talked:!1}}),J=Ue(a,R,0,0,0,.14,.14,1,!0),q=x?se(a):null,j=0;if(q){let L=new Ln(1.25,.69,.59,10);an(V(q,L,2704720,0,.02,0,.56,1,1.22),"wood"),V(q,Le,16763259,0,.29,0,.68,.12,1.51,!0),V(q,Le,8277813,0,1.57,0,.072,2.47,.072);let X=new cn;X.setAttribute("position",new Bt([.01,2.7,0,.01,.63,0,1.39,.63,.36,-.04,2.34,0,-1.02,.62,.25,-.04,.62,0],3)),V(q,X,new yt({color:16772012,side:xn})),V(q,we,8781311,0,2.77,0,.17,.17,.17,!0),Es(q,1.86,-.24,.044,10021119)}let le=se(a);V(le,we,2630459,0,.6,0,1.8,1.5,4);for(let L of[-1,1])V(le,we,16734266,L*.88,1,-2.89,.22,.17,.19,!0),V(le,we,3879767,L*2,.5,.3,2.1,.24,1);V(le,Rt,3285313,0,2,.3,.7,2,.9);let W=it(le,0,.16,0,4.5,16736835);W.rotation.x=ye/2;let K=Ct(11,()=>V(a,tt,R,0,.3,0,.14,.18,.42,!0));function Y(){g&&(g=null,Je("Tow released.")),v=!v,He(v?8:28)}function Q(){if(g){g=null;return}if(!p||p.node.position.distanceTo(u)>9)return Je("Go closer to the waving keeper.");v?p.talked?(g=p,He(11)):Je("Shrink and speak to the keeper first."):(p.talked=!0,He(26),Je(O[p.i]+"   "+G[i-1][p.i]))}function ge(L,X){c(),b&&!X&&t&&t()}function Se(){p&&u.copy(p.node.position).add(ae(0,0,5)),f.set(0,0,0),g=null,v=!1}function Te(L){y+=L,w=lt(0,w-L);let X=y,re=Vi().applyAxisAngle(ae(0,1,0),-et);m=Vt(m,v?3.6:1,1-Wt(-6*L)),h.scale.setScalar(m),f.lerp(re.multiplyScalar(g?7+S(0):v?17:10),1-Wt(-L*(s===2?2.4:10)));let ue="";for(let{a:Ie,core:nt,i:z}of N){let I=.5+.5*U(2.36*X+z);Ie.rotation.y=X,nt.scale.y=s===3?.15+3*I:s===2?1.5:.5+.33*I;let ee=u.clone().sub(Ie.position);ee.length()>4.2||(ue=H,s===1&&(f.x+=L*(z%2?-1:1)*32),s===2&&f.addScaledVector(ee.normalize(),L*6),s===3&&I>.65&&f.addScaledVector(ee.normalize(),L*67),s===4&&f.addScaledVector(ee.normalize(),-L*46))}g&&s===4&&(f.x+=L*22*U(X)),u.addScaledVector(f,L),u.x=ht(u.x,-48,48),u.z=ht(u.z,-48,48),h.position.copy(u),h.tick(X,f.length()>1),f.length()>1&&(h.rotation.y=Math.atan2(-f.x,-f.z)),T.position.x=U(X*.72),q&&(j=lt(0,j-L),q.visible=x||j>0,x?(q.position.set(u.x+3.55*ie(.65*X),.02+.11*U(X*2.2),u.z+3.55*U(.65*X)),q.rotation.y=ye-.65*X,q.rotation.z=.09*U(2.15*X)):j>0&&(q.position.y+=L*5,q.scale.setScalar(j))),le.position.set(35*U(X*.52+e),.23*U(X*3),8+6*ie(X*.79)),le.rotation.y=Math.atan2(-17*ie(X*.52+e),4.74*U(X*.79)),le.visible=!w,p=null;for(let Ie of Z)Ie.blade.rotation.z+=L*(Ie.safe?2:.55),Ie.npc.tick(X,!1),Ie.npc.wave(X,!Ie.safe),Ie.lamp.visible=!Ie.safe&&!Ie.talked,Ie.node.position.y=.09*U(X*2+Ie.i),!Ie.safe&&((!p||u.distanceTo(Ie.node.position)<u.distanceTo(p.node.position))&&(p=Ie),!Ie.talked&&Ie.i!==0&&(Ie.node.position.x=Ie.origin.x+U(X*.47+Ie.i)*4));if(g){let Ie=g.node.position,nt=u.clone().sub(Ie).setY(0);if(nt.length()>7&&Ie.addScaledVector(nt.normalize(),(Ie.distanceTo(u)-7)*(1-Wt(-L*5))),!w&&Ie.distanceTo(le.position)<4.5)w=4+S(1),x?(x=!1,j=1,He(31),Je("The little boat turned the beast aside. The line holds.")):(g=null,f.multiplyScalar(-.6),Je("The tide beast cut the line. Press Space to retie it."));else{let z=C.findIndex(I=>I.distanceTo(Ie)<6.5);if(z>=0){let I=g;I.safe=!0,g=null,d[I.i]=z,ce.boroughs[e]=Object.keys(d).length,b=!0,vt(),He(28),Ie.copy(C[z]).add(ae((I.i-1)*14,0,17)),kt(O[I.i],ce.boroughs[e]===2?Hd[e]:z?"The library opens. Our maps still show the path to your grandfather.":"The mill turns. Tonight every family gets a warm loaf.",Ie.clone().add(ae(0,3,0)),4,14)}}}if(J.visible=!!g,g){let Ie=g.node.position.clone().add(ae(0,2,0));J.position.copy(u).setY(4).lerp(Ie,.5),J.lookAt(Ie),J.scale.z=2*J.position.distanceTo(Ie)}p=g||Z.filter(Ie=>!Ie.safe).sort((Ie,nt)=>u.distanceTo(Ie.node.position)-u.distanceTo(nt.node.position))[0];let xe=g?C[u.x>0?1:0]:p?.node.position;K.forEach((Ie,nt)=>{Ie.visible=!!xe,xe&&(Ie.position.lerpVectors(u,xe,(nt+1)/12),Ie.position.y=.38+.14*U(X*5-nt),Ie.lookAt(xe))});let De=xe&&xe.distanceTo(u)<9,me=g?ue||"Tow past gold for food or blue for books. Avoid the red wake.":p?p.talked?v?"Press Space near the island to tow it.":"Grow into a giant with Q.":v?"Shrink to speak with "+O[p.i]+".":De?"Press Space to talk to "+O[p.i]+".":"Walk with WASD toward "+O[p.i]+".":"The town is safe. Return to the observatory.";Au(me,(xe?Xx(u,xe)+"     ":"")+(ce.boroughs[e]||0)+" of 3 safe",v?"Shrink":"Grow",g?"Release":v?"Tow":"Talk",b&&t?"Take material":"Return");let Ae=13+m*4.2;Re.position.set(u.x,Ae*.86,u.z+Ae*.77),Re.lookAt(u.x,m,u.z-2),Nt.target.position.copy(u),Nt.target.updateMatrixWorld(),Nt.position.copy(u).add(ae(25,40,16))}Zt={use:Q,change:Y,retry:Se,update:Te,leave:ge,pos:u,islands:Z,docks:C,get active(){return g},get nearest(){return p},get earned(){return b},get giant(){return v}},Te(0)}function qx(i){let e=i[0],t=se(e),n=Cn(21731),s=[],r=[],o=[],a=[],c=[],l=[],h=6895400,u=1714486,f=12748101,d=2384487,g=(Y,Q,ge=1,Se=1)=>an(Y,Q,ge,Se),v=()=>new gn({metalness:.43,roughness:.33}),m=()=>new yt,p=[7356475,4019296,9982263,5723968,2122855,6108486,9989968],y=gt;for(let Y=0;Y<24;Y++){let Q=(Y+.5)*Mt/24,ge=U(Q),Se=ie(Q),Te=(X,re,ue,xe,De,me,Ae,Ie,nt=0)=>X.push([xe*ge+re*Se,ue,xe*Se-re*ge,De,me,Ae,Ie,0,Q,nt]),L=Y%4<2||Se<-.89;Te(s,0,.61,15.7,4.22,1.29,.74,h);for(let X of[.15,1.24,5.31,9.31,12.83])Te(s,0,X,15.77,4.26,.29,.88,5254439),Te(r,0,X+.12,15.31,4.08,.05,.1,f);if(L){Te(s,0,5.06,16.04,4,7.71,.26,2299685);for(let X=0;X<10;X++){let re=1.39+X*.77;if(Te(s,0,re,15.75,3.87,.088,.68,h),!(y&&X%3))for(let ue=-1.77;ue<1.63;){let xe=.1+n(.17),De=.35+n(.34);if(n()<.14){ue+=.2;continue}let me=15.49+n(.14);Te(a,ue+xe*.5,re+.05+De*.5,me,xe-.012,De,.36,p[Math.floor(n(p.length))]),!y&&n()<.64&&Te(r,ue+xe*.5,re+.09+De*.64,me-.182,xe*.83,.035,.011,f),ue+=xe}}}else{for(let X=-2;X<=2;X++)Te(r,X*.64,5.36,15.99,.053,8,.053,d);for(let X=2.2;X<=8.4;X+=1.04)Te(r,0,X,15.96,4.07,.042,.057,d);for(let X of[-1,1])Te(c,X*1.62,5.26,16.04,.6,7.8,.03,5730962)}for(let X of[-1,1]){Te(s,X*1.96,6.4,15.16,.23,12.8,.27,3548459);for(let re of[.29,3.9,8,12.41])Te(r,X*1.96,re,15.16,.33,.34,.39,f),Te(o,X*1.96,re,14.94,.08,.08,.08,16768655);Te(r,X*1.26,11.21,15.39,.09,3.21,.084,f,-X*.45),Te(c,X*1.7,11,15.55,.37,3.13,.05,X>0?14391122:3634820)}if(!y){for(let X=0;X<11;X++){let re=(X-5)*.356;Te(r,re,12.39-.4*re*re,15.05,.39,.083,.15,f,Math.atan(-.8*re))}for(let X=0;X<9;X++){let re=nt=>ae(15.21*ge*ie(nt),12.79+10*U(nt),15.21*Se*ie(nt)),ue=re(X*ye/21),xe=re((X+1)*ye/21),De=ue.clone().lerp(xe,.5),me=xe.clone().sub(ue),Ae=new Kn().setFromUnitVectors(ae(0,1,0),me.clone().normalize()),Ie=new An().setFromQuaternion(Ae);r.push([De.x,De.y,De.z,.14,me.length()+.025,.18,9986366,Ie.x,Ie.y,Ie.z])}}}if(g(_e(t,Ge,s,!0),"wood",3,1),g(_e(t,Ge,r,!1,v()),"bronze"),y||_e(t,tt,o,!1,m()),_e(t,Ge,a,!1),_e(t,Ge,c,!1,new yt({transparent:!0,opacity:.48,depthWrite:!1})),!y)for(let Y of[.25,.72,1.345])Es(t,15.21*ie(Y),12.79+10*U(Y),.085,f);for(let Y=0;Y<120;Y+=y?5:1){let Q=Y*Mt/120,ge=Y%15===0?2.24:Y%5===0?.67:.24,Se=4.99-ge*.5;l.push([Se*U(Q),.045,Se*ie(Q),Y%15===0?.1:.029,.021,ge,12555091,0,Q])}_e(t,Ge,l,!1,m());let b=V(t,new Ln(5.23,5.23,.06,72),new gn({color:2639189,roughness:.32}),0,-.019,0);g(b,"slate",5,5);let x=[],w=[],S=[],E=[];for(let Y of[-1,1]){let Q=Y*3;for(let[X,re,ue,xe]of[[.1,1.66,.19,u],[.22,1.59,.09,f],[.32,1.49,.14,h],[.87,1.42,.1,f],[1,1.6,.14,h],[1.09,1.62,.044,f]])w.push([Q,X,-4,re,ue,re,xe]);for(let X=0;X<36;X++){let re=X*Mt/36;x.push([Q+1.35*U(re),.63,-4+1.35*ie(re),.094,.52,.11,f,0,re])}let ge=se(t,Q,3,-4);ge.rotation.set(0,.43*Y,-.39*Y);for(let X of[2.32,2.45])V(ge,new Ji(X,.047,y?3:6,y?32:72),f);let Se=[];for(let X=0;X<120;X+=y?5:1){let re=X*Mt/120;Se.push([2.385*U(re),2.385*ie(re),0,.027,X%5?.13:.24,.06,X%5?f:16768918,0,0,-re])}_e(ge,Ge,Se,!1,v());for(let X of[-1,1])V(ge,Le,u,0,X*2.42,0,.124,.41,.124),V(ge,we,f,0,X*2.66,0,.16);let Te=Y*6.4,L=-2.62;E.push([Te,1.19,L,2.28,.19,1.38,h],[Te,.62,L,2.12,1.07,1.21,4203818]);for(let X=0;X<3;X++)for(let re of[-1,1])E.push([Te+re*.51,.27+X*.32,L+.621,.96,.29,.062,9655349]),x.push([Te+re*.51,.27+X*.32,L+.69,.21,.065,.09,f]);for(let X=0;X<5;X++){let re=Te+.52*Y,ue=1.34+.129*X,xe=n(.28);S.push([re,ue,L,.65,.102,.8,15320966,0,xe]),E.push([re,ue+.058,L,.71,.024,.84,p[X],0,xe])}for(let X=0;X<4;X++)S.push([Te-.43*Y+n(.16),1.3+.009*X,L+n(.21),.78,.007,.87,15782293,0,n(.56)-.3])}g(_e(t,Ge,E),"wood",2,1),g(_e(t,Le,w,!1,v()),"bronze"),_e(t,Ge,S,!1),_e(t,Ge,x,!1,v());let A=se(t,0,7.3,-12.6);V(A,new Ln(3.81,3.81,.16,72),860992,0,0,-.22).rotation.x=ye/2;let M=[];for(let Y=0;Y<(y?100:380);Y++){let Q=Uc(n())*3.58,ge=n(Mt),Se=.008+n(.024);M.push([Q*U(ge),Q*ie(ge),-.1,Se,Se,Se,n()<.7?8635894:16767878])}_e(A,tt,M,!1,m());for(let Y of[1.17,2.05,2.84,3.08])V(A,new Ji(Y,.013,y?3:4,y?32:72),11894095,0,0,-.064);let _=se(A,0,0,.27),T=[];for(let Y=0;Y<36;Y++){let Q=Y*Mt/36;T.push([.68*U(Q),.68*ie(Q),0,.053,Y%2?.3:.76,.088,16761436,0,0,-Q])}_e(_,Ge,T,!1,m()),V(_,we,16768130,0,0,0,.58,.58,.25,!0);let C=se(t,4.48,0,.12),R=[],P=[];for(let Y=0;Y<3;Y++){let Q=Y*Mt/3,ge=ae(.96*U(Q),0,.96*ie(Q));V(C,Le,h,ge.x*.5,1.04,ge.z*.5,.072,2.27,.072).quaternion.setFromUnitVectors(ae(0,1,0),ae(-ge.x,2.08,-ge.z).normalize()),R.push([ge.x,.1,ge.z,.112,.19,.112,f])}R.push([0,2,0,.27,.26,.27,f],[0,2.17,0,.14,.24,.14,u]),_e(C,Le,R,!1,v());let k=se(C,0,2.33,0),O=se(k);O.rotation.x=ye/2+.36;for(let[Y,Q,ge,Se]of[[-.5,.16,.96,u],[.47,.21,1.34,d],[1.23,.27,.47,u],[-1.19,.085,.54,f],[-1.47,.12,.08,u]])P.push([0,Y,0,Q,ge,Q,Se]);for(let[Y,Q]of[[-1.01,.18],[-.78,.18],[-.1,.23],[.27,.23],[.9,.23],[1.02,.28],[1.45,.3]])P.push([0,Y,0,Q,.086,Q,f]);_e(O,Le,P,!0,v()),V(O,Le,12185599,0,1.49,0,.24,.025,.24,!0);let G=se(A,0,0,.63),N=[],D=[],H=[[-2,.08],[-1.27,-.99],[1.24,-.99],[2,.08],[-2,.08],[0,.08],[0,2.09],[1.56,.47],[0,.47]];for(let Y=1;Y<H.length;Y++){let[Q,ge]=H[Y-1],[Se,Te]=H[Y];N.push([(Q+Se)*.5,(ge+Te)*.5,0,Math.hypot(Se-Q,Te-ge),.047,.021,8251391,0,0,Math.atan2(Te-ge,Se-Q)]),D.push([Se,Te,0,.09,.09,.09,16774593])}_e(G,Ge,N,!1,m()),_e(G,tt,D,!1,m());let Z=[[7.3,-6.1,"by the eastern shelves"],[-7.6,-6.35,"behind the garden globe"],[-1.15,8.43,"behind the entrance"]],J=_e(t,tt,Ct(16,()=>[0,0,0,.045,.045,.045,16767605]),!1,m());J.frustumCulled=!1;let q=new In,j=se(t),le=[];for(let Y=0;Y<8;Y++){let Q=Y*ye/4;le.push([0,0,0,.065,Y%2?.68:1.23,.065,Y%2?16768388:16772542,0,0,Q])}_e(j,Ge,le,!1,m()),V(j,we,13237247,0,0,0,.22,.22,.22,!0);let W=ce.meridian||0,K=pn(C,"Look through the telescope",()=>{W||Ye||Zt||(ce.meridian=W=1,vt(),kt("The lost boat","Grandfather drew a boat between the stars. Three have fallen onto the floor. Follow the sparks and walk through each one.",ae(0,7.3,-12.6),5.8,1.4))},1.36,10);return bi("The lost boat",()=>W===4?"The boat sails again. Its light protects your towline from the first tide beast strike on each visit.":W?"Walk through the star "+Z[W-1][2]+". Follow the gold sparks across the observatory floor.":"Look through the brass telescope to the right of the globes."),(Y,Q,ge)=>{if(K.enabled=Q===0&&!ge&&!W,Q!==0)return;_.rotation.z=st*.11,G.visible=W===4;let Se=Z[W-1];if(j.visible=J.visible=!!Se,!Se){k.rotation.y=.95+.24*U(.14*st);return}let[Te,L]=Se,X=Math.hypot(Te-F.x,L-F.z);k.rotation.y=Math.atan2(C.position.x-Te,C.position.z-L),j.position.set(Te,1.72+.19*U(st*2),L),j.rotation.y=st;for(let re=0;re<J.count;re++){let ue=(re+st*3)%J.count/J.count;q.position.set(Vt(F.x,Te,ue),.24+ue*ue+.105*U(re+st*3),Vt(F.z,L,ue)),q.scale.setScalar(.035+ue*.046),q.updateMatrix(),J.setMatrixAt(re,q.matrix)}J.instanceMatrix.needsUpdate=!0,!(ge||Ye||X>1.24)&&(ce.meridian=++W,vt(),He(17+W*3),W===4?(G.visible=!0,J.visible=j.visible=!1,kt("Safe passage","The clock shows his little boat. Once on every voyage, it will turn the tide beast away from your rope.",ae(0,7.3,-12.6),5.9,1.6)):Je("The next star is "+Z[W-1][2]+"."))}}function Yx(i,e,t){let n=ce.plots??=[],s=1,r=!1,o=null,a=[];function c(m){let p=Cn(m.seed),y=se(ne,m.x,i(m.x,m.z),m.z),b=se(y),x=se(y),w=[],S=[];for(let _=0;_<18;_++){let T=_*2.4,C=1+p(4.3),R=C*ie(T),P=C*U(T),k=i(m.x+R,m.z+P)-y.position.y,O=1.7+p(3.1);w.push([R,k+O*.45,P,.14,O,.14,6435875]),S.push([R,k+O,P,1.1,1.6,1.1,m.type===1?_%2?16757881:13324619:_%2?2848331:8626993])}_e(b,Le,w),_e(b,tt,S);for(let _ of[-1,1])Ue(x,14861719,_*2,1,0,2.1,2,2.2),V(x,Rt,8860971,_*2,2.65,0,2,1.8,2),Ue(x,16768115,_*2,1,1.12,.51,.6,.1,!0);let E=Bn(!0);x.add(E);let A=V(y,Le,16768404,0,.7,0,.12,1.4,.12),M=V(y,we,m.type?16749667:7798714,0,1.53,0,.23,.23,.23,!0);a.push({a:m,root:y,live:b,camp:x,walker:E,stake:A,lamp:M})}n.forEach(c);function l(){for(let p of n)p.link=n.some(y=>p!==y&&!y.type&&Math.hypot(p.x-y.x,p.z-y.z)<=15);let m=n.filter(p=>!p.type&&p.link).length;ce.basin={groves:m,villages:n.filter(p=>p.type&&p.link).length,drop:Jt(5,m*1.22)}}l();let h=pt("Shape history",()=>{r=!r});function u(m){if(!r||s>1)return;if(o)return Je("Move at least six meters from the last plot.");if(n.length>=16)return Je("Clear a plot first.");let p={x:F.x,z:F.z,type:m,era:s,seed:Math.floor((F.x+76)*833+(F.z+72)*101)};n.push(p),c(p),l(),vt(),He(20),Je(m?"An orchard will feed a village near a forest.":"Plant another grove within 15 m to hold the river.")}let f=pt("Plant forest",()=>u(0)),d=pt("Plant orchard",()=>u(1)),g=pt("Clear plot",()=>{if(!o||s>o.a.era)return;let m=a.indexOf(o);ne.remove(o.root),a.splice(m,1),n.splice(m,1),o=null,l(),vt()}),v=pt("See flood",()=>Wn.value=s===3?0:1e3);return bi("Roots and roofs",()=>"<p>Choose Shape history. In the first two ages, plant forests 6 to 15 m apart. Each connected forest lowers the final flood by 1.22 m, up to 5 m. Orchards within 15 m of a forest support villages. Return to the planting era to clear land. Four linked forests and two villages unlock a new ending.</p>"),{before(m){s=Math.round(m);let p=$e(2.04,3,m);e.position.y-=ce.basin.drop*p,t.scale.y+=p*.13*ce.basin.drop;for(let{a:y,live:b,camp:x,walker:w,root:S,stake:E,lamp:A}of a){let M=$e(y.era,y.era+1.4,m);S.visible=m>=y.era-.03,b.visible=M>.01,b.scale.setScalar(.05+M),x.visible=!!(y.type&&y.link&&M>.65),x.position.y=lt(0,e.position.y-S.position.y+.18),E.visible=A.visible=M<.3,x.visible&&(w.position.set(3*U(xt),0,2.6),w.rotation.y=ie(xt)>0?-ye/2:ye/2,w.tick(xt,!0))}},after(){o=a.find(({a:m})=>Math.hypot(m.x-F.x,m.z-F.z)<6),h.textContent=r?"Story trail":"Shape history",f.hidden=d.hidden=!r||s>1,g.hidden=!r||!o||s>o.a.era,v.hidden=!r,v.textContent=s===3?"First age":"See flood",r&&(Gt(s>1?"Inspect the new shoreline. Rewind to change it.":o?"Walk 6 to 15 m to link another plot.":"Plant two neighboring forests. Add an orchard nearby."),on(ce.basin.groves+" linked forests    "+ce.basin.villages+" villages    Flood reduced "+ce.basin.drop.toFixed(1)+" m"))}}}function Zx(i,e){let{root:t,close:n}=Eu("Lifeboat",e[i][5]+" orbit",new vs(2234691,.004)),s=ce.fleet??={jobs:[],cells:0,engine:0},r=ae(0,0,15),o=ae(),a=se(t);V(a,Rt,16774085,0,0,0,.78,3,.8).rotation.x=-ye/2,V(a,we,2504024,0,.35,-.42,.39,.44,.55);for(let R of[-1,1])Ue(a,15172430,.66*R,0,.42,.96,.23,1.3).rotation.y=R*.48;let c=V(a,Rt,10091519,0,0,1.8,.36,2,.3,!0);c.rotation.x=ye/2;let l=ae(0,0,15),h=it(t,0,0,15,3,7864266);h.rotation.x=ye/2;for(let R=0;R<8;R++)Ue(t,9296854,3*ie(R*ye/4),0,15+3*U(R*ye/4),.38,.48,.63);let u=V(t,we,e[i][4],0,-2,0,5.4),f=it(t,0,-.3,0,6,16756089);f.rotation.x=ye/2;for(let R=0;R<26;R++){let P=R*2.399,k=1-R/13,O=Math.sqrt(1-k*k),G=se(u,5.12*O*ie(P),5.12*k,5.12*O*U(P));G.quaternion.setFromUnitVectors(ae(0,1,0),G.position.clone().normalize()),V(G,Le,3621471,0,.18,0,.24,.62+R%4*.18,.24),V(G,we,16764544,0,.69+R%4*.09,0,.14,.12,.14,!0)}let d=[],g=Cn(i+2026);for(let R=0;R<460;R++){let P=g(Mt),k=23+g(11),O=g(.63);d.push([k*ie(P),-6+g(2),k*U(P),O,O,O,R%2?5852528:14001556])}_e(t,tt,d,!1);let v=[];for(let R=0;R<1e3;R++)v.push([g(125)-62,-8-g(9),g(125)-62,.055,.055,.055,15334399]);_e(t,tt,v,!1,new yt);let m=Ct(3,R=>{let P=se(t);return V(P,Le,14731181,0,0,0,.65,1.3,.65),it(P,0,.3,0,1.5,16767570).rotation.x=ye/2,P}),p=Ct(9,()=>V(t,tt,16768884,0,0,0,.12,.11,.26,!0)),y=-1,b=0,x=100,w=0,S=0,E;function A(){r.copy(l),o.set(0,0,0),x=100,y=-1,S=w=0}function M(){_()||!S&&x>=9&&(x-=9,S=.55,He(18))}function _(){return r.distanceTo(l)>3||s.cells<2||s.engine>=4?!1:(s.cells-=2,s.engine++,vt(),He(29),Je("Thrusters improved."),!0)}function T(){w=.72}function C(R){b+=R;let P=Vi().applyAxisAngle(ae(0,1,0),-et);w=lt(0,w-R),S=lt(0,S-R);let k=Math.ceil(R*90);for(let H=0;H<k;H++){let Z=R/k;if(r.distanceTo(l)<2.95&&P.length()<.01&&o.length()<.55){o.set(0,0,0);continue}if(o.addScaledVector(r,-Z*(170+i*35)/Math.pow(lt(5,r.length()),3)),x>0&&(o.addScaledVector(P,(8+s.engine*2)*(S?3:1)*Z),x=lt(0,x-Z*(["sky","duet"].includes(ce.deep?.fate)?.6:1)*(P.length()*2+(w?1:0))),w&&o.multiplyScalar(Wt(-5*Z))),o.clampLength(0,21),r.addScaledVector(o,Z),r.length()<5.7||r.length()>41||x===0){A(),Je("Lifeboat recovered. Try a wider orbit.");break}}let O=l,G=1/0;m.forEach((H,Z)=>{let J=Z*Mt/3+1.02+i*.33+(Z===1?-1:1)*b*(.09+i*.012),q=11+Z*3;H.position.set(q*ie(J),0,q*U(J)),H.visible=!s.jobs.includes(i*3+Z)&&y!==Z,H.rotation.y=b;let j=H.position.distanceTo(r);H.visible&&y<0&&j<G&&(O=H.position,G=j,E=Z)}),y<0&&G<2.4&&o.length()<5&&(y=E,He(23),O=l),r.distanceTo(l)<3&&o.length()<4&&(x=100,y!==-1&&(s.jobs.push(i*3+y),s.cells++,y=-1,vt(),He(32),Je("Crew home. Two cells upgrade the engine at the dock."))),a.position.copy(r),o.length()>.3&&(a.rotation.y=Math.atan2(-o.x,-o.z)),c.visible=P.length()>.1,c.scale.y=S?4:1.5+.21*U(48*b),u.rotation.y=b*.2,p.forEach((H,Z)=>{H.position.lerpVectors(r,O,(Z+1)/10),H.lookAt(O)});let D=y!==-1?"Return to the green dock below 4 m per second.":G===1/0&&y===-1?"All three crews are safe. Visit another planet.":G<5?"Brake below 5 m per second to catch the pod.":"Thrust with WASD. Brake near a gold pod. Avoid the planet.";Au(D,Math.round(o.length())+" m per second    Fuel "+Math.ceil(x)+"    "+s.jobs.length+" of 15 crews",r.distanceTo(l)<=3&&s.cells>=2&&s.engine<4?"Upgrade":"Boost","Brake","Land"),Re.position.set(r.x*.72,39,r.z*.72+9),Re.lookAt(r.x*.72,0,r.z*.72)}Zt={pos:r,vel:o,pods:m,base:l,get cargo(){return y},change:M,use:T,update:C,retry:A,leave:n},C(0)}function Jx(i){let e=[["Ada",1,3,"When my wife died I planted lavender on her grave. I thought she might follow the smell back.","We planted the cuttings together. She knew me by the dirt under my nails.","I left a sprig on the ferry seat. The woman beside me reached for my hand."],["Sol",7,2,"I promised my father I would finish his kiln. I was twelve. I never even liked clay.","Father handed me his apron. I hung it on the wall. Today we made bread instead.","He waved from the chimney. For once he let me choose where to go."],["Kit",6,4,"I watched that roof every night. My mother kept the telescope pointed at our window.","The telescope was still warm. She taught me the names of my own stars.","I took the lens with me. Now every ship has a way to find north."]],t=ce.passages??=[],n=!1,s=!1,r=100,o=0,a=0,c=Bn(!0),l=V(c,Rt,6881270,0,.93,.12,.53,1.4,.53,!0),h=[16760663,9564671,15964368],u=new Ui(16766070,0,12);ne.add(u);let f=Er.map((b,x)=>{let w=i(x),S=se(ne,w.x,w.y,w.z);V(S,Le,4862267,0,3,0,.24,6,.24);let E=V(S,we,16768100,0,6.2,0,.74,1.42,.74,!0),A=it(S,0,1,0,10,16761686);return A.rotation.x=ye/2,{v:w,a:S,flame:E}}),d=Ct(4,b=>{let x=se(),w=Cn(b+34),S=[],E=[];for(let _=0;_<40;_++)S.push([w(27)-13,35+w(6),w(27)-13,6,4,7,3748437]);for(let _=0;_<140;_++)E.push([w(28)-14,w(34),w(28)-14,.049,1+w(3),.049,12430586,0,0,.14]);_e(x,tt,S,!1);let A=_e(x,Ge,E,!1,new yt),M=it(x,0,.7,0,19,13082879);return M.rotation.x=ye/2,{a:x,streak:A}}),g=pt("Night watch",()=>{n=!n,s=!1,r=100,o=t.length,a=0}),v=pt("Change shore",()=>{a=1-a,He(20)}),m,p=pt("Face lantern",()=>{m&&(et=Math.atan2(F.x-m.x,F.z-m.z),Ft=-.06)});bi("Night watch",()=>"Meet a traveler at the lantern. Take them home to make future crossings brighter or guide them to the gate to quiet a storm. Fly clear of violet rain. Rest near an island to refill the light. "+t.map((b,x)=>e[x][4+b]).join(" "));let y=(b,x)=>{let w=x||t.length===3;g.hidden=w,g.textContent=n?"End watch":"Night watch";let S=n&&!w;v.hidden=!S||!s,p.hidden=!S;let E=!1,A=!1;if(f.forEach(({v:O,a:G,flame:N},D)=>{let H=t.some((Z,J)=>!Z&&e[J][2]===D);G.visible=S||H,N.scale.y=1.5+.4*U(st*4+D),Math.hypot(O.x-F.x,O.z-F.z)<18&&(A=!0)}),d.forEach(({a:O,streak:G},N)=>{O.visible=S&&N>=t.filter(Boolean).length,O.position.set(136*U(st*.23+N*1.73),0,-170+87*N+24*ie(st*.28+N)),G.position.y=-(st*18)%4,O.visible&&Math.hypot(O.position.x-F.x,O.position.z-F.z)<19&&(E=!0)}),c.visible=S,u.intensity=S?r*.54:0,!S)return;let[M,_,T,C,R,P]=e[o];l.material=Iu(h[o]),m=f[s?a?5:T:_].v;let k=Math.hypot(F.x-m.x,F.z-m.z);if(s){if(c.wave(st,!1),c.tick(st,!0),c.position.lerp(F.clone().add(ae(1.8*ie(et),1.8,-1.8*U(et))),1-Wt(-b*4)),c.rotation.y=et,r=ht(r+b*(A?28:E?-26:-4+t.filter(O=>!O).length),0,100),!r){s=!1,a=0,r=100,Je(M+" returned to the first lantern. Take shelter between flights.");return}if(k<12&&Ne(F.y-m.y)<18){t.push(a),vt(),n=!1,s=!1,kt(M,a?P:R,m.clone().add(ae(0,3,0)),6,8);return}}else if(c.position.copy(m).add(ae(2,0,0)),c.tick(st,!1),c.wave(st,!0),k<12&&Ne(F.y-m.y)<18){s=!0,r=100,kt(M,C,m.clone().add(ae(0,2,0)),5,6);return}u.position.copy(c.position).add(ae(0,2,0)),v.textContent=a?"Take home":"Take to gate",Gt((E&&!A?"Leave the rain! ":"")+(s?"Guide "+M+" to ":"Meet "+M+" at ")+Er[s?a?5:T:_][4]+"."),on(pi(m)+"    Lantern "+Math.round(r)+"    "+t.length+" of 3")};return Object.defineProperty(y,"active",{get:()=>n}),y}function Rc(i,e){let t=se(i),n=new Un(3.6,6.4,10,32).rotateX(-ye/2);t.scale.setScalar(e);let s=n.attributes.position,r=s.array.slice(),o=new gn({color:2000284,emissive:343634,side:xn,roughness:.46}),a=V(t,n,o);a.frustumCulled=!1,V(t,we,1193041,0,0,0,2.05,.53,.95),V(t,we,10090971,.26,-.19,0,1.79,.4,.85);for(let h of[-1,1])V(t,we,595243,1.32,.13,h*.58,.31,.24,.21),V(t,we,16772508,1.43,.16,h*.74,.121,.123,.09,!0),V(t,we,5366739,1.66,-.12,h*.51,.7,.13,.17).rotation.z=-.18;let c=Ct(9,h=>V(t,we,5636077,1.35-h*.34,.52-.014*(h-4)**2,0,.12,.06,.1,!0)),l=Ct(13,h=>V(t,we,5362893,0,0,0,.3,.17-h*.011,.17-h*.011));return t.swim=(h,u=0)=>{for(let f=0;f<s.count;f++){let d=r[3*f+2],g=Ne(d)/3.2,v=r[f*3];s.setXYZ(f,v*(1-.96*g**1.6)-.75*g,.18+g**1.6*(1.26*U(2.6*h-g*1.8+v*.22)-.33),d)}s.needsUpdate=!0,n.computeVertexNormals(),c.forEach((f,d)=>f.scale.y=.065+.11*u+.03*U(h*4-d)),l.forEach((f,d)=>f.position.set(-1.48-d*.29,(d+1)*.044*U(2.6*h-.33*d),.041*d*ie(2*h-.25*d)))},t}var ya=[["The dry dock","A tapping comes through the soles of your boots. The miners left this shaft forty years ago."],["Sunken garden","Something brushes your helmet. A young bell ray is copying the rhythm of your steps."],["Glass lung","The colony is using her mother's song to keep the air pumps turning. The little one knows the tune."],["The foundry","A mechanic scratched a message into the lift. We tried to move the mother. She kept coming back for her calf."],["Two heartbeats","The last lift has room for the calf. You can lead her into orbit or release her here with her mother."]];function jx(i){let e=ce.deep??={stage:0,notes:[]},t=pt("Follow the song",()=>{!Zt&&!Ye&&!t.hidden&&$x(e)}),n=Rc(ne,1.08),s=Rc(ne,1.9);return bi("The bell below",()=>"Follow the song to enter the old mine. Move with A and D. Space reverses gravity. Q calls to the calf. R resets the current chamber. "+e.notes.length+" of 4 songs heard. "+ya.slice(0,e.stage+1).map(r=>r[1]).join(" ")+(e.fate?e.fate==="duet"?" The four notes let the family migrate together. Both the skiff and the receivers benefit.":e.fate==="sky"?" The calf circles Home. Your skiff uses less fuel.":" The family sings below the pumps. Radio tuning is more forgiving.":"")),(r,o)=>{if(t.hidden=!!o,t.textContent=e.fate?"Visit the rays":e.stage?"Return below":"Follow the song",n.visible=e.fate==="sky"||e.fate==="duet",s.visible=e.fate==="duet",n.visible){let a=st*.18;n.position.copy(i[0].position).add(ae(20*U(a),14+2*ie(2*a),20*ie(a))),n.rotation.y=a,n.swim(st),s.visible&&(s.position.copy(n.position).add(ae(0,6,0)),s.rotation.y=a,s.swim(st*.68))}}}var Kx=[[[12,"floor",2.3],[27,"roof",3],[43,"floor",3.5]],[[10,"roof",2],[20,"floor",2],[32,"door",1],[45,"roof",3]],[[11,"floor",2],[26,"tide",2],[40,"floor",2],[50,"latch",1]],[[10,"tide",1.6],[20,"roof",2],[31,"door",1],[40,"floor",2],[50,"tide",1.5]],[]];function $x(i){let e=i.stage,{root:t,close:n}=Eu(ya[e][0],"The bell below",new vs(598586,.023)),s=Bn();t.add(s),V(s,we,13034715,0,1.97,0,.43,.44,.41),V(s,we,796739,0,1.97,-.23,.39,.34,.27),V(s,we,9435647,0,2.18,-.412,.23,.036,.09,!0),Ue(s,15770675,0,1.33,.34,.59,.84,.32);let r=Rc(t,.64),o=Rc(t,3.6),a=it(t,0,0,.4,1,8847346),c=new Ui(9502705,17,10);t.add(c);let l=ae(),h=se(t);h.add(s),s.position.y=-1.06;let u,f,d,g,v,m,p,y=[],b=0,x=0,w=-1,S=!0,E=0,A=0,M=0,_=!1,T=0,C=5,R=0,P=[13,20,25,32];function k(){if(!u)return;let W=new Set([we,tt,Rt,Ge,Le,...Object.values(Dr)]);u.traverse(K=>{K.geometry&&!W.has(K.geometry)&&K.geometry.dispose(),K.material&&!W.has(K.material)&&K.material.dispose(),K.isInstancedMesh&&K.dispose()}),t.remove(u)}function O(){l.set(2,1.06,0),b=x=T=A=M=E=0,w=-1,S=!0,_=!1,C=6,r.position.set(-1,3,0)}function G(){k(),O(),de("h1").textContent=ya[e][0],u=se(t);let W=Cn(310+e),K=[6547150,9631379,7454719,16758109,16768401][e],Y=[1064268,1063987,1780311,4793659,1386568][e];ne.fog.color.set(Y),y=Ct(12,re=>{let ue=se(u),xe=re*6-3,De=1.8+W(8),me=e===1||e===4;if(me){V(ue,we,K,0,0,0,.66,.44,.48,!0);for(let Ae=-1;Ae<=1;Ae++)V(ue,Le,K,Ae*.28,-.7,0,.025,1.2,.025,!0)}else if(e===2)V(ue,Rt,8699084,0,0,0,.47,3,.53),V(ue,Rt,3237546,0,-1.92,0,.47,.84,.53).rotation.x=ye;else{V(ue,Le,2504517,0,0,0,.72,2,.72);for(let Ae of[-1,1])V(ue,Le,K,0,.68*Ae,0,.75,.08,.75,!0)}return{a:ue,x:xe,y:De,coral:me}});let Q=[],ge=[],Se=[],Te=[],L=[];Ue(u,Y,32,6,-49,175,95,1);for(let re=0;re<190;re++){let ue=W(125)-32,xe=-8-W(37),De=W(37)+9;Q.push([ue,-9,xe,W(5)+1,De,4,Y,.1,W(6),W(.42)-.21]),ge.push([ue,25,xe,W(4)+1,W(40)+10,4,1519940,ye,W(6),W(.32)-.16])}for(let re=0;re<320;re++){let ue=W(104)-22,xe=-2-W(7),De=re%2?1:-1,me=De>0?0:12,Ae=.5+W(5);if(ge.push([ue,me,xe,.3+W(1.35),Ae,1,re%4?2315110:1455434,De>0?0:ye,W(4),W(.6)-.3]),re%3===0){let Ie=W(2)+.24;L.push([ue,me+De*Ie*.5,xe,.049,Ie,.049,2387568]),Se.push([ue,me+De*Ie,xe,.34,.22,.34,K])}}for(let re=0;re<600;re++)Te.push([W(105)-22,W(20)-4,-W(20)-1,.037,.04,.04,re%3?K:16757851]);for(let re of[0,12]){let ue=re?-1:1;Ue(u,1255478,31,re-ue*1.35,0,95,2.7,3),Ue(u,K,31,re-ue*.09,1.51,95,.085,.1,!0);for(let xe=-5;xe<34;xe++){let De=xe*2.2;Q.push([De,re-ue*.57,1.56,2.12,1,.28,2773345]),Te.push([De,re-ue*.53,1.72,.41,.058,.08,K])}}_e(u,Ge,Q,!1),_e(u,Rt,ge,!1),_e(u,Le,L,!1),_e(u,we,Se,!1,new yt),_e(u,tt,Te,!1,new yt),p=Ct(6,re=>{let ue=se(u,re*13,6,-5-re%2*3);it(ue,0,0,0,6,3302772),it(ue,0,0,0,5.78,2443351);let xe=[];for(let De=0;De<18;De++){let me=De*Mt/18;xe.push([5.85*ie(me),5.85*U(me),0,.76,.18,.3,4352624,0,0,me])}return _e(ue,Ge,xe,!1),ue}),f=Kx[e].map(([re,ue,xe])=>{let De=se(u,re,6,0);if(ue==="door"||ue==="latch"){Ue(De,1651791,0,0,0,1.4,12,.74);for(let Ae=-5;Ae<=5;Ae++)Ue(De,16746087,0,Ae,0,1.58,.13,.84,!0)}else{let Ae=ue==="tide"?1.85:2.6;V(De,we,10562628,0,0,0,xe,Ae,.71);for(let Ie=0;Ie<14;Ie++){let nt=Mt*Ie/14;V(De,Rt,16741981,xe*.8*ie(nt),Ae*.8*U(nt),0,.29,1.34,.32,!0).rotation.z=nt-ye/2}}return{x:re,kind:ue,w:xe,a:De}}),m=e===2,v=se(u,35,11.66,0),v.visible=m,Ue(v,16765539,0,0,0,3,.5,1.2,!0),it(v,0,-1.7,0,.77,16765539);let X=[[20,1],[15,11],[19,1],[25,1],[0,0]][e];g=Dn(u,X[0],X[1],0,K),d=se(u,e===4?25:58,6,-.4);for(let re of[-1,1])it(d,0,4.4*re,0,1.42,re>0?15979125:9699305),Ue(d,K,1.6,3*re,0,.11,6,.16,!0);e===4?(o.visible=i.fate!=="sky",o.position.set(24,6,-10)):o.visible=!1}function N(){Ye||!S||(w*=-1,S=!1,x=w*3.2,He(w>0?26:14))}function D(){return e===4&&!i.fate&&i.notes.length===4&&l.x>14}let H=()=>e===4&&!i.fate&&i.notes.length<4&&l.x<6;function Z(){if(H()&&!Ye){e=[0,1,2,3].find(W=>!i.notes.includes(W)),i.stage=e,i.returnToLift=!0,vt(),G(),j(0);return}if(D()&&!Ye){i.fate="duet",vt(),He(25),He(32),He(41),kt("An open sea","Your helmet plays all four notes. The pumps keep turning without her. Two shadows pass over the colony windows.",ae(21,6,-6),7,4);return}Ye||A>0||(A=2.6,a.position.copy(l),a.position.z=.52,He(P[e%4]),He(P[e%4]+7),g.visible&&g.position.distanceTo(l)<3.3&&(i.notes.push(e),g.visible=!1,vt(),Je("The calf learned a new note.")),e===2&&Ne(l.x-35)<2&&l.y>9.5&&(_=!0,Je("The brass brake released."),He(35)),f.some(W=>W.kind==="door"&&Ne(W.x-l.x)<9)&&(M=2.5+i.notes.length*.42))}function J(){if(e===4){i.fate||(i.fate=w>0?"sky":"deep",vt(),kt(i.fate==="sky"?"A second moon":"The reunion",i.fate==="sky"?"She folds her fins and slips through the hatch. In orbit she pulls your lifeboat along in her wake.":"The calf answers her mother. Even the oldest receivers can hear both voices now.",l.clone(),6,3));return}e=i.returnToLift?4:e+1,delete i.returnToLift,i.stage=e,vt(),G(),j(0),kt(...ya[e],ae(6,5,0),5,3)}function q(W,K){E+=W,A=lt(0,A-W),M=lt(0,M-W),b=Vt(b,K*7.6,1-Wt(-W*16)),l.x=ht(l.x+b*W,.5,e===4?25:58),S||(x+=w*35*W,l.y+=x*W,(l.y>=10.94||l.y<=1.06)&&(S=!0,l.y=w>0?10.94:1.06,x=0));for(let{x:Y,kind:Q,w:ge,a:Se}of f){if(Q==="latch"||Q==="door"){let Te=Q==="latch"?_:M>0;Se.visible=!Te,!Te&&Ne(l.x-Y)<1.23&&(l.x=Y+(l.x>Y?1:-1)*1.23,b=0);continue}if(Se.position.y=Q==="tide"?6+4.14*U(2.35*E+Y):Q==="floor"?0:12,Ne(l.x-Y)<ge+.36&&Ne(l.y-Se.position.y)<(Q==="tide"?2.56:3.34)){R++,O(),Ni=.35,He(-6),Je("Back at the lift. Flip before the coral.");return}}S&&l.x>=(e===4?24.6:57.6)&&!i.fate&&J()}function j(W){T=Vt(T,w>0?ye:0,1-Wt(-W*10)),h.position.copy(l),h.rotation.z=T,s.rotation.y=(b<-.1?1:-1)*-w*ye/2,s.tick(E,Ne(b)>.25&&S),a.visible=A>1.6,a.scale.setScalar(.14+9*(2.6-A)),c.position.copy(l).add(ae(0,0,2.5)),y.forEach(({a:Q,x:ge,y:Se,coral:Te},L)=>{Q.position.set(ge+U(E*.5+L),Se+U(E*.79+L),-4-L%3),Q.rotation.z=.23*U(E+L),Te&&(Q.scale.y=.96+.26*U(E*2+L))}),p.forEach((Q,ge)=>Q.rotation.z=U(E*.25+ge)*.23),r.visible=e>0&&i.fate!=="sky",r.visible&&(r.position.lerp(i.fate==="deep"?ae(18,6+U(E),-5):ae(l.x-2.6,l.y*.63+2+U(E*2)*.52,-1.25),1-Wt(-W*4)),r.swim(E,A)),o.visible&&(o.swim(E*.52),o.position.y=6+U(.65*E)),g.visible=e<4&&!i.notes.includes(e),g.rotation.y=E*2,v.visible=m&&!_;let K=f.find(Q=>Q.kind==="door"&&Q.x>l.x-1&&Ne(Q.x-l.x)<9),Y=i.fate?"Your journey is saved. Return to the surface.":H()?"Call here to revisit a missing song, or walk right to choose a lift.":D()?"Call now to free both rays, or choose a lift.":e===4?"Choose a lift. Ceiling leads to orbit. Floor reunites the family.":g.visible&&g.position.distanceTo(l)<3.3?"Call beside the crystal to learn its song.":K?M>0?"The gate is open. Cross now.":"Call within nine meters of the striped gate.":m&&!_?"Reach the gold ceiling switch. Call to unlock the far gate.":e===0?"Move right with D. Flip gravity before red coral.":"Wait for rising coral to pass. Flip from solid ground.";Au(Y,"Chamber "+(e+1)+" of 5    Songs "+i.notes.length+" of 4",H()?"Revisit":D()?"Duet":A>0?A.toFixed(1)+" s":"Call","Flip","Surface"),C=Vt(C,ht(l.x+4,6,e===4?22:54),1-Wt(-W*8)),Re.position.set(C,6,15),Re.lookAt(C,6,0),Nt.position.set(C-7,19,9),Nt.target.position.set(C,5,0),Nt.target.updateMatrixWorld()}function le(W){let K=Vi().x,Y=Math.ceil(W*90);for(let Q=0;Q<Y&&!Ye;Q++)q(W/Y,K);j(W)}G(),Zt={update:le,use:N,change:Z,leave:n,retry:O,pos:l,get grounded(){return S},get failures(){return R},get t(){return E},get gates(){return f}},j(0),i.intro||(i.intro=!0,vt(),kt(...ya[0],ae(6,6,0),5,2))}var Qx=[["The first warning came in a paper boat.","The ink was still wet. I knew my own handwriting.","\u201COpen the river before they build the city.\u201D"],["At midnight the last ferry missed its turn.","Five transmitters went quiet, one after another.","Then a child broke the silence. \u201CCan anybody hear us?\u201D"],["My sister tied her red ribbon to my wrist before she left.","By sunrise, the knot had come undone.","A fox stepped out of the trees. It was wearing her ribbon."],["Grandfather made a tiny winter for every year he was away.","On the last night, a star fell out of the smallest globe.","His note said, \u201CBuild it a home before you bring it back.\u201D"],["My brother held the gate. I ran for the boat.","The bell rang once. Then I was back where I started.","This time I saw myself running. I knew how to get him out."]];function ey(i){let e=new io,t=16764535,n=1644596,s=[13462608,1052207,13929064,3155011,1644864][i];e.fog=new vs(s,[.034,.007,.039,.05,.024][i]),e.background=Pn(s);let r=new po(16767895,2.5);r.position.set(-3,7,4),e.add(r,new fo(13363967,11625834,1.17));function o(g,v,m,p,y){let b=new Ui(p,y,18);return b.position.set(g,v,m),e.add(b),b}let a=o(-2,3,1,t,28),c=Cn(i+593),l=Ct(800,()=>[c(34)-17,c(22)-3,c(36)-25,.019,.019,.019,i===3?11988991:t]),h=_e(e,tt,l,!1,new yt),u=(g,v,m,p)=>(e.add(g),g.position.set(v,m,p),g),f=V(e,we,i===4?10021631:16768913,-6,8,-24,4,4,4,!0),d;if(i===0){let g=Ue(e,3176320,0,-.6,0,80,1,80),v=_e(e,Ge,Ct(490,()=>[c(32)-16,0,c(27)-18,.13+c(2),.012,.045,c()<.25?16764035:7388601]),!1,new yt),m=se(e);for(let w=-6;w<=6;w++){let S=2+c(6),E=w*2.2;Ue(m,15382152,E,S/2,-10,2,S,3),V(m,Rt,1600116,E,S+1,-10,1.57,2.42,1.6);for(let A=0;A<3;A++)Ue(m,t,E,S-1-A*1.5,-8.47,.38,.73,.1,!0)}let p=se(e,0,5,-6);V(p,Le,5649715,0,0,0,2.1,.55,2.1).rotation.x=ye*.5,it(p,0,0,.36,2,t);for(let w=0;w<12;w++)Ue(p,t,1.78*U(w*ye/6),1.78*ie(w*ye/6),.37,.048,.22,.045,!0).rotation.z=-w*ye/6;for(let w of[-1,1])V(e,Le,8929067,w*1.15,1,-6,.25,5,.25);let y=se(p);Ue(y,t,0,.8,.45,.12,1.75,.1,!0);let b=se(e);for(let w of[-1,1]){let S=Ue(b,16772553,0,.23,.25*w,2,.53,.033);S.rotation.x=w*.5,V(b,Rt,16766623,w*.34,.48,0,.59,.98,.18).rotation.z=-w*.3}let x=V(b,we,13513247,0,.29,.33,.16,.16,.05);d=(w,S,E)=>{let A=$e(7,16,w)*2.8+.04*U(w*3);g.position.y=A-.52,v.position.y=A,v.position.x=U(w*.65),b.position.set(Vt(-3,1,$e(0,12,w)),A+.06,-3+4*$e(0,11,w)),b.rotation.set(.1*U(w*2),.3*U(w*.73),.08*ie(w*2.4)),x.rotation.z=w,y.rotation.z=-w*.75;let M=b.position;return S?S===1?[[M.x+1.9-E*2,M.y+1.1,M.z+2.3],[M.x,M.y+.38,M.z]]:[[-3+E*5,2+A*.7,5],[0,4,-6]]:[[8-E*5,7-E*4,10],[0,2,-5]]}}else if(i===1){f.visible=!1;let g=se(e,0,-18,-24);kc(g,21,13325369);for(let y=0;y<6;y++)it(g,0,0,0,26+y*.87,15248509).rotation.x=1.31;g.rotation.z=.28;let v=[];for(let y=0;y<5;y++){let b=se(e,(y-2)*4,0,-9+Ne(y-2)*1.2);V(b,Le,6058646,0,-1,0,.14,5,.14),it(b,0,1,0,.78,11001087),v.push(V(b,we,8780543,0,1,0,.5,.5,.5,!0))}let m=se(e);V(m,we,15262922,0,0,0,1.48,.74,.75);for(let y of[-1,1]){Ue(m,2706290,0,.13,y*1.5,1.7,.1,2.6);for(let b=0;b<6;b++)Ue(m,9428991,-.8+b*.31,.21,y*1.5,.03,.02,2.45,!0)}V(m,we,9240063,-1.29,0,0,.35,.46,.46,!0);let p=it(m,0,0,0,1,9240575);d=(y,b,x)=>(m.position.set(-5+9*$e(0,16,y),3+.7*U(y),1),m.rotation.z=-.18+.18*U(y),v.forEach((w,S)=>w.visible=y<5.6+S*.92||y>13&&S===2),p.visible=b===2,p.scale.setScalar(.5+y*2%5),b?b===1?[[-5+x*10,2,1],[0,.5,-9]]:[[m.position.x+3,5.6,6-x*2],[m.position.x,m.position.y,1]]:[[3,9-x*4,14],[0,2,-8]])}else if(i===2){Ue(e,7833409,0,-.15,0,56,.3,56),ls(e,Ct(80,()=>[(c(13)+4)*(c(2)>1?1:-1),0,c(28)-19,1+c(1.7)]),[15569462,10893353,16760139]),_e(e,Rt,Ct(2800,()=>[c(27)-13,.1,c(24)-16,.042,.16+c(.25),.035,c()<.07?16772512:10400596,.32,0,.17]));let g=u(Bn(),-1,0,0),v=u(Pr(1),0,0,0),m=new Un(1,1,1,42),p=V(e,m,new gn({color:15344667,side:xn}));p.frustumCulled=!1;let y=o(1,3,-3,16759897,45);d=(b,x,w)=>{g.visible=b<9,g.position.set(-1,0,-1.55*b),g.tick(b,!0),v.visible=b>8,v.position.set(.45*U(.75*b),0,-8+8*$e(8,14,b)),v.rotation.y=ye+.18*U(b),v.tick(b,b<14),p.visible=b<10.5;let S=m.attributes.position;for(let E=0;E<=42;E++){let A=E/42,M=ht((b-A*1.3)/9.6),_=-1+.38*U(b*2-A*4)+M,T=1.5+2.25*U(M*ye)+.35*U(A*7+b*2)-M*.42;for(let C=0;C<2;C++){let R=C?.12:-.12;S.setXYZ(E*2+C,_+R*ie(b+A*4),T+R*U(b+A*4),1.2-M*8+A*2.6)}}return S.needsUpdate=!0,m.computeVertexNormals(),y.position.z=v.position.z,x?x===1?[[2.5,3.4,-2-w*1.5],ae().fromBufferAttribute(S,38).toArray()]:[[1.7-w*.7,1.25,v.position.z+4.1-w],v.position.clone().add(ae(0,.96,0)).toArray()]:[[2.4-w*3,2.3,4-w*3],[-1,1.5,-b*.8]]}}else if(i===3){Ue(e,5451570,0,-.5,0,30,1,30);for(let p=0;p<26;p++){let y=c(28)-14,b=c(4);Ue(e,3481921,y,b,-7,.8,8,1.4),Ue(e,t,y,b+2,-6.25,.7,.09,.05,!0)}let g=[-1,0,1].map(p=>{let y=se(e,p*4,1.82,Ne(p)*-1.7);V(y,Le,11895111,0,-1.58,0,1.55,.45,1.55);let b=V(y,we,new co({color:11525631,opacity:.14,transparent:!0,depthWrite:!1,shininess:95}),0,0,0,1.86);it(y,0,0,0,1.87,16765062),V(y,we,15508853,0,-.95,0,1.5,.45,1.5);for(let x=-1;x<=1;x++)V(y,Rt,2382179,x*.71,-.15,0,.52,1.7,.52);return y}),v=Dn(e,0,0,0,16763990),m=o(0,3,1,t,25);d=(p,y,b)=>(g.forEach((x,w)=>x.rotation.y=.38*U(.55*p+w)),v.position.set($e(7,13,p)*2.18,2.6+U(p)*.18+U(ye*$e(6,14,p))*2.3-$e(11,15,p)*2,1.3*$e(8,14,p)),v.rotation.y=p*1.8,v.scale.setScalar(.42),m.position.copy(v.position),y?y===1?[[2.5,3.5,4.5],v.position.toArray()]:[[4.2,2.7-b*1.7,5],v.position.clone().add(ae(-.45,0,0)).toArray()]:[[-8+b*6,5,8],[0,1.9,0]])}else{Ue(e,1651784,0,-.89,0,90,1,90);for(let x=-8;x<=10;x++)Ue(e,6768970,0,0,x,5,.22,.95);for(let x of[-3,3]){Ue(e,3355982,x,5,-5,1.3,10,2),Ue(e,t,x,5,-3.95,.17,10,.11,!0);for(let w=0;w<6;w++)V(e,Le,5653568,x,0,w*2,.22,3,.22)}Ue(e,n,0,10,-5,8,1,3);let g=Ue(e,8537137,0,8,-5,5,8,.46),v=se(e,0,9,-3.7);V(v,new Ln(.52,1.16,2,24),14258481,0,-1,0),it(v,0,-2,0,1.17,t).rotation.x=ye/2;let m=u(Bn(!0),1,.12,-4),p=u(Bn(),0,.12,0),y=u(Bn(),0,.12,0),b=new yt({transparent:!0,opacity:.48,color:7012347});y.traverse(x=>{x.isMesh&&(x.material=b)}),d=(x,w,S)=>(m.tick(x,!1),m.wave(x,!0),m.rotation.y=ye,p.tick(x,!0),y.tick(x,!0),p.rotation.y=y.rotation.y=ye,p.position.z=-4+x%10.6*1.4,y.position.set(-1,.13,-4+(x-10.6)*1.85),y.visible=w===2,g.position.y=8-$e(6,8,x)*4,v.rotation.z=.73*U(x*4)*$e(4,7,x),w?w===1?[[-1,5,2],[0,6,-4]]:[[-3+S*4,2,p.position.z+5],[0,1.4,p.position.z]]:[[4-S*2,3,10],[0,1.8,p.position.z-1]])}return{set:e,frame(g){let v=Jt(2,Math.floor(g/5.3)),m=ht((g-5.3*v)/5.3),[p,y]=d(g,v,m);return h.rotation.y=g*.056,a.intensity=24+U(g*3)*4,Re.up.set(0,1,0),Re.position.set(...p),Re.lookAt(...y),v}}}var Ye=null,ce={},jn,es,ty,gu,Ro=[["The water clock","The last letter from the capital arrived wet. It was dated three thousand years from tomorrow."],["A broken orbit","Five colonies drift in silence. Their emergency transmitters are buried just over the horizon."],["Borrowed breath","My sister walked into the valley as a human. At dawn a fox came back wearing her ribbon."],["The glassmaker","Grandfather left me a box of winters and a note. \u201CNever bring a naked star home.\u201D"],["The bell keeper","The bell tolls every twenty seconds. The dead repeat their last walk. Tonight, I need them to remember mine."]];function vt(){try{localStorage.setItem(gu,JSON.stringify(ce))}catch{}}function kt(i,e,t=null,n=5.6,s=0){Js(!1),Gi(),Ye={title:i,line:e,t:0,duration:n,pos:Re.position.clone(),q:Re.quaternion.clone(),focus:t,wide:s},Ye.up=Re.up.clone(),Ye.paused=!1,Ye.lastBeat=-1,de("#hold").textContent="Pause",de("#filmSound").textContent=Ts?"Sound on":"Sound off",de("#elapsed").style.transform="scaleX(0)",document.body.classList.remove("switching"),Object.keys(un).forEach(r=>un[r]=!1),Bi=[0,0],de("#subtitle").textContent=e,de("#sceneName").textContent=i,document.body.classList.add("movie"),He(7),He(19)}function Rr(){if(Ye){if(Re.up.copy(Ye.up),Ye.stage){let i=new Set([Ge,tt,we,Le,Rt,...Object.values(Dr)]),e=new Set;Ye.stage.set.traverse(t=>{t.geometry&&e.add(t.geometry),t.material&&e.add(t.material),t.isInstancedMesh&&t.dispose()}),e.forEach(t=>{i.has(t)||t.dispose()}),ce.seen=!0,vt()}Re.position.copy(Ye.pos),Re.quaternion.copy(Ye.q),Ye=null,document.body.classList.remove("movie")}}function Cu(i){let e=Ye;if(e.paused||document.hidden)return;e.t+=i;let t=ht(e.t/e.duration),n=$e(0,1,t),s=1-n;if(de("#elapsed").style.transform="scaleX("+t+")",e.stage){e.establish=e.t<2.85&&!wt&&!nn&&!Zt;let c=0;if(e.establish){let l=$e(0,3.5,e.t);Re.up.copy(e.up),Re.quaternion.copy(e.q),Re.position.copy(e.pos),Re.translateZ(-l*.48),Re.rotateY((1-l)*.065),Re.rotateX((1-l)*.075)}else c=e.stage.frame(e.t);c!==e.lastBeat&&(e.lastBeat=c,de("#subtitle").textContent=(Rs()?Rx:Qx[qe])[c],de("#sceneName").textContent=c===0?Ro[qe][0]:"",He([14,22,19][c]),He([21,26,31][c])),t>=1&&Rr();return}let r=ae(0,0,-1).applyQuaternion(e.q),o=e.focus||e.pos.clone().addScaledVector(r,qe===3?10:16),a=ae(1,0,0).applyQuaternion(e.q).multiplyScalar((e.wide||6)*s);Re.position.copy(e.pos).add(a).addScaledVector(Re.up,(e.wide||5)*s*.71).addScaledVector(r,s*(e.push??(qe===3?3:4))),Re.lookAt(o),Re.quaternion.slerp(e.q,$e(.43,1,t)),t===1&&Rr()}function pi(i){let e=i.x-F.x,t=i.z-F.z,n=Math.atan2(e,-t)+et;return["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(n*4/ye)%8+8)%8]+" "+Math.round(Math.hypot(e,t))+" m"}function on(i){de("#status").textContent!==i&&(de("#status").textContent=i)}function ny(i){Rr(),document.body.classList.remove("conversation"),de("#book").hidden=!0,de("#status").textContent="",de("#tools").replaceChildren(),jn=es=ty=null,gu="elsewhere.story.2."+(i===4&&!as&&!nn&&!wt?"coast":i),ce={};try{ce=JSON.parse(localStorage.getItem(gu))||{}}catch{}document.body.classList.remove("switching")}function pt(i,e){let t=document.createElement("button");return t.textContent=i,t.onclick=e,de("#tools").append(t),t}function Ru(i){de("#entries").hidden=i!=="log",de("#manual").hidden=i!=="input",de("#session").hidden=i!=="time",de("#replay").hidden=i!=="log",de("#fresh").hidden=i!=="log"||!!wt||nn;for(let e of["log","input","time"])de("#"+e+"Tab").setAttribute?.("aria-pressed",String(i===e));de("#book").scrollTop=0}for(let i of["log","input","time"])de("#"+i+"Tab").onclick=()=>Ru(i);function Ir(){Ye&&Rr(),Js(!1),Gi();let i=de("#book");if(i.hidden=!i.hidden,i.hidden)return;de("#cameraSettings").hidden=Uo(),de("#tabs").hidden=!1,Ru("log"),de("#session").innerHTML=Uu.report();let e=nn?Do[qe].name:wt?Lo[qe][0]:Rs()?"The drowned coast":Ro[qe][0],t=nn?Do[qe].start:wt?Lo[qe][1]:Rs()?"Ivo traded his place on the last ferry for mine. I came back for him.":Ro[qe][1];de("#entries").innerHTML="<small>"+Fc[qe]+"</small><h2>"+e+"</h2><p>"+t+"</p><div id='objective'><small>Current task</small><p>"+de("#mission").textContent+"</p></div>"+(jn?.()||""),qe===3&&!wt&&!nn&&!Zt&&Wx()}de("#journal").onclick=Ir;de("#close").onclick=Ir;de("#skip").onclick=Rr;de("#fresh").onclick=()=>{confirm("Start this story over? This clears its saved progress on this device.")&&(ce={},vt(),Oi(qe))};var Io=new Set;function Wd(){Ye&&Rr(),de("#book").hidden=!0;let i=To;kt(...Ro[qe],null,15.9),Ye.stage=ey(qe),To=i,Cu(0)}function iy(){(!Io.has(qe)||!ce.seen)&&(Io.add(qe),Wd())}function Xd(){Ye&&(Ye.paused=!Ye.paused,de("#hold").textContent=Ye.paused?"Resume":"Pause")}de("#hold").onclick=Xd;de("#filmSound").onclick=()=>{de("#sound").onclick(),de("#filmSound").textContent=Ts?"Sound on":"Sound off"};de("#rewatch").onclick=()=>{Ye&&(Ye.t=0,Ye.lastBeat=-1,Ye.paused=!1,de("#hold").textContent="Pause",Cu(0))};de("#replay").onclick=de("#opening").onclick=Wd;function zi(i,e,t){return"<h3>"+i+"</h3>"+e.map((n,s)=>'<p style="opacity:'+(t(s)?1:.62)+'">'+(t(s)?"\u25C6 ":"\u25C7 ")+n+"</p>").join("")}var Po=[["Snow leopard",11,15130055,1.22,23,"spots"],["Arctic fox",1,15660287,.84,16],["Yak",5,4601400,1.26,13,"horn"],["Snowy owl",6,16184034,1.24,30],["Mountain goat",9,14933962,.92,18],["Pronghorn",9,14259792,1,25],["Bison",5,5320482,1.43,16,"horn"],["Prairie dog",4,12023858,.8,9],["Kestrel",3,13402197,.58,34],["Coyote",7,11637865,.89,19],["Moose",2,6436645,1.38,17],["Black bear",5,2696760,1,14],["Wolverine",7,4730400,.7,14,"stripe"],["Goshawk",3,7570581,.85,35],["Tundra swan",10,16775153,2,26,"neck"],["Puma",11,11764561,1.24,26,"tail"],["Red panda",1,11485729,.87,11,"stripe"],["Musk deer",9,7692356,.76,15],["Vulture",10,5784368,2.5,27],["Luna moth",8,11534267,1.1,11],["Tiger",11,15239472,1.51,24,"stripe"],["Elk",2,10052928,1.18,21],["Peregrine",10,4413814,1.33,49],["Badger",7,6907753,.69,12,"mask"],["Monarch",8,16750636,.92,16],["Cheetah",11,16236622,1.17,38,"spots"],["Gazelle",9,14854001,.86,27],["Zebra",7,16512749,1.45,22,"stripe"],["Lion",11,13737289,1.44,21,"mane"],["Secretary bird",3,12830412,.91,23,"crest"],["Jaguar",11,14455584,1.31,22,"spots"],["Tapir",5,3617604,.72,12,"saddle"],["Macaw",10,14629168,1.61,32,"crest"],["Morpho",8,2468607,1.3,14],["Ocelot",11,12750935,.88,19,"spots"],["Caribou",2,9598308,1.1,19],["Silver fox",1,6713472,1.12,17],["Puffin",10,2633801,1.08,22,"bill"],["Mountain hare",4,15922687,1.14,16],["Lammergeier",3,9263422,1.42,36],["Fennec",1,16175760,.69,14,"ears"],["Oryx",9,14342335,1.16,26],["Jackal",7,10315316,.79,21],["Desert lynx",11,14915926,1.05,23,"ears"],["Barn owl",6,16113581,.97,27]],Ss=i=>Po[i-12]?.[1]??i;function sy(i){let[,e,t,n,,s]=Po[i-12],r=Pr(e);r.scale.multiplyScalar(n),r.traverse(a=>{if(!a.isMesh)return;let c=a.material.color.getHex();[2694192,2826802,16756007,15389091,16700821,15386528,16771006].includes(c)||(a.material=Iu(t))});let o=3154737;s==="mane"&&V(r,we,8798756,0,1.26,-.65,.62,.67,.41),s==="saddle"&&V(r,we,16644074,0,.9,.24,.73,.66,.53),s==="neck"&&(V(r,Le,t,0,.55,-.5,.1,1,.1),V(r,we,t,0,1,-.53,.18)),s==="bill"&&(V(r,Rt,16747814,0,.26,-.76,.21,.54,.23).rotation.x=-ye/2),s==="crest"&&V(r,Rt,16768097,0,.6,-.43,.15,.51,.1);for(let a of[-1,1]){if(s==="ears"&&(V(r,Rt,t,a*.27,1.66,-.72,.16,.65,.12).rotation.z=-a*.32),s==="horn"&&(V(r,Rt,14991766,a*.46,1.34,-.77,.16,.81,.1).rotation.z=-a*1.1),s==="stripe")for(let c=0;c<5;c++)V(r,we,o,a*.29,1,.24*c-.48,.16,.39,.055).rotation.x=.19;if(s==="spots")for(let c=0;c<10;c++)V(r,tt,o,a*.389,.82+.21*(c%2),.11*c-.47,.043,.077,.065);s==="mask"&&V(r,we,16775402,a*.15,1.25,-1.1,.053,.25,.11)}return e===11&&(V(r,we,t,0,.94,1.26,.11,.12,.78).rotation.x=-.19),r}function ry(i,e,t){let n=ce.hunt??={cleared:[],drops:[],amber:0,power:0,heart:0},s=[];Po.forEach(([,b],x)=>{let w=Math.floor(x/5),S=(w%3-1)*600,E=(Math.floor(w/3)-1)*600;for(let A=0;A<9;A++){let M=42+A*29,_=1.257*(x%5)+A*2.4;e(x+12,S+M*U(_),E-M*ie(_))}}),e(32,-9,-12),e(34,6,-10),e(36,12,-23);for(let b=0;b<27;b++){let x=(b%3-1)*600+[-145,15,144][Math.floor(b/9)],w=(Math.floor(b/3)%3-1)*600+[90,-46,-164][Math.floor(b/9)],S=ae(x,i(x,w),w),E=b>=18,A=se(ne,x,S.y,w);for(let k=0;k<5;k++)V(A,Rt,4796500,3*U(k*1.25),1,3*ie(k*1.25),.42,3+k*.61,.4);let M=V(A,we,16729190,0,5,0,.8,1.5,.8,!0),_=se(),T=se(_,0,1.4,0);V(T,we,2104370,0,0,0,1.3,1.5,1.15);for(let k of[-1,1])V(T,Rt,7353169,k*.72,1.3,0,.33,1.89,.3).rotation.z=-k*.28,V(T,we,16737615,k*.38,.22,-1.04,.26,.092,.11,!0);let C=it(_,0,.13,0,5,16729139);C.rotation.x=ye/2,E&&T.scale.setScalar(1.45),_.position.copy(S);let R=Dn(ne,x,S.y+1,w,16767071),P=n.drops.find(k=>k.id===b);P&&R.position.fromArray(P.at),s.push({m:_,origin:S,fire:M,face:T,danger:C,drop:R,id:b,hp:E?14:6,boss:E,wind:0,cool:0})}let r=0,o=null,a=0,c=6+n.heart*2,l=0,h=!1,u=!1,f=it(ne,0,0,0,1,16772242);f.rotation.x=ye/2;function d(){if(u||a>0||!o)return;let b=Ss(r),x=[3,6,8,10].includes(b)?29:[2,5,9].includes(b)?9:14;if(o.m.position.distanceTo(F)>x)return Je("Get closer. Range "+x+" m.");a=b===11?.32:.67,f.position.copy(o.m.position),f.position.y+=.6,o.face.rotation.z=.26,o.hp-=([2,5,9].includes(b)?4:b===11?2:1)+n.power,He(7),o.cool+=.13,o.hp<=0&&(n.cleared.push(o.id),o.drop.position.copy(o.m.position),o.drop.position.y+=1,n.drops.push({id:o.id,at:o.drop.position.toArray()}),o=null,vt(),Je("Collect the amber where the shade fell."))}let g=pt("Strike",d),v=pt("Hunt shades",()=>{if(h=!h,h){let b=s.filter(x=>!n.cleared.includes(x.id)).sort((x,w)=>x.m.position.distanceTo(F)-w.m.position.distanceTo(F))[0];b&&(et=Math.atan2(F.x-b.m.position.x,F.z-b.m.position.z),Ft=-.13)}});function m(b){let x=n[b]+1;n.amber<x||n[b]>=4||(n.amber-=x,n[b]++,c=6+2*n.heart,vt(),He(23))}let p=pt("Power",()=>m("power")),y=pt("Heart",()=>m("heart"));return{attack:d,log:()=>"<h3>The hollow court</h3><p>Press B near a shade to strike. Leave its red circle before the pulse. Birds can strike from above. Cats strike quickly. Heavy forms hit hardest. Walk into amber to collect it. Spend it on power or health.</p><p>"+n.cleared.length+" of 27 dens cleared. Amber "+n.amber+". Power "+n.power+". Hearts "+(6+2*n.heart)+".</p>"+t.map((b,x)=>"<p>"+b+". "+Po.slice(x*5,x*5+5).map(w=>w[0]).join(", ")+"</p>").join(""),tick(b,x,w){u=w,r=x,a=lt(0,a-b),l=lt(0,l-b),f.visible=a>.02,f.scale.setScalar(1+(1-a/.68)*4);let S=1/0,E=null,A=null;o=null;for(let M of s){let{m:_,origin:T,fire:C,danger:R,drop:P,face:k}=M,O=n.cleared.includes(M.id);if(C.visible=_.visible=!O,P.visible=O&&n.drops.some(N=>N.id===M.id),P.visible&&(P.rotation.y=st*3,P.position.distanceTo(F)<4?(n.drops=n.drops.filter(N=>N.id!==M.id),n.amber+=M.boss?3:1,c=6+n.heart*2,He(27),vt(),Je("Amber collected. Choose power or health.")):(!A||P.position.distanceTo(F)<A.distanceTo(F))&&(A=P.position)),O)continue;let G=_.position.distanceTo(F);if(G<S&&(S=G,E=_.position),!(G>43||w||!h&&G>22&&!M.wind)){if((!o||G<o.m.position.distanceTo(F))&&(o=M),k.rotation.z*=Wt(-9*b),k.rotation.y=Math.atan2(_.position.x-F.x,_.position.z-F.z),k.position.y=1.7+.26*U(st*4),M.cool=lt(0,M.cool-b),R.visible=M.wind>0,M.wind>0)M.wind-=b,R.scale.setScalar(1+.08*U(st*24)),M.wind<=0&&G<5.5&&l<=0&&(l=1,c-=M.boss?3:2,Ni=.42,He(-6),c<=0&&(F.set(0,i(0,0),3),c=6+n.heart*2,l=4,Je("Your sister calls you back to the tree.")));else if(G<5&&!M.cool)M.wind=1.15,M.cool=2.5;else if(G>2&&T.distanceTo(F)<47){let N=F.clone().sub(_.position).setY(0).normalize();_.position.addScaledVector(N,b*(M.boss?6:4)),_.position.y=i(_.position.x,_.position.z)}}}v.textContent=h?"Return to trail":"Hunt shades",g.hidden=!o||w,g.textContent="Strike   B";for(let[M,_,T]of[[p,"power","Power"],[y,"heart","Health"]])M.hidden=n.amber<=n[_]||n[_]>=4,M.textContent=T+"   "+(n[_]+1)+" amber";w||(o?(Gt(o.wind>0?"Dodge the red circle!":"Press B to strike the shade. Move closer for a hit."),on("Health "+c+"    Shade "+o.hp+"    "+pi(o.m.position))):A&&(h||A.distanceTo(F)<32)?(Gt("Collect amber"),on(pi(A))):h&&(Gt(E?"Follow the red flame. Defeat its shade.":"All dens are clear."),on(n.cleared.length+" of 27    "+(E?pi(E):""))))}}}function Bn(i=!1){let e=se(),t=se(e,0,1.03,0),n=[],s=i?14121253:1855575,r=2365748,o=10904392,a=2956325;V(t,Le,s,0,.27,0,.33,.76,.24),V(t,we,o,0,.92,-.035,.248,.298,.24),V(t,we,a,0,1,.034,.285,.296,.27),i||V(t,we,a,0,1.27,.13,.169,.17,.16),i&&(V(t,we,2311774,0,1.17,0,.32,.23,.32),V(t,Le,3696513,0,1.07,0,.34,.09,.34),e.scale.setScalar(.91));let c=[];for(let h of[-1,1])c.push(V(t,we,2431008,h*.108,.927,-.25,.027,.046,.018)),V(t,we,o,h*.235,.925,0,.053,.082,.05),Ue(t,a,h*.105,.998,-.243,.077,.018,.017);V(t,we,7025444,0,.825,-.251,.045,.012,.012),V(t,Le,i?4426400:14632994,0,.68,0,.345,.17,.31),V(t,Le,14653769,0,.026,0,.346,.083,.245),Ue(t,7354659,0,.34,.275,.49,.51,.18),Ue(t,13139777,0,.46,.33,.52,.23,.16),Ue(t,16764003,0,.36,.42,.09,.14,.036);for(let h of[-1,1]){let u=se(t,.161*h,-.05,0),f=se(t,.389*h,.55,0);V(u,Le,3485760,0,-.32,0,.139,.65,.133),V(u,Le,r,0,-.76,0,.132,.36,.131),V(u,we,r,0,-.9,-.06,.137,.115,.21),V(f,Le,s,0,-.245,0,.112,.59,.113),V(f,we,o,0,-.62,0,.094,.15,.095),n.push(u,f)}let l=se(t,-.19,.64,.3);for(let h=0;h<8;h++){let u=se(l,0,0,.15);Ue(u,i?5618640:15680793,0,0,0,.16,.025,.185),l=u}return e.wave=(h,u)=>{u?(n[1].rotation.x=2.36+.25*U(h*4),n[1].rotation.z=-.32+.17*ie(4*h)):n[1].rotation.z=0},e.tick=(h,u)=>{for(let g of c)g.scale.y=.046*(1-.94*$e(.988,1,ie(h*1.9)));t.rotation.y=u?.084*U(10*h):.08*U(h*1.1),t.rotation.z=.021*U(h*(u?10:1.7));let f=u?U(h*10):.035*U(h*2);t.position.y=1.03+Ne(f)*.06,n.forEach((g,v)=>g.rotation.x=f*(v===0||v===3?.65:-.65));let d=l;for(let g=0;g<8;g++,d=d.parent)d.rotation.x=.13*U(5*h+g*.5)+(g===7?u?.2:.84:0),d.rotation.y=.15*ie(h*3-g*.42)},e}var rs=["Human","Fox","Stag","Eagle","Hare","Bear","Owl","Wolf","Moth","Ibex","Raven","Lynx",...Po.map(i=>i[0])];function Pr(i){if(i>=12)return sy(i);if(!i)return n0();if(i===1){let h=kd(0,ne);return V(h,Le,15680793,0,1,-.54,.44,.13,.42),h}if([3,6,8,10].includes(i)){let h=kd(i===8?2:1,ne);if(i===8&&(h.scale.setScalar(1.4),h.remove(...h.children.filter(u=>u.isLight))),i===6||i===10)if(h.traverse(u=>{u.isMesh&&(u.material=Iu(i===6?13087639:2303548))}),i===6){V(h,we,16772557,0,.34,-.54,.42,.4,.32);for(let u of[-1,1])V(h,we,16756007,u*.145,.37,-.81,.092)}else h.scale.setScalar(.67);return h}let e=se(),t=i===4?.47:i===5?1.48:i===2?1.27:1,n=[0,0,10375987,0,14138020,5715497,0,7172483,0,9594183,0,14060359][i],s=2826802;e.scale.setScalar(t);let r=[],o=i===2||i===9,a=i===5,c=o?1.25:.88;V(e,we,n,0,c,0,a?.7:.41,a?.65:.45,.96);let l=se(e,0,c+(o?.67:.33),-.74);V(e,we,n,0,c+.21,-.58,.36,o?.67:.44,.41),V(l,we,n,0,0,0,.42,.43,.42),V(l,we,15386528,0,-.11,-.31,.26,.22,.32),V(l,tt,s,0,-.06,-.59,.114);for(let h of[-1,1]){if(V(l,tt,s,.235*h,.09,-.32,.058),V(l,a||i===4?we:Rt,n,h*.26,i===4?.75:.39,0,.135,i===4?.55:.32,.12).rotation.z=-h*.26,o){let u=se(l,h*.24,.25,0);u.rotation.z=-.42*h;for(let f=0;f<4;f++)V(u,Le,15389091,0,f*.21,0,.06,.28,.06).rotation.x=.25,i===2&&f>0&&(V(u,Rt,16700821,h*.13,f*.21,0,.06,.43,.06).rotation.z=-h*.78)}for(let u of[-1,1]){let f=se(e,h*(a?.38:.227),c,u*.53);V(f,Le,n,0,-c*.47,0,a?.19:.107,c,.117),V(f,we,s,0,-c+.074,-.04,.125,.11,.18),r.push(f)}}return V(e,we,i===4?16777215:n,0,c,.93,.18,.21,i===7?.67:.23),e.tick=(h,u)=>{r.forEach((f,d)=>f.rotation.x=u?.58*U(h*9+(d===1||d===2?ye:0)):0),l.rotation.y=.24*U(h*1.5),l.rotation.x=.12*ie(h*2)},e}function Iu(i){return Dr[i]??=new gn({color:i,flatShading:!0})}function qd(i=null){js(2450076,16767917,.0047);let e=[[1,-3,-12,"Ribbon grass","Track scent","The ribbon smells of pine. A hoofprint cuts across the trail."],[2,46,-89,"Antler pass","Leap","Her footprints end at the cliff. A feather turns in the wind."],[3,148,-211,"Wind cathedral","Ride thermals","Above the trees I see her signal. Three fires in a triangle."],[4,347,-129,"Burrow hill","Burrow","She hid her notebook underground. The first page is a map of the drowned road."],[5,521,56,"Honey falls","Break stone","Behind the broken wall I hear a lullaby. It plays only after dark."],[6,370,287,"Moon orchard","Night sight","She was trying to wake the valley. She gave each animal a piece of her voice."],[7,46,495,"The long howl","Call pack","The wolves answer in harmony. One note is still missing."],[8,-247,371,"Lantern fen","Illuminate","A thousand wings light the way to the spine of the world."],[9,-540,151,"Knife ridge","Bound","On the ridge I find a nest lined with pages from home."],[10,-623,-216,"Black sails","Dive","The last page reads, \u201CFind the cat who walks without a shadow.\u201D"],[11,-290,-464,"Silent steps","Stalk","My sister is waiting under the first tree. She asks for my own voice."],[0,0,0,"The home tree","Call home","We sing the missing note together. The valley answers in twelve voices."]],t=["Juniper coast","Copper wood","White teeth","Iris marsh","Redleaf basin","Honey terraces","Starfall cliffs","Lavender reach","Saffron flats"],n=i?0:ce.step||0,s=new Set(ce.animals||[]),r=0,o,a=null,c=0,l=0,h=0,u=0,f=0,d=[],g=[],v=oe=>[3,6,8,10].includes(Ss(oe)),m=(oe,Ce)=>ht(Math.floor((oe+900)/600),0,2)+3*ht(Math.floor((Ce+900)/600),0,2);function p(oe,Ce){let je=Math.hypot(oe,Ce),Xt=U(oe*.011+Ce*.004)*19+U(Ce*.016)*12+U(oe*.041+ie(Ce*.024))*4+ie(Ce*.047)*3,St=72*Wt(-((oe+480)**2+(Ce-156)**2)/43e3)+54*Wt(-((oe-192)**2+(Ce+320)**2)/28e3);return 5+U(.14*oe)*.38+ie(.15*Ce)*.37+$e(19,180,je)*(Xt+St+6)+$e(820,1080,je)*65}let y=(oe,Ce)=>lt(.18,p(oe,Ce)),b=[5470036,12236623,7772044,9017704,7371321,13477210,5342062,8815012,13936973];Su(p,(oe,Ce,je)=>je>60?15001049:je>43?9210233:je<1.3?14797204:b[m(oe,Ce)],2200,370);let x=my(p,m);wa(1604752,0).scale.setScalar(7);let S=[],E=[],A=[],M=[];for(let oe=0;oe<13400;oe++){let Ce=Fe(-1e3,1e3),je=Fe(-1e3,1e3),Xt=p(Ce,je),St=Fe(2.3,7.8),bn=m(Ce,je);if(Xt<.8||Ne(Ce)<6&&Ne(je)<32||e.some(en=>Math.hypot(Ce-en[1],je-en[2])<15))continue;if(oe%4===0||Xt>56){A.push([Ce,Xt-1,je,St,St*Fe(.5,2.4),St*1.4,7498099,Fe(),Fe(),Fe()]);continue}if(U(Ce*.038)+ie(je*.047)<-.45)continue;S.push([Ce,Xt+St*.5-1,je,St*.117,St*1.5,St*.12,6308666]);let On=[2647644,15633208,2646376,9918105,14772771,14062119,2711368,11689097,12932656][bn];if(oe%3===0||bn===2)for(let en=0;en<3;en++)M.push([Ce,Xt+St*(1+en*.5),je,St*(.81-en*.17),St*1.51,St*(.81-en*.17),2381138]);else for(let en=0;en<3;en++)E.push([Ce+ie(en*2)*St*.37,Xt+St*(1.55-.24*en),je+U(en*2)*St*.37,St*.76,St*.65,St*.82,en==1?16759380:On,0,Ce,.23])}for(let[oe,Ce]of[[Le,S],[tt,E],[Rt,M],[tt,A]]){let je=new Map;for(let Xt of Ce){let St=Math.floor(Xt[0]/(gt?88:220))*100+Math.floor(Xt[2]/(gt?88:220));je.has(St)||je.set(St,[]),je.get(St).push(Xt)}for(let Xt of je.values()){let St=_e(ne,oe,Xt);gt&&Od(St,205)}}let _=[];for(let oe=0;oe<210;oe++){let Ce=Fe(0,Mt),je=Fe(48,139);_.push([ie(Ce)*1100,0,U(Ce)*1100,je,Fe(100,290),je,12171457,0,Ce,.1])}_e(ne,Rt,_,!1);let T=[];for(let oe=0;oe<70;oe++){let Ce=Fe(-57,57),je=Fe(-60,34);Ne(Ce)>9&&T.push([Ce,p(Ce,je),je,Fe(1,3)])}ls(ne,T,[15896368,11156260,14982199,14111770]),Tu(ne,p,(oe,Ce)=>Ne(oe+U(Ce*.13)*2)>1.7,41e3);let C=[],R=2696502;for(let oe=0;oe<26;oe++){let Ce=se();for(let je of[-1,1])V(Ce,tt,R,je*.65,0,0,.78,.053,.19);C.push(Ce)}let P=Zs(1200),k=V(ne,new Zi(60,40,24),16772548,-132,114,-376,1,1,1,!0),O=it(ne,0,0,0,75);O.rotation.z=.5,O.rotation.x=1.18;let G=se(),N=Dn(G,0,4,0),D=[];for(let oe=0;oe<8;oe++){let Ce=oe*Mt/8;V(G,Le,5784633,ie(Ce)*6,1,U(Ce)*6,.53,3,.53);let je=V(G,Le,16770967,ie(Ce)*6,2.6,U(Ce)*6,.57,.1,.57,!0);D.push(je)}it(G,0,.22,0,6).rotation.x=ye*.5;let H=V(G,Le,new yt({color:16772509,transparent:!0,opacity:.16,depthWrite:!1}),0,52,0,.46,104,.46),Z=V(ne,we,16777147,0,0,0,.33,.33,.33,!0),J=it(ne,0,0,0,1);J.rotation.x=ye/2;let q=["Call home","Track scent","Leap","Ride thermals","Burrow","Break stone","Night sight","Call pack","Illuminate","Bound","Dive","Stalk"],j=[7,13,18,37,11,10,23,19,12,17,41,21];for(let[,oe,,,Ce]of Po)q.push(q[oe]),j.push(Ce);let le=Array.from({length:18},()=>V(ne,tt,16772025,0,0,0,.12,.09,.32,!0));function W(oe,Ce,je,Xt=1){let St={id:oe,x:Ce,z:je,offset:Fe(0,Mt),model:null,scale:Xt};return d.push(St),St}for(let oe of e)oe[0]&&W(oe[0],oe[0]===1?0:oe[1]+8,oe[0]===1?-6:oe[2]+3);for(let oe=0;oe<720;oe++)W(1+oe%11,Fe(-966,966),Fe(-966,966));for(let[oe,Ce,je]of[[2,8,-16],[3,-16,-30],[4,11,5],[7,-24,21],[10,19,-41],[8,-8,23]])W(oe,Ce,je);let K=new Map;function Y(oe){oe.model&&(oe.model.visible=!1,oe.label.enabled=!1,oe.label.el.hidden=!0,(K.get(oe.id)||K.set(oe.id,[]).get(oe.id)).push([oe.model,oe.label]),oe.model=null)}function Q(oe){let Ce=K.get(oe.id)?.pop();Ce?([oe.model,oe.label]=Ce,oe.model.visible=!0):(oe.model=Pr(oe.id),ne.add(oe.model),oe.label=pn(oe.model,rs[oe.id],null,v(oe.id)?1.12:2.54,52)),oe.label.fn=()=>Oe(oe),oe.label.el.onclick=oe.label.fn}function ge(oe){o&&(o.visible=!1),Se[oe]||(Se[oe]=Pr(oe),ne.add(Se[oe])),o=Se[oe],o.visible=!0,r=oe,c=v(oe)?oe===8?2:8:0,l=0,f=0}let Se=[];ge(0);let Te=e[lt(0,n-1)];F.set(n?Te[1]:0,0,n?Te[2]+5:3),F.y=y(F.x,F.z),Ft=-.14;let L=[],X=[],re=[],ue=[15259820,11565656,7557471,5735813,13745041];for(let[oe,Ce,je]of e){let Xt=y(Ce,je);if(oe!==0){for(let St=0;St<10;St++){let bn=St*2.3999,On=Ce+ie(bn)*(17+3*St),en=je+U(bn)*(17+3*St),Sn=3+(St*17+oe*5)%16,ii=y(On,en),si=.64+.25*(oe%3);if([1,4,7].includes(oe)){re.push([On,ii,en,2,Sn*.26,2,5065027,0,bn,.3]);continue}L.push([On,ii+Sn*.47,en,si,Sn,si,ue[oe%5]]),X.push([On,ii+Sn*.9,en,si+.15,.28,si+.15,16768900])}if([2,3,5,8,10].includes(oe))for(let St=0;St<4;St++){let bn=it(ne,Ce,Xt+5+oe*.7,je-St*4,10+St*1.75,[16770961,8716268,16747607][oe%3]);bn.rotation.x=St*.11,bn.rotation.y=oe*.46}}}_e(ne,Le,L),_e(ne,Le,X,!1,new yt),_e(ne,tt,re);let xe=Zs(850,16767592,.15),De=[],me=[],Ae=[];for(let oe=0;oe<9;oe++){let Ce=(oe%3-1)*648+124,je=(Math.floor(oe/3)-1)*648-121,Xt=y(Ce,je),St=Dn(ne,Ce,Xt+9,je,9437166);St.scale.setScalar(3.5);let bn=[],On={stone:St,id:oe};De.push(On);for(let en=0;en<9;en++){let Sn=en*2.4,ii=Fe(15,50),si=Ce+ii*ie(Sn),bt=je+ii*U(Sn),zt=y(si,bt),Xn=Fe(4,15);Ae.push([si,zt+Xn*.47,bt,5,Xn,5,ue[oe%5],0,Sn]);for(let cs of[-1,1]){let $s=si+cs*2.53*U(Sn),B=bt+cs*2.53*ie(Sn);bn.push([$s,zt+2,B,1.12,1.57,.09,16761433,0,Sn]),Xn>8&&bn.push([$s,zt+5,B,1.6,1.2,.09,16768661,0,Sn])}me.push([si,zt+Xn+1.5,bt,4,5,4,9717809,0,Sn])}On.windows=_e(ne,Ge,bn,!1,new yt),On.windows.visible=!1}_e(ne,Ge,Ae),_e(ne,Rt,me);let Ie=new Set(ce.routes||[]),nt=!1,z=null,I=ce.trial||0,ee=se(),pe=it(ee,0,0,0,3.5,10092529),Ee=Dn(ee,0,0,0,11272142),Me=se(ee),rt=[];for(let oe=0;oe<11;oe++)rt.push(V(Me,tt,8417901,U(oe*2.4)*2,oe%4-1,ie(oe*2.4)*2,1.4,1.9,1.3));let ze=["","Leap through the jade arches.","Fly through the hanging rings. Look up to climb.","Burrow through three root walls.","Break each rock pile at close range.","Use night sight to read the glyphs.","Howl beside the three pack stones.","Light the lost lanterns.","Bound up through the mountain gates.","Dive through the low rings.","Stalk through the three watch posts."];function ot(){if(!n||n>10||I>=3||e[n][0]!==r)return null;let[,oe,Ce]=e[n],je=n*2.16+I*1.67,Xt=[31,54,26][I],St=oe+Xt*U(je),bn=Ce+Xt*ie(je),On=n===2?[10,21,8][I]:n===9?3:2.3;return ae(St,y(St,bn)+On,bn)}function mt(){let oe=ot();if(ee.visible=!!oe,!oe)return;ee.position.copy(oe),pe.lookAt(Re.position),Ee.rotation.y=xt;let Ce=Math.hypot(F.x-oe.x,F.z-oe.z),je=Ne(F.y-oe.y);Me.visible=n===4||n===3,!(Ce>5.8||a||![!1,c>1.1,je<5,f>1.3,h>.4,u>0,h>.45,u>0,c>1.6,je<4,f>.3][n])&&(ce.trial=++I,vt(),He(22+I*3),Ni=.25,Je(I<3?"Memory "+I+" of 3":"Return to the golden circle"),_t())}function Be(){return De.filter(Ce=>!Ie.has(Ce.id)).sort((Ce,je)=>F.distanceTo(Ce.stone.position)-F.distanceTo(je.stone.position))[0]?.stone.position}let Xe=null;function _t(){if(ts=ns=0,Xe)return Xe.face();let oe=e[n];oe?G.position.set(oe[1],y(oe[1],oe[2]),oe[2]):G.visible=!1;let Ce=g.find(Xt=>Xt.id===oe?.[0]&&Xt.label.enabled);if(!nt&&Ce){let Xt=Ce.model.position;et=Math.atan2(F.x-Xt.x,F.z-Xt.z),Ft=ht(Math.atan2(Xt.y-F.y-1,Math.hypot(F.x-Xt.x,F.z-Xt.z)),-.72,.6);return}let je=nt&&Be()||ot()||oe&&G.position;je&&(et=Math.atan2(F.x-je.x,F.z-je.z),Ft=-.14)}_t(),n||(et=0,Ft=-.1);let ut=pt("Lost towns",()=>{nt=!nt,_t()}),Ze=pt("Face trail",()=>{_t(),Ft=-.14}),Ut=pt("Return to human",()=>Oe(null));Ze.dataset&&(Ze.dataset.key="F",Ut.dataset.key="H",ut.dataset.key="T");let $=i?null:Ly(De,Ie,t,y,()=>{nt=Ie.size<9,_t()});function Oe(oe){$?.active||a||Ye||oe&&(!oe.model||oe.id===r||oe.model.position.distanceTo(F)>48)||!oe&&!r||(yu(!0),a={b:oe,from:F.clone(),to:oe?oe.model.position.clone():F.clone().setY(y(F.x,F.z)),u:0,dir:et},He(19),He(26),h=0)}function We(){if($?.active)return $.listen();if(a)return;h=1,He(16),f=3;let oe=Ss(r);if([2,4,9].includes(oe)&&(l=oe===9?20:13),oe===3&&!i&&(c=Jt(125,c+9)),oe===10&&(c=1),(oe===6||oe===8)&&(u=18),oe===7&&d.length<1260&&W(7,F.x+U(-et)*10,F.z-ie(et)*10),i)return;let Ce=e[n];if(Ce)if(r===Ce[0]&&Math.hypot(F.x-Ce[1],F.z-Ce[2])<16){if(n>0&&n<11&&I<3){_t();return}ce.trial=I=0,n++,ce.step=n,vt(),kt(Ce[3],n===12&&Ie.size===9?"She sings one note. Nine towns sing it back. By morning every window in the valley burns gold.":Ce[5],G.position.clone().add(ae(0,3,0)),5.4,9),_t()}else r?Ss(r)===1&&Je("Follow the golden scent."):Je("Click a nearby animal to borrow its body.")}$n("Call home",We),es=oe=>{if(!a){if(oe==="KeyQ"){$?.toggle();return}if($?.active){let Ce=["KeyZ","KeyX","KeyC"].indexOf(oe);Ce>=0&&$.play(Ce);return}oe==="KeyB"&&Qt?.attack(),oe==="KeyT"&&!i&&ut.onclick(),oe==="KeyC"&&Xe&&Xe.call(),oe==="KeyH"&&Oe(null),oe==="KeyF"&&_t()}},jn=()=>"<p>Click a nearby animal or its name. Walk to the gold circle in the indicated form and use its ability. Hold Shift to sprint. Fly with W and steer by looking up or down. F faces the trail. H returns you to human form.</p>"+(Mi?.log()||"")+(Qt?.log()||"")+zi("Field guide    "+s.size+" of "+(rs.length-1),rs.slice(1).map((oe,Ce)=>oe+". "+q[Ce+1]),oe=>s.has(oe+1))+zi("Lost towns    "+Ie.size+" of 9",t.map((oe,Ce)=>oe+(Ie.has(Ce)?". "+wo[Ce][2]:"")),oe=>Ie.has(oe))+zi("The lost voice",e.map((oe,Ce)=>oe[3]+(n>Ce?". "+oe[5]:"")),oe=>oe<n);let at=0,ke=Bn();ke.scale.setScalar(.96);let Pe=se(ne,0,y(0,0),0),ft=se(Pe,7,0,9);ls(ft,[[0,0,0,3.6]],[15907648,15494433,13320497]),ke.position.set(2,y(2,0),0);let Lt=new Ui(16764280,0,14);ne.add(Lt);let fn=Py(y),Qt=i?null:ry(y,W,t),Hi=i?null:Nx(y),Mi=i?null:oy(p);i&&(Ze.hidden=ut.hidden=!0,Xe=Cy(i,y,W,G,v,q)),ni=oe=>{if($?.active){$.tick(oe);return}de("h1").textContent="Soulshift";let Ce=st,je=e[n],Xt=Vi(),St=Xt.length()>.05;if(Ce>=at&&!a){at=Ce+.38;let bt=d.filter(zt=>Math.hypot(F.x-zt.x,F.z-zt.z)<99).sort((zt,Xn)=>Math.hypot(F.x-zt.x,F.z-zt.z)-Math.hypot(F.x-Xn.x,F.z-Xn.z)).slice(0,14);g.forEach(zt=>{bt.includes(zt)||Y(zt)}),g=bt;for(let zt of g)zt.model||Q(zt)}for(let bt of g){let zt=bt.model,Xn=bt.offset+Ce*(v(bt.id)?.44:.25),cs=bt.id===1?1.15:4,$s=bt.x+ie(Xn)*cs,B=bt.z+U(Xn)*cs;zt.position.set($s,y($s,B)+(v(bt.id)?(bt.id===8?1.4:4)+U(Xn*3):0),B),zt.rotation.y=ye-Xn,zt.tick(Ce+bt.offset,!0),bt.label.priority=bt.id===(Xe?.species||je?.[0]),bt.label.enabled=!a&&bt.id!==r&&zt.position.distanceTo(F)<43}if(f=lt(0,f-oe),h=lt(0,h-oe*.8),u=lt(0,u-oe),!a){let bt=un.ShiftLeft||f>0&&[4,5,7,10,11].includes(Ss(r));F.addScaledVector(Xt,j[r]*oe*(bt?1.65:1)),F.x=ht(F.x,-994,994),F.z=ht(F.z,-994,994),v(r)?St&&(c=ht(c+oe*j[r]*U(Ft+.12),1.15,125)):(l-=32*oe,c=lt(0,c+l*oe),c||(l=0)),F.y=Vt(F.y,y(F.x,F.z)+c,1-Wt(-oe*15))}if(ne.userData.airborne=c>.25||!!a,Mi?.tick(Ce,r,!!a),Hi?.(oe,r,a),mt(),x(),xe.position.copy(G.position),xe.rotation.y=.09*Ce,$)$.check();else for(let bt of De)bt.stone.visible=!1;let bn=je?Math.hypot(je[1]-F.x,je[2]-F.z):0;o.position.copy(F),o.rotation.y=et,o.tick(Ce,St),Ss(r)===4&&f>2&&(o.position.y-=.48),Ss(r)===11&&(o.scale.y=o.scale.x*(f>0?.68:1));let On=ae(0,0,-1).applyEuler(new An(Ft,et,0,"YXZ")),en=F.clone().add(ae(0,v(r)?.5:1.46,0)),Sn=en.clone().addScaledVector(On,(v(r)?-8:-5.8)*Lr);if(Sn.addScaledVector(ae(ie(et),0,-U(et)),.98),Sn.y=lt(Sn.y+.65,y(Sn.x,Sn.z)+1.1),Re.position.copy(Sn),Re.lookAt(en.clone().addScaledVector(On,6)),ke.visible=n>=11,ke.visible&&(ke.tick(Ce,!1),ke.rotation.y=Math.atan2(ke.position.x-F.x,ke.position.z-F.z)),Z.visible=!!a,Lt.intensity=a?24:Ss(r)===8?14:0,Lt.position.copy(en),a){let bt=a;if(bt.u=ht(bt.u+oe/1.36),bt.b&&bt.to.copy(bt.b.model.position),fn(bt,On,Z,Lt,v(bt.b?.id)),bt.u===1){yu(!1);let zt=bt.b?.id||0;ge(zt),F.copy(bt.to),zt&&(s.add(zt),Y(bt.b),g=g.filter(Xn=>Xn!==bt.b),d.splice(d.indexOf(bt.b),1),W(zt,bt.b.x+5,bt.b.z-4)),i||(ce.animals=[...s],vt()),a=null,He(31),o.position.copy(F),Je(rs[zt])}}J.visible=h>0,J.position.copy(F),J.position.y+=.55,J.scale.setScalar(.25+(1-h)*21);let ii=u?1:.5-.5*ie(Ce*.019);jt.material.uniforms.night.value=ii,jt.material.uniforms.high.value.set(4162973).lerp(Pn(529484),ii),ne.fog.color.set(16764575).lerp(Pn(5592962),ii),jt.material.uniforms.low.value.copy(ne.fog.color),Tr.intensity=1.54-ii*.81,Nt.intensity=2.33-ii*1.83,Nt.target.position.copy(F),Nt.target.updateMatrixWorld(),Nt.position.copy(F).add(ae(26,24,-50)),k.position.copy(F).add(ae(-132,114,-376)),O.position.copy(k.position),P.position.copy(F),P.rotation.y=Ce*.06,C.forEach((bt,zt)=>{bt.position.set(59*U(Ce*.13+zt*.032),35+zt*.4,60*ie(Ce*.13+zt*.032)-56+zt),bt.rotation.y=Ce*.13,bt.children.forEach((Xn,cs)=>Xn.rotation.z=(cs?1:-1)*U(Ce*5+zt)*.49)}),N.rotation.y=Ce,N.position.y=4+U(Ce),H.material.opacity=.13+.07*U(Ce*2);for(let bt=0;bt<le.length;bt++){let zt=le[bt];zt.visible=!!je&&([1,6,8].includes(Ss(r))||bn<35),zt.visible&&(zt.position.lerpVectors(F,G.position,(bt+.5)/19),zt.position.y=y(zt.position.x,zt.position.z)+.51+.16*U(bt+Ce*3),zt.rotation.y=et)}if(wn.textContent=q[r],wn.hidden=!r&&(!!i||n!==11),Ut.hidden=!r,Xe){le.forEach(bt=>bt.visible=!1),Xe.tick(oe,r,a,h,c,Ut);return}Ze.hidden=!je&&!nt,ut.hidden=Ie.size>=9,ut.textContent=nt?"Story":"Lost towns",de("#chapter").textContent=t[m(F.x,F.z)],ln(rs[r]),Gt(je?r!==je[0]?je[0]?"Find a "+rs[je[0]].toLowerCase()+" near "+je[3]+". Click it to change bodies.":"Return to human form at the home tree.":bn<16?"Use "+je[4]+" inside the circle.":"Reach "+je[3]+" as a "+rs[r].toLowerCase()+".":"Your sister is home. Explore the valley."),on(je?je[3]+"   "+pi(G.position):s.size+" species discovered");let si=ot();si&&(Gt(ze[n]),on("Memory "+(I+1)+" of 3    "+pi(si)+(n===2?"    "+Math.round(si.y-F.y)+" m vertical":""))),nt&&Be()&&(Gt("Find the blue ember and listen to the town\u2019s song."),on(Ie.size+" of 9 towns    "+pi(Be())),G.visible=!1,le.forEach(bt=>bt.visible=!1)),$.nearby&&!a&&(Gt("Listen to the lanterns to bring the town back to life."),on(wo[$.nearby.id][0])),Qt?.tick(oe,r,!!a)}}function oy(i){let e=se(),t=Cn(17023),n=[],s=[],r=[],o=[],a=[],c=[],l=[],h=[],u=[],f=[],d=[9969171,13248274,15550738,16741401,16756267];function g(G,N){let D=5.945945945945946,H=Math.floor(G/D)*D,Z=Math.floor(N/D)*D,J=(G-H)/D,q=(N-Z)/D,j=i(H+D,Z),le=i(H,Z+D);return J+q<1?(1-J-q)*i(H,Z)+J*j+q*le:(J+q-1)*i(H+D,Z+D)+(1-q)*j+(1-J)*le}let v=G=>-.8*U(G*.2+1.6)+$e(15,35,-G)*8,m=ae(0,1,0),p=new Kn,y=new An;function b(G,N,D,H){let Z=N.clone().sub(G),J=G.clone().lerp(N,.5);p.setFromUnitVectors(m,Z.clone().normalize()),y.setFromQuaternion(p),f.push([J.x,J.y,J.z,D,Z.length()+.4*D,D,H,y.x,y.y,y.z])}for(let[G,N,D]of[[-4.9,3.1,9.2],[6.6,2.4,10.3],[-8.4,-6,11],[7.6,-9,7.2],[-9,-16,8],[10,-21,12],[-4.4,-26,8.7],[14,-33,10],[3,-41,9]]){let H=Math.sign(G),Z=ae(G,g(G,N)-.24,N),J=Z.clone().add(ae(-H*.42,.27*D,.34)),q=J.clone().add(ae(H*.65,D*.22,-.16));b(Z,J,D*.093,5452330),b(J,q,D*.067,4533545);for(let j=0;j<(gt?3:8);j++){let le=Mt*j/8,W=G+U(le)*(1.2+t(1.3)),K=N+ie(le)*(1.2+t(1.3));b(Z.clone().add(ae(0,.9,0)),ae(W,g(W,K)-.12,K),.35,4335135)}for(let j=0;j<(gt?4:9);j++){let le=2.4*j+t(.35),W=D*(.13+t(.28)),K=q.clone().add(ae(U(le)*W*.69,D*(.1+t(.18)),ie(le)*W*.67)),Y=K.clone().add(ae(U(le+.42)*W*.64,D*(.08+t(.15)),ie(le+.42)*W*.64));b(q,K,D*.043,4860707),b(K,Y,D*.023,6043684);let Q=D*(.17+t(.084)),ge=d[Math.floor(t(4))];if(h.push([Y.x,Y.y,Y.z,Q,Q*.42,Q*.9,ge,.2,le,.1]),!gt)for(let Se=0;Se<5;Se++){let Te=Se*2.4+t(.5),L=Y.clone().add(ae(U(Te)*Q*.86,(t(1)-.52)*Q*.62,ie(Te)*Q*.84));b(K,L,D*.009,6173991),h.push([L.x,L.y,L.z,.46*Q,.21*Q,.51*Q,ge,.35,Te,.18]);for(let X=0;X<33;X++){let re=t(Mt),ue=.19+t(.31),xe=Q*(.3+t(.37));u.push([L.x+xe*U(re),L.y+Q*(t(.68)-.42),L.z+xe*ie(re),ue,ue,ue,d[Math.floor(t(5))],t(1.4)-.7,re,t(1.5)-.75])}}}}let x=[[0,-1.9,1],[v(-18),-18,-1],[v(-30),-30,1]],w=[];for(let G=0;G<x.length;G++){let[N,D,H]=x[G],Z=g(N,D),J=Z+4.85;for(let Q of[-1,1]){let ge=N+Q*3.54;n.push([ge,Z+2.3,D,.29,6.25,.29,11283479,0,0,Q*.041]);for(let[L,X,re,ue]of[[.18,.51,.96,3355448],[.76,.38,.26,4732728],[4.05,.36,.38,4138275],[4.63,.46,.18,2563617]])n.push([ge-Q*(L-2.3)*.041,Z+L,D,X,re,X,ue]),r.push([ge-Q*(L-2.3)*.041,Z+L+re*.5,D,X+.015,.073,X+.015,16760681]);o.push([ge,J-.08,D,1.09,.21,1.52,7348241],[ge,J-.27,D,.78,.19,1.15,11616537]);for(let L=0;L<3;L++)o.push([ge,J-.43-L*.125,D,.69-L*.11,.135,.89-L*.15,6237215]);let Se=N+Q*4.85,Te=g(Se,D+.6);s.push([Se,Te+.22,D+.6,.88,.59,.88,7694680],[Se,Te+.88,D+.6,.43,.98,.43,9337446],[Se,Te+1.32,D+.6,.96,.19,.96,5656666]),c.push([Se,Te+1.69,D+.6,.53,.6,.53,16757597]);for(let L of[-.31,.31])for(let X of[-.31,.31])o.push([Se+L,Te+1.69,D+.6+X,.074,.65,.074,5253400]);for(let L=0;L<4;L++)l.push([Se,Te+2.06+L*.1,D+.6,1.16-.22*L,.11,1.16-.22*L,3883335]);r.push([Se,Te+2.51,D+.6,.135,.17,.135,13275467])}o.push([N,J-.86,D,8.73,.26,.27,12137229],[N,J+.09,D,9.45,.44,.64,10169108],[N,J-.42,D,.76,1.02,.39,3482154]);for(let Q=-10;Q<=10;Q++){let ge=Q*.485,Se=.35+.53*(Q/10)**4,Te=.43*(Q/10)**3;l.push([N+ge,J+Se+.14,D,.56,.28,1.11,2369844,0,0,Te]),o.push([N+ge,J+Se-.046,D,.56,.13,.96,7873822,0,0,Te]),gt||r.push([N+ge,J+Se+.15,D+.56,.05,.095,.045,15050326])}for(let Q=-10;Q<=10;Q++){let ge=Q*.31,Se=J-1.63+.52*(Q/10)**2;o.push([N+ge,Se,D+.25,.34,.064,.064,16762744,0,0,.32*Q/10]),Q%2===0&&a.push([N+ge,Se-.24,D+.25,.11,.46,.02,Q%4===0?16772031:12399136,.19,0,.1*U(Q)])}let q=N+H*2.39;o.push([q,Z+3.12,D+.4,.06,1.66,.06,14787694]);let j=se(e,q,Z+.18,D+.4),le=se(j,0,2.47,0),W=new gn({color:13931591,metalness:.52,roughness:.34});V(le,new Ln(.17,.41,.63,gt?6:18),W,0,-.23,0),V(le,Le,W,0,-.55,0,.45,.095,.45);let K=V(le,tt,new yt({color:16764800}),0,-.72,0,.155),Y=Ue(le,14101532,0,-1.07,0,.15,.61,.048);w.push({station:j,bell:le,soul:K,sash:Y})}for(let G=0;G<(gt?26:68);G++){let N=6-G*(gt?1.52:.7),H=v(N)+t(.33)-.165,Z=.22*ie(N*.2)+t(.19),J=gt?1:2+G%2;for(let q=0;q<J;q++){let j=H+((q+.5)/J-.5)*2.37;s.push([j,g(j,N)-.105,N+t(.07),2.26/J,.25,gt?1.42:.64,[10064251,8419701,7698026,6709841][(q+G)%4],0,Z*.47,t(.06)-.03])}}an(_e(e,Le,n),"wood",2,3),an(_e(e,Ge,o),"wood",2,1),an(_e(e,Ge,l),"slate",1,1),an(_e(e,Le,r),"bronze",2,1),an(_e(e,Ge,s,!1),"slate",1,1),an(_e(e,Ge,a,!1),"cloth",1,1),an(_e(e,new Ln(.58,1,1,gt?4:7),f),"wood",2,2);let S=_e(e,Ge,c,!1,new yt);S.material.color.multiplyScalar(2.7),_e(e,tt,h,!0,new ui({flatShading:!0}));let E;if(!gt){let G=new cn,N=[];for(let q=-2;q<=2;q++){let j=q*.75,le=.63-Ne(q)*.11,W=(K,Y,Q)=>[U(K)*Y,Q,ie(K)*Y];N.push(0,0,-.23,...W(j-.49,le*.55,.07),...W(j,le,.01),0,0,-.23,...W(j,le,.01),...W(j+.49,le*.55,.07))}G.setAttribute("position",new Bt(N,3)),G.computeVertexNormals();let D=new ui({side:xn,emissive:5575944});D.onBeforeCompile=q=>{q.uniforms.season=Cs,q.vertexShader=`uniform float season;
`+q.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 root=instanceMatrix[3].xyz;
      transformed.y+=.34*sin(season*2.+root.x*1.3+root.z)*(position.z+.23);
      transformed.x+=.23*sin(season*.78+root.y+root.z*.47);`)},Ys(e,G,u,D,45);let H=[];for(let q=0;q<1730;q++){let j=6-t(40),le=v(j)+(t(2)-1)*5,W=.086+t(.19);H.push([le,g(le,j)+(Ne(le-v(j))<1.27?.06:.025),j,W,W,W,d[q%5],t(.23),t(Mt),t(.24)])}Ys(e,G,H,new ui({side:xn}),24);let Z=new ui({side:xn,emissive:6890002});Z.onBeforeCompile=q=>{q.uniforms.season=Cs,q.vertexShader=`uniform float season;
`+q.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 root=instanceMatrix[3].xyz;
      float drift=season*(.7+.4*fract(root.x)) + root.y;
      float h=mod(drift,6.);
      float a=2.*drift+root.x;
      transformed*=smoothstep(0.,.4,h)*(1.-smoothstep(5.55,6.,h));
      transformed.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*transformed.xy;
      transformed+=vec3(.69*sin(a*.72)+.34*h,6.-h,.35*cos(a)) / instanceMatrix[0][0];`)};let J=[];for(let q=0;q<186;q++){let j=t(20)-10,le=5-t(31),W=.076+t(.125);J.push([j,g(j,le)+t(.6),le,W,W,W,d[q%5]])}E=_e(e,G,J,!1,Z),E.computeBoundingSphere(),E.boundingSphere.radius+=8}let A=["When we were small, I rang this bell to tell her I was lost.","She answered from the old gate. Two notes meant stay where you are.","The stag knew both notes. It always led us home."],M=["Ring the first bell","Ring the second bell","Ring the third bell"],_=["Return to human form to pull this cord.","Only a fox can hear this bell.","Touch the last bell with a stag\u2019s antlers."],T=[19,26,31],C=0,R=!1,P=G=>!!(ce.gateSong&1<<G),k=[-20,-20,-20],O=-1;for(let[G,{station:N}]of w.entries()){let D=pn(N,M[G],()=>{if(Ye||R)return;if(F.distanceTo(N.position)>8)return Je("Move closer to the bell.");if(!P(G)&&C!==G)return Je(_[G]);if(k[G]=st,He(T[G],4),He(T[G]+12,1.4),P(G))return;ce.gateSong=(ce.gateSong||0)|1<<G;let H=ce.gateSong===7;H&&(ce.hunt.amber+=2),vt(),H?kt("The way home","Two notes drift back from the mountains. She heard me. Two amber beads fall from the cord.",N.position.clone().add(ae(0,2,0)),5,3):Je(A[G])},2.95,18);D.el.className="tag bell",D.enabled=!1,w[G].label=D}return{log:()=>"<h3>The way home</h3><p>Follow the stone path through three red gates. Ring the bells as a human, a fox and a stag. The last note releases two amber beads.</p>"+A.map((G,N)=>P(N)?"<p>"+G+"</p>":"").join(""),tick(G,N,D){if(C=N,R=D,e.visible=Math.hypot(F.x,F.z+13)<(gt?90:260),E&&(E.visible=mi.level<2),O!==(ce.gateSong||0)){O=ce.gateSong||0;for(let H=0;H<6;H++)S.setColorAt(H,Pn(P(H>>1)?6422478:16757597));S.instanceColor.needsUpdate=!0,w.forEach(({label:H},Z)=>{H.el.textContent=P(Z)?"Play the note":M[Z]})}for(let[H,{station:Z,bell:J,sash:q,soul:j,label:le}]of w.entries()){le.enabled=!D&&F.distanceTo(Z.position)<9;let W=G-k[H];J.rotation.z=.045*U(G*1.8+H)+.72*U(W*8)*Wt(-W*1.65),q.rotation.x=.23*U(G*3+H),j.material.color.set(P(H)?7274461:16759891).multiplyScalar(2+Wt(-W)*6)}}}}function ay(i,e,t,n,s){let r=[[1,1,15,"Read the flood letter","The water reached the tower from below. Someone had sealed the old river."],[0,-12,5,"Excavate the buried spring","In the dry sand a stone wheel still turns."],[1,-5,-13,"Open the temple sluice","The river wakes under the market. A seed drifts to the shore."],[2,7,10,"Gather the last acorn","The tree bears a copper tag. It carries your name."],[0,13,-17,"Plant the acorn before the city","Roots grip the cliff where the east wall will stand."],[2,13,-17,"Climb the memory tree","From its crown you see a roof above the coming flood."],[3,0,-24,"Salvage the brass bell","A family of swifts is nesting in the bell."],[1,0,-9,"Warn the people","The bell rings three thousand years early. Lanterns climb the hill."],[3,-21,16,"Count the survivors","Everyone escaped except the keeper of the clock."],[0,-23,-17,"Uncover the keeper\u2019s sundial","A shadow points north, even at noon."],[2,3,-30,"Follow the shadow","The keeper carved a choice into the bark. One city or a living sea."],[1,0,-12,"Return to the sluice","The river is yours to name."]],o=ce.step||0,a=Dn(ne,0,0,0),c=se(),l=ce.anchor,h=se(),u=[],f=1,d=!1;ls(h,[[13,i(13,-17),-17,2.6]],[16756003,13457450,16767091]);for(let w=0;w<60;w++)u.push(V(ne,tt,16769179,Fe(-24,24),Fe(6,13),Fe(10,29),.17,.26,.17,!0));let g=pn(a,"",p,1.65,15);function v(){let w=r[o];w&&(et=Math.atan2(F.x-w[1],F.z-w[2])),Ft=-.15}function m(w,S){ce.ending=w,vt(),ce.orchard===6&&w!=="The orchard republic"&&(ce.ending="The living archive",vt(),w=ce.ending,S="The hive floats the archive above the water. At dawn the swifts return to the roof."),Wn.value=ce.ending==="The high city"?333:1e3,kt(w,S,a.position.clone(),6),wn.hidden=y.hidden=!0}function p(){if(x.use(f)||ce.ending)return;if(o===r.length){m("The high city","You divert the river. The archive survives. The swifts never return.");return}if(!d){v();return}let w=r[o];if(f!==w[0])return Je("Move time to "+s[w[0]]);if(o===5&&!l)return Je("Pin the oak in Wildwood before the flood.");ce.step=++o,vt(),He(26),[1,3,5,6,8,11,12].includes(o)?kt(w[3],w[4],a.position.clone(),4.7):Je(w[4]),v()}$n("Face the trail",p);let y=pt("Pin oak",()=>{if(o===r.length)return m("The floating city","You leave the gates open. The city sails on the branches of a tree you planted.");o===5&&f===2&&d&&(ce.anchor=l=!0,vt(),Je("This tree will survive the flood."))}),b=pt("Found the orchard republic",()=>{o!==r.length||ce.ending||!(ce.basin?.groves>=4&&ce.basin?.villages>=2)||m("The orchard republic","The water stops below the school steps. The orchard keepers carry the books home by hand. The last ferry becomes a market stall.")}),x=Dy(i,e,s);if(jn=()=>zi("River bees",Sr.map((w,S)=>S<(ce.orchard||0)?w[4]:w[3]),w=>w<(ce.orchard||0))+zi("Letters from the flood",r.map((w,S)=>s[w[0]]+"    "+w[3]+(S<o?". "+w[4]:"")),w=>w<o),o){let w=r[o-1];F.set(w[1],0,w[2]+4),Wn.value=w[0]*333,v()}return(w,S)=>{f=Math.round(w);let E=r[o];if(h.visible=o>=5,h.scale.y=l?1:lt(.02,$e(0,2,w)),u.forEach((C,R)=>{C.visible=o>=8,C.position.y=8+U(xt*.6+R)*2+R%9}),y.hidden=!(o===5&&d&&f===2&&!l||!E&&!ce.ending),b.hidden=!!E||!!ce.ending||!(ce.basin?.groves>=4&&ce.basin?.villages>=2),x.tick(f)){b.hidden=!0,y.hidden=g.enabled=a.visible=!1;return}if(!E){a.visible=g.enabled=!1,Gt(ce.ending||"Choose what survives when the water returns."),ln("The keeper\u2019s choice"),on("12 of 12    "+s[f]),wn.hidden=!!ce.ending,wn.textContent="Save the archive",y.textContent="Let the river run";return}let[A,M,_,T]=E;a.position.set(M,lt(i(M,_),e.position.y)+1.7+.23*U(xt*2),_),a.rotation.y=xt,d=Math.hypot(M-F.x,_-F.z)<6,g.enabled=a.visible=A===f,g.el.textContent=d?T:"Approach",wn.textContent=d?A===f?T:"Find "+s[A]:"Face the trail",ln(s[f]+"    "+Math.round(-5e3+w*3e3).toLocaleString("en-US")+" yr"),Gt(T+". "+(f===A?"Approach the gold marker.":"Move time to "+s[A]+".")),on(pi(a.position)+"    "+o+" of 12    "+(o>=7?"Brass bell":l?"Oak pinned":o>=4?"Acorn":"Flood letter"))}}function ly(i,e,t){let n=ce.step||0,s=[0,1,1,2,3,3,4,2,1,4,0,0],r=["We stopped receiving weather reports before the stars went dark.","The mine is intact. Someone stripped its transmitter.","A child has scratched the frequency into a window.","The signal points to a hospital ship trapped in orbit.","The hull is cold. The flight recorder still has power.","A voice says, \u201CDo not bring us home until you find the cure.\u201D","A violet lichen grows on the sunless side of Rose.","The greenhouses can grow enough for all five colonies.","The furnace lights. The first capsules leave the surface.","The ship has answered. Two hundred heartbeats.","There is one last cable under the old observatory.","The radio fills with voices. For the first time in years, nobody is alone."],o=se(),a=Dn(o,0,3,0),c=V(o,Le,11828555,0,1,0,.23,2,.23),l=pn(a,"Tune",E,1.6,18),h=!1,u=0,f=0,d=0,g=!1,v=0,m=0,p=ae(),y=!1;for(let A=0;A<3;A++)it(o,0,3,0,1.4+A*.23,16763779).rotation.x=ye/2;let b=Fy(i,e),x=()=>["deep","duet"].includes(ce.deep?.fate)?.7:.43,w=()=>(ce.fleet?.jobs.length||0)>(ce.crewUsed||0),S=!1;function E(){if(S||n>=12||y)return;if(u!==s[n])return t(s[n]);if(f>.28){h=!h;return}let A=w();if(A&&(ce.crewUsed=(ce.crewUsed||0)+1,v=3),!g&&!A){g=!0,v=0,m=0;return}if(A||Ne(U(m))<x()?(v++,He(17+v*4),m=ye*.5):(Je("Wait for the center"),v=lt(0,v-1)),v>=1+Math.floor(n/4)){let _=n++;g=!1,h=!1,ce.step=n,vt(),kt(e[u][5]+"    Transmission "+(_+1),_===11&&ce.signals?.length===5?"Five rescue ships turn toward home. A gardener finally hears his daughter sing.":r[_],a.getWorldPosition(ae()),4.6,3)}}return $n("Approach",E),jn=()=>"<p>Walk around the planet or use Follow bearing. Start tuning beside the station. Pulse when the cursor crosses the middle of the dial. Later transmitters need consecutive pulses.</p>"+zi("Passengers",e0.map((A,M)=>ce.signals?.includes(M)?A:e[M][5]),A=>ce.signals?.includes(A))+zi("Radio log",r.map((A,M)=>M<n?A:e[s[M]][5]),A=>A<n),(A,M,_,T,C)=>{y=!!C,u=M;let R=s[n];if(o.visible=l.enabled=!1,de("#tuner").hidden=!0,S=b(A,u,y),S){h=g=!1;return}if(wn.hidden=!1,R===void 0){Gt("Radio link restored. Explore the five colonies."),on("12 of 12"),ln(e[u][5]),wn.hidden=!0;return}if(y||R!==u){g=h=!1,Gt("Take the signal to "+e[R][5]+"."),on(n+" of 12"),wn.textContent="Fall to "+e[R][5],ln(y?"Free fall":e[u][5]);return}let P=ae(U(n*2.74+.4),ie(n*1.82+.8),-ie(n*2.12)).normalize();if(f=_.angleTo(P),p.copy(P).projectOnPlane(_).normalize(),f<.23&&(h=!1),h&&A>0){let O=_.clone().applyAxisAngle(_.clone().cross(p).normalize(),Jt(A*.48,f));_.copy(O),T.copy(P).projectOnPlane(_).normalize(),F.copy(i[R].position).addScaledVector(_,e[R][3]+1.7)}o.visible=!0,o.position.copy(i[R].position).addScaledVector(P,e[R][3]),o.quaternion.setFromUnitVectors(ae(0,1,0),P),a.rotation.y=xt,l.enabled=f<.28,f>.28&&(g=!1);let k=Math.atan2(p.dot(T.clone().cross(_)),p.dot(T));wn.textContent=w()&&f<.28?"Call crew":g?"Pulse":f<.28?"Tune transmitter":h?"Stop":"Follow bearing",on(e[R][5]+"    "+n+" of 12    "+Math.ceil(f*e[R][3])+" m"),g?(m+=A*(1.63+n*.09),t0(U(m),0,x()),ln("Pulses    "+v+" of "+(1+Math.floor(n/4))),Gt(Ne(U(m))<x()?"Pulse now!":"Wait for the center.")):(Gt(w()&&f<.28?"Call a rescued crew to tune this station.":"Reach the transmitter or pilot the skiff to rescue a crew."),ln(f<.28?"Signal locked":Ne(k)<.36?"\u2191 Straight ahead":k>0?"\u21BB Turn right":"\u21BA Turn left"))}}function cy(i,e){let t=[["A lens for the blind","Dew","Ice","Lens",[1,2,3,0],"Through the lens, a tiny city appears in the ash."],["A fire that can travel","Cinder","Coal","Lantern",[3,2,1,0],"Light returns to the glassmaker\u2019s desk. A moth circles it."],["A tree that remembers","Pip","Sprout","Frost pine",[1,3,2,0],"A tree grows a branch for each winter he spent alone."],["A shell for the sun","Quartz","Glass","Cradle",[2,3,1,0],"The shell opens. It is just big enough for a star."],["A new constellation","Star","Blue star","Living sun",[4,2,1,0],"The old man was building a morning. Now you can finish it."]],n=ce.step||0,s=ce.craft||0,r=[],o=0;for(let[y,b]of i.entries()){let x=Dn(b,0,2,-2.8,[16760688,10221468,12053759,16745305,16769186][y]);x.scale.setScalar(.56),r.push({pedestal:x,t:pn(x,"Work",h,.04)})}let a=0,c=!1;function l(){Zt||c||g.active||s===3||!t[n]||t[n][4][s]!==a||mu(a,n*3+s,()=>h(!0))}function h(y=!1){if(g.active)return;let b=t[n];if(!c){if(a&&a!==b?.[4][s])return mu(a,f(a),null);if(!(!b||a!==b[4][s])){if(s<3&&y!==!0)return l();s++,He(14+s*3),s===4?(n++,s=0,kt(b[0],n===5&&ce.garden===4?"Your grandfather steps out of the night garden. The sun rises for both of you.":b[5],r[a].pedestal.position.clone(),4.6)):Je(b[s]+" acquired"),ce.step=n,ce.craft=s,vt()}}}function u(){let y=t[n];return y?s===0?"Gather "+y[1]:s===3?"Install "+y[3]:"Make "+y[s+1]:"Dawn restored"}function f(y){let b=va.findIndex(w=>w[1]===y),x=va.findIndex((w,S)=>w[1]===y&&(ce.boroughs?.[S]||0)<3);return x<0?b:x}let d=pt("Gather",h),g=Uy(i[0],e),v=pt("Town atlas",()=>{Ir(),de("#courseList")?.scrollIntoView?.({block:"start"})});jn=()=>"<p>Walk on the mirror sea. Talk to the island keeper at human size. Grow into a giant with Q. Press Space to tow the island to a harbor. A gold harbor feeds the city. A blue harbor preserves the glass library. Rescue a second or third neighborhood for its letter. Install each finished piece at the observatory.</p>"+Hx()+zi("Winter garden",Tc.map(([y,,b],x)=>x<(ce.garden||0)?b:y),y=>y<(ce.garden||0))+zi("Glassmaker\u2019s notebook",t.map(y=>y[0]+". "+y[4].map(b=>e[b]).join(" \u2192 ")),y=>y<n);let m=se(i[0]),p=t.map((y,b)=>{let x=Dn(m,(b-2)*1.26,5.4,-3,[10025727,16757849,11333753,16748735,16769423][b]);return x.scale.setScalar(.31),x});return{next(){return g.active?null:t[n]?.[4][s]},enter:g.enter,arrived(y){a=y,c=!1,l()},allowed:y=>y.to===4&&n<4?(Je("Build the cradle first"),!1):!0,tick(y,b,x,w){a=b,c=!!w;let S=t[n],E=S?.[4][s];p.forEach((_,T)=>{_.visible=T<n,_.rotation.y=xt});let A=b>0&&b!==E,M=A?"Visit "+va[f(b)][0]:s===3?u():"Visit town";if(r.forEach(({pedestal:_,t:T},C)=>{_.rotation.y=xt,_.visible=T.enabled=C===b&&(A||C===E)&&!c,T.el.textContent=M}),v.hidden=c||g.active,d.hidden=c||!A&&a!==E,d.textContent=M,Gt(S?S[0]+"    "+u()+" in "+e[E]+".":"The sun is home. Every world is open."),ln(e[b]+"    Depth "+x.length+"    "+n+" of 5"),on("Carrying "+(S?s?S[s].toLowerCase():"nothing":"sunlight")+(x.length?"    "+x.map(_=>e[_]).join(" \u203A "):"")),g.tick(b,x,w,n)){d.hidden=!0;for(let _ of r)_.t.enabled=_.pedestal.visible=!1}return n===5&&(jt.material.uniforms.low.value.set(16767371),jt.material.uniforms.high.value.set(5676008)),n===5}}}var wc=[["The bell","My brother held the west door until his hands bled. This time I can hold it for him.",[-7,2],[7,2]],["The crossing","The keeper stole a second from everyone who entered. Follow the cold light.",[-10,-3],[0,4],[10,-3]],["The orchard","I planted three bells here. The roots remember the order.",[9,5],[-9,-3],[-3,2]],["Low tide","The tide recedes only when all four voices sing.",[-11,3],[-5,-3],[5,-3],[11,3]],["The choir","The youngest voice always starts last. Cross the amber marks before the blue ones.",[10,-4],[-10,4],[9,5],[-7,-3]],["One more morning","At last I hear his footsteps beyond the gate. He was holding it from the other side.",[-10,-3],[10,-3],[-5,3],[5,3],[0,-2]]],hu,Yd=()=>{},Co=!0;function hy(){let i=jt.material.uniforms;i.realm={value:qe},jt.material.fragmentShader=jt.material.fragmentShader.replace("void main()",`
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
 gl_FragColor=vec4(c,1.);`),gt&&(jt.material.fragmentShader=`varying vec3 dir;uniform vec3 high,low;uniform float night,realm;
    void main(){vec3 v=normalize(dir);float y=clamp(v.y,0.,1.);
    vec3 c=mix(low,high,sqrt(y));
    c+=vec3(1.,.66,.3)*pow(max(dot(v,normalize(vec3(.48,.34,-1.))),0.),85.)*(1.-night);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`),py(i),Tr.groundColor.set(10781046),Tr.color.set(12968703),Nt.color.set(16767895),Nt.shadow.radius=2;let e=[],t=[];ne.traverse(l=>{l.isPoints&&(t.push(l),l.material.blending=ji,l.material.depthWrite=!1),l.geometry?.type==="TorusGeometry"&&e.push(l)});let n=qe===2?.83:qe===0?.81:1.12;if(qe!==2&&(Tr.intensity=qe===0?.82:1.12,Nt.intensity=3.15),gt){let l=new Map;ne.traverse(h=>{let u=h.material;!u?.isMeshStandardMaterial||u.transparent||u.emissive.getHex()||u.onBeforeCompile!==hi.prototype.onBeforeCompile||(l.has(u)||l.set(u,new ui({color:u.color,vertexColors:u.vertexColors,map:u.map,side:u.side,fog:u.fog})),h.material=l.get(u))})}let s=new Set;ne.traverse(l=>{let h=l.material;!h||s.has(h)||!h.isMeshStandardMaterial||h.onBeforeCompile!==hi.prototype.onBeforeCompile||(s.add(h),h.onBeforeCompile=u=>{u.uniforms.sunClock=Cs,u.vertexShader=`varying vec3 stonePos;
`+u.vertexShader.replace("#include <project_vertex>",`
 #include <project_vertex>
 vec4 stoneVertex=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 stoneVertex=instanceMatrix*stoneVertex;
 #endif
 stonePos=(modelMatrix*stoneVertex).xyz;`),u.fragmentShader=`uniform float sunClock; varying vec3 stonePos;
 float grain(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float coat(vec3 p){vec3 a=floor(p),d=fract(p);d=d*d*(3.-2.*d);return mix(mix(grain(a),grain(a+vec3(1,0,0)),d.x),mix(grain(a+vec3(0,0,1)),grain(a+vec3(1,0,1)),d.x),d.z);}
 `+u.fragmentShader.replace("#include <color_fragment>",`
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
 #include <opaque_fragment>`)})});let r=[];function o(l,h,u,f,d,g){let v=new Ui(f,d,g);v.position.set(l,h,u),ne.add(v),r.push(v)}if(!nn&&!wt&&(qe===4&&as||qe===3)){for(let u of[-1,1])o(u*(qe===4?7:3),3,qe===4?2:-4,u<0?5300991:16750645,90,17);o(0,6,-10,16763750,165,24);let l=[],h=[];for(let u=0;u<170;u++){let f=u*2.4,d=26+u%23*2.2,g=6+27*(.5+.5*ie(u*2.8)),v=U(f)*d,m=ie(f)*d;l.push([v,g*.42-8,m,1.7,g,1.7,2105657,0,f,.06]),h.push([v,g*.92-8,m,1.77,.08,1.77,16763778,0,f])}if(_e(ne,Ge,l,!1),_e(ne,Ge,h,!1,new yt),qe===4){let u=se(ne,0,12,-25);for(let f=0;f<9;f++)it(u,0,0,-f*.5,6+f*.88,f%2?16169829:8578047);for(let f=0;f<72;f++){let d=f*ye/36;Ue(u,16764805,10*ie(d),10*U(d),0,f%6?1:4,.079,.1,!0).rotation.z=d}u.name="orrery"}}!wt&&qe===0&&o(0,6,-9,16755257,220,26);for(let l of e)l.material.isMeshBasicMaterial&&l.material.color.r>.7&&!l.material.userData.hot&&(l.material.color.multiplyScalar(1.8),l.material.userData.hot=!0);let a=ne.getObjectByName("Atelier");if(a&&!gt)for(let l of[-1,1]){let h=new Ui(16755790,4.6,3.6);h.position.set(l*1.57,2.06,-1.55),a.add(h),r.push(h)}let c=ne.getObjectByName("orrery");Yd=()=>{for(let l of r)l.visible=mi.level<2;c&&(c.rotation.z=xt*.056),qe===2&&(Tr.intensity=n+.32*(1-i.night.value),Nt.intensity=3.33-2.57*i.night.value);for(let l=0;l<t.length;l++)t[l].material.opacity=.68+.22*U(l+xt*.85)}}function uy(){let i=new ci(1,1,{type:_n.extensions.has("EXT_color_buffer_float")?Ms:vi,depthTexture:new fr(1,1),samples:0}),e=new ci(1,1,{depthBuffer:!1}),t=e.clone(),n=new Mn(new Un(2,2)),s=new gr(-1,1,1,-1,0,1);n.frustumCulled=!1;let r=Wy(i.depthTexture),o={beams:{value:null},beamGain:{value:0},src:{value:i.texture},lightMap:{value:e.texture},depthMap:{value:i.depthTexture},texel:{value:new Et},axis:{value:new Et},flare:{value:new te},realm:{value:0}};function a(h){return new Vn({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform sampler2D src,depthMap,lightMap,beams;uniform float beamGain;uniform vec2 texel,axis;uniform vec3 flare;uniform float realm;
 `+h})}let c=a(`void main(){
 vec3 c=vec3(0.);
 for(int i=-5;i<=5;i++){
 float f=float(i);vec3 rgb=texture2D(src,coord+f*axis).rgb;
 if(axis.x>0.)rgb=max(vec3(0.),rgb-.64)*.78;
 c+=rgb*exp(-.105*f*f);
 }
 gl_FragColor=vec4(c*.185,1.);}`),l=a(`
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
 rgb+=.018*haze+.24*texture2D(lightMap,uv).rgb;
 vec3 mistLight=mix(vec3(1.,.71,.38),vec3(.42,.64,1.),step(2.5,realm));
 rgb+=texture2D(beams,uv).r*beamGain*mistLight;

 rgb+=scatter*.017*flare.z*max(0.,1.-length(uv-flare.xy));
 rgb*=vec3(1.03,.984,1.015);
 rgb=mix(vec3(.004,.012,.022),rgb,1.-.085*exp(-rgb.g*3.));
 rgb=(rgb*(2.02*rgb+.11))/(rgb*(1.88*rgb+.57)+.145);
 rgb*=1.-.38*dot(uv-.5,uv-.5);
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(19.16,97.23)))*43758.545)-.5)*.016;
 }`);return()=>{let h=zn.width,u=zn.height;(i.width!==h||i.height!==u)&&(i.setSize(h,u),e.setSize(Math.ceil(h/4),Math.ceil(u/4)),t.setSize(e.width,e.height),o.texel.value.set(1/h,1/u));let f=ae(.48,.34,-1).add(Re.position).project(Re);o.flare.value.set(f.x*.5+.5,f.y*.5+.5,f.z<1?1:0),_n.setRenderTarget(i),_n.render(Ye?.establish?ne:Ye?.stage?.set||ne,Re);let d=r(s,h,u);o.beams.value=d,o.beamGain.value=d?.062*Jt(1,Nt.intensity/3):0,o.realm.value=qe,n.material=c,o.src.value=i.texture,o.axis.value.set(3/h,0),_n.setRenderTarget(t),_n.render(n,s),o.src.value=t.texture,o.axis.value.set(0,3/u),_n.setRenderTarget(e),_n.render(n,s),o.src.value=i.texture,n.material=l,_n.setRenderTarget(null),_n.render(n,s)}}function fy(){if(Yd(),xx(),ev(),!Co||mi.level>=2)return _n.render(Ye?.establish?ne:Ye?.stage?.set||ne,Re);hu||(hu=uy()),hu()}function kc(i,e,t){let n=V(i,new pr(1,5),t,0,0,0,e);return n.material=n.material.clone(),n.material.flatShading=!1,Fo(n,0,16,8,.14),n.material.onBeforeCompile=s=>{s.vertexShader=`varying vec3 globePosition;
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
 #include <opaque_fragment>`)},n}function dy(i,e){if(gt)return;let t=[],n=[],s=Cn(333);for(let[o,a,c,l,h,u,f]of e){for(let d=0;d<48;d++){let g=d*2.39996,v=s(2)-1,m=Uc(1-v*v),p=.16+s(.21);t.push([o+ie(g)*m*l,a+v*h,c+U(g)*m*u,l*p,h*p*.62,u*p,f,s(.83),g,s(1)-.5])}n.push([o,a-h*.9,c,.12*l,h*1.8,.12*u,5649719,.3,o,.5])}let r=qe===0&&e.length>585;Ys(i,r?new Gs(1):tt,t,new ui,r?30:36),Ys(i,Le,n,new ui,45)}var uu;function py(i){typeof window>"u"||(uu??=new oa().load(new URL("firmament.png",document.currentScript?.src||document.querySelector('script[src*="game.js"]')?.src||location.href).href),uu.colorSpace=oi,i.stars={value:uu},i.board={value:+!!wt},jt.material.fragmentShader=`uniform sampler2D stars;uniform float board;
`+jt.material.fragmentShader.replace("gl_FragColor=vec4(c,1.);",`
 vec3 facing=normalize(v*mat3(viewMatrix));
 vec2 galactic=vec2(.5+atan(v.x,-v.z)/6.283185,.5+asin(clamp(v.y,-1.,1.))/3.14159);
 vec2 envelope=.5+facing.xy*vec2(.62,.81);
 vec2 skyUV=mix(galactic,envelope,board);
 vec3 vapor=texture2D(stars,skyUV).rgb;
 float blendAmount=board>.5?1.:smoothstep(0.,.1,min(galactic.x,1.-galactic.x));
 float exposed=realm==1.?1.:(realm==3.||realm==4.? .68:night*.65);
 vec3 ink=realm==3.?vec3(1.8,.56,1.56):realm==4.?vec3(.61,.8,1.47):vec3(1.1);
 c=mix(c,c*(board>.5?.06:.33)+vapor*ink*1.6,exposed*blendAmount);
 gl_FragColor=vec4(c,1.);`))}function Zd(i){return gt&&!nn?new ui({color:i,transparent:!0,opacity:.83,depthWrite:!1}):Ky(new Vn({transparent:!0,depthWrite:!1,uniforms:{sea:{value:Pn(i)},clock:Cs,mirrorEnabled:{value:0},mirrorMap:{value:null},mirrorMatrix:{value:new $t},lightVector:{value:Nt.position},fogLight:{value:ne.fog.color}},vertexShader:`
 varying vec3 wp;
 void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}
 `,fragmentShader:`
 uniform vec3 sea,fogLight;
 uniform float clock,mirrorEnabled;
 uniform vec3 lightVector;
 uniform mat4 mirrorMatrix;
 uniform sampler2D mirrorMap;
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
 float gloss=0.;
 if(mirrorEnabled>.5){
   vec4 mirrorClip=mirrorMatrix*vec4(wp,1.);
   vec2 uv=.5+.5*mirrorClip.xy/max(.001,mirrorClip.w);
   float micro=sin(dot(wp.xz,vec2(3.7,14.))+clock*1.8+v);
   uv+=vec2(norm.x*.021, norm.z*.055+.0019*micro);
   vec2 edge=min(uv,1.-uv);
   gloss=smoothstep(0.,.065,min(edge.x,edge.y));
   vec3 image=texture2D(mirrorMap,uv).rgb;
   reflected=mix(reflected,image*vec3(.92,.98,1.),gloss*.94);
 }
 float sun=pow(max(0.,dot(r,normalize(lightVector))),120.);
 vec3 c=mix(sea*vec3(.17,.44,.43)+vec3(.015,.052,.05)*v,reflected,mix(.24,.44,gloss)+fres*mix(.62,.50,gloss));
 c+=vec3(1.,.77,.38)*(sun*2.6+pow(sun,4.)*4.);
 c=mix(c,fogLight,smoothstep(48.,365.,distance(cameraPosition,wp)));
 gl_FragColor=vec4(c,.79+.21*fres);
 #include <colorspace_fragment>
 }`}))}function my(i,e){let n=[],s=[8690262,13804355,10857347,9665953,11514942,14853715,7639649,11898550,13481559],r="",o=new In,a=new cn;a.setAttribute("position",new Bt([-.046,0,0,.046,0,0,-.03,.62,.073,.03,.62,.073,0,1,.215],3)),a.setIndex([0,2,1,1,2,3,2,4,3]),a.computeVertexNormals();let c=new ui({side:xn});c.onBeforeCompile=l=>{l.uniforms.clock=Cs,l.vertexShader=`uniform float clock;
`+l.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 vec3 stem=instanceMatrix[3].xyz;
 transformed.x+=.18*sin(clock*2.+stem.x*.68+stem.z*.31)*position.y*position.y;`)};for(let l=0;l<9;l++){let h=new so(a,c,2400);h.receiveShadow=!0,h.frustumCulled=!1,ne.add(h),n.push(h)}return()=>{let l=Math.round(F.x/16),h=Math.round(F.z/16),u=l+"/"+h,f=Co&&mi.level<3&&F.y-i(F.x,F.z)<20;for(let g of n)g.visible=f;if(!f||u===r)return;r=u;let d=[];for(let g=l-1;g<=l+1;g++)for(let v=h-1;v<=h+1;v++){let m=n.find(x=>x.userData.x===g&&x.userData.z===v);if(m){d.push(m);continue}let p=n.find(x=>!d.includes(x)&&(x.userData.x==null||Ne(x.userData.x-l)>1||Ne(x.userData.z-h)>1));p.userData={x:g,z:v},d.push(p);let y=Cn(14e4+g*491+v),b=0;for(let x=0;x<2400;x++){let w=(g+y()-.5)*16,S=(v+y()-.5)*16,E=i(w,S);E<.28||E>58||Ne(w)<36&&Ne(S)<36||(o.position.set(w,E-.062,S),o.rotation.y=y(Mt),o.scale.set(1.1,.3+y(.72),1),o.updateMatrix(),p.setMatrixAt(b,o.matrix),p.setColorAt(b++,Pn(s[e(w,S)]).multiplyScalar(.46+y(.84))))}p.count=b,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0)}}}function gy(i,e){let t=se(),n=[13189670,16767619,1602415],s=[];for(let o=0;o<7;o++){let a=se(t);s.push(a),V(a,we,6764849,0,.06,0,.43,.28,1.43),V(a,Le,6963253,0,1.21,0,.04,2.4,.04);let c=new cn;c.setAttribute("position",new Bt([0,.57,-.06,0,2.37,0,.16,.74,1.12,-.09,.6,-.84,0,2.28,-.04,0,.61,0],3)),c.computeVertexNormals(),V(a,c,new gn({color:n[o%3],side:xn}))}let r=[];for(let o=0;o<18;o++){let a=o%2?1:-1,c=a*(6.52+o%3*.12),l=9-o*1.92;V(i,Le,7554600,c,2,l,.053,6,.053);let h=Ue(i,n[o%3],c+a*.53,4.27,l,1.06,1.37,.048);r.push(h),Ue(i,16758595,c+a*.53,3.67,l,1.12,.084,.067,!0)}return o=>{t.visible=e.position.y>-1.51,t.position.y=e.position.y,s.forEach((a,c)=>{let l=39-(o*1.4+c*12)%84;a.position.set(7*U(l*.13)+U(c*3.45)*.47,.065*U(o*1.7+c),l),a.rotation.set(.032*U(c+o),Math.atan(.91*ie(l*.13)),.065*ie(o*1.7+c))}),r.forEach((a,c)=>a.rotation.y=.29*U(o*2+c))}}function Jd(i){let t=new Float32Array(5850),n=new cn,s=new Zn(t,3);n.setAttribute("position",s);let r=i.region===10||i.region===1,o=new ta(n,new ur({color:r?16777215:10676479,opacity:r?.59:.38,transparent:!0,depthWrite:!1})),a=Cn(i.code+37),c=Ct(975,()=>[a(46),a(30),a(48)]);return o.frustumCulled=!1,ne.add(o),(l,h)=>{if(o.visible=h,!!h){for(let u=0;u<975;u++){let[f,d,g]=c[u],v=6*u,m=(f+l*4)%46-23,p=15-(d+l*(r?3:20))%30;t[v]=m,t[v+1]=p,t[v+2]=g-24,t[v+3]=m+(r?.072:.151),t[v+4]=p-(r?.08:.79),t[v+5]=g-24}s.needsUpdate=!0,o.position.copy(F)}}}var Nc=-999,di=null,wt=!1,Mc=0,fu=0,Yt;var Pu=[["Salt delta","River of glass","Cradle valley","Rose quarry","Stone gardens","Wind terraces","Floodplain","Amber caves","Twin marshes","Clock forest","Sunken capital","Headwaters"],["Perihelion","Pale giants","Reef of moons","The divide","Coronal sea","Nebula nine","Graveyard","Hall of ice","Falling stars","Red tide","Binary dawn","Aphelion"],["Redleaf basin","Starfall cliffs","Juniper coast","Knife ridge","Honey terraces","Copper wood","Lavender reach","Wind cathedral","Iris marsh","Black sails","White teeth","Saffron flats"],["Sea glass","Moth lantern","Winter seed","Black mirror","Fountain","Paper sun","Cloud pearl","Ivory tower","Rain barrel","Snow globe","Prism garden","Grand Orrery"],["The pier","Embalmer","Ash fields","Priory","Silent wells","The vault","Chapel","Iron bridge","Lighthouse","River mouth","The choir","Last crossing"]],Lo=[["Water remembers","The inland sea has receded. Reach back into the past and reroute the aqueducts before the wells run dry.","A heron lands beside the first full cistern. A village can return."],["Drift pilots","The last courier missed her burn. Trace her route and carry her cargo through the gravity wells.","The mail pod opens. Families read their first letters in years."],["The great migration","Something is driving the animals out of their homes. Lead the stragglers across the valley before the herds separate.","At the edge of the valley, the herd answers your call."],["The light inside","A mirror broke inside the last snow globe. Restore the paths of light that keep the sleeping cities warm.","The smallest window in the smallest house lights up."],["The ferryman","Each door remembers who stood at its threshold. Leave echoes at the seals to guide the lost through the maze.","A boat slips from the pier with every seat filled."]];function Cn(i){let e=(i+1)*1597334677>>>0;return(t=1)=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296*t)}function Ct(i,e){return Array.from({length:i},(t,n)=>e(n))}var jd=i=>"elsewhere.atlas.1."+i;function Kd(i){try{return JSON.parse(localStorage.getItem(jd(i)))||{}}catch{return{}}}function xy(){try{localStorage.setItem(jd(qe),JSON.stringify(di))}catch{}}function os(){wt&&(di.runs[wt-1]=Yt,xy())}function Sc(i){wt&&os(),nn=!1,wt=i,Oi(qe)}function yy(i){if(di=Kd(i),di.runs??={},Wn.oninput=null,Wn.setAttribute?.("aria-label",wt&&i===1?"Heading":"Time"),Mc=0,fu=4,de("#trips").textContent=wt?"Atlas":"Expeditions",de("#choose").textContent=wt?"Story":"Games",de("#reset").textContent=wt?"Retry leg":"\u21BB Retry",de("#fresh").hidden=!!wt,de("#replay").hidden=!!wt,!wt){[Mx,wx,qd,Tx,as?Ex:Px][i]();return}let e=wt-1,t=Math.floor(e/12),n=e%12;Yt=di.runs[e]??={leg:0,seconds:0,errors:0},di.recent=e,Yt.done&&(Yt.leg=0,Yt.done=!1,Yt.errors=Yt.seconds=0,Yt.camp=0,Yt.assists=0);let s=Yt.leg,r=6+Math.floor(n/3)+Math.floor(t/4),o=Math.min(11,Math.floor((t+n)/2)+Math.floor(s/4)),a={id:e,region:t,index:n,leg:s,count:r,difficulty:o,name:Pu[i][t],code:1+e*37+s+qe*100003};a.random=Cn(a.code);let c=a.name+"    Route "+(n+1);de("#chapter").textContent=c;let l=Lo[i],h=!1;a.hint=()=>{Yt.assists=(Yt.assists||0)+1,os()},a.fail=()=>{Yt.errors++,os()},a.advance=()=>{if(h)return;h=!0,Yt.leg++,Yt.best=Yt.leg===r?Jt(Yt.best||1/0,Yt.seconds):Yt.best,Yt.leg===r&&(Yt.done=!0,Yt.clean=Yt.clean||!Yt.errors&&!Yt.assists),os(),He(19),He(26),de("#tools").replaceChildren(),Wn.hidden=!0;let d=Yt.done;for(let g of Ma)g.enabled=!1;es=null,Gt(d?l[2]:"Checkpoint saved. Continue when ready."),ln(d?"Expedition complete":Yt.leg+" of "+r+" complete"),on(c+"    "+Ic(Yt.seconds)+"    "+Yt.errors+" misses    "+(Yt.assists||0)+" assists"),ni=()=>{},$n(d?"Return to atlas":"Continue",()=>{d?Lu():Oi(qe)}),d&&kt(a.name,l[2],null,4.4)},a.status=d=>on(s+1+" of "+r+"    "+d),[_y,wy,Ay,by,Ty][i](a);let u=ni;ni=d=>{h||(!document.hidden&&d>0&&(xt-Nc<24||Object.values(un).some(Boolean)||Bi.some(Boolean))&&(Yt.seconds+=d,di.active=(di.active||0)+d,Mc+=d,Mc>fu&&(fu=Mc+5,os())),u(d))};let f=jn;jn=()=>"<h3>"+c+"</h3><p>"+l[1]+"</p><p>Leg "+(s+1)+" of "+r+"    "+Ic(Yt.seconds)+" in this expedition    "+Yt.errors+" misses    "+(Yt.assists||0)+" assists</p>"+(f?.()||""),os()}function Ic(i){return Math.floor(i/60)+"m "+Math.floor(i%60)+"s"}function Lu(){if(!de("#book").hidden){de("#book").hidden=!0;return}Ir(),de("#replay").hidden=de("#fresh").hidden=!0,de("#manual").hidden=!0,de("#tabs").hidden=!0;let i=di.recent||0,e=Object.values(di.runs),t=e.filter(s=>s.best!=null).length,n=s=>{de("#entries").innerHTML="<small>"+Fc[qe]+" expeditions</small><h2>"+Lo[qe][0]+"</h2><p>"+Lo[qe][1]+"</p><p>"+t+" of 144 finished    "+e.filter(a=>a.clean).length+" flawless    "+Ic(di.active||0)+' active</p><div class="row" id="quick"></div><hr><div class="row" id="region"></div><div id="atlasGrid"></div><p>Choose any route. Each leg saves automatically when you finish it. Your story has a separate save.</p>';function r(a,c,l){let h=document.createElement("button");return h.textContent=c,h.onclick=l,de(a).append(h),h}r("#quick",wt?"Back to story":"Keep playing story",()=>{nn?Oc(!1):wt?Sc(0):Ir()});let o=di.runs[i];o?.done||(r("#quick",o?"Continue route "+(i+1):"Begin route 1",()=>Sc(i+1)).className="active"),r("#region","\u2039 Prev",()=>n((s+11)%12)),r("#region",s+1+"    "+Pu[qe][s],()=>{}),r("#region","Next \u203A",()=>n((s+1)%12));for(let a=0;a<12;a++){let c=s*12+a,l=di.runs[c],h=6+Math.floor(a/3)+Math.floor(s/4),u=l?.done?"Replay    "+Ic(l.best):l?.leg?"Resume    "+l.leg+" of "+h:h+" legs",f=r("#atlasGrid","",()=>Sc(c+1));f.innerHTML="<strong>"+String(c+1).padStart(3,"0")+(l?.clean?" \u2726":l?.best?" \u2713":"")+"</strong>"+u,l&&!l.done&&(f.className="active")}};n(Math.floor(i/12))}de("#trips").onclick=Lu;de("#choose").onclick=()=>{Js(!1),nn?Oc(!1):wt?Sc(0):document.body.classList.toggle("switching")};de("#quality").onclick=()=>{Co=!Co,de("#quality").textContent=Co?"FX auto":"FX off"};function vy(){if(!wt){iy();return}let i="arrival"+qe;Yt.seen&&Io.has(i)||(Io.add(i),Yt.seen=!0,os(),kt(Pu[qe][Math.floor((wt-1)/12)],Lo[qe][1],null,5))}function zc(i){js(...[[1325928,16757619],[395300,4079710],[2381945,15445129],[2364478,13330321],[1052969,6771301]][qe],.006),jt.material.uniforms.night.value=qe===0?.18:.86,Zs(2200);let t=[];for(let s=0;s<160;s++){let r=Fe(0,Mt),o=Fe(48,115),a=Fe(1,4),c=Fe(3,26);t.push([o*U(r),-8,o*ie(r),a,c,a,3028294,0,r,.09])}(qe===0||qe===4)&&_e(ne,qe===4?Ge:tt,t,!1),jt.material.uniforms.high.value.offsetHSL(i.region*.037,0,0),jt.material.uniforms.low.value.offsetHSL(i.region*.037,0,0);let n=new Ui([16760680,9038591,16768899,16752093,7065087][qe],240,38);n.position.set(-5,9,-4),ne.add(n)}function Bc(i,e=.8){let t=i*(1.1+lt(0,1.38-Re.aspect)*.4);Re.position.set(0,t*U(e),t*ie(e)),Re.lookAt(0,0,0)}function Du(i,e){let t={obj:i,fn:e,enabled:!0,range:300};return Ma.push(t),t}var Pc=[[0,-1],[1,0],[0,1],[-1,0]];function qs(i,e,t){let n=i%t+Pc[e][0],s=Math.floor(i/t)+Pc[e][1];return n<0||s<0||n>=t||s>=t?-1:s*t+n}function $d(i,e){let t=Math.floor(e(i*i)),n=Ct(i*i,()=>[]),s=new Set([t]),r=[t];for(;r.length;){let o=Math.floor(e(r.length)),a=r[o],c=Ct(4,u=>u).filter(u=>qs(a,u,i)>=0&&!s.has(qs(a,u,i)));if(!c.length){r.splice(o,1);continue}let l=c[Math.floor(e(c.length))],h=qs(a,l,i);s.add(h),r.push(h),n[a].push(l),n[h].push((l+2)%4)}return{start:t,lanes:n}}function _y(i){zc(i);let e=4+Math.floor(i.difficulty/3),t=i.random,{start:n,lanes:s}=$d(e,t),r=Ct(e*e,S=>S===n?0:Math.floor(t(4))),o=2.25,a=[],c=0,l=[],h=[],u=0,f=0,d=-1;wa(1467515,-1.8);let g=se(),v=[12810568,3971205,6317198],m=i.difficulty<2?1:i.difficulty<7?2:3,p=Ct(e*e,S=>S%m),y=pt("Next era",()=>{c=(c+1)%m,x()});y.hidden=m===1;function b(S){if(S!==n){if(p[S]!==c){Je("Switch to "+["dawn","noon","dusk"][p[S]]);return}a.push(S),r[S]=(r[S]+1)%4,He(10+S%e),f++,x()}}for(let S=0;S<e*e;S++){let E=(S%e-(e-1)/2)*o,A=(Math.floor(S/e)-(e-1)/2)*o,M=se(g,E,0,A),_=se(M),T=se(_);Ue(M,2503489,0,-1.12,0,2.17,2.2,2.17);let C=Ue(M,v[p[S]],0,0,0,2.11,.19,2.11),R=new yt({color:16245171});V(T,Le,R,0,.15,0,.24,.13,.24);for(let O of s[S]){let G=se(T);G.rotation.y=-O*ye/2,Ue(G,3159108,0,.12,-.54,.53,.12,1.14),Ue(G,R,0,.2,-.54,.24,.06,1.14)}let P=se(M);S===n?Dn(P,0,.95,0,10289151).scale.setScalar(.51):s[S].length===1&&(V(P,Le,16767650,0,.51,0,.28,.68,.28),V(P,Rt,14052152,0,1,0,.46,.48,.46));let k=V(M,tt,v[p[S]],-.76,.19,-.76,.12,.12,.12,!0);Du(M,()=>b(S)),l.push({a:T,light:R,top:C,crown:P,marker:k,tile:M})}function x(){let S=new Set([n]);for(let E of S)for(let A of s[E]){let M=(A+r[E])%4,_=qs(E,M,e);_>=0&&s[_].includes((M+6-r[_])%4)&&S.add(_)}u=S.size,l.forEach(({a:E,light:A,top:M,marker:_},T)=>{E.rotation.y=-r[T]*ye/2,A.color.set(S.has(T)?3599359:16770474).multiplyScalar(S.has(T)?2.15:.83),M.material=Dr[v[p[T]]+!1],M.visible=p[T]===c||T===n,_.visible=!M.visible}),u===e*e&&i.advance()}$n("Undo",()=>{if(!a.length)return;let S=a.pop();r[S]=(r[S]+3)%4,x()}),pt("Trace fault",()=>{let S=s.findIndex((E,A)=>E.some(M=>!E.includes((M+r[A])%4)));S>=0&&(d=S,c=p[S],x(),Je("Turn the raised tile "+(4-r[S])+" times"),i.hint())}),jn=()=>"<p>Turn tiles to connect every channel to the crystal. Blue channels carry water. In later regions each era unlocks a different set of raised tiles. All three eras share one network.</p>",de("#keys").textContent="Click a tile to turn it clockwise    Space undoes one turn";function w(){Bc(e*2.88,1.12);for(let[S,E]of l.entries())E.tile.position.y=Vt(E.tile.position.y,S===d?.38:E.top.visible?.12:0,.16),S===d&&!s[S].some(A=>!s[S].includes((A+r[S])%4))&&(d=-1);jt.material.uniforms.night.value=c*.34,Gt(m===1?"Turn the aqueducts. Supply every tile with blue water.":"Turn raised tiles. Change era to reach the others."),i.status(u+" of "+e*e+" irrigated"),ln(["Dawn","Noon","Dusk"][c]+"    "+f+" turns")}ni=w,w(),x()}function by(i){zc(i);let e=i.random,t=4+Math.floor(i.difficulty/4),n=i.difficulty>=7?3:2,s=i.index%4,r=["Cross","Diagonals","Row and column","Ring"][s],o=Ct(t*t,y=>Ct(t*t,b=>{let x=Ne(y%t-b%t),w=Ne(Math.floor(y/t)-Math.floor(b/t));return[x+w<=1,x===w&&x<=1,x===0||w===0,lt(x,w)<=1][s]?b:-1}).filter(b=>b>=0)),a=Ct(t*t,()=>0),c=[],l=Ct(t*t,()=>0),h=-1,u=0;function f(y,b){for(let x of o[y])l[x]=(l[x]+n+b)%n;a[y]=(a[y]+n+b)%n}function d(){if(l.flatMap((b,x)=>b?[x]:[]).length<4)return!0;for(let b=0;b<a.length;b++){f(b,1);let x=l.flatMap((S,E)=>S?[E]:[]),w=x.length===0||x.every(S=>l[S]===n-1)&&o.some(S=>S.length===x.length&&S.every((E,A)=>x[A]===E));if(f(b,-1),w)return!0}return!1}for(let y=0;y<64;y++){a.fill(0),l.fill(0);for(let b=0;b<6+i.difficulty+i.leg+i.id%3;b++)f(Math.floor(e(t*t)),1);if(!d())break}let g=[],v=[16762730,5560831,16671932];function m(y){c.push(y),f(y,1),h=-1,u++,He(12+2*(y%t)),l.every(b=>!b)&&i.advance()}let p=se();for(let y=0;y<t*t;y++){let b=y%t,x=Math.floor(y/t),w=se(p,(b-(t-1)/2)*3,0,(x-(t-1)/2)*3),S=V(w,Le,1382199,0,-.48,0,1.23,.77,1.23),E=V(w,new Zi(1.04,24,18),new sa({color:11262716,transparent:!0,opacity:.18,depthWrite:!1,roughness:.12,metalness:.42}),0,.74,0),A=se(w,0,.6,0),M=new yt({color:16777215}),_=it(w,0,.04,0,1.16);_.material=M,_.rotation.x=ye/2;let T=V(A,new Gs(.64),M);for(let R=0;R<7;R++)V(A,tt,M,.72*ie(R*.9),.09*U(R*2),.72*U(R*.9),.067);let C=it(w,0,.77,0,.92);C.material=M,Du(w,()=>m(y)),g.push({m:M,inner:A,a:w,satellite:C,gemShape:T})}$n("Undo",()=>{c.length&&f(c.pop(),-1),h=-1}),pt("Reveal move",()=>{h=a.findIndex(y=>y!==0),h>=0&&(i.hint(),Je("Turn the raised star "+(n-a[h])+" time"+(n-a[h]>1?"s":"")))}),jn=()=>"<p>A click changes the selected globe and its neighbors in the indicated pattern. Turn every globe gold. The late puzzles add pink between blue and gold. The raised hint always has a route back to gold.</p>",de("#keys").textContent="Click to change a group    Space to undo",ni=()=>{Bc(t*3.94,1.1);let y=0;g.forEach(({a:b,m:x,inner:w,satellite:S,gemShape:E},A)=>{let M=l[A];M||y++,x.color.set(v[M]).multiplyScalar(1.64),w.rotation.y=xt*(M+1)*.36,S.rotation.x=M===0?1.55:M===1?.19:-.72,b.position.y=Vt(b.position.y,A===h?.85:0,.12),E.scale.y=M===0?.58:1.16}),Gt("Turn every globe gold. Each move affects a "+r.toLowerCase()+"."),i.status(y+" of "+l.length+" restored"),ln(r+"    "+u+" turns    "+(n===2?"Blue \u2192 gold":"Blue \u2192 pink \u2192 gold"))}}function xu(i,e,t,n=ae(-11,.65,0)){let s=n.x,r=n.z,o=ie(e)*t,a=U(e)*t,c=[ae(s,.65,r)];for(let l=0;l<900;l++){for(let h of i){let u=h.x-s,f=h.z-r,d=u*u+f*f;if(d<h.s*h.s)return c;let g=h.mass/((d+.24)**1.5*90);o+=u*g,a+=f*g}if(s+=o/90,r+=a/90,Ne(r)>9.7||Ne(s)>12.5)return c;c.push(ae(s,.65,r))}return c}function My(i){let e=i.random;for(let n=0;n<40;n++){let s=Ct(2+Math.floor(i.difficulty/4),l=>({x:-5+3.7*l+e(1.6),z:(l%2===0?-1:1)*(1.5+e(4.3)),s:.82+e(1.05),mass:28+e(65)})),r=(Math.floor(e(101))-50)*ye/180,o=5+Math.floor(e(60))*.1,a=xu(s,r,o),c=a.findIndex(l=>l.x>9.4);if(c>0)return{wells:s,angle:r,power:o,trace:a.slice(0,c+1)}}let t=[{x:0,z:-4,s:1.5,mass:42},{x:0,z:4,s:1.5,mass:42}];return{wells:t,angle:0,power:9,trace:xu(t,0,9).filter(n=>n.x<=10)}}function wy(i){zc(i);let e=My(i),{wells:t}=e,n=Ct(2+Math.floor(i.difficulty/4),_=>e.trace[Math.round((e.trace.length-1)*(_+1)/(2+Math.floor(i.difficulty/4)))]),s=[];for(let[_,T]of t.entries()){let C=se(ne,T.x,.65,T.z);kc(C,T.s,[14179897,5416644,12089009,7843455][_]);let R=it(C,0,0,0,T.s*1.43);R.rotation.x=1.24,R.rotation.y=_,s.push(C)}let r=n.map((_,T)=>{let C=se(ne,..._.toArray()),R=it(C,0,0,0,.92,10158079);R.rotation.x=ye*.5;let P=it(C,0,0,0,.77,16318463);return P.rotation.x=ye*.5,T===n.length-1&&Dn(C,0,0,0).scale.setScalar(.52),C}),o=se();V(o,Rt,16774064,0,0,0,.22,.91,.22,!0).rotation.z=-ye/2;let a=V(o,tt,6155775,-.48,0,0,.29,.12,.14,!0),c=[],l=Ct(100,()=>V(ne,tt,14743551,0,0,0,.044,.044,.044,!0)),h=0,u=8,f=0,d=0,g=!1,v=!1,m=i.difficulty>=2||i.leg>=2,p=ae(-11,.65,0),y=()=>{if(!d)return[e.angle*180/ye,e.power];let _=e.trace.indexOf(n[d-1]),T=e.trace[_].clone().sub(e.trace[_-1]).multiplyScalar(90);return[Math.atan2(T.z,T.x)*180/ye,T.length()]};function b(){[h,u]=y(),v=!0,S(),Je("Flight computer aligned")}let x=se(o);for(let _ of[-1,1])V(x,tt,8112895,-.14,0,_*.23,.39,.08,.14,!0),V(x,Rt,16756066,-.5,0,_*.23,.1,.56,.1,!0).rotation.z=ye/2;let w=Ct(28,()=>V(ne,tt,7536639,0,0,0,.1,.06,.1,!0));function S(){c=xu(t,h*ye/180,u,p),l.forEach((_,T)=>{_.visible=T*4<c.length,_.visible&&_.position.copy(c[T*4])}),Wn.value=500+h/(d?.36:.14),o.position.copy(c[0]),o.rotation.y=-h*ye/180}function E(_,T){if(g)return;v=!1;let C=d?180:70;h=ht(h+_,-C,C),u=ht(Math.round((u+T)*10)/10,d?1:4,d?30:13),S()}function A(){if(g){M();return}f=0,g=!0,He(16)}function M(){g=!1,v&&(d=0,p=ae(-11,.65,0),v=!1),i.fail(),Je(d+" gates cleared. Adjust your course."),m||(d=0),f=0,S()}$n("Launch",A),pt("\u2212 2\xB0",()=>E(-2,0)),pt("+ 2\xB0",()=>E(2,0)),pt("\u2212 thrust",()=>E(0,-.25)),pt("+ thrust",()=>E(0,.25)),pt("Navigator",()=>{g||(i.hint(),b())}),Wn.hidden=!1,Wn.value=500,Wn.oninput=()=>E(Math.round((+Wn.value-500)*(d?.36:.14))-h,0),es=_=>{_==="KeyA"&&E(-1,0),_==="KeyD"&&E(1,0),_==="KeyW"&&E(0,.1),_==="KeyS"&&E(0,-.1)},jn=()=>"<p>Set your heading and thrust to cross the gates from left to right. Dots preview the first part of your trajectory. Heavy worlds bend the route. Later routes dock at each ring. Set a new heading and speed before you leave. Navigator flies a valid route and counts as an assist.</p>",de("#keys").textContent="A and D heading    W and S thrust    Space launch or abort",S(),ni=_=>{if(Bc(24,1.38),w.forEach((T,C)=>{let R=Math.floor(f)-C*2;T.visible=g&&R>=0&&R<c.length,T.visible&&(T.position.copy(c[R]),T.scale.setScalar(.094*(1-C/28)))}),s.forEach((T,C)=>T.rotation.y=xt*.09*(C+1)),r.forEach((T,C)=>{T.rotation.y=xt,T.visible=C>=d}),a.scale.x=.34+.16*U(xt*37),g){let T=f+_*90;for(let C=Math.floor(f)+1;C<=Math.floor(T);C++){if(C>=c.length){M();return}o.position.copy(c[C]);let R=c[C].clone().sub(c[C-1]);if(o.rotation.y=-Math.atan2(R.z,R.x),c[C].distanceTo(n[d])<.91){if(He(14+d*4),d++,d===n.length){i.advance();return}if(m&&!v){p=n[d-1],f=0,g=!1,h=0,u=8,S(),Je("Docked. Set the next burn.");return}}}f=T}Gt(m?"Dock at each ring. Adjust your next burn before launch.":"Bend your flight through all "+n.length+" rings. Avoid the planets."),i.status(d+" of "+n.length+" gates"),ln(Math.round(h)+"\xB0    "+u.toFixed(1)+" thrust"),wn.textContent=g?"Abort":"Launch"}}function Sy(i){let e=6+Math.floor(i.difficulty*.5),t=i.random,{start:n,lanes:s}=$d(e,t),r=[n],o={};o[n]=-1;for(let u of r)for(let f of s[u]){let d=qs(u,f,e);o[d]===void 0&&(o[d]=u,r.push(d))}let a=r.pop(),l=r.filter(u=>u!==n&&s[u].length===1).concat(r.filter(u=>u!==n&&s[u].length>1)),h=[];for(;h.length<2+Math.floor(i.difficulty/3);)h.push(l.splice(Math.floor(t(Jt(l.length,8))),1)[0]);return{n:e,start:n,lanes:s,seals:h,exit:a,pred:o}}function Ty(i){zc(i);let{n:e,start:t,lanes:n,seals:s,exit:r}=Sy(i),o=t,a=[t],c=[],l=0,h=o,u=P=>ae((P%e-(e-1)/2)*2,.56,(Math.floor(P/e)-(e-1)/2)*2),f=[],d=[],g=[],v=[];n.forEach((P,k)=>{let O=u(k);d.push([O.x,-.48,O.z,1.98,.86,1.98,k%2?3556958:2502729]);let G=Ue(ne,new yt({transparent:!0,opacity:0,depthWrite:!1}),O.x,.16,O.z,1.96,.04,1.96);Du(G,()=>{w.length||l>0||(w=m(k))});for(let N of[0,1,2,3]){if(P.includes(N)||N===0&&k>=e||N===3&&k%e!==0)continue;let D=O.x+Pc[N][0],H=O.z+Pc[N][1];f.push([D,.38,H,N%2?.14:2.06,.85,N%2?2.06:.14,8939612]),g.push([D,.83,H,N%2?.06:2,.042,N%2?2:.06,16759157])}}),_e(ne,Ge,f),_e(ne,Ge,d),_e(ne,Ge,g,!1,new yt);function m(P){let k=new Map([[o,[]]]);for(let[O,G]of k){if(O===P)return G;for(let N of n[O]){let D=qs(O,N,e);k.has(D)||k.set(D,[...G,D])}}return[]}function p(P){let k=se();return V(k,Rt,P,0,0,0,.38,1,.38,!0),V(k,we,P,0,.54,0,.24,.24,.24,!0),k}let y=p(16740918);y.position.copy(u(o));let b=it(ne,...u(t).toArray(),.67);b.rotation.x=ye/2;let x=Dn(ne,...u(r).toArray());x.scale.setScalar(.6);let w=[],S=0,E=0,A=s.map(P=>{let k=it(ne,...u(P).toArray(),.69,9299967);return k.rotation.x=ye/2,k}),M=Ct(Math.min(4,Math.floor((i.difficulty+1)/3)),P=>{let k=se();V(k,we,16724553,0,0,0,.39,.39,.39,!0),it(k,0,0,0,.6,16724553).rotation.x=ye/2;let O=Ct(e*e,D=>D).filter(D=>D!==t&&D!==r&&!s.includes(D)),G=O[Math.floor(i.random(O.length))],N=[G];for(let D=0;D<5;D++){let H=n[G];G=qs(G,H[Math.floor(i.random(H.length))],e),N.push(G)}return{t:k,route:N.concat(N.slice(1,-1).reverse())}});function _(){if(s.indexOf(o)<0||l>0||c.some(k=>k.end===o)){Je("Stop on an empty cyan seal first");return}c.push({end:o,steps:a.slice(),pawn:p(8519679)}),T(),He(22)}function T(){w=[],o=h=t,y.position.copy(u(t)),a=[t],l=S=0}$n("Rewind",_),pt("Return to entrance",T),pt("Undo echo",()=>{c.length&&ne.remove(c.pop().pawn),T()});function C(P){l>0||!n[o].includes(P)||(w=[qs(o,P,e)])}es=P=>C(["KeyW","KeyD","KeyS","KeyA"].indexOf(P)),de("#keys").textContent="Click a floor tile to walk    WASD step    Space rewind",pt("Freeze sentries",()=>{M.length&&(i.hint(),M.forEach(P=>P.t.visible=!1),M.length=0,Je("Sentries frozen"))}).hidden=!M.length,jn=()=>"<p>Send the orange keeper to a cyan ring. Rewind to leave a copy. Once all rings hold echoes, reach the gold exit. Red sentries reset the active walk. You can make short moves to wait for a gap.</p>",ni=P=>{Bc(e*2.77,1.29),S+=P,!l&&w.length&&(h=o,o=w.shift(),l=.21,a.push(o)),l=lt(0,l-P),y.position.lerpVectors(u(h),u(o),1-l/.21),c.forEach(O=>{let G=S/.21,N=Jt(O.steps.length-1,Math.floor(G));O.pawn.position.lerpVectors(u(O.steps[N]),u(O.steps[Jt(N+1,O.steps.length-1)]),G%1)}),E=0,A.forEach((O,G)=>{let N=c.some(D=>D.end===s[G]&&S>=(D.steps.length-1)*.21);N&&E++,O.visible=!N});let k=E===s.length;for(let[O,G]of M.entries()){let N=S*(1.2+O*.2),D=Math.floor(N)%G.route.length;G.t.position.lerpVectors(u(G.route[D]),u(G.route[(D+1)%G.route.length]),N%1),!k&&o!==t&&!s.includes(o)&&y.position.distanceTo(G.t.position)<.57&&(T(),i.fail(),Je("Caught. Your echoes remain."))}if(x.rotation.y=xt,x.scale.setScalar(k?.88:.39),!l&&o===r&&k){i.advance();return}Gt(k?"Reach the gold exit.":c.length===A.length?"Wait for the echoes to arrive.":"Walk to each cyan seal and rewind."+(M.length?" Dodge red sentries.":"")),i.status(E+" of "+A.length+" seals"),ln(R())};function R(){return a.length-1+" steps    "+c.length+" echoes"}}function Ey(i){let e=i.random,t=[[0,0],[-500,570],[-615,-610],[-495,154],[624,23],[10,-635],[-20,650],[158,-318],[-652,3],[-655,-316],[632,-595],[647,689]],[n,s]=t[i.region];n+=e(290)-145,s+=e(290)-145;let r=e(Mt),o=4+Math.floor(i.difficulty/3),a=Ct(o,(l,h)=>{r+=e(1.95)-.975;let u=118+e(128);function f(d){return Ne(d)>923?Math.sign(d)*(1846-Ne(d)):d}return n=f(n+U(r)*u),s=f(s+ie(r)*u),[n,s]}),c=1+(i.index+i.region*3+i.leg*5)%11;return{points:a,species:c}}function Ay(i){qd(i)}function Cy(i,e,t,n,s,r){let{points:o,species:a}=Ey(i),c=s(a),l=Yt.camp||0,h=Ct(3,T=>{let C=Pr(a);return ne.add(C),C.scale.multiplyScalar(.63+T*.065),C}),u=Dn(ne,0,0,0,10747869),f=!1,d=0,g=!1,v=0,m=0,p=Ct(26,()=>V(ne,tt,10485759,0,0,0,.115,.1,.27,!0)),y=it(ne,0,0,0,7,9502707);y.rotation.x=ye/2;let b=o[lt(0,l-1)],x=ae(),w=Jd(i);F.set(b[0],e(...b),b[1]+18);function S(){let T=o[l];x.set(T[0],e(...T),T[1]),n.visible=!0,n.position.copy(x),y.position.copy(x),y.position.y+=.51}S();function E(){let T=f?x:u.position;et=Math.atan2(F.x-T.x,F.z-T.z),Ft=f?-.13:ht(Math.atan2(T.y-F.y-5,11),-.8,.5)}function A(){let T=F.x+2,C=F.z-11;t(a,T,C),u.position.set(T,e(T,C)+5,C)}A(),E(),h.forEach((T,C)=>T.position.copy(F).add(ae((C-1)*2,0,4)));let M=pt("Face trail",E);M.dataset&&(M.dataset.key="F");let _=pt("Call herd",()=>{v>0||(d=6,v=11,He(24))});return _.dataset&&(_.dataset.key="C"),jn=()=>"<p>Storms slow the herd. Whistle when they fall behind, then let your call recharge. In bird form, descend before using your ability. Inhabit the animal beneath the blue light. Cross the valley with all three young animals. Lost animals follow your whistle. Use your ability at each spring when all three have caught up. Shift sprints. F faces the spring.</p>",{face:E,species:a,call:()=>_.onclick(),tick(T,C,R,P,k,O){if(g)return;M.hidden=!1,_.hidden=!f,O.hidden=!C,!R&&C===a&&!f&&(f=!0,u.visible=!1,Je("Three young follow your footsteps")),f&&C!==a&&(f=!1,A(),u.visible=!0,E());let G=i.difficulty>=2&&U(st*.16+i.leg)>.22;w(st,G),v=lt(0,v-T),_.textContent=v>0?"Call in "+Math.ceil(v)+"s":"Call herd",ne.fog.density=Vt(ne.fog.density,G?.012:.0036,T);let N=0,D=0;d=lt(0,d-T);for(let[j,le]of h.entries()){let K=F.clone().add(ae((j-1)*2.45,0,3+j*.77).applyAxisAngle(ae(0,1,0),et)).sub(le.position);K.y=0;let Y=K.length();if(f&&Y>.45){let Q=(c?35:17)*(d>0?2.6:G?.54:.9);le.position.addScaledVector(K,Jt(1,Q*T/Y)),le.rotation.y=Math.atan2(-K.x,-K.z)}le.position.y=e(le.position.x,le.position.z)+(c?2+j+U(xt*3+j)*.45:0),le.tick(xt+j,f&&Y>.45),Math.hypot(le.position.x-x.x,le.position.z-x.z)<18&&D++,N=lt(Y,N)}let H=Math.hypot(x.x-F.x,x.z-F.z);u.rotation.y=xt,p.forEach((j,le)=>{j.visible=f,f&&(j.position.lerpVectors(F,x,Jt(1,(le+1)*2.6/lt(H,1))),j.position.y=e(j.position.x,j.position.z)+.83+U(xt*3+le*.6)*.27,j.rotation.y=Math.atan2(x.x-F.x,x.z-F.z))});let Z=f&&H<11&&D===3,J=c&&k>15,q=[2,9].includes(C);if(Z&&J&&Gt("Descend below 15 m to meet the herd."),Gt(f?N>32?"Slow down and call the young back to you.":Z?J?"Descend below 15 m to meet the herd.":"Use "+r[C]+" to awaken the spring.":H<11?"Wait for the entire herd.":"Guide all three young to the golden spring.":"Find the "+rs[a].toLowerCase()+" near the blue light. Click to inhabit it."),i.status("Spring "+(l+1)+" of "+o.length+"    "+pi(f?x:u.position)),ln(rs[C]+"    "+(f?(G?"Storm    ":"")+"Herd distance "+Math.ceil(N)+" m"+(c?"    Height "+Math.ceil(k)+" m":""):"Seeking "+rs[a])),Z&&!J&&(!q||k>1.1)&&P>.51&&!R){if(l++,Yt.camp=l%o.length,os(),l===o.length){g=!0,i.advance();return}S(),E(),Je("The spring runs clear")}}}}var _i=!1,Sa=0,Ta=0,ts=0,ns=0,Lr=1,Lc=1,Mo=100,Ri=!1,Ks=!1,Qi=null,As=null;function Uo(){return!!wt&&qe!==2}function Gi(){_i=!1,Sa=Ta=0,ts=ns=0,Nn=null,document.pointerLockElement===zn&&document.exitPointerLock()}function Js(i){de("#options").hidden=!i,de("#menu").setAttribute?.("aria-expanded",String(i)),i&&Gi()}function du(){Ye||!de("#book").hidden||Uo()||(_i=!0,As=null,Sa=Ta=0,Je("Move the pointer from center to turn. Esc releases it."))}function Ry(){if(!(Uo()||Ye||!de("#book").hidden||Ks)){if(Ri||_i)return Gi();if(!zn.requestPointerLock)return du();try{zn.requestPointerLock()?.catch(du)}catch{du()}}}function yu(i){Ks=i,document.body.classList.toggle("shifting",i),ts=ns=0,Qi=null}if(typeof window<"u"){try{Mo=ht(Number(localStorage.getItem("elsewhere.look"))||100,25,200)}catch{}let i=de("#sensitivity");i.value=Mo,i.oninput=()=>{Mo=+i.value;try{localStorage.setItem("elsewhere.look",Mo)}catch{}},de("#menu").onclick=()=>Js(de("#options").hidden),de("#guide").onclick=()=>{Ir(),Ru("input")},document.addEventListener("pointerlockchange",()=>{_i=!1,Ri=document.pointerLockElement===zn,As=Nn=null,ts=ns=0,Ri&&Je("Press Esc to release the mouse")}),document.addEventListener("pointerdown",e=>{e.target.closest("aside")||Js(!1)})}function vu(i,e){Zt||Ks||Ye||document.body.classList.contains("listening")||Uo()||(ts-=i*Mo*36e-6,ns-=e*Mo*32e-6)}function Iy(i){if(_i){let t=n=>Math.sign(n)*Math.pow(lt(0,Ne(n)-.1),1.5);vu(t(Sa)*820*i,t(Ta)*510*i)}let e=1-Wt(-32*i);et+=ts*e,Ft=ht(Ft+ns*e,qe===2?-1.12:-1.42,qe===2?1.1:1.42),ts*=1-e,ns*=1-e,Lr=Vt(Lr,Lc,1-Wt(-12*i))}function Fu(){let i=qe===2&&!nn,e=innerWidth/2,t=innerHeight/2,n=de("#sight");n.hidden=Uo()||!i&&!Ri&&!_i;let s=1/0,r=null,o=1/0;Qi=null;let a=Re.getWorldDirection(ae());for(let c of Cr){if(!c.enabled||!c.obj.visible){c.el.hidden||(c.el.hidden=!0);continue}if(document.body.classList.contains("listening")&&!c.el.classList.contains("bell")){c.el.hidden=!0;continue}let l=c.obj.getWorldPosition(ae()),h=l.clone().sub(Re.position);if(h.dot(a)<=0||h.length()>=c.range){c.el.hidden=!0;continue}let u=l.clone();if(u.y+=i&&!c.el.classList.contains("bell")?c.dy*.32:c.el.classList.contains("bell")?2:0,u.project(Re),l.y+=c.dy,l.project(Re),Ne(l.x)>.99||Ne(u.y)>.98){c.el.hidden=!0;continue}let f=e*(1+u.x),d=t*(1-u.y),g=Math.hypot(f-e,d-t),v=i?ht(1.75*t/h.length(),44,92):36;if(g<v&&g<s&&(Qi=c,s=g),As&&!Ri&&!_i&&!Nn){let p=Math.hypot(As.x-f,As.y-d);p<v&&p<o&&(r=c,o=p)}c.el.hidden&&(c.el.hidden=!1);let m=Math.min(e,Math.max(48,12+c.el.textContent.length*3.8));c.el.style.left=ht(e*(1+l.x),m,innerWidth-m)+"px",c.el.style.top=ht(c.el.classList.contains("bell")?t*(1-l.y):Math.min(t*(1-l.y),d-(i?32:0)),18,innerHeight-28)+"px"}if(n.classList.toggle("ready",!!Qi),i){for(let l of Cr){if(l.el.hidden)continue;let h=l===(r||Qi)||l.priority||l.el.classList.contains("bell");l.el.classList.toggle("point",!h),l.el.classList.toggle("focused",h)}zn.style.cursor=Nn?"grabbing":r?"pointer":"grab";let c=matchMedia("(pointer:coarse)").matches?"Drag to look. Tap an animal to switch.":r||Qi?"E   "+((r||Qi).el.classList.contains("bell")?"":"Inhabit ")+(r||Qi).el.textContent:_i?"Move from center to turn. Esc to exit":Ri?"Aim at wildlife to switch":"Drag to look. Press L for free look.";de("#hint").textContent!==c&&(de("#hint").textContent=c)}return r}function Qd(i){if(Zt||Ks||Ye||!de("#book").hidden)return;!Ri&&!_i&&(As={x:i.clientX,y:i.clientY});let e=Fu();if((Ri||_i)&&Qi)return Qi.fn();if(qe===2&&e)return e.fn();vx(Ri||_i?{clientX:innerWidth/2,clientY:innerHeight/2}:i)}function Py(i){let e=se();e.visible=!1;let t=Ct(4,u=>{let f=new Un(1,1,1,60),d=new yt({color:[8190719,16767849,16775392,8781774][u],transparent:!0,depthWrite:!1,side:xn,blending:ji}),g=new Mn(f,d);return g.frustumCulled=!1,e.add(g),g}),n=Ct(3,u=>it(e,0,0,0,1,new yt({color:u===1?6291445:16769441,transparent:!0,depthWrite:!1,blending:ji}))),s=380,r=new cn,o=new Zn(new Float32Array(s*3),3);r.setAttribute("position",o);let a=new Vs(r,wu(new Os({color:16770729,size:.093,transparent:!0,depthWrite:!1,blending:ji})));a.frustumCulled=!1,e.add(a);let c=ae(),l=ae(),h=ae(0,1,0);return function(u,f,d,g,v){e.visible=u.u<1;let m=u.u,p=$e(.05,.93,m),y=U(p*ye),b=u.from.distanceTo(u.to);l.set(ie(u.dir),0,-U(u.dir));let x=ht(b*.17,2.3,7);function w(_){return c.lerpVectors(u.from,u.to,_).addScaledVector(l,U(_*ye)*Jt(3,b*.24)*ie(_*ye)),c.y=lt(c.y,i(c.x,c.z))+Vt(1.25,.74,_)+x*U(_*ye),c}let S=w(p).clone();d.position.copy(S),g.position.copy(S),g.intensity=35+y*82,d.scale.setScalar(.16+.23*y),t.forEach((_,T)=>{let C=_.geometry.attributes.position;for(let R=0;R<=60;R++){let P=R/60,k=ht(p-P*.65*(1-$e(.71,1,m))),O=12*k+m*5+T*ye*.5,G=(.1+.52*U(ye*k))*(1-P),N=(T===0?.13:.076)*(1-P)*(.45+y),D=w(k).addScaledVector(l,ie(O)*G).addScaledVector(h,U(O)*G);for(let H=0;H<2;H++){let Z=(H?1:-1)*N;C.setXYZ(R*2+H,D.x+l.x*Z,D.y+Z*U(O+1),D.z+l.z*Z)}}C.needsUpdate=!0,_.material.opacity=.87*(1-$e(.85,1,m))});for(let _=0;_<s;_++){let T=(_*.61803+m*.9)%1,C=ht(p-T*.46),R=_*2.39996+5*m,P=T*(.33+2*y+$e(.68,.96,m)*3),k=w(C).addScaledVector(l,P*ie(R));o.setXYZ(_,k.x+.55*P*U(_*37),k.y+P*U(R),k.z+.55*P*ie(_*34))}o.needsUpdate=!0,a.material.opacity=1-$e(.84,1,m),n.forEach((_,T)=>{let C=ht((m-.56-T*.056)*3.25);_.position.copy(u.to),_.position.y+=.7+C*(T===1?1:.24),_.scale.setScalar(.01+5*(1-(1-C)**2)),_.rotation.x=ye/2+(T-1)*.26,_.rotation.y=.24*U(T+m*3),_.material.opacity=U(C*ye)});let E=u.to.clone().addScaledVector(h,v?.5:1.46),A=Re.position.clone().lerp(E.clone().addScaledVector(f,-(v?8:5.8)*Lr).addScaledVector(h,.65).addScaledVector(l,.98),p);A.addScaledVector(l,y*Jt(4,1.4+b*.13)).addScaledVector(h,y*(x+.7)),A.y=lt(A.y,i(A.x,A.z)+1.1);let M=u.from.clone().addScaledVector(h,1.46).lerp(E,p).addScaledVector(f,6).lerp(S,y*.94);Re.position.copy(A),Re.lookAt(M),Re.rotateZ(.065*U(Mt*p)*y),Re.fov=_a()+y*14,Re.updateProjectionMatrix(),!u.chime&&m>.67&&(u.chime=!0,He(38,1.3))}}var wo=[["The ferryman","The last boat left in fog. Ring the bells from the far shore back to the pier.","A ferry knocks against the jetty. Its passenger is a fox with a ribbon in its teeth.","31221","reverse"],["Copper leaves","Each autumn the trees keep one note for themselves. Play the missing beat where the light fades.","A hundred copper leaves turn over. Each one bears a name.","121323","silent"],["The snow line","The mountain answers each low note with a high one. The middle note stays the same.","Snow slips off the roofs. Someone left two pairs of boots beside the door.","1332123","mirror"],["Water glass","The rushes lean with the wind. Answer the bells in reverse order.","A woman stands in the reeds. She holds a paper boat your sister made.","32312","reverse"],["The empty chair","A child has been tapping the same three notes on the kitchen table. Answer her.","The shutters fly open. A small voice asks if you will stay for supper.","132","echo"],["The beekeeper","The hive hums in two voices. Swap the low and high notes.","The beekeeper puts a jar on the sill. A single bee circles the sun.","21233","mirror"],["The falling star","Read the lanterns even when their sound falls away.","A falling star stops above the town. For the first time in years, it casts a shadow.","3112321","silent"],["The night garden","Repeat the gardener\u2019s tune. Watch for the double note.","The gate swings inward. Nine rows of lavender bend toward the mountain.","221312","echo"],["The last loom","Unpick the weaver\u2019s song. Start at the last note and work back to the first.","A strip of red cloth runs through every window. The loose end is tied around your wrist.","13231221","reverse"]];function zd([,,,i,e]){return e==="reverse"?[...i].reverse().join(""):e==="mirror"?[...i].map(t=>4-Number(t)).join(""):i}function Ly(i,e,t,n,s){let r=[12,16,19],o=[7207166,16764004,16748736],a=se(),c=se(a);a.visible=!1;let l=Ct(3,T=>{let C=se(c,(T-1)*3,0,0);V(C,Le,4405322,0,1,0,.23,4,.23),V(C,Rt,4016212,0,3.7,0,1.34,1.1,1.34);for(let O of[.75,3.2])V(C,Le,11893561,0,O,0,1,.15,1);let R=V(C,we,o[T],0,2,0,.65,1.04,.65,!0),P=it(C,0,2,0,1.2,o[T]),k=pn(C,["Z    Low","X    Middle","C    High"][T],()=>A(T),-.5,55);return k.el.className="tag bell",k.enabled=!1,{g:C,core:R,rim:P,label:k}}),h=null,u=null,f=0,d=-1,g="",v=-1,m=0,p=0,y=pt("Listen",w);y.hidden=!0,y.dataset&&(y.dataset.key="Q");let b=pt("Repeat tune",x);b.hidden=!0,b.dataset&&(b.dataset.key="Space");function x(){f=-.65,d=-1,g="",v=-1,p++}function w(){if(h){S();return}if(!u||Ks||Ye)return;Gi(),h=u;let T=h.stone.position;a.position.set(T.x,T.y-7,T.z),a.visible=!0,h.stone.visible=!1,l.forEach(C=>C.label.enabled=!0),document.body.classList.add("listening"),y.className=b.className="song",y.textContent="Leave",b.hidden=!1,p=0,x()}function S(){l.forEach(T=>T.label.enabled=!1),a.visible=!1,h=null,b.hidden=!0,y.textContent="Listen",document.body.classList.remove("listening")}function E(T,C=!0){v=T,m=.52,C&&He(r[T],1.5)}function A(T){if(!h||Ye||f<wo[h.id][3].length*.79)return;let C=wo[h.id],R=zd(C);if(R[g.length]!==String(T+1)){He(3),Je("Listen again"),x();return}if(E(T),g+=String(T+1),g===R){let P=h.id;e.add(P),ce.routes=[...e],vt(),h.windows.visible=!0,S(),y.hidden=!0,u=null,s(),kt(t[P],C[2]+(e.size===9?" The valley remembers every name.":""),a.position.clone(),6,13)}}function M(){u=null;for(let T of i){if(T.windows.visible=e.has(T.id),T.stone.visible=!T.windows.visible&&h!==T,!T.stone.visible)continue;T.stone.rotation.y=st*.6;let C=T.stone.position;Math.hypot(F.x-C.x,F.z-C.z)<16&&Ne(F.y-C.y)<22&&(u=T)}y.hidden=!u&&!h}function _(T){let[C,R,,P,k]=wo[h.id];f+=T,m-=T;let O=Math.floor(f/.79),G=O<P.length;O!==d&&G&&O>=0&&(d=O,E(+P[O]-1,k!=="silent"||O%2===0)),l.forEach(({core:D,g:H,rim:Z},J)=>{let q=J===v?ht(m*2):0;D.scale.setScalar(.43+.62*q),D.scale.y*=1.5,H.position.y=.13*U(xt*1.5+J)+q*.4,Z.scale.setScalar(1+.6*q),Z.rotation.y=.26*U(xt+J)}),Re.position.copy(a.position).add(ae(0,4.3,10.5)),Re.lookAt(a.position.clone().add(ae(0,1.9,0))),de("#chapter").textContent=t[h.id],de("h1").textContent=C,Gt(R),on(G?"Listen and watch":"Play your answer");let N=p>=3?zd(wo[h.id]):"";ln([...P].map((D,H)=>H<g.length?"\u25C6":N?"ZXC"[+N[H]-1]:"\u25C7").join("    "))}return{check:M,tick:_,play:A,get active(){return!!h},get nearby(){return u},toggle:w,listen:x}}var Sr=[[0,22,21,"Bury the pear seeds","The children packed their last lunch in this tin. A note inside asks for shade."],[2,22,21,"Graft a branch","A bee lands on your thumb. Its wings are dusted with blue pollen."],[1,-23,23,"Give pollen to the mason","She presses the pollen into wet clay. The bricks will bloom underwater."],[3,-23,23,"Dive for the clay hive","The bees have learned to breathe in silver bubbles."],[0,-25,-19,"Hide the hive in the cliff","The cliff starts to hum. Even the keeper can hear it."],[2,-25,-19,"Release the river bees","The first white flower opens on the roof of the archive."]];function Dy(i,e,t){let n=!1,s=ce.orchard||0,r=Dn(ne,0,0,0,8519665),o=se(),a=Ct(3,d=>{let[,g,v]=Sr[d*2],m=se(o,g,i(g,v),v);return ls(m,[[0,0,0,1.32],[4,0,3,.86],[-5,0,-3,1.04]],[16759981,16768966,16159657]),m}),c=Ct(32,()=>V(o,tt,16767561,0,0,0,.066,.058,.11,!0)),l=pt("River bees",()=>{n=!n,l.textContent=n?"Main story":"River bees",h()});function h(){if(!n)return;let[,d,g]=Sr[s];et=Math.atan2(F.x-d,F.z-g),Ft=-.1}function u(d){if(!n)return!1;let[g,v,m,p,y]=Sr[s];return d!==g?(Je("Set time to "+t[g]),!0):Math.hypot(F.x-v,F.z-m)>5?(h(),!0):(ce.orchard=++s,vt(),kt(p,y,r.position.clone(),4,4),s===Sr.length?(n=!1,l.hidden=!0):h(),!0)}function f(d){if(l.hidden=s===Sr.length||!!ce.ending,a.forEach((y,b)=>{y.visible=s>=b*2+1,y.scale.y=.24+d*.43,y.position.y=lt(i(y.position.x,y.position.z),e.position.y-.5)}),c.forEach((y,b)=>{y.visible=s>=2;let x=a[b%Math.floor(lt(s,2)/2)].position;y.position.set(x.x+U(xt+b*7)*4,x.y+2+U(xt*3+b),x.z+ie(xt*.73+b)*3)}),r.visible=n,!n)return!1;let[g,v,m,p]=Sr[s];return r.position.set(v,lt(i(v,m),e.position.y)+1.8,m),r.rotation.y=st,Gt(p+" in "+t[g]+"."),on("River bees    "+(s+1)+" of 6    "+pi(r.position)),ln(t[d]),wn.hidden=!1,wn.textContent=d!==g?"Find "+t[g]:Math.hypot(F.x-v,F.z-m)>5?"Face the grove":p,!0}return{use:u,tick:f}}var e0=["A gardener whistles the tune he taught his daughter before launch.","An engineer taps the hull. Three knocks mean the air still holds.","A nursery sends the sound of rain to children born in orbit.","The pilot asks you to leave one light burning on the landing strip.","A small voice answers the gardener. She knows the second verse."];function Fy(i,e){let t=!1,n=0,s=0,r=-1,o=new Set(ce.signals||[]),a=pt("Search radio",()=>{t=!t,s=n=0}),c=i.map((l,h)=>{let u=se(l);for(let f=0;f<4;f++){let d=se(u);d.rotation.y=f*ye/2;let g=se(d,e[h][3]+5,0,0);V(g,we,16772039,0,0,0,.36,.44,1),Ue(g,9895935,0,0,0,1.78,.075,.42,!0)}return u});return function(l,h,u){if(c.forEach((v,m)=>{v.visible=o.has(m),v.rotation.set(m*.53,st*.23,m*1.13)}),(r!==h||u)&&(t=!1,s=n=0,r=h),a.hidden=u||o.has(h),a.textContent=t?"Cancel search":"Search radio",!t)return!1;let f=U(n*1.27+h)*.76;n+=l*(.65+.08*h);let g=Ne(U(n*2.3)-f)<.29;return Gt("Hold Space or press the dial while the needle is inside the band. Release outside it."),ln("Reception    "+Math.floor(s*100)+"%"),on(e[h][5]+"    "+o.size+" of 5 recordings"),t0(U(n*2.3),f,.29),wn.hidden=!0,(un.Space||Ea)&&(s=ht(s+l*(g?.46:-.32))),s>=1&&(o.add(h),ce.signals=[...o],vt(),t=!1,kt("A voice from "+e[h][5],e0[h],null,5)),!0}}var Ea=!1;function t0(i,e=0,t=.43){let n=de("#tuner");n.hidden=!1,n.style.left="50%",de("#band").style.width=t*100+"%",de("#band").style.left=50*(1+e-t)+"%",de("#needle").style.left=50*(i+1)+"%",de("#needle").style.background=Ne(i-e)<t?"#8dffcf":"white"}de("#tuner").onpointerdown=i=>{i.currentTarget.setPointerCapture(i.pointerId),Ea=!0};de("#tuner").onpointerup=de("#tuner").onpointercancel=()=>Ea=!1;var Tc=[["Rain fern",[1,2,3],"Cold dew wakes the fern. It feeds on cinders."],["Glass orchid",[2,1,3,1],"A flower grows a second window. You can see your grandfather waving."],["Cinder vine",[1,3,1,2,3],"A vine stitches the crack in the ceiling. Warm rain falls on the desk."],["Night fruit",[2,3,1,2,3,4],"A tiny moon ripens in your hand. It will keep the sun company."]];function Uy(i,e){let t=ce.garden||0,n=!1,s=0,r=Tc.map((a,c)=>{let l=se(i,(c-1.5)*2,0,-.3);for(let h=0;h<12;h++){let u=se(l,0,.13*h,0);u.rotation.y=h*2.4,V(u,Le,5535320,0,0,0,.035,.19,.035),V(u,we,h<6?6008697:[6422514,16751317,16760440,14071295][c],.24,0,0,.29,.056,.1,h>=6).rotation.z=.38}return l}),o=pt("Winter garden",()=>{n=!n,s=0});return{enter(a){if(!n)return;let c=Tc[t][1];if(!(s>=c.length)){if(c[s]!==a){s=0,Je("The seed cooled. Return to the observatory.");return}s++,He(18+s*2)}},tick(a,c,l,h){if(r.forEach((g,v)=>{g.visible=v<t,g.rotation.y=U(xt+v)*.34}),o.hidden=t===4||!!l||!n&&(a!==0||t===3&&h<4),o.textContent=n?"Put seed away":"Winter garden",!n)return!1;let[u,f,d]=Tc[t];return!l&&a===0&&s===f.length?(ce.garden=++t,vt(),n=!1,kt(u,d,r[t-1].position.clone(),5,3),!1):(!a&&s>0&&s<f.length&&!l&&(s=0),Gt(s===f.length?"Bring the seed back to the observatory.":s===0&&a!==0?"Return home to collect a new seed.":"Carry the seed through these worlds in order."),on(s===f.length?"Return home":f.slice(s).map(g=>e[g]).join(" then ")),ln(u+"    "+s+" of "+f.length),!0)},get active(){return n}}}function ky(i,e){let t=new Set(ce.rescued||[]),n=!1,s=0,r=pt("Rescue a spirit",()=>{n=!n,s=0}),o=Ct(3,a=>{let c=[-8,7,-5][a]*(i%2?-1:1),l=[10,6,-3][a],h=Dn(ne,c,1.52,l,16746448),u=pn(h,"Follow",()=>e(ae(c,0,l)),1.1);return{a:h,label:u}});return{reset(){s=0},tick(a,c){r.hidden=c||!a||t.has(i),r.hidden&&(n=!1),r.textContent=n?"Leave the spirit":"Rescue a spirit",o.forEach(({a:l,label:h},u)=>{l.visible=h.enabled=n&&s===u,l.rotation.y=xt,l.visible&&Math.hypot(l.position.x-F.x,l.position.z-F.z)<1.8&&(l.visible=h.enabled=!1,s++,He(17+u*5))}),n&&(s===3?(t.add(i),ce.rescued=[...t],vt(),Je("A spirit follows you through the gate"),n=!1):(Gt("Catch all three pink lights before the bell rings."),on("Spirit "+(i+1)+"    "+(s+1)+" of 3    "+pi(o[s].a.position))))}}}var Uu=(()=>{let i=["Story","Sky story","Expeditions"],e=0,t="",n=-1/0;function s(h,u){return"elsewhere.active.1."+h+"."+u}function r(h){try{return lt(0,Number(localStorage.getItem(h))||0)}catch{return 0}}function o(){if(e&&t){try{localStorage.setItem(t,String(r(t)+e))}catch{}e=0}}function a(h,u,f){let d=h-n;n=h;let g=s(qe,nn?1:wt?2:0);if(t!==g){o(),t=g;return}!f||!u||d<=0||d>.75||(e+=d,e>=10&&o())}typeof window<"u"&&(window.addEventListener("pagehide",o),window.addEventListener("blur",o));function c(){o();let h=i.map((d,g)=>r(s(qe,g))),u=h.reduce((d,g)=>d+g,0),f=d=>d>=3600?Math.floor(d/3600)+" h "+Math.floor(d%3600/60)+" min":d>=60?Math.floor(d/60)+" min":Math.floor(d)+" s";return"<h3>Active play on this device</h3><p>"+f(u)+" in "+l()+"</p>"+i.map((d,g)=>"<div>"+d+"    "+f(h[g])+"</div>").join("")+"<p>Estimates include retries. The timer stops in menus, during films and after 15 seconds without input. Only this browser stores the times.</p>"}function l(){return de("h1").textContent}return{frame:a,flush:o,report:c}})(),nn=!1,ku=null,_u=null,Do=[{name:"The drowned meridian",start:"At noon the sea climbed the clock tower. My mother is still up there, winding it by hand.",colors:[6834529,16757868,1332326,16102499,9060661],night:.14,stops:[["The brass quay",0,14,-36,"The tide runs backwards when I touch the hour hand."],["The dry cistern",-74,8,-69,"Below the water, a second town still waits for sunrise."],["The sundial",59,43,-91,"Mother has two keys. One opens the locks. The other stops time."]],choice:["Open the locks","Stop the clock"],fork:[["The spillway",92,10,28,"The lower town empties into a river. Someone rings a school bell."],["The frozen wave",-94,56,33,"Every drop hangs in the air. Mother walks across the water."]],end:["The minute hand",0,65,-118],ends:["Across the new river, two towns build a bridge from the old clock hands.","Mother puts the spring in my palm. Tomorrow, she says, we can take our time."]},{name:"The long return",start:"Four people left the orbital nursery. The launch manifest has five names. Find the missing pressure suit.",colors:[1643341,7423844,2103372,8711679,13323554],night:1,stops:[["Service dock",0,21,-41,"Oxygen is still flowing into the fifth suit."],["Relay seven",83,48,-24,"A tiny voice counts the stars. Someone is hiding in the service pod."],["Cold storage",-43,14,-94,"The child will come out if we promise to take the greenhouse too."]],choice:["Tow the greenhouse","Carry the seeds"],fork:[["The freight arm",89,60,53,"The greenhouse is heavy. Our engines are running hot."],["The seed vault",-89,10,31,"She makes me count all forty envelopes before we leave."]],end:["Docking cradle",0,77,-115],ends:["The first thing the rescue crew sees is a lemon tree drifting through the airlock.","We plant the first seed in a boot. She writes her name on the side."]},{name:"The wind nursery",start:"My sister taught me the call of the sailback. Tonight a calf answers from the other side of the storm.",colors:[2384267,16763025,1267556,8781789,15690054],night:.18,stops:[["Reed island",0,17,-34,"A strip of red cloth hangs from a fin. My sister found this calf before I did."],["The kelp forest",-73,8,-49,"It can hear me, but it is afraid to cross the open water."],["Cloud shelf",68,49,-83,"Two calls answer. Its mother is high above us. The rest of the pod has gone south."]],choice:["Follow its mother","Lead the pod back"],fork:[["The nesting cliff",-86,67,-91,"Its mother circles once and lowers a wing."],["Shelter bay",81,11,55,"One by one the missing sailbacks rise from the mist."]],end:["The crown",0,70,-122],ends:["The calf falls asleep against her wing. For a moment I feel my sister\u2019s hand in mine.","The whole pod takes up our call. Nine towns hear the tune before morning."]},{name:"The glass ocean",start:"A hairline crack runs across Grandfather\u2019s last globe. Inside it, the people have started to see our sky.",colors:[2500955,16625083,5780597,16762608,7366616],night:.68,stops:[["The prism",0,18,-38,"The first shard holds a street. Every door has my number."],["The rose window",74,37,-65,"A girl in the glass copies every move I make except one. She waves."],["The blue kiln",-64,13,-70,"She asks me to leave a way out. The glassmaker taught me never to leave a seam."]],choice:["Cut a doorway","Make a window"],fork:[["The thin place",-94,47,50,"There is a warm breeze on both sides of the glass."],["The lens",84,22,36,"She draws a map in the condensation. A second sun shines through."]],end:["The inner sky",0,56,-118],ends:["In the morning two sets of footprints cross the glassmaker\u2019s desk.","Every night she lights a lamp. Every night I light one too."]},{name:"The last crossing",start:"The ferryman counted six souls on the pier. A seventh shadow keeps pace with my boat.",colors:[530493,9397647,1517376,9694463,5069191],night:.96,stops:[["The jetty",0,10,-32,"A bell rings where the boat was a moment ago."],["The drowned choir",-76,20,-65,"The shadow follows my old footsteps. It knows my brother\u2019s name."],["Vigil tower",67,39,-78,"I remember now. The seventh shadow is the part of me that stayed with him."]],choice:["Invite it aboard","Give it the boat"],fork:[["The quiet bend",78,9,40,"It sits beside me. For once the oars dip together."],["The far shore",-84,29,42,"It sails away alone. I find I can walk on the river."]],end:["The seventh bell",0,59,-109],ends:["The ferryman counts again. Six souls. My shadow is finally under my feet.","Long after I have gone home, a lamp moves on the river. Someone else is getting a ride."]}];function Ec(i,e,t=!1){let n=(l,h,u)=>Math.atan((.028*U(h-l*.27)-l*.00756*ie(h-l*.27)-u*.054)/.24),s=se(i),r=[],o=[],a=e[4],c=e[3];V(s,we,a,0,0,.15,.85,.44,1.82),V(s,we,16772557,0,-.18,-.16,.8,.29,1.54);for(let l of[-1,1]){V(s,we,1318968,.61*l,.07,-.83,.19,.14,.25),V(s,we,c,.735*l,.1,-.95,.085,.075,.106,!0);let h=new Un(1,1,32,12),u=h.attributes.position,f=h.attributes.uv,d=[];for(let v=0;v<u.count;v++){let m=f.getX(v),p=f.getY(v),y=Pn(a).lerp(Pn(c),$e(.52,.96,m)*.84);(p<.12||p>.94||Ne(m-.7)<.03)&&(y=Pn(16770732)),d.push(...y.toArray())}h.setAttribute("color",new Bt(d,3));let g=V(s,h,new gn({vertexColors:!0,side:xn,roughness:.56,metalness:.2}));g.frustumCulled=!1,r.push({side:l,shape:h,pos:u,uv:f})}for(let l=0;l<19;l++){let h=.25*(1-l/22);o.push(V(s,we,l%5===0?c:a,0,0,1+l*.24,h,h,.24,l%5===0))}if(!t){let l=Bn();s.add(l),l.scale.setScalar(.48),l.position.set(0,.28,0),l.tick(0,!1),s.rider=l}return s.flap=(l,h,u)=>{let f=l*2.7;for(let{side:d,shape:g,pos:v,uv:m}of r){for(let p=0;p<v.count;p++){let y=m.getX(p),b=m.getY(p),x=U(f-y*2.5+b*.65);v.setXYZ(p,d*(.28+y*4.5),y*(.28+x*(h?1.45:.73)+u*d*.42)+U(b*ye)*.23,(b-.5)*(3.1*(1-y**1.32)+.06)+y*y*1.65-.2)}v.needsUpdate=!0,g.computeVertexNormals()}o.forEach((d,g)=>{d.position.x=g*.028*U(f-g*.27)-u*g*.054,d.position.y=g*.022*ie(f*.7-g*.22),d.rotation.y=n(g,f,u)}),s.rider&&(s.rider.tick(l,!1),s.rider.rotation.x=-.29+(h?-.2:0),s.rider.rotation.z=u*.28)},s}function Ny(i,e){let t=[7354181,3418963,3425875,7423856,2570062][i],n=[],s=[],r=[],o=[],a=se(ne,0,0,-161),c=[];function l(u,f,d,g,v=0){let m=it(u,0,d,0,f,g);return m.rotation.x=v,m}for(let u=0;u<65;u++){let f=u*2.4,d=U(f)*Fe(185,279),g=ie(f)*Fe(183,252),v=Fe(18,102);g<0&&Ne(d)<90||s.push([d,0,g,Fe(14,37),v,32,t,0,f,.12*ie(f)])}if(i===0){for(let d=-3;d<=3;d++){let g=d*21,v=82-Ne(d)*11;Ue(a,t,g,v/2,0,16,v,15),V(a,Rt,3438963,g,v+9,0,11,23,11);for(let m=0;m<v-4;m+=8)Ue(a,e[3],g,m,0,17,.51,16,!0)}let u=se(a,0,74,13);for(let d=0;d<12;d++)Ue(u,16773056,23*U(d*ye/6),23*ie(d*ye/6),0,1,4,1,!0).rotation.z=-d*ye/6;l(u,26,0,e[3]),l(u,22,0,e[3]);let f=se(u);Ue(f,e[3],0,10,1,1,21,1,!0),c.push(d=>f.rotation.z=-d*.36)}else if(i===1){let u=se(a,0,108,-57);kc(u,68,14111284);for(let d=0;d<8;d++)l(u,85+d*2.1,0,d%3===0?e[3]:12083550,1.25).rotation.z=.4;u.rotation.z=.4;let f=se(a,0,57,0);l(f,46,0,e[3]);for(let d=0;d<8;d++){let g=se(f);g.rotation.z=d*ye/4,Ue(g,t,0,24,0,2,45,3),Ue(g,16767661,0,46,0,18,7,6),Ue(g,e[3],0,46,3.1,15,1,1,!0)}c.push(d=>f.rotation.z=d*.085)}else if(i===2){for(let u of[-1,1]){let f=se(a,u*35,0,0);for(let d=0;d<10;d++){let g=-u*32*(d/10)**3;V(f,tt,6633520,g,10*d+2,0,16-d*.65,18,16-d*.55);for(let v=0;v<4;v++){let m=v*1.57+d*.8;d>=6&&r.push([u*35+g+ie(m)*19,10*d+3,-161+U(m)*19,3.8])}}}for(let u=0;u<15;u++){let f=Fe(24,72),d=Fe(-62,62),g=se(a,d,102,Fe(-14,14));V(g,Le,3230038,0,-f/2,0,.18,f,.18),V(g,we,e[3],0,-f,0,.86,1.9,.86,!0),c.push(v=>g.rotation.z=.05*U(v+u))}}else if(i===3){for(let u=0;u<5;u++){let f=se(a,0,52,0);f.rotation.z=u*.66,l(f,35+u*6,0,u%2?16747137:e[3]);for(let d=0;d<8;d++)V(f,new Gs(1),e[4],(35+u*6)*ie(d*.7854),(35+u*6)*U(d*.7854),0,3,6,3);c.push(d=>f.rotation.y=.94*U(d*.26+u))}V(a,we,16773044,0,52,0,20,20,20,!0)}else{for(let f=-4;f<=4;f++){let d=100-Ne(f)*13;Ue(a,t,f*18,d*.5,0,9,d,10),V(a,Rt,4007766,f*18,d+14,0,9,32,9);for(let g=0;g<3;g++)Ue(a,e[3],f*18+g*2-2,d-17,5.1,.38,25,1,!0)}let u=se(a,0,65,23);V(u,new Ln(7,15,24,32),12086837,0,-8,0),l(u,15,-20,16759910,ye/2),V(u,we,e[3],0,-24,0,4,4,4,!0),c.push(f=>u.rotation.z=U(f)*.31)}for(let u=0;u<70;u++){let f=u*2.3999,d=Fe(42,173),g=U(f)*d,v=ie(f)*d,m=Fe(1,10);Ne(g)<14||v<-135||(s.push([g,-.7,v,8,m,8,t,0,f,0]),i===2||i===0?r.push([g,m-.9,v,Fe(.7,1.7)]):n.push([g,m+2,v,2,Fe(6,19),2,t,0,f,.1]))}for(let u=0;u<200;u++){let f=Fe(-128,128),d=Fe(-128,120),g=Fe(1,5);o.push([f,g,d,.13,.52,.13,e[3]])}r.length&&ls(ne,r,i===2?[13785142,16758844,15426348]:[2388325,3446657,7648877]),n.length&&_e(ne,Ge,n),_e(ne,tt,s);let h=_e(ne,we,o,!1,new yt);return u=>{for(let f of c)f(u);h.position.y=.67*U(u),h.rotation.y=u*.01}}function zy(i){let e=Do[i],t=e.colors;js(t[0],t[1],.0039),jt.material.uniforms.night.value=e.night;let n=wa(t[2],0);n.scale.setScalar(3);let s={value:0},r=Ny(i,t),o=Ec(ne,t),a=Ec(ne,t,!0);a.scale.setScalar(.54);let c="elsewhere.flight.1."+i,l={leg:0,choice:-1,history:[]};try{Object.assign(l,JSON.parse(localStorage.getItem(c)||"{}"))}catch{}let h=()=>{try{localStorage.setItem(c,JSON.stringify(l))}catch{}},u=l.leg,f=l.choice,d=!1,g=!1,v=()=>[...e.stops,e.fork[lt(0,f)],e.end],m=z=>ae(...v()[z].slice(1,4)),p=ae(),y=ae(),b=0,x=0,w=0,S=!1,E=!1,A=se(),M=it(A,0,0,0,6,new yt({color:t[3]})),_=Dn(A,0,0,0,16773042),T=9,C=pn(_,"Fly here",()=>{E?Eo?.():ge()},3,360),R=Ct(18,z=>V(ne,tt,t[3],0,0,0,.12,.1,.35,!0)),P=se(),k=Ct(26,z=>V(P,tt,t[3],0,0,0,.14,.14,.14,!0)),O=["Set the hour","Cool engines","Call the calf","Turn prism","Leave echo"],G=l.choice===1&&i===0,N=pt(e.choice[0],()=>Se(0)),D=pt(e.choice[1],()=>Se(1)),H=pt("Main story",()=>Oc(!1)),Z=0,J=0,q=!1,j=["Advance the clock to the requested hour.","Brake and hold still to dock. Tap to vent heat.","Call when the calf comes close to you.","Match the colours in the lantern.","Leave an echo and fly clear. Return after it lights up."],le=[8185595,16755783,16744879,13565830],W=["blue","amber","rose","green"],K=()=>u===0?ae(0,19,36):m(u-1);function Y(){p.copy(m(Jt(u,4))),A.position.copy(p),x=Z=J=0,w=0,q=S=!1,y.set(0,0,0),Q()}function Q(){let z=p.clone().sub(F);et=Math.atan2(-z.x,-z.z),Ft=Math.atan2(z.y,Math.hypot(z.x,z.z)),ts=ns=0}function ge(){if(!(d||g)){if(S){S=!1;return}Q(),S=!0}}function Se(z){!d||Ye||(l.choice=f=z,d=!1,h(),Y(),G=f===1&&i===0,Je(e.choice[z]),xe())}function Te(){if(g||d||Ye)return;let z=v()[u];u++,l.leg=u,h(),He(19),He(26),u===3&&f<0&&(d=!0),u===5&&(g=!0,l.history=[...new Set([...l.history,f])],h()),!d&&!g?Y():(y.set(0,0,0),S=!1),xe(),kt(z[0],g?e.ends[f]:z[4],o.position.clone(),5.5,7)}function L(){if(!(Ye||d)){if(g){l.leg=0,l.choice=-1,h(),Oi(i);return}if(!E){ge();return}i===0&&(J=(J+1)%12,He(13+J),J===(u*5+2+(f===1?3:0))%12&&Te()),i===1&&(x=Jt(1,x+.18),y.multiplyScalar(.25),He(13+Math.floor(x*10))),i===2&&(a.position.distanceTo(F)<6?(Z++,He(19+Z*3),w=0,Z>=2&&Te()):Je("Wait for the calf to fold its wings")),i===3&&(J=(J+1)%4,He(14+J*4)),i===4&&!q&&(q=!0,S=!1,He(15))}}function X(){!E||i!==3||d||g||Ye||(J===re()?(Z++,He(24),Z===3&&Te()):(Z=0,Je("The lantern went dark. Try the first colour again.")))}function re(){return(u+Z*(f===1?3:1)+1)%4}let ue=pt("Seal colour",X);es=z=>{if(De.active){z==="KeyF"&&De.pointAtGate();return}z==="KeyF"&&Q(),z==="KeyQ"&&X()};function xe(){if(E=F.distanceTo(p)<T,C.el.textContent=E?O[i]:"Fly here",A.visible=C.enabled=!d&&!g,N.hidden=D.hidden=!d,ue.hidden=i!==3||!E||d||g,H.hidden=!g,$n(g?"Fly again":d?"":E?O[i]:S?"Brake":"Fly to beacon",L),d){Gt(e.stops[2][4]),on("Choose your course"),ln("");return}if(g){Gt(e.ends[f]),on("Landing complete"),ln(l.history.length+" of 2 endings");return}let z=p.distanceTo(F),I=Math.round(p.y-F.y);on(v()[u][0]+"    "+Math.ceil(z)+" m    "+pi(p).split(" ")[0]+(Ne(I)>3?"    "+Ne(I)+" m "+(I>0?"above":"below"):""));let ee=E?j[i]:"Follow the lights or select the beacon to glide there.",pe="";i===0&&E&&(pe="Hand "+(J||12)+"    Set to "+((u*5+2+(f===1?3:0))%12||12)),i===1&&E&&(pe="Docking    "+Math.floor(x*100)+"%"),i===2&&E&&(pe="Calls    "+Z+" of 2",a.position.distanceTo(F)<6&&(ee="Call now while the calf is close.")),i===3&&E&&(pe="Prism    "+W[J]+"    Need "+W[re()],ee="Turn to "+W[re()]+", then seal the colour. "+Z+" of 3 sealed."),i===4&&q&&(ee=x?"Return to the echo.":"Move at least 15 m away from the echo.",x||$n("Fly clear",()=>{y.set(0,0,135),S=!1,Ft=0,et=0}),pe=x?"Echo awake":"Echo waiting"),Gt(ee),ln(pe||"Crossing "+(u+1)+" of 5")}u>=5&&(g=!0),d=u===3&&f<0,F.copy(K()),Y(),de("#chapter").textContent="Sky story",de("h1").textContent=e.name,de("#keys").textContent="WASD   Fly and turn    Drag to steer    Space   Interact    F   Face beacon    Shift   Accelerate"+(i===3?"    Q   Seal colour":""),de("#choose").textContent="Main story",de("#reset").textContent="Retry crossing",de("#trips").textContent="Expeditions",jn=()=>"<h3>"+e.name+"</h3><p>"+e.start+"</p><p>"+j[i]+"</p>"+zi("Flight log",v().map((z,I)=>u>I?z[4]||e.ends[f]:"Undiscovered"),z=>z<u)+zi("Endings",e.choice,z=>l.history.includes(z));let De=Oy(i,l,h,y,()=>{F.copy(K()),Y(),xe()}),me=Jd({region:i===3?10:3,code:235+i}),Ae=et,Ie=i===2?Ct(3,z=>{let I=Ec(ne,[...t.slice(0,4),1730439],!0);return I.scale.setScalar(z===0?4:1.4),I}):[],nt=z=>{r(z);let I=!De.active&&!g&&u===2&&(i===2||i===3||i===4);me(z,I),ne.fog.density=I?.007:.0039,Ie.forEach((pe,Ee)=>{if(pe.visible=u>=3&&(Ee===0||f===1),!pe.visible)return;let Me=z*.24+Ee*.34;pe.position.set(54*ie(Me),53+5*U(Me*3)-Ee*6,-90+21*U(Me)+Ee*7),pe.rotation.y=ye-Me,pe.flap(z*.53+Ee,!1,0)}),o.flap(z,y.length()>13,b),a.flap(z+1.1,a.position.distanceTo(F)>6,-b);let ee=i===2&&E?8+5*ie(w*2.25):6;a.position.copy(F).add(ae(ie(z*.45)*ee,1.4+U(z*2),U(z*.45)*ee)),a.rotation.y=-z*.45,a.visible=i===2||u>=3,A.lookAt(Re.position),_.rotation.y=z,M.rotation.z=z*.3,i===3&&M.material.color.set(le[J]),i===0&&(n.material.uniforms.clock=G?s:Cs,n.material.uniforms.sea.value.set(G?8969706:t[2]))};ku=nt,ni=z=>{if(De.active?!De.over:!d&&!g){let pe=+!!un.KeyD-+!!un.KeyA+Bi[0],Ee=+!!un.KeyW-+!!un.KeyS-Bi[1];Ne(Ee)+Ne(pe)>.08&&(S=!1),et-=pe*z*1.55;let Me=ae(0,0,-1).applyEuler(new An(Ft,et,0,"YXZ")),rt=ae(),ze=un.ShiftLeft?37:19;if(i===1&&f===0&&(ze*=.7),S&&!De.active){let ot=p.clone().sub(F);ot.length()<4?(S=!1,y.multiplyScalar(.15)):rt.copy(ot).normalize().multiplyScalar(Jt(ze,ot.length()*1.7))}else rt.copy(Me).multiplyScalar(Ee*ze);y.lerp(rt,1-Wt(-z*5.8)),F.addScaledVector(y,z),F.x=ht(F.x,-145,145),F.z=ht(F.z,-137,146),F.y=ht(F.y,4,118),b=Vt(b,ht((et-Ae)*9,-.62,.62),1-Wt(-z*5)),Ae=et}o.position.copy(F),o.rotation.set(Ft*.66,et,b,"YXZ");let I=ae(0,0,-1).applyEuler(new An(Ft,et,0,"YXZ"));if(Re.position.copy(F).addScaledVector(I,-12*Lr),Re.position.y=lt(2.2,Re.position.y+4.7),Re.lookAt(F.clone().addScaledVector(I,9).add(ae(0,2,0))),De.active){S=!1,A.visible=C.enabled=!1,N.hidden=D.hidden=ue.hidden=H.hidden=!0,P.visible=!1,R.forEach(pe=>pe.visible=!1),De.animate(z),De.show(),nt(st);return}De.show();let ee=F.distanceTo(p);R.forEach((pe,Ee)=>{pe.visible=!g&&!d&&ee>T,pe.position.lerpVectors(F,p,(Ee+st%1)/19),pe.lookAt(p)}),E=ee<T,w+=z,i===1&&E&&!d&&!g&&(x=ht(x+(y.length()<1.8?.19:-.1)*z),x>=1&&Te()),i===4&&q&&!g&&!d&&(ee>15&&(x=1),x&&E&&Te()),P.position.copy(p),P.visible=q&&!d&&!g,k.forEach((pe,Ee)=>pe.position.set(4*ie(Ee*.242+st),4*U(Ee*.242+st),U(st*2+Ee))),x&&i===4&&P.scale.setScalar(1.6),nt(st),xe()},_u=l}function Oc(i){wt&&os(),wt=0,nn=i,Oi(qe)}de("#flight").onclick=()=>Oc(!nn);var By=[[[0,19,-19],[-35,17,-50],[-78,12,-92],[-46,40,-103],[18,65,-88],[69,48,-64],[86,17,16],[52,10,71],[-42,17,94],[0,19,36]],[[0,29,-19],[36,54,-47],[94,74,-63],[104,38,-9],[73,24,66],[0,49,103],[-62,83,60],[-76,44,1],[-52,17,-75],[0,19,36]],[[0,15,-20],[28,12,-51],[65,36,-89],[28,67,-105],[-21,71,-104],[-75,37,-75],[-105,17,-18],[-73,25,37],[-39,42,89],[0,19,36]],[[0,24,-21],[-27,42,-63],[-78,61,-62],[-87,26,10],[-24,11,49],[41,36,51],[92,64,-4],[68,31,-63],[21,21,-91],[0,19,36]],[[0,14,-22],[20,10,-65],[58,24,-92],[94,52,-41],[61,39,8],[22,15,57],[-38,23,81],[-87,40,49],[-58,17,-19],[0,19,36]]];function Oy(i,e,t,n,s){let r=By[i].map(x=>ae(...x)),o=!1,a=0,c=0,l=[],h=!1,u=se();u.visible=!1;let f=r.map((x,w)=>{let S=se(u);return S.position.copy(x),S.lookAt(r[(w+r.length-1)%r.length]),it(S,0,0,0,8.5,new yt({color:10288618,transparent:!0,opacity:.42}))}),d=se(u);for(let x of[-1,1])V(d,we,10747894,x*1.4,0,0,1.94,.15,.75,!0).rotation.z=.25*x;let g=pt("Time trial",m),v=pt("Leave trial",()=>{o=!1,u.visible=!1,s()});v.hidden=!0;function m(){Gi(),o=!0,h=!1,c=0,l=[],a=0,F.set(0,19,36),n.set(0,0,0),u.visible=!0,p(),He(14),y()}function p(){let x=r[a].clone().sub(F);et=Math.atan2(-x.x,-x.z),Ft=Math.atan2(x.y,Math.hypot(x.x,x.z)),ts=ns=0}function y(){if(g.hidden=o,v.hidden=!o,!o)return;let x=e.bestTime?"Best "+e.bestTime.toFixed(2)+" s":"First attempt";if(h){$n("Try again",m),Gt("Circuit complete. Race your fastest flight."),ln(c.toFixed(2)+" s"),on(x);return}let w=r[a];$n("Face next gate",p),Gt("Fly through the gold gates. Hold W to fly and Shift to sprint."),on("Gate "+(a+1)+" of 10    "+pi(w)+"    "+Math.round(w.y-F.y)+" m vertical"),ln(c.toFixed(2)+" s    "+x)}function b(x){if(h)return;(n.length()>.05||c)&&(c+=x),l.length<3e3&&l.length<=c*8&&l.push(F.toArray().map(E=>Math.round(E*10)/10));let w=e.track,S=c*8|0;if(d.visible=!!w?.[S+1],d.visible){let E=ae(...w[S+1]);d.position.set(...w[S]).lerp(E,c*8-S),d.lookAt(E)}F.distanceTo(r[a])<8.5&&(He(15+a*2),++a===r.length&&(h=!0,n.set(0,0,0),(!e.bestTime||c<e.bestTime)&&(e.bestTime=c,e.track=l,t()))),f.forEach((E,A)=>{E.visible=A>=a,E.material.opacity=A===a?1:.23,E.material.color.set(A===a?16763480:9106431)})}return{show:y,animate:b,pointAtGate:p,get active(){return o},get over(){return h}}}function n0(){let i=se(),e=se(i,0,1,0),t=se(e),n=se(t,0,.74,0),s=new Map,r=16102748,o=7288352,a=11228977,c=3155254,l=1532520,h=1523530,u=12219477,f=2628906,d=qe===4?14764328:14172185;function g(T,C,R,P,k,O,G,N,D,H=0,Z=0){let J=s.get(T);J||s.set(T,J={p:[],c:[],idx:[]});let q=J.p.length/3,j=Pn(R),le=new An(Z,0,H),W=ae(),K=C.attributes.position;for(let Y=0;Y<K.count;Y++)W.fromBufferAttribute(K,Y).multiply(ae(G,N,D)).applyEuler(le),J.p.push(W.x+P,W.y+k,W.z+O),J.c.push(j.r,j.g,j.b);if(C.index)for(let Y of C.index.array)J.idx.push(q+Y);else for(let Y=0;Y<K.count;Y++)J.idx.push(q+Y)}let v=(T,...C)=>g(T,we,...C),m=(T,...C)=>g(T,Le,...C);((T,C,R,P=1)=>{let k=new lo(R.map(([O,G])=>new Et(G,O)),gt?8:16);g(T,k,C,0,0,0,1,1,P),k.dispose()})(t,l,[[-.25,.35],[-.19,.35],[-.02,.25],[.15,.235],[.21,.27],[.45,.32],[.54,.31],[.63,.135]],.74),m(t,o,0,.085,0,.273,.092,.204),m(t,r,0,-.221,0,.357,.027,.269),v(e,c,0,-.07,0,.293,.176,.206),v(n,u,0,.157,-.036,.208,.26,.21),v(n,f,0,.229,.04,.23,.245,.227),v(n,f,0,.432,.157,.151,.156,.147),m(n,r,0,.358,.155,.146,.044,.138),v(n,u,0,.14,-.24,.029,.048,.032),v(n,7810599,0,.068,-.224,.043,.011,.012),v(t,d,0,.625,0,.355,.137,.28,-.07),v(t,16411442,0,.682,0,.323,.083,.262,.098);let y=se(t,0,.315,.238);v(y,o,0,0,.036,.282,.29,.159),v(y,a,0,.082,.109,.275,.144,.111),v(y,7419163,0,-.098,.12,.171,.105,.082),v(y,r,0,.002,.222,.054,.054,.018),v(y,l,0,.002,.236,.028,.028,.012),m(y,12883546,0,.241,.044,.081,.61,.087,ye/2);let b=[];for(let T of[-1,1]){v(n,f,T*.165,.301,-.123,.088,.155,.089,T*.39),v(n,u,T*.199,.15,0,.046,.066,.04),v(n,c,T*.081,.173,-.231,.021,.029,.013),m(t,o,T*.205,.362,-.144,.042,.552,.043,-T*.19),m(y,o,T*.176,.241,.044,.087,.044,.093,ye/2),m(y,4728626,T*.136,-.016,.193,.018,.305,.019),m(y,r,T*.136,-.028,.195,.026,.036,.028);let C=se(e,T*.144,-.012,0),R=se(C,0,-.437,0);v(C,c,0,-.223,0,.143,.306,.145),v(R,h,0,-.126,0,.113,.219,.117),m(R,o,0,-.266,0,.116,.288,.123),m(R,a,0,-.154,0,.126,.064,.13),v(R,o,0,-.431,-.06,.128,.112,.19),v(R,c,0,-.495,-.063,.131,.051,.193);let P=se(t,T*.314,.5,0),k=se(P,0,-.351,0);v(P,l,0,-.14,0,.129,.264,.134),m(P,h,0,-.295,0,.113,.09,.119),m(P,r,0,-.272,0,.116,.022,.122),v(k,h,0,-.129,0,.096,.205,.102),m(k,a,0,-.243,0,.09,.105,.093),v(k,u,0,-.366,0,.076,.122,.084),b.push({side:T,hip:C,knee:R,arm:P,elbow:k})}let x=new gn({vertexColors:!0,roughness:.83});for(let[T,{p:C,c:R,idx:P}]of s){let k=new cn;k.setAttribute("position",new Bt(C,3)),k.setAttribute("color",new Bt(R,3)),k.setIndex(P),k.computeVertexNormals(),V(T,k,x)}let w=new Un(1,1,3,16),S=w.attributes.position,E=V(t,w,new gn({color:d,side:xn}),-.19,.642,.239);E.frustumCulled=!1;let A=0,M=0,_=0;return i.tick=(T,C)=>{let R=ht(T-A,0,.075);A=T;let P=1-Wt(-12*R);_=Vt(_,ne.userData.airborne?1:0,P),M=Vt(M,C?1-_:0,P);let k=10*T,O=U(k)*M,G=U(2.3*T),N=0;e.rotation.y=.067*O,t.rotation.set(-.105*M-.025*G,-.18*O+.034*G,.028*O),n.rotation.set(.063*M+.029*ie(1.5*T),.06*O+.115*U(T*.93),-.023*O),y.rotation.x=.053*M*ie(k*2);for(let{side:H,hip:Z,knee:J,arm:q,elbow:j}of b){Z.rotation.x=H*.51*O+.05-.16*_,J.rotation.x=-.1-.69*lt(0,H*ie(k))*M-.31*_;let le=Z.rotation.x+J.rotation.x,W=U(le),K=ie(le);N=lt(N,.012+.437*ie(Z.rotation.x)+.495*K-.063*W+Math.hypot(.051*K,.193*W)),q.rotation.x=-.18-H*.58*O+.035*G,q.rotation.z=H*(.105+.027*G+.89*_),j.rotation.x=.27+.34*M}e.position.y=Vt(N,1.14,_);let D=ht(M+_);for(let H=0;H<S.count;H++){let Z=Math.floor(H/4)/16,J=H%4/3-.5;S.setXYZ(H,J*(.18-.049*Z)-.31*Z+.15*Z*U(4*T-5*Z),-.86*Z*(1-D)+Z*.09*U(T*5-7*Z)+J*.049*U(6*Z+T*3),.25*(1-Wt(-Z*10))+.81*Z*D+.15*Z+.014*ie(J*7))}S.needsUpdate=!0,w.computeVertexNormals()},i.tick(0,!1),i}function Vy(i,e){for(let l=0;l<780;l++)Fe();let t=Cn(489);for(let l=0;l<3;l++){let h=gt?128:512,u=gt?3:11,f=[],d=[],g=[],v=new Float32Array(h);for(let y=8;y<=h;y*=2){let b=Ct(y,()=>t()-.5);for(let x=0;x<h;x++){let w=x*y/h,S=Math.floor(w);v[x]+=Vt(b[S],b[(S+1)%y],w-S)*Math.pow(8/y,.64)}}for(let y=0;y<h;y++){let b=y*Mt/h,x=U(b),w=-ie(b),S=68+l*33+7*U(6*b),E=(21+14*l+v[y]*28+7*ie(9*b+l))*(.67+.33*$e(0,.75,Ne(x)));for(let A=0;A<=u;A++){let M=A/u,_=S+21*M+3*v[y]+t(1.9),T=Vt(-8,E,M);f.push(x*_,T,w*_);let C=Pn([8410693,4605270,6383497][l]).lerp(Pn(14989717),$e(.48,.94,M+v[y]*.12)*.58);if(l===2&&T>48+2*U(13*b)&&C.set(16772566),d.push(...C.multiplyScalar(.68+t(.33)).toArray()),A===u)continue;let R=y*(u+1)+A,P=(y+1)%h*(u+1)+A;g.push(R,P,R+1,P,P+1,R+1)}}let m=new cn;m.setAttribute("position",new Bt(f,3)),m.setAttribute("color",new Bt(d,3)),m.setIndex(g),m.computeVertexNormals();let p=new Mn(m,new gn({vertexColors:!0,flatShading:!0,side:xn}));ne.add(p)}let n=i(0,34),s=[],r=[],o=[],a=[],c=[];for(let l of[-1,1]){for(let h of[29,33,36]){let u=l*3.64;s.push([u,n+.2,h,.32,9.4,.32,4794402],[u,n+4.15,h,.23,1.65,.28,5974304,0,0,l*.79]),r.push([u,n-.75,h,.69,5.2,.7,9990985],[u,n+1.83,h,.83,.17,.82,15121537],[u,n+4.46,h,.56,.32,.58,15314520])}s.push([l*3.6,n+4.78,32,.36,.41,9,5386023])}for(let l=0;l<12;l++){let h=28.6+l*.72;if(s.push([0,n+4.96,h,8.36,.23,.19,6568235]),!gt)for(let u=0;u<14;u++){let f=(t()>.5?1:-1)*(1.8+t(2.65)),d=4.94-t(1.84);if(o.push([f,n+4.84,h,.52,.22,.4,4281382,t(),t(),t()]),!(d>4.7)){c.push([f,n+(d+5)*.5,h,.021,5-d,.021,3685923]);for(let g=0;g<10;g++){let v=g/10,m=.1+t(.09);o.push([f+U(g*2)*.12,n+Vt(d,5,v),h+ie(g)*.11,m,.045,m*.7,[3687460,7438900,5399081][g%3],t(),g,t()-.5]),u%3===0&&a.push([f+U(g*2)*v*.08,n+d+v*.45,h+ie(g)*.07,.05+v*.06,.092,.078,g<5?12206165:16549521])}}}}an(_e(e,Ge,s),"wood",2,1),an(_e(e,Ge,r),"limestone"),o.length&&(_e(e,tt,o),_e(e,tt,a,!1),_e(e,Ge,c,!1))}function Gy(i,e){let t=se(ne,-5.2,0,23),n=se(t),s=se(t,0,1.38,0),r=6108193;an(Ue(n,r,0,-2.4,0,.2,7.8,.2),"wood",1,4),an(Ue(n,r,0,1.07,0,1.52,.13,1.05),"wood");for(let S of[-1,1])an(Ue(n,2647410,S*.44,1.92,0,1.12,.095,1.32),"slate").rotation.z=-S*.45,Ue(n,r,S*.65,1.45,0,.085,.82,.085);V(n,Le,13079619,0,2.2,0,.065,.38,.065);let o=[],a=Cn(892);for(let S=0;S<52;S++){let E=S*2.4,A=.24+a(.14);o.push([A*U(E),-.2+a(.12),A*ie(E),.32,.035,.042,S%2?10249271:15186040,0,E,.17])}_e(s,Ge,o,!1);for(let S=-1;S<=1;S++)V(s,tt,13233376,S*.15,-.105,0,.092,.14,.083);let c=se(),l=gt?8:34,h=new cn,u=new Float32Array(l*18);h.setAttribute("position",new Zn(u,3).setUsage(Oh));let f=new Mn(h,new yt({color:3154218,side:xn}));f.frustumCulled=!1,c.add(f);let d=1,g=ce.swifts||0,v=i(-5.2,23),m=["Check the empty nest","Brace the foundation","Weave living roots","Release the swifts"],p=[1,0,2,3],y=["Look for a tiny green roof on the left of the upper road in the Sun dynasty.","Stay by the nest. Return to the Dune sea and brace its foundation.","In Wildwood, bind the nest post into the growing roots.","Visit the Inland sea and open the nest above the flood.","The swifts ride the wind over the river. Their refuge survived the flood."],b=pn(t,m[g]||"Swift refuge",()=>{if(!(g>=4||Ye||F.distanceTo(t.position)>9)){if(Math.round(d)!==p[g])return Je(y[g]);ce.swifts=++g,vt(),He(18+g*2,2),g===4?kt("The first migration","The three chicks rise into the wind. Other wings join them above the drowned clock.",ae(0,7,-12),6,4):Je(y[g])}},2.45,9);bi("A roof above the river",()=>y[g]);let x=se(t),w=se(t);for(let S of[-1,1]){Ue(x,10184773,S*.34,-.4,0,.13,2.15,.16).rotation.z=S*.35;for(let E=0;E<6;E++)V(w,tt,5731120,S*.2,.15*E,0,.36,.13,.22)}return S=>{d=S;let E=$e(2,3,S);if(t.position.y=g>=3?lt(v,e.position.y+.33):v,n.rotation.z=g>=2?0:E*.7,x.visible=g>=2,w.visible=g>=3,s.visible=g>=3&&g<4,b.enabled=g<4,b.enabled&&(b.el.textContent=p[g]===Math.round(S)?m[g]:"Recall the next era"),c.visible=g===4||S<1.7&&S>.55,!!c.visible){h.setDrawRange(0,(g===4?l:6)*6);for(let A=0;A<h.drawRange.count/6;A++){let M=st*.35+A*.17,_=10+5*U(A*3.6),T=_*U(M),C=-9+_*ie(M),R=11+2*U(2*M)+1.7*U(A*2.3),P=.32*U(14*st+A*1.7),k=.52*U(M),O=.52*ie(M);u.set([T-k,R+P,C-O,T+.18*ie(M),R,C-.18*U(M),T-.18*ie(M),R,C+.18*U(M),T+k,R+P,C+O,T+.18*ie(M),R,C-.18*U(M),T-.18*ie(M),R,C+.18*U(M)],A*18)}h.attributes.position.needsUpdate=!0}}}var pu=new Map;function Hy(i){let n=Cn(610+i.charCodeAt(0)),s=new Uint8Array(4*65536),r=new Uint8Array(4*65536),o=new Float32Array(65536);for(let c=4;c<=256;c*=2){let l=Float32Array.from({length:c*c},()=>n()-.5),h=(u,f)=>l[f%c*c+u%c];for(let u=0;u<65536;u++){let f=u%256*c/256,d=Math.floor(u/256)*c/256,g=Math.floor(f),v=Math.floor(d),m=$e(0,1,f-g),p=$e(0,1,d-v);o[u]+=Vt(Vt(h(g,v),h(g+1,v),m),Vt(h(g,v+1),h(g+1,v+1),m),p)*Math.pow(4/c,.42)}}let a=(c,l)=>Ne(c-l*Math.round(c/l));for(let c=0;c<65536;c++){let l=c%256,h=Math.floor(c/256),u=o[c],f=n()-.5,d=Mt*l/256,g=Mt*h/256,v=.56+.15*u+.13*f,m=.79+.25*u+.11*f,p=.87-.16*u,y=.035;if(i==="limestone"||i==="slate"){let b=i==="limestone",x=b?64:32,w=Math.floor(h/32),S=a(l+w%2*x*.5,x),E=a(h,32),A=Jt(S,E)+1.35*u+.48*f,M=$e(.1,2.3,A),_=$e(.38,.58,-u-f*.34);m*=.53+.47*M-.22*_+.08*ie(w*13+Math.floor((l+w%2*x*.5)/x)*5),v+=.11*M-.34*(1-M)-.19*_,b||(p-=.23,v+=.15*(h%32)/32,y=-.055)}else if(i==="wood"){let b=U(g*32+4*U(2*d+g)+6*u),x=1-$e(0,1.6,a(h,32));m+=.096*b-.43*x+.055*U(3*Math.floor(h/32)),v+=.075*b-.42*x,p-=.14,y=.11}else if(i==="cloth"){let b=U(d*64)*ie(g*64);v=.5+.16*b+.16*u,m+=b*.08,p=.96,y=0}else if(i==="bronze"){let b=$e(.04,.54,u+f*.33);y=.05-b*.48,p=.29+.58*b+.08*f,v=.55+.18*b+.04*f,m+=.12-.3*b}else{let b=$e(.32,.48,-u+f*.28);v-=.28*b,m-=.18*b}s.set([ht(m)*255,ht(m*(1-y*.42))*255,ht(m*(1-y))*255,255],4*c),r.set([255*ht(v),255*ht(p),0,255],4*c)}return[s,r].map(c=>{let l=new hr(c,256,256);return l.wrapS=l.wrapT=ar,l.magFilter=ai,l.minFilter=Ki,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l})}function an(i,e,t=1,n=1){if(gt||typeof window>"u"||!i?.geometry?.attributes.uv||!i.material?.isMeshStandardMaterial)return i;pu.has(e)||pu.set(e,Hy(e));let[s,r]=pu.get(e),o=i.material=i.material.clone();if(t!==1||n!==1){let a=i.geometry=i.geometry.clone(),c=a.attributes.uv;for(let l=0;l<c.count;l++)c.setXY(l,c.getX(l)*t,c.getY(l)*n)}return o.map=s,o.bumpMap=o.roughnessMap=r,o.roughness=1,o.bumpScale=e==="cloth"?.012:e==="limestone"?.085:.044,o.metalness=e==="bronze"?.62:0,o.color.multiplyScalar(1.14),i}function Wy(i){let e=new ci(1,1,{depthBuffer:!1}),t={surfaceDepth:{value:i},sunDepth:{value:null},inverseProjection:{value:new $t},eyeToSun:{value:new $t},nearFar:{value:new Et},density:{value:0}},n=new Vn({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st; void main(){st=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    #include <packing>
    uniform sampler2D surfaceDepth,sunDepth;
    uniform mat4 inverseProjection,eyeToSun;
    uniform vec2 nearFar;
    uniform float density;
    varying vec2 st;
    void main(){
      vec4 endpoint=inverseProjection*vec4(st*2.-1.,texture2D(surfaceDepth,st).r*2.-1.,1.);
      vec3 ray=endpoint.xyz/endpoint.w;
      float reach=min(length(ray),nearFar.y);
      vec3 start=eyeToSun[3].xyz;
      vec3 stepVector=mat3(eyeToSun)*normalize(ray)*reach/24.;
      float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
      vec3 tap=start+jitter*stepVector;
      float sum=0.;
      for(int i=0;i<24;i++){
        float interior=min(min(tap.x,tap.y),min(1.-tap.x,1.-tap.y));
        float visible=step(tap.z,unpackRGBAToDepth(texture2D(sunDepth,tap.xy)));
        sum+=visible*smoothstep(0.,.045,interior)*step(0.,tap.z)*step(tap.z,1.);
        tap+=stepVector;
      }
      float light=sum/24.*(1.-exp(-reach*density));
      gl_FragColor=vec4(light,light,light,1.);
    }`}),s=new Mn(new Un(2,2),n);return s.frustumCulled=!1,(r,o,a)=>mi.level!==0||!Nt.castShadow||!Nt.shadow.map||Ye?.stage&&!Ye.establish||nn||wt||qe===1?null:(e.setSize(Math.ceil(o/4),Math.ceil(a/4)),t.sunDepth.value=Nt.shadow.map.texture,t.inverseProjection.value.copy(Re.projectionMatrixInverse),t.eyeToSun.value.multiplyMatrices(Nt.shadow.matrix,Re.matrixWorld),t.nearFar.value.set(Re.near,qe===2?70:55),t.density.value=qe===2?.016:.023,_n.setRenderTarget(e),_n.render(s,r),e.texture)}function Xy(i,e){let t=se(),n=se(t),s=se(),r=se(t,0,6.55,-10.8);i.name="SunCity",t.name="ClockTemple";let o=15977880,a=13996345,c=2187368,l=2307393,h=gt,u=Cn(184),f=Cn(7635),d=[],g=[],v=[],m=[],p=[],y=[],b=[],x=[],w=[],S=[],E=[],A=[],M=[],_=[];function T(D,H,Z,J,q=1,j=1,le=!0){if(!Z.length)return;let W=_e(D,H,Z,le);return J&&an(W,J,q,j),W}function C(D,H,Z,J,q,j,le,W=15,K=!1){for(let Y=0;Y<W;Y++){let Q=(Y+.5)*ye/W,ge=2*(q+j)*Math.tan(.5*ye/W),Se=j*(Y===(W-1)/2?1.4:1),Te=Y===(W-1)/2?a:Y%2?14856051:o,L=(q+j/2)*ie(Q),X=(q+j/2)*U(Q);D.push(K?[H,Z+X,J+L,le,Se,ge,Te,ye/2-Q]:[H+L,Z+X,J,ge,Se,le,Te,0,0,Q-ye/2])}}let R=[14060639,15054461,14661266,12148029,15059102,14598545,15114335];for(let D of[-1,1])for(let H=0;H<3;H++)for(let Z=0;Z<7;Z++){let J=D*(13.5+H*6.8),q=8-7*Z+H*1.1;if(D>0&&H===0&&Ne(q+17)<5||D<0&&H===2&&Ne(q+19)<5)continue;let j=4.6+u(.82),le=5+u(.66),W=e(J,q),K=2+Math.floor(u(2.2)),Y=W+K*2.65,Q=R[Math.floor(u(R.length))];if(D===-1&&H===0&&Z===0)continue;_.push([J,q,j/2+.29,le/2+.29,Y+1.36]),d.push([J,(Y+W-4)/2,q,j,Y-W+4,le,Q]),g.push([J,W-1.08,q,j+.18,3.15,le+.18,11370841],[J,Y-.1,q,j+.31,.28,le+.31,o]);let ge=(Z+H)%4?10371110:c;for(let L of[-1,1])if(v.push([J+L*j*.247,Y+.71,q,j*.56,.25,le+.83,ge,0,0,-L*.43]),!h&&H===0)for(let X=-7;X<=7;X++)v.push([J+L*j*.247,Y+.855,q+X*(le+.72)/15,j*.56,.08,.085,13001785,0,0,-L*.43]);if(v.push([J,Y+1.34,q,.34,.32,le+.92,7810598]),!h){g.push([J+1,Y+1.12,q-1,.68,2.1,.68,Q],[J+1,Y+2.18,q-1,.92,.15,.92,l]);for(let L of[-1,1])for(let X=1;X<7;X++){let re=Y+.08+.17*X;m.push([J+L*(j*.5-.18*X),re,q,.18,.19,le+.04,5321515])}for(let L=0;L<6;L++)d.push([J,Y+.08+L*.2,q,j*(1-L/6),.21,le,Q])}let Se=q+le*.5,Te=J-D*j*.5;for(let L=0;L<K;L++){let X=W+L*2.65+1.39;for(let re of[-1,1]){let ue=J+re*j*.24,xe=q+re*le*.23;if(p.push([ue,X,Se+.026,.87,1.43,.079,l],[Te-D*.025,X,xe,.08,1.43,.88,l]),!h&&(g.push([ue,X-.74,Se+.1,1.19,.14,.36,o],[ue,X+.75,Se+.08,1.24,.12,.25,o],[Te-D*.1,X-.73,xe,.34,.16,1.19,o]),f()<.23&&y.push([ue,X,Se+.073,.72,1.27,.035,16761460]),H!==2)){for(let De of[-1,1])p.push([ue+De*.64,X,Se+.116,.36,1.39,.13,ge],[Te-D*.11,X,xe+De*.65,.13,1.4,.36,ge]);m.push([ue,X,Se+.103,.069,1.41,.06,5713439],[ue,X+.18,Se+.105,.86,.063,.06,5713439])}}if(!h&&H===0&&L>0){let re=Te-D*1.05;m.push([Te-D*.51,X-.98,q,1.22,.16,4.69,6370345],[re,X-.08,q,.105,.12,4.67,5319969]);for(let ue=-6;ue<=6;ue++)m.push([re,X-.52,q+ue*.38,.073,.92,.074,5779491]);for(let ue of[-1,1])m.push([Te-D*.52,X-1.45,q+ue*1.69,1.33,.14,.14,4336415,0,0,-D*.74]);(Z+L)%2===0&&p.push([re-D*.09,X-.78,q,.1,1.54,1.34,11678754],[re-D*.1,X-1.34,q,.12,.085,1.33,14987341])}}if(!h)for(let L of[-1,1]){let X=J+L*2.96,re=q+3,ue=e(X,re),xe=4+f(6);b.push([X,ue+xe*.48,re,.57,xe*.57,.58,2374955],[X,ue+xe*.73,re,.39,xe*.39,.4,4478756])}}if(T(i,Ge,d,"plaster",1.8,2.8),T(i,Ge,v,"slate",2,3),T(i,Ge,m,"wood",2,1,!1),T(i,Ge,g,"limestone",1.7,1),T(i,Ge,p,"wood",1,1,!1),T(i,tt,b,null),y.length&&_e(i,Ge,y,!1,new yt),!h){let K=function(Te,L){let X=1.0897435897435896,re=Math.floor(Te/X)*X,ue=Math.floor(L/X)*X,xe=(Te-re)/X,De=(L-ue)/X,me=e(re+X,ue),Ae=e(re,ue+X);return xe+De<1?e(re,ue)*(1-xe-De)+xe*me+De*Ae:e(re+X,ue+X)*(xe+De-1)+(1-De)*me+(1-xe)*Ae},D=[],H=[],Z=[],J=[],q=[],j=Cn(311),le=Te=>-.97-.7*ie((Te-21)*.32),W=Te=>2.33+.087*U(Te*1.8)+.035*ie(Te*4.1),Y=new Un(1,1,32,112),Q=Y.attributes.position,ge=[];for(let Te=0;Te<Q.count;Te++){let L=Q.getX(Te)*2,X=23.7-23*Q.getY(Te),re=le(X)+W(X)*L;Q.setXYZ(Te,re,K(re,X)+.038,X);let ue=Pn(13018490).lerp(Pn(8414528),$e(.76,1,Ne(L)));ge.push(...ue.toArray())}Y.setAttribute("color",new Bt(ge,3)),Y.computeVertexNormals();let Se=V(i,Y,new gn({vertexColors:!0}));Se.castShadow=!1,an(Se,"limestone",1.64,5.6);for(let Te of[-1,1])for(let L=0;L<20;L++){if(L===5||L===6||L===13||L===14||Te>0&&L>7&&L<13)continue;let X=34.5-L*1.06,re=le(X)+Te*2.57,ue=Math.atan(le(X+.5)-le(X-.5)),xe=L%4===0||L===19,De=K(re,X)+(xe?1.15:.68);if(D.push([re,De-1.05,X,.57,2.1,1.085,11896921,0,ue],[re,De+.08,X,.74,.17,1.09,14857591,0,ue]),H.push([re,De-.11,X,.61,.094,1.077,c,0,ue]),xe){D.push([re,De+.22,X,.55,.16,.78,11168055,0,ue]),H.push([re,De+.33,X,.39,.13,.48,a,0,ue]);for(let me=-1;me<=1;me++)H.push([re-Te*.307,De-.34,X+me*.19,.052,.139,.139,a,ye/4,0,0])}for(let me=0;me<6;me++){let Ae=re+Te*(.43+j(.68)),Ie=X+j(1.22)-.6,nt=K(Ae,Ie),z=.15+j(.62);Z.push([Ae,nt+.1,Ie,.34,z,.45,me%2?5466659:3558177,j(),j(),j()]);for(let I=0;I<9;I++){let ee=I*2.4;J.push([Ae+.24*ie(ee),nt+z*.79,Ie+.25*U(ee),.14,.28,.14,I%2?8425526:4610334,j(),ee,j()])}me%2===0&&q.push([Ae,nt+z+.14,Ie,.12,.139,.1,me===2?14507308:16763493])}for(let me=0;me<5;me++){let Ae=X+j()-.5;for(let Ie=0;Ie<j(8);Ie++)J.push([re-Te*(.36+j(.06))+(Ae-X)*ue,De+.12-Ie*.107,Ae+U(Ie)*.041,.083,.12,.125,Ie%2?3426843:6652202,j(),j(),j()])}}T(i,Ge,D,"limestone",.45,.42),T(i,Ge,H,"bronze",1,1,!1),T(i,tt,Z,null),T(i,tt,J,null,1,1,!1),T(i,tt,q,null,1,1,!1)}for(let D of[-1,1]){for(let J=0;J<5;J++){let q=-12-J*3;if(x.push([D*5.95,3.1,q,.68,9.4,.68,o],[D*5.95,1.04,q,.93,1.24,.93,11959380],[D*5.95,7.5,q,.92,.6,.92,a]),!h){for(let j of[1.65,1.96,6.82,7.23])x.push([D*5.95,j,q,.77,.14,.77,c]);J<4&&C(w,D*5.95,7.8,q-1.5,1.25,.36,1.31,9,!0)}}w.push([D*5.95,10.45,-18,1.75,2.15,14.8,o],[D*5.95,11.42,-18,2.1,.36,15,a]);let H=D*8.17;w.push([H,4.7,-13,2.9,13.7,3.5,14259811],[H,10.82,-13,3.51,.68,4.11,o],[H,13.95,-13,3.54,.48,4.13,a]);for(let J of[-1,1])for(let q of[-1,1])x.push([H+J*1.14,12.44,-13+q*1.35,.22,2.96,.22,o]),h||w.push([H+J*1.32,5,-13+q*1.65,.39,11,.47,o]);let Z=V(t,new Ln(.39,.8,1.42,12),11758888,H,12.75,-13);an(Z,"bronze",1,1),E.push([H,15.76,-13,1.86,3.48,1.86,c]),S.push([H,17.64,-13,.089,2.32,.089,a],[H,18.13,-13,.36,.36,.36,a]);for(let J=0;J<5;J++)w.push([H,2+J*1.64,-11.19,.63,1.23,.18,l],[H,1.4+J*1.64,-11.11,.97,.16,.35,o])}for(let D of[-12,-24])if(C(w,0,5.5,D,5.3,.86,1.78,h?13:31),w.push([0,11.64,D,14.78,.52,2.4,o],[0,12.05,D,15.13,.35,2.7,c]),!h)for(let H=-15;H<=15;H++)w.push([H*.452,11.37,D,.21,.45,2.55,a]);for(let D=0;D<6;D++)w.push([0,-.66-D*.24,-15+D*.53,13+D*.35,2,8,D%2?15252355:o]);x.push([0,12.74,-18,6.66,1.29,6.66,o],[0,13.45,-18,6.88,.24,6.88,a]);for(let D=0;D<28;D++){let H=D*Mt/28;w.push([6.64*U(H),12.81,6.64*ie(H)-18,.51,.86,.16,l,0,H])}T(t,Ge,w,"limestone",1.7,1),T(t,Le,x,"limestone",1,2),T(t,Rt,E,"bronze",2,1);let P=V(n,new Zi(1,h?16:48,h?6:18,0,Mt,0,ye/2),new gn({color:2390904,roughness:.42}),0,13.56,-18,6.51,5.61,6.51);if(an(P,"bronze",6,3),!h){let D=new Ji(1,.012,5,18,ye),H=[];for(let Z=0;Z<12;Z++)H.push([0,13.56,-18,6.55,5.68,6.55,a,0,Z*ye/12]);T(n,D,H,null,1,1,!1)}S.push([0,20.5,-18,.17,4,.17,a],[0,19.3,-18,1.09,.63,1.09,a],[0,20,-18,.69,.73,.69,a]),T(n,Le,S,"bronze"),V(n,we,16766864,0,21.35,-18,.46,.46,.46,!0);let k=[],O=[];for(let D=0;D<48;D++){let H=Mt*D/48;k.push([3.29*ie(H),3.29*U(H),0,D%4?.31:.72,.11,.19,a,0,0,H]),D%4===0&&O.push([2.76*ie(H),2.76*U(H),.2,.15,.15,.14,16768400])}T(r,Ge,k,null,1,1,!1),_e(r,tt,O,!1,new yt);for(let D of[2.91,3.57])it(r,0,0,0,D,16760921);let G=se(r);V(G,we,16766344,0,0,0,.62,.62,.62,!0),Ue(G,14977571,0,.66,.03,.19,4.32,.14),V(G,tt,16770207,0,2.35,.02,.26,.55,.16,!0);for(let D=0;D<(h?30:250);D++){let H=D%2?1:-1,Z=H*(4.3+u(6.1)),J=-25+u(19),q=e(Z,J),j=.23+u(.62);A.push([Z,q+.13,J,j,.44,.62,11901307,u(.83),u(4),u(.6)]),h||M.push([Z,q+.31,J,j*.72,.19,.44,5927220])}let N=qy(i,T);return T(s,Ge,A,"limestone"),T(s,tt,M,null,1,1,!1),D=>{let H=$e(1.24,1.92,D),Z=$e(2.05,3,D),J=ht(ce.basin.drop/5)*Z;if(t.visible=D>.21,t.position.y=-23*(1-$e(.21,.93,D))-H*5.3-Z*3.1+J*6,t.rotation.z=-.078*(H-J),n.rotation.z=.16*(H-J),n.position.y=-3.1*(H-J),r.rotation.z=-D*Mt*.25-xt*.023,G.rotation.z=-D*Mt-xt*.31,s.visible=H>.03,s.position.y=(H-1)*2,i.position.y=-12.7*ht(1.001-i.scale.y),i.scale.y=1,N(D),!!i.visible)for(let[q,j,le,W,K]of _){if(K+i.position.y<F.y-.15)continue;let Y=F.x-q,Q=F.z-j;Ne(Y)>=le||Ne(Q)>=W||(le-Ne(Y)<W-Ne(Q)?F.x=q+(Y<0?-le:le):F.z=j+(Q<0?-W:W),Re.position.copy(F))}}}function qy(i,e){let t=se(i,-13.5,.43,8),n=[],s=[],r=[],o=[],a=[],c=[],l=5713955,h=9524022,u=15382912,f=16365897,d=1852229;t.name="Atelier";let g=2.49;s.push([0,-.87,0,5.22,1.74,5.14,11893584],[0,1.86,-g,5.1,3.72,.23,u]);for(let M=0;M<5;M++)s.push([0,-M*.21-.12,2.72+M*.375,2.72,.24,.38,M%2?13013856:u]);n.push([0,.023,0,5,.047,5,h],[0,3.01,g,5.12,.28,.45,l],[0,3.66,0,.27,.28,5.68,l]);for(let M of[-1,1]){s.push([M*1.79,1.49,g,1.55,2.98,.22,u],[0,3.33,M*g,5.05,.69,.22,u],[M*g,.51,0,.24,1.02,5,u],[M*g,3.28,0,.24,.87,5,u]);for(let _ of[-2.03,0,2.03])s.push([M*g,1.93,_,.24,1.88,_===0?.42:.88,u]);for(let _ of[-.91,.91])n.push([M*2.46,1.94,_,.16,1.98,.067,l],[M*2.46,2.32,_,.16,.077,1.57,l],[M*2.45,1.04,_,.49,.135,1.76,h]);n.push([M*1.08,1.49,g,.22,3.03,.45,l],[M*1.36,4.22,0,3.26,.21,5.92,l,0,0,-M*.46],[M*2.21,3.42,0,.22,.23,5.55,l]);for(let _=0;_<5;_++){let T=_*1.14-2.28;n.push([M*1.21,4.07,T,2.77,.22,.2,h,0,0,-M*.46],[M*1.96,3.12,T,1.51,.16,.22,l,0,0,-M*.86],[M*2.28,1.74,T,.17,3.49,.2,l]),r.push([M*2.28,2.68,T,.21,.14,.24,f])}for(let _=0;_<9;_++)s.push([0,3.71+_*.137,M*g,4.83-_*.52,.15,.2,u]);n.push([M*1.69,1.43,2.72,1.01,2.83,.14,d]);for(let _ of[.31,1.47,2.58])r.push([M*1.69,_,2.81,.97,.087,.07,f]);r.push([M*1.94,1.27,2.84,.13,.24,.08,f])}n.push([0,.94,-1.74,4.47,.18,1.08,h],[0,2.08,-2.285,2.38,2.41,.18,d],[-1.91,.98,-.14,.81,.15,2.13,l]);for(let M of[-2,-.58,.58,2])for(let _ of[-2.12,-1.36])n.push([M,.48,_,.135,.95,.135,l]);for(let M of[-1.03,.66])n.push([-1.98,.51,M,.51,.96,.12,l]);o.push([0,.061,.61,2.34,.025,3.14,8857117],[0,.081,.61,2.09,.017,2.91,f],[0,.095,.61,2,.013,2.81,9580322]);for(let M of[-.31,.59,1.49])o.push([0,.106,M,.63,.009,.63,d,0,ye/4],[0,.114,M,.42,.008,.42,f,0,ye/4]);let v=Cn(325);if(!gt){for(let M=0;M<16;M++){let _=.28+v(.36);n.push([-2,1.055+_*.5,-1+M*.097,.42,_,.088,[d,l,10893347][M%3]]);for(let T of[_+.968,_+1.007])r.push([-1.782,T,-1+M*.097,.027,.014,.086,f]);r.push([-1.78,1.14,-1+M*.097,.035,.037,.087,f])}for(let M=0;M<12;M++){let _=1.44+v(.15),T=1.05+M*.044;a.push([_,T,-1.74,.58,.045,.71,M%3?16770999:13210961,0,v(.37)])}for(let M=0;M<7;M++){let _=-1.91+M*.18;n.push([_,1.078,-1.59,.086,.084,.37,l,0,-.13]),r.push([_-.034,1.08,-1.32,.044,.047,.18,f])}r.push([-.467,1.082,-1.6,.08,.105,.092,f,0,.64]),n.push([.94,1.13,-1.65,.22,.2,.22,d],[.94,1.24,-1.65,.14,.055,.14,1052185]),r.push([.94,1.224,-1.65,.185,.056,.185,f],[1.065,1.575,-1.65,.018,.77,.016,u,0,0,-.366]);for(let M=0;M<26;M++){let _=M/26;a.push([1.021+.182*_,1.46+.471*_,-1.65,.024+.16*U(ye*_),.018,.018,M%5?16312519:13609842,0,0,-.183])}for(let M of[-1,1]){r.push([M*1.135,2.173,-2.18,.032,2.075,.048,f],[0,2.175+M*1.056,-2.18,2.29,.03,.042,f]);for(let _ of[-1,1])r.push([1.038*M,2.17+_*.953,-2.159,.15,.15,.06,f,0,0,ye/4])}for(let M=0;M<84;M++){let _=M*Mt/84;r.push([-.18+.823*U(_),2.27+.823*ie(_),-2.182,M%7?.015:.036,M%7?.053:.137,.042,f,0,0,-_])}a.push([.18,1.048,-1.79,.91,.025,.63,16769185,0,.18]);for(let M=0;M<13;M++)r.push([.17,1.065,-2+M*.034,.31+v(.32),.006,.009,l,0,.18])}let m=se(t,0,2.18,-2.02),p=[];for(let[M,_,T,C]of[[-.18,.09,.66,24],[.65,-.46,.33,12],[-.93,-.57,.33,12]]){let R=se(m,M,_,0),P=[];for(let k=0;k<C;k++){let O=k*Mt/C;P.push([T*U(O),T*ie(O),0,.078,.105,.092,f,0,0,-O])}for(let k=0;k<4;k++)P.push([0,0,0,T*1.88,.06,.078,16764780,0,0,k*ye/4]);P.push([0,0,.027,.17,.17,.122,l]),e(R,Ge,P,"bronze"),V(R,new Ji(T-.041,.052,gt?3:7,C*2),f),p.push(R)}for(let M=0;M<12;M++){let _=M*Mt/12;c.push([-.18+.53*U(_),2.27+.53*ie(_),-1.944,.032,.083,.019,16764785,0,0,-_])}let y=se(m,-.18,.09,.122);Ue(y,16768648,0,.19,0,.054,.72,.04,!0);let b=se(m,-.18,.09,.15);Ue(b,f,0,-.49,0,.029,.97,.036),V(b,we,f,0,-.97,0,.121,.121,.04);for(let M of[-1.57,1.57]){n.push([M,1.96,-2.14,.23,1.94,.28,l]);for(let _ of[1.72,2.4])r.push([M,_,-1.98,.34,.1,.46,f]);c.push([M,2.06,-1.87,.217,.59,.216,16761966])}it(t,0,3.72,2.69,.51,16765836),r.push([0,3.72,2.69,.71,.71,.13,d,0,0,ye/4]),c.push([0,3.85,2.78,.042,.29,.031,f],[.09,3.72,2.78,.2,.04,.032,f]),_e(t,Ge,c,!1,new yt),e(t,Ge,n,"wood",2,1),e(t,Ge,s,"plaster",1,1),e(t,Ge,o,"cloth",2,2,!1),e(t,Ge,r,"bronze",1,1,!1),e(t,Ge,a,null,1,1,!1);let x,w=0,S=0,E=!1;function A(){x.enabled&&(ce.atelier=!0,vt(),He(12),He(19),kt("The missing minute","My father filed one tooth off the wheel. Every noon the clock stops for a minute. That was how long it took us to run home from the river.",m.getWorldPosition(ae()),6.6,.22),Ye.push=.23)}return M=>{x||(x=pn(m,"Listen to the clock",A,.85,6),bi("The clockmaker",()=>ce.atelier?"He gave the children one extra minute to reach home.":"In the Sun dynasty, follow the left bank to the open doors beneath a gold clock.")),x.enabled=!1;let _=F.x+13.5,T=F.z-8,C=t.position.y+i.position.y;if(!i.visible||C+4.9<F.y-.18){E=!1;return}let R=xt*.14;if(p[0].rotation.z=R,p[1].rotation.z=-2*R+.17,p[2].rotation.z=-2*R+.23,y.rotation.z=-xt*.42,b.rotation.z=.22*U(xt*3.5),Ne(_)>3.2||Ne(T)>4.55){w=_,S=T,E=!1;return}let P=Ne(_)<.8&&T>1.98,k=Math.hypot(_-w,T-S)>1.01;!E&&Ne(_)<2.06&&T>-1.05&&T<2.32&&(k||Ne(_)<.8&&Ne(w)<.8||Ne(w)<2.06&&S<2.32)&&(E=!0),E&&T>2.74&&Ne(_)<.8&&(E=!1),E?(_=ht(_,-1.29,2.04),T=ht(T,-.98,Ne(_)<.8?2.92:2.06),F.y=lt(F.y,C+2.25),x.enabled=Math.round(M)===1&&C>.1):Ne(_)<2.83&&Ne(T)<2.83&&!P&&(Ne(_)>Ne(T)?_=_<0?-2.83:2.83:T=T<0?-2.83:2.83),Ne(_)<1.38&&T>=2.12&&T<=4.41&&(F.y=lt(F.y,C+2.25-.21*ht(Math.floor((T-2.53)/.375),0,5))),w=_,S=T,F.set(_-13.5,F.y,T+8),Re.position.copy(F)}}function Yy(){let i={value:(ce.lenses||[]).length/5},e=new Mn(new Un(570,420),new Vn({transparent:!0,depthWrite:!1,uniforms:{power:i,clock:Cs},vertexShader:`varying vec2 disc;
 void main(){disc=(uv-.5)*vec2(5.7,4.2);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec2 disc;uniform float clock,power;
 float fleck(vec2 p){
  vec3 t=fract(p.xyx*vec3(.123,.143,.117));t+=dot(t,t.zxy+31.79);
  return fract((t.x+t.y)*t.z);
 }
 float gas(vec2 v){
  vec2 f=fract(v);vec2 p=floor(v);f=f*f*(3.-2.*f);
  return mix(mix(fleck(p),fleck(p+vec2(1.,0.)),f.x),mix(fleck(p+vec2(0.,1.)),fleck(p+1.),f.x),f.y);
 }
 void main(){
 vec2 d=disc;float r=length(d);
 float angle=atan(d.y,d.x);
 float a=angle*31.+clock*.16;
 float t=r*4.-clock*.29;
 float ray=gas(vec2(a,t))*.48+gas(vec2(a*3.,t*2.))*.32+gas(vec2(a*11.,t*.45))*.2;
 float arc=r-.78;
 float edge=1.-smoothstep(-.002,.002,arc);
 float e=abs(arc);
 float glow=(.28+ray*ray*1.7)*exp(-e*4.1)+.26*exp(-e*1.7);
 float cusp=length(d-vec2(-.70,.344));
 vec3 golden=mix(vec3(1.4,.39,.09),vec3(.06,.88,1.15),power);
 vec3 rim=golden*(glow+exp(-e*32.)*2.)+vec3(2.7,2.2,1.7)*exp(-e*112.);
 rim+=vec3(1.7,.98,.48)*(.22/(.007+cusp*4.)+exp(-cusp*9.));
 vec3 dark=vec3(.003,.006,.019)+vec3(.014,.022,.035)*r*r;
 vec3 c=mix(rim,dark,edge);
 float alpha=max(edge,1.-smoothstep(.04,1.19,arc));
 // A tilted equatorial dust belt, split into narrow gaps by shepherd moons.
 vec2 m=mat2(.973,-.23,.23,.973)*d;
 float lane=length(m*vec2(1.,6.4));
 float streak=gas(vec2(lane*127.,.8));
 float grain=gas(vec2(lane*21.,.05*clock));
 float dust=(.13+grain*.42+streak*.34)*smoothstep(.98,1.15,lane)*(1.-smoothstep(1.62,2.57,lane));
 dust*=1.-.9*smoothstep(1.39,1.41,lane)*(1.-smoothstep(1.46,1.47,lane));
 dust*=1.-edge*step(0.,m.y);
 c=mix(c,vec3(.71,.54,.42)*(.3+streak*1.1)+golden*.36,dust);
 alpha=max(alpha,dust);
 gl_FragColor=vec4(c,alpha);
 #include <colorspace_fragment>
 }`}));return e.position.set(-39,147,-365),e.lookAt(0,0,20),e.renderOrder=-20,ne.add(e),i}function Zy(i,e,t,n){let s=Cn(970+t),r=[9952511,16764538,9106667,10136575,16760508],o=[2504009,7354163,1198673,3561589,5519975][t],a=[],c=[];for(let[h,u,f,d,g,v,m,p,y,b]of n){let x=ae(h,u,f).normalize(),w=new Kn().setFromEuler(new An(p,y,b)),S=gt?1:6;for(let E=0;E<S;E++){let A=ae(s(1.3)-.65,0,s(1.3)-.65).applyQuaternion(w),M=.32+s()**3*g*.59,_=.11+s(.35),T=x.clone().multiplyScalar(e+M*.45).add(A);c.push([...T.toArray(),_,M*1.2,_,E%3?o:m,p,y,b]),E%2===0&&a.push([...T.addScaledVector(x,M*.48).toArray(),_*1.06,.048,_*1.06,s()>.6?16768923:r[t],p,y,b])}}if(_e(i,Ge,c,!1),_e(i,Ge,a,!1,new yt),gt)return;let l=new Mn(new Zi(e*1.08,48,28),new Vn({side:Jn,transparent:!0,blending:ji,depthWrite:!1,uniforms:{hue:{value:Pn(r[t])}},vertexShader:"varying vec3 n,v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);v=q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 n,v;uniform vec3 hue;void main(){float l=abs(dot(normalize(n),normalize(v)));
 gl_FragColor=vec4(hue,.56*smoothstep(.03,.41,l));
 #include <colorspace_fragment>
 }`}));i.add(l)}function Jy(i,e){let t=[],n=[],s=[],r=[],o=gt?9:18;for(let a=-o;a<=o;a++){let c=a*.36/(o/18);for(let l of[-1,1]){let h=(u,f,d,g,v,m,p,y=0)=>{let b=(c+d)/e,x=e*ie(u/e)+f;return[u,x*ie(b),x*U(b),g,v,m,p,b,y,0]};if(t.push(h(l*.55,.008,0,1.04,.12,.348*(18/o),a%3?4674917:5399410)),n.push(h(l*1.16,.105,0,.1,.14,.36*(18/o),13936997)),a%2===0&&(s.push(h(l*1.16,.184,0,.06,.025,.21,a<0?9830399:16756055)),n.push(h(l*.19,.08,0,.35,.02,.058,16309156,-l*.45))),!gt){r.push(h(l*.93,.085,0,.057,.025,.053,13479811));for(let u=0;u<4;u++)n.push(h(l*1.43,.073,(u-1.5)*.09,.4,.05,.042,3227212))}}}an(_e(i,Ge,t,!1),"slate",1,1),an(_e(i,Ge,n,!1),"bronze",1,1),r.length&&_e(i,Ge,r,!1),_e(i,Ge,s,!1,new yt)}function jy(i,e){let t=Yy(),n=new Set(ce.lenses||[]);Jy(i[0],e[0][3]);let s=0,r=!1,o=i.map((a,c)=>{let l=e[c][3],h=se(a),u=c===0?ae(-1.25,l,-3.72).normalize():i[0].position.clone().sub(a.position).normalize();c!==0&&u.addScaledVector(ae(0,1,0).projectOnPlane(u).normalize(),.37).normalize(),h.position.copy(u).multiplyScalar(l),h.quaternion.setFromUnitVectors(ae(0,1,0),u),V(h,Le,2368822,0,.38,0,.22,1.05,.22);let f=se(h,0,1.24,0),d=V(f,we,new yt({color:16763493}),0,0,0,.18,.18,.18,!0),g=it(f,0,0,0,.42,16772541),v=[];for(let b=0;b<24;b++){let x=Mt*b/24;v.push([.49*U(x),.49*ie(x),0,.042,b%6?.1:.21,.075,15507278,0,0,-x])}_e(f,Ge,v,!1);let m=V(h,new Ln(.023,.095,1,6),new yt({color:10158079,transparent:!0,opacity:.66,blending:ji,depthWrite:!1}));m.castShadow=!1;let p=n.has(c)?1:0,y=pn(f,"Light lens",()=>{if(!(c!==s||r||Ye||Zt||n.has(c)||F.distanceTo(f.getWorldPosition(ae()))>6)){if(n.add(c),ce.lenses=[...n],n.size===5){let b=ce.fleet??={jobs:[],cells:0,engine:0};b.cells+=2}vt(),He(9+c*3,3),Je(n.size===5?"The ferry answers. Two cells recovered.":e[c][5]+" shines. "+n.size+" of 5 lenses lit.")}},.7,6);return b=>{let x=n.has(c);if(y.enabled=!x&&s===c&&!r,f.rotation.y=U(st*.45+c)*.64,g.rotation.y=st*1.6,m.visible=x,x){p=Jt(1,p+b*.6);let w=14*$e(0,1,p);m.scale.y=w,m.position.y=1.24+w*.5,d.material.color.set(9764863),d.scale.setScalar(.19+U(st*3)*.03)}}});return bi("A light for the ferry",()=>["The pilot could not see the colonies against the eclipse. Light a brass lens at each world to guide the ferry home.","A child's voice counts the flashes.","A second voice calls out coordinates.","Three pulses come back from an empty part of the sky.","Aru recognizes the missing ferry's old distress code.","The ferry comes out of the shadow. Two new cells are in your skiff. Spend them at the green dock."][n.size]+" Lit "+n.size+" of 5. "+(n.size<5?"Look for the gold dials on "+e.filter((a,c)=>!n.has(c)).map(a=>a[5]).join(", ")+".":"")),(a,c,l)=>{s=c,r=!!l,t.value+=(n.size/5-t.value)*(1-Wt(-a*1.65));for(let h of o)h(a)}}var Ac=null;function Ky(i){if(!_n.isWebGLRenderer||gt||nn||wt||qe!==0&&!Rs())return i;let e=new Yn;e.layers.set(29);let t={owner:ne,material:i,mirror:e,surface:null,target:null,last:-1/0,plane:new Di,clip:new rn,corner:new rn,aim:ae(),skyCenter:ae()};return Ac=t,i.addEventListener("dispose",()=>{t.target?.dispose(),Ac===t&&(Ac=null)}),i}function $y(i){let e=new Set(Dc.map(t=>t.mesh));ne.traverse(t=>{if(t.material===i.material){i.surface=t;return}(t.isLight||t===jt||t.isMesh&&!t.material.transparent&&!e.has(t)&&(t.isInstancedMesh||t.geometry.type==="PlaneGeometry"||Math.max(t.scale.x,t.scale.y,t.scale.z)>=1.15))&&t.layers.enable(29)})}function Qy(i,e){let{mirror:t,aim:n,plane:s,clip:r,corner:o}=i;t.position.copy(Re.position),t.position.y=2*e-Re.position.y,Re.getWorldDirection(n),n.y*=-1,t.up.set(0,1,0).applyQuaternion(Re.quaternion),t.up.y*=-1,t.lookAt(n.add(t.position)),t.updateMatrixWorld(),t.projectionMatrix.copy(Re.projectionMatrix),s.setComponents(0,1,0,-e+.025).applyMatrix4(t.matrixWorldInverse),r.set(s.normal.x,s.normal.y,s.normal.z,s.constant),o.set(Math.sign(r.x),Math.sign(r.y),1,1).applyMatrix4(Re.projectionMatrixInverse);let a=o.dot(r);if(a<.015)return!1;r.multiplyScalar(2/a);let c=t.projectionMatrix.elements;return c[2]=r.x,c[6]=r.y,c[10]=r.z+1,c[14]=r.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),!0}function ev(){let i=Ac;if(!i||ne!==i.owner)return;let e=i.material.uniforms;if(!Co||mi.level>=2||Ye?.stage&&!Ye.establish||!Nt.shadow.map){e.mirrorEnabled.value=0;return}i.surface||$y(i);let t=i.surface;if(!t||!t.visible||Re.position.y<=t.position.y+.06){e.mirrorEnabled.value=0;return}let n=mi.level===1;if(e.mirrorEnabled.value&&xt-i.last<(n?.095:.049))return;if(!Qy(i,t.position.y)){e.mirrorEnabled.value=0;return}let s=Math.min(.45,(n?360:640)/Math.max(zn.width,zn.height)),r=Math.max(1,Math.round(zn.width*s)),o=Math.max(1,Math.round(zn.height*s));i.target||(i.target=new ci(r,o,{type:_n.extensions.has("EXT_color_buffer_float")?Ms:vi})),i.target.setSize(r,o);let a=_n.getRenderTarget(),c=_n.shadowMap,l=c.autoUpdate,h=c.needsUpdate;i.skyCenter.copy(jt.position);try{c.autoUpdate=c.needsUpdate=!1,jt.position.copy(i.mirror.position),_n.setRenderTarget(i.target),_n.render(ne,i.mirror),e.mirrorMatrix.value.multiplyMatrices(i.mirror.projectionMatrix,i.mirror.matrixWorldInverse),e.mirrorMap.value=i.target.texture,e.mirrorEnabled.value=1,i.last=xt}finally{jt.position.copy(i.skyCenter),_n.setRenderTarget(a),c.autoUpdate=l,c.needsUpdate=h}}function tv(i,e){let a=new te(-38,-4,-42),c=new Uint32Array(124032),l=(R,P,k)=>R+76*P+1824*k,h=16777216;for(let R=0;R<68;R++)for(let P=0;P<76;P++){let k=e(P+a.x+.5,R+a.z+.5)-a.y;for(let O=0;O<24;O++)c[l(P,O,R)]=!P||!O||!R||P===75||O===23||R===67?h:O+.5<=k?8938291:0}let u=new $t,f=new Ai,d=new Pt;function g(R){if(!R.isMesh||R.geometry.type==="TorusGeometry"||R.material?.transparent||R.material?.isMeshBasicMaterial)return;let P=R.geometry;P.boundingBox||P.computeBoundingBox();for(let k=0;k<(R.isInstancedMesh?R.count:1);k++){R.isInstancedMesh?(R.getMatrixAt(k,u),u.premultiply(R.matrixWorld)):u.copy(R.matrixWorld),f.copy(P.boundingBox).applyMatrix4(u),f.min.sub(a),f.max.sub(a);let O=f.min,G=f.max;if(Math.min(G.x-O.x,G.y-O.y,G.z-O.z)<.35)continue;R.instanceColor?R.getColorAt(k,d):R.material?.color?d.copy(R.material.color):d.setHex(15385226);let N=Math.min(218,d.r*255)<<16|Math.min(218,d.g*255)<<8|Math.min(218,d.b*255)|1;for(let D=Math.max(1,Math.round(O.z));D<Math.min(67,G.z-.5);D++)for(let H=Math.max(1,Math.round(O.y));H<Math.min(23,G.y-.5);H++)for(let Z=Math.max(1,Math.round(O.x));Z<Math.min(75,G.x-.5);Z++)c[l(Z,H,D)]=N}}for(let R of["SunCity","ClockTemple"]){let P=i.getObjectByName(R);P&&(P.updateWorldMatrix(!0,!0),P.traverse(g))}let v=16,m=32;function p(R,P,k){let O=new Int32Array(v);for(let G=1;G<=v;G++)O[G-1]=l(Math.round(G*R),Math.round(G*P),Math.round(G*k));return O}let y=[];for(let R=0;R<m;R++){let P=1-2*(R+.5)/m,k=Math.sqrt(1-P*P),O=R*2.39996323;y.push(p(Math.cos(O)*k,P,Math.sin(O)*k))}function b(R,P){for(let k=0;k<v;k++){let O=R+P[k],G=c[O];if(G)return G===h?-1:O}return-1}let x=ae(42*ie(1.2),13+16*U(ye/3),-45).normalize(),w=p(x.x,x.y,x.z),S=[76,-1824,1,-1,1824,-76],E=[x.y,-x.z,x.x,0,0,0],A=new Float32Array(124032*3),M=[];for(let R=0;R<124032;R++){let P=c[R];if(!P||P===h)continue;let k=0,O=-1;for(let G=0;G<6;G++){let N=R+S[G];c[N]||(O===-1&&(O=N),G<3&&b(N,w)===-1&&(k=Math.max(k,E[G])))}O!==-1&&(M.push(R,O),A[3*R]=(P>>16)*(.12+k)/255,A[3*R+1]=(P>>8&255)*(.15+.72*k)/255,A[3*R+2]=(P&255)*(.2+.39*k)/255)}let _=A.slice();for(let R=0;R<M.length;R+=2){let P=M[R],k=M[R+1],O=c[P],G=0,N=0,D=0;for(let Z of y){let J=b(k,Z);J<0||J===P||(G+=A[J*3],N+=A[J*3+1],D+=A[J*3+2])}let H=1/(255*m);_[P*3]+=G*(O>>16)*H,_[P*3+1]+=N*(O>>8&255)*H,_[P*3+2]+=D*(O&255)*H}let T=new Uint8Array(124032*4);for(let R=0;R<124032;R++){if(c[R])continue;let P=0,k=0,O=0,G=0;for(let N=0;N<m;N++){let D=b(R,y[N]);if(D<0){N<m/2&&G++;continue}P+=_[D*3],k+=_[D*3+1],O+=_[D*3+2]}T[4*R]=Math.min(255,P*510/m),T[4*R+1]=Math.min(255,k*510/m),T[4*R+2]=Math.min(255,O*510/m),T[4*R+3]=G*510/m}let C=new eo(T,76,24,68);return C.magFilter=C.minFilter=ai,C.needsUpdate=!0,{volume:C,origin:a,size:new te(76,24,68)}}function nv(i,e=()=>0){if(typeof window>"u"||gt)return()=>{};let{volume:t,origin:n,size:s}=tv(i,e),r={value:0},o={value:1},a=es;es=h=>{if(h!=="KeyG")return a?.(h);if(!r.value){Je("Return to the Sun dynasty to compare light");return}o.value=1-o.value,Je(o.value?"Bounced light on":"Bounced light off")};let c=!1;function l(){let h=new Set;i.traverse(u=>{let f=u.material;if(!u.isMesh||!f||h.has(f)||f.transparent||!f.isMeshStandardMaterial&&!f.isMeshLambertMaterial)return;h.size||f.addEventListener("dispose",()=>t.dispose()),h.add(f);let d=f.onBeforeCompile,g=f.customProgramCacheKey();f.customProgramCacheKey=()=>g+"-dynasty-probes",f.onBeforeCompile=function(v,m){d.call(this,v,m),v.uniforms.dynastyField={value:t},v.uniforms.dynastyOrigin={value:n},v.uniforms.dynastySize={value:s},v.uniforms.dynastyWeight=r,v.uniforms.dynastyGain=o,v.vertexShader=`varying vec3 dynastyPos;
`+v.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vec4 dynastyPoint=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            dynastyPoint=instanceMatrix*dynastyPoint;
          #endif
          dynastyPos=(modelMatrix*dynastyPoint).xyz;`),v.fragmentShader=`
          varying vec3 dynastyPos;
          uniform highp sampler3D dynastyField;
          uniform vec3 dynastyOrigin, dynastySize;
          uniform float dynastyWeight, dynastyGain;
        `+v.fragmentShader.replace("#include <lights_fragment_end>",`
          #if defined(RE_IndirectDiffuse)
            vec3 nDynasty=inverseTransformDirection(normal,viewMatrix);
            vec3 probe=(dynastyPos+.68*nDynasty-dynastyOrigin)/dynastySize;
            vec3 margin=min(probe,1.-probe)*dynastySize;
            float influence=dynastyWeight*smoothstep(.5,4.,min(min(margin.x,margin.z),margin.y));
            vec4 gathered=texture(dynastyField,probe);
            vec3 openness=mix(vec3(.22,.28,.39),vec3(.87,.91,1.),gathered.a);
            irradiance=mix(irradiance,irradiance*openness+gathered.rgb*1.5*dynastyGain,influence);
          #endif
          #include <lights_fragment_end>`)}})}return h=>{c||(l(),c=!0),r.value=$e(.52,.95,h)*(1-$e(1.08,1.78,h))}}var So=null;function i0(){So?.stop(),So=null}typeof document<"u"&&document.addEventListener?.("visibilitychange",()=>{document.hidden&&i0()});function iv(i){if(!Ts||!kn||!Ao||document.hidden){So&&i0();return}So||(So=sv()),So.tick(i)}function sv(){let i=kn.createGain();i.gain.value=0,i.connect(Ao);let e=kn.createBuffer(1,kn.sampleRate*3,kn.sampleRate),t=e.getChannelData(0);for(let T=0;T<t.length;T++)t[T]=Math.random()*2-1;function n(){let T=kn.createGain(),C=kn.createStereoPanner?.();return T.gain.value=0,C?T.connect(C).connect(i):T.connect(i),{gain:T,pan:C}}function s(T,C,R){let P=kn.createBufferSource(),k=kn.createBiquadFilter();return P.buffer=e,P.loop=!0,k.type="lowpass",k.Q.value=-1,k.frequency.value=C,P.connect(k).connect(T),P.start(0,R),{source:P,filter:k}}function r(T){let{gain:C,pan:R}=n(),{source:P,filter:k}=s(C,180,T);return{stop:()=>P.stop(),mix(O,G,N){let D=kn.currentTime;C.gain.setTargetAtTime(O,D,.18),k.frequency.setTargetAtTime(G,D,.22),R?.pan.setTargetAtTime(ht(N,-1,1),D,.1)}}}let o=r(0),a=r(1.47);function c(T,C,R,P,k,O=0,G=!1){if(R<.001)return;let{gain:N,pan:D}=n(),H=kn.currentTime+O,Z=Jt(P*.12,.025),J,q;if(G){let j=s(N,T,Math.random()*2);J=j.source,q=j.filter.frequency}else J=kn.createOscillator(),q=J.frequency,J.connect(N),J.start(H);D&&(D.pan.value=ht(k,-1,1)),q.setValueAtTime(T,H),q.exponentialRampToValueAtTime(C,H+P*.8),N.gain.setValueAtTime(0,H),N.gain.linearRampToValueAtTime(R,H+Z),N.gain.exponentialRampToValueAtTime(1e-4,H+P),J.stop(H+P+.015)}let l=ae(),h=ae(),u=ae(),f,d,g=0,v=1,m=0,p=0,y=0,b=1,x=1,w=0,S;function E(T){let C=kn.currentTime;(f!==ne||d!==Zt)&&(f=ne,d=Zt,u.copy(F),g=0,x=+Wn.value*.003,m=0,p=C,y=C+.6,w=0,S=qe===1&&Cr.find(Y=>Y.el.textContent==="Tune")?.obj);let R=u.distanceTo(F);u.copy(F);let P=!ne.userData.airborne&&!nn&&!Zt&&!Ye&&!wt;if(P&&R<T*65&&R>.001&&Vi().lengthSq()>.01?g+=R:(!P||R<.001)&&(g=0),C<m)return;let k=mi.level>=2;m=C+(k?.105:.065);let O=Jt(C-p,.25);p=C;let G=!de("#book").hidden||!de("#options").hidden;i.gain.setTargetAtTime(G?.12:Ye?.42:.84,C,.16),l.set(1,0,0).applyQuaternion(Re.quaternion);let N=(Y,Q,ge=F.y)=>(h.set(Y,ge,Q).sub(F),h.dot(l)/lt(1,h.length())),D=C,H=.64+.19*U(D*.63)+.17*ie(D*1.34),Z=.14,J=235,q=0,j=1200,le=0,W="stone",K=C>=y&&!G&&!Ye;if(K&&(y=C+3+Math.random()*4),nn||ne.userData.airborne)Z=.25,J=550+300*H,q=.035*H,le=U(D);else if(Zt||wt&&qe!==2)Z=.095,J=150,q=qe===3?.05:.014,j=520+H*330;else if(qe===0){x=Vt(x,+Wn.value*.003,1-Wt(-4*O));let Y=1-$e(.2,.88,Ne(x-1)),Q=1-$e(0,.92,Ne(x-2)),ge=$e(2.04,3,x),Se=-3.5+2.64*$e(0,.89,x)+6*ge,Te=7*U(F.z*.13),L=1-$e(1,18,Ne(F.x-Te)),X=Y*(1-$e(2,26,Math.hypot(F.x-5,F.z-20))),re=ce.sluice==="fields"||ce.sluice==="square";q=.046*Q+.078*$e(0,.85,x)*lt(L,ge)+X*(re?.105:.034),le=Vt(N(Te,F.z)*(1-ge),N(5,20),X),J=260+Q*340,j=1050+1200*Q,W=F.y-2.25<Se?"water":x<.55?"sand":x>1.55?"grass":"stone",w+=(re?1.85:.24)*O*$e(.35,1,x)*20/Mt,w>=1&&(w%=1,X>.05&&!G&&(c(128,74,.049*X,.19,N(5,20)),k||c(2300,300,.11*X,.22,N(5,20),.035,!0))),K&&Q>.45&&_(Q)}else if(qe===1){if(J=125,Z=.105,W="metal",S?.parent.visible&&S.getWorldPosition){S.getWorldPosition(h);let Y=h.distanceTo(F);le=N(h.x,h.z,h.y);let Q=1-$e(2,24,Y);q=.04*Q,j=750,K&&Q>.05&&de("#tuner").hidden&&(c(660,659,.018*Q,.31,le),c(880,879,.013*Q,.45,le,.15))}}else if(qe===2){let Y=1-$e(.2,4,F.y);Z=.17,J=340+$e(10,70,F.y)*400,q=.035+.065*Y,le=U(D*.37)*.47,j=Vt(1930,850,Y),W=F.y<.25?"water":F.y<1.35?"sand":F.y>43?"stone":"grass",K&&!k&&F.y>1&&F.y<40&&_(1)}else if(qe===3)Z=.074,J=150,W="wood",K&&(b*=-1,le=N(0,-6),c(b===1?960:730,410,.028,.09,le),k||c(2950,650,.072,.084,le,0,!0),y=C+1);else{let Y=Rs()?1-$e(.1,17,F.y):.35;if(J=285,Z=.19,q=(.047+.105*Y)*(.66+.34*U(.74*D)),j=530+440*H,le=U(D*.37)*.44,W=F.y<.28?"water":F.y<2.1?"sand":"grass",K&&Rs()){let Q=1-$e(8,130,Math.hypot(F.x,F.z));le=N(0,0),c(220,219,Q*.021,2.1,le),k||c(551,550,Q*.009,1.1,le),y=C+8+Math.random()*5}}if(o.mix(Z*H,J*(.75+.4*H),U(D*.27)*.25),a.mix(q*(.65+.35*H),j,le),g>=[2.9,2.4,4.3,2.2,3.6][qe]&&!G&&C>=A){A=C+.17,g=0,v*=-1;let[Y,Q,ge]=M[W],Se=.92+Math.random()*.16;c(Y*Se,Q,.153,W==="water"?.28:.17,v*.2,0,!0),k||c(ge*Se,ge*.61,.039,.15,v*.2)}}let A=0,M={water:[2700,360,164],grass:[1820,270,88],sand:[1100,370,96],stone:[3160,225,142],metal:[4320,295,325],wood:[1690,214,122]};function _(T){let C=Math.random()*1.6-.8,R=1480+Math.random()*690;c(R,R*1.31,.012*T,.19,C),c(R*1.22,R*.89,.014*T,.16,C,.205),mi.level<2&&c(R,R*1.21,.008*T,.17,C,.41)}return{tick:E,stop(){o.stop(),a.stop(),i.disconnect()}}}if(typeof window<"u"){for(let i of["keydown","pointerdown","wheel"])window.addEventListener(i,()=>Nc=xt,{passive:!0});window.addEventListener("pagehide",()=>{wt&&os()})}function Oi(i){if(document.body.classList.remove("vista"),Zt&&Zt.leave(!1,!0),bu.length=0,Dc.length=0,mi.reset(),Uu.flush(),Nc=-1/0,zn.style.cursor="",Gi(),yu(!1),Js(!1),Lr=Lc=1,As=null,document.body.classList.toggle("wild",i===2&&!nn),de("#hint").textContent="",document.body.classList.remove("listening"),de("#tuner").hidden=!0,Ea=!1,ku=_u=null,wt&&(nn=!1),de("#flight").textContent=nn?"Main story":"Sky story",i!==4&&(as=!1),de("#shore").hidden=i!==4||!!wt||nn,de("#shore").textContent=as?"Open coast":"Echo chambers",ny(i),document.body.classList.toggle("board",!!wt&&i!==2),document.body.classList.toggle("helm",!!wt&&i===1),ne){let t=new Set;ne.traverse(n=>{n.geometry&&t.add(n.geometry),n.material&&t.add(n.material),n.isInstancedMesh&&n.dispose(),n.shadow?.dispose()}),t.forEach(n=>n.dispose())}qe=i,ne=new io,Re.up.set(0,1,0),Re.fov=_a(),Re.updateProjectionMatrix(),F=ae(),et=Ft=st=0,To=1101,Cr=[],Ma=[],Dr={},de("#tags").replaceChildren(),Wn.hidden=!0,$n("",null),ln(""),Cc=0,Ni=.35,Bi=[0,0],document.querySelectorAll("nav button").forEach((t,n)=>t.classList.toggle("on",n===i)),de("h1").textContent=Fc[i],de("#chapter").textContent=Ro[i][0],de("#keys").textContent=["WASD to explore    Drag to look    Scroll to change time","WASD to walk    Drag to look    Click to fall","WASD move    Drag to look    Click wildlife    Space ability","WASD to move    Click a miniature to enter    Space talks or tows    Q changes size    Backspace returns","WASD to move    Drag to look    Space to rewind"][i],Rs()&&(de("#keys").textContent="WASD   Move    Drag   Look    Space   Spread or fold wings    Shift   Surge    F   Face the next call    E   Interact"),nn?(di=Kd(i),di.runs??={},zy(i)):yy(i),de("#keys").textContent=de("#keys").textContent.replace(/ {3,}/g,`
`)+`
V   Hide or restore the interface
J   Journal
X   Expeditions`,i===2&&!nn&&(de("#keys").textContent+=`
E   Inhabit the highlighted animal
Wheel   Zoom
H   Return to human form
F   Face the trail
Shift   Sprint`+(wt?`
C   Call herd`:`
T   Lost towns
B   Strike a shade`)),!gt&&!wt&&!nn&&qe===0&&(de("#keys").textContent+=`
G   Compare bounced light in the Sun dynasty`),hy(),ni(0),nn?((!_u.leg||!Io.has("sky"+i))&&kt(Do[i].name,Do[i].start,null,8,12),Io.add("sky"+i)):vy();let e=nn?"?chapter=sky":Rs()?"":qe===4&&as&&!wt?"?chapter=chambers":wt?"?route="+wt:"";try{location.protocol==="file:"?history.replaceState(null,"","?variant="+(i+1)+e.replace("?","&")):document.body.dataset.start?history.replaceState(null,"","../"+["eons","falling-up","soulshift","worlds-within","afterlife"][i]+"/"+e):history.replaceState(null,"","?variant="+(i+1)+e.replace("?","&"))}catch{}}Fc.forEach((i,e)=>{let t=document.createElement("button");t.innerHTML="<b>0"+(e+1)+"</b>"+i,t.onclick=()=>{wt=0,Oi(e)},de("nav").append(t)});de("#reset").onclick=()=>Oi(qe);onkeydown=i=>{if(!(i.ctrlKey||i.metaKey||i.altKey)){if(Ye){if(i.repeat)return;if(i.code==="Space"){i.preventDefault(),Xd();return}if(i.code==="KeyR"){de("#rewatch").onclick();return}["Escape","Enter"].includes(i.code)&&(i.preventDefault(),Rr());return}if(i.code==="KeyV"&&!i.repeat&&!Zt&&de("#book").hidden&&de("#options").hidden&&!document.body.classList.contains("conversation")){document.body.classList.toggle("vista");return}if(["Escape","KeyJ","KeyX"].includes(i.code)&&document.body.classList.remove("vista"),i.code==="Escape"&&(Ri||_i)){Gi();return}if(i.code==="Escape"&&!de("#options").hidden){Js(!1);return}if(i.repeat&&["KeyX","KeyJ","Escape","Space"].includes(i.code)){i.preventDefault();return}if(i.code==="KeyX"&&!Zt&&!document.body.classList.contains("listening")){Lu();return}if(i.code==="KeyJ"||i.code==="Escape"){i.code==="KeyJ"||!de("#book").hidden?Ir():document.body.classList.contains("switching")?document.body.classList.remove("switching"):Js(!0);return}if(!(!de("#book").hidden||!de("#options").hidden)&&!document.body.classList.contains("conversation")&&(un[i.code]=!0,!i.repeat)){if(Zt){i.code==="Space"&&(i.preventDefault(),Zt.use()),i.code==="KeyQ"&&Zt.change(),i.code==="KeyR"&&Zt.retry(),i.key==="Backspace"&&(i.preventDefault(),Zt.leave(!1));return}if(document.body.classList.contains("listening")){i.code==="Space"?(i.preventDefault(),Eo?.()):es?.(i.code);return}if(i.code==="KeyL")return Ry();if(i.code==="KeyE"&&!Uo()&&!Ks){(Fu()||Qi)?.fn();return}es?.(i.code),i.code==="Space"&&(i.preventDefault(),Eo?.()),i.key==="Backspace"&&qe===3&&!nn&&(i.preventDefault(),Eo?.()),i.code==="KeyR"&&Oi(qe),/^[1-5]$/.test(i.key)&&(wt=0,Oi(+i.key-1))}}};onkeyup=i=>un[i.code]=!1;onblur=()=>{Object.keys(un).forEach(i=>un[i]=!1),Bi=[0,0],Ea=!1,Nn=null,Gi()};zn.oncontextmenu=i=>i.preventDefault();zn.onpointerdown=i=>{if(!(Zt||Ye||Ks||document.body.classList.contains("conversation"))){if(Ri||_i){i.button===0?Qd(i):i.button===2&&Gi();return}zn.setPointerCapture(i.pointerId),Nn={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1}}};zn.onpointermove=i=>{if(_i){Sa=i.clientX*2/innerWidth-1,Ta=i.clientY*2/innerHeight-1;return}if(Ri){vu(i.movementX,i.movementY);return}if(i.pointerType==="mouse"&&(As={x:i.clientX,y:i.clientY}),!Nn||Nn.id!==i.pointerId)return;let e=i.clientX-Nn.x,t=i.clientY-Nn.y;!Nn.moved&&Math.hypot(e,t)<5||(Nn.moved=!0,vu(e,t),Nn.x=i.clientX,Nn.y=i.clientY)};zn.onpointerleave=()=>{As=null,Sa=Ta=0};zn.onpointerup=i=>{if(Ri||Nn?.id!==i.pointerId)return;let e=!Nn.moved&&i.button===0;Nn=null,e&&Qd(i)};zn.onpointercancel=()=>Nn=null;onwheel=i=>{Zt||Ye||!de("#book").hidden||Ks||((qe===2||nn||Rs())&&(Lc=ht(Lc*Math.exp(ht(i.deltaY,-150,150)*.0015),.62,2.6)),qe===0&&!wt&&!nn&&(Wn.value=ht(+Wn.value+i.deltaY*.7,0,1e3)))};var Ar=de("#pad");Ar.onpointerdown=i=>{Ar.setPointerCapture(i.pointerId),Ar.onpointermove(i)};Ar.onpointermove=i=>{if(i.buttons){let e=Ar.getBoundingClientRect();Bi=[(i.clientX-e.x-e.width/2)/25,(i.clientY-e.y-e.height/2)/25]}};Ar.onpointerup=Ar.onpointercancel=()=>Bi=[0,0];function s0(i){let e=Jt(.06,i*.001-xt);xt=i*.001,Cs.value=xt,Uu.frame(xt,xt-Nc<15||Object.values(un).some(Boolean)||Bi.some(Boolean),document.hasFocus()&&!document.hidden&&!Ye&&de("#book").hidden&&de("#options").hidden&&!document.body.classList.contains("switching")),Ye?(Ye.stage||ku?.(st+Ye.t),Cu(e)):de("#book").hidden&&de("#options").hidden&&!document.body.classList.contains("switching")&&!document.hidden&&(Zt||Iy(e),st+=e,ni(e)),jt.position.copy(Re.position),jt.material.uniforms.time.value=xt,Re.updateMatrixWorld(),!Ye&&!Zt&&de("#book").hidden&&Fu(),Cc-=e,de("#toast").style.opacity=Cc>0?1:0,Ni=lt(0,Ni-e*1.6),de("#veil").style.opacity=Ni,Ts&&!Ye&&xt>Ud&&(Ud=xt+1.8,He([0,7,12,16,19,24][Math.floor(Fe(0,6))],5)),mi.sample(xt,!document.hidden&&de("#book").hidden&&de("#options").hidden)&&(Mu(),Bd()),iv(e),fy(),requestAnimationFrame(s0)}wt=Number(new URLSearchParams(location.search).get("route"));as=new URLSearchParams(location.search).get("chapter")==="chambers";nn=!wt&&new URLSearchParams(location.search).get("chapter")==="sky";(!Number.isInteger(wt)||wt<1||wt>144)&&(wt=0);Oi(ht(parseInt(new URLSearchParams(location.search).get("variant"))||Number(document.body.dataset.start)||1,1,5)-1);requestAnimationFrame(s0);})();
