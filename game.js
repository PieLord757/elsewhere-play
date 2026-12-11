(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Zu=0,mh=1,Ju=2;var gh=1,pl=2,Hi=3,is=0,Bn=1,Dn=2,as=0,Ys=1,Rs=2,xh=3,yh=4,Ku=5,Ms=100,$u=101,ju=102,Qu=103,ef=104,tf=200,nf=201,sf=202,rf=203,Ha=204,Ga=205,of=206,af=207,lf=208,cf=209,hf=210,uf=211,ff=212,df=213,pf=214,ml=0,gl=1,xl=2,Zs=3,yl=4,vl=5,_l=6,bl=7,Jo=0,mf=1,gf=2,ls=0,xf=1,yf=2,vf=3,_f=4,bf=5,Mf=6,Sf=7;var vh=300,sr=301,rr=302,Ml=303,Sl=304,Ko=306,Fr=1e3,bs=1001,Wa=1002,si=1003,wf=1004;var $o=1005;var di=1006,wl=1007;var Gi=1008;var xi=1009,_h=1010,bh=1011,eo=1012,Tl=1013,Is=1014,Di=1015,Ps=1016,El=1017,Al=1018,to=1020,Mh=35902,Sh=35899,wh=1021,Th=1022,Mi=1023,Nr=1026,no=1027,Cl=1028,Rl=1029,Eh=1030,Il=1031;var Pl=1033,jo=33776,Qo=33777,ea=33778,ta=33779,Ll=35840,Dl=35841,Ul=35842,Fl=35843,Nl=36196,Ol=37492,kl=37496,Bl=37808,zl=37809,Vl=37810,Hl=37811,Gl=37812,Wl=37813,Xl=37814,ql=37815,Yl=37816,Zl=37817,Jl=37818,Kl=37819,$l=37820,jl=37821,Ql=36492,ec=36494,tc=36495,nc=36283,ic=36284,sc=36285,rc=36286;var Lo=2300,Xa=2301,za=2302,rh=2400,oh=2401,ah=2402;var Tf=3200,Ef=3201;var na=0,Af=1,cs="",$n="srgb",Js="srgb-linear",Do="linear",en="srgb";var qs=7680;var lh=519,Cf=512,Rf=513,If=514,Ah=515,Pf=516,Lf=517,Df=518,Uf=519,ch=35044;var Ch="300 es",Pi=2e3,Uo=2001;var ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,qa=180/Math.PI;function ia(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function Od(i,e){return(i%e+e)%e}function Pc(i,e,t){return(1-t)*i+t*e}function So(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var vt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=y;return}if(u!==y||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*y,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let b=Math.sqrt(_),S=Math.atan2(b,p*v);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b}let x=a*v;if(l=l*g+f*x,c=c*g+d*x,h=h*g+m*x,u=u*g+y*x,g===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new H,yu=new pi,Et=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],y=s[0],g=s[3],p=s[6],v=s[1],_=s[4],x=s[7],b=s[2],S=s[5],E=s[8];return r[0]=o*y+a*v+l*b,r[3]=o*g+a*_+l*S,r[6]=o*p+a*x+l*E,r[1]=c*y+h*v+u*b,r[4]=c*g+h*_+u*S,r[7]=c*p+h*x+u*E,r[2]=f*y+d*v+m*b,r[5]=f*g+d*_+m*S,r[8]=f*p+d*x+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new Et;function Rh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=Or("canvas");return i.style.display="block",i}var vu={};function kr(i){i in vu||(vu[i]=!0,console.warn(i))}function Nf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _u=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===en&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===en&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:e,whitePoint:n,transfer:Do,toXYZ:_u,fromXYZ:bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:e,whitePoint:n,transfer:en,toXYZ:_u,fromXYZ:bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),i}var Wt=kd();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,Ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=Or("canvas")),_r.width=e.width,_r.height=e.height;let s=_r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bd=0,Br=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ia(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zd=0,Fc=new H,jn=class i extends ss{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bs,s=bs,r=di,o=Gi,a=Mi,l=xi,c=i.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ia(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fr:e.x=e.x-Math.floor(e.x);break;case bs:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fr:e.y=e.y-Math.floor(e.y);break;case bs:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=vh;jn.DEFAULT_ANISOTROPY=1;var Qt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(d+1)/2,b=(p+1)/2,S=(h+f)/4,E=(u+y)/4,C=(m+g)/4;return _>x&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=E/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=C/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=C/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-y)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Za=class extends ss{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new jn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fo=class extends jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),xa.subVectors(this.max,wo),br.subVectors(e.a,wo),Mr.subVectors(e.b,wo),Sr.subVectors(e.c,wo),ps.subVectors(Mr,br),ms.subVectors(Sr,Mr),Hs.subVectors(br,Sr);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Hs.z,Hs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Hs.z,0,-Hs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Hs.y,Hs.x,0];return!Nc(t,br,Mr,Sr,xa)||(t=[1,0,0,0,1,0,0,0,1],!Nc(t,br,Mr,Sr,xa))?!1:(ya.crossVectors(ps,ms),t=[ya.x,ya.y,ya.z],Nc(t,br,Mr,Sr,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new H,new H,new H,new H,new H,new H,new H,new H],Ci=new H,ga=new zi,br=new H,Mr=new H,Sr=new H,ps=new H,ms=new H,Hs=new H,wo=new H,xa=new H,ya=new H,Gs=new H;function Nc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=e.dot(Gs),c=t.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Vd=new zi,To=new H,Oc=new H,Vi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(To,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(Oc)),this.expandByPoint(To.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$i=new H,kc=new H,va=new H,gs=new H,Bc=new H,_a=new H,zc=new H,Ks=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),gs.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(va),a=gs.dot(this.direction),l=-gs.dot(va),c=gs.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kc).addScaledVector(va,f),d}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){Bc.subVectors(t,e),_a.subVectors(n,e),zc.crossVectors(Bc,_a);let o=this.direction.dot(zc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gs.subVectors(this.origin,e);let l=a*this.direction.dot(_a.crossVectors(gs,_a));if(l<0)return null;let c=a*this.direction.dot(Bc.cross(gs));if(c<0||l+c>o)return null;let h=-a*gs.dot(zc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,m,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,y,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),o=1/wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,y=c*u;t[0]=f+y*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hd,e,Gd)}lookAt(e,t,n){let s=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),xs.crossVectors(n,ui),xs.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),xs.crossVectors(n,ui)),xs.normalize(),ba.crossVectors(ui,xs),s[0]=xs.x,s[4]=ba.x,s[8]=ui.x,s[1]=xs.y,s[5]=ba.y,s[9]=ui.y,s[2]=xs.z,s[6]=ba.z,s[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],y=n[6],g=n[10],p=n[14],v=n[3],_=n[7],x=n[11],b=n[15],S=s[0],E=s[4],C=s[8],w=s[12],M=s[1],T=s[5],R=s[9],D=s[13],U=s[2],V=s[6],G=s[10],K=s[14],O=s[3],X=s[7],oe=s[11],Q=s[15];return r[0]=o*S+a*M+l*U+c*O,r[4]=o*E+a*T+l*V+c*X,r[8]=o*C+a*R+l*G+c*oe,r[12]=o*w+a*D+l*K+c*Q,r[1]=h*S+u*M+f*U+d*O,r[5]=h*E+u*T+f*V+d*X,r[9]=h*C+u*R+f*G+d*oe,r[13]=h*w+u*D+f*K+d*Q,r[2]=m*S+y*M+g*U+p*O,r[6]=m*E+y*T+g*V+p*X,r[10]=m*C+y*R+g*G+p*oe,r[14]=m*w+y*D+g*K+p*Q,r[3]=v*S+_*M+x*U+b*O,r[7]=v*E+_*T+x*V+b*X,r[11]=v*C+_*R+x*G+b*oe,r[15]=v*w+_*D+x*K+b*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],y=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+y*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],y=e[13],g=e[14],p=e[15],v=u*g*c-y*f*c+y*l*d-a*g*d-u*l*p+a*f*p,_=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,x=h*y*c-m*u*c+m*a*d-o*y*d-h*a*p+o*u*p,b=m*u*l-h*y*l-m*a*f+o*y*f+h*a*g-o*u*g,S=t*v+n*_+s*x+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=v*E,e[1]=(y*f*r-u*g*r-y*s*d+n*g*d+u*s*p-n*f*p)*E,e[2]=(a*g*r-y*l*r+y*s*c-n*g*c-a*s*p+n*l*p)*E,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*E,e[4]=_*E,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*E,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*E,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*E,e[8]=x*E,e[9]=(m*u*r-h*y*r-m*n*d+t*y*d+h*n*p-t*u*p)*E,e[10]=(o*y*r-m*a*r+m*n*c-t*y*c-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*E,e[12]=b*E,e[13]=(h*y*s-m*u*s+m*n*f-t*y*f-h*n*g+t*u*g)*E,e[14]=(m*a*s-o*y*s-m*n*l+t*y*l+o*n*g-t*a*g)*E,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,y=o*h,g=o*u,p=a*u,v=l*c,_=l*h,x=l*u,b=n.x,S=n.y,E=n.z;return s[0]=(1-(y+p))*b,s[1]=(d+x)*b,s[2]=(m-_)*b,s[3]=0,s[4]=(d-x)*S,s[5]=(1-(f+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+_)*E,s[9]=(g-v)*E,s[10]=(1-(f+y))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ri.copy(this);let c=1/r,h=1/o,u=1/a;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=u,Ri.elements[9]*=u,Ri.elements[10]*=u,t.setFromRotationMatrix(Ri),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Pi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Pi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Uo)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Pi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===Uo)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wr=new H,Ri=new Jt,Hd=new H(0,0,0),Gd=new H(1,1,1),xs=new H,ba=new H,ui=new H,Mu=new Jt,Su=new pi,Pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Su.setFromEuler(this),this.setFromQuaternion(Su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wd=0,wu=new H,Tr=new pi,ji=new Jt,Ma=new H,Eo=new H,Xd=new H,qd=new pi,Tu=new H(1,0,0),Eu=new H(0,1,0),Au=new H(0,0,1),Cu={type:"added"},Yd={type:"removed"},Er={type:"childadded",child:null},Vc={type:"childremoved",child:null},bn=class i extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Pn,n=new pi,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Et}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(Tu,e)}rotateY(e){return this.rotateOnAxis(Eu,e)}rotateZ(e){return this.rotateOnAxis(Au,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tu,e)}translateY(e){return this.translateOnAxis(Eu,e)}translateZ(e){return this.translateOnAxis(Au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ma.copy(e):Ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Eo,Ma,this.up):ji.lookAt(Ma,Eo,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(ji),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cu),Er.child=e,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cu),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,Xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bn.DEFAULT_UP=new H(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new H,Qi=new H,Hc=new H,es=new H,Ar=new H,Cr=new H,Ru=new H,Gc=new H,Wc=new H,Xc=new H,qc=new Qt,Yc=new Qt,Zc=new Qt,_s=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ii.subVectors(e,t),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ii.subVectors(s,t),Qi.subVectors(n,t),Hc.subVectors(e,t);let o=Ii.dot(Ii),a=Ii.dot(Qi),l=Ii.dot(Hc),c=Qi.dot(Qi),h=Qi.dot(Hc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(o,es.y),l.addScaledVector(a,es.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return qc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),qc.fromBufferAttribute(e,t),Yc.fromBufferAttribute(e,n),Zc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(qc,r.x),o.addScaledVector(Yc,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(e,t,n,s){return Ii.subVectors(n,t),Qi.subVectors(e,t),Ii.cross(Qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ii.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,n),Cr.subVectors(r,n),Gc.subVectors(e,n);let l=Ar.dot(Gc),c=Cr.dot(Gc);if(l<=0&&c<=0)return t.copy(n);Wc.subVectors(e,s);let h=Ar.dot(Wc),u=Cr.dot(Wc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ar,o);Xc.subVectors(e,r);let d=Ar.dot(Xc),m=Cr.dot(Xc);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Cr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Ru.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Ru,a);let p=1/(g+y+f);return o=y*p,a=f*p,t.copy(n).addScaledVector(Ar,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Wt.workingColorSpace){if(e=Od(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jc(o,r,e+1/3),this.g=Jc(o,r,e),this.b=Jc(o,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=$n){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$n){let n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return Wt.workingToColorSpace(Wn.copy(this),e),Math.round(Ut(Wn.r*255,0,255))*65536+Math.round(Ut(Wn.g*255,0,255))*256+Math.round(Ut(Wn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(Wn.copy(this),t);let n=Wn.r,s=Wn.g,r=Wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=$n){Wt.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,n=Wn.g,s=Wn.b;return e!==$n?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL(Sa);let n=Pc(ys.h,Sa.h,t),s=Pc(ys.s,Sa.s,t),r=Pc(ys.l,Sa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new mt;mt.NAMES=Of;var Zd=0,ri=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=Ys,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Ga,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==is&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ha&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==Ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},At=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Sn=new H,wa=new vt,Jd=0,kn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=So(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ii(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=So(t,this.array)),t}setX(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=So(t,this.array)),t}setY(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=So(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=So(t,this.array)),t}setW(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),n=ii(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),n=ii(n,this.array),s=ii(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),n=ii(n,this.array),s=ii(s,this.array),r=ii(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ch&&(e.usage=this.usage),e}};var No=class extends kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oo=class extends kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Vt=class extends kn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kd=0,bi=new Jt,Kc=new bn,Rr=new H,fi=new zi,Ao=new zi,In=new H,dn=class i extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rh(e)?Oo:No)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(In.addVectors(fi.min,Ao.min),fi.expandByPoint(In),In.addVectors(fi.max,Ao.max),fi.expandByPoint(In)):(fi.expandByPoint(Ao.min),fi.expandByPoint(Ao.max))}fi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)In.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(In));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)In.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),In.add(Rr)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new H,l[C]=new H;let c=new H,h=new H,u=new H,f=new vt,d=new vt,m=new vt,y=new H,g=new H;function p(C,w,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let T=1/(d.x*m.y-m.x*d.y);isFinite(T)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(T),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(T),a[C].add(y),a[w].add(y),a[M].add(y),l[C].add(g),l[w].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,w=v.length;C<w;++C){let M=v[C],T=M.start,R=M.count;for(let D=T,U=T+R;D<U;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new H,x=new H,b=new H,S=new H;function E(C){b.fromBufferAttribute(s,C),S.copy(b);let w=a[C];_.copy(w),_.sub(b.multiplyScalar(b.dot(w))).normalize(),x.crossVectors(S,w);let T=x.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,T)}for(let C=0,w=v.length;C<w;++C){let M=v[C],T=M.start,R=M.count;for(let D=T,U=T+R;D<U;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new kn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Iu=new Jt,Ws=new Ks,Ta=new Vi,Pu=new H,Ea=new H,Aa=new H,Ca=new H,$c=new H,Ra=new H,Lu=new H,Ia=new H,Ln=class extends bn{constructor(e=new dn,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&($c.fromBufferAttribute(u,e),o?Ra.addScaledVector($c,h):Ra.addScaledVector($c.sub(t),h))}t.add(Ra)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),Ws.copy(e.ray).recast(e.near),!(Ta.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Ta,Pu)===null||Ws.origin.distanceToSquared(Pu)>(e.far-e.near)**2))&&(Iu.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,b=_;x<b;x+=3){let S=a.getX(x),E=a.getX(x+1),C=a.getX(x+2);s=Pa(this,p,e,n,c,h,u,S,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let v=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);s=Pa(this,o,e,n,c,h,u,v,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,b=_;x<b;x+=3){let S=x,E=x+1,C=x+2;s=Pa(this,p,e,n,c,h,u,S,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let v=g,_=g+1,x=g+2;s=Pa(this,o,e,n,c,h,u,v,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function $d(i,e,t,n,s,r,o,a){let l;if(e.side===Bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===is,a),l===null)return null;Ia.copy(a),Ia.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ia);return c<t.near||c>t.far?null:{distance:c,point:Ia.clone(),object:i}}function Pa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ea),i.getVertexPosition(l,Aa),i.getVertexPosition(c,Ca);let h=$d(i,e,t,n,Ea,Aa,Ca,Lu);if(h){let u=new H;_s.getBarycoord(Lu,Ea,Aa,Ca,u),s&&(h.uv=_s.getInterpolatedAttribute(s,a,l,c,u,new vt)),r&&(h.uv1=_s.getInterpolatedAttribute(r,a,l,c,u,new vt)),o&&(h.normal=_s.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};_s.getNormal(Ea,Aa,Ca,f.normal),h.face=f,h.barycoord=u}return h}var Ss=class i extends dn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function m(y,g,p,v,_,x,b,S,E,C,w){let M=x/E,T=b/C,R=x/2,D=b/2,U=S/2,V=E+1,G=C+1,K=0,O=0,X=new H;for(let oe=0;oe<G;oe++){let Q=oe*T-D;for(let me=0;me<V;me++){let j=me*M-R;X[y]=j*v,X[g]=Q*_,X[p]=U,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[p]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(me/E),u.push(1-oe/C),K+=1}}for(let oe=0;oe<C;oe++)for(let Q=0;Q<E;Q++){let me=f+Q+V*oe,j=f+Q+V*(oe+1),Pe=f+(Q+1)+V*(oe+1),Ue=f+(Q+1)+V*oe;l.push(me,j,Ue),l.push(j,Pe,Ue),O+=6}a.addGroup(d,O,w),d+=O,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qn(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let s in n)e[s]=n[s]}return e}function jd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ih(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var kf={clone:or,merge:qn},Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ko=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vs=new H,Du=new vt,Uu=new vt,On=class extends ko{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,Du,Uu),t.subVectors(Uu,Du)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ir=-90,Pr=1,Ka=class extends bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(Ir,Pr,e,t);s.layers=this.layers,this.add(s);let r=new On(Ir,Pr,e,t);r.layers=this.layers,this.add(r);let o=new On(Ir,Pr,e,t);o.layers=this.layers,this.add(o);let a=new On(Ir,Pr,e,t);a.layers=this.layers,this.add(a);let l=new On(Ir,Pr,e,t);l.layers=this.layers,this.add(l);let c=new On(Ir,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Bo=class extends jn{constructor(e=[],t=sr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$a=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:as});r.uniforms.tEquirect.value=t;let o=new Ln(s,r),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=di),new Ka(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ts=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ts;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$s=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hr=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Gr=class extends jn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=si,h=si,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zo=class extends kn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new Jt,Fu=new Jt,La=[],Nu=new zi,np=new Jt,Co=new Ln,Ro=new Vi,Wr=class extends Ln{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,np)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Nu.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Nu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Ro.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),Fu.multiplyMatrices(n,Lr),Co.matrixWorld=Fu,Co.raycast(e,La);for(let o=0,a=La.length;o<a;o++){let l=La[o];l.instanceId=r,l.object=this,t.push(l)}La.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(s*this.count),s,this.count,Cl,Di));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jc=new H,ip=new H,sp=new Et,Bi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jc.subVectors(n,t).cross(ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(jc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sp.getNormalMatrix(e),s=this.coplanarPoint(jc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new Vi,rp=new vt(.5,.5),Da=new H,Xr=class{constructor(e=new Bi,t=new Bi,n=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],y=r[9],g=r[10],p=r[11],v=r[12],_=r[13],x=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,p-m,b-v).normalize(),s[1].setComponents(c+o,d+h,p+m,b+v).normalize(),s[2].setComponents(c+a,d+u,p+y,b+_).normalize(),s[3].setComponents(c-a,d-u,p-y,b-_).normalize(),n)s[4].setComponents(l,f,g,x).normalize(),s[5].setComponents(c-l,d-f,p-g,b-x).normalize();else if(s[4].setComponents(c-l,d-f,p-g,b-x).normalize(),t===Pi)s[5].setComponents(c+l,d+f,p+g,b+x).normalize();else if(t===Uo)s[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=rp.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var js=class extends ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ja=new H,Qa=new H,Ou=new Jt,Io=new Ks,Ua=new Vi,Qc=new H,ku=new H,qr=class extends bn{constructor(e=new dn,t=new js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ja.fromBufferAttribute(t,s-1),Qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ja.distanceTo(Qa);e.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;Ou.copy(s).invert(),Io.copy(e.ray).applyMatrix4(Ou);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let p=h.getX(y),v=h.getX(y+1),_=Fa(this,e,Io,l,p,v,y);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(d),p=Fa(this,e,Io,l,y,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let p=Fa(this,e,Io,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Fa(this,e,Io,l,m-1,d,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ja.fromBufferAttribute(a,s),Qa.fromBufferAttribute(a,r),t.distanceSqToSegment(ja,Qa,Qc,ku)>n)return;Qc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qc);if(!(c<e.near||c>e.far))return{distance:c,point:ku.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Bu=new H,zu=new H,Vo=class extends qr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bu.fromBufferAttribute(t,s),zu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bu.distanceTo(zu);e.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rs=class extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vu=new Jt,hh=new Ks,Na=new Vi,Oa=new H,ws=class extends bn{constructor(e=new dn,t=new rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;Vu.copy(s).invert(),hh.copy(e.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,y=d;m<y;m++){let g=c.getX(m);Oa.fromBufferAttribute(u,g),Hu(Oa,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,y=d;m<y;m++)Oa.fromBufferAttribute(u,m),Hu(Oa,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hu(i,e,t,n,s,r,o){let a=hh.distanceSqToPoint(i);if(a<t){let l=new H;hh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Qs=class extends jn{constructor(e,t,n=Is,s,r,o,a=si,l=si,c,h=Nr,u=1){if(h!==Nr&&h!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ho=class extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Go=class i extends dn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new H,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wn=class i extends dn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,y=[],g=n/2,p=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function v(){let x=new H,b=new H,S=0,E=(t-e)/n;for(let C=0;C<=r;C++){let w=[],M=C/r,T=M*(t-e)+e;for(let R=0;R<=s;R++){let D=R/s,U=D*l+a,V=Math.sin(U),G=Math.cos(U);b.x=T*V,b.y=-M*n+g,b.z=T*G,u.push(b.x,b.y,b.z),x.set(V,E,G).normalize(),f.push(x.x,x.y,x.z),d.push(D,1-M),w.push(m++)}y.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let M=y[w][C],T=y[w+1][C],R=y[w+1][C+1],D=y[w][C+1];(e>0||w!==0)&&(h.push(M,T,D),S+=3),(t>0||w!==r-1)&&(h.push(T,R,D),S+=3)}c.addGroup(p,S,0),p+=S}function _(x){let b=m,S=new vt,E=new H,C=0,w=x===!0?e:t,M=x===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let T=m;for(let R=0;R<=s;R++){let U=R/s*l+a,V=Math.cos(U),G=Math.sin(U);E.x=w*G,E.y=g*M,E.z=w*V,u.push(E.x,E.y,E.z),f.push(0,M,0),S.x=V*.5+.5,S.y=G*.5*M+.5,d.push(S.x,S.y),m++}for(let R=0;R<s;R++){let D=b+R,U=T+R;x===!0?h.push(U,U+1,D):h.push(U+1,U,D),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yr=class i extends wn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wo=class i extends dn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new H,x=new H,b=new H;for(let S=0;S<t.length;S+=3)d(t[S+0],_),d(t[S+1],x),d(t[S+2],b),l(_,x,b,v)}function l(v,_,x,b){let S=b+1,E=[];for(let C=0;C<=S;C++){E[C]=[];let w=v.clone().lerp(x,C/S),M=_.clone().lerp(x,C/S),T=S-C;for(let R=0;R<=T;R++)R===0&&C===S?E[C][R]=w:E[C][R]=w.clone().lerp(M,R/T)}for(let C=0;C<S;C++)for(let w=0;w<2*(S-C)-1;w++){let M=Math.floor(w/2);w%2===0?(f(E[C][M+1]),f(E[C+1][M]),f(E[C][M])):(f(E[C][M+1]),f(E[C+1][M+1]),f(E[C+1][M]))}}function c(v){let _=new H;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(v),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let v=new H;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let x=g(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(x,1-b)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],x=o[v+2],b=o[v+4],S=Math.max(_,x,b),E=Math.min(_,x,b);S>.9&&E<.1&&(_<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let x=v*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function m(){let v=new H,_=new H,x=new H,b=new H,S=new vt,E=new vt,C=new vt;for(let w=0,M=0;w<r.length;w+=9,M+=6){v.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),S.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),b.copy(v).add(_).add(x).divideScalar(3);let T=g(b);y(S,M+0,v,T),y(E,M+2,_,T),y(C,M+4,x,T)}}function y(v,_,x,b){b<0&&v.x===1&&(o[_]=v.x-1),x.x===0&&x.z===0&&(o[_]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var el=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new vt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new Jt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Ph(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ka=new H,eh=new Ph,th=new Ph,nh=new Ph,Zr=class extends el{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ka.subVectors(s[0],s[1]).add(s[0]),c=ka);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ka),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),eh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,y,g),th.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,y,g),nh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),th.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),nh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(eh.calc(l),th.calc(l),nh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var er=class i extends Wo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ts=class i extends Wo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ei=class i extends dn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],y=[],g=[];for(let p=0;p<h;p++){let v=p*f-o;for(let _=0;_<c;_++){let x=_*u-r;m.push(x,-v,0),y.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let _=v+c*p,x=v+c*(p+1),b=v+1+c*(p+1),S=v+1+c*p;d.push(_,x,S),d.push(x,b,S)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(y,3)),this.setAttribute("uv",new Vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Li=class i extends dn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,f=new H,d=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let v=[],_=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let S=b/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(S+x,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let _=h[p][v+1],x=h[p][v],b=h[p+1][v],S=h[p+1][v+1];(p!==0||o>0)&&d.push(_,x,S),(p!==n-1||l<Math.PI)&&d.push(x,b,S)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(y,3)),this.setAttribute("uv",new Vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Es=class i extends dn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new H,u=new H,f=new H;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let y=m/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(y),u.y=(e+t*Math.cos(g))*Math.sin(y),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let y=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,v=(s+1)*d+m;o.push(y,g,v),o.push(g,p,v)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Xn=class extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xo=class extends Xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Jr=class extends ri{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new mt(16777215),this.specular=new mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var tr=class extends ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tl=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nl=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ba(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function op(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var nr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},il=class extends nr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oh:r=e,a=2*t-n;break;case ah:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oh:o=e,l=2*n-t;break;case ah:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,p=-f*g+2*f*y-f*m,v=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*y+.5*m,x=d*g-d*y;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+v*o[c+b]+_*o[l+b]+x*o[u+b];return r}},sl=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},rl=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new il(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lo:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&op(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let y=t[u+m];if(y!==t[f+m]||y!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Xa;var As=class extends gi{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Lo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};ol.prototype.ValueTypeName="color";var al=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="number";var ll=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)pi.slerpFlat(r,0,o,c-a,o,c,l);return r}},qo=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends gi{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Lo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="vector";var Va={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},hl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bf=new hl,Kr=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=new WeakMap,ul=class extends Kr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Va.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Dr.get(o);u===void 0&&(u=[],Dr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Or("img");function l(){h(),t&&t(this);let u=Dr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Dr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Va.remove(`image:${e}`);let f=Dr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Va.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Yo=class extends Kr{constructor(e){super(e)}load(e,t,n,s){let r=new jn,o=new ul(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},$r=class extends bn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},jr=class extends $r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ih=new Jt,Gu=new H,Wu=new H,fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wu),t.updateMatrixWorld(),ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ih,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xu=new Jt,Po=new H,sh=new H,uh=class extends fl{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),n.position.copy(Po),sh.copy(n.position),sh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(sh),n.updateMatrixWorld(),s.makeTranslation(-Po.x,-Po.y,-Po.z),Xu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu,n.coordinateSystem,n.reversedDepth)}},os=class extends $r{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ir=class extends ko{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fh=class extends fl{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends $r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new fh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var dl=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Lh="\\[\\]\\.:\\/",ap=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",lp="[^"+Lh.replace("\\.","")+"]",cp=/((?:WC+[\/:])*)/.source.replace("WC",Dh),hp=/(WCOD+)?/.source.replace("WCOD",lp),up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),dp=new RegExp("^"+cp+hp+up+fp+"$"),pp=["material","materials","bones","map"],dh=class{constructor(e,t,n){let s=n||fn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ap,"")}static parseTrackName(e){let t=dp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=dh;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sy=new Float32Array(1);var qu=new Jt,Zo=class{constructor(e,t,n=0,s=1/0){this.ray=new Ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qu),this}intersectObject(e,t=!0,n=[]){return ph(e,this,n,t),n.sort(Yu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ph(e[s],this,n,t);return n.sort(Yu),n}};function Yu(i,e){return i.distance-e.distance}function ph(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ph(r[o],e,t,!0)}}function Uh(i,e,t,n){let s=mp(n);switch(t){case wh:return i*e;case Cl:return i*e/s.components*s.byteLength;case Rl:return i*e/s.components*s.byteLength;case Eh:return i*e*2/s.components*s.byteLength;case Il:return i*e*2/s.components*s.byteLength;case Th:return i*e*3/s.components*s.byteLength;case Mi:return i*e*4/s.components*s.byteLength;case Pl:return i*e*4/s.components*s.byteLength;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Fl:return Math.max(i,16)*Math.max(e,8)/4;case Ll:case Ul:return Math.max(i,8)*Math.max(e,8)/2;case Nl:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ql:case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sc:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mp(i){switch(i){case xi:case _h:return{byteLength:1,components:1};case eo:case bh:case Ps:return{byteLength:2,components:1};case El:case Al:return{byteLength:2,components:4};case Is:case Tl:case Di:return{byteLength:4,components:1};case Mh:case Sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],y=u[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`struct PhysicalMaterial {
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
}`,x0=`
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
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
#endif`,V0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,Um=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Nm=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,km=`#define NORMAL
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
}`,Bm=`#define PHONG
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
}`,zm=`#define PHONG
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
}`,Vm=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,Gm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,Jm=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:yp,alphahash_pars_fragment:vp,alphamap_fragment:_p,alphamap_pars_fragment:bp,alphatest_fragment:Mp,alphatest_pars_fragment:Sp,aomap_fragment:wp,aomap_pars_fragment:Tp,batching_pars_vertex:Ep,batching_vertex:Ap,begin_vertex:Cp,beginnormal_vertex:Rp,bsdfs:Ip,iridescence_fragment:Pp,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Np,color_fragment:Op,color_pars_fragment:kp,color_pars_vertex:Bp,color_vertex:zp,common:Vp,cube_uv_reflection_fragment:Hp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:Yp,colorspace_fragment:Zp,colorspace_pars_fragment:Jp,envmap_fragment:Kp,envmap_common_pars_fragment:$p,envmap_pars_fragment:jp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:h0,envmap_vertex:e0,fog_vertex:t0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:o0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:u0,lights_toon_pars_fragment:f0,lights_phong_fragment:d0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:x0,lights_fragment_maps:y0,lights_fragment_end:v0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:S0,map_fragment:w0,map_pars_fragment:T0,map_particle_fragment:E0,map_particle_pars_fragment:A0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:R0,morphinstance_vertex:I0,morphcolor_vertex:P0,morphnormal_vertex:L0,morphtarget_pars_vertex:D0,morphtarget_vertex:U0,normal_fragment_begin:F0,normal_fragment_maps:N0,normal_pars_fragment:O0,normal_pars_vertex:k0,normal_vertex:B0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:q0,premultiplied_alpha_fragment:Y0,project_vertex:Z0,dithering_fragment:J0,dithering_pars_fragment:K0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:em,shadowmap_vertex:tm,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:om,specularmap_fragment:am,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:fm,uv_pars_fragment:dm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:xm,background_frag:ym,backgroundCube_vert:vm,backgroundCube_frag:_m,cube_vert:bm,cube_frag:Mm,depth_vert:Sm,depth_frag:wm,distanceRGBA_vert:Tm,distanceRGBA_frag:Em,equirect_vert:Am,equirect_frag:Cm,linedashed_vert:Rm,linedashed_frag:Im,meshbasic_vert:Pm,meshbasic_frag:Lm,meshlambert_vert:Dm,meshlambert_frag:Um,meshmatcap_vert:Fm,meshmatcap_frag:Nm,meshnormal_vert:Om,meshnormal_frag:km,meshphong_vert:Bm,meshphong_frag:zm,meshphysical_vert:Vm,meshphysical_frag:Hm,meshtoon_vert:Gm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Ym,shadow_frag:Zm,sprite_vert:Jm,sprite_frag:Km},Ve={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Wi={basic:{uniforms:qn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:qn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new mt(0)}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:qn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:qn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:qn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new mt(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:qn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:qn([Ve.points,Ve.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:qn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:qn([Ve.common,Ve.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:qn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:qn([Ve.sprite,Ve.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distanceRGBA:{uniforms:qn([Ve.common,Ve.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distanceRGBA_vert,fragmentShader:Rt.distanceRGBA_frag},shadow:{uniforms:qn([Ve.lights,Ve.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};Wi.physical={uniforms:qn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var oc={r:0,b:0,g:0},ar=new Pn,$m=new Jt;function jm(i,e,t,n,s,r,o){let a=new mt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function y(_){let x=!1,b=m(_);b===null?p(a,l):b&&b.isColor&&(p(b,1),x=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,x){let b=m(x);b&&(b.isCubeTexture||b.mapping===Ko)?(h===void 0&&(h=new Ln(new Ss(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:or(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ar.copy(x.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(ar)),h.material.toneMapped=Wt.getTransfer(b.colorSpace)!==en,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ln(new ei(2,2),new Qn({name:"BackgroundMaterial",uniforms:or(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(b.colorSpace)!==en,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(oc,Ih(i)),n.buffers.color.setClear(oc.r,oc.g,oc.b,x,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:y,addToRenderList:g,dispose:v}}function Qm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,T,R,D,U){let V=!1,G=u(D,R,T);r!==G&&(r=G,c(r.object)),V=d(M,D,R,U),V&&m(M,D,R,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(M,T,R,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,T,R){let D=R.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let V=U[T.id];V===void 0&&(V={},U[T.id]=V);let G=V[D];return G===void 0&&(G=f(l()),V[D]=G),G}function f(M){let T=[],R=[],D=[];for(let U=0;U<t;U++)T[U]=0,R[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:D,object:M,attributes:{},index:null}}function d(M,T,R,D){let U=r.attributes,V=T.attributes,G=0,K=R.getAttributes();for(let O in K)if(K[O].location>=0){let oe=U[O],Q=V[O];if(Q===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),oe===void 0||oe.attribute!==Q||Q&&oe.data!==Q.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function m(M,T,R,D){let U={},V=T.attributes,G=0,K=R.getAttributes();for(let O in K)if(K[O].location>=0){let oe=V[O];oe===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));let Q={};Q.attribute=oe,oe&&oe.data&&(Q.data=oe.data),U[O]=Q,G++}r.attributes=U,r.attributesNum=G,r.index=D}function y(){let M=r.newAttributes;for(let T=0,R=M.length;T<R;T++)M[T]=0}function g(M){p(M,0)}function p(M,T){let R=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;R[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),U[M]!==T&&(i.vertexAttribDivisor(M,T),U[M]=T)}function v(){let M=r.newAttributes,T=r.enabledAttributes;for(let R=0,D=T.length;R<D;R++)T[R]!==M[R]&&(i.disableVertexAttribArray(R),T[R]=0)}function _(M,T,R,D,U,V,G){G===!0?i.vertexAttribIPointer(M,T,R,U,V):i.vertexAttribPointer(M,T,R,D,U,V)}function x(M,T,R,D){y();let U=D.attributes,V=R.getAttributes(),G=T.defaultAttributeValues;for(let K in V){let O=V[K];if(O.location>=0){let X=U[K];if(X===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),X!==void 0){let oe=X.normalized,Q=X.itemSize,me=e.get(X);if(me===void 0)continue;let j=me.buffer,Pe=me.type,Ue=me.bytesPerElement,ee=Pe===i.INT||Pe===i.UNSIGNED_INT||X.gpuType===Tl;if(X.isInterleavedBufferAttribute){let ae=X.data,Ce=ae.stride,Je=X.offset;if(ae.isInstancedInterleavedBuffer){for(let Fe=0;Fe<O.locationSize;Fe++)p(O.location+Fe,ae.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Fe=0;Fe<O.locationSize;Fe++)g(O.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Fe=0;Fe<O.locationSize;Fe++)_(O.location+Fe,Q/O.locationSize,Pe,oe,Ce*Ue,(Je+Q/O.locationSize*Fe)*Ue,ee)}else{if(X.isInstancedBufferAttribute){for(let ae=0;ae<O.locationSize;ae++)p(O.location+ae,X.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ae=0;ae<O.locationSize;ae++)g(O.location+ae);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ae=0;ae<O.locationSize;ae++)_(O.location+ae,Q/O.locationSize,Pe,oe,Q*Ue,Q/O.locationSize*ae*Ue,ee)}}else if(G!==void 0){let oe=G[K];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(O.location,oe);break;case 3:i.vertexAttrib3fv(O.location,oe);break;case 4:i.vertexAttrib4fv(O.location,oe);break;default:i.vertexAttrib1fv(O.location,oe)}}}}v()}function b(){C();for(let M in n){let T=n[M];for(let R in T){let D=T[R];for(let U in D)h(D[U].object),delete D[U];delete T[R]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let T=n[M.id];for(let R in T){let D=T[R];for(let U in D)h(D[U].object),delete D[U];delete T[R]}delete n[M.id]}function E(M){for(let T in n){let R=n[T];if(R[M.id]===void 0)continue;let D=R[M.id];for(let U in D)h(D[U].object),delete D[U];delete R[M.id]}}function C(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function eg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*f[y];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function tg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Mi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==xi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Di&&!C)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:b,maxSamples:S}}function ng(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Bi,a=new Et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,x=p.clippingState||null;l.value=x,x=h(m,f,_,d);for(let b=0;b!==_;++b)x[b]=t[b];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=d+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,x=d;_!==y;++_,x+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function ig(i){let e=new WeakMap;function t(o,a){return a===Ml?o.mapping=sr:a===Sl&&(o.mapping=rr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ml||a===Sl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new $a(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var so=4,zf=[.125,.215,.35,.446,.526,.582],hr=20,Fh=new ir,Vf=new mt,Nh=null,Oh=0,kh=0,Bh=!1,cr=(1+Math.sqrt(5))/2,io=1/cr,Hf=[new H(-cr,io,0),new H(cr,io,0),new H(-io,0,cr),new H(io,0,cr),new H(0,cr,-io),new H(0,cr,io),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],sg=new H,cc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=sg}=r;Nh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nh,Oh,kh),this._renderer.xr.enabled=Bh,e.scissorTest=!1,ac(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:Ps,format:Mi,colorSpace:Js,depthBuffer:!1},s=Gf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(r)),this._blurMaterial=og(r,e,t)}return s}_compileMaterial(e){let t=new Ln(this._lodPlanes[0],e);this._renderer.compile(t,Fh)}_sceneToCubeUV(e,t,n,s,r){let l=new On(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Vf),u.toneMapping=ls,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new At({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),g=new Ln(new Ss,y),p=!1,v=e.background;v?v.isColor&&(y.color.copy(v),e.background=null,p=!0):(y.color.copy(Vf),p=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let b=this._cubeSize;ac(s,x*b,_>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===sr||e.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ln(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ac(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Fh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hf[(s-r-1)%Hf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ln(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hr-1),y=r/m,g=isFinite(r)?1+Math.floor(h*y):hr;g>hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hr}`);let p=[],v=0;for(let E=0;E<hr;++E){let C=E/y,w=Math.exp(-C*C/2);p.push(w),E===0?v+=w:E<g&&(v+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let x=this._sizeLods[s],b=3*x*(s>_-so?s-_+so:0),S=4*(this._cubeSize-x);ac(t,b,S,3*x,2*x),l.setRenderTarget(t),l.render(u,Fh)}};function rg(i){let e=[],t=[],n=[],s=i,r=i-so+1+zf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-so?l=zf[o-i+so-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,y=3,g=2,p=1,v=new Float32Array(y*m*d),_=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,C=S>2?0:-1,w=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];v.set(w,y*m*S),_.set(f,g*m*S);let M=[S,S,S,S,S,S];x.set(M,p*m*S)}let b=new dn;b.setAttribute("position",new kn(v,y)),b.setAttribute("uv",new kn(_,g)),b.setAttribute("faceIndex",new kn(x,p)),e.push(b),s>so&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gf(i,e,t){let n=new mi(i,e,t);return n.texture.mapping=Ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ac(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function og(i,e,t){let n=new Float32Array(hr),s=new H(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function Wf(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function Xf(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Jh(){return`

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
	`}function ag(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ml||l===Sl,h=l===sr||l===rr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new cc(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new cc(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function lg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&kr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cg(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,y=0;if(d!==null){let v=d.array;y=d.version;for(let _=0,x=v.length;_<x;_+=3){let b=v[_+0],S=v[_+1],E=v[_+2];f.push(b,S,S,E,E,b)}}else if(m!==void 0){let v=m.array;y=m.version;for(let _=0,x=v.length/3-1;_<x;_+=3){let b=_+0,S=_+1,E=_+2;f.push(b,S,S,E,E,b)}}else return;let g=new(Rh(f)?Oo:No)(f,1);g.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function hg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,y){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*y[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ug(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fg(i,e,t){let n=new WeakMap,s=new Qt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),y===!0&&(_=3);let x=a.attributes.position.count*_,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*b*4*u),E=new Fo(S,x,b,u);E.type=Di,E.needsUpdate=!0;let C=_*4;for(let M=0;M<u;M++){let T=g[M],R=p[M],D=v[M],U=x*b*4*M;for(let V=0;V<T.count;V++){let G=V*C;d===!0&&(s.fromBufferAttribute(T,V),S[U+G+0]=s.x,S[U+G+1]=s.y,S[U+G+2]=s.z,S[U+G+3]=0),m===!0&&(s.fromBufferAttribute(R,V),S[U+G+4]=s.x,S[U+G+5]=s.y,S[U+G+6]=s.z,S[U+G+7]=0),y===!0&&(s.fromBufferAttribute(D,V),S[U+G+8]=s.x,S[U+G+9]=s.y,S[U+G+10]=s.z,S[U+G+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new vt(x,b)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function dg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var hd=new jn,qf=new Qs(1,1),ud=new Fo,fd=new Ja,dd=new Bo,Yf=[],Zf=[],Jf=new Float32Array(16),Kf=new Float32Array(9),$f=new Float32Array(4);function oo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function An(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uc(i,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2fv(this.addr,e),Cn(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;i.uniform3fv(this.addr,e),Cn(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4fv(this.addr,e),Cn(t,e)}}function yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,n))return;$f.set(n),i.uniformMatrix2fv(this.addr,!1,$f),Cn(t,n)}}function vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,n))return;Kf.set(n),i.uniformMatrix3fv(this.addr,!1,Kf),Cn(t,n)}}function _g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,n))return;Jf.set(n),i.uniformMatrix4fv(this.addr,!1,Jf),Cn(t,n)}}function bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2iv(this.addr,e),Cn(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3iv(this.addr,e),Cn(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4iv(this.addr,e),Cn(t,e)}}function Tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2uiv(this.addr,e),Cn(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3uiv(this.addr,e),Cn(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4uiv(this.addr,e),Cn(t,e)}}function Rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qf.compareFunction=Ah,r=qf):r=hd,t.setTexture2D(e||r,s)}function Ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fd,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||dd,s)}function Lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ud,s)}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return xg;case 35674:return yg;case 35675:return vg;case 35676:return _g;case 5124:case 35670:return bg;case 35667:case 35671:return Mg;case 35668:case 35672:return Sg;case 35669:case 35673:return wg;case 5125:return Tg;case 36294:return Eg;case 36295:return Ag;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ug(i,e){i.uniform1fv(this.addr,e)}function Fg(i,e){let t=oo(e,this.size,2);i.uniform2fv(this.addr,t)}function Ng(i,e){let t=oo(e,this.size,3);i.uniform3fv(this.addr,t)}function Og(i,e){let t=oo(e,this.size,4);i.uniform4fv(this.addr,t)}function kg(i,e){let t=oo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bg(i,e){let t=oo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zg(i,e){let t=oo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vg(i,e){i.uniform1iv(this.addr,e)}function Hg(i,e){i.uniform2iv(this.addr,e)}function Gg(i,e){i.uniform3iv(this.addr,e)}function Wg(i,e){i.uniform4iv(this.addr,e)}function Xg(i,e){i.uniform1uiv(this.addr,e)}function qg(i,e){i.uniform2uiv(this.addr,e)}function Yg(i,e){i.uniform3uiv(this.addr,e)}function Zg(i,e){i.uniform4uiv(this.addr,e)}function Jg(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||hd,r[o])}function Kg(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fd,r[o])}function $g(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||dd,r[o])}function jg(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ud,r[o])}function Qg(i){switch(i){case 5126:return Ug;case 35664:return Fg;case 35665:return Ng;case 35666:return Og;case 35674:return kg;case 35675:return Bg;case 35676:return zg;case 5124:case 35670:return Vg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return jg}}var Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dg(t.type)}},Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qg(t.type)}},Gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},zh=/(\w+)(\])?(\[|\.)?/g;function jf(i,e){i.seq.push(e),i.map[e.id]=e}function ex(i,e,t){let n=i.name,s=n.length;for(zh.lastIndex=0;;){let r=zh.exec(n),o=zh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jf(t,c===void 0?new Vh(a,i,e):new Hh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Gh(a),jf(t,u)),t=u}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ex(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tx=37297,nx=0;function ix(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ed=new Et;function sx(i){Wt._getMatrix(ed,Wt.workingColorSpace,i);let e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Do:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function td(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ix(i.getShaderSource(e),a)}else return r}function rx(i,e){let t=sx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ox(i,e){let t;switch(e){case xf:t="Linear";break;case yf:t="Reinhard";break;case vf:t="Cineon";break;case _f:t="ACESFilmic";break;case Mf:t="AgX";break;case Sf:t="Neutral";break;case bf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lc=new H;function ax(){Wt.getLuminanceCoefficients(lc);let i=lc.x.toFixed(4),e=lc.y.toFixed(4),t=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function cx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function sa(i){return i!==""}function nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(i){return i.replace(ux,dx)}var fx=new Map;function dx(i,e){let t=Rt[e];if(t===void 0){let n=fx.get(e);if(n!==void 0)t=Rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wh(t)}var px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(px,mx)}function mx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function gx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function xx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sr:case rr:e="ENVMAP_TYPE_CUBE";break;case Ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===rr&&(e="ENVMAP_MODE_REFRACTION"),e}function vx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jo:e="ENVMAP_BLENDING_MULTIPLY";break;case mf:e="ENVMAP_BLENDING_MIX";break;case gf:e="ENVMAP_BLENDING_ADD";break}return e}function _x(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=gx(t),c=xx(t),h=yx(t),u=vx(t),f=_x(t),d=lx(t),m=cx(r),y=s.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(sa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(g=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ls?"#define TONE_MAPPING":"",t.toneMapping!==ls?Rt.tonemapping_pars_fragment:"",t.toneMapping!==ls?ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,rx("linearToOutputTexel",t.outputColorSpace),ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),o=Wh(o),o=nd(o,t),o=id(o,t),a=Wh(a),a=nd(a,t),a=id(a,t),o=sd(o),a=sd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+g+o,x=v+p+a,b=Qf(s,s.VERTEX_SHADER,_),S=Qf(s,s.FRAGMENT_SHADER,x);s.attachShader(y,b),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function E(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(y)||"",D=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(S)||"",V=R.trim(),G=D.trim(),K=U.trim(),O=!0,X=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,b,S);else{let oe=td(s,b,"vertex"),Q=td(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+V+`
`+oe+`
`+Q)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||K==="")&&(X=!1);X&&(T.diagnostics={runnable:O,programLog:V,vertexShader:{log:G,prefix:g},fragmentShader:{log:K,prefix:p}})}s.deleteShader(b),s.deleteShader(S),C=new ro(s,y),w=hx(s,y)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,tx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nx++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=S,this}var Mx=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qh(e),t.set(e,n)),n}},qh=class{constructor(e){this.id=Mx++,this.code=e,this.usedTimes=0}};function Sx(i,e,t,n,s,r,o){let a=new zr,l=new Xh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,T,R,D){let U=R.fog,V=D.geometry,G=w.isMeshStandardMaterial?R.environment:null,K=(w.isMeshStandardMaterial?t:e).get(w.envMap||G),O=K&&K.mapping===Ko?K.image.height:null,X=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let oe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Q=oe!==void 0?oe.length:0,me=0;V.morphAttributes.position!==void 0&&(me=1),V.morphAttributes.normal!==void 0&&(me=2),V.morphAttributes.color!==void 0&&(me=3);let j,Pe,Ue,ee;if(X){let qt=Wi[X];j=qt.vertexShader,Pe=qt.fragmentShader}else j=w.vertexShader,Pe=w.fragmentShader,l.update(w),Ue=l.getVertexShaderID(w),ee=l.getFragmentShaderID(w);let ae=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),Je=D.isInstancedMesh===!0,Fe=D.isBatchedMesh===!0,rt=!!w.map,kt=!!w.matcap,F=!!K,Dt=!!w.aoMap,Te=!!w.lightMap,Se=!!w.bumpMap,Be=!!w.normalMap,at=!!w.displacementMap,ze=!!w.emissiveMap,st=!!w.metalnessMap,Lt=!!w.roughnessMap,_e=w.anisotropy>0,I=w.clearcoat>0,A=w.dispersion>0,k=w.iridescence>0,J=w.sheen>0,le=w.transmission>0,te=_e&&!!w.anisotropyMap,Ne=I&&!!w.clearcoatMap,ye=I&&!!w.clearcoatNormalMap,De=I&&!!w.clearcoatRoughnessMap,Le=k&&!!w.iridescenceMap,ce=k&&!!w.iridescenceThicknessMap,be=J&&!!w.sheenColorMap,He=J&&!!w.sheenRoughnessMap,Oe=!!w.specularMap,fe=!!w.specularColorMap,Ke=!!w.specularIntensityMap,z=le&&!!w.transmissionMap,ve=le&&!!w.thicknessMap,Re=!!w.gradientMap,We=!!w.alphaMap,xe=w.alphaTest>0,de=!!w.alphaHash,je=!!w.extensions,pt=ls;w.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(pt=i.toneMapping);let nn={shaderID:X,shaderType:w.type,shaderName:w.name,vertexShader:j,fragmentShader:Pe,defines:w.defines,customVertexShaderID:Ue,customFragmentShaderID:ee,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Fe,batchingColor:Fe&&D._colorsTexture!==null,instancing:Je,instancingColor:Je&&D.instanceColor!==null,instancingMorph:Je&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Js,alphaToCoverage:!!w.alphaToCoverage,map:rt,matcap:kt,envMap:F,envMapMode:F&&K.mapping,envMapCubeUVHeight:O,aoMap:Dt,lightMap:Te,bumpMap:Se,normalMap:Be,displacementMap:f&&at,emissiveMap:ze,normalMapObjectSpace:Be&&w.normalMapType===Af,normalMapTangentSpace:Be&&w.normalMapType===na,metalnessMap:st,roughnessMap:Lt,anisotropy:_e,anisotropyMap:te,clearcoat:I,clearcoatMap:Ne,clearcoatNormalMap:ye,clearcoatRoughnessMap:De,dispersion:A,iridescence:k,iridescenceMap:Le,iridescenceThicknessMap:ce,sheen:J,sheenColorMap:be,sheenRoughnessMap:He,specularMap:Oe,specularColorMap:fe,specularIntensityMap:Ke,transmission:le,transmissionMap:z,thicknessMap:ve,gradientMap:Re,opaque:w.transparent===!1&&w.blending===Ys&&w.alphaToCoverage===!1,alphaMap:We,alphaTest:xe,alphaHash:de,combine:w.combine,mapUv:rt&&y(w.map.channel),aoMapUv:Dt&&y(w.aoMap.channel),lightMapUv:Te&&y(w.lightMap.channel),bumpMapUv:Se&&y(w.bumpMap.channel),normalMapUv:Be&&y(w.normalMap.channel),displacementMapUv:at&&y(w.displacementMap.channel),emissiveMapUv:ze&&y(w.emissiveMap.channel),metalnessMapUv:st&&y(w.metalnessMap.channel),roughnessMapUv:Lt&&y(w.roughnessMap.channel),anisotropyMapUv:te&&y(w.anisotropyMap.channel),clearcoatMapUv:Ne&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:ye&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:be&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:He&&y(w.sheenRoughnessMap.channel),specularMapUv:Oe&&y(w.specularMap.channel),specularColorMapUv:fe&&y(w.specularColorMap.channel),specularIntensityMapUv:Ke&&y(w.specularIntensityMap.channel),transmissionMapUv:z&&y(w.transmissionMap.channel),thicknessMapUv:ve&&y(w.thicknessMap.channel),alphaMapUv:We&&y(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Be||_e),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(rt||We),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:rt&&w.map.isVideoTexture===!0&&Wt.getTransfer(w.map.colorSpace)===en,decodeVideoTextureEmissive:ze&&w.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(w.emissiveMap.colorSpace)===en,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Dn,flipSided:w.side===Bn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:je&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&w.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)M.push(T),M.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(v(M,w),_(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function v(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let M=m[w.type],T;if(M){let R=Wi[M];T=kf.clone(R.uniforms)}else T=w.uniforms;return T}function b(w,M){let T;for(let R=0,D=h.length;R<D;R++){let U=h[R];if(U.cacheKey===M){T=U,++T.usedTimes;break}}return T===void 0&&(T=new bx(i,M,w,r),h.push(T)),T}function S(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function E(w){l.remove(w)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:C}}function wx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ad(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,y,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:y,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=y,p.group=g),e++,p}function a(u,f,d,m,y,g){let p=o(u,f,d,m,y,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,m,y,g){let p=o(u,f,d,m,y,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Tx),n.length>1&&n.sort(f||od),s.length>1&&s.sort(f||od)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ex(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ad,i.set(n,[o])):s>=r.length?(o=new ad,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ax(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new mt};break;case"SpotLight":t={position:new H,direction:new H,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Cx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Rx=0;function Ix(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Px(i){let e=new Ax,t=Cx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new Jt,o=new Jt;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,v=0,_=0,x=0,b=0,S=0,E=0;c.sort(Ix);for(let w=0,M=c.length;w<M;w++){let T=c[w],R=T.color,D=T.intensity,U=T.distance,V=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=R.r*D,u+=R.g*D,f+=R.b*D;else if(T.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(T.sh.coefficients[G],D);E++}else if(T.isDirectionalLight){let G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let K=T.shadow,O=t.get(T);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=T.shadow.matrix,v++}n.directional[d]=G,d++}else if(T.isSpotLight){let G=e.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(R).multiplyScalar(D),G.distance=U,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,n.spot[y]=G;let K=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,K.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[y]=K.matrix,T.castShadow){let O=t.get(T);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=V,x++}y++}else if(T.isRectAreaLight){let G=e.get(T);G.color.copy(R).multiplyScalar(D),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=G,g++}else if(T.isPointLight){let G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){let K=T.shadow,O=t.get(T);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,O.shadowCameraNear=K.camera.near,O.shadowCameraFar=K.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=T.shadow.matrix,_++}n.point[m]=G,m++}else if(T.isHemisphereLight){let G=e.get(T);G.skyColor.copy(T.color).multiplyScalar(D),G.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[p]=G,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==y||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==b||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,C.directionalLength=d,C.pointLength=m,C.spotLength=y,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=b,C.numLightProbes=E,n.version=Rx++)}function l(c,h){let u=0,f=0,d=0,m=0,y=0,g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(_.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function ld(i){let e=new Px(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Lx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ld(i),e.set(s,[a])):r>=o.length?(a=new ld(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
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
}`;function Fx(i,e,t){let n=new Xr,s=new vt,r=new vt,o=new Qt,a=new tl({depthPacking:Ef}),l=new nl,c={},h=t.maxTextureSize,u={[is]:Bn,[Bn]:is,[Dn]:Dn},f=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Dx,fragmentShader:Ux}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new dn;m.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ln(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gh;let p=this.type;this.render=function(S,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(as),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=p!==Hi&&this.type===Hi,U=p===Hi&&this.type!==Hi;for(let V=0,G=S.length;V<G;V++){let K=S[V],O=K.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let X=O.getFrameExtents();if(s.multiply(X),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,O.mapSize.y=r.y)),O.map===null||D===!0||U===!0){let Q=this.type!==Hi?{minFilter:si,magFilter:si}:{};O.map!==null&&O.map.dispose(),O.map=new mi(s.x,s.y,Q),O.map.texture.name=K.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let oe=O.getViewportCount();for(let Q=0;Q<oe;Q++){let me=O.getViewport(Q);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),R.viewport(o),O.updateMatrices(K,Q),n=O.getFrustum(),x(E,C,O.camera,K,this.type)}O.isPointLightShadow!==!0&&this.type===Hi&&v(O,C),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,M,T)};function v(S,E){let C=e.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new mi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,C,d,y,null)}function _(S,E,C,w){let M=null,T=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)M=T;else if(M=C.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let R=M.uuid,D=E.uuid,U=c[R];U===void 0&&(U={},c[R]=U);let V=U[D];V===void 0&&(V=M.clone(),U[D]=V,E.addEventListener("dispose",b)),M=V}if(M.visible=E.visible,M.wireframe=E.wireframe,w===Hi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=i.properties.get(M);R.light=C}return M}function x(S,E,C,w,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Hi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let D=e.update(S),U=S.material;if(Array.isArray(U)){let V=D.groups;for(let G=0,K=V.length;G<K;G++){let O=V[G],X=U[O.materialIndex];if(X&&X.visible){let oe=_(S,X,w,M);S.onBeforeShadow(i,S,E,C,D,oe,O),i.renderBufferDirect(C,null,D,oe,S,O),S.onAfterShadow(i,S,E,C,D,oe,O)}}}else if(U.visible){let V=_(S,U,w,M);S.onBeforeShadow(i,S,E,C,D,V,null),i.renderBufferDirect(C,null,D,V,S,null),S.onAfterShadow(i,S,E,C,D,V,null)}}let R=S.children;for(let D=0,U=R.length;D<U;D++)x(R[D],E,C,w,M)}function b(S){S.target.removeEventListener("dispose",b);for(let C in c){let w=c[C],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Nx={[ml]:gl,[xl]:_l,[yl]:bl,[Zs]:vl,[gl]:ml,[_l]:xl,[bl]:yl,[vl]:Zs};function Ox(i,e){function t(){let z=!1,ve=new Qt,Re=null,We=new Qt(0,0,0,0);return{setMask:function(xe){Re!==xe&&!z&&(i.colorMask(xe,xe,xe,xe),Re=xe)},setLocked:function(xe){z=xe},setClear:function(xe,de,je,pt,nn){nn===!0&&(xe*=pt,de*=pt,je*=pt),ve.set(xe,de,je,pt),We.equals(ve)===!1&&(i.clearColor(xe,de,je,pt),We.copy(ve))},reset:function(){z=!1,Re=null,We.set(-1,0,0,0)}}}function n(){let z=!1,ve=!1,Re=null,We=null,xe=null;return{setReversed:function(de){if(ve!==de){let je=e.get("EXT_clip_control");de?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),ve=de;let pt=xe;xe=null,this.setClear(pt)}},getReversed:function(){return ve},setTest:function(de){de?ae(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(de){Re!==de&&!z&&(i.depthMask(de),Re=de)},setFunc:function(de){if(ve&&(de=Nx[de]),We!==de){switch(de){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case _l:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}We=de}},setLocked:function(de){z=de},setClear:function(de){xe!==de&&(ve&&(de=1-de),i.clearDepth(de),xe=de)},reset:function(){z=!1,Re=null,We=null,xe=null,ve=!1}}}function s(){let z=!1,ve=null,Re=null,We=null,xe=null,de=null,je=null,pt=null,nn=null;return{setTest:function(qt){z||(qt?ae(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(qt){ve!==qt&&!z&&(i.stencilMask(qt),ve=qt)},setFunc:function(qt,W,pe){(Re!==qt||We!==W||xe!==pe)&&(i.stencilFunc(qt,W,pe),Re=qt,We=W,xe=pe)},setOp:function(qt,W,pe){(de!==qt||je!==W||pt!==pe)&&(i.stencilOp(qt,W,pe),de=qt,je=W,pt=pe)},setLocked:function(qt){z=qt},setClear:function(qt){nn!==qt&&(i.clearStencil(qt),nn=qt)},reset:function(){z=!1,ve=null,Re=null,We=null,xe=null,de=null,je=null,pt=null,nn=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,y=!1,g=null,p=null,v=null,_=null,x=null,b=null,S=null,E=new mt(0,0,0),C=0,w=!1,M=null,T=null,R=null,D=null,U=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),G=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),G=K>=2);let X=null,oe={},Q=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),j=new Qt().fromArray(Q),Pe=new Qt().fromArray(me);function Ue(z,ve,Re,We){let xe=new Uint8Array(4),de=i.createTexture();i.bindTexture(z,de),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<Re;je++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,We,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(ve+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return de}let ee={};ee[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(Zs),Se(!1),Be(mh),ae(i.CULL_FACE),Dt(as);function ae(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ce(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Je(z,ve){return u[z]!==ve?(i.bindFramebuffer(z,ve),u[z]=ve,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Fe(z,ve){let Re=d,We=!1;if(z){Re=f.get(ve),Re===void 0&&(Re=[],f.set(ve,Re));let xe=z.textures;if(Re.length!==xe.length||Re[0]!==i.COLOR_ATTACHMENT0){for(let de=0,je=xe.length;de<je;de++)Re[de]=i.COLOR_ATTACHMENT0+de;Re.length=xe.length,We=!0}}else Re[0]!==i.BACK&&(Re[0]=i.BACK,We=!0);We&&i.drawBuffers(Re)}function rt(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let kt={[Ms]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};kt[Qu]=i.MIN,kt[ef]=i.MAX;let F={[tf]:i.ZERO,[nf]:i.ONE,[sf]:i.SRC_COLOR,[Ha]:i.SRC_ALPHA,[hf]:i.SRC_ALPHA_SATURATE,[lf]:i.DST_COLOR,[of]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[Ga]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[uf]:i.CONSTANT_COLOR,[ff]:i.ONE_MINUS_CONSTANT_COLOR,[df]:i.CONSTANT_ALPHA,[pf]:i.ONE_MINUS_CONSTANT_ALPHA};function Dt(z,ve,Re,We,xe,de,je,pt,nn,qt){if(z===as){y===!0&&(Ce(i.BLEND),y=!1);return}if(y===!1&&(ae(i.BLEND),y=!0),z!==Ku){if(z!==g||qt!==w){if((p!==Ms||x!==Ms)&&(i.blendEquation(i.FUNC_ADD),p=Ms,x=Ms),qt)switch(z){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFunc(i.ONE,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,_=null,b=null,S=null,E.set(0,0,0),C=0,g=z,w=qt}return}xe=xe||ve,de=de||Re,je=je||We,(ve!==p||xe!==x)&&(i.blendEquationSeparate(kt[ve],kt[xe]),p=ve,x=xe),(Re!==v||We!==_||de!==b||je!==S)&&(i.blendFuncSeparate(F[Re],F[We],F[de],F[je]),v=Re,_=We,b=de,S=je),(pt.equals(E)===!1||nn!==C)&&(i.blendColor(pt.r,pt.g,pt.b,nn),E.copy(pt),C=nn),g=z,w=!1}function Te(z,ve){z.side===Dn?Ce(i.CULL_FACE):ae(i.CULL_FACE);let Re=z.side===Bn;ve&&(Re=!Re),Se(Re),z.blending===Ys&&z.transparent===!1?Dt(as):Dt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let We=z.stencilWrite;a.setTest(We),We&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ze(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function Be(z){z!==Zu?(ae(i.CULL_FACE),z!==T&&(z===mh?i.cullFace(i.BACK):z===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),T=z}function at(z){z!==R&&(G&&i.lineWidth(z),R=z)}function ze(z,ve,Re){z?(ae(i.POLYGON_OFFSET_FILL),(D!==ve||U!==Re)&&(i.polygonOffset(ve,Re),D=ve,U=Re)):Ce(i.POLYGON_OFFSET_FILL)}function st(z){z?ae(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function Lt(z){z===void 0&&(z=i.TEXTURE0+V-1),X!==z&&(i.activeTexture(z),X=z)}function _e(z,ve,Re){Re===void 0&&(X===null?Re=i.TEXTURE0+V-1:Re=X);let We=oe[Re];We===void 0&&(We={type:void 0,texture:void 0},oe[Re]=We),(We.type!==z||We.texture!==ve)&&(X!==Re&&(i.activeTexture(Re),X=Re),i.bindTexture(z,ve||ee[z]),We.type=z,We.texture=ve)}function I(){let z=oe[X];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(z){j.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),j.copy(z))}function He(z){Pe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Pe.copy(z))}function Oe(z,ve){let Re=c.get(ve);Re===void 0&&(Re=new WeakMap,c.set(ve,Re));let We=Re.get(z);We===void 0&&(We=i.getUniformBlockIndex(ve,z.name),Re.set(z,We))}function fe(z,ve){let We=c.get(ve).get(z);l.get(ve)!==We&&(i.uniformBlockBinding(ve,We,z.__bindingPointIndex),l.set(ve,We))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,oe={},u={},f=new WeakMap,d=[],m=null,y=!1,g=null,p=null,v=null,_=null,x=null,b=null,S=null,E=new mt(0,0,0),C=0,w=!1,M=null,T=null,R=null,D=null,U=null,j.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Ce,bindFramebuffer:Je,drawBuffers:Fe,useProgram:rt,setBlending:Dt,setMaterial:Te,setFlipSided:Se,setCullFace:Be,setLineWidth:at,setPolygonOffset:ze,setScissorTest:st,activeTexture:Lt,bindTexture:_e,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:k,texImage2D:Le,texImage3D:ce,updateUBOMapping:Oe,uniformBlockBinding:fe,texStorage2D:ye,texStorage3D:De,texSubImage2D:J,texSubImage3D:le,compressedTexSubImage2D:te,compressedTexSubImage3D:Ne,scissor:be,viewport:He,reset:Ke}}function kx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return d?new OffscreenCanvas(I,A):Or("canvas")}function y(I,A,k){let J=1,le=_e(I);if((le.width>k||le.height>k)&&(J=k/Math.max(le.width,le.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let te=Math.floor(J*le.width),Ne=Math.floor(J*le.height);u===void 0&&(u=m(te,Ne));let ye=A?m(te,Ne):u;return ye.width=te,ye.height=Ne,ye.getContext("2d").drawImage(I,0,0,te,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+te+"x"+Ne+")."),ye}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,A,k,J,le=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let te=A;if(A===i.RED&&(k===i.FLOAT&&(te=i.R32F),k===i.HALF_FLOAT&&(te=i.R16F),k===i.UNSIGNED_BYTE&&(te=i.R8)),A===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(te=i.R8UI),k===i.UNSIGNED_SHORT&&(te=i.R16UI),k===i.UNSIGNED_INT&&(te=i.R32UI),k===i.BYTE&&(te=i.R8I),k===i.SHORT&&(te=i.R16I),k===i.INT&&(te=i.R32I)),A===i.RG&&(k===i.FLOAT&&(te=i.RG32F),k===i.HALF_FLOAT&&(te=i.RG16F),k===i.UNSIGNED_BYTE&&(te=i.RG8)),A===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(te=i.RG8UI),k===i.UNSIGNED_SHORT&&(te=i.RG16UI),k===i.UNSIGNED_INT&&(te=i.RG32UI),k===i.BYTE&&(te=i.RG8I),k===i.SHORT&&(te=i.RG16I),k===i.INT&&(te=i.RG32I)),A===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(te=i.RGB8UI),k===i.UNSIGNED_SHORT&&(te=i.RGB16UI),k===i.UNSIGNED_INT&&(te=i.RGB32UI),k===i.BYTE&&(te=i.RGB8I),k===i.SHORT&&(te=i.RGB16I),k===i.INT&&(te=i.RGB32I)),A===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),k===i.UNSIGNED_INT&&(te=i.RGBA32UI),k===i.BYTE&&(te=i.RGBA8I),k===i.SHORT&&(te=i.RGBA16I),k===i.INT&&(te=i.RGBA32I)),A===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),A===i.RGBA){let Ne=le?Do:Wt.getTransfer(J);k===i.FLOAT&&(te=i.RGBA32F),k===i.HALF_FLOAT&&(te=i.RGBA16F),k===i.UNSIGNED_BYTE&&(te=Ne===en?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(I,A){let k;return I?A===null||A===Is||A===to?k=i.DEPTH24_STENCIL8:A===Di?k=i.DEPTH32F_STENCIL8:A===eo&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Is||A===to?k=i.DEPTH_COMPONENT24:A===Di?k=i.DEPTH_COMPONENT32F:A===eo&&(k=i.DEPTH_COMPONENT16),k}function b(I,A){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==si&&I.minFilter!==di?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function S(I){let A=I.target;A.removeEventListener("dispose",S),C(A),A.isVideoTexture&&h.delete(A)}function E(I){let A=I.target;A.removeEventListener("dispose",E),M(A)}function C(I){let A=n.get(I);if(A.__webglInit===void 0)return;let k=I.source,J=f.get(k);if(J){let le=J[A.__cacheKey];le.usedTimes--,le.usedTimes===0&&w(I),Object.keys(J).length===0&&f.delete(k)}n.remove(I)}function w(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let k=I.source,J=f.get(k);delete J[A.__cacheKey],o.memory.textures--}function M(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let le=0;le<A.__webglFramebuffer[J].length;le++)i.deleteFramebuffer(A.__webglFramebuffer[J][le]);else i.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)i.deleteFramebuffer(A.__webglFramebuffer[J]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let k=I.textures;for(let J=0,le=k.length;J<le;J++){let te=n.get(k[J]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(k[J])}n.remove(I)}let T=0;function R(){T=0}function D(){let I=T;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),T+=1,I}function U(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function V(I,A){let k=n.get(I);if(I.isVideoTexture&&st(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(k,I,A);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+A)}function G(I,A){let k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ee(k,I,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+A)}function K(I,A){let k=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ee(k,I,A);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+A)}function O(I,A){let k=n.get(I);if(I.version>0&&k.__version!==I.version){ae(k,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+A)}let X={[Fr]:i.REPEAT,[bs]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},oe={[si]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[$o]:i.NEAREST_MIPMAP_LINEAR,[di]:i.LINEAR,[wl]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Q={[Cf]:i.NEVER,[Uf]:i.ALWAYS,[Rf]:i.LESS,[Ah]:i.LEQUAL,[If]:i.EQUAL,[Df]:i.GEQUAL,[Pf]:i.GREATER,[Lf]:i.NOTEQUAL};function me(I,A){if(A.type===Di&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===di||A.magFilter===wl||A.magFilter===$o||A.magFilter===Gi||A.minFilter===di||A.minFilter===wl||A.minFilter===$o||A.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,X[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,X[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,X[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,oe[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,oe[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Q[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===si||A.minFilter!==$o&&A.minFilter!==Gi||A.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function j(I,A){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",S));let J=A.source,le=f.get(J);le===void 0&&(le={},f.set(J,le));let te=U(A);if(te!==I.__cacheKey){le[te]===void 0&&(le[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),le[te].usedTimes++;let Ne=le[I.__cacheKey];Ne!==void 0&&(le[I.__cacheKey].usedTimes--,Ne.usedTimes===0&&w(A)),I.__cacheKey=te,I.__webglTexture=le[te].texture}return k}function Pe(I,A,k){return Math.floor(Math.floor(I/k)/A)}function Ue(I,A,k,J){let te=I.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,k,J,A.data);else{te.sort((ce,be)=>ce.start-be.start);let Ne=0;for(let ce=1;ce<te.length;ce++){let be=te[Ne],He=te[ce],Oe=be.start+be.count,fe=Pe(He.start,A.width,4),Ke=Pe(be.start,A.width,4);He.start<=Oe+1&&fe===Ke&&Pe(He.start+He.count-1,A.width,4)===fe?be.count=Math.max(be.count,He.start+He.count-be.start):(++Ne,te[Ne]=He)}te.length=Ne+1;let ye=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ce=0,be=te.length;ce<be;ce++){let He=te[ce],Oe=Math.floor(He.start/4),fe=Math.ceil(He.count/4),Ke=Oe%A.width,z=Math.floor(Oe/A.width),ve=fe,Re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Ke,z,ve,Re,k,J,A.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function ee(I,A,k){let J=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=i.TEXTURE_3D);let le=j(I,A),te=A.source;t.bindTexture(J,I.__webglTexture,i.TEXTURE0+k);let Ne=n.get(te);if(te.version!==Ne.__version||le===!0){t.activeTexture(i.TEXTURE0+k);let ye=Wt.getPrimaries(Wt.workingColorSpace),De=A.colorSpace===cs?null:Wt.getPrimaries(A.colorSpace),Le=A.colorSpace===cs||ye===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ce=y(A.image,!1,s.maxTextureSize);ce=Lt(A,ce);let be=r.convert(A.format,A.colorSpace),He=r.convert(A.type),Oe=_(A.internalFormat,be,He,A.colorSpace,A.isVideoTexture);me(J,A);let fe,Ke=A.mipmaps,z=A.isVideoTexture!==!0,ve=Ne.__version===void 0||le===!0,Re=te.dataReady,We=b(A,ce);if(A.isDepthTexture)Oe=x(A.format===no,A.type),ve&&(z?t.texStorage2D(i.TEXTURE_2D,1,Oe,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ce.width,ce.height,0,be,He,null));else if(A.isDataTexture)if(Ke.length>0){z&&ve&&t.texStorage2D(i.TEXTURE_2D,We,Oe,Ke[0].width,Ke[0].height);for(let xe=0,de=Ke.length;xe<de;xe++)fe=Ke[xe],z?Re&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,fe.width,fe.height,be,He,fe.data):t.texImage2D(i.TEXTURE_2D,xe,Oe,fe.width,fe.height,0,be,He,fe.data);A.generateMipmaps=!1}else z?(ve&&t.texStorage2D(i.TEXTURE_2D,We,Oe,ce.width,ce.height),Re&&Ue(A,ce,be,He)):t.texImage2D(i.TEXTURE_2D,0,Oe,ce.width,ce.height,0,be,He,ce.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){z&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,Oe,Ke[0].width,Ke[0].height,ce.depth);for(let xe=0,de=Ke.length;xe<de;xe++)if(fe=Ke[xe],A.format!==Mi)if(be!==null)if(z){if(Re)if(A.layerUpdates.size>0){let je=Uh(fe.width,fe.height,A.format,A.type);for(let pt of A.layerUpdates){let nn=fe.data.subarray(pt*je/fe.data.BYTES_PER_ELEMENT,(pt+1)*je/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,pt,fe.width,fe.height,1,be,nn)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,fe.width,fe.height,ce.depth,be,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Oe,fe.width,fe.height,ce.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,fe.width,fe.height,ce.depth,be,He,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Oe,fe.width,fe.height,ce.depth,0,be,He,fe.data)}else{z&&ve&&t.texStorage2D(i.TEXTURE_2D,We,Oe,Ke[0].width,Ke[0].height);for(let xe=0,de=Ke.length;xe<de;xe++)fe=Ke[xe],A.format!==Mi?be!==null?z?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,fe.width,fe.height,be,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Oe,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Re&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,fe.width,fe.height,be,He,fe.data):t.texImage2D(i.TEXTURE_2D,xe,Oe,fe.width,fe.height,0,be,He,fe.data)}else if(A.isDataArrayTexture)if(z){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,Oe,ce.width,ce.height,ce.depth),Re)if(A.layerUpdates.size>0){let xe=Uh(ce.width,ce.height,A.format,A.type);for(let de of A.layerUpdates){let je=ce.data.subarray(de*xe/ce.data.BYTES_PER_ELEMENT,(de+1)*xe/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,ce.width,ce.height,1,be,He,je)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,be,He,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ce.width,ce.height,ce.depth,0,be,He,ce.data);else if(A.isData3DTexture)z?(ve&&t.texStorage3D(i.TEXTURE_3D,We,Oe,ce.width,ce.height,ce.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,be,He,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ce.width,ce.height,ce.depth,0,be,He,ce.data);else if(A.isFramebufferTexture){if(ve)if(z)t.texStorage2D(i.TEXTURE_2D,We,Oe,ce.width,ce.height);else{let xe=ce.width,de=ce.height;for(let je=0;je<We;je++)t.texImage2D(i.TEXTURE_2D,je,Oe,xe,de,0,be,He,null),xe>>=1,de>>=1}}else if(Ke.length>0){if(z&&ve){let xe=_e(Ke[0]);t.texStorage2D(i.TEXTURE_2D,We,Oe,xe.width,xe.height)}for(let xe=0,de=Ke.length;xe<de;xe++)fe=Ke[xe],z?Re&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,be,He,fe):t.texImage2D(i.TEXTURE_2D,xe,Oe,be,He,fe);A.generateMipmaps=!1}else if(z){if(ve){let xe=_e(ce);t.texStorage2D(i.TEXTURE_2D,We,Oe,xe.width,xe.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,He,ce)}else t.texImage2D(i.TEXTURE_2D,0,Oe,be,He,ce);g(A)&&p(J),Ne.__version=te.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ae(I,A,k){if(A.image.length!==6)return;let J=j(I,A),le=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+k);let te=n.get(le);if(le.version!==te.__version||J===!0){t.activeTexture(i.TEXTURE0+k);let Ne=Wt.getPrimaries(Wt.workingColorSpace),ye=A.colorSpace===cs?null:Wt.getPrimaries(A.colorSpace),De=A.colorSpace===cs||Ne===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Le=A.isCompressedTexture||A.image[0].isCompressedTexture,ce=A.image[0]&&A.image[0].isDataTexture,be=[];for(let de=0;de<6;de++)!Le&&!ce?be[de]=y(A.image[de],!0,s.maxCubemapSize):be[de]=ce?A.image[de].image:A.image[de],be[de]=Lt(A,be[de]);let He=be[0],Oe=r.convert(A.format,A.colorSpace),fe=r.convert(A.type),Ke=_(A.internalFormat,Oe,fe,A.colorSpace),z=A.isVideoTexture!==!0,ve=te.__version===void 0||J===!0,Re=le.dataReady,We=b(A,He);me(i.TEXTURE_CUBE_MAP,A);let xe;if(Le){z&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,Ke,He.width,He.height);for(let de=0;de<6;de++){xe=be[de].mipmaps;for(let je=0;je<xe.length;je++){let pt=xe[je];A.format!==Mi?Oe!==null?z?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,je,0,0,pt.width,pt.height,Oe,pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,je,Ke,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,je,0,0,pt.width,pt.height,Oe,fe,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,je,Ke,pt.width,pt.height,0,Oe,fe,pt.data)}}}else{if(xe=A.mipmaps,z&&ve){xe.length>0&&We++;let de=_e(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,Ke,de.width,de.height)}for(let de=0;de<6;de++)if(ce){z?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,be[de].width,be[de].height,Oe,fe,be[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ke,be[de].width,be[de].height,0,Oe,fe,be[de].data);for(let je=0;je<xe.length;je++){let nn=xe[je].image[de].image;z?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,je+1,0,0,nn.width,nn.height,Oe,fe,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,je+1,Ke,nn.width,nn.height,0,Oe,fe,nn.data)}}else{z?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Oe,fe,be[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ke,Oe,fe,be[de]);for(let je=0;je<xe.length;je++){let pt=xe[je];z?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,je+1,0,0,Oe,fe,pt.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,je+1,Ke,Oe,fe,pt.image[de])}}}g(A)&&p(i.TEXTURE_CUBE_MAP),te.__version=le.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ce(I,A,k,J,le,te){let Ne=r.convert(k.format,k.colorSpace),ye=r.convert(k.type),De=_(k.internalFormat,Ne,ye,k.colorSpace),Le=n.get(A),ce=n.get(k);if(ce.__renderTarget=A,!Le.__hasExternalTextures){let be=Math.max(1,A.width>>te),He=Math.max(1,A.height>>te);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,te,De,be,He,A.depth,0,Ne,ye,null):t.texImage2D(le,te,De,be,He,0,Ne,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ze(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,le,ce.__webglTexture,0,at(A)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,le,ce.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(I,A,k){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let J=A.depthTexture,le=J&&J.isDepthTexture?J.type:null,te=x(A.stencilBuffer,le),Ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=at(A);ze(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,te,A.width,A.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,te,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,te,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,I)}else{let J=A.textures;for(let le=0;le<J.length;le++){let te=J[le],Ne=r.convert(te.format,te.colorSpace),ye=r.convert(te.type),De=_(te.internalFormat,Ne,ye,te.colorSpace),Le=at(A);k&&ze(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,De,A.width,A.height):ze(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,De,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,De,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(A.depthTexture);J.__renderTarget=A,(!J.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V(A.depthTexture,0);let le=J.__webglTexture,te=at(A);if(A.depthTexture.format===Nr)ze(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(A.depthTexture.format===no)ze(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function rt(I){let A=n.get(I),k=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){let le=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",le)};J.addEventListener("dispose",le),A.__depthDisposeCallback=le}A.__boundDepthTexture=J}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?Fe(A.__webglFramebuffer[0],I):Fe(A.__webglFramebuffer,I)}else if(k){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=i.createRenderbuffer(),Je(A.__webglDepthbuffer[J],I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,te)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Je(A.__webglDepthbuffer,I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(I,A,k){let J=n.get(I);A!==void 0&&Ce(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&rt(I)}function F(I){let A=I.texture,k=n.get(I),J=n.get(A);I.addEventListener("dispose",E);let le=I.textures,te=I.isWebGLCubeRenderTarget===!0,Ne=le.length>1;if(Ne||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=A.version,o.memory.textures++),te){k.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[ye]=[];for(let De=0;De<A.mipmaps.length;De++)k.__webglFramebuffer[ye][De]=i.createFramebuffer()}else k.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let ye=0;ye<A.mipmaps.length;ye++)k.__webglFramebuffer[ye]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let ye=0,De=le.length;ye<De;ye++){let Le=n.get(le[ye]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ze(I)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ye=0;ye<le.length;ye++){let De=le[ye];k.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ye]);let Le=r.convert(De.format,De.colorSpace),ce=r.convert(De.type),be=_(De.internalFormat,Le,ce,De.colorSpace,I.isXRRenderTarget===!0),He=at(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,be,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,k.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),me(i.TEXTURE_CUBE_MAP,A);for(let ye=0;ye<6;ye++)if(A.mipmaps&&A.mipmaps.length>0)for(let De=0;De<A.mipmaps.length;De++)Ce(k.__webglFramebuffer[ye][De],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,De);else Ce(k.__webglFramebuffer[ye],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);g(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ye=0,De=le.length;ye<De;ye++){let Le=le[ye],ce=n.get(Le),be=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(be=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ce.__webglTexture),me(be,Le),Ce(k.__webglFramebuffer,I,Le,i.COLOR_ATTACHMENT0+ye,be,0),g(Le)&&p(be)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ye=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,J.__webglTexture),me(ye,A),A.mipmaps&&A.mipmaps.length>0)for(let De=0;De<A.mipmaps.length;De++)Ce(k.__webglFramebuffer[De],I,A,i.COLOR_ATTACHMENT0,ye,De);else Ce(k.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,ye,0);g(A)&&p(ye),t.unbindTexture()}I.depthBuffer&&rt(I)}function Dt(I){let A=I.textures;for(let k=0,J=A.length;k<J;k++){let le=A[k];if(g(le)){let te=v(I),Ne=n.get(le).__webglTexture;t.bindTexture(te,Ne),p(te),t.unbindTexture()}}}let Te=[],Se=[];function Be(I){if(I.samples>0){if(ze(I)===!1){let A=I.textures,k=I.width,J=I.height,le=i.COLOR_BUFFER_BIT,te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(I),ye=A.length>1;if(ye)for(let Le=0;Le<A.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let De=I.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Le=0;Le<A.length;Le++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let ce=n.get(A[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,le,i.NEAREST),l===!0&&(Te.length=0,Se.length=0,Te.push(i.COLOR_ATTACHMENT0+Le),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Te.push(te),Se.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Le=0;Le<A.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let ce=n.get(A[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function at(I){return Math.min(s.maxSamples,I.samples)}function ze(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function st(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Lt(I,A){let k=I.colorSpace,J=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Js&&k!==cs&&(Wt.getTransfer(k)===en?(J!==Mi||le!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),A}function _e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=O,this.rebindTextures=kt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ze}function Bx(i,e){function t(n,s=cs){let r,o=Wt.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===El)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_h)return i.BYTE;if(n===bh)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===Is)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===Ps)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===Th)return i.RGB;if(n===Mi)return i.RGBA;if(n===Nr)return i.DEPTH_COMPONENT;if(n===no)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Rl)return i.RED_INTEGER;if(n===Eh)return i.RG;if(n===Il)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===jo||n===Qo||n===ea||n===ta)if(o===en)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Dl||n===Ul||n===Fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ol||n===kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Ol)return o===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bl||n===zl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===ec||n===tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return o===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===to?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ho(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qn({vertexShader:zx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ln(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends ss{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new Yh,p={},v=t.getContextAttributes(),_=null,x=null,b=[],S=[],E=new vt,C=null,w=new On;w.viewport=new Qt;let M=new On;M.viewport=new Qt;let T=[w,M],R=new dl,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ae=b[ee];return ae===void 0&&(ae=new Vr,b[ee]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(ee){let ae=b[ee];return ae===void 0&&(ae=new Vr,b[ee]=ae),ae.getGripSpace()},this.getHand=function(ee){let ae=b[ee];return ae===void 0&&(ae=new Vr,b[ee]=ae),ae.getHandSpace()};function V(ee){let ae=S.indexOf(ee.inputSource);if(ae===-1)return;let Ce=b[ae];Ce!==void 0&&(Ce.update(ee.inputSource,ee.frame,c||o),Ce.dispatchEvent({type:ee.type,data:ee.inputSource}))}function G(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let ee=0;ee<b.length;ee++){let ae=S[ee];ae!==null&&(S[ee]=null,b[ee].disconnect(ae))}D=null,U=null,g.reset();for(let ee in p)delete p[ee];e.setRenderTarget(_),d=null,f=null,u=null,s=null,x=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Je=null,Fe=null;v.depth&&(Fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=v.stencil?no:Nr,Je=v.stencil?to:Is);let rt={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(rt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new mi(f.textureWidth,f.textureHeight,{format:Mi,type:xi,depthTexture:new Qs(f.textureWidth,f.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new mi(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(ee){for(let ae=0;ae<ee.removed.length;ae++){let Ce=ee.removed[ae],Je=S.indexOf(Ce);Je>=0&&(S[Je]=null,b[Je].disconnect(Ce))}for(let ae=0;ae<ee.added.length;ae++){let Ce=ee.added[ae],Je=S.indexOf(Ce);if(Je===-1){for(let rt=0;rt<b.length;rt++)if(rt>=S.length){S.push(Ce),Je=rt;break}else if(S[rt]===null){S[rt]=Ce,Je=rt;break}if(Je===-1)break}let Fe=b[Je];Fe&&Fe.connect(Ce)}}let O=new H,X=new H;function oe(ee,ae,Ce){O.setFromMatrixPosition(ae.matrixWorld),X.setFromMatrixPosition(Ce.matrixWorld);let Je=O.distanceTo(X),Fe=ae.projectionMatrix.elements,rt=Ce.projectionMatrix.elements,kt=Fe[14]/(Fe[10]-1),F=Fe[14]/(Fe[10]+1),Dt=(Fe[9]+1)/Fe[5],Te=(Fe[9]-1)/Fe[5],Se=(Fe[8]-1)/Fe[0],Be=(rt[8]+1)/rt[0],at=kt*Se,ze=kt*Be,st=Je/(-Se+Be),Lt=st*-Se;if(ae.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Lt),ee.translateZ(st),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Fe[10]===-1)ee.projectionMatrix.copy(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let _e=kt+st,I=F+st,A=at-Lt,k=ze+(Je-Lt),J=Dt*F/I*_e,le=Te*F/I*_e;ee.projectionMatrix.makePerspective(A,k,J,le,_e,I),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function Q(ee,ae){ae===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ae.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ae=ee.near,Ce=ee.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),R.near=M.near=w.near=ae,R.far=M.far=w.far=Ce,(D!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,U=R.far),R.layers.mask=ee.layers.mask|6,w.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;let Je=ee.parent,Fe=R.cameras;Q(R,Je);for(let rt=0;rt<Fe.length;rt++)Q(Fe[rt],Je);Fe.length===2?oe(R,w,M):R.projectionMatrix.copy(w.projectionMatrix),me(ee,R,Je)};function me(ee,ae,Ce){Ce===null?ee.matrix.copy(ae.matrixWorld):(ee.matrix.copy(Ce.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ae.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ae.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=qa*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(ee){return p[ee]};let j=null;function Pe(ee,ae){if(h=ae.getViewerPose(c||o),m=ae,h!==null){let Ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Je=!1;Ce.length!==R.cameras.length&&(R.cameras.length=0,Je=!0);for(let F=0;F<Ce.length;F++){let Dt=Ce[F],Te=null;if(d!==null)Te=d.getViewport(Dt);else{let Be=u.getViewSubImage(f,Dt);Te=Be.viewport,F===0&&(e.setRenderTargetTextures(x,Be.colorTexture,Be.depthStencilTexture),e.setRenderTarget(x))}let Se=T[F];Se===void 0&&(Se=new On,Se.layers.enable(F),Se.viewport=new Qt,T[F]=Se),Se.matrix.fromArray(Dt.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Dt.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Te.x,Te.y,Te.width,Te.height),F===0&&(R.matrix.copy(Se.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Je===!0&&R.cameras.push(Se)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let F=u.getDepthInformation(Ce[0]);F&&F.isValid&&F.texture&&g.init(F,s.renderState)}if(Fe&&Fe.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let F=0;F<Ce.length;F++){let Dt=Ce[F].camera;if(Dt){let Te=p[Dt];Te||(Te=new Ho,p[Dt]=Te);let Se=u.getCameraImage(Dt);Te.sourceTexture=Se}}}}for(let Ce=0;Ce<b.length;Ce++){let Je=S[Ce],Fe=b[Ce];Je!==null&&Fe!==void 0&&Fe.update(Je,ae,c||o)}j&&j(ee,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),m=null}let Ue=new cd;Ue.setAnimationLoop(Pe),this.setAnimationLoop=function(ee){j=ee},this.dispose=function(){}}},lr=new Pn,Hx=new Jt;function Gx(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ih(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,x=v.envMapRotation;_&&(g.envMap.value=_,lr.copy(x),lr.x*=-1,lr.y*=-1,lr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),g.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(lr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let x=_.program;n.uniformBlockBinding(v,x)}function c(v,_){let x=s[v.id];x===void 0&&(m(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",g));let b=_.program;n.updateUBOMapping(v,b);let S=e.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){let _=u();v.__bindingPointIndex=_;let x=i.createBuffer(),b=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],x=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,E=x.length;S<E;S++){let C=Array.isArray(x[S])?x[S]:[x[S]];for(let w=0,M=C.length;w<M;w++){let T=C[w];if(d(T,S,w,b)===!0){let R=T.__offset,D=Array.isArray(T.value)?T.value:[T.value],U=0;for(let V=0;V<D.length;V++){let G=D[V],K=y(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,R+U,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,U),U+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,x,b){let S=v.value,E=_+"_"+x;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{let C=b[E];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return b[E]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function m(v){let _=v.uniforms,x=0,b=16;for(let E=0,C=_.length;E<C;E++){let w=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,T=w.length;M<T;M++){let R=w[M],D=Array.isArray(R.value)?R.value:[R.value];for(let U=0,V=D.length;U<V;U++){let G=D[U],K=y(G),O=x%b,X=O%K.boundary,oe=O+X;x+=X,oe!==0&&b-oe<K.storage&&(x+=b-oe),R.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=K.storage}}}let S=x%b;return S>0&&(x+=b-S),v.__size=x,v.__cache={},this}function y(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var hc=class{constructor(e={}){let{canvas:t=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=$n;let S=0,E=0,C=null,w=-1,M=null,T=new Qt,R=new Qt,D=null,U=new mt(0),V=0,G=t.width,K=t.height,O=1,X=null,oe=null,Q=new Qt(0,0,G,K),me=new Qt(0,0,G,K),j=!1,Pe=new Xr,Ue=!1,ee=!1,ae=new Jt,Ce=new H,Je=new Qt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function kt(){return C===null?O:1}let F=n;function Dt(P,q){return t.getContext(P,q)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",xe,!1),F===null){let q="webgl2";if(F=Dt(q,P),F===null)throw Dt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Te,Se,Be,at,ze,st,Lt,_e,I,A,k,J,le,te,Ne,ye,De,Le,ce,be,He,Oe,fe,Ke;function z(){Te=new lg(F),Te.init(),Oe=new Bx(F,Te),Se=new tg(F,Te,e,Oe),Be=new Ox(F,Te),Se.reversedDepthBuffer&&f&&Be.buffers.depth.setReversed(!0),at=new ug(F),ze=new wx,st=new kx(F,Te,Be,ze,Se,Oe,at),Lt=new ig(x),_e=new ag(x),I=new xp(F),fe=new Qm(F,I),A=new cg(F,I,at,fe),k=new dg(F,A,I,at),ce=new fg(F,Se,st),ye=new ng(ze),J=new Sx(x,Lt,_e,Te,Se,fe,ye),le=new Gx(x,ze),te=new Ex,Ne=new Lx(Te),Le=new jm(x,Lt,_e,Be,k,d,l),De=new Fx(x,k,Se),Ke=new Wx(F,at,Se,Be),be=new eg(F,Te,at),He=new hg(F,Te,at),at.programs=J.programs,x.capabilities=Se,x.extensions=Te,x.properties=ze,x.renderLists=te,x.shadowMap=De,x.state=Be,x.info=at}z();let ve=new Zh(x,F);this.xr=ve,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let P=Te.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Te.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(G,K,!1))},this.getSize=function(P){return P.set(G,K)},this.setSize=function(P,q,ne=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=P,K=q,t.width=Math.floor(P*O),t.height=Math.floor(q*O),ne===!0&&(t.style.width=P+"px",t.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(G*O,K*O).floor()},this.setDrawingBufferSize=function(P,q,ne){G=P,K=q,O=ne,t.width=Math.floor(P*ne),t.height=Math.floor(q*ne),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(Q)},this.setViewport=function(P,q,ne,ie){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,q,ne,ie),Be.viewport(T.copy(Q).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(me)},this.setScissor=function(P,q,ne,ie){P.isVector4?me.set(P.x,P.y,P.z,P.w):me.set(P,q,ne,ie),Be.scissor(R.copy(me).multiplyScalar(O).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(P){Be.setScissorTest(j=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){oe=P},this.getClearColor=function(P){return P.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,ne=!0){let ie=0;if(P){let Y=!1;if(C!==null){let Ae=C.texture.format;Y=Ae===Pl||Ae===Il||Ae===Rl}if(Y){let Ae=C.texture.type,qe=Ae===xi||Ae===Is||Ae===eo||Ae===to||Ae===El||Ae===Al,Qe=Le.getClearColor(),Ze=Le.getClearAlpha(),ft=Qe.r,yt=Qe.g,lt=Qe.b;qe?(m[0]=ft,m[1]=yt,m[2]=lt,m[3]=Ze,F.clearBufferuiv(F.COLOR,0,m)):(y[0]=ft,y[1]=yt,y[2]=lt,y[3]=Ze,F.clearBufferiv(F.COLOR,0,y))}else ie|=F.COLOR_BUFFER_BIT}q&&(ie|=F.DEPTH_BUFFER_BIT),ne&&(ie|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Le.dispose(),te.dispose(),Ne.dispose(),ze.dispose(),Lt.dispose(),_e.dispose(),k.dispose(),fe.dispose(),Ke.dispose(),J.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",pe),ve.removeEventListener("sessionend",Ge),Mt.stop()};function Re(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function We(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let P=at.autoReset,q=De.enabled,ne=De.autoUpdate,ie=De.needsUpdate,Y=De.type;z(),at.autoReset=P,De.enabled=q,De.autoUpdate=ne,De.needsUpdate=ie,De.type=Y}function xe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function de(P){let q=P.target;q.removeEventListener("dispose",de),je(q)}function je(P){pt(P),ze.remove(P)}function pt(P){let q=ze.get(P).programs;q!==void 0&&(q.forEach(function(ne){J.releaseProgram(ne)}),P.isShaderMaterial&&J.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,ne,ie,Y,Ae){q===null&&(q=Fe);let qe=Y.isMesh&&Y.matrixWorld.determinant()<0,Qe=St(P,q,ne,ie,Y);Be.setMaterial(ie,qe);let Ze=ne.index,ft=1;if(ie.wireframe===!0){if(Ze=A.getWireframeAttribute(ne),Ze===void 0)return;ft=2}let yt=ne.drawRange,lt=ne.attributes.position,Bt=yt.start*ft,sn=(yt.start+yt.count)*ft;Ae!==null&&(Bt=Math.max(Bt,Ae.start*ft),sn=Math.min(sn,(Ae.start+Ae.count)*ft)),Ze!==null?(Bt=Math.max(Bt,0),sn=Math.min(sn,Ze.count)):lt!=null&&(Bt=Math.max(Bt,0),sn=Math.min(sn,lt.count));let vn=sn-Bt;if(vn<0||vn===1/0)return;fe.setup(Y,ie,Qe,ne,Ze);let un,rn=be;if(Ze!==null&&(un=I.get(Ze),rn=He,rn.setIndex(un)),Y.isMesh)ie.wireframe===!0?(Be.setLineWidth(ie.wireframeLinewidth*kt()),rn.setMode(F.LINES)):rn.setMode(F.TRIANGLES);else if(Y.isLine){let ht=ie.linewidth;ht===void 0&&(ht=1),Be.setLineWidth(ht*kt()),Y.isLineSegments?rn.setMode(F.LINES):Y.isLineLoop?rn.setMode(F.LINE_LOOP):rn.setMode(F.LINE_STRIP)}else Y.isPoints?rn.setMode(F.POINTS):Y.isSprite&&rn.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rn.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))rn.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ht=Y._multiDrawStarts,gn=Y._multiDrawCounts,Yt=Y._multiDrawCount,ci=Ze?I.get(Ze).bytesPerElement:1,vr=ze.get(ie).currentProgram.getUniforms();for(let hi=0;hi<Yt;hi++)vr.setValue(F,"_gl_DrawID",hi),rn.render(ht[hi]/ci,gn[hi])}else if(Y.isInstancedMesh)rn.renderInstances(Bt,vn,Y.count);else if(ne.isInstancedBufferGeometry){let ht=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,gn=Math.min(ne.instanceCount,ht);rn.renderInstances(Bt,vn,gn)}else rn.render(Bt,vn)};function nn(P,q,ne){P.transparent===!0&&P.side===Dn&&P.forceSinglePass===!1?(P.side=Bn,P.needsUpdate=!0,Nn(P,q,ne),P.side=is,P.needsUpdate=!0,Nn(P,q,ne),P.side=Dn):Nn(P,q,ne)}this.compile=function(P,q,ne=null){ne===null&&(ne=P),p=Ne.get(ne),p.init(q),_.push(p),ne.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),P!==ne&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let ie=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ae=Y.material;if(Ae)if(Array.isArray(Ae))for(let qe=0;qe<Ae.length;qe++){let Qe=Ae[qe];nn(Qe,ne,Y),ie.add(Qe)}else nn(Ae,ne,Y),ie.add(Ae)}),p=_.pop(),ie},this.compileAsync=function(P,q,ne=null){let ie=this.compile(P,q,ne);return new Promise(Y=>{function Ae(){if(ie.forEach(function(qe){ze.get(qe).currentProgram.isReady()&&ie.delete(qe)}),ie.size===0){Y(P);return}setTimeout(Ae,10)}Te.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let qt=null;function W(P){qt&&qt(P)}function pe(){Mt.stop()}function Ge(){Mt.start()}let Mt=new cd;Mt.setAnimationLoop(W),typeof self<"u"&&Mt.setContext(self),this.setAnimationLoop=function(P){qt=P,ve.setAnimationLoop(P),P===null?Mt.stop():Mt.start()},ve.addEventListener("sessionstart",pe),ve.addEventListener("sessionend",Ge),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(q),q=ve.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,q,C),p=Ne.get(P,_.length),p.init(q),_.push(p),ae.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Pe.setFromProjectionMatrix(ae,Pi,q.reversedDepth),ee=this.localClippingEnabled,Ue=ye.init(this.clippingPlanes,ee),g=te.get(P,v.length),g.init(),v.push(g),ve.enabled===!0&&ve.isPresenting===!0){let Ae=x.xr.getDepthSensingMesh();Ae!==null&&ct(Ae,q,-1/0,x.sortObjects)}ct(P,q,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(X,oe),rt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,rt&&Le.addToRenderList(g,P),this.info.render.frame++,Ue===!0&&ye.beginShadows();let ne=p.state.shadowsArray;De.render(ne,P,q),Ue===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=g.opaque,Y=g.transmissive;if(p.setupLights(),q.isArrayCamera){let Ae=q.cameras;if(Y.length>0)for(let qe=0,Qe=Ae.length;qe<Qe;qe++){let Ze=Ae[qe];En(ie,Y,P,Ze)}rt&&Le.render(P);for(let qe=0,Qe=Ae.length;qe<Qe;qe++){let Ze=Ae[qe];yn(g,P,Ze,Ze.viewport)}}else Y.length>0&&En(ie,Y,P,q),rt&&Le.render(P),yn(g,P,q);C!==null&&E===0&&(st.updateMultisampleRenderTarget(C),st.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(x,P,q),fe.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],Ue===!0&&ye.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function ct(P,q,ne,ie){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Pe.intersectsSprite(P)){ie&&Je.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ae);let qe=k.update(P),Qe=P.material;Qe.visible&&g.push(P,qe,Qe,ne,Je.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Pe.intersectsObject(P))){let qe=k.update(P),Qe=P.material;if(ie&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Je.copy(P.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Je.copy(qe.boundingSphere.center)),Je.applyMatrix4(P.matrixWorld).applyMatrix4(ae)),Array.isArray(Qe)){let Ze=qe.groups;for(let ft=0,yt=Ze.length;ft<yt;ft++){let lt=Ze[ft],Bt=Qe[lt.materialIndex];Bt&&Bt.visible&&g.push(P,qe,Bt,ne,Je.z,lt)}}else Qe.visible&&g.push(P,qe,Qe,ne,Je.z,null)}}let Ae=P.children;for(let qe=0,Qe=Ae.length;qe<Qe;qe++)ct(Ae[qe],q,ne,ie)}function yn(P,q,ne,ie){let Y=P.opaque,Ae=P.transmissive,qe=P.transparent;p.setupLightsView(ne),Ue===!0&&ye.setGlobalState(x.clippingPlanes,ne),ie&&Be.viewport(T.copy(ie)),Y.length>0&&Gt(Y,q,ne),Ae.length>0&&Gt(Ae,q,ne),qe.length>0&&Gt(qe,q,ne),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function En(P,q,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new mi(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?Ps:xi,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let Ae=p.state.transmissionRenderTarget[ie.id],qe=ie.viewport||T;Ae.setSize(qe.z*x.transmissionResolutionScale,qe.w*x.transmissionResolutionScale);let Qe=x.getRenderTarget(),Ze=x.getActiveCubeFace(),ft=x.getActiveMipmapLevel();x.setRenderTarget(Ae),x.getClearColor(U),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),rt&&Le.render(ne);let yt=x.toneMapping;x.toneMapping=ls;let lt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),Ue===!0&&ye.setGlobalState(x.clippingPlanes,ie),Gt(P,ne,ie),st.updateMultisampleRenderTarget(Ae),st.updateRenderTargetMipmap(Ae),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let sn=0,vn=q.length;sn<vn;sn++){let un=q[sn],rn=un.object,ht=un.geometry,gn=un.material,Yt=un.group;if(gn.side===Dn&&rn.layers.test(ie.layers)){let ci=gn.side;gn.side=Bn,gn.needsUpdate=!0,mn(rn,ne,ie,ht,gn,Yt),gn.side=ci,gn.needsUpdate=!0,Bt=!0}}Bt===!0&&(st.updateMultisampleRenderTarget(Ae),st.updateRenderTargetMipmap(Ae))}x.setRenderTarget(Qe,Ze,ft),x.setClearColor(U,V),lt!==void 0&&(ie.viewport=lt),x.toneMapping=yt}function Gt(P,q,ne){let ie=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Ae=P.length;Y<Ae;Y++){let qe=P[Y],Qe=qe.object,Ze=qe.geometry,ft=qe.group,yt=qe.material;yt.allowOverride===!0&&ie!==null&&(yt=ie),Qe.layers.test(ne.layers)&&mn(Qe,q,ne,Ze,yt,ft)}}function mn(P,q,ne,ie,Y,Ae){P.onBeforeRender(x,q,ne,ie,Y,Ae),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(x,q,ne,ie,P,Ae),Y.transparent===!0&&Y.side===Dn&&Y.forceSinglePass===!1?(Y.side=Bn,Y.needsUpdate=!0,x.renderBufferDirect(ne,q,ie,Y,P,Ae),Y.side=is,Y.needsUpdate=!0,x.renderBufferDirect(ne,q,ie,Y,P,Ae),Y.side=Dn):x.renderBufferDirect(ne,q,ie,Y,P,Ae),P.onAfterRender(x,q,ne,ie,Y,Ae)}function Nn(P,q,ne){q.isScene!==!0&&(q=Fe);let ie=ze.get(P),Y=p.state.lights,Ae=p.state.shadowsArray,qe=Y.state.version,Qe=J.getParameters(P,Y.state,Ae,q,ne),Ze=J.getProgramCacheKey(Qe),ft=ie.programs;ie.environment=P.isMeshStandardMaterial?q.environment:null,ie.fog=q.fog,ie.envMap=(P.isMeshStandardMaterial?_e:Lt).get(P.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,ft===void 0&&(P.addEventListener("dispose",de),ft=new Map,ie.programs=ft);let yt=ft.get(Ze);if(yt!==void 0){if(ie.currentProgram===yt&&ie.lightsStateVersion===qe)return tt(P,Qe),yt}else Qe.uniforms=J.getUniforms(P),P.onBeforeCompile(Qe,x),yt=J.acquireProgram(Qe,Ze),ft.set(Ze,yt),ie.uniforms=Qe.uniforms;let lt=ie.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(lt.clippingPlanes=ye.uniform),tt(P,Qe),ie.needsLights=Ji(P),ie.lightsStateVersion=qe,ie.needsLights&&(lt.ambientLightColor.value=Y.state.ambient,lt.lightProbe.value=Y.state.probe,lt.directionalLights.value=Y.state.directional,lt.directionalLightShadows.value=Y.state.directionalShadow,lt.spotLights.value=Y.state.spot,lt.spotLightShadows.value=Y.state.spotShadow,lt.rectAreaLights.value=Y.state.rectArea,lt.ltc_1.value=Y.state.rectAreaLTC1,lt.ltc_2.value=Y.state.rectAreaLTC2,lt.pointLights.value=Y.state.point,lt.pointLightShadows.value=Y.state.pointShadow,lt.hemisphereLights.value=Y.state.hemi,lt.directionalShadowMap.value=Y.state.directionalShadowMap,lt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,lt.spotShadowMap.value=Y.state.spotShadowMap,lt.spotLightMatrix.value=Y.state.spotLightMatrix,lt.spotLightMap.value=Y.state.spotLightMap,lt.pointShadowMap.value=Y.state.pointShadowMap,lt.pointShadowMatrix.value=Y.state.pointShadowMatrix),ie.currentProgram=yt,ie.uniformsList=null,yt}function Hn(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=ro.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function tt(P,q){let ne=ze.get(P);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function St(P,q,ne,ie,Y){q.isScene!==!0&&(q=Fe),st.resetTextureUnits();let Ae=q.fog,qe=ie.isMeshStandardMaterial?q.environment:null,Qe=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Js,Ze=(ie.isMeshStandardMaterial?_e:Lt).get(ie.envMap||qe),ft=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,yt=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),lt=!!ne.morphAttributes.position,Bt=!!ne.morphAttributes.normal,sn=!!ne.morphAttributes.color,vn=ls;ie.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(vn=x.toneMapping);let un=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,rn=un!==void 0?un.length:0,ht=ze.get(ie),gn=p.state.lights;if(Ue===!0&&(ee===!0||P!==M)){let Kn=P===M&&ie.id===w;ye.setState(ie,P,Kn)}let Yt=!1;ie.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==gn.state.version||ht.outputColorSpace!==Qe||Y.isBatchedMesh&&ht.batching===!1||!Y.isBatchedMesh&&ht.batching===!0||Y.isBatchedMesh&&ht.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ht.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ht.instancing===!1||!Y.isInstancedMesh&&ht.instancing===!0||Y.isSkinnedMesh&&ht.skinning===!1||!Y.isSkinnedMesh&&ht.skinning===!0||Y.isInstancedMesh&&ht.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ht.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ht.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ht.instancingMorph===!1&&Y.morphTexture!==null||ht.envMap!==Ze||ie.fog===!0&&ht.fog!==Ae||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==ye.numPlanes||ht.numIntersection!==ye.numIntersection)||ht.vertexAlphas!==ft||ht.vertexTangents!==yt||ht.morphTargets!==lt||ht.morphNormals!==Bt||ht.morphColors!==sn||ht.toneMapping!==vn||ht.morphTargetsCount!==rn)&&(Yt=!0):(Yt=!0,ht.__version=ie.version);let ci=ht.currentProgram;Yt===!0&&(ci=Nn(ie,q,Y));let vr=!1,hi=!1,Mo=!1,xn=ci.getUniforms(),vi=ht.uniforms;if(Be.useProgram(ci.program)&&(vr=!0,hi=!0,Mo=!0),ie.id!==w&&(w=ie.id,hi=!0),vr||M!==P){Be.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),xn.setValue(F,"projectionMatrix",P.projectionMatrix),xn.setValue(F,"viewMatrix",P.matrixWorldInverse);let ni=xn.map.cameraPosition;ni!==void 0&&ni.setValue(F,Ce.setFromMatrixPosition(P.matrixWorld)),Se.logarithmicDepthBuffer&&xn.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&xn.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,hi=!0,Mo=!0)}if(Y.isSkinnedMesh){xn.setOptional(F,Y,"bindMatrix"),xn.setOptional(F,Y,"bindMatrixInverse");let Kn=Y.skeleton;Kn&&(Kn.boneTexture===null&&Kn.computeBoneTexture(),xn.setValue(F,"boneTexture",Kn.boneTexture,st))}Y.isBatchedMesh&&(xn.setOptional(F,Y,"batchingTexture"),xn.setValue(F,"batchingTexture",Y._matricesTexture,st),xn.setOptional(F,Y,"batchingIdTexture"),xn.setValue(F,"batchingIdTexture",Y._indirectTexture,st),xn.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&xn.setValue(F,"batchingColorTexture",Y._colorsTexture,st));let _i=ne.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&ce.update(Y,ne,ci),(hi||ht.receiveShadow!==Y.receiveShadow)&&(ht.receiveShadow=Y.receiveShadow,xn.setValue(F,"receiveShadow",Y.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(vi.envMap.value=Ze,vi.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&q.environment!==null&&(vi.envMapIntensity.value=q.environmentIntensity),hi&&(xn.setValue(F,"toneMappingExposure",x.toneMappingExposure),ht.needsLights&&Rn(vi,Mo),Ae&&ie.fog===!0&&le.refreshFogUniforms(vi,Ae),le.refreshMaterialUniforms(vi,ie,O,K,p.state.transmissionRenderTarget[P.id]),ro.upload(F,Hn(ht),vi,st)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ro.upload(F,Hn(ht),vi,st),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&xn.setValue(F,"center",Y.center),xn.setValue(F,"modelViewMatrix",Y.modelViewMatrix),xn.setValue(F,"normalMatrix",Y.normalMatrix),xn.setValue(F,"modelMatrix",Y.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let Kn=ie.uniformsGroups;for(let ni=0,Rc=Kn.length;ni<Rc;ni++){let Vs=Kn[ni];Ke.update(Vs,ci),Ke.bind(Vs,ci)}}return ci}function Rn(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function Ji(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,q,ne){let ie=ze.get(P);ie.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),ze.get(P.texture).__webglTexture=q,ze.get(P.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){let ne=ze.get(P);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0};let Bs=F.createFramebuffer();this.setRenderTarget=function(P,q=0,ne=0){C=P,S=q,E=ne;let ie=!0,Y=null,Ae=!1,qe=!1;if(P){let Ze=ze.get(P);if(Ze.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(F.FRAMEBUFFER,null),ie=!1;else if(Ze.__webglFramebuffer===void 0)st.setupRenderTarget(P);else if(Ze.__hasExternalTextures)st.rebindTextures(P,ze.get(P.texture).__webglTexture,ze.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let lt=P.depthTexture;if(Ze.__boundDepthTexture!==lt){if(lt!==null&&ze.has(lt)&&(P.width!==lt.image.width||P.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(P)}}let ft=P.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(qe=!0);let yt=ze.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(yt[q])?Y=yt[q][ne]:Y=yt[q],Ae=!0):P.samples>0&&st.useMultisampledRTT(P)===!1?Y=ze.get(P).__webglMultisampledFramebuffer:Array.isArray(yt)?Y=yt[ne]:Y=yt,T.copy(P.viewport),R.copy(P.scissor),D=P.scissorTest}else T.copy(Q).multiplyScalar(O).floor(),R.copy(me).multiplyScalar(O).floor(),D=j;if(ne!==0&&(Y=Bs),Be.bindFramebuffer(F.FRAMEBUFFER,Y)&&ie&&Be.drawBuffers(P,Y),Be.viewport(T),Be.scissor(R),Be.setScissorTest(D),Ae){let Ze=ze.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ze.__webglTexture,ne)}else if(qe){let Ze=q;for(let ft=0;ft<P.textures.length;ft++){let yt=ze.get(P.textures[ft]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ft,yt.__webglTexture,ne,Ze)}}else if(P!==null&&ne!==0){let Ze=ze.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ze.__webglTexture,ne)}w=-1},this.readRenderTargetPixels=function(P,q,ne,ie,Y,Ae,qe,Qe=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=ze.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&qe!==void 0&&(Ze=Ze[qe]),Ze){Be.bindFramebuffer(F.FRAMEBUFFER,Ze);try{let ft=P.textures[Qe],yt=ft.format,lt=ft.type;if(!Se.textureFormatReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-ie&&ne>=0&&ne<=P.height-Y&&(P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Qe),F.readPixels(q,ne,ie,Y,Oe.convert(yt),Oe.convert(lt),Ae))}finally{let ft=C!==null?ze.get(C).__webglFramebuffer:null;Be.bindFramebuffer(F.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(P,q,ne,ie,Y,Ae,qe,Qe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=ze.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&qe!==void 0&&(Ze=Ze[qe]),Ze)if(q>=0&&q<=P.width-ie&&ne>=0&&ne<=P.height-Y){Be.bindFramebuffer(F.FRAMEBUFFER,Ze);let ft=P.textures[Qe],yt=ft.format,lt=ft.type;if(!Se.textureFormatReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Bt),F.bufferData(F.PIXEL_PACK_BUFFER,Ae.byteLength,F.STREAM_READ),P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Qe),F.readPixels(q,ne,ie,Y,Oe.convert(yt),Oe.convert(lt),0);let sn=C!==null?ze.get(C).__webglFramebuffer:null;Be.bindFramebuffer(F.FRAMEBUFFER,sn);let vn=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nf(F,vn,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Bt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ae),F.deleteBuffer(Bt),F.deleteSync(vn),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,ne=0){let ie=Math.pow(2,-ne),Y=Math.floor(P.image.width*ie),Ae=Math.floor(P.image.height*ie),qe=q!==null?q.x:0,Qe=q!==null?q.y:0;st.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,ne,0,0,qe,Qe,Y,Ae),Be.unbindTexture()};let zs=F.createFramebuffer(),Nd=F.createFramebuffer();this.copyTextureToTexture=function(P,q,ne=null,ie=null,Y=0,Ae=null){Ae===null&&(Y!==0?(kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=Y,Y=0):Ae=0);let qe,Qe,Ze,ft,yt,lt,Bt,sn,vn,un=P.isCompressedTexture?P.mipmaps[Ae]:P.image;if(ne!==null)qe=ne.max.x-ne.min.x,Qe=ne.max.y-ne.min.y,Ze=ne.isBox3?ne.max.z-ne.min.z:1,ft=ne.min.x,yt=ne.min.y,lt=ne.isBox3?ne.min.z:0;else{let _i=Math.pow(2,-Y);qe=Math.floor(un.width*_i),Qe=Math.floor(un.height*_i),P.isDataArrayTexture?Ze=un.depth:P.isData3DTexture?Ze=Math.floor(un.depth*_i):Ze=1,ft=0,yt=0,lt=0}ie!==null?(Bt=ie.x,sn=ie.y,vn=ie.z):(Bt=0,sn=0,vn=0);let rn=Oe.convert(q.format),ht=Oe.convert(q.type),gn;q.isData3DTexture?(st.setTexture3D(q,0),gn=F.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(st.setTexture2DArray(q,0),gn=F.TEXTURE_2D_ARRAY):(st.setTexture2D(q,0),gn=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,q.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,q.unpackAlignment);let Yt=F.getParameter(F.UNPACK_ROW_LENGTH),ci=F.getParameter(F.UNPACK_IMAGE_HEIGHT),vr=F.getParameter(F.UNPACK_SKIP_PIXELS),hi=F.getParameter(F.UNPACK_SKIP_ROWS),Mo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,un.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,un.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ft),F.pixelStorei(F.UNPACK_SKIP_ROWS,yt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,lt);let xn=P.isDataArrayTexture||P.isData3DTexture,vi=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let _i=ze.get(P),Kn=ze.get(q),ni=ze.get(_i.__renderTarget),Rc=ze.get(Kn.__renderTarget);Be.bindFramebuffer(F.READ_FRAMEBUFFER,ni.__webglFramebuffer),Be.bindFramebuffer(F.DRAW_FRAMEBUFFER,Rc.__webglFramebuffer);for(let Vs=0;Vs<Ze;Vs++)xn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(P).__webglTexture,Y,lt+Vs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(q).__webglTexture,Ae,vn+Vs)),F.blitFramebuffer(ft,yt,qe,Qe,Bt,sn,qe,Qe,F.DEPTH_BUFFER_BIT,F.NEAREST);Be.bindFramebuffer(F.READ_FRAMEBUFFER,null),Be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||ze.has(P)){let _i=ze.get(P),Kn=ze.get(q);Be.bindFramebuffer(F.READ_FRAMEBUFFER,zs),Be.bindFramebuffer(F.DRAW_FRAMEBUFFER,Nd);for(let ni=0;ni<Ze;ni++)xn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_i.__webglTexture,Y,lt+ni):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_i.__webglTexture,Y),vi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kn.__webglTexture,Ae,vn+ni):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Kn.__webglTexture,Ae),Y!==0?F.blitFramebuffer(ft,yt,qe,Qe,Bt,sn,qe,Qe,F.COLOR_BUFFER_BIT,F.NEAREST):vi?F.copyTexSubImage3D(gn,Ae,Bt,sn,vn+ni,ft,yt,qe,Qe):F.copyTexSubImage2D(gn,Ae,Bt,sn,ft,yt,qe,Qe);Be.bindFramebuffer(F.READ_FRAMEBUFFER,null),Be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else vi?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(gn,Ae,Bt,sn,vn,qe,Qe,Ze,rn,ht,un.data):q.isCompressedArrayTexture?F.compressedTexSubImage3D(gn,Ae,Bt,sn,vn,qe,Qe,Ze,rn,un.data):F.texSubImage3D(gn,Ae,Bt,sn,vn,qe,Qe,Ze,rn,ht,un):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ae,Bt,sn,qe,Qe,rn,ht,un.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ae,Bt,sn,un.width,un.height,rn,un.data):F.texSubImage2D(F.TEXTURE_2D,Ae,Bt,sn,qe,Qe,rn,ht,un);F.pixelStorei(F.UNPACK_ROW_LENGTH,Yt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ci),F.pixelStorei(F.UNPACK_SKIP_PIXELS,vr),F.pixelStorei(F.UNPACK_SKIP_ROWS,hi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Mo),Ae===0&&q.generateMipmaps&&F.generateMipmap(gn),Be.unbindTexture()},this.initRenderTarget=function(P){ze.get(P).__webglFramebuffer===void 0&&st.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?st.setTextureCube(P,0):P.isData3DTexture?st.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?st.setTexture2DArray(P,0):st.setTexture2D(P,0),Be.unbindTexture()},this.resetState=function(){S=0,E=0,C=null,Be.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}};var Z=i=>document.querySelector(i),Jn=Z("canvas"),Yn=Z("input"),pn=Z("#action"),Kt={},Mc=["Eons","Falling Up","Soulshift","Worlds Within","Afterlife"],ue=(...i)=>new H(...i),ai=i=>new mt(i),{sin:N,cos:he,PI:Me,abs:Xe,sqrt:au,min:ln,max:_t,exp:on}=Math,tn=2*Me,xt=(i,e=0,t=1)=>_t(e,ln(i,t)),hn=(i,e,t)=>i+(e-i)*t,It=(i,e,t)=>(t=xt((t-i)/(e-i)),t*t*(3-2*t)),co=13;function ge(i=0,e=1){return co=co*16807%2147483647,hn(i,e,co/2147483647)}var oi=new hc({canvas:Jn,antialias:!0,powerPreference:"high-performance"}),Ie=new On(64,1,.055,850),pd=new Zo;oi.shadowMap.enabled=!0;oi.shadowMap.type=pl;function la(){return xt(2*Math.atan(.86/(innerWidth/innerHeight))*180/Me,64,126)}function vd(){Ie.fov=la(),oi.setPixelRatio(ln(devicePixelRatio,1.55,1800/innerWidth)),oi.setSize(innerWidth,innerHeight),Ie.aspect=innerWidth/innerHeight,Ie.updateProjectionMatrix()}vd();onresize=vd;var $,Zt,$t,fr,et,dt=0,Pt,Zn,ho,uo=[],ha=[],L=ue(),$e,wt,Si,Ti=[0,0],Tn,dr,Ls=!1,yc=0,md=0,dc;function nt(i,e=3){if(!Ls)return;let t=dr.createOscillator(),n=dr.createGain(),s=dr.currentTime;t.frequency.value=110*2**(i/12),n.gain.setValueAtTime(0,s),n.gain.linearRampToValueAtTime(.068,s+.09),n.gain.exponentialRampToValueAtTime(1e-4,s+e),t.connect(n).connect(dc),t.start(),t.stop(s+e)}Z("#sound").onclick=()=>{dr||(dr=new AudioContext,dc=dr.createGain(),dc.connect(dr.destination)),Ls=!Ls,dc.gain.value=+Ls,Z("#sound").textContent=Ls?"Sound on":"Sound off",nt(19)};function ut(i){Z("#toast").textContent=i,yc=3,nt(24),nt(31)}function zt(i){Z("#mission").textContent!==i&&(Z("#mission").textContent=i)}function jt(i){Z("#meter").textContent!==i&&(Z("#meter").textContent=i)}function Vn(i,e){pn.hidden=!i,pn.textContent!==i&&(pn.textContent=i),ho=e}pn.onclick=()=>ho?.();function se(i=$,e=0,t=0,n=0){let s=new ts;return i.add(s),s.position.set(e,t,n),s}var Nt=new Ss,Tt=new er(1,0),we=new er(1,1),Ht=new Yr(1,1,9),Ye=new wn(1,1,1,12),vo={};function B(i,e,t,n=0,s=0,r=0,o=1,a=o,l=o,c=!1){let h=t.isMaterial?t:vo[t+c]??=c?new At({color:t}):new Xn({color:t,flatShading:!0,roughness:.86}),u=new Ln(e,h);return i.add(u),u.position.set(n,s,r),u.scale.set(o,a,l),u.castShadow=u.receiveShadow=!c,u}function Ee(i,...e){return B(i,Nt,...e)}function ot(i,e,t,n,s,r=16768392){return B(i,new Es(s,s*.017,6,80),r,e,t,n,1,1,1,!0)}function _n(i,e,t,n=1,s=150){let r=document.createElement("button");r.className="tag",r.textContent=e,Z("#tags").append(r),r.onclick=t;let o={el:r,obj:i,dy:n,range:s,fn:t,enabled:!0};return uo.push(o),ha.push(o),o}function qx(i){if(it)return;let e=new vt(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2);pd.setFromCamera(e,Ie);let t=ha.filter(s=>s.enabled&&s.obj.visible&&Ie.position.distanceTo(s.obj.getWorldPosition(ue()))<s.range),n=pd.intersectObjects(t.map(s=>s.obj),!0)[0];if(n){let s=n.object;for(;s;){let r=t.find(o=>o.obj===s);if(r){r.fn();return}s=s.parent}}}function ds(){if(it)return ue();let i=+!!(Kt.KeyD||Kt.ArrowRight)-!!(Kt.KeyA||Kt.ArrowLeft)+Ti[0],e=+!!(Kt.KeyS||Kt.ArrowDown)-!!(Kt.KeyW||Kt.ArrowUp)+Ti[1];return ue(i,0,e).clampLength(0,1).applyAxisAngle(ue(0,1,0),$e)}function ca(i,e=wt){Ie.position.copy(i),Ie.rotation.set(e,$e,0,"YXZ")}function Yx(i,e,t=7,n=46){L.addScaledVector(ds(),i*t*(Kt.ShiftLeft?1.85:1)),L.x=xt(L.x,-n,n),L.z=xt(L.z,-n,n),L.y=e(L.x,L.z)+2.25,ca(L)}function Ns(i,e,t=.012){$.fog=new $s(e,t),fr=new jr(16774888,12101570,1.63),$.add(fr),$t=new Qr(16769198,2.22),$t.position.set(42,53,-38),$t.castShadow=!0,$t.shadow.mapSize.set(2048,2048),Object.assign($t.shadow.camera,{left:-52,right:52,bottom:-52,top:52,near:.5,far:180}),$t.shadow.normalBias=.04,$t.shadow.bias=-24e-5,$.add($t),Zt=B($,new Li(610,48,32),new Qn({side:Bn,depthWrite:!1,uniforms:{high:{value:ai(i)},low:{value:ai(e)},time:{value:0},night:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
}`})),Zt.castShadow=!1,Zt.receiveShadow=!1}function Sc(i){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a *= 1.-smoothstep(.06,.5,length(gl_PointCoord-.5));`)},i.depthWrite=!1,i}function Us(i=1200,e=16772523,t=.082){let n=new dn,s=[];for(let o=0;o<i;o++)s.push(ge(-44,44),ge(.4,22),ge(-44,44));n.setAttribute("position",new Vt(s,3));let r=new ws(n,Sc(new rs({size:t*1.32,color:e,transparent:!0,opacity:.83})));return $.add(r),r}function ke(i,e,t,n=!0,s=new Xn({flatShading:!0})){let r=new Wr(e,s,t.length),o=new bn;return t.forEach(([a,l,c,h,u,f,d,m=0,y=0,g=0],p)=>{o.position.set(a,l,c),o.scale.set(h,u,f),o.rotation.set(m,y,g),o.updateMatrix(),r.setMatrixAt(p,o.matrix),r.setColorAt(p,ai(d))}),r.castShadow=n,r.receiveShadow=!0,i.add(r),r}function _d(i=6913432){let e=[];for(let t=0;t<130;t++){let n=ge(0,tn),s=ge(78,165),r=ge(13,50);e.push([N(n)*s,-15,he(n)*s,r,ge(23,70),r,i,ge(-.2,.2),n,ge(-.3,.3)])}ke($,Tt,e,!1)}function lu(i,e,t=170,n=156){let s=new ei(t,t,n,n);s.rotateX(-Me/2);let r=s.attributes.position,o=[];for(let l=0;l<r.count;l++){let c=r.getX(l),h=r.getZ(l),u=i(c,h);r.setY(l,u),o.push(...ai(e(c,h,u)).multiplyScalar(ge(.79,1.02)).toArray())}s.setAttribute("color",new Vt(o,3)),s.computeVertexNormals();let a=B($,s,new Xn({flatShading:!0,vertexColors:!0}));return a.castShadow=!1,yr(a,0,t/6,t/6,.12),a}function Zi(i,e,t){let n=[],s=[];for(let[r,o,a,l]of e){n.push([r,o+1.8*l,a,.32*l,4.5*l,.31*l,5519417,0,0,.05]);for(let c=0;c<9;c++){let h=c*2.4,u=c/9*2.5*l;s.push([r+u*he(h),o+(5-c*.17)*l,a+u*N(h),l*ge(1,2),l*ge(.85,1.5),l*ge(1,1.9),t[c%t.length],0,h,.15])}}ke(i,Ye,n),ke(i,we,s),I1(i,s)}function cu(i,e,t,n=27e3){let s=[],r=[];for(let a=0;a<n;a++){let l=ge(-40,40),c=ge(-36,39);if(!t(l,c))continue;let h=e(l,c),u=ge(.12,.61);s.push([l,h+u*.35,c,.041,u,.043,[10399300,8493372,15125351,6587701][a%4],.14,0,ge(-.45,.45)]),a%9==0&&r.push([l,h+u*.73,c,.091,.067,.091,[16772283,16225863,16763305,16777215][a%4]])}let o=new tr;o.onBeforeCompile=a=>{a.uniforms.clock=_o,a.vertexShader=`uniform float clock;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x+=sin(clock*1.7+instanceMatrix[3].x*.77+instanceMatrix[3].z*.3)*.85*(position.y+.5);`)},ke(i,Ht,s,!1,o),ke(i,Tt,r,!1)}var _o={value:0};function ua(i,e){let t=B($,new ei(380,380),Ad(i),0,e,0);return t.rotation.x=-Me/2,t.castShadow=t.receiveShadow=!1,t}function Un(i,e,t,n,s=16771733){let r=se(i,e,t,n);return B(r,new Ts(1),s,0,0,0,.36,.85,.36,!0),ot(r,0,0,0,1.07,s),ot(r,0,0,0,.93,s).rotation.y=1.2,r}function Zx(){Ns(3440574,16767667,.013),_d();let i=(x,b)=>.45*N(.18*x+.1*b)+.34*he(.34*b)+.21*N(.55*x)+.023*_t(0,Xe(x)-10)**1.89+_t(0,b-12)*.38-2.4*on(-((x-7*N(b*.13))**2)/17),e=lu(i,()=>16777215),t=ua(2006186,-1.3),n=se(),s=se(),r=Us(),o=[];for(let x=0;x<230;x++){let b=ge(-44,44),S=ge(-39,35);Xe(b)<9||i(b,S)<.3||S>9&&Xe(b)<14||o.push([b,i(b,S),S,ge(.45,1.32)])}Zi($,o.filter(x=>x[2]>12),[6914122,10068548,7635780]),Zi(n,o,[6586934,12364611,11188286,5406279]),cu(n,i,(x,b)=>i(x,b)>-.3);let a=[],l=[],c=[];for(let x=0;x<125;x++){let b=ge(-33,33),S=ge(-37,9),E=ge(1.4,3.6),C=ge(2,12);if(!(Xe(b)<9||Xe(b)>23&&S>0)){for(let w=1;w<C-1;w+=1.6)for(let M of[-1,1])c.push([b+M*E*.21,w,S+E*.5,.31,.78,.055,6504246]),c.push([b+M*E*.5,w,S,.055,.78,.44,5847353]);a.push([b,C*.5-1,S,E,C+2,E,16767908]),l.push([b,C,S,E+.27,.42,E+.27,11557688]),x%3==0&&B(s,Ht,1475464,b,C+1.3,S,E*.68,2.8,E*.68)}}ke(s,Nt,c),yr(ke(s,Nt,a),1,.66,1.7,.06),ke(s,Nt,l);for(let x of[-1,1]){for(let b=0;b<7;b++){let S=-12-b*2;B(s,Ye,16769198,x*5,4,S,.68,12,.68),Ee(s,16757584,x*5,10,S,1.8,.55,2)}Ee(s,16769965,x*5,10.65,-18,2,1,15);for(let b=0;b<5;b++)Ee(s,15051893,x*10,1-b*.4,-13,5+b,3,7+b)}Ee(s,16764289,0,10.7,-12,13,1.45,2.1),B(s,new Li(5.3,28,12,0,tn,0,Me/2),1343107,0,11,-18),B(s,Ht,16760918,0,17,-18,.48,5,.48);for(let x=0;x<6;x++)Ee(s,16766617,0,.32-x*.24,-15+x*.53,13+x*.35,2,8);let h=ot(s,0,5.5,-12,3,16773546),u=["Dune sea","Sun dynasty","Wildwood","Inland sea"],f=[14063701,12362586,7838271,6327672],d=[10248524,2526402,1469320,2699370],m=[16764576,16769972,12446680,16756116],y=.33;L.set(0,0,34),wt=-.156,Yn.hidden=!1,Yn.value=330;let g=h1(s,i),p=D1(s,t),v=w1(i,t,s,n,u),_=r1(i,t);Zn=x=>{y=hn(y,+Yn.value/1e3,1-on(-4*x));let b=y*3,S=ln(2,Math.floor(b)),E=It(0,1,b-S),C=Math.round(b),w=It(.82,1.9,b),M=It(2.04,3,b),T=R=>ai(R[S]).lerp(ai(R[S+1]),E);e.material.color.copy(T(f)),Zt.material.uniforms.high.value.copy(T(d)),Zt.material.uniforms.low.value.copy(T(m)),$.fog.color.copy(T(m)),$t.position.set(42*he(y*3.6),20+35*N(y*Me),-35),t.position.y=-3.5+2.64*It(0,.89,b)+6*M,s.scale.y=.001+It(.05,.92,b)*(1-.81*It(1.06,2.12,b)),s.visible=b>.09,n.scale.y=.001+w,n.visible=w>.03,h.rotation.y=dt*.28,r.rotation.y=dt*.012,Yx(x,(R,D)=>_t(i(R,D),t.position.y-.54),8,35),p(dt),g(Pt),v(b,y),_(x,b)}}function Jx(){Ns(2565724,16758664,.004),Zt.material.uniforms.night.value=.54,Us(2300);let i=[],e=[],t=0,n=null,s=new Set([0]),r=ue(0,1,0),o=ue(0,0,-1),a=0,l=[[0,-12,20,12,8957788,"Home"],[-21,6,-29,11,16489829,"Ember"],[20,19,-50,16,5942168,"Jade"],[48,-10,6,10,11323125,"Frost"],[-42,32,19,9,14323917,"Rose"]];function c(f){if(f===t||n)return;let d=e[f],m=L.clone().sub(d.position).normalize(),y=d.position.clone().addScaledVector(m,l[f][3]+1.7),g=m.clone().cross(r);g.length()<.1&&(g=ue(1,0,0)),n={t:0,start:L.clone(),end:y,i:f,normal:m,side:g.normalize(),rot:Ie.quaternion.clone()},nt(7,4)}l.forEach(([f,d,m,y,g,p],v)=>{let _=se($,f,d,m);e.push(_),wc(_,y,g);let x=[],b=[];for(let S=0;S<74;S++){let E=new pi().setFromUnitVectors(ue(0,1,0),ue(ge(-1,1),ge(-1,1),ge(-1,1)).normalize()),C=ue(0,1,0).applyQuaternion(E);if(C.y>.66)continue;let w=C.multiplyScalar(y),M=new Pn().setFromQuaternion(E);b.push([...w.toArray(),ge(.5,2),ge(1,5),ge(.65,2),S%3?g:4608104,M.x,M.y,M.z])}if(ke(_,Ht,b),ot(_,0,0,0,y*1.35).rotation.x=1.3,v>0){let S=ot(_,0,y+2,0,2.7);S.rotation.y=-.4}_n(_,p,()=>c(v),y*.45,200)});for(let f=0;f<480;f++){let d=ge(0,tn),m=ge(65,150);i.push([he(d)*m,ge(-65,55),N(d)*m,ge(.1,2.1),ge(.25,4),ge(.23,2),7431818,d,d])}ke($,Tt,i,!1),L.set(0,1.7,20),wt=.18;let h=T1(e,l,c),u=o1(e,l,c);Zn=f=>{if(n){let d=n;d.t=ln(1,d.t+f*.49);let m=It(0,1,d.t);L.lerpVectors(d.start,d.end,m).addScaledVector(d.side,N(Me*m)*7).addScaledVector(r,N(Me*m)*8),Ie.position.copy(L),Ie.up.copy(r.clone().lerp(d.normal,m).normalize()),Ie.lookAt(e[d.i].position),Ie.quaternion.slerp(d.rot,1-It(0,.45,m));let y=ue(0,1,0).projectOnPlane(d.normal);y.length()<.1&&(y=ue(0,0,-1).projectOnPlane(d.normal));let g=new pi().setFromRotationMatrix(new Jt().lookAt(ue(),y.normalize().addScaledVector(d.normal,-.13),d.normal));Ie.quaternion.slerp(g,It(.56,1,m)),Ie.fov=la()+N(Me*m)*ln(28,137-la()),Ie.updateProjectionMatrix(),d.t>=1&&(t=d.i,r.copy(d.normal),o.copy(ue(0,1,0).projectOnPlane(r)),o.length()<.1&&o.copy(ue(0,0,-1).projectOnPlane(r)),o.normalize(),wt=-.13,$e=a=0,s.add(t),n=null,ut(s.size===5?"Five skies, one orbit":l[t][5]),s.size===5&&zt("All five worlds visited. Walk around any horizon."))}else{o.applyAxisAngle(r,$e-a),a=$e;let d=o.clone().cross(r).normalize(),m=ds().applyAxisAngle(ue(0,1,0),-$e);L.addScaledVector(d,m.x*f*7).addScaledVector(o,-m.z*f*7);let y=L.clone().sub(e[t].position).normalize();o.applyQuaternion(new pi().setFromUnitVectors(r,y)),r.copy(y),L.copy(e[t].position).addScaledVector(r,l[t][3]+1.7),Ie.position.copy(L),Ie.up.copy(r),Ie.lookAt(L.clone().addScaledVector(o,he(wt)).addScaledVector(r,N(wt)))}uo.slice(0,5).forEach((d,m)=>d.enabled=m!==t&&!n),h(f,t,r,o,n),u(f,t,n)}}function gd(i,e){let t=se(e),n=14111265,s=16771006,r=2694192,o=[];if(i===0){B(t,we,n,0,.69,0,.39,.43,.84),B(t,we,n,0,1.09,-.67,.51,.47,.45),B(t,Tt,s,0,.97,-1,.35,.23,.32),B(t,Tt,r,0,.99,-1.24,.12);for(let l of[-1,1]){B(t,Ht,n,l*.32,1.55,-.63,.19,.54,.18).rotation.z=-l*.24,B(t,Tt,r,l*.235,1.16,-1,.06);for(let c of[-.43,.43])o.push(B(t,Ye,r,.22*l,.32,c,.094,.66,.12))}let a=se(t,0,.72,.57);B(a,we,n,0,0,.46,.25,.27,.72),B(a,we,s,0,0,.99,.18,.18,.31),a.rotation.x=-.31,o.push(a)}else if(i===1){B(t,we,4534069,0,.1,0,.28,.31,.74),B(t,we,s,0,.27,-.53,.29,.32,.29),B(t,Ht,16491826,0,.21,-.89,.16,.37,.14).rotation.x=-Me/2;for(let a of[-1,1]){let l=se(t,a*.16,.13,0);o.push(l),B(l,we,7751740,a*.94,0,0,1.2,.13,.45);for(let c=0;c<8;c++)B(l,Tt,c>4?s:3418169,a*(.4+c*.24),0,.31,.235,.087,.65).rotation.y=a*.38}}else{B(t,we,r,0,0,0,.18,.21,.38),B(t,we,16772983,0,0,.29,.19,.2,.23,!0);for(let l of[-1,1])o.push(B(t,we,11534335,l*.28,.08,0,.31,.045,.18,!0));let a=new os(16766529,5,4);t.add(a)}return t.tick=(a,l)=>{i?o.forEach((c,h)=>c.rotation.z=(h?1:-1)*.56*N(a*(i==1?5:34))):o.forEach((c,h)=>{h<4?c.rotation.x=l?.65*N(12*a+(h==1||h==2?Me:0)):0:c.rotation.y=.31*N(5*a)})},t}function Kx(i,e){let t=se(i),n=[6325875,12245503,15041358,10644430][e];B(t,we,n,0,-.43,0,2,.53,1.82);for(let r=0;r<22;r++){let o=ge(0,tn),a=ge(.15,1.57),l=a*he(o),c=a*N(o),h=ge(.17,.46);if(e==0&&(B(t,Ye,6897974,l,.14,c,.048,.46,.048),B(t,Ht,2249794,l,h+.16,c,h,2*h,h)),e==1&&(B(t,Ht,r%3?13168383:5740239,l,.46,c,h,4*h,h).rotation.z=l*.18),e==2&&(Ee(t,16763289,l,h,c,h,h*2,h),B(t,Ht,11877175,l,2*h+.17,c,h,.48,h)),e==3){let u=B(t,we,r%2?15569604:11764986,l,h,c,h);ot(u,0,0,0,1.43).rotation.x=1.22}}let s=B(t,new Li(2.12,32,18),new Jr({color:11067391,transparent:!0,opacity:.092,depthWrite:!1,shininess:35}),0,0,0);return s.castShadow=!1,ot(t,0,0,0,2.11,16771757),ot(t,0,-.41,0,2.11).rotation.x=Me*.5,t}function $x(){Ns(1512501,5849448,.014),Zt.material.uniforms.night.value=1;let i=Us(2400),e=[],t=[],n=[],s=null,r=0,o=0,a=["Observatory","Rain garden","Glass winter","Ember city","Star nursery"],l=[2102835,3896422,9025504,12279351,4535907],c=[11233163,16769184,16312306,16763012,14912701];for(let p=0;p<5;p++){let v=se();e.push(v),v.visible=!p,yr(B(v,Ye,new Xn({color:l[p],roughness:.56,metalness:.24}),0,-1,0,20,1.9,20),1,4,4,.046);for(let _=0;_<5;_++)Yi(v,3.92+_*2.84,.02,.032,9919801);for(let _=0;_<33;_++){let x=_*tn/33,b=N(x)*17,S=he(x)*17,E=ge(5,18);p===1?(B(v,Ye,4338745,b,E*.33,S,.6,E,.6),B(v,we,4286530,b,E*.84,S,2.4,1.5,2.4)):p===2?B(v,Ht,12315647,b,2,S,2.7,E,2.7):p!==3&&(B(v,Ye,2696256,b,E*.25,S,.45,E,.45),B(v,we,16767895,b,E*.75,S,.53,.53,.53,!0))}if(p==4)for(let _=0;_<6;_++)ot(v,0,3,-8,2+_*.63).rotation.x=.4*_;else for(let _ of[-1,1]){let x=p===0?_<0?1:2:p===1?_<0?2:3:p===2?_<0?3:1:_<0?1:4,b=Kx(v,x-1);b.position.set(_*3,3,-4),B(v,Ye,3681868,_*3,.55,-4,1.25,1.1,1.25),ot(v,_*3,1.14,-4,1.2).rotation.x=Me/2,t.push({a:b,from:p,to:x})}}let h=f1(e),u=E1(e,a);function f(p){if(!(s||!u.allowed(p))){if(n.length>=7){ut("Return one level to make room");return}u.enter(p.to),s={q:p,t:0,from:Ie.position.clone()},nt(16)}}for(let p of t)p.tag=_n(p.a,p.to==5?"Take star":a[p.to],()=>f(p),-1.24);function d(){s||!n.length||(r=n.pop(),L.set(0,2.65,6.2),Si=1,$e=0,wt=0,nt(7),r===0&&o&&ut("A new sun for the observatory"))}let m=Un(e[0],0,4,-6);Vn("Return",d);let y=s1(e),g=bt("Play",()=>{let p=t.find(v=>v.from===r&&v.to===u.next());p&&f(p)});L.set(0,2.65,6.2),Zn=p=>{if(Mn){Mn.update(p);return}Zt.material.uniforms.high.value.set(l[r]),Zt.material.uniforms.low.value.set(c[r]),$.fog.color.set(c[r]),Zt.material.uniforms.night.value=r===0||r===4?.95:.1,e.forEach((_,x)=>_.visible=x===r),i.rotation.y=dt*.03,m.visible=!!o,m.rotation.y=dt;for(let _ of t)_.tag.enabled=_.from===r&&!s&&!(_.to===5&&o),_.a.visible=_.tag.enabled||_===s?.q,_.a.position.y=3+.14*N(dt),_.a.rotation.y=.48*N(dt*.45),_.a.rotation.z=.06*he(dt*.52);pn.hidden=n.length===0||!!s,pn.textContent="\u2191 Return to "+a[n.at(-1)],o=u.tick(p,r,n,s);let v=t.find(_=>_.from===r&&_.to===u.next());if(g.hidden=!!s||!v,v&&(g.textContent="Enter "+a[v.to]),h(Pt),y(p,r,s))for(let _ of uo)_.enabled=!1;if(!s){L.addScaledVector(ds(),p*(Kt.ShiftLeft?8:5));let _=Math.hypot(L.x,L.z);_>14&&(L.x*=14/_,L.z*=14/_),ca(L)}if(s){let _=s;_.t+=p*.86,Ie.position.lerpVectors(_.from,_.q.a.position,It(0,1,_.t)),Ie.lookAt(_.q.a.position),_.t>.76&&(Si=xt((_.t-.76)*5)),_.t>=1&&(n.push(r),r=_.q.to,L.set(0,2.65,6.2),s=null,$e=wt=0,Si=1,nt(24),u.arrived(r))}}}function jx(){let i=ln(pc.length-1,re.step||0),e=pc[i],t=e.length-2,n=[2,4,5].includes(i),s=[20,19,18,16,15,14][i];Fn=()=>(!re.promises?.[i]&&re.step!==6?"<p>Talk to Ivo before recording an echo. He can hold the first seal or lend you five seconds on every loop in that room.</p>":"")+"<p>Click a seal to walk there. Rewind while standing on it. A replay holds the last position you recorded. In a numbered room, record the seals in order. Your body must be free to exit.</p><p>Open a gate to start a spirit rescue. Collect three pink lights before time runs out. You have saved "+(re.rescued?.length||0)+" of 6 spirits.</p>"+wi("Six chambers",pc.map((O,X)=>O[0]+(X<(re.step||0)?". "+O[1]:"")+(re.promises?.[X]==="lead"?" Ivo holds the first seal.":re.promises?.[X]==="lend"?" Ivo lends you five seconds each loop.":"")),O=>O<(re.step||0)),Ns(529475,15567207,.018),Zt.material.uniforms.night.value=.89,_d(5784421);let r=Us(1900);ua(3947623,-.32);let o=5523033,a=[];for(let O=-7;O<=7;O++)for(let X=-9;X<=8;X++)a.push([O*2,-.46,X*2,1.97,.9,1.97,X%2?5589080:5852512]);ke($,Nt,a);for(let O of[-1,1]){Ee($,3417913,O*8,3,-7,12,6,1.2);for(let X=-5;X<=5;X++){let oe=ge(3,11);if(B($,Ye,o,O*14,oe*.5,3*X,.68,oe,.68),B($,Ye,16761972,O*14,oe-.33,3*X,.73,.13,.73,!0),X<0){let Q=ot($,O*8,3,-6.34,2.4+.24*X);Q.rotation.z=X*.2}}}for(let O of[-12,-4,-2.25,2.25,4,12])Ee($,5785178,O,3,-6.21,.32,6.5,.32),Ee($,16768398,O,3,-6,.044,5.8,.035,!0);for(let O=0;O<4;O++)ot($,0,4,-8-O*.18,5+O*.73);for(let O=0;O<2;O++)for(let X=0;X<20;X++){let oe=(O?1:-1)*(X%2?.78:1.1);Ee($,16575686,oe,.019,12-X*.94,.09,.015,.09,!0).rotation.y=.76}let l=Ee($,9462589,0,3,-7,4,6,.7);ot(l,0,0,.52,.35).scale.set(1,2/3,1);let c=e.slice(2).map(([O,X])=>ue(O,0,X)),h=c.map((O,X)=>{let oe=se($,O.x,0,O.z);B(oe,Ye,11833429,0,.09,0,2,.17,2);let Q=ot(oe,0,.2,0,1.91);Q.rotation.x=Me/2;let me=Un(oe,0,1.3,0);return me.scale.setScalar(.55),{a:oe,b:Q,c:me,label:_n(oe,"Seal "+(X+1),()=>{p=O.clone()},2.5)}}),u=Un($,0,2,-13),f=ot($,0,2.2,-14,3),d=_n(u,"Sanctum",()=>{x=!0,p=ue(0,0,-13)},1.7),m=[],y=[],g=0,p=null,v=re.step===6,_=!1,x=!1,b=Array.from({length:t},(O,X)=>{let oe=se();for(let Q=0;Q<10;Q++)B(oe,Tt,7982586,0,0,0,.098,.098,.098,!0);return oe}),S=ot($,0,4,-6,2.9);S.material=new At({color:16767649});let E=bt("Next seal",()=>{let O=c.findIndex((X,oe)=>!m.some(Q=>Q.site===oe));O>=0?p=c[O].clone():_&&(x=!0,p=ue(0,0,-13))}),C=bt("Undo echo",()=>{if(m.length<=V.first)return;let O=m.pop();O&&($.remove(O.a),m.forEach(X=>X.index=0),R())}),w=i>0?Array.from({length:i%3+1},(O,X)=>{let oe=se($,0,.4,7-X*3.25),Q=Ee(oe,16741442,0,0,0,5,.13,.16,!0);return B(oe,Tt,16769674,0,0,0,.29,.29,.29,!0),oe}):[];Zt.material.uniforms.high.value.set([529475,2507344,6366269,1591356,4528449,10503746][i]);function M(O=!1){let X=se(),oe=new At({color:8190719,transparent:!0,opacity:.7});O&&oe.color.set(16758106);let Q=zn(O);return X.add(Q),Q.traverse(me=>{me.isMesh&&(me.material=oe)}),X.pose=(me,j)=>{Q.tick(me,j),O&&Q.wave(me,!j)},ot(X,0,2.62,0,.37,O?16761991:9894655).rotation.x=Me/2,X}let T=Q1(i,O=>{x=!1,p=O});function R(){T.reset(),x=!1,g=0,y=[],m.forEach(O=>O.index=0),L.set(0,1.85,13),$e=0,wt=-.13,p=null}function D(){if(V.talking)return;if(v){re.step>=6&&(re.step=0,delete re.promises,Ot()),Ei(4);return}if(g<.1)return;if(y.every(X=>X.p.distanceToSquared(L)<.02)){m.forEach(X=>X.index=0),R();return}let O=c.findIndex(X=>Math.hypot(L.x-X.x,L.z-X.z)<2);if(O<0){ut("Stand on a seal to leave an echo"),m.forEach(X=>X.index=0),R();return}if(m.length===t){ut("Walk to the gate.");return}if(n&&O!==m.length){ut("Record seal "+(m.length+1)+" first"),m.forEach(X=>X.index=0),R();return}if(m.some(X=>X.site===O)){ut("That seal already has an echo.");return}m.push({a:M(),trail:y,site:O}),m.forEach(X=>X.index=0),R(),Si=.8,ut("Echo "+m.length+" awakens")}R();let U=Qx(i),V=e1(i,c,m,M,R);Vn("Rewind",D),v&&(T.tick(!1,!0),ca(L),zt("Your brother is free."),jt("6 of 6"),pn.textContent="Play again",E.hidden=C.hidden=!0,l.position.y=10),Zn=O=>{if(r.rotation.y=dt*.018,u.rotation.y=dt,f.rotation.z=dt,v){V.tick(Pt,!0);return}if(U(Pt),V.tick(Pt,v),V.talking){pn.hidden=!0,E.hidden=C.hidden=!0;return}pn.hidden=E.hidden=!1,g+=O;let X=ds();X.length()&&(p=null,x=!1),x&&(p=ue(0,0,L.z>.4?0:-13)),S.rotation.z=dt*.2,w.forEach((j,Pe)=>{j.position.x=N(g*(1.4+i*.11)+Pe*2)*10,j.rotation.y=.36*he(g*3)}),_?w.forEach(j=>j.visible=!1):w.forEach(j=>j.visible=!0),b.forEach((j,Pe)=>{j.visible=Pe<m.length,j.visible&&j.children.forEach((Ue,ee)=>{Ue.position.copy(m[Pe].trail[Math.floor(ee*m[Pe].trail.length/10)].p),Ue.position.y=.3})}),p&&(X.copy(p).sub(L),X.y=0,X.length()<.15?(p=null,X.set(0,0,0)):X.normalize());let oe=L.clone();if(L.addScaledVector(X,O*6.7),L.x=xt(L.x,-13,13),L.z=xt(L.z,-17,15),Xe(L.z+7)<1.02&&(!_||Xe(L.x)>1.75)&&(L.z=oe.z,Xe(L.z+7)<1.02&&(L.x=oe.x)),!_&&!c.some(j=>Math.hypot(j.x-L.x,j.z-L.z)<1.8)&&w.some(j=>Xe(j.position.x-L.x)<2.45&&Xe(L.z-j.position.z)<.32)){m.forEach(j=>j.index=0),R(),ut("The beam caught you. Your echoes remain."),Si=.43;return}y.push({t:g,p:L.clone()}),m.forEach(j=>{let Pe=j.index||0;for(;Pe+1<j.trail.length&&j.trail[Pe+1].t<g;)Pe++;j.index=Pe;let Ue=j.trail[Pe],ee=j.trail[Pe+1]||Ue,ae=ee.p.clone().sub(Ue.p);ae.lengthSq()>1e-5&&(j.a.rotation.y=Math.atan2(-ae.x,-ae.z)),j.a.pose(g,ae.lengthSq()>1e-5),j.a.position.lerpVectors(Ue.p,ee.p,xt((g-Ue.t)/_t(1e-4,ee.t-Ue.t))),j.a.visible=g>.21||j.brother,j.a.position.y=.12*N(4*dt)});let Q=0;h.forEach(({a:j,b:Pe,c:Ue,label:ee},ae)=>{let Ce=[L,...m.map(Je=>Je.a.position)].some(Je=>Math.hypot(Je.x-j.position.x,Je.z-j.position.z)<2);Ce&&Q++,Ue.rotation.y=dt,Ue.visible=!Ce,Pe.material=Ce?G:K,ee.el.textContent=Ce?"Held":"Seal "+(ae+1)}),Q===t&&!_&&nt(24),_=Q===t&&m.length===t,d.enabled=_,l.position.y=hn(l.position.y,_?9.5:3,1-on(-6*O));let me=c.findIndex(j=>Math.hypot(L.x-j.x,L.z-j.z)<2);ca(L),jt(_t(0,s+V.bonus-g).toFixed(1)+" s    "+Q+" of "+t+" seals    "+m.length+(m.length===1?" echo":" echoes")),an("Chamber "+(i+1)+" of 6    "+e[0]),E.textContent=m.length===t?"Enter gate":"Next seal",C.hidden=m.length<=V.first,zt(_?"Enter the sanctum.":m.length===t?"Wait for the echoes to arrive.":me>=0?"Rewind to leave an echo.":(n?"Record seal "+(m.length+1)+" next. ":"Stand on a seal and rewind. ")+(i?"Dodge the sweeping beams.":"")),T.tick(_,v),L.z<-11&&Xe(L.x)<3&&(T.tick(!1,!0),v=!0,re.step=i+1,Ot(),Xt(e[0],i===5&&re.rescued?.length===6?"Seven shadows stretch across the pier. Your brother steps aboard last. No one is left behind.":V.finalLine(e[1]),u.position.clone(),5),zt(i===5?"Your brother is free.":"Beyond the door, another bell."),jt(m.length+" echoes"),E.hidden=C.hidden=!0,pn.textContent=i===5?"Play again":"Next chamber"),g>=s+V.bonus&&!v&&(m.forEach(j=>j.index=0),R(),ut("The bell turns back time."))};let G=new At({color:7471091}),K=new At({color:16768392})}var xd=[["Ivo","I know that look. You\u2019re about to run back for me. Let me help this time."],["The crossing","The keeper takes a second each time we cross. I kept a few in my sleeve."],["The orchard","Do you remember the pear tree? You used to climb first and tell me where to put my feet."],["Low tide","I can hear the sea through these boards. Our boat must still be out there."],["The choir","Those voices belong to the people we left behind. We still have time to turn back."],["One more morning","This is the door I held for you. I want to know what it feels like to walk through it."]];function Qx(i){let n=[],s=[3417147,1655896,4282433,2314342,4793673,8475214],r=[],o=[];for(let a=-8;a<=8;a++)for(let l of[-1,1])r.push([l*13.2,.018,a*1.8,1.28,.034,1.65,s[i]]),o.push([l*12.4,.034,a*1.8,.045,.03,1.78,i%2?9172716:16761971]);if(i===0){let a=se($,0,11,-7);B(a,new wn(1.1,2.3,3.1,32),12875826,0,-1.5,0),ot(a,0,-3,0,2.34,16761971).rotation.x=Me/2,B(a,we,16761971,0,-3.3,0,.48,.8,.48,!0),n.push(l=>a.rotation.z=.22*N(l*1.7));for(let l of[-1,1])for(let c=0;c<5;c++){let h=se($,l*(5+c*2),7+c%3,4-c*2);B(h,Ye,10307120,0,0,0,.41,1.3,.41),B(h,we,16758614,0,.03,0,.52,.57,.52,!0),n.push(u=>h.position.y=6+c%3+.53*N(u+c))}}else if(i===1)for(let a=-11;a<16;a+=5){let l=ot($,0,0,a,15,9172716);l.scale.y=.81;for(let c of[-1,1])for(let h=0;h<8;h++){let u=(h+.5)*Me/16;r.push([c*15*he(u),12.4*N(u),a,1.4,3.1,1.2,3499139,0,0,u*c])}}else if(i===2){let a=[];for(let c of[-1,1])for(let h=0;h<8;h++)a.push([c*(15+h%2*3),0,13-h*3.7,1.4+h%3*.35]);Zi($,a,[14106659,16751429,12000822]);let l=ke($,Tt,Ct(440,()=>[ge(-14,14),ge(0,10),ge(-8,15),.09,.03,.16,16755275,ge(0,3),ge(0,6)]),!1,new At);n.push(c=>{l.rotation.y=c*.048,l.position.y=N(c*.5)*1.4})}else if(i===3){for(let a=0;a<18;a++){let l=se($,(a%2?1:-1)*(16+a%3*3),0,14-a*1.65);B(l,Tt,7482919,0,0,0,1.4,.74,3.6),B(l,Ye,3680054,0,2,0,.082,5,.082),B(l,Ht,a%3?16502448:13521718,0,2.8,.8,.09,3.8,1.18),n.push(c=>{l.position.y=N(c+a)*.48,l.rotation.z=.17*N(c+a)})}for(let a=0;a<28;a++)r.push([0,.022,14-a,24,.03,.96,a%2?3496053:4022394])}else if(i===4)for(let a of[-1,1])for(let l=0;l<26;l++){let c=a*(3+l*.52),h=7+N(l*.53)*3+l*.29,u=se($,c,h*.5,-8.8);B(u,Ye,12285777,0,0,0,.23,h,.23),B(u,Ye,16761971,0,h*.5,0,.25,.24,.25,!0),n.push(f=>u.position.y=h*.5+.9*N(3*f+l*.5))}else{let a=B($,we,16762233,0,14,-56,10,10,10,!0);n.push(l=>a.position.y=14+N(l*.16)*2);for(let l=0;l<14;l++){let c=ot($,0,0,-18-l*2,10+l*.35,16761971);c.scale.y=1.5}for(let l of[-1,1])for(let c=0;c<60;c++)o.push([l*(3+ge(0,11)),ge(7,15),ge(-14,15),.08,.45,.08,16761971])}return ke($,Nt,r),ke($,Nt,o,!1,new At),a=>n.forEach(l=>l(a))}function e1(i,e,t,n,s){let r=zn(!0);$.add(r),r.position.set(3.6,.06,6),r.rotation.y=Me;let o=_n(r,"Talk to Ivo",y,2.8,30),a=re.promises||{},l=!1,c=a[i]||"",h=0,u=bt("Ivo takes the first seal",()=>p("lead")),f=bt("Borrow five seconds",()=>p("lend")),d=bt("Decide later",()=>{l=!1,m()});function m(){document.body.classList.toggle("conversation",l),Z("h1").textContent=l?"Ivo":"Afterlife",Z("#chapter").textContent=l?pc[i][0]:po[4][0],u.hidden=f.hidden=d.hidden=!l,l&&(zt(xd[i][1]),an(i>0&&a[i-1]==="lead"?"Ivo remembers leading you through the last gate.":"Ivo is waiting for your answer."),jt("Choose what Ivo does"))}function y(){!o.enabled||it||(l=!0,h=Pt,Ai(),m())}function g(){if(t.length)return;let v=e[0],_=[];for(let x=0;x<=60;x++){let b=x/60;_.push({t:b*2.7,p:ue(3.6,1.85,6).lerp(ue(v.x,1.85,v.z),b)})}t.push({a:n(!0),trail:_,site:0,brother:!0}),s()}function p(v){l&&(c=v,a[i]=v,re.promises=a,Ot(),l=!1,o.enabled=!1,m(),ca(L),v==="lead"?g():s(),Xt(xd[i][0],v==="lead"?"Follow my footsteps. I\u2019ll keep the first seal lit.":"Take five of my seconds. Spend them on someone who needs them.",r.position.clone().add(ue(0,1.3,0)),4,3))}return m(),c==="lead"&&g(),{get talking(){return l},get bonus(){return c==="lend"?5:0},get first(){return c==="lead"?1:0},tick(v,_){if(l){let x=It(0,.58,v-h),b=r.position.clone().add(ue(0,1.6,0));Ie.position.copy(L).lerp(b.clone().add(ue(-1.35,.28,3.15)),x),Ie.lookAt(b)}o.enabled=!_&&!c&&!l&&!t.length,r.visible=o.enabled||l||!_&&c==="lend",r.visible&&(r.tick(v,!1),r.rotation.y=Math.atan2(r.position.x-L.x,r.position.z-L.z),r.wave?.(v,o.enabled||l))},finalLine(v){let _=Object.values(a).filter(x=>x==="lead").length;return i===5&&Object.keys(a).length>=5?_>=3?"Ivo steps onto the boat first. He turns and holds out his hand. This time we leave together.":"The bell falls silent. Ivo gives me one last second. We spend it watching the sun rise.":c==="lead"?"Ivo kept his promise. "+v:c==="lend"?"The keeper crosses five seconds off his ledger. "+v:v}}}var qi=!1,fo=()=>et===4&&!gt&&!cn&&!qi;Z("#shore").onclick=()=>{qi=!qi,Ei(4)};var t1=["My brother held the gate. I ran for the boat.","I jumped overboard when I heard him calling.","The drowned gave me their wings. Now I can go back."],ra=[[0,0,64,13,"The ferry landing"],[-48,-105,47,22,"The windmill"],[106,-68,62,34,"Cinder village"],[-138,36,58,16,"The lavender grove"],[76,143,64,26,"The observatory"],[0,-236,51,28,"The gate"],[-166,-187,46,47,"West crag"],[182,32,40,14,"The shallows"]];function Ui(i,e){let t=-4;for(let[n,s,r,o]of ra){let a=(i-n)/r,l=(e-s)/r,c=a*a+l*l;c<1.4&&(t=_t(t,o*(1-It(.04,1.18,c))-4))}return t+(.48*N(i*.24+e*.09)+.34*he(e*.38)+1.2*N(i*.1)*he(e*.13))*It(0,10,Math.hypot(i,e))}function n1(i){Ns(1589108,16762005,.0046);let e=lu(Ui,(g,p,v)=>v<1.5?15978132:v>36?13422294:v>24?7959155:g<-80?9594760:p<-175?4814455:9674825,650,352);e.material.flatShading=!1;let t=B($,new ei(1480,1480).rotateX(-Me/2),Ad(552579));t.castShadow=t.receiveShadow=!1;let n=[],s=[],r=[],o=[],a=[],l=[],c=[],h=[],u=[];for(let g=0;g<240;g++){let p=g*2.4,v=ge(313,474),_=ge(40,174);u.push([v*N(p),-14,v*he(p),ge(30,89),_*(.6+.4*N(5*p))*(.26+.74*It(.04,.5,Xe(N(p)))),ge(34,82),3950950,.08,p,ge(-.26,.26)])}for(let[g,p,v,_]of ra)for(let x=0;x<490;x++){let b=ge(0,tn),S=v*au(ge(.05,1.16)),E=g+S*N(b),C=p+S*he(b),w=Ui(E,C),M=ge(.25,2.5);if(w<2)s.push([E,w-.64,C,M,M*.72,M*.89,5525862,b,x,.16]);else if(x%4===0&&Xe(E)>7){let T=ge(.65,1.6);if(g===-138&&x%16===0)h.push([E,w,C,T]);else{l.push([E,w+T,C,.2*T,4*T,.2*T,4796472]);for(let R=0;R<21;R++){let D=R*2.4,U=T*(1.25-R*.043);n.push([E+U*.72*he(D),w+(1.8+R*.18)*T,C+U*.72*N(D),U*.54,T*.63,U*.86,[2050373,2973782,4421993][R%3],.54,-D+Me/2,.12])}for(let R=0;R<4;R++)a.push([E,w+(2.1+R)*T,C,(1.7-.29*R)*T,3*T,(1.7-.29*R)*T,[1326915,2512470,3699301,6456919][R]])}}else if(w>2)for(let T=0;T<7;T++)c.push([E+ge(-.8,.8),w+ge(.01,.26),C+ge(-.8,.8),.13,.17,.12,x%3?16760675:16774349])}cu($,Ui,(g,p)=>Ui(g,p)>1,19e3),Zi($,h,[15234958,15115463,10970784]);for(let g=0;g<12;g++){let p=25,v=-29-g*16,_=32+g*.68;if(!(g===5||g===8)&&(i.push({x:p,z:v,w:2.5,d:2,top:_+.75}),r.push([p,_/2-3,v,5,_+6,4,5589080],[p,_,v,6,1.5,6,11565651]),![4,7,11].includes(g))){i.push({x:p,z:v-8,w:2.5,d:8.05,top:_+1.6,low:_-.2});for(let x=0;x<18;x++){let b=Me*(x+.5)/18;r.push([p,_-9+8*N(b),v-8+8*he(b),4.6,2.1,1.48,x%3?9857105:15121026,-b+Me/2])}r.push([p,_+1,v-8,5,1.2,16.1,4734033]),o.push([p-2.52,_+1,v-8,.12,.16,16,16761959])}}for(let g=0;g<24;g++){let p=g*2.4,v=ge(12,41),_=106+N(p)*v,x=-68+he(p)*v,b=Ui(_,x),S=ge(4,10);i.push({x:_,z:x,w:2.5,d:2.5,top:b+S+.35}),r.push([_,b+S/2-3,x,5,S+6,5,11950915],[_,b+S,x,6,.65,6,4467269]),a.push([_,b+S+2,x,4,4,4,5321809]);for(let E=0;E<3;E++)for(let C of[-1,1])o.push([_+C*1.22,b+S-1.5-E*2,x+2.52,.68,1.1,.09,16763749])}let f=se($,-55,Ui(-55,-105),-105);B(f,new wn(2.3,4,16,18),15520940,0,6,0),B(f,Ht,10371138,0,16,0,3.7,5,3.7);let d=se(f,0,12,3.5);for(let g=0;g<4;g++){let p=se(d);p.rotation.z=g*Me/2,Ee(p,4667202,0,5,0,.27,10,.3),Ee(p,16768430,1,6,0,1.8,7,.1);for(let v=3;v<10;v++)Ee(p,8538417,1,v,.1,2,.11,.1)}let m=se($,84,Ui(84,143)+9,143);for(let g=0;g<7;g++)ot(m,0,0,0,8+g*.2,16759651).rotation.y=g*.46;for(let g of[-1,1])for(let p=0;p<5;p++){let v=g*(13+p*4),_=60-p*9;r.push([v,_/2,-242,4,_,9,2699848]),a.push([v,_+5,-242,3,12,4,14460774])}let y=se($,0,56,-246);B(y,we,1445671,0,0,0,19,19,3,!0);for(let g=0;g<5;g++)ot(y,0,0,0,19+g*.8,16759656).rotation.x=.06*g;for(let g=0;g<70;g++){let p=g*tn/70;Ee(y,16766360,25*N(p),25*he(p),0,.14,g%5?2:7,.2,!0).rotation.z=-p}return ke($,new wn(.13,1,2,7),u,!1),ke($,Tt,n,!1),ke($,Tt,s,!1),yr(ke($,Nt,r),1,1.5,2,.065),ke($,Ht,a),ke($,Ye,l),ke($,Tt,c,!1),ke($,Nt,o,!1,new At),g=>{d.rotation.z=g*.47,m.rotation.y=g*.34,y.rotation.z=g*.06}}function i1(){let i=[],e=n1(i),t=zn(),n=zn(!0),s=ue(),r=Q=>{let[me,j]=ra[Q];return ue(me,Ui(me,j),j)},o=r(5);n.position.copy(o),n.rotation.y=Me;let a=re.rescues??=[],l=new Set(re.caught||[]),c=!1,h=0,u=null,f=!1,d=l.size;L.copy(r(0)),wt=-.065,Z("#chapter").textContent="The drowned coast";let m=new Zr([[-10,15,-13],[-68,37,-96],[-153,68,-184],[0,75,-224],[92,58,-80],[164,45,32],[70,51,141],[-125,36,48]].map(Q=>ue(...Q)),!0),y=xc($,yo[4].colors,!0);y.scale.setScalar(3.2);let g=!1,p=0,v=!1;function _(){it||f||g||L.distanceTo(y.position)>46||(g=!0,c=!1,v=!1,s.set(0,0,0),nt(26),ut("Space to jump off and fly"))}let x=_n(y,"Ride the sky ray",_,2.9,52),b=[-1,1].map(Q=>{let me=se(t,0,1.48,0);for(let j=0;j<16;j++){let Pe=j/15,Ue=B(me,we,j%3?16771770:8452095,Q*(.32+Pe*3.1),.8*N(Pe*2.55),.5+.3*Pe,.163,.105,1.36-.74*Pe,!0);Ue.rotation.y=Q*(.08+.56*Pe)}return me}),S=[["Neri","The wind tore my letters out of my hands. Will you catch them?","One envelope has your name on it. Ivo paid for two tickets."],["Sol","The fire took our roofs. I can still hear the swifts under the tiles.","Three small hearts beat inside your coat. Ivo opened the cages before the fire."],["Ona","I planted a tree for each of my daughters. Follow the blooms to find them.","They\u2019re taller than I am now. Tell Ivo I kept his scarf."],["Tavi","My constellations drifted out to sea. Bring me the brightest three.","I watched your brother turn the ferry around. He was looking for you."]],E=S.map(([Q,me,j],Pe)=>{let Ue=r(Pe+1),ee=zn();ee.position.copy(Ue);let ae=se($,Ue.x,Ue.y+4,Ue.z);B(ae,we,16762726,0,0,0,.64,1,.64,!0),ot(ae,0,0,0,1.55,16766327);let Ce=Array.from({length:3},(Fe,rt)=>{let kt=se();kt.name="voice";let F=[16772012,10354175,16746685,16768084][Pe];B(kt,we,F,0,0,0,.43,.43,.43,!0);for(let Dt of[-1,1])B(kt,we,F,Dt*.72,0,0,.87,.09,.37,!0);return kt}),Je=_n(ee,"Hear "+Q,()=>{it||L.distanceTo(Ue)>17||(v=!1,u=Pe,d=0,l.clear(),re.caught=[],re.focus=Pe,Ot(),Xt(Q,me,Ue.clone().add(ue(0,1.7,0)),5,4))},3,24);return{origin:Ue,host:ee,lamp:ae,motes:Ce,mark:Je,name:Q,finish:j}});Number.isInteger(re.focus)&&!a.includes(re.focus)&&(u=re.focus);let C=_n(n,"Talk to Ivo",()=>{it||L.distanceTo(o)>18||(f=!0,Xt("Ivo",a.length===4?"Every light is back. We can leave the gate open for whoever comes next.":"I stayed so the others could cross. Will you stay with me, or take me home?",o.clone().add(ue(0,1.5,0)),5,4))},3,26);function w(Q){f&&(f=!1,re.fate=Q,Ot(),Xt("The last ferry",Q==="stay"?"We light two lanterns on the pier. In the dark, a third answers.":a.length===4?"The ferry is full of familiar voices. For the first time in years, my brother sleeps.":"Ivo steps aboard. For miles we hear the wind calling out the names of those still lost.",n.position.clone(),7,10))}let M=bt("Keep the lighthouse",()=>w("stay")),T=bt("Sail together",()=>w("sail")),R=bt("Keep exploring",()=>f=!1),D=o;function U(){v=u!==null,!g&&V()}function V(){let Q=D.clone().sub(L);$e=Math.atan2(-Q.x,-Q.z),wt=xt(Math.atan2(Q.y,Math.hypot(Q.x,Q.z))-.065,-.7,.55)}let G=bt("Face call",U);fs=Q=>{Q==="KeyF"&&U()};function K(){g&&(g=!1,L.y+=3,s.set(0,0,0)),c=!c,s.y=c?9:-5,nt(c?24:12)}Fn=()=>"<p>Find Ivo beneath the eclipse. You can fly straight to him or help the islanders first. Return to him whenever you like.</p><p>Spread your wings and move forward. Look up to climb or down to dive. Fold your wings to land. Skim the sea on foot. Select Face call to track a flying light as you move. Drag to steer freely. Click the passing sky ray for a ride. Jump off above any island.</p>"+S.map(([Q,,me],j)=>"<h3>"+ra[j+1][4]+"</h3><p>"+Q+". "+(a.includes(j)?me:"Listen for a call near the lantern.")+"</p>").join("")+(re.fate?"<p>"+(re.fate==="stay"?"You keep the lighthouse with Ivo.":"Ivo sails with you.")+"</p>":"");let O=Array.from({length:36},()=>B($,Tt,16768929,0,0,0,.08,.08,.08,!0)),X=ue(),oe=l1();Zn=Q=>{let me=Pt;if(e(me),oe(Q,g||f)){G.hidden=!0,x.enabled=!1,C.enabled=!1,M.hidden=R.hidden=T.hidden=!0;for(let Te of E)Te.mark.enabled=!1;c=!1,v=!1,s.set(0,0,0),t.position.copy(L).add(ue(0,0,-2).applyAxisAngle(ue(0,1,0),$e)),t.rotation.set(0,$e,0),t.tick(me,!1);for(let Te of[...b,...O])Te.visible=!1;return}for(let Te of b)Te.visible=!0;(g||p>0||L.lengthSq()>245)&&(p=(p+Q/82)%1),y.position.copy(m.getPointAt(p));let j=m.getTangentAt(p);y.rotation.y=Math.atan2(-j.x,-j.z),y.flap(me*.55,!1,.2),y.rotation.z=.08*N(me*.7),x.enabled=!g&&!f&&L.distanceTo(y.position)<46,v&&u!==null&&!Tn&&Xe(Oi)+Xe(ki)<.005?V():(Tn||Xe(Oi)+Xe(ki)>.005)&&(v=!1),g&&($e=y.rotation.y,wt=-.24);let Pe=g?ue():ds(),Ue=Pe.lengthSq()>.01,ee=Kt.ShiftLeft||Kt.ShiftRight;f&&Ue&&(f=!1);let ae=(Te,Se)=>_t(.08,Ui(Te,Se)),Ce=c?ee?41:23:ae(L.x,L.z)<.2?16:ee?12:7;X.set(-N($e),0,-he($e));let Je=c?Pe.dot(X)*N(wt+.065)*Ce:0;s.x=hn(s.x,Pe.x*Ce,1-on(-Q*8)),s.z=hn(s.z,Pe.z*Ce,1-on(-Q*8)),s.y=c?hn(s.y,Je,1-on(-Q*3)):_t(-36,s.y-Q*32),L.addScaledVector(s,Q),L.x=xt(L.x,-277,277),L.z=xt(L.z,-277,277);let Fe=ae(L.x,L.z);if(!g)for(let Te of i){let Se=L.x-Te.x,Be=L.z-Te.z,at=Te.w+.35-Xe(Se),ze=Te.d+.35-Xe(Be);at<=0||ze<=0||L.y+2<(Te.low??-1/0)||(L.y-s.y*Q>=Te.top-1.1?Fe=_t(Fe,Te.top):at<ze?(L.x+=Math.sign(Se||1)*at,s.x=0):(L.z+=Math.sign(Be||1)*ze,s.z=0))}if(L.y<Fe+(c?2.2:0)&&(L.y=Fe+(c?2.2:0),s.y=_t(s.y,0)),L.y=ln(L.y,126),g&&(L.copy(y.position),L.y+=1.32,s.set(0,0,0),t.rotation.y=$e),t.position.copy(L),t.tick(me,Ue&&!c),Ue){let Te=Math.atan2(-Pe.x,-Pe.z)-t.rotation.y;t.rotation.y+=Math.atan2(N(Te),he(Te))*(1-on(-Q*12))}t.rotation.x=hn(t.rotation.x,c&&Ue?-.62:0,1-on(-Q*7)),t.rotation.z=hn(t.rotation.z,c?.35*(Pe.z*N($e)-Pe.x*he($e)):0,1-on(-Q*6)),h=hn(h,c?1:.001,1-on(-Q*8)),b.forEach((Te,Se)=>{Te.scale.setScalar(h),Te.rotation.z=(Se?1:-1)*N(me*5)*.28}),O.forEach((Te,Se)=>{let Be=Se<2?L:O[Se-2].position;Se<2?Te.position.copy(t.localToWorld(ue((Se?1:-1)*h*3.1,1.5,.6))):Te.position.lerp(Be,1-on(-Q*22)),Te.visible=Ue&&(c||Fe<.2),Te.scale.setScalar((1-Se/36)*.16)}),$t.target.position.copy(L),$t.target.updateMatrixWorld(),$t.position.copy(L).add(ue(45,38,-65)),Zt.material.uniforms.night.value=.18+.13*N(me*.017),re.fate==="stay"?(Zt.material.uniforms.night.value=.72,$t.intensity=1.6):$t.intensity=3.15,re.fate==="sail"?(n.position.lerp(L.clone().add(ue(2,0,1)),1-on(-Q*3)),n.rotation.y=t.rotation.y):n.position.copy(o),n.tick(me,re.fate==="sail"&&Ue),n.wave(me,re.fate!=="sail"),C.enabled=!g&&!f&&L.distanceTo(o)<18;let rt=C.enabled?C:null,kt=1/0;D=o;for(let[Te,Se]of E.entries()){let Be=L.distanceTo(Se.origin),at=a.includes(Te),ze=u===Te;Se.host.tick(me,!1),Se.host.wave(me,!at),Se.host.rotation.y=Math.atan2(Se.origin.x-L.x,Se.origin.z-L.z),Se.lamp.rotation.y=me,Se.lamp.position.y=Se.origin.y+4+.35*N(me*2),Se.lamp.visible=!at,Se.mark.enabled=!g&&!at&&!ze&&Be<17,Se.mark.enabled&&(rt=Se.mark),!at&&u===null&&Be<kt&&(D=Se.origin,kt=Be),Se.motes.forEach((st,Lt)=>{if(st.visible=ze&&!l.has(Lt),!st.visible)return;let _e=Lt*2.1+me*[.17,.38,.13,.24][Te],I=[21,31,17,46][Te]+Lt*3;st.position.copy(Se.origin).add(ue(I*he(_e),[6,13,3,22][Te]+Lt*2+N(_e*3)*2,I*N(_e))),st.rotation.y=-_e,st.rotation.z=N(me*7)*.26,!g&&L.distanceTo(st.position)<6&&(v=!1,st.visible=!1,l.add(Lt),d=l.size,re.caught=[...l],Ot(),nt(21+d*4),d===3?(a.push(Te),u=null,delete re.focus,delete re.caught,Ot(),Xt(Se.name,Se.finish,Se.origin,5,7)):ut(d+" of 3 voices"))})}if(u!==null){let Te=E[u];D=Te.motes.find(Se=>Se.visible)?.position||Te.origin}u===null&&L.distanceTo(o)<45&&(D=o);let F=ra.find(([Te,Se,Be])=>Math.hypot(Te-L.x,Se-L.z)<Be);an(F?.[4]||"The open sea"),zt(g?"Jump off above any island. Your wings open automatically.":f?"What do we do now?":rt?rt.el.textContent:u!==null?"Fly through the lights for "+E[u].name+".  "+d+" of 3":re.fate?"Explore the coast.":a.length===4?"Return to Ivo beneath the eclipse.":"Find Ivo beneath the eclipse or follow a call."),jt(f?"":Ni(D)+"    "+a.length+" of 4 stories"),M.hidden=T.hidden=R.hidden=!f,G.hidden=f||g,Vn(g?"Jump off":f?"":rt?rt.el.textContent:c?"Fold wings":"Spread wings",rt?rt.fn:K);let Dt=(g?19:c?10:6)*xr;Ie.position.copy(L).addScaledVector(X,-Dt*he(wt)),Ie.position.y+=2.3-Dt*N(wt),Ie.position.y=_t(Ie.position.y,ae(Ie.position.x,Ie.position.z)+1.12),Ie.lookAt(L.clone().add(ue(0,1.5,0)))}}function fa(i,e){let t=Fn;Fn=()=>"<h3>"+i+"</h3><p>"+e()+"</p>"+(t?.()||"")}function Yi(i,e,t,n,s){let r=new Es(e,n,7,120),o=B(i,r,s,0,t,0);return o.rotation.x=Me/2,o}function s1(i){let s=[[0,"Read the timetable","An extra stop is pencilled in. \u2018Mara, age eight. Wait by the pump in Rain garden.\u2019"],[1,"Prime the pump","Water rushes under the table. Across the glass, a wheel starts turning in Glass winter."],[2,"Turn the heater on","A mitten thaws on the rail. The name inside it is mine. Find the engine in Ember city."],[3,"Start the engine","Grandfather drove this train every winter. I used to think the noise was thunder. Go back to the observatory."],[0,"Ring the station bell","He steps off with a paper bag. \u2018Plums,\u2019 he says. \u2018You always ate the red ones first.\u2019"]],r=re.rail||0,o=se(),a=[],l=[],c=[],h=[];for(let M=0;M<220;M++){let T=M*tn/220;l.push([11*N(T),.07,11*he(T),.21,.12,1.53,5319736,0,T])}ke(o,Nt,l,!1);for(let M of[10.57,11.43])a.push(Yi(o,M,.18,.065,14393939));let u=Ct(5,M=>{let T=se(o),R=se(T,0,.51,11);Ee(R,5319736,0,.13,0,2.57,.29,1.3);for(let D of[-1,1])for(let U of[-.83,.83])B(R,Ye,2105399,U,-.015,.51*D,.29,.11,.29).rotation.x=Me/2,B(R,Ye,14393939,U,-.015,.58*D,.16,.05,.16).rotation.x=Me/2;if(M===0)B(R,Ye,1466724,.22,.8,0,.5,1.9,.5).rotation.z=Me/2,B(R,Ye,2105399,.82,1.42,0,.17,.8,.17),B(R,Ye,14393939,.82,1.84,0,.24,.12,.24),Ee(R,9516586,-.78,1,0,.92,1.48,1.19),B(R,we,16772250,1.21,.84,0,.18,.18,.18,!0);else{Ee(R,1264211,0,.92,0,2.38,1.4,1.18);for(let D of[-1,1])for(let U of[-.81,-.27,.27,.81])Ee(R,16766085,U,1.12,D*.6,.39,.56,.04,!0)}return Ee(R,14393939,M?0:-.78,1.76,0,M?2.54:1.22,.13,1.38),T}),f=Ct(14,()=>B(o,we,new At({color:16772305,transparent:!0,depthWrite:!1}))),d=zn(!0);i[0].add(d),d.position.set(-1.55,0,1.4),d.rotation.y=Me;let m=se(d,.49,.69,-.25);Ee(m,14064981,0,0,0,.38,.47,.28);for(let M=0;M<5;M++)B(m,we,M%2?9578308:11807533,.119*N(M*2.4),.24+.027*M,.07*he(M*2.4),.085);B(d,we,12760484,0,1.76,-.208,.198,.17,.126);for(let M of[-1,1]){let T=B(d,new Es(.088,.012,5,16),12098912,M*.11,1.97,-.267);T.rotation.y=-M*.24}for(let M=0;M<24;M++){let T=M*tn/24,R=15.6*N(T),D=15.6*he(T);for(let U=0;U<3;U++){c.push([R,2.2+4*U,D,.41,4.1,.41,2105399,0,T],[R,4.1+4*U,D,.74,.21,.74,14393939,0,T]);for(let V=0;V<9;V++){let G=(M+V/9)*tn/24;c.push([15.6*N(G),3.68+4*U+1.41*N(Me*V/9),15.6*he(G),.54,.27,.39,5319736,0,G,Math.atan(-he(Me*V/9))])}}h.push([R,6.9,D,.27,1.6,.27,16763506])}ke(i[0],Nt,c),ke(i[0],Ye,h,!1,new At);let y=se(i[0],0,7.3,-12.6);for(let M=0;M<4;M++)ot(y,0,0,-M*.11,3.72+M*.15,15185525);let g=[];for(let M=0;M<60;M++){let T=tn*M/60;g.push([3.42*N(T),3.42*he(T),0,.07,M%5?.18:.55,.08,16767622,0,0,-T])}ke(y,Nt,g,!1,new At);let p=se(y);Ee(p,14393939,0,1.4,.1,.12,3.8,.12);for(let[M,T]of i.entries()){let R=[],D=[];for(let U=0;U<120;U++){let V=U*tn/120;R.push([7.6*N(V),0,7.6*he(V),.38,.055,4.55,[5782083,8609857,6656677,6438206,5325683][M],0,V]),D.push([9.55*N(V),.06,9.55*he(V),.06,.06,.06,14393939])}ke(T,Nt,R,!1),ke(T,we,D,!1);for(let U of[5.28,9.91,12.34])Yi(T,U,.06,.05,14393939)}let v=[1,2,3,4].map(M=>{let T=new dn,R=[];for(let U=0;U<1350;U++)R.push(ge(-16,16),ge(0,15),ge(-16,16));T.setAttribute("position",new Vt(R,3));let D=new ws(T,new rs({color:[0,8711423,16777215,16750899,11522559][M],size:[0,.038,.082,.06,.04][M]}));return D.material.transparent=!0,Sc(D.material),i[M].add(D),T.attributes.position}),_=i.map((M,T)=>{let R=se(M,-4.25,0,.25);if(B(R,Ye,2105399,0,.61,0,.61,1.22,.61),Yi(R,.61,1.2,.066,14393939),T===0){Ee(R,5319736,0,1.72,0,1.48,.98,.16);for(let D=0;D<5;D++)Ee(R,16767645,-.09,1.39+D*.16,.1,.84+.31*N(D*7),.048,.032,!0)}else T===1?(B(R,Ye,2646101,0,1.65,0,.24,1,.24),Ee(R,14393939,.24,2.16,0,.98,.08,.16).rotation.z=.22):T===2?B(R,Ht,11723258,0,2,0,.59,1.88,.59):B(R,we,14393939,0,1.72,0,.4);return _n(R,"",()=>{if(it||!s[r]||s[r][0]!==T)return;let[,D,U]=s[r++];re.rail=r,Ot(),d.visible=r===5,Xt(D,U,r===5?d.position.clone().add(ue(0,1,0)):R.position.clone().add(ue(0,1,0)),6,2.4)},1.17,18)}),x=se(i[2],0,4,-9);for(let M=0;M<14;M++)Ee(x,14393939,0,0,0,.13,6.3,.3).rotation.z=M*Me/14;ot(x,0,0,0,3.18,7794687);let b=Me/2,S=!1,E=0,C=bt("Ride the train",()=>{nt(19,1.5),nt(26,1.6),S=!S,S?(wt=-.22,$e=b-.257,ut("Drag to look around. Walk to leave the train.")):(L.set(0,2.65,6.2),$e=wt=0)}),w=bt("Face portals",()=>{L.set(0,2.65,6.2),$e=wt=0});return fa("The plum train",()=>r===5?"Grandfather made it home with the plums. I can still ride his train.":s[r][1]+" in "+["the observatory","Rain garden","Glass winter","Ember city"][s[r][0]]+". Look left of the portals."),(M,T,R)=>{(R||T!==E||ds().lengthSq()>.001)&&(S=!1),E=T,C.hidden=r<4||!!R;let D=S?"Leave train":"Ride the train";if(C.textContent!==D&&(C.textContent=D),w.hidden=S||!!R||L.distanceTo(ue(0,2.65,6.2))<2&&Xe($e)<.7,p.rotation.z=-Pt*.23,d.visible=r===5,d.tick(Pt,!1),d.wave(Pt,!0),r>=2&&(x.rotation.z+=M*.63),x.position.y=r>=3?7:4,_.forEach((U,V)=>{U.enabled=!R&&V===T&&s[r]?.[0]===V,U.enabled&&U.el.textContent!==s[r][1]&&(U.el.textContent=s[r][1])}),T){let U=v[T-1];for(let V=0;V<U.count;V++)U.setY(V,(U.getY(V)+15+M*[0,-6,-1.4,1.16,.4][T])%15);U.needsUpdate=!0}return r>=4&&(b+=M*.38),S&&(L.set(11*N(b-.257),3.24,11*he(b-.257)),$e+=M*.38),u.forEach((U,V)=>U.rotation.y=b-V*.257),f.forEach((U,V)=>{U.visible=r>=4;let G=(Pt*.64+V/14)%1,K=b+.073-G*.42;U.position.set(11*N(K),2.38+G*3.78,11*he(K)),U.scale.setScalar(.17+.68*G),U.material.opacity=.45*(1-G)}),S}}function bd(i,e){let t=se(i);for(let r of[-1,1])B(t,we,6371884,r*.49,.24,0,.34,.38,2.13),Ee(t,14587981,r*.68,.46,0,.08,.09,3.05);Ee(t,10315829,0,.28,0,1.28,.18,3.29),B(t,Ye,4666170,0,2.04,0,.056,4,.056);let n=new ei(1,1,8,10),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r)+.5,a=s.getY(r)+.5;s.setXYZ(r,(o-.5)*(2.64-1.96*a),.86+2.83*a,.06-.62*N(o*Me)*N(a*Me))}return n.computeVertexNormals(),B(t,n,new Xn({side:Dn,color:e})),Ee(t,16734519,.38,3.97,0,.82,.18,.03),B(t,we,16768634,0,.72,-1.42,.13,.21,.13,!0),t}function r1(i,e){let t=se($,5,2.8,20),n=8,s=21,r=i(n,s),o=6500137;for(let y of[-1,1]){let g=Yi(t,3.1,0,.145,o);g.rotation.set(0,Me/2,0),g.position.x=y*.78,Ee($,o,5+y*1.04,1,20,.29,5,.32)}for(let y=0;y<20;y++){let g=se(t);g.rotation.x=tn*y/20,Ee(g,12416315,0,3.12,0,1.93,.17,.82),Ee(g,o,0,1.57,0,.18,3.21,.16)}B(t,Ye,9328194,0,0,0,.24,3.25,.24).rotation.z=Me/2;let a=se($,n+2,r,s);for(let y=0;y<16;y++)Ee(a,y%2?9789509:7620146,0,.3*y-1,0,4.5,.28,3);for(let y of[-1,1]){Ee(a,2639185,y*1.29,4,0,3.14,.2,4.13).rotation.z=-y*.48;for(let g=0;g<3;g++)Ee(a,16764533,y*1.25,.94+g*.45,1.53,.92,.34,.09,!0)}Ee(a,o,0,1,1.6,1,2.36,.14);let l=zn(!0);l.position.set(7.1,i(7.1,24),24);let c=Ct(5,y=>bd($,[15757622,16308369,2602939,16613722,3303566][y])),h=1,u=_n(l,"Meet Nara",()=>{re.sluice||(re.sluice="asked",Ot()),Xt("Nara, the miller","I counted five roofs under the flood. My children sleep in one of them. Where should I cut the spillway? Look in the Dune sea.",l.position.clone(),6,3)},2.7,20),f=[-1,1].map((y,g)=>{let p=se($,5+y*4,i(5+y*4,19),19);return Ee(p,o,0,1,0,.16,2,.16),Ee(p,16037465,y*.4,1.77,0,.87,.49,.1,!0),_n(p,g?"Flood the fields":"Flood the square",()=>{h||re.sluice!=="asked"||(re.sluice=g?"fields":"square",Ot(),Xt("The first cut",g?"She breaks the bank with a spade. The city keeps its school. Her family loses its harvest. Move time to the Inland sea.":"She puts the spade in my hands. At dawn we turn the market into a harbour. Move time to the Inland sea.",p.position.clone(),5,3))},2.6,29)}),d=0,m=_n(c[0],"Read the sail",()=>{re.sail=!0,Ot(),Xt("Five roofs",re.sluice==="square"?"The children drew windows on their sails. Five boats head for the floating market.":"The teacher sewed five names into the sail. Every child made it to school.",c[0].position.clone(),5,4)},4.55,70);return fa("Five roofs",()=>re.sail?"I found the five names on the sail.":re.sluice?re.sluice==="asked"?"Go to the Dune sea. Select which bank to cut by the wheel.":"Look for the orange sail in the Inland sea. You flooded the "+re.sluice+".":"Look for the miller on the right as you leave the hill in the Sun dynasty."),(y,g)=>{h=Math.round(g);let p=["fields","square"].includes(re.sluice);u.enabled=l.visible=h===1&&!p,l.tick(Pt,!1),l.wave(Pt,!0),l.rotation.y=Math.atan2(l.position.x-L.x,l.position.z-L.z),f.forEach(v=>v.enabled=v.obj.visible=h===0&&re.sluice==="asked"),t.rotation.x+=y*(p?1.85:.24)*It(.35,1,g),a.visible=h===1,d+=y*.18,c.forEach((v,_)=>{v.visible=p&&h===3;let x=d+_*1.25;v.position.set((re.sluice==="square"?0:11)+9*N(x),e.position.y+.13*N(2*x),5+11*he(x)),v.rotation.y=x-Me/2,v.rotation.z=.067*N(x*4)}),m.enabled=c[0].visible&&!re.sail}}function o1(i,e,t){let s=se();B(s,Ye,15259327,0,0,0,.62,3.12,.62).rotation.z=Me/2;for(let m of[-1,1]){B(s,we,2371147,m*1.48,0,0,.64,.61,.61);for(let y=0;y<6;y++)Ee(s,2642313,0,.07,m*(.97+y*.5),2.6,.14,.46);Ee(s,10870015,0,.19,m*2.12,.08,.09,3.1,!0)}let r=B(s,we,16744002,0,.73,0,.2,.2,.2,!0),o=new qr(new dn().setFromPoints([ue(),ue()]),new js({color:16759649}));o.frustumCulled=!1,$.add(o);let a=i.map((m,y)=>{let g=se(m),p=e[y][3];g.position.set(0,p,0);let v=[],_=[];for(let S=0;S<26;S++){let E=S*2.4,C=3.6+2.72*N(S*2.6)**2,w=C*he(E),M=C*N(E);if(M>1&&Xe(w)<2||M<0&&Xe(w)<2)continue;let T=1.16+.8*N(S*7);v.push([w,T*.5-1,M,1.41,T+2,1.19,11709610,0,-E],[w,T,M,1.52,.19,1.37,2371147,0,-E]),_.push([w,T-.35,M,1.44,.12,1.22,9497343,0,-E])}u1(g,v),yr(ke(g,Nt,v),2,1,1,.045),ke(g,Nt,_,!1,new At);let x=se(g,3,.2,-2);B(x,Ye,2371147,0,1.62,0,.1,5,.1);let b=se(x,0,4,0);return B(b,new Li(1.42,20,10,0,tn,1.9,1.24),new Xn({color:15789793,side:Dn})).rotation.x=-.84,B(b,we,16746339,0,.5,-.54,.15,.15,.15,!0),b}),l=0,c=!1,h=re.pilot||0,u=0,f=bt("Hail the shuttle",()=>{if(!(c||it)){if(!h){h=re.pilot=1,Ot(),Xt("Pilot Aru","My daughter is on Jade. If I try to land, the cabin splits. Catch my line as I pass overhead.",s.position.clone(),5,2);return}if(h===1){if(s.position.distanceTo(L)>13)return ut("Wait until the shuttle is within 13 metres.");h=re.pilot=2,Ot(),ut("Line caught. Fall to Jade.")}else{if(h===2&&l!==2)return t(2);if(h===3&&l!==0)return t(0);h===2&&l===2?(h=re.pilot=3,Ot(),Xt("Aru","She knows that scratch on the hull. She put it there with her first bicycle. Take us home.",s.position.clone(),5,2)):h===3&&l===0&&(h=re.pilot=4,Ot(),Xt("Landing lights","Every apartment goes dark. A moment later, a little row of bicycle lamps flickers along the runway.",i[0].position.clone().add(ue(0,14,0)),6,3))}}}),d=Ct(16,m=>B(i[0],we,16765812,m%2?1:-1,12.12,3-Math.floor(m/2)*.68,.075,.075,.075,!0));return fa("Aru\u2019s last run",()=>["Hail the passing shuttle.","Stand near the north colony. Catch the shuttle within 13 metres.","Take the shuttle to Jade. Open the airlock.","Return to Home and release the tow.","Two bicycles lean against the old hangar."][h]),(m,y,g)=>{l=y,c=!!g,a.forEach((x,b)=>x.rotation.y=Pt*.69+b),u+=m*.52;let p=i[l].position,v=e[l][3]+4;if(h<2)s.position.copy(p).add(ue(v*N(u),v*he(u),-2.3)),s.rotation.z=-u;else if(h<4){let x=L.clone().add(ue(3,1.2,-6).applyQuaternion(Ie.quaternion));s.position.lerp(x,1-on(-m*4)),s.quaternion.slerp(Ie.quaternion,1-on(-m*3))}else s.position.set(0,.81,23.6),s.rotation.set(0,0,0);if(o.visible=h===2||h===3,o.visible){let x=L.clone().add(ue(.37,-.42,-.72).applyQuaternion(Ie.quaternion)),b=o.geometry.attributes.position;b.setXYZ(0,x.x,x.y,x.z),b.setXYZ(1,s.position.x,s.position.y,s.position.z),b.needsUpdate=!0}r.visible=N(Pt*8)>0,d.forEach((x,b)=>x.visible=h===4&&N(b*.6-Pt*3)>-.6),f.hidden=c||h===4;let _=["Hail the shuttle","Catch line   "+Math.round(s.position.distanceTo(L))+" m",l===2?"Open airlock":"Tow to Jade",l===0?"Release tow":"Return home"][h];_&&f.textContent!==_&&(f.textContent=_)}}function a1(i){let e=(p,v)=>ue(p,i(p,v),v),t=e(-39,-46),n=e(-6,-5),s=go(1),r=go(1);s.scale.multiplyScalar(.52),r.position.copy(t);let o=se($,...t.toArray()),a=[],l=[],c=[];for(let p=0;p<70;p++){let v=Me*(p%14)/13,_=Math.floor(p/14);a.push([3*he(v),3.4*N(v)-.4,-_,1.03,.89,.87,4866377,v,_,.1]),p%14>1&&p%14<12&&l.push([3.1*he(v),3.72*N(v),-_,.94,.68,.84,6918219,v,_])}for(let p=0;p<180;p++){let v=p*2.4,_=3.6+2*N(p*3.87),x=_*he(v),b=_*N(v)+2;c.push([x,i(t.x+x,t.z+b)-t.y+.19,b,.19,.12,.19,p%2?16742450:16769948])}ke(o,Tt,a),ke(o,we,l),ke(o,we,c,!1,new At);let h=Us(85,16766845,.08);h.position.copy(t),h.scale.setScalar(.085);let u=Ct(50,p=>{let v=p/50,_=hn(n.x,t.x,v)+N(v*tn)*5,x=hn(n.z,t.z,v);return B($,we,9764844,_,i(_,x)+.35,x,.081,.092,.18,!0)}),f=re.cub||0,d=0;s.position.copy(f===2?t:f===1?L:n);let m=_n(s,"Call the cub",()=>{if(!(it||f!==0)){if(f===0&&d!==1){ut("The cub shies away. Inhabit a fox and call again.");return}f=re.cub=1,Ot(),nt(32,1),nt(39,1),Xt("A borrowed voice","My sister taught this cub our breakfast whistle. He answers twice. Lead him along the green tracks as a fox.",s.position.clone(),6,2)}},1.66,21);m.el.classList.add("bell");let y=bt("Face den",()=>{if(!f){$e=Math.atan2(L.x-s.position.x,L.z-s.position.z),wt=-.19,m.fn();return}$e=Math.atan2(L.x-t.x,L.z-t.z),wt=-.18}),g=_n(r,"Untie the ribbon",()=>{f!==1||it||s.position.distanceTo(t)>8||(f=re.cub=2,Ot(),Xt("The lining","Inside the ribbon is a hand drawn map of every house we ever lived in. The last house has four paws.",t.clone(),6,3))},2.4,17);return g.el.classList.add("bell"),fa("Breakfast whistle",()=>["A cub waits west of Ribbon grass. Call it as a fox.","Stay in fox form to lead the cub. Follow the green tracks to the den and check the mother\u2019s ribbon.","Two foxes sleep at the den. My sister marked this place as home."][f]),(p,v,_)=>{d=v;let x=Pt;m.enabled=!_&&f===0,y.hidden=!!_||f===2||f===0&&(v!==1||L.distanceTo(s.position)>19);let b=f===0?"Whistle":"Face den";y.textContent!==b&&(y.textContent=b),g.enabled=f===1&&!_&&s.position.distanceTo(t)<8,u.forEach((w,M)=>{w.visible=f===1,w.scale.y=.12+.09*N(x*4-M*.72)}),h.rotation.y=x*.22;let S=f===2?t.clone().add(ue(1.6*he(x),0,1.6*N(x))):f===1?L:n,E=s.position.distanceTo(S),C=E>(f===2?.2:1.8)&&(f===2||v===1&&!_);C&&s.position.lerp(S,ln(1,p*13/_t(E,.01))),s.position.y=i(s.position.x,s.position.z),s.rotation.y=Math.atan2(s.position.x-S.x,s.position.z-S.z),r.rotation.y=Math.atan2(t.x-L.x,t.z-L.z),r.tick(x,!1),s.tick(x,C)}}function l1(){let i=ue(-8,0,-58),e=se($,i.x,0,i.z),t=[],n=[];for(let b=0;b<26;b++){let S=_t(.72,Ui(-8,-58+b)+.18);if(t.push([0,S,b,3.12,.2,.94,b%2?11301700:9789243]),b%3===0)for(let E of[-1,1])n.push([E*1.51,S/2,b,.145,S+2,.145,5256502])}ke(e,Nt,t),ke(e,Ye,n);for(let b of[-1,1])B(e,we,16759107,b*1.5,2.2,0,.26,.46,.26,!0);let s=bd($,15621944);s.scale.setScalar(2.15),s.position.set(-4,0,-59);let r=new Zr([[-4,-59],[10,-67],[17,-98],[0,-132],[-25,-162],[-32,-187]].map(([b,S])=>ue(b,.32,S))),o=zn(!0),a=!1,l=!1,c=re.ferry||0,h=0,u=0,f=0,d=r.getPointAt(1),m=zn();m.position.copy(d).add(ue(3,.38,-4)),m.rotation.y=Me;let y=se($,d.x,0,d.z);for(let b=0;b<14;b++)Ee(y,10049583,3,.54,-b,3.6,.21,.92);for(let b=0;b<5;b++)B(y,Ye,5714737,4.59,.28,-b*3,.17,3,.17);c===2&&(s.position.copy(d),h=1);let g=se($,d.x,0,d.z);B(g,Ye,9712177,0,1,0,.45,3,.45),B(g,we,16771979,0,2.8,0,.46,.5,.46,!0);let p=_n(s,"Take the ferry",()=>{a||it||!p.enabled||(a=!0,u=0,l=!1,c||(Ie.position.copy(s.position).add(ue(8,6,12)),Ie.lookAt(s.position.clone().add(ue(0,2,0))),c=re.ferry=1,Ot(),Xt("The empty seat","The ferryman\u2019s daughter has been waiting since the tide turned. Take her to the yellow buoy south of the gate.",s.position.clone(),6,5)),$e=f,wt=-.32)},8,100),v=Ct(24,()=>B($,we,11856356,0,0,0,.1,.03,.12,!0)),_=bt("Follow channel",()=>{if(a&&(l=!l,l)){let b=1/0;for(let S=0;S<=100;S++){let E=s.position.distanceTo(r.getPointAt(S/100));E<b&&(b=E,h=S/100)}}});function x(){a=l=!1,L.copy(s.position),L.x+=2.7,L.y=1}return fa("The empty seat",()=>c===2?"The ferryman and his daughter are together. The boat is yours.":"Look for the red sail off the ferry landing. Steer with A and D. Use W to sail and S to reverse. Follow channel can steer for you. Press Space to leave."),(b,S)=>{m.tick(Pt,!1),m.wave(Pt,c===2||L.distanceTo(d)<30),S&&(a=!1),p.enabled=!S&&!a&&s.position.distanceTo(L)<93,_.hidden=!a;let E=l?"Take helm":"Follow channel";if(_.textContent!==E&&(_.textContent=E),o.position.copy(c===2?d:s.position).add(c===2?ue(2,.37,0):ue(0,.86,2.12).applyAxisAngle(ue(0,1,0),f)),o.tick(Pt,!1),o.wave(Pt,!a),s.rotation.z=.054*N(Pt*1.7),s.position.y=.22+.15*N(Pt*1.6),g.position.y=.2*he(Pt*2),v.forEach((M,T)=>{if(M.visible=a&&(l||Xe(u)>1),!M.visible)return;let R=(Pt*.69+(T>>1)/12)%1;M.position.set((T%2?1:-1)*(1.2+R*2.3),.14,1.5+R*9).applyAxisAngle(ue(0,1,0),f),M.position.x+=s.position.x,M.position.z+=s.position.z,M.scale.set(.27*(1-R),.048,.42)}),!a)return!1;let C=ds().applyAxisAngle(ue(0,1,0),-$e);if(C.lengthSq()>.04&&(l=!1),l){let T=r.getPointAt(h).sub(s.position);T.y=0,T.length()<2&&(h=xt(h+b*.085)),T.length()>.01&&(f+=Math.atan2(N(Math.atan2(-T.x,-T.z)-f),he(Math.atan2(-T.x,-T.z)-f))*(1-on(-b*5)),s.position.addScaledVector(T,ln(1,b*17/T.length())))}else{f-=C.x*b*1.45,u=hn(u,-C.z*16,1-on(-b*3));let M=s.position.x-b*u*N(f),T=s.position.z-b*u*he(f);Xe(M)<270&&Xe(T)<270&&Ui(M,T)<.2?s.position.set(M,s.position.y,T):u=0}s.rotation.y=f,L.copy(s.position).add(ue(0,1,0)),$e+=Math.atan2(N(f-$e),he(f-$e))*(1-on(-b*5));let w=ue(N($e),.54,he($e));return Ie.position.copy(L).addScaledVector(w,17),Ie.lookAt(L.clone().add(ue(0,2,0))),c===1&&L.distanceTo(d)<5&&(c=re.ferry=2,Ot(),l=!1,o.position.copy(d).add(ue(2,.37,0)),o.rotation.y=0,Xt("The yellow buoy","She pulls a rope from the water. The bell rings far above us. From the gate her father rings back.",d,6,5)),zt(c===2?"The boat is yours.":"Sail to the yellow buoy."),an(l?"Following the channel":"ontouchstart"in document?"Use the stick to steer":"W to sail    A and D to steer"),jt(c===2?"The open sea":Ni(d)),Vn("Leave ferry",x),!0}}var Kh=new Map;function c1(i){if(Kh.has(i))return Kh.get(i);let e=512,t=Os(3425+i),n=new Float32Array(e*e);for(let o=4;o<=e;o*=2){let a=Float32Array.from({length:o*o},()=>t()-.5),l=(c,h)=>a[h%o*o+c%o];for(let c=0;c<e;c++){let h=c*o/e,u=Math.floor(h),f=It(0,1,h-u);for(let d=0;d<e;d++){let m=d*o/e,y=Math.floor(m),g=It(0,1,m-y);n[c*e+d]+=hn(hn(l(y,u),l(y+1,u),g),hn(l(y,u+1),l(y+1,u+1),g),f)*.62/Math.pow(o,.32)}}}for(let o=0;o<2700;o++){let a=Math.floor(t(e)),l=Math.floor(t(e)),c=1+Math.floor(t()**4*9),h=t(tn),u=t(.38)-.09;for(let f=-c;f<=c;f++)for(let d=-c;d<=c;d++){let m=((d*he(h)+f*N(h))**2+((f*he(h)-d*N(h))*1.65)**2)/(c*c);m<1&&(n[(l+f+e)%e*e+(a+d+e)%e]+=u*au(1-m))}}let s=new Uint8Array(n.length*4);for(let o=0;o<n.length;o++){let a=o%e,l=Math.floor(o/e),c=n[o];if(i===1){let u=ln((a+32*(Math.floor(l/32)%2))%64,l%32);c=c*.56+(u<1?-.38:u<2?.14:0)}else if(i===2){let u=ln(a%128,l%128);c=c*.16+(u<2?-.56:u<4?.18:0),a%128>7&&a%128<11&&l%128>7&&l%128<11&&(c=-.4)}let h=xt(196+c*144,30,255);s.set([h,h,h,255],4*o)}let r=new Gr(s,e,e);return r.wrapS=r.wrapT=Fr,r.magFilter=di,r.minFilter=Gi,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,Kh.set(i,r),r}function yr(i,e,t,n,s){let r=i.material;if(typeof window>"u")return;let o=c1(e),a=i.geometry.clone(),l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,l.getX(c)*t,l.getY(c)*n);i.geometry=a,r.map=r.bumpMap=o,r.bumpScale=s,r.color.multiplyScalar(1.18),r.needsUpdate=!0}function h1(i,e){let t=[],n=[],s=[],r=[];for(let a of[-1,1])for(let l=0;l<8;l++){let c=11-2.7*l,h=a*(8.8+.6*N(l)),u=e(h,c);for(let f=0;f<4;f++)t.push([h,u-.8-f*.21,c+f*.16,2+f*.22,1.65,2.6,14855800]);r.push([h-.8*a,u+1.28,c-1,.07,2.93,.07,5322034],[h+.8*a,u+1.28,c+1,.07,2.93,.07,5322034]);for(let f=0;f<9;f++)s.push([h,u+2.62,c-1.15+f*.28,2.63,.065,.29,f%2?16768426:l%3?11285797:2129280,0,0,.14*a]);for(let f=0;f<5;f++)n.push([h-.9*a,u+.32,c+.39*f-.78,.37,.32,.35,[14043160,13150773,4488244][(l+f)%3]])}ke(i,Nt,t),ke(i,Nt,s),ke(i,Ye,r),ke(i,we,n);let o=Ct(6,a=>{let l=zn(a%2===0);return i.add(l),l.scale.setScalar(.86),l});return a=>o.forEach((l,c)=>{let h=.22*a+c*1.92,u=(c%2?1:-1)*(7.11+.46*N(h*2)),f=2+8.3*N(h);l.position.set(u,_t(e(u,f),-.8),f),l.rotation.y=he(h)>0?Me:0,l.tick(a+c,!0)})}function u1(i,e){let t=[],n=[],s=[];for(let r=0;r<e.length;r+=2){let[o,,a,,,,,,l]=e[r],c=e[r+1][1];for(let h of[-1,1])for(let u of[-1,1]){let f=.69*h,d=.58*u;s.push([o+f*he(l)+d*N(l),c*.5-1,a-f*N(l)+d*he(l),.094,c+2.15,.094,14124345,0,l])}n.push([o,c+.17,a,.84,.13,.72,5596786,0,l]);for(let h=0;h<5;h++)n.push([o,c+.25,a-.22+.11*h,.48,.054,.064,1583163]);t.push([o+.4,c+.43,a-.21,.036,.98,.036,15983302])}ke(i,Nt,n),ke(i,Nt,s),ke(i,Ye,t)}function f1(i){let e=Os(1949),t=[],n=[],s=[],r=[],o=[],a=[],l=[],c=[],h=[];for(let m=0;m<31;m++){let y=tn*m/31,g=17.8+e(1.7),p=g*he(y),v=g*N(y),_=5+e(9);for(let b=0;b<6;b++){let S=y+b*2.4,E=p+he(S)*1.78,C=v+N(S)*1.78,w=_*.67+e(2);s.push([p+.82*he(S),w-1.04,v+.82*N(S),.19,3,.19,4601140,0,-S,-.69]),t.push([E,w,C,2.45,1.04,2.37,[2709057,4686673,6918984][b%3],.12,y,.04]);for(let M=0;M<12;M++){let T=M*tn/12,R=M%2?7316545:4417079;for(let D=0;D<6;D++)n.push([E+he(T)*1.85+.18*N(D),w-D*.47,C+N(T)*1.86,.17,.39,.1,R,.24,S,.31])}}for(let b=0;b<6;b++){let S=e(tn),E=e(3),C=_*(b?.14+e(.65):1);r.push([p+he(S)*E,C*.49,v+N(S)*E,.32+e(1.44),C,.5+e(1.2),[5737401,8701417,13560815][b%3],.23*he(S),y,.27*N(S)]),o.push([p+he(S)*E,.18,v+N(S)*E,2.4,1.06,2.7,14216447])}let x=_*.83;c.push([p,x*.5,v,2.9,x,2.84,m%2?10045237:14654816,0,-y],[p+.52,x+1,v,.37,3.5,.34,6436410]),l.push([p,x+1,v,2.45,2.46,2.45,6040900,0,-y+.785]);for(let b=0;b<x-1;b+=1.37)for(let S of[-.78,0,.78])a.push([p-1.47*he(y)-S*N(y),b+.8,v-1.47*N(y)+S*he(y),.07,.81,.37,e()>.31?16762976:4203062,0,-y]);for(let b=0;b<34;b++){let S=e(.14)+.03;h.push([p+e(6)-3,7+N(y*3)*2+e(3),v+e(6)-3,S,S,S,b%2?16308615:9691135])}}ke(i[1],Ye,s),ke(i[1],we,t);let u=ke(i[1],Tt,n,!1);ke(i[2],new wn(.08,1,1,5),r),ke(i[2],we,o),yr(ke(i[3],Nt,c),1,.62,1.77,.075),ke(i[3],new Yr(1,1,4),l),ke(i[3],Nt,a,!1,new At);let f=ke(i[4],we,h,!1,new At),d=[];for(let m of[-1,1]){let y=se(i[1],m*6,0,-4);B(y,Ye,1598835,0,.14,0,2.33,.18,2.33),Yi(y,2.38,.27,.11,11370584);let g=[],p=[];for(let v=0;v<20;v++){let _=v*2.4,x=.7+e(1.3),b=x*he(_),S=x*N(_);if(g.push([b,.26,S,.31,.04,.32,4355144]),v%3===0)for(let E=0;E<7;E++)p.push([b+he(E*.9)*.09,.36,S+N(E*.9)*.09,.055,.13,.08,16756894,.6,-E*.9,.17])}ke(y,Ye,g),ke(y,we,p),d.push(Yi(y,.62,.25,.012,10811887))}return m=>{u.rotation.y=.012*N(m*1.6),f.rotation.y=m*.066,d.forEach((y,g)=>y.scale.setScalar(.04+3.2*((m*.62+g*.4)%1)))}}var Mn=null,oa=[["Dewfall",1,[0,"path"],[4,"low"],[-2,"path"],[-2,"wall"],[3,"jump"]],["The frozen lock",2,[0,"ice"],[-5,"low"],[0,"ice"],[5,"jump"],[1,"wall"]],["Kiln mouth",3,[0,"wall"],[4,"heat"],[0,"low"],[-4,"heat"],[0,"jump"]],["Coal tram",3,[-4,"heat"],[-4,"wall"],[2,"jump"],[5,"heat"],[0,"low"],[-3,"wall"]],["Blue hour",2,[4,"ice"],[0,"jump"],[-5,"ice"],[1,"low"],[-4,"wall"],[2,"ice"]],["Lantern marsh",1,[0,"wind"],[5,"wall"],[0,"low"],[-6,"wind"],[-1,"jump"],[4,"low"]],["The root bridge",1,[-5,"low"],[1,"wind"],[6,"jump"],[2,"wind"],[-4,"low"],[0,"wall"],[5,"jump"]],["Chimney road",3,[-5,"heat"],[0,"wall"],[5,"heat"],[-2,"low"],[4,"heat"],[0,"jump"],[-5,"heat"]],["Glacier tongue",2,[3,"wall"],[-3,"ice"],[3,"ice"],[6,"low"],[-1,"jump"],[-5,"wall"],[0,"ice"]],["Quartz fault",2,[-4,"jump"],[1,"low"],[6,"ice"],[0,"wall"],[-6,"jump"],[-1,"ice"],[4,"ice"],[1,"low"]],["The foundry",3,[3,"heat"],[-2,"heat"],[-6,"wall"],[0,"jump"],[6,"heat"],[2,"low"],[-5,"heat"],[-1,"jump"]],["Floodplain",1,[5,"wind"],[0,"low"],[-4,"jump"],[3,"wind"],[0,"wall"],[-6,"wind"],[0,"jump"],[6,"low"]],["Star nursery",4,[0,"orbit"],[6,"low"],[1,"orbit"],[-5,"wall"],[1,"orbit"],[6,"orbit"],[1,"jump"],[-4,"orbit"]],["The last winter",2,[4,"low"],[-3,"ice"],[3,"jump"],[-3,"ice"],[-6,"wall"],[0,"ice"],[6,"low"],[1,"ice"],[-5,"jump"]],["Daybreak",1,[0,"low"],[6,"wind"],[-1,"wall"],[-6,"jump"],[0,"wind"],[6,"jump"],[1,"low"],[-5,"wind"],[1,"wall"],[4,"jump"]]],d1={path:"Roll forward or jump right for the pink memory.",low:"Shrink to roll beneath the blue arch.",wall:"Grow and roll into the red glass.",jump:"Jump from the striped edge. Keep moving.",ice:"Ice carries momentum. Hold Shift to brake.",heat:"Wait for the flame to sink, then cross.",wind:"Grow to resist the crosswind.",orbit:"Low gravity. Jump from the edge and steer."},Md=["Observatory","Rain garden","Glass winter","Ember city","Star nursery"];function tu(i,e,t){let[n,s,...r]=oa[e];if(i!==s)throw Error("Course and recipe disagree");Ai();let o={q:Ie.quaternion.clone(),eye:Ie.position.clone(),yaw:$e,pitch:wt,fog:$.fog,light:$t.position.clone(),target:$t.target.position.clone(),label:Z("h1").textContent,chapter:Z("#chapter").textContent},a=$.children.filter(_e=>_e.visible&&_e!==Zt&&!_e.isLight);a.forEach(_e=>_e.visible=!1);let l=se(),c=[null,1526090,2242903,4531262,3417174][i],h=[null,6613973,10744575,16756050,14854911][i],u=[null,6395779,9686253,11298378,7823769][i];$.fog=new $s([0,8504506,11655665,14189414,4666732][i],.022);let f=[],d=[],m=[],y=[],g=[],p=Os(400+e),v=[],_=[ue()],x=[],b=new Set,S=11,E=0,C=!1,w=!0,M=.1,T=0,R=0,D=0,U=!t,V=!1,G=0,K=()=>Object.values(re.prisms||{}).reduce((_e,I)=>_e+I,0),O=K()>=3,X=U?null:re.crossing;if(X?.id===e){D=xt(X.checkpoint,0,r.length-1);for(let _e of X.found)b.add(_e);R=X.fallen,G=X.elapsedRun||0}for(let[_e]of r)_.push(ue(_e,0,-S*_.length));let oe=se(l),Q=B(oe,new Li(1,32,22),new Xn({color:16760633,emissive:9253123,roughness:.21,metalness:.25}));for(let _e=0;_e<3;_e++)B(oe,new Es(1.003,.046,6,48),_e===0?16775102:5584158).rotation.set(Me/2*_e,Me/2*(_e===2),.42);let me=B(l,new Go(1,32),new At({color:1447211,transparent:!0,opacity:.43,depthWrite:!1}));me.rotation.x=-Me/2,me.castShadow=!1;let j=_[D].clone(),Pe=j.clone(),Ue=2.65,ee=[];for(let[_e,I]of _.entries()){let[A,,k]=I.toArray();B(l,new wn(2.72,2.3,1.14,24),c,A,-.7,k),B(l,new wn(Ue,Ue,.22,32),u,A,-.116,k),B(l,new wn(2.35,.45,4.1,12),c,A,-3.29,k);let J=se(l,A,.018,k);Yi(J,2.49,0,.045,15383656);let le=Yi(J,1.04,.024,.055,16762743);le.material=new At({color:h}),ee.push(le);for(let fe=0;fe<18;fe++){let Ke=tn*fe/18;y.push([A+N(Ke)*2.51,-.54,k+he(Ke)*2.51,.18,.81,.24,13013841,0,Ke])}if(!_e)continue;let te=_[_e-1],Ne=r[_e-1][1],ye=(A-te.x)/S,De=(te.x+A)*.5,Le=k+S*.5,ce=e<3?2.36:e<8?2.05:1.83,be=Ne==="orbit"?2.38:Ne==="jump"?1.44:0,He={kind:Ne,half:ce,gap:be,cx:De,cz:Le,slope:ye,broken:!1};v.push(He);let Oe=(fe,Ke)=>[De+fe+ye*Ke,Le-Ke];for(let fe=0;fe<22;fe++){let Ke=-5.25+fe*.5;if(Xe(Ke)<be)continue;let[z,ve]=Oe(0,Ke),Re=Ne==="ice"?11594239:Ne==="heat"?10311751:u;f.push([z,-.18,ve,ce*2,.34,.505,Re]);for(let We of[-1,1]){let xe=Ne==="ice"?10746623:Ne==="heat"?16742445:h;d.push([z+We*(ce-.08),-.035,ve,.13,.104,.51,xe])}be&&Xe(Ke)<be+1.1&&m.push([z,.02,ve,ce*1.71,.035,.22,16771971])}if(Ne==="low"){for(let fe of[-1,1])y.push([De+fe*ce,.91,Le,.29,1.82,.53,2447520]);Ee(l,1198981,De,1.39,Le,ce*2+.42,.79,.58),Ee(l,6679807,De,1.01,Le,ce*2,.092,.64,!0);for(let fe of[-1,1])Ee(l,7596799,De+.23*fe,1.41,Le+.31,.67,.086,.06,!0).rotation.z=fe*.51}if(Ne==="wall"){He.wall=se(l,De,0,Le);for(let fe=0;fe<7;fe++){let Ke=Ee(He.wall,14567740,(fe-3)*ce*.286,1,0,ce*.27,2,.34);Ke.userData.rest=Ke.position.clone()}for(let fe of[-1,1])Ee(He.wall,16762730,fe*.22,1,.19,.63,.12,.07,!0).rotation.z=-fe*.6}if(Ne==="heat"){He.fire=se(l,De,0,Le);for(let fe=0;fe<10;fe++){let Ke=(fe-4.5)*ce*.205;B(He.fire,Ht,fe%2?16739096:16767562,Ke,.51,0,.33,1,.33,!0)}Ee(l,6957093,De,.001,Le,ce*2,.055,.68)}if(Ne==="wind"&&(He.stream=Ct(9,()=>Ee(l,11202559,0,0,0,.96,.038,.035,!0))),[1,Math.ceil(r.length/2),r.length].includes(_e)){let fe=De>1?-1:De<-1||_e%2?1:-1,Ke=De+fe*5.55;for(let ve of[-1,1]){let Re=Ke+ve*ye*2,We=Le-ve*2;g.push({x:Re,z:We}),B(l,new wn(2.01,1.65,.54,12),c,Re,-.31,We),B(l,new wn(1.98,1.98,.13,12),8870014,Re,-.07,We);let xe=se(l,Re,0,We);Yi(xe,1.84,.026,.052,16758407)}let z=se(l,Ke-ye*2,.88,Le+2);B(z,new Ts(.45),16736967,0,0,0,.82,1.52,.82,!0),ot(z,0,0,0,.72,16759018),x.push({stone:z,i:_e})}}let ae=_.at(-1),Ce=se(l,ae.x,1.83,ae.z);for(let _e=0;_e<4;_e++)ot(Ce,0,0,-.16*_e,1.94-_e*.13,16767858);for(let _e=0;_e<16;_e++){let I=tn*_e/16;Ee(Ce,16771230,2.13*he(I),2.13*N(I),0,.54,.11,.16,!0).rotation.z=I}ke(l,Nt,f),ke(l,Nt,y),ke(l,Nt,[...d,...m],!1,new At);let Je=p1(l,i,_,p,c,h),Fe=ue(),rt=Z("#resizeGlass"),kt=Z("#rollStats");function F(){U||(re.crossing={id:e,checkpoint:D,found:[...b],fallen:R,elapsedRun:G}),Ot()}function Dt(){j.copy(_[D]),Fe.set(0,0,0),w=!0,T=0,M=.1,Pe.copy(j),Si=.35}function Te(){R++,nt(-5,.6),Dt()}function Se(){if(C&&v.some(_e=>_e.kind==="low"&&Xe(_e.cz-j.z)<1.04&&Xe(j.x-_e.cx)<_e.half+.7))return ut("Clear the arch first.");C=!C,nt(C?31:16,.6)}function Be(){T=.19}function at(_e,I=!1){document.body.classList.remove("rolling"),Z("#rollHUD").hidden=!0;for(let k of a)k.visible=!0;let A=new Set([Tt,we,Ye,Ht,Nt,...Object.values(vo)]);if(l.traverse(k=>{k.geometry&&!A.has(k.geometry)&&k.geometry.dispose(),k.material&&!A.has(k.material)&&k.material.dispose(),k.isInstancedMesh&&k.dispose()}),$.remove(l),$.fog=o.fog,$t.position.copy(o.light),$t.target.position.copy(o.target),$t.target.updateMatrixWorld(),Ie.position.copy(o.eye),Ie.quaternion.copy(o.q),$e=o.yaw,wt=o.pitch,Z("h1").textContent=o.label,Z("#chapter").textContent=o.chapter,Mn=null,Ti=[0,0],Object.keys(Kt).forEach(k=>Kt[k]=!1),!_e){I||F();return}U||delete re.crossing,re.prisms??={},re.prisms[e]=_t(re.prisms[e]||0,b.size),re.glassTimes??={},re.glassTimes[e]=ln(re.glassTimes[e]||1/0,G),t&&t(),!O&&K()>=3?Xt("A second breath","You can now jump twice in every miniature. Land to recharge.",null,4):K()===45&&!re.glassFinal&&(re.glassFinal=!0,Xt("The window opens","A knock came from our side of the glass. Grandfather waited in the garden, holding two cups of tea.",null,7)),Ot(),ut(n+"   "+G.toFixed(1)+" s    "+b.size+(b.size===1?" memory":" memories"))}function ze(_e){return .5+.5*N(E*2.55+_e*2)}function st(_e,I){E+=_e,G+=_e;let A=xt(Math.floor(-j.z/S),0,v.length-1),k=v[A],J=k.kind==="ice"&&Xe(j.z-k.cz)<3.6,le=Kt.ShiftLeft||Kt.ShiftRight,te=le?2.6:C?8.75:8.1,Ne=1-on(-_e*(le?24:w?J?2.55:11:6));Fe.x=hn(Fe.x,I.x*te,Ne),Fe.z=hn(Fe.z,I.z*te,Ne),k.kind==="wind"&&Xe(j.z-k.cz)<3.7&&(Fe.x+=_e*(C?69:8)*(A%2?1:-1)),w?M=.11:M-=_e,w&&(V=O||b.size>0),T>0&&(M>0||V)&&(M<=0&&(V=!1),Fe.y=8.1,w=!1,M=T=0,nt(22,.42)),T-=_e;let ye=C?.36:.76,De=j.clone();Fe.y-=_e*(i===4?15:23),j.addScaledVector(Fe,_e);let Le=k.cz-j.z,ce=j.x-k.cx-Le*k.slope,be=_.some(Oe=>(Oe.x-j.x)**2+(Oe.z-j.z)**2<Ue**2),He=be||g.some(Oe=>(Oe.x-j.x)**2+(Oe.z-j.z)**2<3.96)||Xe(Le)<=5.51&&Xe(Le)>=k.gap&&Xe(ce)<k.half;if(Xe(Le)<ye+.24&&Xe(ce)<k.half+ye&&j.y>-.28){if(k.kind==="low"&&(!C||j.y>.22)||k.kind==="wall"&&!k.broken&&C)j.z=k.cz+(De.z>k.cz?1:-1)*(ye+.25),Fe.z=0;else if(k.kind==="wall"&&!k.broken)k.broken=!0,k.hit=E,nt(9,.47);else if(k.kind==="heat"&&ze(A)>.49&&j.y<ze(A)*1.9){Te();return}}if(w=He&&De.y>=-.04&&j.y<=0&&Fe.y<=0,w&&(j.y=0,Fe.y=0,be&&D<_.length-1)){let Oe=_[D+1];if(Math.hypot(j.x-Oe.x,j.z-Oe.z)<2.65){if(D++,nt(18+D,.73),D===r.length){at(!0);return}F()}}for(let{stone:Oe,i:fe}of x)!b.has(fe)&&Math.hypot(j.x-Oe.position.x,j.z-Oe.position.z)<1.04&&Xe(j.y)<1.6&&(b.add(fe),V=!0,nt(36,1.3),F(),ut("Jump again in midair. Land to recharge."));(j.y<-3.8||j.z<_[D].z-16)&&Te()}function Lt(_e){let I=ds(),A=_t(1,Math.ceil(_e*120));for(let Le=0;Le<A&&Mn;Le++)st(_e/A,I);if(!Mn)return;let k=C?.36:.76;oe.position.copy(j),oe.position.y+=k,oe.scale.setScalar(hn(oe.scale.x,k,1-on(-_e*24)));let J=ue(Fe.z,0,-Fe.x);J.lengthSq()>.001&&oe.rotateOnWorldAxis(J.clone().normalize(),J.length()*_e/k),me.position.set(j.x,.065,j.z),me.scale.setScalar(k*.91),me.visible=j.y>=-.01,me.material.opacity=.5/(1+_t(0,j.y)),Q.material.color.set(C?8320255:16759588),Je(E,j);for(let[Le,ce]of v.entries()){if(ce.fire&&(ce.fire.scale.y=.04+ze(Le)*1.9),ce.wall&&ce.broken){let be=E-ce.hit;ce.wall.visible=be<.75;for(let[He,Oe]of ce.wall.children.entries())Oe.userData.rest?(Oe.position.copy(Oe.userData.rest).add(ue((He-3)*be,4*be-12*be*be,-3*be)),Oe.rotation.x=be*(He+1)):Oe.visible=!1}ce.stream?.forEach((be,He)=>be.position.set(ce.cx+((E*1.6+He*.32)%1-.5)*5*(Le%2?1:-1),.38+.21*(He%3),ce.cz+N(He*3)*2.4))}for(let{stone:Le,i:ce}of x)Le.rotation.y=E*2,Le.visible=!b.has(ce);ee.forEach((Le,ce)=>Le.material.color.set(ce<=D?16760653:h)),Ce.rotation.z=E*.46,Pe.lerp(j,_e===0?1:1-on(-_e*10)),Ie.position.set(Pe.x*.82,12.2,Pe.z+6.4),Ie.lookAt(Pe.x*.82,0,Pe.z-3.55),$t.target.position.copy(Pe),$t.target.updateMatrixWorld(),$t.position.copy(Pe).add(ue(19,36,-27));let le=v[D],te=j.z<le.cz-1.1,Ne=d1[le.kind];j.z<le.cz-6.8?Ne="Return to the unlit circle or press R to retry.":te?Ne="Land on the next brass circle.":le.kind==="low"&&C?Ne="Roll through the blue arch.":le.kind==="heat"&&ze(D)<.31&&(Ne="The vent is cool. Cross now."),zt(Ne),an("Checkpoint "+D+" of "+r.length);let ye=(C?"Small":"Heavy")+"     "+b.size+" of 3 memories"+(V?"     Air jump":"");kt.textContent!==ye&&(kt.textContent=ye);let De=C?"Grow":"Shrink";rt.textContent!==De&&(rt.textContent=De)}Mn={update:Lt,jump:Be,change:Se,leave:at,retry:Dt,pos:j,bridges:v,anchors:_,get checkpoint(){return D},get small(){return C},get grounded(){return w},get t(){return E},get fallen(){return R}},document.body.classList.add("rolling"),Z("#rollHUD").hidden=!1,Z("h1").textContent=n,Z("#chapter").textContent=Md[i],rt.onclick=Se,Z("#leapGlass").onclick=Be,Z("#quitGlass").onclick=()=>at(!1),$e=wt=0,Si=.6,Lt(0)}function p1(i,e,t,n,s,r){let o=[],a=[],l=[],c=[],h=[],u=[],f=t.at(-1).z,d=new At,m=[0,2914660,9095386,9978938,6503048];for(let _=0;_<t.length*16;_++){let x=_%2?1:-1,b=x*(10+n(24)),S=12+n(-f+33)*-1,E=n(15)+1,C=1+n(3.4);if(o.push([b,E/2-12,S,C,E,C,s,.02,_*.31,.05]),a.push([b,E-12,S,C*1.14,.43,C*1.14,m[e],0,_*.31]),e===1)for(let w=0;w<4;w++){let M=n(tn);l.push([b+.86*he(M),E-11,S+.86*N(M),.28,3,.24,6439219,.31,_,.54]),h.push([b+1.4*he(M),E-10,S+1.4*N(M),C*.73,.97,C*.68,w%2?4617022:4691572,0,M,.13])}else if(e===2)l.push([b,E-11,S,C,3+n(7),C,12711167,.25,_,.23]);else if(e===3){for(let w=0;w<7;w++)c.push([b,E-13-w*1.21,S,C*1.016,.13,C*1.016,16750410,0,_*.31]);l.push([b,E-11,S,.41,5,.41,3680051])}else h.push([b,E-9,S,C*.73,C*.73,C*.73,_%2?12744126:6775980])}for(let _=0;_<1500;_++)u.push(n(43)-21,n(19)-10,n(-f+27)+f-14);let y=new dn;y.setAttribute("position",new Vt(u,3));let g=new ws(y,Sc(new rs({size:e===2?.16:.09,color:e===3?16764530:16777215,transparent:!0,opacity:.75})));i.add(g);let p=B(i,new ei(150,-f+120).rotateX(-Me/2),e===4?1578290:e===3?12142370:2129031,0,-10,f*.5);p.castShadow=!1,ke(i,new wn(1,1.1,1,7),o,!1),ke(i,new wn(1,1,1,7),a,!1),h.length&&ke(i,we,h,!1),l.length&&ke(i,e===2?Ht:Ye,l,!1),c.length&&ke(i,new wn(1,1,1,7),c,!1,d);let v=Ct(15,_=>{let x=se(i);return B(x,we,m[e],0,0,0,1.24,.8,1.17),ot(x,0,0,0,1.67,r).rotation.x=1.12,x});return(_,x)=>{g.position.y=N(_*.73)*2,v.forEach((b,S)=>{b.position.set(8*N(S*1.78+_*.17),-5.7+N(_+S),f*S/15),b.rotation.y=_*.28+S})}}var m1=["Grandfather taught me to blow glass with a straw and a bowl of soapy water.","In winter we pressed the bubbles against the window. Some lasted until breakfast.","The year I turned eight, he put a door in one.","We had to keep the stove lit. The walls were only a breath thick.","A boy tapped on the other side of the ice. I tapped back.","He said their nights grew longer every time we turned down the lamp.","I planted a plum stone beside his house. By supper it was a forest.","Grandfather measured the rings. A minute here cost them a year.","The boy had grown old before I could ask his name.","I begged Grandfather to crack the glass. He asked what they would breathe.","He built a furnace inside the city. They sent back a drawing of the sun.","There was a little empty chair beside it, just my size.","I know where he went now. Someone had to hold the sky up.","I found the straw in his coat. There was still a bubble on the end.","I opened my hand. Inside the bubble, a girl and her grandfather were making a door."];function g1(){return"<h3>The other side of the glass</h3><p>"+Object.values(re.prisms||{}).reduce((e,t)=>e+t,0)+" of 45 memories. Jump to the rose islands to earn a second jump. Finish courses with three memories in total to keep it. Each course records your best count.</p>"+m1.map((e,t)=>re.prisms?.[t]?"<p>"+e+"</p>":"").join("")}function x1(){let i=document.createElement("div");i.id="courseList",i.innerHTML="<h3>Practice</h3><p>Play any course. Practice improves your records and memories. Return to the story to earn materials.</p>",oa.forEach(([e,t],n)=>{let s=document.createElement("button"),r=re.glassTimes?.[n];s.innerHTML="<span>"+e+"</span><small>"+Md[t]+"    "+(re.prisms?.[n]||0)+" of 3"+(r?"    "+r.toFixed(1)+" s":"")+"</small>",s.onclick=()=>{it||Mn||(Z("#book").hidden=!0,tu(t,n,null))},i.append(s)}),Z("#entries").append(i)}var y1=[["The first warning came in a paper boat.","The ink was still wet. I knew my own handwriting.","\u201COpen the river before they build the city.\u201D"],["At midnight the last ferry missed its turn.","Five transmitters went quiet, one after another.","Then a child broke the silence. \u201CCan anybody hear us?\u201D"],["My sister tied her red ribbon to my wrist before she left.","By sunrise, the knot had come undone.","A fox stepped out of the trees. It was wearing her ribbon."],["Grandfather made a tiny winter for every year he was away.","On the last night, a star fell out of the smallest globe.","His note said, \u201CBuild it a home before you bring it back.\u201D"],["My brother held the gate. I ran for the boat.","The bell rang once. Then I was back where I started.","This time I saw myself running. I knew how to get him out."]];function v1(i){let e=new Hr,t=16764535,n=1644596,s=[13462608,1052207,13929064,3155011,1644864][i];e.fog=new $s(s,[.034,.007,.039,.05,.024][i]),e.background=ai(s);let r=new Qr(16767895,2.5);r.position.set(-3,7,4),e.add(r,new jr(13363967,11625834,1.17));function o(m,y,g,p,v){let _=new os(p,v,18);return _.position.set(m,y,g),e.add(_),_}let a=o(-2,3,1,t,28),l=Os(i+593),c=Ct(800,()=>[l(34)-17,l(22)-3,l(36)-25,.019,.019,.019,i===3?11988991:t]),h=ke(e,Tt,c,!1,new At),u=(m,y,g,p)=>(e.add(m),m.position.set(y,g,p),m),f=B(e,we,i===4?10021631:16768913,-6,8,-24,4,4,4,!0),d;if(i===0){let m=Ee(e,3176320,0,-.6,0,80,1,80),y=ke(e,Nt,Ct(490,()=>[l(32)-16,0,l(27)-18,.13+l(2),.012,.045,l()<.25?16764035:7388601]),!1,new At),g=se(e);for(let b=-6;b<=6;b++){let S=2+l(6),E=b*2.2;Ee(g,15382152,E,S/2,-10,2,S,3),B(g,Ht,1600116,E,S+1,-10,1.57,2.42,1.6);for(let C=0;C<3;C++)Ee(g,t,E,S-1-C*1.5,-8.47,.38,.73,.1,!0)}let p=se(e,0,5,-6);B(p,Ye,5649715,0,0,0,2.1,.55,2.1).rotation.x=Me*.5,ot(p,0,0,.36,2,t);for(let b=0;b<12;b++)Ee(p,t,1.78*N(b*Me/6),1.78*he(b*Me/6),.37,.048,.22,.045,!0).rotation.z=-b*Me/6;for(let b of[-1,1])B(e,Ye,8929067,b*1.15,1,-6,.25,5,.25);let v=se(p);Ee(v,t,0,.8,.45,.12,1.75,.1,!0);let _=se(e);for(let b of[-1,1]){let S=Ee(_,16772553,0,.23,.25*b,2,.53,.033);S.rotation.x=b*.5,B(_,Ht,16766623,b*.34,.48,0,.59,.98,.18).rotation.z=-b*.3}let x=B(_,we,13513247,0,.29,.33,.16,.16,.05);d=(b,S,E)=>{let C=It(7,16,b)*2.8+.04*N(b*3);m.position.y=C-.52,y.position.y=C,y.position.x=N(b*.65),_.position.set(hn(-3,1,It(0,12,b)),C+.06,-3+4*It(0,11,b)),_.rotation.set(.1*N(b*2),.3*N(b*.73),.08*he(b*2.4)),x.rotation.z=b,v.rotation.z=-b*.75;let w=_.position;return S?S===1?[[w.x+1.9-E*2,w.y+1.1,w.z+2.3],[w.x,w.y+.38,w.z]]:[[-3+E*5,2+C*.7,5],[0,4,-6]]:[[8-E*5,7-E*4,10],[0,2,-5]]}}else if(i===1){f.visible=!1;let m=se(e,0,-18,-24);wc(m,21,13325369);for(let v=0;v<6;v++)ot(m,0,0,0,26+v*.87,15248509).rotation.x=1.31;m.rotation.z=.28;let y=[];for(let v=0;v<5;v++){let _=se(e,(v-2)*4,0,-9+Xe(v-2)*1.2);B(_,Ye,6058646,0,-1,0,.14,5,.14),ot(_,0,1,0,.78,11001087),y.push(B(_,we,8780543,0,1,0,.5,.5,.5,!0))}let g=se(e);B(g,we,15262922,0,0,0,1.48,.74,.75);for(let v of[-1,1]){Ee(g,2706290,0,.13,v*1.5,1.7,.1,2.6);for(let _=0;_<6;_++)Ee(g,9428991,-.8+_*.31,.21,v*1.5,.03,.02,2.45,!0)}B(g,we,9240063,-1.29,0,0,.35,.46,.46,!0);let p=ot(g,0,0,0,1,9240575);d=(v,_,x)=>(g.position.set(-5+9*It(0,16,v),3+.7*N(v),1),g.rotation.z=-.18+.18*N(v),y.forEach((b,S)=>b.visible=v<5.6+S*.92||v>13&&S===2),p.visible=_===2,p.scale.setScalar(.5+v*2%5),_?_===1?[[-5+x*10,2,1],[0,.5,-9]]:[[g.position.x+3,5.6,6-x*2],[g.position.x,g.position.y,1]]:[[3,9-x*4,14],[0,2,-8]])}else if(i===2){Ee(e,7833409,0,-.15,0,56,.3,56),Zi(e,Ct(80,()=>[(l(13)+4)*(l(2)>1?1:-1),0,l(28)-19,1+l(1.7)]),[15569462,10893353,16760139]),ke(e,Ht,Ct(2800,()=>[l(27)-13,.1,l(24)-16,.042,.16+l(.25),.035,l()<.07?16772512:10400596,.32,0,.17]));let m=u(zn(),-1,0,0),y=u(go(1),0,0,0),g=new ei(1,1,1,42),p=B(e,g,new Xn({color:15344667,side:Dn}));p.frustumCulled=!1;let v=o(1,3,-3,16759897,45);d=(_,x,b)=>{m.visible=_<9,m.position.set(-1,0,-1.55*_),m.tick(_,!0),y.visible=_>8,y.position.set(.45*N(.75*_),0,-8+8*It(8,14,_)),y.rotation.y=Me+.18*N(_),y.tick(_,_<14),p.visible=_<10.5;let S=g.attributes.position;for(let E=0;E<=42;E++){let C=E/42,w=xt((_-C*1.3)/9.6),M=-1+.38*N(_*2-C*4)+w,T=1.5+2.25*N(w*Me)+.35*N(C*7+_*2)-w*.42;for(let R=0;R<2;R++){let D=R?.12:-.12;S.setXYZ(E*2+R,M+D*he(_+C*4),T+D*N(_+C*4),1.2-w*8+C*2.6)}}return S.needsUpdate=!0,g.computeVertexNormals(),v.position.z=y.position.z,x?x===1?[[2.5,3.4,-2-b*1.5],ue().fromBufferAttribute(S,38).toArray()]:[[1.7-b*.7,1.25,y.position.z+4.1-b],y.position.clone().add(ue(0,.96,0)).toArray()]:[[2.4-b*3,2.3,4-b*3],[-1,1.5,-_*.8]]}}else if(i===3){Ee(e,5451570,0,-.5,0,30,1,30);for(let p=0;p<26;p++){let v=l(28)-14,_=l(4);Ee(e,3481921,v,_,-7,.8,8,1.4),Ee(e,t,v,_+2,-6.25,.7,.09,.05,!0)}let m=[-1,0,1].map(p=>{let v=se(e,p*4,1.82,Xe(p)*-1.7);B(v,Ye,11895111,0,-1.58,0,1.55,.45,1.55);let _=B(v,we,new Jr({color:11525631,opacity:.14,transparent:!0,depthWrite:!1,shininess:95}),0,0,0,1.86);ot(v,0,0,0,1.87,16765062),B(v,we,15508853,0,-.95,0,1.5,.45,1.5);for(let x=-1;x<=1;x++)B(v,Ht,2382179,x*.71,-.15,0,.52,1.7,.52);return v}),y=Un(e,0,0,0,16763990),g=o(0,3,1,t,25);d=(p,v,_)=>(m.forEach((x,b)=>x.rotation.y=.38*N(.55*p+b)),y.position.set(It(7,13,p)*2.18,2.6+N(p)*.18+N(Me*It(6,14,p))*2.3-It(11,15,p)*2,1.3*It(8,14,p)),y.rotation.y=p*1.8,y.scale.setScalar(.42),g.position.copy(y.position),v?v===1?[[2.5,3.5,4.5],y.position.toArray()]:[[4.2,2.7-_*1.7,5],y.position.clone().add(ue(-.45,0,0)).toArray()]:[[-8+_*6,5,8],[0,1.9,0]])}else{Ee(e,1651784,0,-.89,0,90,1,90);for(let x=-8;x<=10;x++)Ee(e,6768970,0,0,x,5,.22,.95);for(let x of[-3,3]){Ee(e,3355982,x,5,-5,1.3,10,2),Ee(e,t,x,5,-3.95,.17,10,.11,!0);for(let b=0;b<6;b++)B(e,Ye,5653568,x,0,b*2,.22,3,.22)}Ee(e,n,0,10,-5,8,1,3);let m=Ee(e,8537137,0,8,-5,5,8,.46),y=se(e,0,9,-3.7);B(y,new wn(.52,1.16,2,24),14258481,0,-1,0),ot(y,0,-2,0,1.17,t).rotation.x=Me/2;let g=u(zn(!0),1,.12,-4),p=u(zn(),0,.12,0),v=u(zn(),0,.12,0),_=new At({transparent:!0,opacity:.48,color:7012347});v.traverse(x=>{x.isMesh&&(x.material=_)}),d=(x,b,S)=>(g.tick(x,!1),g.wave(x,!0),g.rotation.y=Me,p.tick(x,!0),v.tick(x,!0),p.rotation.y=v.rotation.y=Me,p.position.z=-4+x%10.6*1.4,v.position.set(-1,.13,-4+(x-10.6)*1.85),v.visible=b===2,m.position.y=8-It(6,8,x)*4,y.rotation.z=.73*N(x*4)*It(4,7,x),b?b===1?[[-1,5,2],[0,6,-4]]:[[-3+S*4,2,p.position.z+5],[0,1.4,p.position.z]]:[[4-S*2,3,10],[0,1.8,p.position.z-1]])}return{set:e,frame(m){let y=ln(2,Math.floor(m/5.3)),g=xt((m-5.3*y)/5.3),[p,v]=d(m,y,g);return h.rotation.y=m*.056,a.intensity=24+N(m*3)*4,Ie.up.set(0,1,0),Ie.position.set(...p),Ie.lookAt(...v),y}}}var it=null,re={},Fn,fs,_1,nu,po=[["The water clock","The last letter from the capital arrived wet. It was dated three thousand years from tomorrow."],["A broken orbit","Five colonies drift in silence. Their emergency transmitters are buried just over the horizon."],["Borrowed breath","My sister walked into the valley as a human. At dawn a fox came back wearing her ribbon."],["The glassmaker","Grandfather left me a box of winters and a note. \u201CNever bring a naked star home.\u201D"],["The bell keeper","The bell tolls every twenty seconds. The dead repeat their last walk. Tonight, I need them to remember mine."]];function Ot(){try{localStorage.setItem(nu,JSON.stringify(re))}catch{}}function Xt(i,e,t=null,n=5.6,s=0){Fs(!1),Ai(),it={title:i,line:e,t:0,duration:n,pos:Ie.position.clone(),q:Ie.quaternion.clone(),focus:t,wide:s},it.up=Ie.up.clone(),it.paused=!1,it.lastBeat=-1,Z("#hold").textContent="Pause",Z("#filmSound").textContent=Ls?"Sound on":"Sound off",Z("#elapsed").style.transform="scaleX(0)",document.body.classList.remove("switching"),Object.keys(Kt).forEach(r=>Kt[r]=!1),Ti=[0,0],Z("#subtitle").textContent=e,Z("#sceneName").textContent=i,document.body.classList.add("movie"),nt(7),nt(19)}function mr(){if(it){if(Ie.up.copy(it.up),it.stage){let i=new Set([Nt,Tt,we,Ye,Ht,...Object.values(vo)]),e=new Set;it.stage.set.traverse(t=>{t.geometry&&e.add(t.geometry),t.material&&e.add(t.material),t.isInstancedMesh&&t.dispose()}),e.forEach(t=>{i.has(t)||t.dispose()}),re.seen=!0,Ot()}Ie.position.copy(it.pos),Ie.quaternion.copy(it.q),it=null,document.body.classList.remove("movie")}}function hu(i){let e=it;if(e.paused||document.hidden)return;e.t+=i;let t=xt(e.t/e.duration),n=It(0,1,t),s=1-n;if(Z("#elapsed").style.transform="scaleX("+t+")",e.stage){let l=e.stage.frame(e.t);l!==e.lastBeat&&(e.lastBeat=l,Z("#subtitle").textContent=(fo()?t1:y1[et])[l],Z("#sceneName").textContent=l===0?po[et][0]:"",nt([14,22,19][l]),nt([21,26,31][l])),t>=1&&mr();return}let r=ue(0,0,-1).applyQuaternion(e.q),o=e.focus||e.pos.clone().addScaledVector(r,et===3?10:16),a=ue(1,0,0).applyQuaternion(e.q).multiplyScalar((e.wide||6)*s);Ie.position.copy(e.pos).add(a).addScaledVector(Ie.up,(e.wide||5)*s*.71).addScaledVector(r,s*(et===3?3:4)),Ie.lookAt(o),Ie.quaternion.slerp(e.q,It(.43,1,t)),t===1&&mr()}function Ni(i){let e=i.x-L.x,t=i.z-L.z,n=Math.atan2(e,-t)+$e;return["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(n*4/Me)%8+8)%8]+" "+Math.round(Math.hypot(e,t))+" m"}function an(i){Z("#status").textContent!==i&&(Z("#status").textContent=i)}function b1(i){mr(),document.body.classList.remove("conversation"),Z("#book").hidden=!0,Z("#status").textContent="",Z("#tools").replaceChildren(),Fn=fs=_1=null,nu="elsewhere.story.2."+(i===4&&!qi&&!cn&&!gt?"coast":i),re={};try{re=JSON.parse(localStorage.getItem(nu))||{}}catch{}document.body.classList.remove("switching")}function bt(i,e){let t=document.createElement("button");return t.textContent=i,t.onclick=e,Z("#tools").append(t),t}function uu(i){Z("#entries").hidden=i!=="log",Z("#manual").hidden=i!=="input",Z("#session").hidden=i!=="time",Z("#replay").hidden=i!=="log",Z("#fresh").hidden=i!=="log"||!!gt||cn;for(let e of["log","input","time"])Z("#"+e+"Tab").setAttribute?.("aria-pressed",String(i===e));Z("#book").scrollTop=0}for(let i of["log","input","time"])Z("#"+i+"Tab").onclick=()=>uu(i);function gr(){it&&mr(),Fs(!1),Ai();let i=Z("#book");if(i.hidden=!i.hidden,i.hidden)return;Z("#cameraSettings").hidden=bo(),Z("#tabs").hidden=!1,uu("log"),Z("#session").innerHTML=gu.report();let e=cn?yo[et].name:gt?xo[et][0]:fo()?"The drowned coast":po[et][0],t=cn?yo[et].start:gt?xo[et][1]:fo()?"Ivo traded his place on the last ferry for mine. I came back for him.":po[et][1];Z("#entries").innerHTML="<small>"+Mc[et]+"</small><h2>"+e+"</h2><p>"+t+"</p><div id='objective'><small>Current task</small><p>"+Z("#mission").textContent+"</p></div>"+(Fn?.()||""),et===3&&!gt&&!cn&&!Mn&&x1()}Z("#journal").onclick=gr;Z("#close").onclick=gr;Z("#skip").onclick=mr;Z("#fresh").onclick=()=>{confirm("Start this story over? This clears its saved progress on this device.")&&(re={},Ot(),Ei(et))};var mo=new Set;function Sd(){it&&mr(),Z("#book").hidden=!0;let i=co;Xt(...po[et],null,15.9),it.stage=v1(et),co=i,hu(0)}function M1(){(!mo.has(et)||!re.seen)&&(mo.add(et),Sd())}function wd(){it&&(it.paused=!it.paused,Z("#hold").textContent=it.paused?"Resume":"Pause")}Z("#hold").onclick=wd;Z("#filmSound").onclick=()=>{Z("#sound").onclick(),Z("#filmSound").textContent=Ls?"Sound on":"Sound off"};Z("#rewatch").onclick=()=>{it&&(it.t=0,it.lastBeat=-1,it.paused=!1,Z("#hold").textContent="Pause",hu(0))};Z("#replay").onclick=Z("#opening").onclick=Sd;function wi(i,e,t){return"<h3>"+i+"</h3>"+e.map((n,s)=>'<p style="opacity:'+(t(s)?1:.62)+'">'+(t(s)?"\u25C6 ":"\u25C7 ")+n+"</p>").join("")}function zn(i=!1){let e=se(),t=se(e,0,1.03,0),n=[],s=i?14121253:1855575,r=2365748,o=10904392,a=2956325;B(t,Ye,s,0,.27,0,.33,.76,.24),B(t,we,o,0,.92,-.035,.248,.298,.24),B(t,we,a,0,1,.034,.285,.296,.27),i||B(t,we,a,0,1.27,.13,.169,.17,.16),i&&(B(t,we,2311774,0,1.17,0,.32,.23,.32),B(t,Ye,3696513,0,1.07,0,.34,.09,.34),e.scale.setScalar(.91));let l=[];for(let h of[-1,1])l.push(B(t,we,2431008,h*.108,.927,-.25,.027,.046,.018)),B(t,we,o,h*.235,.925,0,.053,.082,.05),Ee(t,a,h*.105,.998,-.243,.077,.018,.017);B(t,we,7025444,0,.825,-.251,.045,.012,.012),B(t,Ye,i?4426400:14632994,0,.68,0,.345,.17,.31),B(t,Ye,14653769,0,.026,0,.346,.083,.245),Ee(t,7354659,0,.34,.275,.49,.51,.18),Ee(t,13139777,0,.46,.33,.52,.23,.16),Ee(t,16764003,0,.36,.42,.09,.14,.036);for(let h of[-1,1]){let u=se(t,.161*h,-.05,0),f=se(t,.389*h,.55,0);B(u,Ye,3485760,0,-.32,0,.139,.65,.133),B(u,Ye,r,0,-.76,0,.132,.36,.131),B(u,we,r,0,-.9,-.06,.137,.115,.21),B(f,Ye,s,0,-.245,0,.112,.59,.113),B(f,we,o,0,-.62,0,.094,.15,.095),n.push(u,f)}let c=se(t,-.19,.64,.3);for(let h=0;h<8;h++){let u=se(c,0,0,.15);Ee(u,i?5618640:15680793,0,0,0,.16,.025,.185),c=u}return e.wave=(h,u)=>{u?(n[1].rotation.x=2.36+.25*N(h*4),n[1].rotation.z=-.32+.17*he(4*h)):n[1].rotation.z=0},e.tick=(h,u)=>{for(let m of l)m.scale.y=.046*(1-.94*It(.988,1,he(h*1.9)));t.rotation.y=u?.084*N(10*h):.08*N(h*1.1),t.rotation.z=.021*N(h*(u?10:1.7));let f=u?N(h*10):.035*N(h*2);t.position.y=1.03+Xe(f)*.06,n.forEach((m,y)=>m.rotation.x=f*(y===0||y===3?.65:-.65));let d=c;for(let m=0;m<8;m++,d=d.parent)d.rotation.x=.13*N(5*h+m*.5)+(m===7?u?.2:.84:0),d.rotation.y=.15*he(h*3-m*.42)},e}var hs=["Human","Fox","Stag","Eagle","Hare","Bear","Owl","Wolf","Moth","Ibex","Raven","Lynx"];function go(i){if(!i)return zn();if(i===1){let h=gd(0,$);return B(h,Ye,15680793,0,1,-.54,.44,.13,.42),h}if([3,6,8,10].includes(i)){let h=gd(i===8?2:1,$);if(i===8&&(h.scale.setScalar(1.4),h.remove(...h.children.filter(u=>u.isLight))),i===6||i===10)if(h.traverse(u=>{u.isMesh&&(u.material=S1(i===6?13087639:2303548))}),i===6){B(h,we,16772557,0,.34,-.54,.42,.4,.32);for(let u of[-1,1])B(h,we,16756007,u*.145,.37,-.81,.092)}else h.scale.setScalar(.67);return h}let e=se(),t=i===4?.47:i===5?1.48:i===2?1.27:1,n=[0,0,10375987,0,14138020,5715497,0,7172483,0,9594183,0,14060359][i],s=2826802;e.scale.setScalar(t);let r=[],o=i===2||i===9,a=i===5,l=o?1.25:.88;B(e,we,n,0,l,0,a?.7:.41,a?.65:.45,.96);let c=se(e,0,l+(o?.67:.33),-.74);B(e,we,n,0,l+.21,-.58,.36,o?.67:.44,.41),B(c,we,n,0,0,0,.42,.43,.42),B(c,we,15386528,0,-.11,-.31,.26,.22,.32),B(c,Tt,s,0,-.06,-.59,.114);for(let h of[-1,1]){if(B(c,Tt,s,.235*h,.09,-.32,.058),B(c,a||i===4?we:Ht,n,h*.26,i===4?.75:.39,0,.135,i===4?.55:.32,.12).rotation.z=-h*.26,o){let u=se(c,h*.24,.25,0);u.rotation.z=-.42*h;for(let f=0;f<4;f++)B(u,Ye,15389091,0,f*.21,0,.06,.28,.06).rotation.x=.25,i===2&&f>0&&(B(u,Ht,16700821,h*.13,f*.21,0,.06,.43,.06).rotation.z=-h*.78)}for(let u of[-1,1]){let f=se(e,h*(a?.38:.227),l,u*.53);B(f,Ye,n,0,-l*.47,0,a?.19:.107,l,.117),B(f,we,s,0,-l+.074,-.04,.125,.11,.18),r.push(f)}}return B(e,we,i===4?16777215:n,0,l,.93,.18,.21,i===7?.67:.23),e.tick=(h,u)=>{r.forEach((f,d)=>f.rotation.x=u?.58*N(h*9+(d===1||d===2?Me:0)):0),c.rotation.y=.24*N(h*1.5),c.rotation.x=.12*he(h*2)},e}function S1(i){return vo[i]??=new Xn({color:i,flatShading:!0})}function Td(i=null){Ns(2450076,16767917,.0036);let e=[[1,-3,-12,"Ribbon grass","Track scent","The ribbon smells of pine. A hoofprint cuts across the trail."],[2,46,-89,"Antler pass","Leap","Her footprints end at the cliff. A feather turns in the wind."],[3,148,-211,"Wind cathedral","Ride thermals","Above the trees I see her signal. Three fires in a triangle."],[4,347,-129,"Burrow hill","Burrow","She hid her notebook underground. The first page is a map of the drowned road."],[5,521,56,"Honey falls","Break stone","Behind the broken wall I hear a lullaby. It plays only after dark."],[6,370,287,"Moon orchard","Night sight","She was trying to wake the valley. She gave each animal a piece of her voice."],[7,46,495,"The long howl","Call pack","The wolves answer in harmony. One note is still missing."],[8,-247,371,"Lantern fen","Illuminate","A thousand wings light the way to the spine of the world."],[9,-540,151,"Knife ridge","Bound","On the ridge I find a nest lined with pages from home."],[10,-623,-216,"Black sails","Dive","The last page reads, \u201CFind the cat who walks without a shadow.\u201D"],[11,-290,-464,"Silent steps","Stalk","My sister is waiting under the first tree. She asks for my own voice."],[0,0,0,"The home tree","Call home","We sing the missing note together. The valley answers in twelve voices."]],t=["Juniper coast","Copper wood","White teeth","Iris marsh","Redleaf basin","Honey terraces","Starfall cliffs","Lavender reach","Saffron flats"],n=i?0:re.step||0,s=new Set(re.animals||[]),r=0,o,a=null,l=0,c=0,h=0,u=0,f=0,d=[],m=[],y=W=>[3,6,8,10].includes(W),g=(W,pe)=>xt(Math.floor((W+900)/600),0,2)+3*xt(Math.floor((pe+900)/600),0,2);function p(W,pe){let Ge=Math.hypot(W,pe),Mt=N(W*.011+pe*.004)*19+N(pe*.016)*12+N(W*.041+he(pe*.024))*4+he(pe*.047)*3,ct=72*on(-((W+480)**2+(pe-156)**2)/43e3)+54*on(-((W-192)**2+(pe+320)**2)/28e3);return 5+N(.14*W)*.38+he(.15*pe)*.37+It(19,180,Ge)*(Mt+ct+6)+It(820,1080,Ge)*65}let v=(W,pe)=>_t(.18,p(W,pe)),_=[5470036,12236623,7772044,9017704,9349960,13477210,5342062,8815012,13936973];lu(p,(W,pe,Ge)=>Ge>60?15001049:Ge>43?9210233:Ge<1.3?14797204:_[g(W,pe)],2200,370);let x=L1(p,g);ua(1604752,0).scale.setScalar(7);let S=[],E=[],C=[],w=[];for(let W=0;W<13400;W++){let pe=ge(-1e3,1e3),Ge=ge(-1e3,1e3),Mt=p(pe,Ge),ct=ge(2.3,7.8),yn=g(pe,Ge);if(Mt<.8||Xe(pe)<6&&Xe(Ge)<32||e.some(Gt=>Math.hypot(pe-Gt[1],Ge-Gt[2])<15))continue;if(W%4===0||Mt>56){C.push([pe,Mt-1,Ge,ct,ct*ge(.5,2.4),ct*1.4,7498099,ge(),ge(),ge()]);continue}if(N(pe*.038)+he(Ge*.047)<-.45)continue;S.push([pe,Mt+ct*.5-1,Ge,ct*.117,ct*1.5,ct*.12,6308666]);let En=[2647644,15633208,2646376,9918105,14772771,14062119,2711368,11689097,12932656][yn];if(W%3===0||yn===2)for(let Gt=0;Gt<3;Gt++)w.push([pe,Mt+ct*(1+Gt*.5),Ge,ct*(.81-Gt*.17),ct*1.51,ct*(.81-Gt*.17),2381138]);else for(let Gt=0;Gt<3;Gt++)E.push([pe+he(Gt*2)*ct*.37,Mt+ct*(1.55-.24*Gt),Ge+N(Gt*2)*ct*.37,ct*.76,ct*.65,ct*.82,Gt==1?16759380:En,0,pe,.23])}for(let[W,pe]of[[Ye,S],[Tt,E],[Ht,w],[Tt,C]]){let Ge=new Map;for(let Mt of pe){let ct=Math.floor(Mt[0]/220)*100+Math.floor(Mt[2]/220);Ge.has(ct)||Ge.set(ct,[]),Ge.get(ct).push(Mt)}for(let Mt of Ge.values())ke($,W,Mt)}let M=[];for(let W=0;W<210;W++){let pe=ge(0,tn),Ge=ge(48,139);M.push([he(pe)*1100,0,N(pe)*1100,Ge,ge(100,290),Ge,12171457,0,pe,.1])}ke($,Ht,M,!1);let T=[];for(let W=0;W<70;W++){let pe=ge(-57,57),Ge=ge(-60,34);Xe(pe)>9&&T.push([pe,p(pe,Ge),Ge,ge(1,3)])}Zi($,T,[15896368,11156260,14982199,14111770]),cu($,p,(W,pe)=>Xe(W+N(pe*.13)*2)>1.7,41e3);let R=[],D=2696502;for(let W=0;W<26;W++){let pe=se();for(let Ge of[-1,1])B(pe,Tt,D,Ge*.65,0,0,.78,.053,.19);R.push(pe)}let U=Us(1200),V=B($,new Li(60,40,24),16772548,-132,114,-376,1,1,1,!0),G=ot($,0,0,0,75);G.rotation.z=.5,G.rotation.x=1.18;let K=se(),O=Un(K,0,4,0),X=[];for(let W=0;W<8;W++){let pe=W*tn/8;B(K,Ye,5784633,he(pe)*6,1,N(pe)*6,.53,3,.53);let Ge=B(K,Ye,16770967,he(pe)*6,2.6,N(pe)*6,.57,.1,.57,!0);X.push(Ge)}ot(K,0,.22,0,6).rotation.x=Me*.5;let oe=B(K,Ye,new At({color:16772509,transparent:!0,opacity:.16,depthWrite:!1}),0,52,0,.46,104,.46),Q=B($,we,16777147,0,0,0,.33,.33,.33,!0),me=ot($,0,0,0,1);me.rotation.x=Me/2;let j=["Call home","Track scent","Leap","Ride thermals","Burrow","Break stone","Night sight","Call pack","Illuminate","Bound","Dive","Stalk"],Pe=[7,13,18,37,11,10,23,19,12,17,41,21],Ue=Array.from({length:18},()=>B($,Tt,16772025,0,0,0,.12,.09,.32,!0));function ee(W,pe,Ge,Mt=1){let ct={id:W,x:pe,z:Ge,offset:ge(0,tn),model:null,scale:Mt};return d.push(ct),ct}for(let W of e)W[0]&&ee(W[0],W[0]===1?0:W[1]+8,W[0]===1?-6:W[2]+3);for(let W=0;W<720;W++)ee(1+W%11,ge(-966,966),ge(-966,966));for(let[W,pe,Ge]of[[2,8,-16],[3,-16,-30],[4,11,5],[7,-24,21],[10,19,-41],[8,-8,23]])ee(W,pe,Ge);let ae=new Map;function Ce(W){W.model&&(W.model.visible=!1,W.label.enabled=!1,W.label.el.hidden=!0,(ae.get(W.id)||ae.set(W.id,[]).get(W.id)).push([W.model,W.label]),W.model=null)}function Je(W){let pe=ae.get(W.id)?.pop();pe?([W.model,W.label]=pe,W.model.visible=!0):(W.model=go(W.id),$.add(W.model),W.label=_n(W.model,hs[W.id],null,y(W.id)?1.12:2.54,52)),W.label.fn=()=>ve(W),W.label.el.onclick=W.label.fn}function Fe(W){o&&(o.visible=!1),rt[W]||(rt[W]=go(W),$.add(rt[W])),o=rt[W],o.visible=!0,r=W,l=y(W)?W===8?2:8:0,c=0,f=0}let rt=[];Fe(0);let kt=e[_t(0,n-1)];L.set(n?kt[1]:0,0,n?kt[2]+5:3),L.y=v(L.x,L.z),wt=-.14;let F=[],Dt=[],Te=[],Se=[15259820,11565656,7557471,5735813,13745041];for(let[W,pe,Ge]of e){let Mt=v(pe,Ge);if(W!==0){for(let ct=0;ct<10;ct++){let yn=ct*2.3999,En=pe+he(yn)*(17+3*ct),Gt=Ge+N(yn)*(17+3*ct),mn=3+(ct*17+W*5)%16,Nn=v(En,Gt),Hn=.64+.25*(W%3);if([1,4,7].includes(W)){Te.push([En,Nn,Gt,2,mn*.26,2,5065027,0,yn,.3]);continue}F.push([En,Nn+mn*.47,Gt,Hn,mn,Hn,Se[W%5]]),Dt.push([En,Nn+mn*.9,Gt,Hn+.15,.28,Hn+.15,16768900])}if([2,3,5,8,10].includes(W))for(let ct=0;ct<4;ct++){let yn=ot($,pe,Mt+5+W*.7,Ge-ct*4,10+ct*1.75,[16770961,8716268,16747607][W%3]);yn.rotation.x=ct*.11,yn.rotation.y=W*.46}}}ke($,Ye,F),ke($,Ye,Dt,!1,new At),ke($,Tt,Te);let Be=Us(850,16767592,.15),at=[],ze=[],st=[];for(let W=0;W<9;W++){let pe=(W%3-1)*648+124,Ge=(Math.floor(W/3)-1)*648-121,Mt=v(pe,Ge),ct=Un($,pe,Mt+9,Ge,9437166);ct.scale.setScalar(3.5);let yn=[],En={stone:ct,id:W};at.push(En);for(let Gt=0;Gt<9;Gt++){let mn=Gt*2.4,Nn=ge(15,50),Hn=pe+Nn*he(mn),tt=Ge+Nn*N(mn),St=v(Hn,tt),Rn=ge(4,15);st.push([Hn,St+Rn*.47,tt,5,Rn,5,Se[W%5],0,mn]);for(let Ji of[-1,1]){let Bs=Hn+Ji*2.53*N(mn),zs=tt+Ji*2.53*he(mn);yn.push([Bs,St+2,zs,1.12,1.57,.09,16761433,0,mn]),Rn>8&&yn.push([Bs,St+5,zs,1.6,1.2,.09,16768661,0,mn])}ze.push([Hn,St+Rn+1.5,tt,4,5,4,9717809,0,mn])}En.windows=ke($,Nt,yn,!1,new At),En.windows.visible=!1}ke($,Nt,st),ke($,Ht,ze);let Lt=new Set(re.routes||[]),_e=!1,I=null,A=re.trial||0,k=se(),J=ot(k,0,0,0,3.5,10092529),le=Un(k,0,0,0,11272142),te=se(k),Ne=[];for(let W=0;W<11;W++)Ne.push(B(te,Tt,8417901,N(W*2.4)*2,W%4-1,he(W*2.4)*2,1.4,1.9,1.3));let ye=["","Leap through the jade arches.","Fly through the hanging rings. Look up to climb.","Burrow through three root walls.","Break each rock pile at close range.","Use night sight to read the glyphs.","Howl beside the three pack stones.","Light the lost lanterns.","Bound up through the mountain gates.","Dive through the low rings.","Stalk through the three watch posts."];function De(){if(!n||n>10||A>=3||e[n][0]!==r)return null;let[,W,pe]=e[n],Ge=n*2.16+A*1.67,Mt=[31,54,26][A],ct=W+Mt*N(Ge),yn=pe+Mt*he(Ge),En=n===2?[10,21,8][A]:n===9?3:2.3;return ue(ct,v(ct,yn)+En,yn)}function Le(){let W=De();if(k.visible=!!W,!W)return;k.position.copy(W),J.lookAt(Ie.position),le.rotation.y=dt;let pe=Math.hypot(L.x-W.x,L.z-W.z),Ge=Xe(L.y-W.y);te.visible=n===4||n===3,!(pe>5.8||a||![!1,l>1.1,Ge<5,f>1.3,h>.4,u>0,h>.45,u>0,l>1.6,Ge<4,f>.3][n])&&(re.trial=++A,Ot(),nt(22+A*3),Si=.25,ut(A<3?"Memory "+A+" of 3":"Return to the golden circle"),He())}function ce(){return at.filter(pe=>!Lt.has(pe.id)).sort((pe,Ge)=>L.distanceTo(pe.stone.position)-L.distanceTo(Ge.stone.position))[0]?.stone.position}let be=null;function He(){if(Oi=ki=0,be)return be.face();let W=e[n];W?K.position.set(W[1],v(W[1],W[2]),W[2]):K.visible=!1;let pe=m.find(Mt=>Mt.id===W?.[0]&&Mt.label.enabled);if(!_e&&pe){let Mt=pe.model.position;$e=Math.atan2(L.x-Mt.x,L.z-Mt.z),wt=xt(Math.atan2(Mt.y-L.y-1,Math.hypot(L.x-Mt.x,L.z-Mt.z)),-.72,.6);return}let Ge=_e&&ce()||De()||W&&K.position;Ge&&($e=Math.atan2(L.x-Ge.x,L.z-Ge.z),wt=-.14)}He(),n||($e=0,wt=-.1);let Oe=bt("Lost towns",()=>{_e=!_e,He()}),fe=bt("Face trail",()=>{He(),wt=-.14}),Ke=bt("Return to human",()=>ve(null));fe.dataset&&(fe.dataset.key="F",Ke.dataset.key="H",Oe.dataset.key="T");let z=i?null:J1(at,Lt,t,v,()=>{_e=Lt.size<9,He()});function ve(W){z?.active||a||it||W&&(!W.model||W.id===r||W.model.position.distanceTo(L)>48)||!W&&!r||(su(!0),a={b:W,from:L.clone(),to:W?W.model.position.clone():L.clone().setY(v(L.x,L.z)),u:0,dir:$e},nt(19),nt(26),h=0)}function Re(){if(z?.active)return z.listen();if(a||(h=1,nt(16),f=3,[2,4,9].includes(r)&&(c=r===9?20:13),r===3&&!i&&(l=ln(125,l+9)),r===10&&(l=1),(r===6||r===8)&&(u=18),r===7&&d.length<798&&ee(7,L.x+N(-$e)*10,L.z-he($e)*10),i))return;let W=e[n];if(W)if(r===W[0]&&Math.hypot(L.x-W[1],L.z-W[2])<16){if(n>0&&n<11&&A<3){He();return}re.trial=A=0,n++,re.step=n,Ot(),Xt(W[3],n===12&&Lt.size===9?"She sings one note. Nine towns sing it back. By morning every window in the valley burns gold.":W[5],K.position.clone().add(ue(0,3,0)),5.4,9),He()}else r?r===1&&ut("Follow the golden scent."):ut("Click a nearby animal to borrow its body.")}Vn("Call home",Re),fs=W=>{if(!a){if(W==="KeyQ"){z?.toggle();return}if(z?.active){let pe=["KeyZ","KeyX","KeyC"].indexOf(W);pe>=0&&z.play(pe);return}W==="KeyT"&&!i&&Oe.onclick(),W==="KeyC"&&be&&be.call(),W==="KeyH"&&ve(null),W==="KeyF"&&He()}},Fn=()=>"<p>Click a nearby animal or its name. Walk to the gold circle in the indicated form and use its ability. Hold Shift to sprint. Fly with W and steer by looking up or down. F faces the trail. H returns you to human form.</p>"+wi("Field guide    "+s.size+" of 11",hs.slice(1).map((W,pe)=>W+". "+j[pe+1]),W=>s.has(W+1))+wi("Lost towns    "+Lt.size+" of 9",t.map((W,pe)=>W+(Lt.has(pe)?". "+lo[pe][2]:"")),W=>Lt.has(W))+wi("The lost voice",e.map((W,pe)=>W[3]+(n>pe?". "+W[5]:"")),W=>W<n);let We=0,xe=zn();xe.scale.setScalar(.96);let de=se($,0,v(0,0),0),je=se(de,7,0,9);Zi(je,[[0,0,0,3.6]],[15907648,15494433,13320497]),xe.position.set(2,v(2,0),0);let pt=new os(16764280,0,14);$.add(pt);let nn=Z1(v),qt=i?null:a1(v);i&&(fe.hidden=Oe.hidden=!0,be=X1(i,v,ee,K,y,j)),Zn=W=>{if(z?.active){z.tick(W);return}Z("h1").textContent="Soulshift";let pe=Pt,Ge=e[n],Mt=ds(),ct=Mt.length()>.05;if(pe>=We&&!a){We=pe+.38;let tt=d.filter(St=>Math.hypot(L.x-St.x,L.z-St.z)<99).sort((St,Rn)=>Math.hypot(L.x-St.x,L.z-St.z)-Math.hypot(L.x-Rn.x,L.z-Rn.z)).slice(0,14);m.forEach(St=>{tt.includes(St)||Ce(St)}),m=tt;for(let St of m)St.model||Je(St)}for(let tt of m){let St=tt.model,Rn=tt.offset+pe*(y(tt.id)?.44:.25),Ji=tt.id===1?1.15:4,Bs=tt.x+he(Rn)*Ji,zs=tt.z+N(Rn)*Ji;St.position.set(Bs,v(Bs,zs)+(y(tt.id)?(tt.id===8?1.4:4)+N(Rn*3):0),zs),St.rotation.y=Me-Rn,St.tick(pe+tt.offset,!0),tt.label.priority=tt.id===(be?.species||Ge?.[0]),tt.label.enabled=!a&&tt.id!==r&&St.position.distanceTo(L)<43}if(f=_t(0,f-W),h=_t(0,h-W*.8),u=_t(0,u-W),!a){let tt=Kt.ShiftLeft||f>0&&[4,5,7,10,11].includes(r);L.addScaledVector(Mt,Pe[r]*W*(tt?1.65:1)),L.x=xt(L.x,-994,994),L.z=xt(L.z,-994,994),y(r)?ct&&(l=xt(l+W*Pe[r]*N(wt+.12),1.15,125)):(c-=32*W,l=_t(0,l+c*W),l||(c=0)),L.y=hn(L.y,v(L.x,L.z)+l,1-on(-W*15))}if(qt?.(W,r,a),Le(),x(),Be.position.copy(K.position),Be.rotation.y=.09*pe,z)z.check();else for(let tt of at)tt.stone.visible=!1;let yn=Ge?Math.hypot(Ge[1]-L.x,Ge[2]-L.z):0;o.position.copy(L),o.rotation.y=$e,o.tick(pe,ct),r===4&&f>2&&(o.position.y-=.48),r===11&&f>0?o.scale.y=.68:r===11&&(o.scale.y=1);let En=ue(0,0,-1).applyEuler(new Pn(wt,$e,0,"YXZ")),Gt=L.clone().add(ue(0,y(r)?.5:1.46,0)),mn=Gt.clone().addScaledVector(En,(y(r)?-8:-5.8)*xr);if(mn.addScaledVector(ue(he($e),0,-N($e)),.98),mn.y=_t(mn.y+.65,v(mn.x,mn.z)+1.1),Ie.position.copy(mn),Ie.lookAt(Gt.clone().addScaledVector(En,6)),xe.visible=n>=11,xe.visible&&(xe.tick(pe,!1),xe.rotation.y=Math.atan2(xe.position.x-L.x,xe.position.z-L.z)),Q.visible=!!a,pt.intensity=a?24:r===8?14:0,pt.position.copy(Gt),a){let tt=a;if(tt.u=xt(tt.u+W/1.36),tt.b&&tt.to.copy(tt.b.model.position),nn(tt,En,Q,pt,y(tt.b?.id)),tt.u===1){su(!1);let St=tt.b?.id||0;Fe(St),L.copy(tt.to),St&&(s.add(St),Ce(tt.b),m=m.filter(Rn=>Rn!==tt.b),d.splice(d.indexOf(tt.b),1),ee(St,tt.b.x+5,tt.b.z-4)),i||(re.animals=[...s],Ot()),a=null,nt(31),o.position.copy(L),ut(hs[St])}}me.visible=h>0,me.position.copy(L),me.position.y+=.55,me.scale.setScalar(.25+(1-h)*21);let Nn=u?1:.5-.5*he(pe*.019);Zt.material.uniforms.night.value=Nn,Zt.material.uniforms.high.value.set(2522563).lerp(ai(529484),Nn),$.fog.color.set(16768443).lerp(ai(5592962),Nn),Zt.material.uniforms.low.value.copy($.fog.color),fr.intensity=1.54-Nn*.81,$t.intensity=2.33-Nn*1.83,$t.target.position.copy(L),$t.target.updateMatrixWorld(),$t.position.copy(L).add(ue(35,44,-22)),V.position.copy(L).add(ue(-132,114,-376)),G.position.copy(V.position),U.position.copy(L),U.rotation.y=pe*.06,R.forEach((tt,St)=>{tt.position.set(59*N(pe*.13+St*.032),35+St*.4,60*he(pe*.13+St*.032)-56+St),tt.rotation.y=pe*.13,tt.children.forEach((Rn,Ji)=>Rn.rotation.z=(Ji?1:-1)*N(pe*5+St)*.49)}),O.rotation.y=pe,O.position.y=4+N(pe),oe.material.opacity=.13+.07*N(pe*2);for(let tt=0;tt<Ue.length;tt++){let St=Ue[tt];St.visible=!!Ge&&(r===1||r===6||r===8||yn<35),St.visible&&(St.position.lerpVectors(L,K.position,(tt+.5)/19),St.position.y=v(St.position.x,St.position.z)+.51+.16*N(tt+pe*3),St.rotation.y=$e)}if(pn.textContent=j[r],pn.hidden=!r&&(!!i||n!==11),Ke.hidden=!r,be){Ue.forEach(tt=>tt.visible=!1),be.tick(W,r,a,h,l,Ke);return}fe.hidden=!Ge&&!_e,Oe.hidden=Lt.size>=9,Oe.textContent=_e?"Story":"Lost towns",Z("#chapter").textContent=t[g(L.x,L.z)],jt(hs[r]),zt(Ge?r!==Ge[0]?Ge[0]?"Find a "+hs[Ge[0]].toLowerCase()+" near "+Ge[3]+". Click it to change bodies.":"Return to human form at the home tree.":yn<16?"Use "+Ge[4]+" inside the circle.":"Reach "+Ge[3]+" as a "+hs[r].toLowerCase()+".":"Your sister is home. Explore the valley."),an(Ge?Ge[3]+"   "+Ni(K.position):s.size+" species discovered");let Hn=De();Hn&&(zt(ye[n]),an("Memory "+(A+1)+" of 3    "+Ni(Hn)+(n===2?"    "+Math.round(Hn.y-L.y)+" m vertical":""))),_e&&ce()&&(zt("Find the blue ember and listen to the town\u2019s song."),an(Lt.size+" of 9 towns    "+Ni(ce())),K.visible=!1,Ue.forEach(tt=>tt.visible=!1)),z.nearby&&!a&&(zt("Listen to the lanterns to bring the town back to life."),an(lo[z.nearby.id][0]))}}function w1(i,e,t,n,s){let r=[[1,1,15,"Read the flood letter","The water reached the tower from below. Someone had sealed the old river."],[0,-12,5,"Excavate the buried spring","In the dry sand a stone wheel still turns."],[1,-5,-13,"Open the temple sluice","The river wakes under the market. A seed drifts to the shore."],[2,7,10,"Gather the last acorn","The tree bears a copper tag. It carries your name."],[0,13,-17,"Plant the acorn before the city","Roots grip the cliff where the east wall will stand."],[2,13,-17,"Climb the memory tree","From its crown you see a roof above the coming flood."],[3,0,-24,"Salvage the brass bell","A family of swifts is nesting in the bell."],[1,0,-9,"Warn the people","The bell rings three thousand years early. Lanterns climb the hill."],[3,-21,16,"Count the survivors","Everyone escaped except the keeper of the clock."],[0,-23,-17,"Uncover the keeper\u2019s sundial","A shadow points north, even at noon."],[2,3,-30,"Follow the shadow","The keeper carved a choice into the bark. One city or a living sea."],[1,0,-12,"Return to the sluice","The river is yours to name."]],o=re.step||0,a=Un($,0,0,0),l=se(),c=re.anchor,h=se(),u=[],f=1,d=!1;Zi(h,[[13,i(13,-17),-17,2.6]],[16756003,13457450,16767091]);for(let x=0;x<60;x++)u.push(B($,Tt,16769179,ge(-24,24),ge(6,13),ge(10,29),.17,.26,.17,!0));let m=_n(a,"",p,1.65,15);function y(){let x=r[o];x&&($e=Math.atan2(L.x-x[1],L.z-x[2])),wt=-.15}function g(x,b){re.ending=x,Ot(),re.orchard===6&&(re.ending="The living archive",Ot(),x=re.ending,b="The hive floats the archive above the water. At dawn the swifts return to the roof."),Yn.value=re.ending==="The high city"?333:1e3,Xt(x,b,a.position.clone(),6),pn.hidden=v.hidden=!0}function p(){if(_.use(f)||re.ending)return;if(o===r.length){g("The high city","You divert the river. The archive survives. The swifts never return.");return}if(!d){y();return}let x=r[o];if(f!==x[0])return ut("Move time to "+s[x[0]]);if(o===5&&!c)return ut("Pin the oak in Wildwood before the flood.");re.step=++o,Ot(),nt(26),[1,3,5,6,8,11,12].includes(o)?Xt(x[3],x[4],a.position.clone(),4.7):ut(x[4]),y()}Vn("Face the trail",p);let v=bt("Pin oak",()=>{if(o===r.length)return g("The floating city","You leave the gates open. The city sails on the branches of a tree you planted.");o===5&&f===2&&d&&(re.anchor=c=!0,Ot(),ut("This tree will survive the flood."))}),_=K1(i,e,s);if(Fn=()=>wi("River bees",ur.map((x,b)=>b<(re.orchard||0)?x[4]:x[3]),x=>x<(re.orchard||0))+wi("Letters from the flood",r.map((x,b)=>s[x[0]]+"    "+x[3]+(b<o?". "+x[4]:"")),x=>x<o),o){let x=r[o-1];L.set(x[1],0,x[2]+4),Yn.value=x[0]*333,y()}return(x,b)=>{f=Math.round(x);let S=r[o];if(h.visible=o>=5,h.scale.y=c?1:_t(.02,It(0,2,x)),u.forEach((T,R)=>{T.visible=o>=8,T.position.y=8+N(dt*.6+R)*2+R%9}),v.hidden=!(o===5&&d&&f===2&&!c||!S&&!re.ending),_.tick(f)){v.hidden=m.enabled=a.visible=!1;return}if(!S){a.visible=m.enabled=!1,zt(re.ending||"Choose what survives when the water returns."),jt("The keeper\u2019s choice"),an("12 of 12    "+s[f]),pn.hidden=!!re.ending,pn.textContent="Save the archive",v.textContent="Let the river run";return}let[E,C,w,M]=S;a.position.set(C,_t(i(C,w),e.position.y)+1.7+.23*N(dt*2),w),a.rotation.y=dt,d=Math.hypot(C-L.x,w-L.z)<6,m.enabled=a.visible=E===f,m.el.textContent=d?M:"Approach",pn.textContent=d?E===f?M:"Find "+s[E]:"Face the trail",jt(s[f]+"    "+Math.round(-5e3+x*3e3).toLocaleString("en-US")+" yr"),zt(M+". "+(f===E?"Approach the gold marker.":"Move time to "+s[E]+".")),an(Ni(a.position)+"    "+o+" of 12    "+(o>=7?"Brass bell":c?"Oak pinned":o>=4?"Acorn":"Flood letter"))}}function T1(i,e,t){let n=re.step||0,s=[0,1,1,2,3,3,4,2,1,4,0,0],r=["We stopped receiving weather reports before the stars went dark.","The mine is intact. Someone stripped its transmitter.","A child has scratched the frequency into a window.","The signal points to a hospital ship trapped in orbit.","The hull is cold. The flight recorder still has power.","A voice says, \u201CDo not bring us home until you find the cure.\u201D","A violet lichen grows on the sunless side of Rose.","The greenhouses can grow enough for all five colonies.","The furnace lights. The first capsules leave the surface.","The ship has answered. Two hundred heartbeats.","There is one last cable under the old observatory.","The radio fills with voices. For the first time in years, nobody is alone."],o=se(),a=Un(o,0,3,0),l=B(o,Ye,11828555,0,1,0,.23,2,.23),c=_n(a,"Tune",b,1.6,18),h=!1,u=0,f=0,d=0,m=!1,y=0,g=0,p=ue(),v=!1;for(let S=0;S<3;S++)ot(o,0,3,0,1.4+S*.23,16763779).rotation.x=Me/2;let _=$1(i,e),x=!1;function b(){if(x||n>=12||v)return;if(u!==s[n])return t(s[n]);if(f>.28){h=!h;return}if(!m){m=!0,y=0,g=0;return}if(Xe(N(g))<.43?(y++,nt(17+y*4),g=Me*.5):(ut("Wait for the center"),y=_t(0,y-1)),y>=1+Math.floor(n/4)){let E=n++;m=!1,h=!1,re.step=n,Ot(),Xt(e[u][5]+"    Transmission "+(E+1),E===11&&re.signals?.length===5?"Five rescue ships turn toward home. A gardener finally hears his daughter sing.":r[E],a.getWorldPosition(ue()),4.6,3)}}return Vn("Approach",b),Fn=()=>"<p>Walk around the planet or use Follow bearing. Start tuning beside the station. Pulse when the cursor crosses the middle of the dial. Later transmitters need consecutive pulses.</p>"+wi("Passengers",Dd.map((S,E)=>re.signals?.includes(E)?S:e[E][5]),S=>re.signals?.includes(S))+wi("Radio log",r.map((S,E)=>E<n?S:e[s[E]][5]),S=>S<n),(S,E,C,w,M)=>{v=!!M,u=E;let T=s[n];if(o.visible=c.enabled=!1,Z("#tuner").hidden=!0,x=_(S,u,v),x){h=m=!1;return}if(pn.hidden=!1,T===void 0){zt("Radio link restored. Explore the five colonies."),an("12 of 12"),jt(e[u][5]),pn.hidden=!0;return}if(v||T!==u){m=h=!1,zt("Take the signal to "+e[T][5]+"."),an(n+" of 12"),pn.textContent="Fall to "+e[T][5],jt(v?"Free fall":e[u][5]);return}let R=ue(N(n*2.74+.4),he(n*1.82+.8),-he(n*2.12)).normalize();if(f=C.angleTo(R),p.copy(R).projectOnPlane(C).normalize(),f<.23&&(h=!1),h&&S>0){let U=C.clone().applyAxisAngle(C.clone().cross(p).normalize(),ln(S*.48,f));C.copy(U),w.copy(R).projectOnPlane(C).normalize(),L.copy(i[T].position).addScaledVector(C,e[T][3]+1.7)}o.visible=!0,o.position.copy(i[T].position).addScaledVector(R,e[T][3]),o.quaternion.setFromUnitVectors(ue(0,1,0),R),a.rotation.y=dt,c.enabled=f<.28,f>.28&&(m=!1);let D=Math.atan2(p.dot(w.clone().cross(C)),p.dot(w));pn.textContent=m?"Pulse":f<.28?"Tune transmitter":h?"Stop":"Follow bearing",an(e[T][5]+"    "+n+" of 12    "+Math.ceil(f*e[T][3])+" m"),m?(g+=S*(1.63+n*.09),Ud(N(g)),jt("Pulses    "+y+" of "+(1+Math.floor(n/4))),zt(Xe(N(g))<.43?"Pulse now!":"Wait for the center.")):(zt("Walk around the planet to reach the transmitter."),jt(f<.28?"Signal locked":Xe(D)<.36?"\u2191 Straight ahead":D>0?"\u21BB Turn right":"\u21BA Turn left"))}}function E1(i,e){let t=[["A lens for the blind","Dew","Ice","Lens",[1,2,3,0],"Through the lens, a tiny city appears in the ash."],["A fire that can travel","Cinder","Coal","Lantern",[3,2,1,0],"Light returns to the glassmaker\u2019s desk. A moth circles it."],["A tree that remembers","Pip","Sprout","Frost pine",[1,3,2,0],"A tree grows a branch for each winter he spent alone."],["A shell for the sun","Quartz","Glass","Cradle",[2,3,1,0],"The shell opens. It is just big enough for a star."],["A new constellation","Star","Blue star","Living sun",[4,2,1,0],"The old man was building a morning. Now you can finish it."]],n=re.step||0,s=re.craft||0,r=[],o=0;for(let[v,_]of i.entries()){let x=Un(_,0,2,-2.8,[16760688,10221468,12053759,16745305,16769186][v]);x.scale.setScalar(.56),r.push({pedestal:x,t:_n(x,"Work",h,.04)})}let a=0,l=!1;function c(){Mn||l||m.active||s===3||!t[n]||t[n][4][s]!==a||tu(a,n*3+s,()=>h(!0))}function h(v=!1){if(m.active)return;let _=t[n];if(!l){if(a&&a!==_?.[4][s])return tu(a,f(a),null);if(!(!_||a!==_[4][s])){if(s<3&&v!==!0)return c();s++,nt(14+s*3),s===4?(n++,s=0,Xt(_[0],n===5&&re.garden===4?"Your grandfather steps out of the night garden. The sun rises for both of you.":_[5],r[a].pedestal.position.clone(),4.6)):ut(_[s]+" acquired"),re.step=n,re.craft=s,Ot()}}}function u(){let v=t[n];return v?s===0?"Gather "+v[1]:s===3?"Install "+v[3]:"Make "+v[s+1]:"Dawn restored"}function f(v){let _=oa.findIndex(b=>b[1]===v),x=oa.findIndex((b,S)=>b[1]===v&&(re.prisms?.[S]||0)<3);return x<0?_:x}let d=bt("Gather",h),m=j1(i[0],e),y=bt("Course book",()=>{gr(),Z("#courseList")?.scrollIntoView?.({block:"start"})});Fn=()=>"<p>Enter the named miniature. Roll to the gold gate to earn the material. Jump gaps with Space. Press Q to shrink through blue arches or grow to break red walls. Hold Shift to brake. Backspace leaves a course. The crystal lets you resume it. Take each finished piece to the observatory. The last portal opens after you build the cradle.</p>"+g1()+wi("Winter garden",gc.map(([v,,_],x)=>x<(re.garden||0)?_:v),v=>v<(re.garden||0))+wi("Glassmaker\u2019s notebook",t.map(v=>v[0]+". "+v[4].map(_=>e[_]).join(" \u2192 ")),v=>v<n);let g=se(i[0]),p=t.map((v,_)=>{let x=Un(g,(_-2)*1.26,5.4,-3,[10025727,16757849,11333753,16748735,16769423][_]);return x.scale.setScalar(.31),x});return{next(){return m.active?null:t[n]?.[4][s]},enter:m.enter,arrived(v){a=v,l=!1,c()},allowed:v=>v.to===4&&n<4?(ut("Build the cradle first"),!1):!0,tick(v,_,x,b){a=_,l=!!b;let S=t[n],E=S?.[4][s];p.forEach((M,T)=>{M.visible=T<n,M.rotation.y=dt});let C=_>0&&_!==E,w=C?"Practice "+oa[f(_)][0]:s===3?u():"Enter course";if(r.forEach(({pedestal:M,t:T},R)=>{M.rotation.y=dt,M.visible=T.enabled=R===_&&(C||R===E)&&!l,T.el.textContent=w}),y.hidden=l||m.active,d.hidden=l||!C&&a!==E,d.textContent=w,zt(S?S[0]+"    "+u()+" in "+e[E]+".":"The sun is home. Every world is open."),jt(e[_]+"    Depth "+x.length+"    "+n+" of 5"),an("Carrying "+(S?s?S[s].toLowerCase():"nothing":"sunlight")+(x.length?"    "+x.map(M=>e[M]).join(" \u203A "):"")),m.tick(_,x,b,n)){d.hidden=!0;for(let M of r)M.t.enabled=M.pedestal.visible=!1}return n===5&&(Zt.material.uniforms.low.value.set(16767371),Zt.material.uniforms.high.value.set(5676008)),n===5}}}var pc=[["The bell","My brother held the west door until his hands bled. This time I can hold it for him.",[-7,2],[7,2]],["The crossing","The keeper stole a second from everyone who entered. Follow the cold light.",[-10,-3],[0,4],[10,-3]],["The orchard","I planted three bells here. The roots remember the order.",[9,5],[-9,-3],[-3,2]],["Low tide","The tide recedes only when all four voices sing.",[-11,3],[-5,-3],[5,-3],[11,3]],["The choir","The youngest voice always starts last. Cross the amber marks before the blue ones.",[10,-4],[-10,4],[9,5],[-7,-3]],["One more morning","At last I hear his footsteps beyond the gate. He was holding it from the other side.",[-10,-3],[10,-3],[-5,3],[5,3],[0,-2]]],$h,Ed=()=>{},aa=!0;function A1(){let i=Zt.material.uniforms;i.realm={value:et},Zt.material.fragmentShader=Zt.material.fragmentShader.replace("void main()",`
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
 gl_FragColor=vec4(c,1.);`),P1(i),fr.groundColor.set(10781046),fr.color.set(12968703),$t.color.set(16767895),$t.shadow.radius=2;let e=[],t=[];$.traverse(l=>{l.isPoints&&(t.push(l),l.material.blending=Rs,l.material.depthWrite=!1),l.geometry?.type==="TorusGeometry"&&e.push(l)});let n=et===2?.83:et===0?.81:1.12;et!==2&&(fr.intensity=1.12,$t.intensity=3.15);let s=new Set;$.traverse(l=>{let c=l.material;!c||s.has(c)||!c.isMeshStandardMaterial||c.onBeforeCompile!==ri.prototype.onBeforeCompile||(s.add(c),c.onBeforeCompile=h=>{h.uniforms.sunClock=_o,h.vertexShader=`varying vec3 stonePos;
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
 #include <opaque_fragment>`)})});let r=[];function o(l,c,h,u,f,d){let m=new os(u,f,d);m.position.set(l,c,h),$.add(m),r.push(m)}if(!cn&&!gt&&(et===4&&qi||et===3)){for(let h of[-1,1])o(h*(et===4?7:3),3,et===4?2:-4,h<0?5300991:16750645,90,17);o(0,6,-10,16763750,165,24);let l=[],c=[];for(let h=0;h<170;h++){let u=h*2.4,f=26+h%23*2.2,d=6+27*(.5+.5*he(h*2.8)),m=N(u)*f,y=he(u)*f;l.push([m,d*.42-8,y,1.7,d,1.7,2105657,0,u,.06]),c.push([m,d*.92-8,y,1.77,.08,1.77,16763778,0,u])}if(ke($,Nt,l,!1),ke($,Nt,c,!1,new At),et===4){let h=se($,0,12,-25);for(let u=0;u<9;u++)ot(h,0,0,-u*.5,6+u*.88,u%2?16169829:8578047);for(let u=0;u<72;u++){let f=u*Me/36;Ee(h,16764805,10*he(f),10*N(f),0,u%6?1:4,.079,.1,!0).rotation.z=f}h.name="orrery"}}!gt&&et===0&&o(0,6,-9,16755257,220,26);for(let l of e)l.material.isMeshBasicMaterial&&l.material.color.r>.7&&!l.material.userData.hot&&(l.material.color.multiplyScalar(1.8),l.material.userData.hot=!0);let a=$.getObjectByName("orrery");Ed=()=>{a&&(a.rotation.z=dt*.056),et===2&&(fr.intensity=n+.32*(1-i.night.value),$t.intensity=3.33-2.57*i.night.value);for(let l=0;l<t.length;l++)t[l].material.opacity=.68+.22*N(l+dt*.85)}}function C1(){let i=new mi(1,1,{type:oi.extensions.has("EXT_color_buffer_float")?Ps:xi,depthTexture:new Qs(1,1),samples:0}),e=new mi(1,1,{depthBuffer:!1}),t=e.clone(),n=new Ln(new ei(2,2)),s=new ir(-1,1,1,-1,0,1);n.frustumCulled=!1;let r={src:{value:i.texture},lightMap:{value:e.texture},depthMap:{value:i.depthTexture},texel:{value:new vt},axis:{value:new vt},flare:{value:new H},realm:{value:0}};function o(c){return new Qn({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform sampler2D src,depthMap,lightMap;uniform vec2 texel,axis;uniform vec3 flare;uniform float realm;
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
 }`);return()=>{let c=Jn.width,h=Jn.height;(i.width!==c||i.height!==h)&&(i.setSize(c,h),e.setSize(Math.ceil(c/4),Math.ceil(h/4)),t.setSize(e.width,e.height),r.texel.value.set(1/c,1/h));let u=ue(.48,.34,-1).add(Ie.position).project(Ie);r.flare.value.set(u.x*.5+.5,u.y*.5+.5,u.z<1?1:0),oi.setRenderTarget(i),oi.render(it?.stage?.set||$,Ie),n.material=a,r.src.value=i.texture,r.axis.value.set(3/c,0),oi.setRenderTarget(t),oi.render(n,s),r.src.value=t.texture,r.axis.value.set(0,3/h),oi.setRenderTarget(e),oi.render(n,s),r.src.value=i.texture,n.material=l,oi.setRenderTarget(null),oi.render(n,s)}}function R1(){if(Ed(),!aa)return oi.render(it?.stage?.set||$,Ie);$h||($h=C1()),$h()}function wc(i,e,t){let n=B(i,new er(1,5),t,0,0,0,e);return n.material=n.material.clone(),n.material.flatShading=!1,yr(n,0,16,8,.14),n.material.onBeforeCompile=s=>{s.vertexShader=`varying vec3 globePosition;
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
 #include <opaque_fragment>`)},n}function I1(i,e){let t=[],n=[],s=Os(333);for(let[r,o,a,l,c,h,u]of e){for(let f=0;f<48;f++){let d=f*2.39996,m=s(2)-1,y=au(1-m*m),g=.16+s(.21);t.push([r+he(d)*y*l,o+m*c,a+N(d)*y*h,l*g,c*g*.62,h*g,u,s(.83),d,s(1)-.5])}n.push([r,o-c*.9,a,.12*l,c*1.8,.12*h,5649719,.3,r,.5])}ke(i,Tt,t,!1,new tr),ke(i,Ye,n)}var jh;function P1(i){typeof window>"u"||(jh??=new Yo().load(new URL("firmament.png",document.currentScript?.src||document.querySelector('script[src*="game.js"]')?.src||location.href).href),jh.colorSpace=$n,i.stars={value:jh},i.board={value:+!!gt},Zt.material.fragmentShader=`uniform sampler2D stars;uniform float board;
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
 gl_FragColor=vec4(c,1.);`))}function Ad(i){return new Qn({transparent:!0,depthWrite:!1,uniforms:{sea:{value:ai(i)},clock:_o,fogLight:{value:$.fog.color}},vertexShader:`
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
 }`})}function L1(i,e){let n=[],s=[8690262,13804355,10857347,9665953,11514942,14853715,7639649,11898550,13481559],r="",o=new bn,a=new dn;a.setAttribute("position",new Vt([-.046,0,0,.046,0,0,-.03,.62,.073,.03,.62,.073,0,1,.215],3)),a.setIndex([0,2,1,1,2,3,2,4,3]),a.computeVertexNormals();let l=new tr({side:Dn});l.onBeforeCompile=c=>{c.uniforms.clock=_o,c.vertexShader=`uniform float clock;
`+c.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 vec3 stem=instanceMatrix[3].xyz;
 transformed.x+=.18*sin(clock*2.+stem.x*.68+stem.z*.31)*position.y*position.y;`)};for(let c=0;c<9;c++){let h=new Wr(a,l,2400);h.receiveShadow=!0,h.frustumCulled=!1,$.add(h),n.push(h)}return()=>{let c=Math.round(L.x/16),h=Math.round(L.z/16),u=c+"/"+h,f=aa&&L.y-i(L.x,L.z)<20;for(let m of n)m.visible=f;if(!f||u===r)return;r=u;let d=[];for(let m=c-1;m<=c+1;m++)for(let y=h-1;y<=h+1;y++){let g=n.find(x=>x.userData.x===m&&x.userData.z===y);if(g){d.push(g);continue}let p=n.find(x=>!d.includes(x)&&(x.userData.x==null||Xe(x.userData.x-c)>1||Xe(x.userData.z-h)>1));p.userData={x:m,z:y},d.push(p);let v=Os(14e4+m*491+y),_=0;for(let x=0;x<2400;x++){let b=(m+v()-.5)*16,S=(y+v()-.5)*16,E=i(b,S);E<.28||E>58||Xe(b)<36&&Xe(S)<36||(o.position.set(b,E-.062,S),o.rotation.y=v(tn),o.scale.set(1.1,.3+v(.72),1),o.updateMatrix(),p.setMatrixAt(_,o.matrix),p.setColorAt(_++,ai(s[e(b,S)]).multiplyScalar(.46+v(.84))))}p.count=_,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0)}}}function D1(i,e){let t=se(),n=[13189670,16767619,1602415],s=[];for(let o=0;o<7;o++){let a=se(t);s.push(a),B(a,we,6764849,0,.06,0,.43,.28,1.43),B(a,Ye,6963253,0,1.21,0,.04,2.4,.04);let l=new dn;l.setAttribute("position",new Vt([0,.57,-.06,0,2.37,0,.16,.74,1.12,-.09,.6,-.84,0,2.28,-.04,0,.61,0],3)),l.computeVertexNormals(),B(a,l,new Xn({color:n[o%3],side:Dn}))}let r=[];for(let o=0;o<18;o++){let a=o%2?1:-1,l=a*(6.52+o%3*.12),c=9-o*1.92;B(i,Ye,7554600,l,2,c,.053,6,.053);let h=Ee(i,n[o%3],l+a*.53,4.27,c,1.06,1.37,.048);r.push(h),Ee(i,16758595,l+a*.53,3.67,c,1.12,.084,.067,!0)}return o=>{t.visible=e.position.y>-1.51,t.position.y=e.position.y,s.forEach((a,l)=>{let c=39-(o*1.4+l*12)%84;a.position.set(7*N(c*.13)+N(l*3.45)*.47,.065*N(o*1.7+l),c),a.rotation.set(.032*N(l+o),Math.atan(.91*he(c*.13)),.065*he(o*1.7+l))}),r.forEach((a,l)=>a.rotation.y=.29*N(o*2+l))}}function Cd(i){let t=new Float32Array(5850),n=new dn,s=new kn(t,3);n.setAttribute("position",s);let r=i.region===10||i.region===1,o=new Vo(n,new js({color:r?16777215:10676479,opacity:r?.59:.38,transparent:!0,depthWrite:!1})),a=Os(i.code+37),l=Ct(975,()=>[a(46),a(30),a(48)]);return o.frustumCulled=!1,$.add(o),(c,h)=>{if(o.visible=h,!!h){for(let u=0;u<975;u++){let[f,d,m]=l[u],y=6*u,g=(f+c*4)%46-23,p=15-(d+c*(r?3:20))%30;t[y]=g,t[y+1]=p,t[y+2]=m-24,t[y+3]=g+(r?.072:.151),t[y+4]=p-(r?.08:.79),t[y+5]=m-24}s.needsUpdate=!0,o.position.copy(L)}}}var Tc=-999,ti=null,gt=!1,fc=0,Qh=0,Ft;var fu=[["Salt delta","River of glass","Cradle valley","Rose quarry","Stone gardens","Wind terraces","Floodplain","Amber caves","Twin marshes","Clock forest","Sunken capital","Headwaters"],["Perihelion","Pale giants","Reef of moons","The divide","Coronal sea","Nebula nine","Graveyard","Hall of ice","Falling stars","Red tide","Binary dawn","Aphelion"],["Redleaf basin","Starfall cliffs","Juniper coast","Knife ridge","Honey terraces","Copper wood","Lavender reach","Wind cathedral","Iris marsh","Black sails","White teeth","Saffron flats"],["Sea glass","Moth lantern","Winter seed","Black mirror","Fountain","Paper sun","Cloud pearl","Ivory tower","Rain barrel","Snow globe","Prism garden","Grand Orrery"],["The pier","Embalmer","Ash fields","Priory","Silent wells","The vault","Chapel","Iron bridge","Lighthouse","River mouth","The choir","Last crossing"]],xo=[["Water remembers","The inland sea has receded. Reach back into the past and reroute the aqueducts before the wells run dry.","A heron lands beside the first full cistern. A village can return."],["Drift pilots","The last courier missed her burn. Trace her route and carry her cargo through the gravity wells.","The mail pod opens. Families read their first letters in years."],["The great migration","Something is driving the animals out of their homes. Lead the stragglers across the valley before the herds separate.","At the edge of the valley, the herd answers your call."],["The light inside","A mirror broke inside the last snow globe. Restore the paths of light that keep the sleeping cities warm.","The smallest window in the smallest house lights up."],["The ferryman","Each door remembers who stood at its threshold. Leave echoes at the seals to guide the lost through the maze.","A boat slips from the pier with every seat filled."]];function Os(i){let e=(i+1)*1597334677>>>0;return(t=1)=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296*t)}function Ct(i,e){return Array.from({length:i},(t,n)=>e(n))}var Rd=i=>"elsewhere.atlas.1."+i;function Id(i){try{return JSON.parse(localStorage.getItem(Rd(i)))||{}}catch{return{}}}function U1(){try{localStorage.setItem(Rd(et),JSON.stringify(ti))}catch{}}function Xi(){gt&&(ti.runs[gt-1]=Ft,U1())}function mc(i){gt&&Xi(),cn=!1,gt=i,Ei(et)}function F1(i){if(ti=Id(i),ti.runs??={},Yn.oninput=null,Yn.setAttribute?.("aria-label",gt&&i===1?"Heading":"Time"),fc=0,Qh=4,Z("#trips").textContent=gt?"Atlas":"Expeditions",Z("#choose").textContent=gt?"Story":"Games",Z("#reset").textContent=gt?"Retry leg":"\u21BB Retry",Z("#fresh").hidden=!!gt,Z("#replay").hidden=!!gt,!gt){[Zx,Jx,Td,$x,qi?jx:i1][i]();return}let e=gt-1,t=Math.floor(e/12),n=e%12;Ft=ti.runs[e]??={leg:0,seconds:0,errors:0},ti.recent=e,Ft.done&&(Ft.leg=0,Ft.done=!1,Ft.errors=Ft.seconds=0,Ft.camp=0,Ft.assists=0);let s=Ft.leg,r=6+Math.floor(n/3)+Math.floor(t/4),o=Math.min(11,Math.floor((t+n)/2)+Math.floor(s/4)),a={id:e,region:t,index:n,leg:s,count:r,difficulty:o,name:fu[i][t],code:1+e*37+s+et*100003};a.random=Os(a.code);let l=a.name+"    Route "+(n+1);Z("#chapter").textContent=l;let c=xo[i],h=!1;a.hint=()=>{Ft.assists=(Ft.assists||0)+1,Xi()},a.fail=()=>{Ft.errors++,Xi()},a.advance=()=>{if(h)return;h=!0,Ft.leg++,Ft.best=Ft.leg===r?ln(Ft.best||1/0,Ft.seconds):Ft.best,Ft.leg===r&&(Ft.done=!0,Ft.clean=Ft.clean||!Ft.errors&&!Ft.assists),Xi(),nt(19),nt(26),Z("#tools").replaceChildren(),Yn.hidden=!0;let d=Ft.done;for(let m of ha)m.enabled=!1;fs=null,zt(d?c[2]:"Checkpoint saved. Continue when ready."),jt(d?"Expedition complete":Ft.leg+" of "+r+" complete"),an(l+"    "+vc(Ft.seconds)+"    "+Ft.errors+" misses    "+(Ft.assists||0)+" assists"),Zn=()=>{},Vn(d?"Return to atlas":"Continue",()=>{d?du():Ei(et)}),d&&Xt(a.name,c[2],null,4.4)},a.status=d=>an(s+1+" of "+r+"    "+d),[O1,z1,W1,k1,H1][i](a);let u=Zn;Zn=d=>{h||(!document.hidden&&d>0&&(dt-Tc<24||Object.values(Kt).some(Boolean)||Ti.some(Boolean))&&(Ft.seconds+=d,ti.active=(ti.active||0)+d,fc+=d,fc>Qh&&(Qh=fc+5,Xi())),u(d))};let f=Fn;Fn=()=>"<h3>"+l+"</h3><p>"+c[1]+"</p><p>Leg "+(s+1)+" of "+r+"    "+vc(Ft.seconds)+" in this expedition    "+Ft.errors+" misses    "+(Ft.assists||0)+" assists</p>"+(f?.()||""),Xi()}function vc(i){return Math.floor(i/60)+"m "+Math.floor(i%60)+"s"}function du(){if(!Z("#book").hidden){Z("#book").hidden=!0;return}gr(),Z("#replay").hidden=Z("#fresh").hidden=!0,Z("#manual").hidden=!0,Z("#tabs").hidden=!0;let i=ti.recent||0,e=Object.values(ti.runs),t=e.filter(s=>s.best!=null).length,n=s=>{Z("#entries").innerHTML="<small>"+Mc[et]+" expeditions</small><h2>"+xo[et][0]+"</h2><p>"+xo[et][1]+"</p><p>"+t+" of 144 finished    "+e.filter(a=>a.clean).length+" flawless    "+vc(ti.active||0)+' active</p><div class="row" id="quick"></div><hr><div class="row" id="region"></div><div id="atlasGrid"></div><p>Choose any route. Each leg saves automatically when you finish it. Your story has a separate save.</p>';function r(a,l,c){let h=document.createElement("button");return h.textContent=l,h.onclick=c,Z(a).append(h),h}r("#quick",gt?"Back to story":"Keep playing story",()=>{cn?Cc(!1):gt?mc(0):gr()});let o=ti.runs[i];o?.done||(r("#quick",o?"Continue route "+(i+1):"Begin route 1",()=>mc(i+1)).className="active"),r("#region","\u2039 Prev",()=>n((s+11)%12)),r("#region",s+1+"    "+fu[et][s],()=>{}),r("#region","Next \u203A",()=>n((s+1)%12));for(let a=0;a<12;a++){let l=s*12+a,c=ti.runs[l],h=6+Math.floor(a/3)+Math.floor(s/4),u=c?.done?"Replay    "+vc(c.best):c?.leg?"Resume    "+c.leg+" of "+h:h+" legs",f=r("#atlasGrid","",()=>mc(l+1));f.innerHTML="<strong>"+String(l+1).padStart(3,"0")+(c?.clean?" \u2726":c?.best?" \u2713":"")+"</strong>"+u,c&&!c.done&&(f.className="active")}};n(Math.floor(i/12))}Z("#trips").onclick=du;Z("#choose").onclick=()=>{Fs(!1),cn?Cc(!1):gt?mc(0):document.body.classList.toggle("switching")};Z("#quality").onclick=()=>{aa=!aa,Z("#quality").textContent=aa?"FX on":"FX off"};function N1(){if(!gt){M1();return}let i="arrival"+et;Ft.seen&&mo.has(i)||(mo.add(i),Ft.seen=!0,Xi(),Xt(fu[et][Math.floor((gt-1)/12)],xo[et][1],null,5))}function Ec(i){Ns(...[[1325928,16757619],[395300,4079710],[2381945,15445129],[2364478,13330321],[1052969,6771301]][et],.006),Zt.material.uniforms.night.value=et===0?.18:.86,Us(2200);let t=[];for(let s=0;s<160;s++){let r=ge(0,tn),o=ge(48,115),a=ge(1,4),l=ge(3,26);t.push([o*N(r),-8,o*he(r),a,l,a,3028294,0,r,.09])}(et===0||et===4)&&ke($,et===4?Nt:Tt,t,!1),Zt.material.uniforms.high.value.offsetHSL(i.region*.037,0,0),Zt.material.uniforms.low.value.offsetHSL(i.region*.037,0,0);let n=new os([16760680,9038591,16768899,16752093,7065087][et],240,38);n.position.set(-5,9,-4),$.add(n)}function Ac(i,e=.8){let t=i*(1.1+_t(0,1.38-Ie.aspect)*.4);Ie.position.set(0,t*N(e),t*he(e)),Ie.lookAt(0,0,0)}function pu(i,e){let t={obj:i,fn:e,enabled:!0,range:300};return ha.push(t),t}var _c=[[0,-1],[1,0],[0,1],[-1,0]];function Ds(i,e,t){let n=i%t+_c[e][0],s=Math.floor(i/t)+_c[e][1];return n<0||s<0||n>=t||s>=t?-1:s*t+n}function Pd(i,e){let t=Math.floor(e(i*i)),n=Ct(i*i,()=>[]),s=new Set([t]),r=[t];for(;r.length;){let o=Math.floor(e(r.length)),a=r[o],l=Ct(4,u=>u).filter(u=>Ds(a,u,i)>=0&&!s.has(Ds(a,u,i)));if(!l.length){r.splice(o,1);continue}let c=l[Math.floor(e(l.length))],h=Ds(a,c,i);s.add(h),r.push(h),n[a].push(c),n[h].push((c+2)%4)}return{start:t,lanes:n}}function O1(i){Ec(i);let e=4+Math.floor(i.difficulty/3),t=i.random,{start:n,lanes:s}=Pd(e,t),r=Ct(e*e,S=>S===n?0:Math.floor(t(4))),o=2.25,a=[],l=0,c=[],h=[],u=0,f=0,d=-1;ua(1467515,-1.8);let m=se(),y=[12810568,3971205,6317198],g=i.difficulty<2?1:i.difficulty<7?2:3,p=Ct(e*e,S=>S%g),v=bt("Next era",()=>{l=(l+1)%g,x()});v.hidden=g===1;function _(S){if(S!==n){if(p[S]!==l){ut("Switch to "+["dawn","noon","dusk"][p[S]]);return}a.push(S),r[S]=(r[S]+1)%4,nt(10+S%e),f++,x()}}for(let S=0;S<e*e;S++){let E=(S%e-(e-1)/2)*o,C=(Math.floor(S/e)-(e-1)/2)*o,w=se(m,E,0,C),M=se(w),T=se(M);Ee(w,2503489,0,-1.12,0,2.17,2.2,2.17);let R=Ee(w,y[p[S]],0,0,0,2.11,.19,2.11),D=new At({color:16245171});B(T,Ye,D,0,.15,0,.24,.13,.24);for(let G of s[S]){let K=se(T);K.rotation.y=-G*Me/2,Ee(K,3159108,0,.12,-.54,.53,.12,1.14),Ee(K,D,0,.2,-.54,.24,.06,1.14)}let U=se(w);S===n?Un(U,0,.95,0,10289151).scale.setScalar(.51):s[S].length===1&&(B(U,Ye,16767650,0,.51,0,.28,.68,.28),B(U,Ht,14052152,0,1,0,.46,.48,.46));let V=B(w,Tt,y[p[S]],-.76,.19,-.76,.12,.12,.12,!0);pu(w,()=>_(S)),c.push({a:T,light:D,top:R,crown:U,marker:V,tile:w})}function x(){let S=new Set([n]);for(let E of S)for(let C of s[E]){let w=(C+r[E])%4,M=Ds(E,w,e);M>=0&&s[M].includes((w+6-r[M])%4)&&S.add(M)}u=S.size,c.forEach(({a:E,light:C,top:w,marker:M},T)=>{E.rotation.y=-r[T]*Me/2,C.color.set(S.has(T)?3599359:16770474).multiplyScalar(S.has(T)?2.15:.83),w.material=vo[y[p[T]]+!1],w.visible=p[T]===l||T===n,M.visible=!w.visible}),u===e*e&&i.advance()}Vn("Undo",()=>{if(!a.length)return;let S=a.pop();r[S]=(r[S]+3)%4,x()}),bt("Trace fault",()=>{let S=s.findIndex((E,C)=>E.some(w=>!E.includes((w+r[C])%4)));S>=0&&(d=S,l=p[S],x(),ut("Turn the raised tile "+(4-r[S])+" times"),i.hint())}),Fn=()=>"<p>Turn tiles to connect every channel to the crystal. Blue channels carry water. In later regions each era unlocks a different set of raised tiles. All three eras share one network.</p>",Z("#keys").textContent="Click a tile to turn it clockwise    Space undoes one turn";function b(){Ac(e*2.88,1.12);for(let[S,E]of c.entries())E.tile.position.y=hn(E.tile.position.y,S===d?.38:E.top.visible?.12:0,.16),S===d&&!s[S].some(C=>!s[S].includes((C+r[S])%4))&&(d=-1);Zt.material.uniforms.night.value=l*.34,zt(g===1?"Turn the aqueducts. Supply every tile with blue water.":"Turn raised tiles. Change era to reach the others."),i.status(u+" of "+e*e+" irrigated"),jt(["Dawn","Noon","Dusk"][l]+"    "+f+" turns")}Zn=b,b(),x()}function k1(i){Ec(i);let e=i.random,t=4+Math.floor(i.difficulty/4),n=i.difficulty>=7?3:2,s=i.index%4,r=["Cross","Diagonals","Row and column","Ring"][s],o=Ct(t*t,v=>Ct(t*t,_=>{let x=Xe(v%t-_%t),b=Xe(Math.floor(v/t)-Math.floor(_/t));return[x+b<=1,x===b&&x<=1,x===0||b===0,_t(x,b)<=1][s]?_:-1}).filter(_=>_>=0)),a=Ct(t*t,()=>0),l=[],c=Ct(t*t,()=>0),h=-1,u=0;function f(v,_){for(let x of o[v])c[x]=(c[x]+n+_)%n;a[v]=(a[v]+n+_)%n}function d(){if(c.flatMap((_,x)=>_?[x]:[]).length<4)return!0;for(let _=0;_<a.length;_++){f(_,1);let x=c.flatMap((S,E)=>S?[E]:[]),b=x.length===0||x.every(S=>c[S]===n-1)&&o.some(S=>S.length===x.length&&S.every((E,C)=>x[C]===E));if(f(_,-1),b)return!0}return!1}for(let v=0;v<64;v++){a.fill(0),c.fill(0);for(let _=0;_<6+i.difficulty+i.leg+i.id%3;_++)f(Math.floor(e(t*t)),1);if(!d())break}let m=[],y=[16762730,5560831,16671932];function g(v){l.push(v),f(v,1),h=-1,u++,nt(12+2*(v%t)),c.every(_=>!_)&&i.advance()}let p=se();for(let v=0;v<t*t;v++){let _=v%t,x=Math.floor(v/t),b=se(p,(_-(t-1)/2)*3,0,(x-(t-1)/2)*3),S=B(b,Ye,1382199,0,-.48,0,1.23,.77,1.23),E=B(b,new Li(1.04,24,18),new Xo({color:11262716,transparent:!0,opacity:.18,depthWrite:!1,roughness:.12,metalness:.42}),0,.74,0),C=se(b,0,.6,0),w=new At({color:16777215}),M=ot(b,0,.04,0,1.16);M.material=w,M.rotation.x=Me/2;let T=B(C,new Ts(.64),w);for(let D=0;D<7;D++)B(C,Tt,w,.72*he(D*.9),.09*N(D*2),.72*N(D*.9),.067);let R=ot(b,0,.77,0,.92);R.material=w,pu(b,()=>g(v)),m.push({m:w,inner:C,a:b,satellite:R,gemShape:T})}Vn("Undo",()=>{l.length&&f(l.pop(),-1),h=-1}),bt("Reveal move",()=>{h=a.findIndex(v=>v!==0),h>=0&&(i.hint(),ut("Turn the raised star "+(n-a[h])+" time"+(n-a[h]>1?"s":"")))}),Fn=()=>"<p>A click changes the selected globe and its neighbors in the indicated pattern. Turn every globe gold. The late puzzles add pink between blue and gold. The raised hint always has a route back to gold.</p>",Z("#keys").textContent="Click to change a group    Space to undo",Zn=()=>{Ac(t*3.94,1.1);let v=0;m.forEach(({a:_,m:x,inner:b,satellite:S,gemShape:E},C)=>{let w=c[C];w||v++,x.color.set(y[w]).multiplyScalar(1.64),b.rotation.y=dt*(w+1)*.36,S.rotation.x=w===0?1.55:w===1?.19:-.72,_.position.y=hn(_.position.y,C===h?.85:0,.12),E.scale.y=w===0?.58:1.16}),zt("Turn every globe gold. Each move affects a "+r.toLowerCase()+"."),i.status(v+" of "+c.length+" restored"),jt(r+"    "+u+" turns    "+(n===2?"Blue \u2192 gold":"Blue \u2192 pink \u2192 gold"))}}function iu(i,e,t,n=ue(-11,.65,0)){let s=n.x,r=n.z,o=he(e)*t,a=N(e)*t,l=[ue(s,.65,r)];for(let c=0;c<900;c++){for(let h of i){let u=h.x-s,f=h.z-r,d=u*u+f*f;if(d<h.s*h.s)return l;let m=h.mass/((d+.24)**1.5*90);o+=u*m,a+=f*m}if(s+=o/90,r+=a/90,Xe(r)>9.7||Xe(s)>12.5)return l;l.push(ue(s,.65,r))}return l}function B1(i){let e=i.random;for(let n=0;n<40;n++){let s=Ct(2+Math.floor(i.difficulty/4),c=>({x:-5+3.7*c+e(1.6),z:(c%2===0?-1:1)*(1.5+e(4.3)),s:.82+e(1.05),mass:28+e(65)})),r=(Math.floor(e(101))-50)*Me/180,o=5+Math.floor(e(60))*.1,a=iu(s,r,o),l=a.findIndex(c=>c.x>9.4);if(l>0)return{wells:s,angle:r,power:o,trace:a.slice(0,l+1)}}let t=[{x:0,z:-4,s:1.5,mass:42},{x:0,z:4,s:1.5,mass:42}];return{wells:t,angle:0,power:9,trace:iu(t,0,9).filter(n=>n.x<=10)}}function z1(i){Ec(i);let e=B1(i),{wells:t}=e,n=Ct(2+Math.floor(i.difficulty/4),M=>e.trace[Math.round((e.trace.length-1)*(M+1)/(2+Math.floor(i.difficulty/4)))]),s=[];for(let[M,T]of t.entries()){let R=se($,T.x,.65,T.z);wc(R,T.s,[14179897,5416644,12089009,7843455][M]);let D=ot(R,0,0,0,T.s*1.43);D.rotation.x=1.24,D.rotation.y=M,s.push(R)}let r=n.map((M,T)=>{let R=se($,...M.toArray()),D=ot(R,0,0,0,.92,10158079);D.rotation.x=Me*.5;let U=ot(R,0,0,0,.77,16318463);return U.rotation.x=Me*.5,T===n.length-1&&Un(R,0,0,0).scale.setScalar(.52),R}),o=se();B(o,Ht,16774064,0,0,0,.22,.91,.22,!0).rotation.z=-Me/2;let a=B(o,Tt,6155775,-.48,0,0,.29,.12,.14,!0),l=[],c=Ct(100,()=>B($,Tt,14743551,0,0,0,.044,.044,.044,!0)),h=0,u=8,f=0,d=0,m=!1,y=!1,g=i.difficulty>=2||i.leg>=2,p=ue(-11,.65,0),v=()=>{if(!d)return[e.angle*180/Me,e.power];let M=e.trace.indexOf(n[d-1]),T=e.trace[M].clone().sub(e.trace[M-1]).multiplyScalar(90);return[Math.atan2(T.z,T.x)*180/Me,T.length()]};function _(){[h,u]=v(),y=!0,S(),ut("Flight computer aligned")}let x=se(o);for(let M of[-1,1])B(x,Tt,8112895,-.14,0,M*.23,.39,.08,.14,!0),B(x,Ht,16756066,-.5,0,M*.23,.1,.56,.1,!0).rotation.z=Me/2;let b=Ct(28,()=>B($,Tt,7536639,0,0,0,.1,.06,.1,!0));function S(){l=iu(t,h*Me/180,u,p),c.forEach((M,T)=>{M.visible=T*4<l.length,M.visible&&M.position.copy(l[T*4])}),Yn.value=500+h/(d?.36:.14),o.position.copy(l[0]),o.rotation.y=-h*Me/180}function E(M,T){if(m)return;y=!1;let R=d?180:70;h=xt(h+M,-R,R),u=xt(Math.round((u+T)*10)/10,d?1:4,d?30:13),S()}function C(){if(m){w();return}f=0,m=!0,nt(16)}function w(){m=!1,y&&(d=0,p=ue(-11,.65,0),y=!1),i.fail(),ut(d+" gates cleared. Adjust your course."),g||(d=0),f=0,S()}Vn("Launch",C),bt("\u2212 2\xB0",()=>E(-2,0)),bt("+ 2\xB0",()=>E(2,0)),bt("\u2212 thrust",()=>E(0,-.25)),bt("+ thrust",()=>E(0,.25)),bt("Navigator",()=>{m||(i.hint(),_())}),Yn.hidden=!1,Yn.value=500,Yn.oninput=()=>E(Math.round((+Yn.value-500)*(d?.36:.14))-h,0),fs=M=>{M==="KeyA"&&E(-1,0),M==="KeyD"&&E(1,0),M==="KeyW"&&E(0,.1),M==="KeyS"&&E(0,-.1)},Fn=()=>"<p>Set your heading and thrust to cross the gates from left to right. Dots preview the first part of your trajectory. Heavy worlds bend the route. Later routes dock at each ring. Set a new heading and speed before you leave. Navigator flies a valid route and counts as an assist.</p>",Z("#keys").textContent="A and D heading    W and S thrust    Space launch or abort",S(),Zn=M=>{if(Ac(24,1.38),b.forEach((T,R)=>{let D=Math.floor(f)-R*2;T.visible=m&&D>=0&&D<l.length,T.visible&&(T.position.copy(l[D]),T.scale.setScalar(.094*(1-R/28)))}),s.forEach((T,R)=>T.rotation.y=dt*.09*(R+1)),r.forEach((T,R)=>{T.rotation.y=dt,T.visible=R>=d}),a.scale.x=.34+.16*N(dt*37),m){let T=f+M*90;for(let R=Math.floor(f)+1;R<=Math.floor(T);R++){if(R>=l.length){w();return}o.position.copy(l[R]);let D=l[R].clone().sub(l[R-1]);if(o.rotation.y=-Math.atan2(D.z,D.x),l[R].distanceTo(n[d])<.91){if(nt(14+d*4),d++,d===n.length){i.advance();return}if(g&&!y){p=n[d-1],f=0,m=!1,h=0,u=8,S(),ut("Docked. Set the next burn.");return}}}f=T}zt(g?"Dock at each ring. Adjust your next burn before launch.":"Bend your flight through all "+n.length+" rings. Avoid the planets."),i.status(d+" of "+n.length+" gates"),jt(Math.round(h)+"\xB0    "+u.toFixed(1)+" thrust"),pn.textContent=m?"Abort":"Launch"}}function V1(i){let e=6+Math.floor(i.difficulty*.5),t=i.random,{start:n,lanes:s}=Pd(e,t),r=[n],o={};o[n]=-1;for(let u of r)for(let f of s[u]){let d=Ds(u,f,e);o[d]===void 0&&(o[d]=u,r.push(d))}let a=r.pop(),c=r.filter(u=>u!==n&&s[u].length===1).concat(r.filter(u=>u!==n&&s[u].length>1)),h=[];for(;h.length<2+Math.floor(i.difficulty/3);)h.push(c.splice(Math.floor(t(ln(c.length,8))),1)[0]);return{n:e,start:n,lanes:s,seals:h,exit:a,pred:o}}function H1(i){Ec(i);let{n:e,start:t,lanes:n,seals:s,exit:r}=V1(i),o=t,a=[t],l=[],c=0,h=o,u=U=>ue((U%e-(e-1)/2)*2,.56,(Math.floor(U/e)-(e-1)/2)*2),f=[],d=[],m=[],y=[];n.forEach((U,V)=>{let G=u(V);d.push([G.x,-.48,G.z,1.98,.86,1.98,V%2?3556958:2502729]);let K=Ee($,new At({transparent:!0,opacity:0,depthWrite:!1}),G.x,.16,G.z,1.96,.04,1.96);pu(K,()=>{b.length||c>0||(b=g(V))});for(let O of[0,1,2,3]){if(U.includes(O)||O===0&&V>=e||O===3&&V%e!==0)continue;let X=G.x+_c[O][0],oe=G.z+_c[O][1];f.push([X,.38,oe,O%2?.14:2.06,.85,O%2?2.06:.14,8939612]),m.push([X,.83,oe,O%2?.06:2,.042,O%2?2:.06,16759157])}}),ke($,Nt,f),ke($,Nt,d),ke($,Nt,m,!1,new At);function g(U){let V=new Map([[o,[]]]);for(let[G,K]of V){if(G===U)return K;for(let O of n[G]){let X=Ds(G,O,e);V.has(X)||V.set(X,[...K,X])}}return[]}function p(U){let V=se();return B(V,Ht,U,0,0,0,.38,1,.38,!0),B(V,we,U,0,.54,0,.24,.24,.24,!0),V}let v=p(16740918);v.position.copy(u(o));let _=ot($,...u(t).toArray(),.67);_.rotation.x=Me/2;let x=Un($,...u(r).toArray());x.scale.setScalar(.6);let b=[],S=0,E=0,C=s.map(U=>{let V=ot($,...u(U).toArray(),.69,9299967);return V.rotation.x=Me/2,V}),w=Ct(Math.min(4,Math.floor((i.difficulty+1)/3)),U=>{let V=se();B(V,we,16724553,0,0,0,.39,.39,.39,!0),ot(V,0,0,0,.6,16724553).rotation.x=Me/2;let G=Ct(e*e,X=>X).filter(X=>X!==t&&X!==r&&!s.includes(X)),K=G[Math.floor(i.random(G.length))],O=[K];for(let X=0;X<5;X++){let oe=n[K];K=Ds(K,oe[Math.floor(i.random(oe.length))],e),O.push(K)}return{t:V,route:O.concat(O.slice(1,-1).reverse())}});function M(){if(s.indexOf(o)<0||c>0||l.some(V=>V.end===o)){ut("Stop on an empty cyan seal first");return}l.push({end:o,steps:a.slice(),pawn:p(8519679)}),T(),nt(22)}function T(){b=[],o=h=t,v.position.copy(u(t)),a=[t],c=S=0}Vn("Rewind",M),bt("Return to entrance",T),bt("Undo echo",()=>{l.length&&$.remove(l.pop().pawn),T()});function R(U){c>0||!n[o].includes(U)||(b=[Ds(o,U,e)])}fs=U=>R(["KeyW","KeyD","KeyS","KeyA"].indexOf(U)),Z("#keys").textContent="Click a floor tile to walk    WASD step    Space rewind",bt("Freeze sentries",()=>{w.length&&(i.hint(),w.forEach(U=>U.t.visible=!1),w.length=0,ut("Sentries frozen"))}).hidden=!w.length,Fn=()=>"<p>Send the orange keeper to a cyan ring. Rewind to leave a copy. Once all rings hold echoes, reach the gold exit. Red sentries reset the active walk. You can make short moves to wait for a gap.</p>",Zn=U=>{Ac(e*2.77,1.29),S+=U,!c&&b.length&&(h=o,o=b.shift(),c=.21,a.push(o)),c=_t(0,c-U),v.position.lerpVectors(u(h),u(o),1-c/.21),l.forEach(G=>{let K=S/.21,O=ln(G.steps.length-1,Math.floor(K));G.pawn.position.lerpVectors(u(G.steps[O]),u(G.steps[ln(O+1,G.steps.length-1)]),K%1)}),E=0,C.forEach((G,K)=>{let O=l.some(X=>X.end===s[K]&&S>=(X.steps.length-1)*.21);O&&E++,G.visible=!O});let V=E===s.length;for(let[G,K]of w.entries()){let O=S*(1.2+G*.2),X=Math.floor(O)%K.route.length;K.t.position.lerpVectors(u(K.route[X]),u(K.route[(X+1)%K.route.length]),O%1),!V&&o!==t&&!s.includes(o)&&v.position.distanceTo(K.t.position)<.57&&(T(),i.fail(),ut("Caught. Your echoes remain."))}if(x.rotation.y=dt,x.scale.setScalar(V?.88:.39),!c&&o===r&&V){i.advance();return}zt(V?"Reach the gold exit.":l.length===C.length?"Wait for the echoes to arrive.":"Walk to each cyan seal and rewind."+(w.length?" Dodge red sentries.":"")),i.status(E+" of "+C.length+" seals"),jt(D())};function D(){return a.length-1+" steps    "+l.length+" echoes"}}function G1(i){let e=i.random,t=[[0,0],[-500,570],[-615,-610],[-495,154],[624,23],[10,-635],[-20,650],[158,-318],[-652,3],[-655,-316],[632,-595],[647,689]],[n,s]=t[i.region];n+=e(290)-145,s+=e(290)-145;let r=e(tn),o=4+Math.floor(i.difficulty/3),a=Ct(o,(c,h)=>{r+=e(1.95)-.975;let u=118+e(128);function f(d){return Xe(d)>923?Math.sign(d)*(1846-Xe(d)):d}return n=f(n+N(r)*u),s=f(s+he(r)*u),[n,s]}),l=1+(i.index+i.region*3+i.leg*5)%11;return{points:a,species:l}}function W1(i){Td(i)}function X1(i,e,t,n,s,r){let{points:o,species:a}=G1(i),l=s(a),c=Ft.camp||0,h=Ct(3,T=>{let R=go(a);return $.add(R),R.scale.multiplyScalar(.63+T*.065),R}),u=Un($,0,0,0,10747869),f=!1,d=0,m=!1,y=0,g=0,p=Ct(26,()=>B($,Tt,10485759,0,0,0,.115,.1,.27,!0)),v=ot($,0,0,0,7,9502707);v.rotation.x=Me/2;let _=o[_t(0,c-1)],x=ue(),b=Cd(i);L.set(_[0],e(..._),_[1]+18);function S(){let T=o[c];x.set(T[0],e(...T),T[1]),n.visible=!0,n.position.copy(x),v.position.copy(x),v.position.y+=.51}S();function E(){let T=f?x:u.position;$e=Math.atan2(L.x-T.x,L.z-T.z),wt=f?-.13:xt(Math.atan2(T.y-L.y-5,11),-.8,.5)}function C(){let T=L.x+2,R=L.z-11;t(a,T,R),u.position.set(T,e(T,R)+5,R)}C(),E(),h.forEach((T,R)=>T.position.copy(L).add(ue((R-1)*2,0,4)));let w=bt("Face trail",E);w.dataset&&(w.dataset.key="F");let M=bt("Call herd",()=>{y>0||(d=6,y=11,nt(24))});return M.dataset&&(M.dataset.key="C"),Fn=()=>"<p>Storms slow the herd. Whistle when they fall behind, then let your call recharge. In bird form, descend before using your ability. Inhabit the animal beneath the blue light. Cross the valley with all three young animals. Lost animals follow your whistle. Use your ability at each spring when all three have caught up. Shift sprints. F faces the spring.</p>",{face:E,species:a,call:()=>M.onclick(),tick(T,R,D,U,V,G){if(m)return;w.hidden=!1,M.hidden=!f,G.hidden=!R,!D&&R===a&&!f&&(f=!0,u.visible=!1,ut("Three young follow your footsteps")),f&&R!==a&&(f=!1,C(),u.visible=!0,E());let K=i.difficulty>=2&&N(Pt*.16+i.leg)>.22;b(Pt,K),y=_t(0,y-T),M.textContent=y>0?"Call in "+Math.ceil(y)+"s":"Call herd",$.fog.density=hn($.fog.density,K?.012:.0036,T);let O=0,X=0;d=_t(0,d-T);for(let[Pe,Ue]of h.entries()){let ae=L.clone().add(ue((Pe-1)*2.45,0,3+Pe*.77).applyAxisAngle(ue(0,1,0),$e)).sub(Ue.position);ae.y=0;let Ce=ae.length();if(f&&Ce>.45){let Je=(l?35:17)*(d>0?2.6:K?.54:.9);Ue.position.addScaledVector(ae,ln(1,Je*T/Ce)),Ue.rotation.y=Math.atan2(-ae.x,-ae.z)}Ue.position.y=e(Ue.position.x,Ue.position.z)+(l?2+Pe+N(dt*3+Pe)*.45:0),Ue.tick(dt+Pe,f&&Ce>.45),Math.hypot(Ue.position.x-x.x,Ue.position.z-x.z)<18&&X++,O=_t(Ce,O)}let oe=Math.hypot(x.x-L.x,x.z-L.z);u.rotation.y=dt,p.forEach((Pe,Ue)=>{Pe.visible=f,f&&(Pe.position.lerpVectors(L,x,ln(1,(Ue+1)*2.6/_t(oe,1))),Pe.position.y=e(Pe.position.x,Pe.position.z)+.83+N(dt*3+Ue*.6)*.27,Pe.rotation.y=Math.atan2(x.x-L.x,x.z-L.z))});let Q=f&&oe<11&&X===3,me=l&&V>15,j=[2,9].includes(R);if(Q&&me&&zt("Descend below 15 m to meet the herd."),zt(f?O>32?"Slow down and call the young back to you.":Q?me?"Descend below 15 m to meet the herd.":"Use "+r[R]+" to awaken the spring.":oe<11?"Wait for the entire herd.":"Guide all three young to the golden spring.":"Find the "+hs[a].toLowerCase()+" near the blue light. Click to inhabit it."),i.status("Spring "+(c+1)+" of "+o.length+"    "+Ni(f?x:u.position)),jt(hs[R]+"    "+(f?(K?"Storm    ":"")+"Herd distance "+Math.ceil(O)+" m"+(l?"    Height "+Math.ceil(V)+" m":""):"Seeking "+hs[a])),Q&&!me&&(!j||V>1.1)&&U>.51&&!D){if(c++,Ft.camp=c%o.length,Xi(),c===o.length){m=!0,i.advance();return}S(),E(),ut("The spring runs clear")}}}}var li=!1,da=0,pa=0,Oi=0,ki=0,xr=1,bc=1,ao=100,yi=!1,ks=!1,Fi=null,us=null;function bo(){return!!gt&&et!==2}function Ai(){li=!1,da=pa=0,Oi=ki=0,Tn=null,document.pointerLockElement===Jn&&document.exitPointerLock()}function Fs(i){Z("#options").hidden=!i,Z("#menu").setAttribute?.("aria-expanded",String(i)),i&&Ai()}function eu(){it||!Z("#book").hidden||bo()||(li=!0,us=null,da=pa=0,ut("Move the pointer from center to turn. Esc releases it."))}function q1(){if(!(bo()||it||!Z("#book").hidden||ks)){if(yi||li)return Ai();if(!Jn.requestPointerLock)return eu();try{Jn.requestPointerLock()?.catch(eu)}catch{eu()}}}function su(i){ks=i,document.body.classList.toggle("shifting",i),Oi=ki=0,Fi=null}if(typeof window<"u"){try{ao=xt(Number(localStorage.getItem("elsewhere.look"))||100,25,200)}catch{}let i=Z("#sensitivity");i.value=ao,i.oninput=()=>{ao=+i.value;try{localStorage.setItem("elsewhere.look",ao)}catch{}},Z("#menu").onclick=()=>Fs(Z("#options").hidden),Z("#guide").onclick=()=>{gr(),uu("input")},document.addEventListener("pointerlockchange",()=>{li=!1,yi=document.pointerLockElement===Jn,us=Tn=null,Oi=ki=0,yi&&ut("Press Esc to release the mouse")}),document.addEventListener("pointerdown",e=>{e.target.closest("aside")||Fs(!1)})}function ru(i,e){Mn||ks||it||document.body.classList.contains("listening")||bo()||(Oi-=i*ao*36e-6,ki-=e*ao*32e-6)}function Y1(i){if(li){let t=n=>Math.sign(n)*Math.pow(_t(0,Xe(n)-.1),1.5);ru(t(da)*820*i,t(pa)*510*i)}let e=1-on(-32*i);$e+=Oi*e,wt=xt(wt+ki*e,et===2?-1.12:-1.42,et===2?1.1:1.42),Oi*=1-e,ki*=1-e,xr=hn(xr,bc,1-on(-12*i))}function mu(){let i=et===2&&!cn,e=innerWidth/2,t=innerHeight/2,n=Z("#sight");n.hidden=bo()||!i&&!yi&&!li;let s=1/0,r=null,o=1/0;Fi=null;let a=Ie.getWorldDirection(ue());for(let l of uo){if(!l.enabled||!l.obj.visible){l.el.hidden||(l.el.hidden=!0);continue}if(document.body.classList.contains("listening")&&!l.el.classList.contains("bell")){l.el.hidden=!0;continue}let c=l.obj.getWorldPosition(ue()),h=c.clone().sub(Ie.position);if(h.dot(a)<=0||h.length()>=l.range){l.el.hidden=!0;continue}let u=c.clone();if(u.y+=i&&!l.el.classList.contains("bell")?l.dy*.32:l.el.classList.contains("bell")?2:0,u.project(Ie),c.y+=l.dy,c.project(Ie),Xe(c.x)>.99||Xe(u.y)>.98){l.el.hidden=!0;continue}let f=e*(1+u.x),d=t*(1-u.y),m=Math.hypot(f-e,d-t),y=i?xt(1.75*t/h.length(),44,92):36;if(m<y&&m<s&&(Fi=l,s=m),us&&!yi&&!li&&!Tn){let p=Math.hypot(us.x-f,us.y-d);p<y&&p<o&&(r=l,o=p)}l.el.hidden&&(l.el.hidden=!1);let g=Math.min(e,Math.max(48,12+l.el.textContent.length*3.8));l.el.style.left=xt(e*(1+c.x),g,innerWidth-g)+"px",l.el.style.top=xt(l.el.classList.contains("bell")?t*(1-c.y):Math.min(t*(1-c.y),d-(i?32:0)),18,innerHeight-28)+"px"}if(n.classList.toggle("ready",!!Fi),i){for(let c of uo){if(c.el.hidden)continue;let h=c===(r||Fi)||c.priority||c.el.classList.contains("bell");c.el.classList.toggle("point",!h),c.el.classList.toggle("focused",h)}Jn.style.cursor=Tn?"grabbing":r?"pointer":"grab";let l=matchMedia("(pointer:coarse)").matches?"Drag to look. Tap an animal to switch.":r||Fi?"E   "+((r||Fi).el.classList.contains("bell")?"":"Inhabit ")+(r||Fi).el.textContent:li?"Move from center to turn. Esc to exit":yi?"Aim at wildlife to switch":"Drag to look. Press L for free look.";Z("#hint").textContent!==l&&(Z("#hint").textContent=l)}return r}function Ld(i){if(Mn||ks||it||!Z("#book").hidden)return;!yi&&!li&&(us={x:i.clientX,y:i.clientY});let e=mu();if((yi||li)&&Fi)return Fi.fn();if(et===2&&e)return e.fn();qx(yi||li?{clientX:innerWidth/2,clientY:innerHeight/2}:i)}function Z1(i){let e=se();e.visible=!1;let t=Ct(4,u=>{let f=new ei(1,1,1,60),d=new At({color:[8190719,16767849,16775392,8781774][u],transparent:!0,depthWrite:!1,side:Dn,blending:Rs}),m=new Ln(f,d);return m.frustumCulled=!1,e.add(m),m}),n=Ct(3,u=>ot(e,0,0,0,1,new At({color:u===1?6291445:16769441,transparent:!0,depthWrite:!1,blending:Rs}))),s=380,r=new dn,o=new kn(new Float32Array(s*3),3);r.setAttribute("position",o);let a=new ws(r,Sc(new rs({color:16770729,size:.093,transparent:!0,depthWrite:!1,blending:Rs})));a.frustumCulled=!1,e.add(a);let l=ue(),c=ue(),h=ue(0,1,0);return function(u,f,d,m,y){e.visible=u.u<1;let g=u.u,p=It(.05,.93,g),v=N(p*Me),_=u.from.distanceTo(u.to);c.set(he(u.dir),0,-N(u.dir));let x=xt(_*.17,2.3,7);function b(M){return l.lerpVectors(u.from,u.to,M).addScaledVector(c,N(M*Me)*ln(3,_*.24)*he(M*Me)),l.y=_t(l.y,i(l.x,l.z))+hn(1.25,.74,M)+x*N(M*Me),l}let S=b(p).clone();d.position.copy(S),m.position.copy(S),m.intensity=35+v*82,d.scale.setScalar(.16+.23*v),t.forEach((M,T)=>{let R=M.geometry.attributes.position;for(let D=0;D<=60;D++){let U=D/60,V=xt(p-U*.65*(1-It(.71,1,g))),G=12*V+g*5+T*Me*.5,K=(.1+.52*N(Me*V))*(1-U),O=(T===0?.13:.076)*(1-U)*(.45+v),X=b(V).addScaledVector(c,he(G)*K).addScaledVector(h,N(G)*K);for(let oe=0;oe<2;oe++){let Q=(oe?1:-1)*O;R.setXYZ(D*2+oe,X.x+c.x*Q,X.y+Q*N(G+1),X.z+c.z*Q)}}R.needsUpdate=!0,M.material.opacity=.87*(1-It(.85,1,g))});for(let M=0;M<s;M++){let T=(M*.61803+g*.9)%1,R=xt(p-T*.46),D=M*2.39996+5*g,U=T*(.33+2*v+It(.68,.96,g)*3),V=b(R).addScaledVector(c,U*he(D));o.setXYZ(M,V.x+.55*U*N(M*37),V.y+U*N(D),V.z+.55*U*he(M*34))}o.needsUpdate=!0,a.material.opacity=1-It(.84,1,g),n.forEach((M,T)=>{let R=xt((g-.56-T*.056)*3.25);M.position.copy(u.to),M.position.y+=.7+R*(T===1?1:.24),M.scale.setScalar(.01+5*(1-(1-R)**2)),M.rotation.x=Me/2+(T-1)*.26,M.rotation.y=.24*N(T+g*3),M.material.opacity=N(R*Me)});let E=u.to.clone().addScaledVector(h,y?.5:1.46),C=Ie.position.clone().lerp(E.clone().addScaledVector(f,-(y?8:5.8)*xr).addScaledVector(h,.65).addScaledVector(c,.98),p);C.addScaledVector(c,v*ln(4,1.4+_*.13)).addScaledVector(h,v*(x+.7)),C.y=_t(C.y,i(C.x,C.z)+1.1);let w=u.from.clone().addScaledVector(h,1.46).lerp(E,p).addScaledVector(f,6).lerp(S,v*.94);Ie.position.copy(C),Ie.lookAt(w),Ie.rotateZ(.065*N(tn*p)*v),Ie.fov=la()+v*14,Ie.updateProjectionMatrix(),!u.chime&&g>.67&&(u.chime=!0,nt(38,1.3))}}var lo=[["The ferryman","The last boat left in fog. Ring the bells from the far shore back to the pier.","A ferry knocks against the jetty. Its passenger is a fox with a ribbon in its teeth.","31221","reverse"],["Copper leaves","Each autumn the trees keep one note for themselves. Play the missing beat where the light fades.","A hundred copper leaves turn over. Each one bears a name.","121323","silent"],["The snow line","The mountain answers each low note with a high one. The middle note stays the same.","Snow slips off the roofs. Someone left two pairs of boots beside the door.","1332123","mirror"],["Water glass","The rushes lean with the wind. Answer the bells in reverse order.","A woman stands in the reeds. She holds a paper boat your sister made.","32312","reverse"],["The empty chair","A child has been tapping the same three notes on the kitchen table. Answer her.","The shutters fly open. A small voice asks if you will stay for supper.","132","echo"],["The beekeeper","The hive hums in two voices. Swap the low and high notes.","The beekeeper puts a jar on the sill. A single bee circles the sun.","21233","mirror"],["The falling star","Read the lanterns even when their sound falls away.","A falling star stops above the town. For the first time in years, it casts a shadow.","3112321","silent"],["The night garden","Repeat the gardener\u2019s tune. Watch for the double note.","The gate swings inward. Nine rows of lavender bend toward the mountain.","221312","echo"],["The last loom","Unpick the weaver\u2019s song. Start at the last note and work back to the first.","A strip of red cloth runs through every window. The loose end is tied around your wrist.","13231221","reverse"]];function yd([,,,i,e]){return e==="reverse"?[...i].reverse().join(""):e==="mirror"?[...i].map(t=>4-Number(t)).join(""):i}function J1(i,e,t,n,s){let r=[12,16,19],o=[7207166,16764004,16748736],a=se(),l=se(a);a.visible=!1;let c=Ct(3,T=>{let R=se(l,(T-1)*3,0,0);B(R,Ye,4405322,0,1,0,.23,4,.23),B(R,Ht,4016212,0,3.7,0,1.34,1.1,1.34);for(let G of[.75,3.2])B(R,Ye,11893561,0,G,0,1,.15,1);let D=B(R,we,o[T],0,2,0,.65,1.04,.65,!0),U=ot(R,0,2,0,1.2,o[T]),V=_n(R,["Z    Low","X    Middle","C    High"][T],()=>C(T),-.5,55);return V.el.className="tag bell",V.enabled=!1,{g:R,core:D,rim:U,label:V}}),h=null,u=null,f=0,d=-1,m="",y=-1,g=0,p=0,v=bt("Listen",b);v.hidden=!0,v.dataset&&(v.dataset.key="Q");let _=bt("Repeat tune",x);_.hidden=!0,_.dataset&&(_.dataset.key="Space");function x(){f=-.65,d=-1,m="",y=-1,p++}function b(){if(h){S();return}if(!u||ks||it)return;Ai(),h=u;let T=h.stone.position;a.position.set(T.x,T.y-7,T.z),a.visible=!0,h.stone.visible=!1,c.forEach(R=>R.label.enabled=!0),document.body.classList.add("listening"),v.className=_.className="song",v.textContent="Leave",_.hidden=!1,p=0,x()}function S(){c.forEach(T=>T.label.enabled=!1),a.visible=!1,h=null,_.hidden=!0,v.textContent="Listen",document.body.classList.remove("listening")}function E(T,R=!0){y=T,g=.52,R&&nt(r[T],1.5)}function C(T){if(!h||it||f<lo[h.id][3].length*.79)return;let R=lo[h.id],D=yd(R);if(D[m.length]!==String(T+1)){nt(3),ut("Listen again"),x();return}if(E(T),m+=String(T+1),m===D){let U=h.id;e.add(U),re.routes=[...e],Ot(),h.windows.visible=!0,S(),v.hidden=!0,u=null,s(),Xt(t[U],R[2]+(e.size===9?" The valley remembers every name.":""),a.position.clone(),6,13)}}function w(){u=null;for(let T of i){if(T.windows.visible=e.has(T.id),T.stone.visible=!T.windows.visible&&h!==T,!T.stone.visible)continue;T.stone.rotation.y=Pt*.6;let R=T.stone.position;Math.hypot(L.x-R.x,L.z-R.z)<16&&Xe(L.y-R.y)<22&&(u=T)}v.hidden=!u&&!h}function M(T){let[R,D,,U,V]=lo[h.id];f+=T,g-=T;let G=Math.floor(f/.79),K=G<U.length;G!==d&&K&&G>=0&&(d=G,E(+U[G]-1,V!=="silent"||G%2===0)),c.forEach(({core:X,g:oe,rim:Q},me)=>{let j=me===y?xt(g*2):0;X.scale.setScalar(.43+.62*j),X.scale.y*=1.5,oe.position.y=.13*N(dt*1.5+me)+j*.4,Q.scale.setScalar(1+.6*j),Q.rotation.y=.26*N(dt+me)}),Ie.position.copy(a.position).add(ue(0,4.3,10.5)),Ie.lookAt(a.position.clone().add(ue(0,1.9,0))),Z("#chapter").textContent=t[h.id],Z("h1").textContent=R,zt(D),an(K?"Listen and watch":"Play your answer");let O=p>=3?yd(lo[h.id]):"";jt([...U].map((X,oe)=>oe<m.length?"\u25C6":O?"ZXC"[+O[oe]-1]:"\u25C7").join("    "))}return{check:w,tick:M,play:C,get active(){return!!h},get nearby(){return u},toggle:b,listen:x}}var ur=[[0,22,21,"Bury the pear seeds","The children packed their last lunch in this tin. A note inside asks for shade."],[2,22,21,"Graft a branch","A bee lands on your thumb. Its wings are dusted with blue pollen."],[1,-23,23,"Give pollen to the mason","She presses the pollen into wet clay. The bricks will bloom underwater."],[3,-23,23,"Dive for the clay hive","The bees have learned to breathe in silver bubbles."],[0,-25,-19,"Hide the hive in the cliff","The cliff starts to hum. Even the keeper can hear it."],[2,-25,-19,"Release the river bees","The first white flower opens on the roof of the archive."]];function K1(i,e,t){let n=!1,s=re.orchard||0,r=Un($,0,0,0,8519665),o=se(),a=Ct(3,d=>{let[,m,y]=ur[d*2],g=se(o,m,i(m,y),y);return Zi(g,[[0,0,0,1.32],[4,0,3,.86],[-5,0,-3,1.04]],[16759981,16768966,16159657]),g}),l=Ct(32,()=>B(o,Tt,16767561,0,0,0,.066,.058,.11,!0)),c=bt("River bees",()=>{n=!n,c.textContent=n?"Main story":"River bees",h()});function h(){if(!n)return;let[,d,m]=ur[s];$e=Math.atan2(L.x-d,L.z-m),wt=-.1}function u(d){if(!n)return!1;let[m,y,g,p,v]=ur[s];return d!==m?(ut("Set time to "+t[m]),!0):Math.hypot(L.x-y,L.z-g)>5?(h(),!0):(re.orchard=++s,Ot(),Xt(p,v,r.position.clone(),4,4),s===ur.length?(n=!1,c.hidden=!0):h(),!0)}function f(d){if(c.hidden=s===ur.length||!!re.ending,a.forEach((v,_)=>{v.visible=s>=_*2+1,v.scale.y=.24+d*.43,v.position.y=_t(i(v.position.x,v.position.z),e.position.y-.5)}),l.forEach((v,_)=>{v.visible=s>=2;let x=a[_%Math.floor(_t(s,2)/2)].position;v.position.set(x.x+N(dt+_*7)*4,x.y+2+N(dt*3+_),x.z+he(dt*.73+_)*3)}),r.visible=n,!n)return!1;let[m,y,g,p]=ur[s];return r.position.set(y,_t(i(y,g),e.position.y)+1.8,g),r.rotation.y=Pt,zt(p+" in "+t[m]+"."),an("River bees    "+(s+1)+" of 6    "+Ni(r.position)),jt(t[d]),pn.hidden=!1,pn.textContent=d!==m?"Find "+t[m]:Math.hypot(L.x-y,L.z-g)>5?"Face the grove":p,!0}return{use:u,tick:f}}var Dd=["A gardener whistles the tune he taught his daughter before launch.","An engineer taps the hull. Three knocks mean the air still holds.","A nursery sends the sound of rain to children born in orbit.","The pilot asks you to leave one light burning on the landing strip.","A small voice answers the gardener. She knows the second verse."];function $1(i,e){let t=!1,n=0,s=0,r=-1,o=new Set(re.signals||[]),a=bt("Search radio",()=>{t=!t,s=n=0}),l=i.map((c,h)=>{let u=se(c);for(let f=0;f<4;f++){let d=se(u);d.rotation.y=f*Me/2;let m=se(d,e[h][3]+5,0,0);B(m,we,16772039,0,0,0,.36,.44,1),Ee(m,9895935,0,0,0,1.78,.075,.42,!0)}return u});return function(c,h,u){if(l.forEach((y,g)=>{y.visible=o.has(g),y.rotation.set(g*.53,Pt*.23,g*1.13)}),(r!==h||u)&&(t=!1,s=n=0,r=h),a.hidden=u||o.has(h),a.textContent=t?"Cancel search":"Search radio",!t)return!1;let f=N(n*1.27+h)*.76;n+=c*(.65+.08*h);let m=Xe(N(n*2.3)-f)<.29;return zt("Hold Space or press the dial while the needle is inside the band. Release outside it."),jt("Reception    "+Math.floor(s*100)+"%"),an(e[h][5]+"    "+o.size+" of 5 recordings"),Ud(N(n*2.3),f,.29),pn.hidden=!0,(Kt.Space||ma)&&(s=xt(s+c*(m?.46:-.32))),s>=1&&(o.add(h),re.signals=[...o],Ot(),t=!1,Xt("A voice from "+e[h][5],Dd[h],null,5)),!0}}var ma=!1;function Ud(i,e=0,t=.43){let n=Z("#tuner");n.hidden=!1,n.style.left="50%",Z("#band").style.width=t*100+"%",Z("#band").style.left=50*(1+e-t)+"%",Z("#needle").style.left=50*(i+1)+"%",Z("#needle").style.background=Xe(i-e)<t?"#8dffcf":"white"}Z("#tuner").onpointerdown=i=>{i.currentTarget.setPointerCapture(i.pointerId),ma=!0};Z("#tuner").onpointerup=Z("#tuner").onpointercancel=()=>ma=!1;var gc=[["Rain fern",[1,2,3],"Cold dew wakes the fern. It feeds on cinders."],["Glass orchid",[2,1,3,1],"A flower grows a second window. You can see your grandfather waving."],["Cinder vine",[1,3,1,2,3],"A vine stitches the crack in the ceiling. Warm rain falls on the desk."],["Night fruit",[2,3,1,2,3,4],"A tiny moon ripens in your hand. It will keep the sun company."]];function j1(i,e){let t=re.garden||0,n=!1,s=0,r=gc.map((a,l)=>{let c=se(i,(l-1.5)*2,0,-.3);for(let h=0;h<12;h++){let u=se(c,0,.13*h,0);u.rotation.y=h*2.4,B(u,Ye,5535320,0,0,0,.035,.19,.035),B(u,we,h<6?6008697:[6422514,16751317,16760440,14071295][l],.24,0,0,.29,.056,.1,h>=6).rotation.z=.38}return c}),o=bt("Winter garden",()=>{n=!n,s=0});return{enter(a){if(!n)return;let l=gc[t][1];if(!(s>=l.length)){if(l[s]!==a){s=0,ut("The seed cooled. Return to the observatory.");return}s++,nt(18+s*2)}},tick(a,l,c,h){if(r.forEach((m,y)=>{m.visible=y<t,m.rotation.y=N(dt+y)*.34}),o.hidden=t===4||!!c||!n&&(a!==0||t===3&&h<4),o.textContent=n?"Put seed away":"Winter garden",!n)return!1;let[u,f,d]=gc[t];return!c&&a===0&&s===f.length?(re.garden=++t,Ot(),n=!1,Xt(u,d,r[t-1].position.clone(),5,3),!1):(!a&&s>0&&s<f.length&&!c&&(s=0),zt(s===f.length?"Bring the seed back to the observatory.":s===0&&a!==0?"Return home to collect a new seed.":"Carry the seed through these worlds in order."),an(s===f.length?"Return home":f.slice(s).map(m=>e[m]).join(" then ")),jt(u+"    "+s+" of "+f.length),!0)},get active(){return n}}}function Q1(i,e){let t=new Set(re.rescued||[]),n=!1,s=0,r=bt("Rescue a spirit",()=>{n=!n,s=0}),o=Ct(3,a=>{let l=[-8,7,-5][a]*(i%2?-1:1),c=[10,6,-3][a],h=Un($,l,1.52,c,16746448),u=_n(h,"Follow",()=>e(ue(l,0,c)),1.1);return{a:h,label:u}});return{reset(){s=0},tick(a,l){r.hidden=l||!a||t.has(i),r.hidden&&(n=!1),r.textContent=n?"Leave the spirit":"Rescue a spirit",o.forEach(({a:c,label:h},u)=>{c.visible=h.enabled=n&&s===u,c.rotation.y=dt,c.visible&&Math.hypot(c.position.x-L.x,c.position.z-L.z)<1.8&&(c.visible=h.enabled=!1,s++,nt(17+u*5))}),n&&(s===3?(t.add(i),re.rescued=[...t],Ot(),ut("A spirit follows you through the gate"),n=!1):(zt("Catch all three pink lights before the bell rings."),an("Spirit "+(i+1)+"    "+(s+1)+" of 3    "+Ni(o[s].a.position))))}}}var gu=(()=>{let i=["Story","Sky story","Expeditions"],e=0,t="",n=-1/0;function s(h,u){return"elsewhere.active.1."+h+"."+u}function r(h){try{return _t(0,Number(localStorage.getItem(h))||0)}catch{return 0}}function o(){if(e&&t){try{localStorage.setItem(t,String(r(t)+e))}catch{}e=0}}function a(h,u,f){let d=h-n;n=h;let m=s(et,cn?1:gt?2:0);if(t!==m){o(),t=m;return}!f||!u||d<=0||d>.75||(e+=d,e>=10&&o())}typeof window<"u"&&(window.addEventListener("pagehide",o),window.addEventListener("blur",o));function l(){o();let h=i.map((d,m)=>r(s(et,m))),u=h.reduce((d,m)=>d+m,0),f=d=>d>=3600?Math.floor(d/3600)+" h "+Math.floor(d%3600/60)+" min":d>=60?Math.floor(d/60)+" min":Math.floor(d)+" s";return"<h3>Active play on this device</h3><p>"+f(u)+" in "+c()+"</p>"+i.map((d,m)=>"<div>"+d+"    "+f(h[m])+"</div>").join("")+"<p>Estimates include retries. The timer stops in menus, during films and after 15 seconds without input. Only this browser stores the times.</p>"}function c(){return Z("h1").textContent}return{frame:a,flush:o,report:l}})(),cn=!1,xu=null,ou=null,yo=[{name:"The drowned meridian",start:"At noon the sea climbed the clock tower. My mother is still up there, winding it by hand.",colors:[6834529,16757868,1332326,16102499,9060661],night:.14,stops:[["The brass quay",0,14,-36,"The tide runs backwards when I touch the hour hand."],["The dry cistern",-74,8,-69,"Below the water, a second town still waits for sunrise."],["The sundial",59,43,-91,"Mother has two keys. One opens the locks. The other stops time."]],choice:["Open the locks","Stop the clock"],fork:[["The spillway",92,10,28,"The lower town empties into a river. Someone rings a school bell."],["The frozen wave",-94,56,33,"Every drop hangs in the air. Mother walks across the water."]],end:["The minute hand",0,65,-118],ends:["Across the new river, two towns build a bridge from the old clock hands.","Mother puts the spring in my palm. Tomorrow, she says, we can take our time."]},{name:"The long return",start:"Four people left the orbital nursery. The launch manifest has five names. Find the missing pressure suit.",colors:[1643341,7423844,2103372,8711679,13323554],night:1,stops:[["Service dock",0,21,-41,"Oxygen is still flowing into the fifth suit."],["Relay seven",83,48,-24,"A tiny voice counts the stars. Someone is hiding in the service pod."],["Cold storage",-43,14,-94,"The child will come out if we promise to take the greenhouse too."]],choice:["Tow the greenhouse","Carry the seeds"],fork:[["The freight arm",89,60,53,"The greenhouse is heavy. Our engines are running hot."],["The seed vault",-89,10,31,"She makes me count all forty envelopes before we leave."]],end:["Docking cradle",0,77,-115],ends:["The first thing the rescue crew sees is a lemon tree drifting through the airlock.","We plant the first seed in a boot. She writes her name on the side."]},{name:"The wind nursery",start:"My sister taught me the call of the sailback. Tonight a calf answers from the other side of the storm.",colors:[2384267,16763025,1267556,8781789,15690054],night:.18,stops:[["Reed island",0,17,-34,"A strip of red cloth hangs from a fin. My sister found this calf before I did."],["The kelp forest",-73,8,-49,"It can hear me, but it is afraid to cross the open water."],["Cloud shelf",68,49,-83,"Two calls answer. Its mother is high above us. The rest of the pod has gone south."]],choice:["Follow its mother","Lead the pod back"],fork:[["The nesting cliff",-86,67,-91,"Its mother circles once and lowers a wing."],["Shelter bay",81,11,55,"One by one the missing sailbacks rise from the mist."]],end:["The crown",0,70,-122],ends:["The calf falls asleep against her wing. For a moment I feel my sister\u2019s hand in mine.","The whole pod takes up our call. Nine towns hear the tune before morning."]},{name:"The glass ocean",start:"A hairline crack runs across Grandfather\u2019s last globe. Inside it, the people have started to see our sky.",colors:[2500955,16625083,5780597,16762608,7366616],night:.68,stops:[["The prism",0,18,-38,"The first shard holds a street. Every door has my number."],["The rose window",74,37,-65,"A girl in the glass copies every move I make except one. She waves."],["The blue kiln",-64,13,-70,"She asks me to leave a way out. The glassmaker taught me never to leave a seam."]],choice:["Cut a doorway","Make a window"],fork:[["The thin place",-94,47,50,"There is a warm breeze on both sides of the glass."],["The lens",84,22,36,"She draws a map in the condensation. A second sun shines through."]],end:["The inner sky",0,56,-118],ends:["In the morning two sets of footprints cross the glassmaker\u2019s desk.","Every night she lights a lamp. Every night I light one too."]},{name:"The last crossing",start:"The ferryman counted six souls on the pier. A seventh shadow keeps pace with my boat.",colors:[530493,9397647,1517376,9694463,5069191],night:.96,stops:[["The jetty",0,10,-32,"A bell rings where the boat was a moment ago."],["The drowned choir",-76,20,-65,"The shadow follows my old footsteps. It knows my brother\u2019s name."],["Vigil tower",67,39,-78,"I remember now. The seventh shadow is the part of me that stayed with him."]],choice:["Invite it aboard","Give it the boat"],fork:[["The quiet bend",78,9,40,"It sits beside me. For once the oars dip together."],["The far shore",-84,29,42,"It sails away alone. I find I can walk on the river."]],end:["The seventh bell",0,59,-109],ends:["The ferryman counts again. Six souls. My shadow is finally under my feet.","Long after I have gone home, a lamp moves on the river. Someone else is getting a ride."]}];function xc(i,e,t=!1){let n=(c,h,u)=>Math.atan((.028*N(h-c*.27)-c*.00756*he(h-c*.27)-u*.054)/.24),s=se(i),r=[],o=[],a=e[4],l=e[3];B(s,we,a,0,0,.15,.85,.44,1.82),B(s,we,16772557,0,-.18,-.16,.8,.29,1.54);for(let c of[-1,1]){B(s,we,1318968,.61*c,.07,-.83,.19,.14,.25),B(s,we,l,.735*c,.1,-.95,.085,.075,.106,!0);let h=new ei(1,1,32,12),u=h.attributes.position,f=h.attributes.uv,d=[];for(let y=0;y<u.count;y++){let g=f.getX(y),p=f.getY(y),v=ai(a).lerp(ai(l),It(.52,.96,g)*.84);(p<.12||p>.94||Xe(g-.7)<.03)&&(v=ai(16770732)),d.push(...v.toArray())}h.setAttribute("color",new Vt(d,3));let m=B(s,h,new Xn({vertexColors:!0,side:Dn,roughness:.56,metalness:.2}));m.frustumCulled=!1,r.push({side:c,shape:h,pos:u,uv:f})}for(let c=0;c<19;c++){let h=.25*(1-c/22);o.push(B(s,we,c%5===0?l:a,0,0,1+c*.24,h,h,.24,c%5===0))}if(!t){let c=zn();s.add(c),c.scale.setScalar(.48),c.position.set(0,.28,0),c.tick(0,!1),s.rider=c}return s.flap=(c,h,u)=>{let f=c*2.7;for(let{side:d,shape:m,pos:y,uv:g}of r){for(let p=0;p<y.count;p++){let v=g.getX(p),_=g.getY(p),x=N(f-v*2.5+_*.65);y.setXYZ(p,d*(.28+v*4.5),v*(.28+x*(h?1.45:.73)+u*d*.42)+N(_*Me)*.23,(_-.5)*(3.1*(1-v**1.32)+.06)+v*v*1.65-.2)}y.needsUpdate=!0,m.computeVertexNormals()}o.forEach((d,m)=>{d.position.x=m*.028*N(f-m*.27)-u*m*.054,d.position.y=m*.022*he(f*.7-m*.22),d.rotation.y=n(m,f,u)}),s.rider&&(s.rider.tick(c,!1),s.rider.rotation.x=-.29+(h?-.2:0),s.rider.rotation.z=u*.28)},s}function ey(i,e){let t=[7354181,3418963,3425875,7423856,2570062][i],n=[],s=[],r=[],o=[],a=se($,0,0,-161),l=[];function c(u,f,d,m,y=0){let g=ot(u,0,d,0,f,m);return g.rotation.x=y,g}for(let u=0;u<65;u++){let f=u*2.4,d=N(f)*ge(185,279),m=he(f)*ge(183,252),y=ge(18,102);m<0&&Xe(d)<90||s.push([d,0,m,ge(14,37),y,32,t,0,f,.12*he(f)])}if(i===0){for(let d=-3;d<=3;d++){let m=d*21,y=82-Xe(d)*11;Ee(a,t,m,y/2,0,16,y,15),B(a,Ht,3438963,m,y+9,0,11,23,11);for(let g=0;g<y-4;g+=8)Ee(a,e[3],m,g,0,17,.51,16,!0)}let u=se(a,0,74,13);for(let d=0;d<12;d++)Ee(u,16773056,23*N(d*Me/6),23*he(d*Me/6),0,1,4,1,!0).rotation.z=-d*Me/6;c(u,26,0,e[3]),c(u,22,0,e[3]);let f=se(u);Ee(f,e[3],0,10,1,1,21,1,!0),l.push(d=>f.rotation.z=-d*.36)}else if(i===1){let u=se(a,0,108,-57);wc(u,68,14111284);for(let d=0;d<8;d++)c(u,85+d*2.1,0,d%3===0?e[3]:12083550,1.25).rotation.z=.4;u.rotation.z=.4;let f=se(a,0,57,0);c(f,46,0,e[3]);for(let d=0;d<8;d++){let m=se(f);m.rotation.z=d*Me/4,Ee(m,t,0,24,0,2,45,3),Ee(m,16767661,0,46,0,18,7,6),Ee(m,e[3],0,46,3.1,15,1,1,!0)}l.push(d=>f.rotation.z=d*.085)}else if(i===2){for(let u of[-1,1]){let f=se(a,u*35,0,0);for(let d=0;d<10;d++){let m=-u*32*(d/10)**3;B(f,Tt,6633520,m,10*d+2,0,16-d*.65,18,16-d*.55);for(let y=0;y<4;y++){let g=y*1.57+d*.8;d>=6&&r.push([u*35+m+he(g)*19,10*d+3,-161+N(g)*19,3.8])}}}for(let u=0;u<15;u++){let f=ge(24,72),d=ge(-62,62),m=se(a,d,102,ge(-14,14));B(m,Ye,3230038,0,-f/2,0,.18,f,.18),B(m,we,e[3],0,-f,0,.86,1.9,.86,!0),l.push(y=>m.rotation.z=.05*N(y+u))}}else if(i===3){for(let u=0;u<5;u++){let f=se(a,0,52,0);f.rotation.z=u*.66,c(f,35+u*6,0,u%2?16747137:e[3]);for(let d=0;d<8;d++)B(f,new Ts(1),e[4],(35+u*6)*he(d*.7854),(35+u*6)*N(d*.7854),0,3,6,3);l.push(d=>f.rotation.y=.94*N(d*.26+u))}B(a,we,16773044,0,52,0,20,20,20,!0)}else{for(let f=-4;f<=4;f++){let d=100-Xe(f)*13;Ee(a,t,f*18,d*.5,0,9,d,10),B(a,Ht,4007766,f*18,d+14,0,9,32,9);for(let m=0;m<3;m++)Ee(a,e[3],f*18+m*2-2,d-17,5.1,.38,25,1,!0)}let u=se(a,0,65,23);B(u,new wn(7,15,24,32),12086837,0,-8,0),c(u,15,-20,16759910,Me/2),B(u,we,e[3],0,-24,0,4,4,4,!0),l.push(f=>u.rotation.z=N(f)*.31)}for(let u=0;u<70;u++){let f=u*2.3999,d=ge(42,173),m=N(f)*d,y=he(f)*d,g=ge(1,10);Xe(m)<14||y<-135||(s.push([m,-.7,y,8,g,8,t,0,f,0]),i===2||i===0?r.push([m,g-.9,y,ge(.7,1.7)]):n.push([m,g+2,y,2,ge(6,19),2,t,0,f,.1]))}for(let u=0;u<200;u++){let f=ge(-128,128),d=ge(-128,120),m=ge(1,5);o.push([f,m,d,.13,.52,.13,e[3]])}r.length&&Zi($,r,i===2?[13785142,16758844,15426348]:[2388325,3446657,7648877]),n.length&&ke($,Nt,n),ke($,Tt,s);let h=ke($,we,o,!1,new At);return u=>{for(let f of l)f(u);h.position.y=.67*N(u),h.rotation.y=u*.01}}function ty(i){let e=yo[i],t=e.colors;Ns(t[0],t[1],.0039),Zt.material.uniforms.night.value=e.night;let n=ua(t[2],0);n.scale.setScalar(3);let s={value:0},r=ey(i,t),o=xc($,t),a=xc($,t,!0);a.scale.setScalar(.54);let l="elsewhere.flight.1."+i,c={leg:0,choice:-1,history:[]};try{Object.assign(c,JSON.parse(localStorage.getItem(l)||"{}"))}catch{}let h=()=>{try{localStorage.setItem(l,JSON.stringify(c))}catch{}},u=c.leg,f=c.choice,d=!1,m=!1,y=()=>[...e.stops,e.fork[_t(0,f)],e.end],g=I=>ue(...y()[I].slice(1,4)),p=ue(),v=ue(),_=0,x=0,b=0,S=!1,E=!1,C=se(),w=ot(C,0,0,0,6,new At({color:t[3]})),M=Un(C,0,0,0,16773042),T=9,R=_n(M,"Fly here",()=>{E?ho?.():Fe()},3,360),D=Ct(18,I=>B($,Tt,t[3],0,0,0,.12,.1,.35,!0)),U=se(),V=Ct(26,I=>B(U,Tt,t[3],0,0,0,.14,.14,.14,!0)),G=["Set the hour","Cool engines","Call the calf","Turn prism","Leave echo"],K=c.choice===1&&i===0,O=bt(e.choice[0],()=>rt(0)),X=bt(e.choice[1],()=>rt(1)),oe=bt("Main story",()=>Cc(!1)),Q=0,me=0,j=!1,Pe=["Advance the clock to the requested hour.","Brake and hold still to dock. Tap to vent heat.","Call when the calf comes close to you.","Match the colours in the lantern.","Leave an echo and fly clear. Return after it lights up."],Ue=[8185595,16755783,16744879,13565830],ee=["blue","amber","rose","green"],ae=()=>u===0?ue(0,19,36):g(u-1);function Ce(){p.copy(g(ln(u,4))),C.position.copy(p),x=Q=me=0,b=0,j=S=!1,v.set(0,0,0),Je()}function Je(){let I=p.clone().sub(L);$e=Math.atan2(-I.x,-I.z),wt=Math.atan2(I.y,Math.hypot(I.x,I.z)),Oi=ki=0}function Fe(){if(!(d||m)){if(S){S=!1;return}Je(),S=!0}}function rt(I){!d||it||(c.choice=f=I,d=!1,h(),Ce(),K=f===1&&i===0,ut(e.choice[I]),Be())}function kt(){if(m||d||it)return;let I=y()[u];u++,c.leg=u,h(),nt(19),nt(26),u===3&&f<0&&(d=!0),u===5&&(m=!0,c.history=[...new Set([...c.history,f])],h()),!d&&!m?Ce():(v.set(0,0,0),S=!1),Be(),Xt(I[0],m?e.ends[f]:I[4],o.position.clone(),5.5,7)}function F(){if(!(it||d)){if(m){c.leg=0,c.choice=-1,h(),Ei(i);return}if(!E){Fe();return}i===0&&(me=(me+1)%12,nt(13+me),me===(u*5+2+(f===1?3:0))%12&&kt()),i===1&&(x=ln(1,x+.18),v.multiplyScalar(.25),nt(13+Math.floor(x*10))),i===2&&(a.position.distanceTo(L)<6?(Q++,nt(19+Q*3),b=0,Q>=2&&kt()):ut("Wait for the calf to fold its wings")),i===3&&(me=(me+1)%4,nt(14+me*4)),i===4&&!j&&(j=!0,S=!1,nt(15))}}function Dt(){!E||i!==3||d||m||it||(me===Te()?(Q++,nt(24),Q===3&&kt()):(Q=0,ut("The lantern went dark. Try the first colour again.")))}function Te(){return(u+Q*(f===1?3:1)+1)%4}let Se=bt("Seal colour",Dt);fs=I=>{if(at.active){I==="KeyF"&&at.pointAtGate();return}I==="KeyF"&&Je(),I==="KeyQ"&&Dt()};function Be(){if(E=L.distanceTo(p)<T,R.el.textContent=E?G[i]:"Fly here",C.visible=R.enabled=!d&&!m,O.hidden=X.hidden=!d,Se.hidden=i!==3||!E||d||m,oe.hidden=!m,Vn(m?"Fly again":d?"":E?G[i]:S?"Brake":"Fly to beacon",F),d){zt(e.stops[2][4]),an("Choose your course"),jt("");return}if(m){zt(e.ends[f]),an("Landing complete"),jt(c.history.length+" of 2 endings");return}let I=p.distanceTo(L),A=Math.round(p.y-L.y);an(y()[u][0]+"    "+Math.ceil(I)+" m    "+Ni(p).split(" ")[0]+(Xe(A)>3?"    "+Xe(A)+" m "+(A>0?"above":"below"):""));let k=E?Pe[i]:"Follow the lights or select the beacon to glide there.",J="";i===0&&E&&(J="Hand "+(me||12)+"    Set to "+((u*5+2+(f===1?3:0))%12||12)),i===1&&E&&(J="Docking    "+Math.floor(x*100)+"%"),i===2&&E&&(J="Calls    "+Q+" of 2",a.position.distanceTo(L)<6&&(k="Call now while the calf is close.")),i===3&&E&&(J="Prism    "+ee[me]+"    Need "+ee[Te()],k="Turn to "+ee[Te()]+", then seal the colour. "+Q+" of 3 sealed."),i===4&&j&&(k=x?"Return to the echo.":"Move at least 15 m away from the echo.",x||Vn("Fly clear",()=>{v.set(0,0,135),S=!1,wt=0,$e=0}),J=x?"Echo awake":"Echo waiting"),zt(k),jt(J||"Crossing "+(u+1)+" of 5")}u>=5&&(m=!0),d=u===3&&f<0,L.copy(ae()),Ce(),Z("#chapter").textContent="Sky story",Z("h1").textContent=e.name,Z("#keys").textContent="WASD   Fly and turn    Drag to steer    Space   Interact    F   Face beacon    Shift   Accelerate"+(i===3?"    Q   Seal colour":""),Z("#choose").textContent="Main story",Z("#reset").textContent="Retry crossing",Z("#trips").textContent="Expeditions",Fn=()=>"<h3>"+e.name+"</h3><p>"+e.start+"</p><p>"+Pe[i]+"</p>"+wi("Flight log",y().map((I,A)=>u>A?I[4]||e.ends[f]:"Undiscovered"),I=>I<u)+wi("Endings",e.choice,I=>c.history.includes(I));let at=iy(i,c,h,v,()=>{L.copy(ae()),Ce(),Be()}),ze=Cd({region:i===3?10:3,code:235+i}),st=$e,Lt=i===2?Ct(3,I=>{let A=xc($,[...t.slice(0,4),1730439],!0);return A.scale.setScalar(I===0?4:1.4),A}):[],_e=I=>{r(I);let A=!at.active&&!m&&u===2&&(i===2||i===3||i===4);ze(I,A),$.fog.density=A?.007:.0039,Lt.forEach((J,le)=>{if(J.visible=u>=3&&(le===0||f===1),!J.visible)return;let te=I*.24+le*.34;J.position.set(54*he(te),53+5*N(te*3)-le*6,-90+21*N(te)+le*7),J.rotation.y=Me-te,J.flap(I*.53+le,!1,0)}),o.flap(I,v.length()>13,_),a.flap(I+1.1,a.position.distanceTo(L)>6,-_);let k=i===2&&E?8+5*he(b*2.25):6;a.position.copy(L).add(ue(he(I*.45)*k,1.4+N(I*2),N(I*.45)*k)),a.rotation.y=-I*.45,a.visible=i===2||u>=3,C.lookAt(Ie.position),M.rotation.y=I,w.rotation.z=I*.3,i===3&&w.material.color.set(Ue[me]),i===0&&(n.material.uniforms.clock=K?s:_o,n.material.uniforms.sea.value.set(K?8969706:t[2]))};xu=_e,Zn=I=>{if(at.active?!at.over:!d&&!m){let J=+!!Kt.KeyD-+!!Kt.KeyA+Ti[0],le=+!!Kt.KeyW-+!!Kt.KeyS-Ti[1];Xe(le)+Xe(J)>.08&&(S=!1),$e-=J*I*1.55;let te=ue(0,0,-1).applyEuler(new Pn(wt,$e,0,"YXZ")),Ne=ue(),ye=Kt.ShiftLeft?37:19;if(i===1&&f===0&&(ye*=.7),S&&!at.active){let De=p.clone().sub(L);De.length()<4?(S=!1,v.multiplyScalar(.15)):Ne.copy(De).normalize().multiplyScalar(ln(ye,De.length()*1.7))}else Ne.copy(te).multiplyScalar(le*ye);v.lerp(Ne,1-on(-I*5.8)),L.addScaledVector(v,I),L.x=xt(L.x,-145,145),L.z=xt(L.z,-137,146),L.y=xt(L.y,4,118),_=hn(_,xt(($e-st)*9,-.62,.62),1-on(-I*5)),st=$e}o.position.copy(L),o.rotation.set(wt*.66,$e,_,"YXZ");let A=ue(0,0,-1).applyEuler(new Pn(wt,$e,0,"YXZ"));if(Ie.position.copy(L).addScaledVector(A,-12*xr),Ie.position.y=_t(2.2,Ie.position.y+4.7),Ie.lookAt(L.clone().addScaledVector(A,9).add(ue(0,2,0))),at.active){S=!1,C.visible=R.enabled=!1,O.hidden=X.hidden=Se.hidden=oe.hidden=!0,U.visible=!1,D.forEach(J=>J.visible=!1),at.animate(I),at.show(),_e(Pt);return}at.show();let k=L.distanceTo(p);D.forEach((J,le)=>{J.visible=!m&&!d&&k>T,J.position.lerpVectors(L,p,(le+Pt%1)/19),J.lookAt(p)}),E=k<T,b+=I,i===1&&E&&!d&&!m&&(x=xt(x+(v.length()<1.8?.19:-.1)*I),x>=1&&kt()),i===4&&j&&!m&&!d&&(k>15&&(x=1),x&&E&&kt()),U.position.copy(p),U.visible=j&&!d&&!m,V.forEach((J,le)=>J.position.set(4*he(le*.242+Pt),4*N(le*.242+Pt),N(Pt*2+le))),x&&i===4&&U.scale.setScalar(1.6),_e(Pt),Be()},ou=c}function Cc(i){gt&&Xi(),gt=0,cn=i,Ei(et)}Z("#flight").onclick=()=>Cc(!cn);var ny=[[[0,19,-19],[-35,17,-50],[-78,12,-92],[-46,40,-103],[18,65,-88],[69,48,-64],[86,17,16],[52,10,71],[-42,17,94],[0,19,36]],[[0,29,-19],[36,54,-47],[94,74,-63],[104,38,-9],[73,24,66],[0,49,103],[-62,83,60],[-76,44,1],[-52,17,-75],[0,19,36]],[[0,15,-20],[28,12,-51],[65,36,-89],[28,67,-105],[-21,71,-104],[-75,37,-75],[-105,17,-18],[-73,25,37],[-39,42,89],[0,19,36]],[[0,24,-21],[-27,42,-63],[-78,61,-62],[-87,26,10],[-24,11,49],[41,36,51],[92,64,-4],[68,31,-63],[21,21,-91],[0,19,36]],[[0,14,-22],[20,10,-65],[58,24,-92],[94,52,-41],[61,39,8],[22,15,57],[-38,23,81],[-87,40,49],[-58,17,-19],[0,19,36]]];function iy(i,e,t,n,s){let r=ny[i].map(x=>ue(...x)),o=!1,a=0,l=0,c=[],h=!1,u=se();u.visible=!1;let f=r.map((x,b)=>{let S=se(u);return S.position.copy(x),S.lookAt(r[(b+r.length-1)%r.length]),ot(S,0,0,0,8.5,new At({color:10288618,transparent:!0,opacity:.42}))}),d=se(u);for(let x of[-1,1])B(d,we,10747894,x*1.4,0,0,1.94,.15,.75,!0).rotation.z=.25*x;let m=bt("Time trial",g),y=bt("Leave trial",()=>{o=!1,u.visible=!1,s()});y.hidden=!0;function g(){Ai(),o=!0,h=!1,l=0,c=[],a=0,L.set(0,19,36),n.set(0,0,0),u.visible=!0,p(),nt(14),v()}function p(){let x=r[a].clone().sub(L);$e=Math.atan2(-x.x,-x.z),wt=Math.atan2(x.y,Math.hypot(x.x,x.z)),Oi=ki=0}function v(){if(m.hidden=o,y.hidden=!o,!o)return;let x=e.bestTime?"Best "+e.bestTime.toFixed(2)+" s":"First attempt";if(h){Vn("Try again",g),zt("Circuit complete. Race your fastest flight."),jt(l.toFixed(2)+" s"),an(x);return}let b=r[a];Vn("Face next gate",p),zt("Fly through the gold gates. Hold W to fly and Shift to sprint."),an("Gate "+(a+1)+" of 10    "+Ni(b)+"    "+Math.round(b.y-L.y)+" m vertical"),jt(l.toFixed(2)+" s    "+x)}function _(x){if(h)return;(n.length()>.05||l)&&(l+=x),c.length<3e3&&c.length<=l*8&&c.push(L.toArray().map(E=>Math.round(E*10)/10));let b=e.track,S=l*8|0;if(d.visible=!!b?.[S+1],d.visible){let E=ue(...b[S+1]);d.position.set(...b[S]).lerp(E,l*8-S),d.lookAt(E)}L.distanceTo(r[a])<8.5&&(nt(15+a*2),++a===r.length&&(h=!0,n.set(0,0,0),(!e.bestTime||l<e.bestTime)&&(e.bestTime=l,e.track=c,t()))),f.forEach((E,C)=>{E.visible=C>=a,E.material.opacity=C===a?1:.23,E.material.color.set(C===a?16763480:9106431)})}return{show:v,animate:_,pointAtGate:p,get active(){return o},get over(){return h}}}if(typeof window<"u"){for(let i of["keydown","pointerdown","wheel"])window.addEventListener(i,()=>Tc=dt,{passive:!0});window.addEventListener("pagehide",()=>{gt&&Xi()})}function Ei(i){if(Mn&&Mn.leave(!1,!0),gu.flush(),Tc=-1/0,Jn.style.cursor="",Ai(),su(!1),Fs(!1),xr=bc=1,us=null,document.body.classList.toggle("wild",i===2&&!cn),Z("#hint").textContent="",document.body.classList.remove("listening"),Z("#tuner").hidden=!0,ma=!1,xu=ou=null,gt&&(cn=!1),Z("#flight").textContent=cn?"Main story":"Sky story",i!==4&&(qi=!1),Z("#shore").hidden=i!==4||!!gt||cn,Z("#shore").textContent=qi?"Open coast":"Echo chambers",b1(i),document.body.classList.toggle("board",!!gt&&i!==2),document.body.classList.toggle("helm",!!gt&&i===1),$){let t=new Set;$.traverse(n=>{n.geometry&&t.add(n.geometry),n.material&&t.add(n.material),n.shadow?.dispose()}),t.forEach(n=>n.dispose())}et=i,$=new Hr,Ie.up.set(0,1,0),Ie.fov=la(),Ie.updateProjectionMatrix(),L=ue(),$e=wt=Pt=0,co=1101,uo=[],ha=[],vo={},Z("#tags").replaceChildren(),Yn.hidden=!0,Vn("",null),jt(""),yc=0,Si=.35,Ti=[0,0],document.querySelectorAll("nav button").forEach((t,n)=>t.classList.toggle("on",n===i)),Z("h1").textContent=Mc[i],Z("#chapter").textContent=po[i][0],Z("#keys").textContent=["WASD to explore    Drag to look    Scroll to change time","WASD to walk    Drag to look    Click to fall","WASD move    Drag to look    Click wildlife    Space ability","WASD to move    Click a miniature to enter    Space jumps    Q changes size    Shift brakes    Backspace returns","WASD to move    Drag to look    Space to rewind"][i],fo()&&(Z("#keys").textContent="WASD   Move    Drag   Look    Space   Spread or fold wings    Shift   Surge    F   Face the next call    E   Interact"),cn?(ti=Id(i),ti.runs??={},ty(i)):F1(i),Z("#keys").textContent=Z("#keys").textContent.replace(/ {3,}/g,`
`)+`
J   Journal
X   Expeditions`,i===2&&!cn&&(Z("#keys").textContent+=`
E   Inhabit the highlighted animal
Wheel   Zoom
H   Return to human form
F   Face the trail
Shift   Sprint`+(gt?`
C   Call herd`:`
T   Lost towns`)),A1(),Zn(0),cn?((!ou.leg||!mo.has("sky"+i))&&Xt(yo[i].name,yo[i].start,null,8,12),mo.add("sky"+i)):N1();let e=cn?"?chapter=sky":fo()?"":et===4&&qi&&!gt?"?chapter=chambers":gt?"?route="+gt:"";try{location.protocol==="file:"?history.replaceState(null,"","?variant="+(i+1)+e.replace("?","&")):document.body.dataset.start?history.replaceState(null,"","../"+["eons","falling-up","soulshift","worlds-within","afterlife"][i]+"/"+e):history.replaceState(null,"","?variant="+(i+1)+e.replace("?","&"))}catch{}}Mc.forEach((i,e)=>{let t=document.createElement("button");t.innerHTML="<b>0"+(e+1)+"</b>"+i,t.onclick=()=>{gt=0,Ei(e)},Z("nav").append(t)});Z("#reset").onclick=()=>Ei(et);onkeydown=i=>{if(!(i.ctrlKey||i.metaKey||i.altKey)){if(it){if(i.repeat)return;if(i.code==="Space"){i.preventDefault(),wd();return}if(i.code==="KeyR"){Z("#rewatch").onclick();return}["Escape","Enter"].includes(i.code)&&(i.preventDefault(),mr());return}if(i.code==="Escape"&&(yi||li)){Ai();return}if(i.code==="Escape"&&!Z("#options").hidden){Fs(!1);return}if(i.repeat&&["KeyX","KeyJ","Escape","Space"].includes(i.code)){i.preventDefault();return}if(i.code==="KeyX"&&!Mn&&!document.body.classList.contains("listening")){du();return}if(i.code==="KeyJ"||i.code==="Escape"){i.code==="KeyJ"||!Z("#book").hidden?gr():document.body.classList.contains("switching")?document.body.classList.remove("switching"):Fs(!0);return}if(!(!Z("#book").hidden||!Z("#options").hidden)&&!document.body.classList.contains("conversation")&&(Kt[i.code]=!0,!i.repeat)){if(Mn){i.code==="Space"&&(i.preventDefault(),Mn.jump()),i.code==="KeyQ"&&Mn.change(),i.code==="KeyR"&&Mn.retry(),i.key==="Backspace"&&(i.preventDefault(),Mn.leave(!1));return}if(document.body.classList.contains("listening")){i.code==="Space"?(i.preventDefault(),ho?.()):fs?.(i.code);return}if(i.code==="KeyL")return q1();if(i.code==="KeyE"&&!bo()&&!ks){(mu()||Fi)?.fn();return}fs?.(i.code),i.code==="Space"&&(i.preventDefault(),ho?.()),i.key==="Backspace"&&et===3&&!cn&&(i.preventDefault(),ho?.()),i.code==="KeyR"&&Ei(et),/^[1-5]$/.test(i.key)&&(gt=0,Ei(+i.key-1))}}};onkeyup=i=>Kt[i.code]=!1;onblur=()=>{Object.keys(Kt).forEach(i=>Kt[i]=!1),Ti=[0,0],ma=!1,Tn=null,Ai()};Jn.oncontextmenu=i=>i.preventDefault();Jn.onpointerdown=i=>{if(!(it||ks||document.body.classList.contains("conversation"))){if(yi||li){i.button===0?Ld(i):i.button===2&&Ai();return}Jn.setPointerCapture(i.pointerId),Tn={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1}}};Jn.onpointermove=i=>{if(li){da=i.clientX*2/innerWidth-1,pa=i.clientY*2/innerHeight-1;return}if(yi){ru(i.movementX,i.movementY);return}if(i.pointerType==="mouse"&&(us={x:i.clientX,y:i.clientY}),!Tn||Tn.id!==i.pointerId)return;let e=i.clientX-Tn.x,t=i.clientY-Tn.y;!Tn.moved&&Math.hypot(e,t)<5||(Tn.moved=!0,ru(e,t),Tn.x=i.clientX,Tn.y=i.clientY)};Jn.onpointerleave=()=>{us=null,da=pa=0};Jn.onpointerup=i=>{if(yi||Tn?.id!==i.pointerId)return;let e=!Tn.moved&&i.button===0;Tn=null,e&&Ld(i)};Jn.onpointercancel=()=>Tn=null;onwheel=i=>{it||!Z("#book").hidden||ks||((et===2||cn||fo())&&(bc=xt(bc*Math.exp(xt(i.deltaY,-150,150)*.0015),.62,2.6)),et===0&&!gt&&!cn&&(Yn.value=xt(+Yn.value+i.deltaY*.7,0,1e3)))};var pr=Z("#pad");pr.onpointerdown=i=>{pr.setPointerCapture(i.pointerId),pr.onpointermove(i)};pr.onpointermove=i=>{if(i.buttons){let e=pr.getBoundingClientRect();Ti=[(i.clientX-e.x-e.width/2)/25,(i.clientY-e.y-e.height/2)/25]}};pr.onpointerup=pr.onpointercancel=()=>Ti=[0,0];function Fd(i){let e=ln(.06,i*.001-dt);dt=i*.001,_o.value=dt,gu.frame(dt,dt-Tc<15||Object.values(Kt).some(Boolean)||Ti.some(Boolean),document.hasFocus()&&!document.hidden&&!it&&Z("#book").hidden&&Z("#options").hidden&&!document.body.classList.contains("switching")),it?(it.stage||xu?.(Pt+it.t),hu(e)):Z("#book").hidden&&Z("#options").hidden&&!document.body.classList.contains("switching")&&!document.hidden&&(Mn||Y1(e),Pt+=e,Zn(e)),Zt.position.copy(Ie.position),Zt.material.uniforms.time.value=dt,Ie.updateMatrixWorld(),!it&&!Mn&&Z("#book").hidden&&mu(),yc-=e,Z("#toast").style.opacity=yc>0?1:0,Si=_t(0,Si-e*1.6),Z("#veil").style.opacity=Si,Ls&&!it&&dt>md&&(md=dt+1.8,nt([0,7,12,16,19,24][Math.floor(ge(0,6))],5)),R1(),requestAnimationFrame(Fd)}gt=Number(new URLSearchParams(location.search).get("route"));qi=new URLSearchParams(location.search).get("chapter")==="chambers";cn=!gt&&new URLSearchParams(location.search).get("chapter")==="sky";(!Number.isInteger(gt)||gt<1||gt>144)&&(gt=0);Ei(xt(parseInt(new URLSearchParams(location.search).get("variant"))||Number(document.body.dataset.start)||1,1,5)-1);requestAnimationFrame(Fd);})();
