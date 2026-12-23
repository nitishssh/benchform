(()=>{var as={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ls={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rf=0,Ah=1,of=2;var Xo=1,af=2,gi=3,$n=0,_n=1,qt=2,Gi=0,As=1,Rh=2,Ch=3,Ph=4,lf=5,is=100,cf=101,hf=102,uf=103,df=104,ff=200,pf=201,mf=202,gf=203,ja=204,Za=205,_f=206,xf=207,yf=208,vf=209,bf=210,Mf=211,Sf=212,Tf=213,wf=214,fl=0,pl=1,ml=2,Rs=3,gl=4,_l=5,xl=6,yl=7,Ih=0,Ef=1,Af=2,Wi=0,Rf=1,Cf=2,Pf=3,If=4,Lf=5,Df=6,Nf=7,mh="attached",Uf="detached",Lh=300,Bs=301,ks=302,vl=303,bl=304,qo=306,ss=1e3,ai=1001,wr=1002,sn=1003,Ml=1004;var zs=1005;var mn=1006,zr=1007;var ei=1008;var ti=1009,Dh=1010,Nh=1011,Vr=1012,Sl=1013,cs=1014,kn=1015,Hr=1016,Tl=1017,wl=1018,Gr=1020,Uh=35902,Oh=35899,Fh=1021,Bh=1022,Pn=1023,Er=1026,Wr=1027,El=1028,Al=1029,kh=1030,Rl=1031;var Cl=1033,Yo=33776,jo=33777,Zo=33778,Ko=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,Nl=36196,Ul=37492,Ol=37496,Fl=37808,Bl=37809,kl=37810,zl=37811,Vl=37812,Hl=37813,Gl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,jl=37819,Zl=37820,Kl=37821,$l=36492,Jl=36494,Ql=36495,ec=36283,tc=36284,nc=36285,ic=36286;var Cs=2300,Ps=2301,Ya=2302,gh=2400,_h=2401,xh=2402,Of=2500;var zh=0,$o=1,Xr=2,Ff=3200,Bf=3201;var Vh=0,kf=1,Xi="",Rt="srgb",rn="srgb-linear",yo="linear",pt="srgb";var Es=7680;var yh=519,zf=512,Vf=513,Hf=514,Hh=515,Gf=516,Wf=517,Xf=518,qf=519,Ka=35044;var Gh="300 es",Zn=2e3,vo=2001;var ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vd=1234567,Sr=Math.PI/180,Is=180/Math.PI;function Kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function Wh(i,e){return(i%e+e)%e}function Ym(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jm(i,e,t){return i!==e?(t-i)/(e-i):0}function xo(i,e,t){return(1-t)*i+t*e}function Zm(i,e,t,n){return xo(i,e,1-Math.exp(-t*n))}function Km(i,e=1){return e-Math.abs(Wh(i,e*2)-e)}function $m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function eg(i,e){return i+Math.random()*(e-i)}function tg(i){return i*(.5-Math.random())}function ng(i){i!==void 0&&(vd=i);let e=vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ig(i){return i*Sr}function sg(i){return i*Is}function rg(i){return(i&i-1)===0&&i!==0}function og(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ag(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lg(i,e,t,n,s){let r=Math.cos,a=Math.sin,l=r(t/2),h=a(t/2),c=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(l*d,h*u,h*f,l*c);break;case"YZY":i.set(h*f,l*d,h*u,l*c);break;case"ZXZ":i.set(h*u,h*f,l*d,l*c);break;case"XZX":i.set(l*d,h*_,h*m,l*c);break;case"YXY":i.set(h*m,l*d,h*_,l*c);break;case"ZYZ":i.set(h*_,h*m,l*d,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vs={DEG2RAD:Sr,RAD2DEG:Is,generateUUID:Kn,clamp:Ke,euclideanModulo:Wh,mapLinear:Ym,inverseLerp:jm,lerp:xo,damp:Zm,pingpong:Km,smoothstep:$m,smootherstep:Jm,randInt:Qm,randFloat:eg,randFloatSpread:tg,seededRandom:ng,degToRad:ig,radToDeg:sg,isPowerOfTwo:rg,ceilPowerOfTwo:og,floorPowerOfTwo:ag,setQuaternionFromProperEuler:lg,normalize:ft,denormalize:jn},Ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let h=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],_=r[a+2],x=r[a+3];if(l===0){e[t+0]=h,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(l===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=x;return}if(u!==x||h!==f||c!==m||d!==_){let g=1-l,p=h*f+c*m+d*_+u*x,w=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let P=Math.sqrt(E),C=Math.atan2(P,p*w);g=Math.sin(g*C)/P,l=Math.sin(l*C)/P}let b=l*w;if(h=h*g+f*b,c=c*g+m*b,d=d*g+_*b,u=u*g+x*b,g===1-l){let P=1/Math.sqrt(h*h+c*c+d*d+u*u);h*=P,c*=P,d*=P,u*=P}}e[t]=h,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],h=n[s+1],c=n[s+2],d=n[s+3],u=r[a],f=r[a+1],m=r[a+2],_=r[a+3];return e[t]=l*_+d*u+h*m-c*f,e[t+1]=h*_+d*f+c*u-l*m,e[t+2]=c*_+d*m+l*f-h*u,e[t+3]=d*_-l*u-h*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,h=Math.sin,c=l(n/2),d=l(s/2),u=l(r/2),f=h(n/2),m=h(s/2),_=h(r/2);switch(a){case"XYZ":this._x=f*d*u+c*m*_,this._y=c*m*u-f*d*_,this._z=c*d*_+f*m*u,this._w=c*d*u-f*m*_;break;case"YXZ":this._x=f*d*u+c*m*_,this._y=c*m*u-f*d*_,this._z=c*d*_-f*m*u,this._w=c*d*u+f*m*_;break;case"ZXY":this._x=f*d*u-c*m*_,this._y=c*m*u+f*d*_,this._z=c*d*_+f*m*u,this._w=c*d*u-f*m*_;break;case"ZYX":this._x=f*d*u-c*m*_,this._y=c*m*u+f*d*_,this._z=c*d*_-f*m*u,this._w=c*d*u+f*m*_;break;case"YZX":this._x=f*d*u+c*m*_,this._y=c*m*u+f*d*_,this._z=c*d*_-f*m*u,this._w=c*d*u-f*m*_;break;case"XZY":this._x=f*d*u-c*m*_,this._y=c*m*u-f*d*_,this._z=c*d*_+f*m*u,this._w=c*d*u+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],h=t[9],c=t[2],d=t[6],u=t[10],f=n+l+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-h)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>l&&n>u){let m=2*Math.sqrt(1+n-l-u);this._w=(d-h)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(l>u){let m=2*Math.sqrt(1+l-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(h+d)/m}else{let m=2*Math.sqrt(1+u-n-l);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(h+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,h=t._y,c=t._z,d=t._w;return this._x=n*d+a*l+s*c-r*h,this._y=s*d+a*h+r*l-n*c,this._z=r*d+a*c+n*h-s*l,this._w=a*d-n*l-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,l=a*e._w+n*e._x+s*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let h=1-l*l;if(h<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(h),d=Math.atan2(c,l),u=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,h=e.w,c=2*(a*s-l*n),d=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+h*c+a*u-l*d,this.y=n+h*d+l*c-r*u,this.z=s+h*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,h=t.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new R,bd=new Nt,qe=class i{constructor(e,t,n,s,r,a,l,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,h,c)}set(e,t,n,s,r,a,l,h,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=r,d[5]=h,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],h=n[6],c=n[1],d=n[4],u=n[7],f=n[2],m=n[5],_=n[8],x=s[0],g=s[3],p=s[6],w=s[1],E=s[4],b=s[7],P=s[2],C=s[5],L=s[8];return r[0]=a*x+l*w+h*P,r[3]=a*g+l*E+h*C,r[6]=a*p+l*b+h*L,r[1]=c*x+d*w+u*P,r[4]=c*g+d*E+u*C,r[7]=c*p+d*b+u*L,r[2]=f*x+m*w+_*P,r[5]=f*g+m*E+_*C,r[8]=f*p+m*b+_*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8];return t*a*d-t*l*c-n*r*d+n*l*h+s*r*c-s*a*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8],u=d*a-l*c,f=l*h-d*r,m=c*r-a*h,_=t*u+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=u*x,e[1]=(s*c-d*n)*x,e[2]=(l*n-s*a)*x,e[3]=f*x,e[4]=(d*t-s*h)*x,e[5]=(s*r-l*t)*x,e[6]=m*x,e[7]=(n*h-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*a+c*l)+a+e,-s*c,s*h,-s*(-c*a+h*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Hc.makeScale(e,t)),this}rotate(e){return this.premultiply(Hc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new qe;function Xh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yf(){let i=Ar("canvas");return i.style.display="block",i}var Md={};function Rr(i){i in Md||(Md[i]=!0,console.warn(i))}function jf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sd=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cg(){let i={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rn]:{primaries:e,whitePoint:n,transfer:yo,toXYZ:Sd,fromXYZ:Td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Sd,fromXYZ:Td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var tt=cg();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cr===void 0&&(cr=Ar("canvas")),cr.width=e.width,cr.height=e.height;let s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hg=0,Cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Gc(s[a].image)):r.push(Gc(s[a]))}else r=Gc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ug=0,Wc=new R,jt=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=mn,a=ei,l=Pn,h=ti,c=i.DEFAULT_ANISOTROPY,d=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Kn(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=h,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Lh;jt.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,c=h[0],d=h[4],u=h[8],f=h[1],m=h[5],_=h[9],x=h[2],g=h[6],p=h[10];if(Math.abs(d-f)<.01&&Math.abs(u-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,b=(m+1)/2,P=(p+1)/2,C=(d+f)/4,L=(u+x)/4,I=(_+g)/4;return E>b&&E>P?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=C/n,r=L/n):b>P?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=C/s,r=I/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=L/r,s=I/r),this.set(n,s,r,t),this}let w=Math.sqrt((g-_)*(g-_)+(u-x)*(u-x)+(f-d)*(f-d));return Math.abs(w)<.001&&(w=1),this.x=(g-_)/w,this.y=(u-x)/w,this.z=(f-d)/w,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new jt(s);this.textures=[];let a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),ba.subVectors(this.max,co),hr.subVectors(e.a,co),ur.subVectors(e.b,co),dr.subVectors(e.c,co),$i.subVectors(ur,hr),Ji.subVectors(dr,ur),Ms.subVectors(hr,dr);let t=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-Ms.z,Ms.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,Ms.z,0,-Ms.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-Ms.y,Ms.x,0];return!Xc(t,hr,ur,dr,ba)||(t=[1,0,0,0,1,0,0,0,1],!Xc(t,hr,ur,dr,ba))?!1:(Ma.crossVectors($i,Ji),t=[Ma.x,Ma.y,Ma.z],Xc(t,hr,ur,dr,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new R,new R,new R,new R,new R,new R,new R,new R],Xn=new R,va=new Bt,hr=new R,ur=new R,dr=new R,$i=new R,Ji=new R,Ms=new R,co=new R,ba=new R,Ma=new R,Ss=new R;function Xc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let l=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),h=e.dot(Ss),c=t.dot(Ss),d=n.dot(Ss);if(Math.max(-Math.max(h,c,d),Math.min(h,c,d))>l)return!1}return!0}var dg=new Bt,ho=new R,qc=new R,bn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(qc)),this.expandByPoint(ho.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ci=new R,Yc=new R,Sa=new R,Qi=new R,jc=new R,Ta=new R,Zc=new R,hi=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yc.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(Yc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sa),l=Qi.dot(this.direction),h=-Qi.dot(Sa),c=Qi.lengthSq(),d=Math.abs(1-a*a),u,f,m,_;if(d>0)if(u=a*h-l,f=a*l-h,_=r*d,u>=0)if(f>=-_)if(f<=_){let x=1/d;u*=x,f*=x,m=u*(u+a*f+2*l)+f*(a*u+f+2*h)+c}else f=r,u=Math.max(0,-(a*f+l)),m=-u*u+f*(f+2*h)+c;else f=-r,u=Math.max(0,-(a*f+l)),m=-u*u+f*(f+2*h)+c;else f<=-_?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-h),r),m=-u*u+f*(f+2*h)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-h),r),m=f*(f+2*h)+c):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-h),r),m=-u*u+f*(f+2*h)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),m=-u*u+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yc).addScaledVector(Sa,f),m}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,h,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-f.z)*u,h=(e.max.z-f.z)*u):(l=(e.max.z-f.z)*u,h=(e.min.z-f.z)*u),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){jc.subVectors(t,e),Ta.subVectors(n,e),Zc.crossVectors(jc,Ta);let a=this.direction.dot(Zc),l;if(a>0){if(s)return null;l=1}else if(a<0)l=-1,a=-a;else return null;Qi.subVectors(this.origin,e);let h=l*this.direction.dot(Ta.crossVectors(Qi,Ta));if(h<0)return null;let c=l*this.direction.dot(jc.cross(Qi));if(c<0||h+c>a)return null;let d=-l*Qi.dot(Zc);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(e,t,n,s,r,a,l,h,c,d,u,f,m,_,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,h,c,d,u,f,m,_,x,g)}set(e,t,n,s,r,a,l,h,c,d,u,f,m,_,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=h,p[2]=c,p[6]=d,p[10]=u,p[14]=f,p[3]=m,p[7]=_,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*d,m=a*u,_=l*d,x=l*u;t[0]=h*d,t[4]=-h*u,t[8]=c,t[1]=m+_*c,t[5]=f-x*c,t[9]=-l*h,t[2]=x-f*c,t[6]=_+m*c,t[10]=a*h}else if(e.order==="YXZ"){let f=h*d,m=h*u,_=c*d,x=c*u;t[0]=f+x*l,t[4]=_*l-m,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-l,t[2]=m*l-_,t[6]=x+f*l,t[10]=a*h}else if(e.order==="ZXY"){let f=h*d,m=h*u,_=c*d,x=c*u;t[0]=f-x*l,t[4]=-a*u,t[8]=_+m*l,t[1]=m+_*l,t[5]=a*d,t[9]=x-f*l,t[2]=-a*c,t[6]=l,t[10]=a*h}else if(e.order==="ZYX"){let f=a*d,m=a*u,_=l*d,x=l*u;t[0]=h*d,t[4]=_*c-m,t[8]=f*c+x,t[1]=h*u,t[5]=x*c+f,t[9]=m*c-_,t[2]=-c,t[6]=l*h,t[10]=a*h}else if(e.order==="YZX"){let f=a*h,m=a*c,_=l*h,x=l*c;t[0]=h*d,t[4]=x-f*u,t[8]=_*u+m,t[1]=u,t[5]=a*d,t[9]=-l*d,t[2]=-c*d,t[6]=m*u+_,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*h,m=a*c,_=l*h,x=l*c;t[0]=h*d,t[4]=-u,t[8]=c*d,t[1]=f*u+x,t[5]=a*d,t[9]=m*u-_,t[2]=_*u-m,t[6]=l*d,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fg,e,pg)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),es.crossVectors(n,An),es.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),es.crossVectors(n,An)),es.normalize(),wa.crossVectors(An,es),s[0]=es.x,s[4]=wa.x,s[8]=An.x,s[1]=es.y,s[5]=wa.y,s[9]=An.y,s[2]=es.z,s[6]=wa.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],h=n[8],c=n[12],d=n[1],u=n[5],f=n[9],m=n[13],_=n[2],x=n[6],g=n[10],p=n[14],w=n[3],E=n[7],b=n[11],P=n[15],C=s[0],L=s[4],I=s[8],M=s[12],S=s[1],N=s[5],V=s[9],W=s[13],j=s[2],Q=s[6],$=s[10],oe=s[14],Z=s[3],ue=s[7],ge=s[11],Ie=s[15];return r[0]=a*C+l*S+h*j+c*Z,r[4]=a*L+l*N+h*Q+c*ue,r[8]=a*I+l*V+h*$+c*ge,r[12]=a*M+l*W+h*oe+c*Ie,r[1]=d*C+u*S+f*j+m*Z,r[5]=d*L+u*N+f*Q+m*ue,r[9]=d*I+u*V+f*$+m*ge,r[13]=d*M+u*W+f*oe+m*Ie,r[2]=_*C+x*S+g*j+p*Z,r[6]=_*L+x*N+g*Q+p*ue,r[10]=_*I+x*V+g*$+p*ge,r[14]=_*M+x*W+g*oe+p*Ie,r[3]=w*C+E*S+b*j+P*Z,r[7]=w*L+E*N+b*Q+P*ue,r[11]=w*I+E*V+b*$+P*ge,r[15]=w*M+E*W+b*oe+P*Ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],h=e[9],c=e[13],d=e[2],u=e[6],f=e[10],m=e[14],_=e[3],x=e[7],g=e[11],p=e[15];return _*(+r*h*u-s*c*u-r*l*f+n*c*f+s*l*m-n*h*m)+x*(+t*h*m-t*c*f+r*a*f-s*a*m+s*c*d-r*h*d)+g*(+t*c*u-t*l*m-r*a*u+n*a*m+r*l*d-n*c*d)+p*(-s*l*d-t*h*u+t*l*f+s*a*u-n*a*f+n*h*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8],u=e[9],f=e[10],m=e[11],_=e[12],x=e[13],g=e[14],p=e[15],w=u*g*c-x*f*c+x*h*m-l*g*m-u*h*p+l*f*p,E=_*f*c-d*g*c-_*h*m+a*g*m+d*h*p-a*f*p,b=d*x*c-_*u*c+_*l*m-a*x*m-d*l*p+a*u*p,P=_*u*h-d*x*h-_*l*f+a*x*f+d*l*g-a*u*g,C=t*w+n*E+s*b+r*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return e[0]=w*L,e[1]=(x*f*r-u*g*r-x*s*m+n*g*m+u*s*p-n*f*p)*L,e[2]=(l*g*r-x*h*r+x*s*c-n*g*c-l*s*p+n*h*p)*L,e[3]=(u*h*r-l*f*r-u*s*c+n*f*c+l*s*m-n*h*m)*L,e[4]=E*L,e[5]=(d*g*r-_*f*r+_*s*m-t*g*m-d*s*p+t*f*p)*L,e[6]=(_*h*r-a*g*r-_*s*c+t*g*c+a*s*p-t*h*p)*L,e[7]=(a*f*r-d*h*r+d*s*c-t*f*c-a*s*m+t*h*m)*L,e[8]=b*L,e[9]=(_*u*r-d*x*r-_*n*m+t*x*m+d*n*p-t*u*p)*L,e[10]=(a*x*r-_*l*r+_*n*c-t*x*c-a*n*p+t*l*p)*L,e[11]=(d*l*r-a*u*r-d*n*c+t*u*c+a*n*m-t*l*m)*L,e[12]=P*L,e[13]=(d*x*s-_*u*s+_*n*f-t*x*f-d*n*g+t*u*g)*L,e[14]=(_*l*s-a*x*s-_*n*h+t*x*h+a*n*g-t*l*g)*L,e[15]=(a*u*s-d*l*s+d*n*h-t*u*h-a*n*f+t*l*f)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,h=e.z,c=r*a,d=r*l;return this.set(c*a+n,c*l-s*h,c*h+s*l,0,c*l+s*h,d*l+n,d*h-s*a,0,c*h-s*l,d*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,h=t._w,c=r+r,d=a+a,u=l+l,f=r*c,m=r*d,_=r*u,x=a*d,g=a*u,p=l*u,w=h*c,E=h*d,b=h*u,P=n.x,C=n.y,L=n.z;return s[0]=(1-(x+p))*P,s[1]=(m+b)*P,s[2]=(_-E)*P,s[3]=0,s[4]=(m-b)*C,s[5]=(1-(f+p))*C,s[6]=(g+w)*C,s[7]=0,s[8]=(_+E)*L,s[9]=(g-w)*L,s[10]=(1-(f+x))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=fr.set(s[0],s[1],s[2]).length(),a=fr.set(s[4],s[5],s[6]).length(),l=fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);let c=1/r,d=1/a,u=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=d,qn.elements[5]*=d,qn.elements[6]*=d,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),n.x=r,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,a,l=Zn,h=!1){let c=this.elements,d=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),_,x;if(h)_=r/(a-r),x=a*r/(a-r);else if(l===Zn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===vo)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Zn,h=!1){let c=this.elements,d=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),_,x;if(h)_=1/(a-r),x=a/(a-r);else if(l===Zn)_=-2/(a-r),x=-(a+r)/(a-r);else if(l===vo)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new R,qn=new De,fg=new R(0,0,0),pg=new R(1,1,1),es=new R,wa=new R,An=new R,wd=new De,Ed=new Nt,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],h=s[1],c=s[5],d=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mg=0,Ad=new R,pr=new Nt,Pi=new De,Ea=new R,uo=new R,gg=new R,_g=new Nt,Rd=new R(1,0,0),Cd=new R(0,1,0),Pd=new R(0,0,1),Id={type:"added"},xg={type:"removed"},mr={type:"childadded",child:null},Kc={type:"childremoved",child:null},vt=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Jn,n=new Nt,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new qe}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Rd,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(Pd,e)}translateOnAxis(e,t){return Ad.copy(e).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rd,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(Pd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(uo,Ea,this.up):Pi.lookAt(Ea,uo,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Pi),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Id),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xg),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Id),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,_g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let c=0,d=h.length;c<d;c++){let u=h[c];r(e.shapes,u)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,c=this.material.length;h<c;h++)l.push(r(e.materials,this.material[h]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(e.animations,h))}}if(t){let l=a(e.geometries),h=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),m=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let h=[];for(let c in l){let d=l[c];delete d.metadata,h.push(d)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};vt.DEFAULT_UP=new R(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new R,Ii=new R,$c=new R,Li=new R,gr=new R,_r=new R,Ld=new R,Jc=new R,Qc=new R,eh=new R,th=new lt,nh=new lt,ih=new lt,Ni=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),Ii.subVectors(n,t),$c.subVectors(e,t);let a=Yn.dot(Yn),l=Yn.dot(Ii),h=Yn.dot($c),c=Ii.dot(Ii),d=Ii.dot($c),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*h-l*d)*f,_=(a*d-l*h)*f;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,s,r,a,l,h){return this.getBarycoord(e,t,n,s,Li)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Li.x),h.addScaledVector(a,Li.y),h.addScaledVector(l,Li.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(th,r.x),a.addScaledVector(nh,r.y),a.addScaledVector(ih,r.z),a}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),Ii.subVectors(e,t),Yn.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Yn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;gr.subVectors(s,n),_r.subVectors(r,n),Jc.subVectors(e,n);let h=gr.dot(Jc),c=_r.dot(Jc);if(h<=0&&c<=0)return t.copy(n);Qc.subVectors(e,s);let d=gr.dot(Qc),u=_r.dot(Qc);if(d>=0&&u<=d)return t.copy(s);let f=h*u-d*c;if(f<=0&&h>=0&&d<=0)return a=h/(h-d),t.copy(n).addScaledVector(gr,a);eh.subVectors(e,r);let m=gr.dot(eh),_=_r.dot(eh);if(_>=0&&m<=_)return t.copy(r);let x=m*c-h*_;if(x<=0&&c>=0&&_<=0)return l=c/(c-_),t.copy(n).addScaledVector(_r,l);let g=d*_-m*u;if(g<=0&&u-d>=0&&m-_>=0)return Ld.subVectors(r,s),l=(u-d)/(u-d+(m-_)),t.copy(s).addScaledVector(Ld,l);let p=1/(g+x+f);return a=x*p,l=f*p,t.copy(n).addScaledVector(gr,a).addScaledVector(_r,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function sh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Wh(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=sh(a,r,e+1/3),this.g=sh(a,r,e),this.b=sh(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=Zf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return tt.workingToColorSpace(an.copy(this),e),Math.round(Ke(an.r*255,0,255))*65536+Math.round(Ke(an.g*255,0,255))*256+Math.round(Ke(an.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,c,d=(l+a)/2;if(l===a)h=0,c=0;else{let u=a-l;switch(c=d<=.5?u/(a+l):u/(2-a-l),a){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return e.h=h,e.s=c,e.l=d,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Rt){tt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(Aa);let n=xo(ts.h,Aa.h,t),s=xo(ts.s,Aa.s,t),r=xo(ts.l,Aa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Oe;Oe.NAMES=Zf;var yg=0,gn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=As,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Za,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mt=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new R,Ra=new Ue,vg=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ka,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ka&&(e.usage=this.usage),e}};var Mo=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var So=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},bg=0,Un=new De,rh=new vt,xr=new R,Rn=new Bt,fo=new Bt,Qt=new R,rt=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xh(e)?So:Mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];fo.setFromBufferAttribute(l),this.morphTargetsRelative?(Qt.addVectors(Rn.min,fo.min),Rn.expandByPoint(Qt),Qt.addVectors(Rn.max,fo.max),Rn.expandByPoint(Qt)):(Rn.expandByPoint(fo.min),Rn.expandByPoint(fo.max))}Rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],h=this.morphTargetsRelative;for(let c=0,d=l.count;c<d;c++)Qt.fromBufferAttribute(l,c),h&&(xr.fromBufferAttribute(e,c),Qt.add(xr)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),l=[],h=[];for(let I=0;I<n.count;I++)l[I]=new R,h[I]=new R;let c=new R,d=new R,u=new R,f=new Ue,m=new Ue,_=new Ue,x=new R,g=new R;function p(I,M,S){c.fromBufferAttribute(n,I),d.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,M),_.fromBufferAttribute(r,S),d.sub(c),u.sub(c),m.sub(f),_.sub(f);let N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(x.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(N),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(N),l[I].add(x),l[M].add(x),l[S].add(x),h[I].add(g),h[M].add(g),h[S].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,M=w.length;I<M;++I){let S=w[I],N=S.start,V=S.count;for(let W=N,j=N+V;W<j;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let E=new R,b=new R,P=new R,C=new R;function L(I){P.fromBufferAttribute(s,I),C.copy(P);let M=l[I];E.copy(M),E.sub(P.multiplyScalar(P.dot(M))).normalize(),b.crossVectors(C,M);let N=b.dot(h[I])<0?-1:1;a.setXYZW(I,E.x,E.y,E.z,N)}for(let I=0,M=w.length;I<M;++I){let S=w[I],N=S.start,V=S.count;for(let W=N,j=N+V;W<j;W+=3)L(e.getX(W+0)),L(e.getX(W+1)),L(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,a=new R,l=new R,h=new R,c=new R,d=new R,u=new R;if(e)for(let f=0,m=e.count;f<m;f+=3){let _=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.add(d),h.add(d),c.add(d),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(l,h){let c=l.array,d=l.itemSize,u=l.normalized,f=new c.constructor(h.length*d),m=0,_=0;for(let x=0,g=h.length;x<g;x++){l.isInterleavedBufferAttribute?m=h[x]*l.data.stride+l.offset:m=h[x]*d;for(let p=0;p<d;p++)f[_++]=c[m++]}return new Dt(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],c=e(h,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let h=[],c=r[l];for(let d=0,u=c.length;d<u;d++){let f=c[d],m=e(f,n);h.push(m)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],d=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];d.push(m.toJSON(e.data))}d.length>0&&(s[h]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],u=r[c];for(let f=0,m=u.length;f<m;f++)d.push(u[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dd=new De,Ts=new hi,Ca=new bn,Nd=new R,Pa=new R,Ia=new R,La=new R,oh=new R,Da=new R,Ud=new R,Na=new R,Ye=class extends vt{constructor(e=new rt,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Da.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let d=l[h],u=r[h];d!==0&&(oh.fromBufferAttribute(u,e),a?Da.addScaledVector(oh,d):Da.addScaledVector(oh.sub(t),d))}t.add(Da)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(Ca.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Ca,Nd)===null||Ts.origin.distanceToSquared(Nd)>(e.far-e.near)**2))&&(Dd.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(Dd),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let g=f[_],p=a[g.materialIndex],w=Math.max(g.start,m.start),E=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let b=w,P=E;b<P;b+=3){let C=l.getX(b),L=l.getX(b+1),I=l.getX(b+2);s=Ua(this,p,e,n,c,d,u,C,L,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=_,p=x;g<p;g+=3){let w=l.getX(g),E=l.getX(g+1),b=l.getX(g+2);s=Ua(this,a,e,n,c,d,u,w,E,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let g=f[_],p=a[g.materialIndex],w=Math.max(g.start,m.start),E=Math.min(h.count,Math.min(g.start+g.count,m.start+m.count));for(let b=w,P=E;b<P;b+=3){let C=b,L=b+1,I=b+2;s=Ua(this,p,e,n,c,d,u,C,L,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(h.count,m.start+m.count);for(let g=_,p=x;g<p;g+=3){let w=g,E=g+1,b=g+2;s=Ua(this,a,e,n,c,d,u,w,E,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Mg(i,e,t,n,s,r,a,l){let h;if(e.side===_n?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,e.side===$n,l),h===null)return null;Na.copy(l),Na.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Na);return c<t.near||c>t.far?null:{distance:c,point:Na.clone(),object:i}}function Ua(i,e,t,n,s,r,a,l,h,c){i.getVertexPosition(l,Pa),i.getVertexPosition(h,Ia),i.getVertexPosition(c,La);let d=Mg(i,e,t,n,Pa,Ia,La,Ud);if(d){let u=new R;Ni.getBarycoord(Ud,Pa,Ia,La,u),s&&(d.uv=Ni.getInterpolatedAttribute(s,l,h,c,u,new Ue)),r&&(d.uv1=Ni.getInterpolatedAttribute(r,l,h,c,u,new Ue)),a&&(d.normal=Ni.getInterpolatedAttribute(a,l,h,c,u,new R),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:l,b:h,c,normal:new R,materialIndex:0};Ni.getNormal(Pa,Ia,La,f.normal),d.face=f,d.barycoord=u}return d}var tn=class i extends rt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],c=[],d=[],u=[],f=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(u,2));function _(x,g,p,w,E,b,P,C,L,I,M){let S=b/L,N=P/I,V=b/2,W=P/2,j=C/2,Q=L+1,$=I+1,oe=0,Z=0,ue=new R;for(let ge=0;ge<$;ge++){let Ie=ge*N-W;for(let We=0;We<Q;We++){let ze=We*S-V;ue[x]=ze*w,ue[g]=Ie*E,ue[p]=j,c.push(ue.x,ue.y,ue.z),ue[x]=0,ue[g]=0,ue[p]=C>0?1:-1,d.push(ue.x,ue.y,ue.z),u.push(We/L),u.push(1-ge/I),oe+=1}}for(let ge=0;ge<I;ge++)for(let Ie=0;Ie<L;Ie++){let We=f+Ie+Q*ge,ze=f+Ie+Q*(ge+1),_t=f+(Ie+1)+Q*(ge+1),Ae=f+(Ie+1)+Q*ge;h.push(We,ze,Ae),h.push(ze,_t,Ae),Z+=6}l.addGroup(m,Z,M),m+=Z,f+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=Hs(i[t]);for(let s in n)e[s]=n[s]}return e}function Sg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Kf={clone:Hs,merge:cn},Tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},To=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new R,Od=new Ue,Fd=new Ue,en=class extends To{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Od,Fd),t.subVectors(Fd,Od)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/c,s*=a.width/h,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yr=-90,vr=1,el=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(yr,vr,e,t);s.layers=this.layers,this.add(s);let r=new en(yr,vr,e,t);r.layers=this.layers,this.add(r);let a=new en(yr,vr,e,t);a.layers=this.layers,this.add(a);let l=new en(yr,vr,e,t);l.layers=this.layers,this.add(l);let h=new en(yr,vr,e,t);h.layers=this.layers,this.add(h);let c=new en(yr,vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,h]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,c,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,l),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(u,f,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},wo=class extends jt{constructor(e=[],t=Bs,n,s,r,a,l,h,c,d){super(e,t,n,s,r,a,l,h,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Gi});r.uniforms.tEquirect.value=t;let a=new Ye(s,r),l=t.minFilter;return t.minFilter===ei&&(t.minFilter=mn),new el(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},nt=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eg={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=d.position.distanceTo(u.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Eg)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Eo=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ka,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new R,Dr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Bd=new R,kd=new lt,zd=new lt,Ag=new R,Vd=new De,Oa=new R,ah=new bn,Hd=new De,lh=new hi,Ao=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mh,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oa),this.boundingBox.expandByPoint(Oa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oa),this.boundingSphere.expandByPoint(Oa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ah.copy(this.boundingSphere),ah.applyMatrix4(s),e.ray.intersectsSphere(ah)!==!1&&(Hd.copy(s).invert(),lh.copy(e.ray).applyMatrix4(Hd),!(this.boundingBox!==null&&lh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Uf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;kd.fromBufferAttribute(s.attributes.skinIndex,e),zd.fromBufferAttribute(s.attributes.skinWeight,e),Bd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=zd.getComponent(r);if(a!==0){let l=kd.getComponent(r);Vd.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(Ag.copy(Bd).applyMatrix4(Vd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Nr=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ro=class extends jt{constructor(e=null,t=1,n=1,s,r,a,l,h,c=sn,d=sn,u,f){super(null,a,l,h,c,d,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gd=new De,Rg=new De,Co=class i{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:Rg;Gd.multiplyMatrices(l,t[r]),Gd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ro(t,e,e,Pn,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Nr),this.bones.push(a),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}},rs=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new De,Wd=new De,Fa=[],Xd=new Bt,Cg=new De,po=new Ye,mo=new bn,Ls=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),Xd.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(Xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),mo.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(n),e.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),Wd.multiplyMatrices(n,br),po.matrixWorld=Wd,po.raycast(e,Fa);for(let a=0,l=Fa.length;a<l;a++){let h=Fa[a];h.instanceId=r,h.object=this,t.push(h)}Fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ro(new Float32Array(s*this.count),s,this.count,El,kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*e;r[h]=l,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ch=new R,Pg=new R,Ig=new qe,nn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ch.subVectors(n,t).cross(Pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ch),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ig.getNormalMatrix(e),s=this.coplanarPoint(ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new bn,Lg=new Ue(.5,.5),Ba=new R,Ur=class{constructor(e=new nn,t=new nn,n=new nn,s=new nn,r=new nn,a=new nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],h=r[2],c=r[3],d=r[4],u=r[5],f=r[6],m=r[7],_=r[8],x=r[9],g=r[10],p=r[11],w=r[12],E=r[13],b=r[14],P=r[15];if(s[0].setComponents(c-a,m-d,p-_,P-w).normalize(),s[1].setComponents(c+a,m+d,p+_,P+w).normalize(),s[2].setComponents(c+l,m+u,p+x,P+E).normalize(),s[3].setComponents(c-l,m-u,p-x,P-E).normalize(),n)s[4].setComponents(h,f,g,b).normalize(),s[5].setComponents(c-h,m-f,p-g,P-b).normalize();else if(s[4].setComponents(c-h,m-f,p-g,P-b).normalize(),t===Zn)s[5].setComponents(c+h,m+f,p+g,P+b).normalize();else if(t===vo)s[5].setComponents(h,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=Lg.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vt=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nl=new R,il=new R,qd=new De,go=new hi,ka=new bn,hh=new R,Yd=new R,ln=class extends vt{constructor(e=new rt,t=new Vt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)nl.fromBufferAttribute(t,s-1),il.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=nl.distanceTo(il);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;qd.copy(s).invert(),go.copy(e.ray).applyMatrix4(qd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){let m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let x=m,g=_-1;x<g;x+=c){let p=d.getX(x),w=d.getX(x+1),E=za(this,e,go,h,p,w,x);E&&t.push(E)}if(this.isLineLoop){let x=d.getX(_-1),g=d.getX(m),p=za(this,e,go,h,x,g,_-1);p&&t.push(p)}}else{let m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let x=m,g=_-1;x<g;x+=c){let p=za(this,e,go,h,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=za(this,e,go,h,_-1,m,_-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function za(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(nl.fromBufferAttribute(l,s),il.fromBufferAttribute(l,r),t.distanceSqToSegment(nl,il,hh,Yd)>n)return;hh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hh);if(!(c<e.near||c>e.far))return{distance:c,point:Yd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var jd=new R,Zd=new R,Cn=class extends ln{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)jd.fromBufferAttribute(t,s),Zd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jd.distanceTo(Zd);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Po=class extends ln{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Or=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kd=new De,vh=new hi,Va=new bn,Ha=new R,Io=class extends vt{constructor(e=new rt,t=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,e.ray.intersectsSphere(Va)===!1)return;Kd.copy(s).invert(),vh.copy(e.ray).applyMatrix4(Kd);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=f,x=m;_<x;_++){let g=c.getX(_);Ha.fromBufferAttribute(u,g),$d(Ha,g,h,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,x=m;_<x;_++)Ha.fromBufferAttribute(u,_),$d(Ha,_,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function $d(i,e,t,n,s,r,a){let l=vh.distanceSqToPoint(i);if(l<t){let h=new R;vh.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ds=class extends jt{constructor(e,t,n,s,r,a,l,h,c){super(e,t,n,s,r,a,l,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lo=class extends jt{constructor(e,t,n=cs,s,r,a,l=sn,h=sn,c,d=Er,u=1){if(d!==Er&&d!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,l,h,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Do=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ui=class i extends rt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],f=[],m=[],_=0,x=[],g=n/2,p=0;w(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(m,2));function w(){let b=new R,P=new R,C=0,L=(t-e)/n;for(let I=0;I<=r;I++){let M=[],S=I/r,N=S*(t-e)+e;for(let V=0;V<=s;V++){let W=V/s,j=W*h+l,Q=Math.sin(j),$=Math.cos(j);P.x=N*Q,P.y=-S*n+g,P.z=N*$,u.push(P.x,P.y,P.z),b.set(Q,L,$).normalize(),f.push(b.x,b.y,b.z),m.push(W,1-S),M.push(_++)}x.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let S=x[M][I],N=x[M+1][I],V=x[M+1][I+1],W=x[M][I+1];(e>0||M!==0)&&(d.push(S,N,W),C+=3),(t>0||M!==r-1)&&(d.push(N,V,W),C+=3)}c.addGroup(p,C,0),p+=C}function E(b){let P=_,C=new Ue,L=new R,I=0,M=b===!0?e:t,S=b===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,g*S,0),f.push(0,S,0),m.push(.5,.5),_++;let N=_;for(let V=0;V<=s;V++){let j=V/s*h+l,Q=Math.cos(j),$=Math.sin(j);L.x=M*$,L.y=g*S,L.z=M*Q,u.push(L.x,L.y,L.z),f.push(0,S,0),C.x=Q*.5+.5,C.y=$*.5*S+.5,m.push(C.x,C.y),_++}for(let V=0;V<s;V++){let W=P+V,j=N+V;b===!0?d.push(j,j+1,W):d.push(j+1,j,W),I+=3}c.addGroup(p,I,b===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fr=class i extends ui{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ga=new R,Wa=new R,uh=new R,Xa=new Ni,Oi=class extends rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Sr*t),a=e.getIndex(),l=e.getAttribute("position"),h=a?a.count:l.count,c=[0,0,0],d=["a","b","c"],u=new Array(3),f={},m=[];for(let _=0;_<h;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:x,b:g,c:p}=Xa;if(x.fromBufferAttribute(l,c[0]),g.fromBufferAttribute(l,c[1]),p.fromBufferAttribute(l,c[2]),Xa.getNormal(uh),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let w=0;w<3;w++){let E=(w+1)%3,b=u[w],P=u[E],C=Xa[d[w]],L=Xa[d[E]],I=`${b}_${P}`,M=`${P}_${b}`;M in f&&f[M]?(uh.dot(f[M].normal)<=r&&(m.push(C.x,C.y,C.z),m.push(L.x,L.y,L.z)),f[M]=null):I in f||(f[I]={index0:c[w],index1:c[E],normal:uh.clone()})}}for(let _ in f)if(f[_]){let{index0:x,index1:g}=f[_];Ga.fromBufferAttribute(l,x),Wa.fromBufferAttribute(l,g),m.push(Ga.x,Ga.y,Ga.z),m.push(Wa.x,Wa.y,Wa.z)}this.setAttribute("position",new st(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Fn=class i extends rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),h=Math.floor(s),c=l+1,d=h+1,u=e/l,f=t/h,m=[],_=[],x=[],g=[];for(let p=0;p<d;p++){let w=p*f-a;for(let E=0;E<c;E++){let b=E*u-r;_.push(b,-w,0),x.push(0,0,1),g.push(E/l),g.push(1-p/h)}}for(let p=0;p<h;p++)for(let w=0;w<l;w++){let E=w+c*p,b=w+c*(p+1),P=w+1+c*(p+1),C=w+1+c*p;m.push(E,b,C),m.push(b,P,C)}this.setIndex(m),this.setAttribute("position",new st(_,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ns=class i extends rt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],h=[],c=[],d=[],u=e,f=(t-e)/s,m=new R,_=new Ue;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;m.x=u*Math.cos(p),m.y=u*Math.sin(p),h.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,d.push(_.x,_.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let w=p+g,E=w,b=w+n+1,P=w+n+2,C=w+1;l.push(E,b,C),l.push(b,P,C)}}this.setIndex(l),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Bn=class i extends rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),c=0,d=[],u=new R,f=new R,m=[],_=[],x=[],g=[];for(let p=0;p<=n;p++){let w=[],E=p/n,b=0;p===0&&a===0?b=.5/t:p===n&&h===Math.PI&&(b=-.5/t);for(let P=0;P<=t;P++){let C=P/t;u.x=-e*Math.cos(s+C*r)*Math.sin(a+E*l),u.y=e*Math.cos(a+E*l),u.z=e*Math.sin(s+C*r)*Math.sin(a+E*l),_.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(C+b,1-E),w.push(c++)}d.push(w)}for(let p=0;p<n;p++)for(let w=0;w<t;w++){let E=d[p][w+1],b=d[p][w],P=d[p+1][w],C=d[p+1][w+1];(p!==0||a>0)&&m.push(E,b,C),(p!==n-1||h<Math.PI)&&m.push(b,P,C)}this.setIndex(m),this.setAttribute("position",new st(_,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var os=class i extends rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],l=[],h=[],c=[],d=new R,u=new R,f=new R;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){let x=_/s*r,g=m/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),l.push(u.x,u.y,u.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),f.subVectors(u,d).normalize(),h.push(f.x,f.y,f.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){let x=(s+1)*m+_-1,g=(s+1)*(m-1)+_-1,p=(s+1)*(m-1)+_,w=(s+1)*m+_;a.push(x,g,w),a.push(g,p,w)}this.setIndex(a),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var No=class extends gn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Oe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Ut=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends Ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var sl=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Uo=class extends Vt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function qa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ng(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Jd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let l=t[r]*e;for(let h=0;h!==e;++h)s[a++]=i[l+h]}return s}function $f(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ol=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case _h:r=e,l=2*t-n;break;case xh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case _h:a=e,h=2*n-t;break;case xh:a=1,h=n+s[1]-s[0];break;default:a=e-1,h=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(h-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,d=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),x=_*_,g=x*_,p=-f*g+2*f*x-f*_,w=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*_+1,E=(-1-m)*g+(1.5+m)*x+.5*_,b=m*g-m*x;for(let P=0;P!==l;++P)r[P]=p*a[d+P]+w*a[c+P]+E*a[h+P]+b*a[u+P];return r}},al=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,d=(n-t)/(s-t),u=1-d;for(let f=0;f!==l;++f)r[f]=a[c+f]*u+a[h+f]*d;return r}},ll=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qa(t,this.TimeBufferType),this.values=qa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qa(e.times,Array),values:qa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case Ps:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return Ps;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,h,a),e=!1;break}a=h}if(s!==void 0&&Dg(s))for(let l=0,h=s.length;l!==h;++l){let c=s[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=e.length-1,a=1;for(let l=1;l<r;++l){let h=!1,c=e[l],d=e[l+1];if(c!==d&&(l!==1||c!==e[0]))if(s)h=!0;else{let u=l*n,f=u-n,m=u+n;for(let _=0;_!==n;++_){let x=t[u+_];if(x!==t[f+_]||x!==t[m+_]){h=!0;break}}}if(h){if(l!==a){e[a]=e[l];let u=l*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,h=a*n,c=0;c!==n;++c)t[h+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ps;var Bi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Cs;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Oo.prototype.ValueTypeName="color";var di=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};di.prototype.ValueTypeName="number";var cl=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-t)/(s-t),c=e*l;for(let d=c+l;c!==d;c+=4)Nt.slerpFlat(r,0,a,c-l,a,c,h);return r}},fi=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};fi.prototype.ValueTypeName="quaternion";fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Sn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Cs;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};pi.prototype.ValueTypeName="vector";var Fo=class{constructor(e="",t=-1,n=[],s=Of){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(Og(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Sn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let l=0;l<r;l++){let h=[],c=[];h.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let d=Ng(h);h=Jd(h,1,d),c=Jd(c,1,d),!s&&h[0]===0&&(h.push(r),c.push(c[0])),a.push(new di(".morphTargetInfluences["+t[l].name+"]",h,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,h=e.length;l<h;l++){let c=e[l],d=c.name.match(r);if(d&&d.length>1){let u=d[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let l in s)a.push(this.CreateFromMorphTargetSequence(l,s[l],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,m,_,x){if(m.length!==0){let g=[],p=[];$f(m,g,p,_),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=e.name||"default",a=e.fps||30,l=e.blendMode,h=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let m={},_;for(_=0;_<f.length;_++)if(f[_].morphTargets)for(let x=0;x<f[_].morphTargets.length;x++)m[f[_].morphTargets[x]]=-1;for(let x in m){let g=[],p=[];for(let w=0;w!==f[_].morphTargets.length;++w){let E=f[_];g.push(E.time),p.push(E.morphTarget===x?1:0)}s.push(new di(".morphTargetInfluence["+x+"]",g,p))}h=m.length*a}else{let m=".bones["+t[u].name+"]";n(pi,m+".position",f,"pos",s),n(fi,m+".quaternion",f,"rot",s),n(pi,m+".scale",f,"scl",s)}}return s.length===0?null:new this(r,h,s,l)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ug(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return di;case"vector":case"vector2":case"vector3":case"vector4":return pi;case"color":return Oo;case"quaternion":return fi;case"bool":case"boolean":return Bi;case"string":return ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Og(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ug(i.type);if(i.times===void 0){let t=[],n=[];$f(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var li={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},hl=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return h?h(d):d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],_=c[u+1];if(m.global&&(m.lastIndex=0),m.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Jf=new hl,mi=class{constructor(e){this.manager=e!==void 0?e:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di={},bh=class extends Error{constructor(e,t){super(e),this.response=t}},Br=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=li.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Di[e]!==void 0){Di[e].push({onLoad:t,onProgress:n,onError:s});return}Di[e]=[],Di[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,h=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let d=Di[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),m=f?parseInt(f):0,_=m!==0,x=0,g=new ReadableStream({start(p){w();function w(){u.read().then(({done:E,value:b})=>{if(E)p.close();else{x+=b.byteLength;let P=new ProgressEvent("progress",{lengthComputable:_,loaded:x,total:m});for(let C=0,L=d.length;C<L;C++){let I=d[C];I.onProgress&&I.onProgress(P)}p.enqueue(b),w()}},E=>{p.error(E)})}}});return new Response(g)}else throw new bh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(h){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,l));case"json":return c.json();default:if(l==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),f=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(f);return c.arrayBuffer().then(_=>m.decode(_))}}}).then(c=>{li.add(`file:${e}`,c);let d=Di[e];delete Di[e];for(let u=0,f=d.length;u<f;u++){let m=d[u];m.onLoad&&m.onLoad(c)}}).catch(c=>{let d=Di[e];if(d===void 0)throw this.manager.itemError(e),c;delete Di[e];for(let u=0,f=d.length;u<f;u++){let m=d[u];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mr=new WeakMap,ul=class extends mi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=li.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Mr.get(a);u===void 0&&(u=[],Mr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let l=Ar("img");function h(){d(),t&&t(this);let u=Mr.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onLoad&&m.onLoad(this)}Mr.delete(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),li.remove(`image:${e}`);let f=Mr.get(this)||[];for(let m=0;m<f.length;m++){let _=f[m];_.onError&&_.onError(u)}Mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){l.removeEventListener("load",h,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",h,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),li.add(`image:${e}`,l),r.manager.itemStart(e),l.src=e,l}};var Bo=class extends mi{constructor(e){super(e)}load(e,t,n,s){let r=new jt,a=new ul(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Us=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ko=class extends Us{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},dh=new De,Qd=new R,ef=new R,zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qd),ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ef),t.updateMatrixWorld(),dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mh=class extends zo{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Is*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Os=class extends Us{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Mh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},tf=new De,_o=new R,fh=new R,Sh=class extends zo{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ue(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_o.setFromMatrixPosition(e.matrixWorld),n.position.copy(_o),fh.copy(n.position),fh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(fh),n.updateMatrixWorld(),s.makeTranslation(-_o.x,-_o.y,-_o.z),tf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tf,n.coordinateSystem,n.reversedDepth)}},zi=class extends Us{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Vi=class extends To{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=d*this.view.offsetY,h=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Th=class extends zo{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends Us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ph=new WeakMap,Vo=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=li.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(ph.has(a)===!0)s&&s(ph.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let h=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return li.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ph.set(h,c),li.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});li.add(`image-bitmap:${e}`,h),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dl=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yh="\\[\\]\\.:\\/",Fg=new RegExp("["+Yh+"]","g"),jh="[^"+Yh+"]",Bg="[^"+Yh.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",jh),zg=/(WCOD+)?/.source.replace("WCOD",Bg),Vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),Gg=new RegExp("^"+kg+zg+Vg+Hg+"$"),Wg=["material","materials","bones","map"],wh=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fg,"")}static parseTrackName(e){let t=Gg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let h=n(l.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=wh;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xb=new Float32Array(1);var nf=new De,Ho=class{constructor(e,t,n=0,s=1/0){this.ray=new hi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nf),this}intersectObject(e,t=!0,n=[]){return Eh(e,this,n,t),n.sort(sf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Eh(e[s],this,n,t);return n.sort(sf),n}};function sf(i,e){return i.distance-e.distance}function Eh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Eh(r[a],e,t,!0)}}var kr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Go=class extends Cn{constructor(e=10,t=10,n=4473924,s=8947848){n=new Oe(n),s=new Oe(s);let r=t/2,a=e/t,l=e/2,h=[],c=[];for(let f=0,m=0,_=-l;f<=t;f++,_+=a){h.push(-l,0,_,l,0,_),h.push(_,0,-l,_,0,l);let x=f===r?n:s;x.toArray(c,m),m+=3,x.toArray(c,m),m+=3,x.toArray(c,m),m+=3,x.toArray(c,m),m+=3}let d=new rt;d.setAttribute("position",new st(h,3)),d.setAttribute("color",new st(c,3));let u=new Vt({vertexColors:!0,toneMapped:!1});super(d,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Wo=class extends ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Zh(i,e,t,n){let s=Xg(n);switch(t){case Fh:return i*e;case El:return i*e/s.components*s.byteLength;case Al:return i*e/s.components*s.byteLength;case kh:return i*e*2/s.components*s.byteLength;case Rl:return i*e*2/s.components*s.byteLength;case Bh:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case Cl:return i*e*4/s.components*s.byteLength;case Yo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:case Dl:return Math.max(i,16)*Math.max(e,8)/4;case Pl:case Ll:return Math.max(i,8)*Math.max(e,8)/2;case Nl:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $l:case Jl:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xg(i){switch(i){case ti:case Dh:return{byteLength:1,components:1};case Vr:case Nh:case Hr:return{byteLength:2,components:1};case Tl:case wl:return{byteLength:2,components:4};case cs:case Sl:case kn:return{byteLength:4,components:1};case Uh:case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Mp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yg(i){let e=new WeakMap;function t(l,h){let c=l.array,d=l.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,d),l.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,h,c){let d=h.array,u=h.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,d);else{u.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<u.length;m++){let _=u[f],x=u[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,u[f]=x)}u.length=f+1;for(let m=0,_=u.length;m<_;m++){let x=u[m];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:s,remove:r,update:a}}var jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zg=`#ifdef USE_ALPHAHASH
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
#endif`,Kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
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
#endif`,t0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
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
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,l0=`#ifdef USE_BUMPMAP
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_0=`#define PI 3.141592653589793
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
} // validated`,x0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,V0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X0=`PhysicalMaterial material;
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
#endif`,q0=`struct PhysicalMaterial {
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
}`,Y0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i_=`#if defined( USE_POINTS_UV )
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
#endif`,s_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`#ifdef USE_MORPHTARGETS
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
#endif`,h_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g_=`#ifdef USE_NORMALMAP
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
#endif`,__=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L_=`float getShadowMask() {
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
}`,D_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,U_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,F_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j_=`uniform sampler2D t2D;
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,tx=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,xx=`#define STANDARD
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
}`,yx=`#define TOON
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
}`,vx=`#define TOON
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
}`,bx=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:jg,alphahash_pars_fragment:Zg,alphamap_fragment:Kg,alphamap_pars_fragment:$g,alphatest_fragment:Jg,alphatest_pars_fragment:Qg,aomap_fragment:e0,aomap_pars_fragment:t0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:o0,iridescence_fragment:a0,bumpmap_pars_fragment:l0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:h0,clipping_planes_pars_vertex:u0,clipping_planes_vertex:d0,color_fragment:f0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:_0,cube_uv_reflection_fragment:x0,defaultnormal_vertex:y0,displacementmap_pars_vertex:v0,displacementmap_vertex:b0,emissivemap_fragment:M0,emissivemap_pars_fragment:S0,colorspace_fragment:T0,colorspace_pars_fragment:w0,envmap_fragment:E0,envmap_common_pars_fragment:A0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:z0,envmap_vertex:P0,fog_vertex:I0,fog_pars_vertex:L0,fog_fragment:D0,fog_pars_fragment:N0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:O0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:B0,lights_pars_begin:k0,lights_toon_fragment:V0,lights_toon_pars_fragment:H0,lights_phong_fragment:G0,lights_phong_pars_fragment:W0,lights_physical_fragment:X0,lights_physical_pars_fragment:q0,lights_fragment_begin:Y0,lights_fragment_maps:j0,lights_fragment_end:Z0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:Q0,map_fragment:e_,map_pars_fragment:t_,map_particle_fragment:n_,map_particle_pars_fragment:i_,metalnessmap_fragment:s_,metalnessmap_pars_fragment:r_,morphinstance_vertex:o_,morphcolor_vertex:a_,morphnormal_vertex:l_,morphtarget_pars_vertex:c_,morphtarget_vertex:h_,normal_fragment_begin:u_,normal_fragment_maps:d_,normal_pars_fragment:f_,normal_pars_vertex:p_,normal_vertex:m_,normalmap_pars_fragment:g_,clearcoat_normal_fragment_begin:__,clearcoat_normal_fragment_maps:x_,clearcoat_pars_fragment:y_,iridescence_pars_fragment:v_,opaque_fragment:b_,packing:M_,premultiplied_alpha_fragment:S_,project_vertex:T_,dithering_fragment:w_,dithering_pars_fragment:E_,roughnessmap_fragment:A_,roughnessmap_pars_fragment:R_,shadowmap_pars_fragment:C_,shadowmap_pars_vertex:P_,shadowmap_vertex:I_,shadowmask_pars_fragment:L_,skinbase_vertex:D_,skinning_pars_vertex:N_,skinning_vertex:U_,skinnormal_vertex:O_,specularmap_fragment:F_,specularmap_pars_fragment:B_,tonemapping_fragment:k_,tonemapping_pars_fragment:z_,transmission_fragment:V_,transmission_pars_fragment:H_,uv_pars_fragment:G_,uv_pars_vertex:W_,uv_vertex:X_,worldpos_vertex:q_,background_vert:Y_,background_frag:j_,backgroundCube_vert:Z_,backgroundCube_frag:K_,cube_vert:$_,cube_frag:J_,depth_vert:Q_,depth_frag:ex,distanceRGBA_vert:tx,distanceRGBA_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:hx,meshmatcap_vert:ux,meshmatcap_frag:dx,meshnormal_vert:fx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:_x,meshphysical_frag:xx,meshtoon_vert:yx,meshtoon_frag:vx,points_vert:bx,points_frag:Mx,shadow_vert:Sx,shadow_frag:Tx,sprite_vert:wx,sprite_frag:Ex},pe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},_i={basic:{uniforms:cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:cn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:cn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:cn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:cn([pe.points,pe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:cn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:cn([pe.common,pe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:cn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:cn([pe.sprite,pe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:cn([pe.common,pe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:cn([pe.lights,pe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};_i.physical={uniforms:cn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var sc={r:0,b:0,g:0},Gs=new Jn,Ax=new De;function Rx(i,e,t,n,s,r,a){let l=new Oe(0),h=r===!0?0:1,c,d,u=null,f=0,m=null;function _(E){let b=E.isScene===!0?E.background:null;return b&&b.isTexture&&(b=(E.backgroundBlurriness>0?t:e).get(b)),b}function x(E){let b=!1,P=_(E);P===null?p(l,h):P&&P.isColor&&(p(P,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,b){let P=_(b);P&&(P.isCubeTexture||P.mapping===qo)?(d===void 0&&(d=new Ye(new tn(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Hs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Gs.copy(b.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),d.material.uniforms.envMap.value=P,d.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(Gs)),d.material.toneMapped=tt.getTransfer(P.colorSpace)!==pt,(u!==P||f!==P.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,u=P,f=P.version,m=i.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new Ye(new Fn(2,2),new Qn({name:"BackgroundMaterial",uniforms:Hs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=tt.getTransfer(P.colorSpace)!==pt,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||f!==P.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=P,f=P.version,m=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,b){E.getRGB(sc,qh(i)),n.buffers.color.setClear(sc.r,sc.g,sc.b,b,a)}function w(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(E,b=1){l.set(E),h=b,p(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(E){h=E,p(l,h)},render:x,addToRenderList:g,dispose:w}}function Cx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(S,N,V,W,j){let Q=!1,$=u(W,V,N);r!==$&&(r=$,c(r.object)),Q=m(S,W,V,j),Q&&_(S,W,V,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,b(S,N,V,W),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function h(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function d(S){return i.deleteVertexArray(S)}function u(S,N,V){let W=V.wireframe===!0,j=n[S.id];j===void 0&&(j={},n[S.id]=j);let Q=j[N.id];Q===void 0&&(Q={},j[N.id]=Q);let $=Q[W];return $===void 0&&($=f(h()),Q[W]=$),$}function f(S){let N=[],V=[],W=[];for(let j=0;j<t;j++)N[j]=0,V[j]=0,W[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:W,object:S,attributes:{},index:null}}function m(S,N,V,W){let j=r.attributes,Q=N.attributes,$=0,oe=V.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let ge=j[Z],Ie=Q[Z];if(Ie===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(Ie=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(Ie=S.instanceColor)),ge===void 0||ge.attribute!==Ie||Ie&&ge.data!==Ie.data)return!0;$++}return r.attributesNum!==$||r.index!==W}function _(S,N,V,W){let j={},Q=N.attributes,$=0,oe=V.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let ge=Q[Z];ge===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor));let Ie={};Ie.attribute=ge,ge&&ge.data&&(Ie.data=ge.data),j[Z]=Ie,$++}r.attributes=j,r.attributesNum=$,r.index=W}function x(){let S=r.newAttributes;for(let N=0,V=S.length;N<V;N++)S[N]=0}function g(S){p(S,0)}function p(S,N){let V=r.newAttributes,W=r.enabledAttributes,j=r.attributeDivisors;V[S]=1,W[S]===0&&(i.enableVertexAttribArray(S),W[S]=1),j[S]!==N&&(i.vertexAttribDivisor(S,N),j[S]=N)}function w(){let S=r.newAttributes,N=r.enabledAttributes;for(let V=0,W=N.length;V<W;V++)N[V]!==S[V]&&(i.disableVertexAttribArray(V),N[V]=0)}function E(S,N,V,W,j,Q,$){$===!0?i.vertexAttribIPointer(S,N,V,j,Q):i.vertexAttribPointer(S,N,V,W,j,Q)}function b(S,N,V,W){x();let j=W.attributes,Q=V.getAttributes(),$=N.defaultAttributeValues;for(let oe in Q){let Z=Q[oe];if(Z.location>=0){let ue=j[oe];if(ue===void 0&&(oe==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),oe==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),ue!==void 0){let ge=ue.normalized,Ie=ue.itemSize,We=e.get(ue);if(We===void 0)continue;let ze=We.buffer,_t=We.type,Ae=We.bytesPerElement,J=_t===i.INT||_t===i.UNSIGNED_INT||ue.gpuType===Sl;if(ue.isInterleavedBufferAttribute){let ie=ue.data,be=ie.stride,Ve=ue.offset;if(ie.isInstancedInterleavedBuffer){for(let Re=0;Re<Z.locationSize;Re++)p(Z.location+Re,ie.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<Z.locationSize;Re++)g(Z.location+Re);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let Re=0;Re<Z.locationSize;Re++)E(Z.location+Re,Ie/Z.locationSize,_t,ge,be*Ae,(Ve+Ie/Z.locationSize*Re)*Ae,J)}else{if(ue.isInstancedBufferAttribute){for(let ie=0;ie<Z.locationSize;ie++)p(Z.location+ie,ue.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ie=0;ie<Z.locationSize;ie++)g(Z.location+ie);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let ie=0;ie<Z.locationSize;ie++)E(Z.location+ie,Ie/Z.locationSize,_t,ge,Ie*Ae,Ie/Z.locationSize*ie*Ae,J)}}else if($!==void 0){let ge=$[oe];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(Z.location,ge);break;case 3:i.vertexAttrib3fv(Z.location,ge);break;case 4:i.vertexAttrib4fv(Z.location,ge);break;default:i.vertexAttrib1fv(Z.location,ge)}}}}w()}function P(){I();for(let S in n){let N=n[S];for(let V in N){let W=N[V];for(let j in W)d(W[j].object),delete W[j];delete N[V]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;let N=n[S.id];for(let V in N){let W=N[V];for(let j in W)d(W[j].object),delete W[j];delete N[V]}delete n[S.id]}function L(S){for(let N in n){let V=n[N];if(V[S.id]===void 0)continue;let W=V[S.id];for(let j in W)d(W[j].object),delete W[j];delete V[S.id]}}function I(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function Px(i,e,t){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function l(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=d[_];t.update(m,n,1)}function h(c,d,u,f){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],d[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,u);let _=0;for(let x=0;x<u;x++)_+=d[x]*f[x];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function Ix(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==Pn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(L){let I=L===Hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==ti&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==kn&&!I)}function h(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=h(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:b,vertexTextures:P,maxSamples:C}}function Lx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new nn,l=new qe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,m){let _=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!g)r?d(null):c();else{let w=r?0:n,E=w*4,b=p.clippingState||null;h.value=b,b=d(_,f,E,m);for(let P=0;P!==E;++P)b[P]=t[P];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,f,m,_){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=h.value,_!==!0||g===null){let p=m+x*4,w=f.matrixWorldInverse;l.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,b=m;E!==x;++E,b+=4)a.copy(u[E]).applyMatrix4(w,l),a.normal.toArray(g,b),g[b+3]=a.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Dx(i){let e=new WeakMap;function t(a,l){return l===vl?a.mapping=Bs:l===bl&&(a.mapping=ks),a}function n(a){if(a&&a.isTexture){let l=a.mapping;if(l===vl||l===bl)if(e.has(a)){let h=e.get(a).texture;return t(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new tl(h.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let l=a.target;l.removeEventListener("dispose",s);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Yr=4,Qf=[.125,.215,.35,.446,.526,.582],qs=20,Kh=new Vi,ep=new Oe,$h=null,Jh=0,Qh=0,eu=!1,Xs=(1+Math.sqrt(5))/2,qr=1/Xs,tp=[new R(-Xs,qr,0),new R(Xs,qr,0),new R(-qr,0,Xs),new R(qr,0,Xs),new R(0,Xs,-qr),new R(0,Xs,qr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Nx=new R,ac=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Nx}=r;$h=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,l),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($h,Jh,Qh),this._renderer.xr.enabled=eu,e.scissorTest=!1,rc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$h=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Hr,format:Pn,colorSpace:rn,depthBuffer:!1},s=np(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=np(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ux(r)),this._blurMaterial=Ox(r,e,t)}return s}_compileMaterial(e){let t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,Kh)}_sceneToCubeUV(e,t,n,s,r){let h=new en(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(ep),u.toneMapping=Wi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new mt({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),g=new Ye(new tn,x),p=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,p=!0):(x.color.copy(ep),p=!0);for(let E=0;E<6;E++){let b=E%3;b===0?(h.up.set(0,c[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+d[E],r.y,r.z)):b===1?(h.up.set(0,0,c[E]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+d[E],r.z)):(h.up.set(0,c[E],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+d[E]));let P=this._cubeSize;rc(s,b*P,E>2?P:0,P,P),u.setRenderTarget(s),p&&u.render(g,h),u.render(e,h)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=m,u.autoClear=f,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Bs||e.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ip());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ye(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=e;let h=this._cubeSize;rc(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,Kh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=tp[(s-r-1)%tp.length];this._blur(e,r-1,r,a,l)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,l){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new Ye(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*qs-1),x=r/_,g=isFinite(r)?1+Math.floor(d*x):qs;g>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qs}`);let p=[],w=0;for(let L=0;L<qs;++L){let I=L/x,M=Math.exp(-I*I/2);p.push(M),L===0?w+=M:L<g&&(w+=2*M)}for(let L=0;L<p.length;L++)p[L]=p[L]/w;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",l&&(f.poleAxis.value=l);let{_lodMax:E}=this;f.dTheta.value=_,f.mipInt.value=E-n;let b=this._sizeLods[s],P=3*b*(s>E-Yr?s-E+Yr:0),C=4*(this._cubeSize-b);rc(t,P,C,3*b,2*b),h.setRenderTarget(t),h.render(u,Kh)}};function Ux(i){let e=[],t=[],n=[],s=i,r=i-Yr+1+Qf.length;for(let a=0;a<r;a++){let l=Math.pow(2,s);t.push(l);let h=1/l;a>i-Yr?h=Qf[a-i+Yr-1]:a===0&&(h=0),n.push(h);let c=1/(l-2),d=-c,u=1+c,f=[d,d,u,d,u,u,d,d,u,u,d,u],m=6,_=6,x=3,g=2,p=1,w=new Float32Array(x*_*m),E=new Float32Array(g*_*m),b=new Float32Array(p*_*m);for(let C=0;C<m;C++){let L=C%3*2/3-1,I=C>2?0:-1,M=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];w.set(M,x*_*C),E.set(f,g*_*C);let S=[C,C,C,C,C,C];b.set(S,p*_*C)}let P=new rt;P.setAttribute("position",new Dt(w,x)),P.setAttribute("uv",new Dt(E,g)),P.setAttribute("faceIndex",new Dt(b,p)),e.push(P),s>Yr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function np(i,e,t){let n=new On(i,e,t);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ox(i,e,t){let n=new Float32Array(qs),s=new R(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hu(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function ip(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function sp(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function hu(){return`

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
	`}function Fx(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){let h=l.mapping,c=h===vl||h===bl,d=h===Bs||h===ks;if(c||d){let u=e.get(l),f=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return t===null&&(t=new ac(i)),u=c?t.fromEquirectangular(l,u):t.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),u.texture;if(u!==void 0)return u.texture;{let m=l.image;return c&&m&&m.height>0||d&&m&&s(m)?(t===null&&(t=new ac(i)),u=c?t.fromEquirectangular(l):t.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function s(l){let h=0,c=6;for(let d=0;d<c;d++)l[d]!==void 0&&h++;return h===c}function r(l){let h=l.target;h.removeEventListener("dispose",r);let c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Bx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kx(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function h(u){let f=u.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER)}function c(u){let f=[],m=u.index,_=u.attributes.position,x=0;if(m!==null){let w=m.array;x=m.version;for(let E=0,b=w.length;E<b;E+=3){let P=w[E+0],C=w[E+1],L=w[E+2];f.push(P,C,C,L,L,P)}}else if(_!==void 0){let w=_.array;x=_.version;for(let E=0,b=w.length/3-1;E<b;E+=3){let P=E+0,C=E+1,L=E+2;f.push(P,C,C,L,L,P)}}else return;let g=new(Xh(f)?So:Mo)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function d(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:l,update:h,getWireframeAttribute:d}}function zx(i,e,t){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function h(f,m){i.drawElements(n,m,r,f*a),t.update(m,n,1)}function c(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,f*a,_),t.update(m,n,_))}function d(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,_);let g=0;for(let p=0;p<_;p++)g+=m[p];t.update(g,n,1)}function u(f,m,_,x){if(_===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,m[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,_);let p=0;for(let w=0;w<_;w++)p+=m[w]*x[w];t.update(p,n,1)}}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Vx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hx(i,e,t){let n=new WeakMap,s=new lt;function r(a,l,h){let c=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=d!==void 0?d.length:0,f=n.get(l);if(f===void 0||f.count!==u){let M=function(){L.dispose(),n.delete(l),l.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let m=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],w=l.morphAttributes.color||[],E=0;m===!0&&(E=1),_===!0&&(E=2),x===!0&&(E=3);let b=l.attributes.position.count*E,P=1;b>e.maxTextureSize&&(P=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let C=new Float32Array(b*P*4*u),L=new bo(C,b,P,u);L.type=kn,L.needsUpdate=!0;let I=E*4;for(let S=0;S<u;S++){let N=g[S],V=p[S],W=w[S],j=b*P*4*S;for(let Q=0;Q<N.count;Q++){let $=Q*I;m===!0&&(s.fromBufferAttribute(N,Q),C[j+$+0]=s.x,C[j+$+1]=s.y,C[j+$+2]=s.z,C[j+$+3]=0),_===!0&&(s.fromBufferAttribute(V,Q),C[j+$+4]=s.x,C[j+$+5]=s.y,C[j+$+6]=s.z,C[j+$+7]=0),x===!0&&(s.fromBufferAttribute(W,Q),C[j+$+8]=s.x,C[j+$+9]=s.y,C[j+$+10]=s.z,C[j+$+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new Ue(b,P)},n.set(l,f),l.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let _=l.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Gx(i,e,t,n){let s=new WeakMap;function r(h){let c=n.render.frame,d=h.geometry,u=e.get(h,d);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Sp=new jt,rp=new Lo(1,1),Tp=new bo,wp=new Qa,Ep=new wo,op=[],ap=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function Zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cc(i,e){let t=ap[e];t===void 0&&(t=new Int32Array(e),ap[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),Kt(t,n)}}function Zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;cp.set(n),i.uniformMatrix3fv(this.addr,!1,cp),Kt(t,n)}}function Kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;lp.set(n),i.uniformMatrix4fv(this.addr,!1,lp),Kt(t,n)}}function $x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rp.compareFunction=Hh,r=rp):r=Sp,t.setTexture2D(e||r,s)}function oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wp,s)}function ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ep,s)}function ly(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tp,s)}function cy(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return jx;case 35675:return Zx;case 35676:return Kx;case 5124:case 35670:return $x;case 35667:case 35671:return Jx;case 35668:case 35672:return Qx;case 35669:case 35673:return ey;case 5125:return ty;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return ly}}function hy(i,e){i.uniform1fv(this.addr,e)}function uy(i,e){let t=Zr(e,this.size,2);i.uniform2fv(this.addr,t)}function dy(i,e){let t=Zr(e,this.size,3);i.uniform3fv(this.addr,t)}function fy(i,e){let t=Zr(e,this.size,4);i.uniform4fv(this.addr,t)}function py(i,e){let t=Zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function my(i,e){let t=Zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gy(i,e){let t=Zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _y(i,e){i.uniform1iv(this.addr,e)}function xy(i,e){i.uniform2iv(this.addr,e)}function yy(i,e){i.uniform3iv(this.addr,e)}function vy(i,e){i.uniform4iv(this.addr,e)}function by(i,e){i.uniform1uiv(this.addr,e)}function My(i,e){i.uniform2uiv(this.addr,e)}function Sy(i,e){i.uniform3uiv(this.addr,e)}function Ty(i,e){i.uniform4uiv(this.addr,e)}function wy(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Sp,r[a])}function Ey(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wp,r[a])}function Ay(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ep,r[a])}function Ry(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tp,r[a])}function Cy(i){switch(i){case 5126:return hy;case 35664:return uy;case 35665:return dy;case 35666:return fy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return _y;case 35667:case 35671:return xy;case 35668:case 35672:return yy;case 35669:case 35673:return vy;case 5125:return by;case 36294:return My;case 36295:return Sy;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ry}}var nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cy(t.type)}},iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cy(t.type)}},su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},tu=/(\w+)(\])?(\[|\.)?/g;function up(i,e){i.seq.push(e),i.map[e.id]=e}function Py(i,e,t){let n=i.name,s=n.length;for(tu.lastIndex=0;;){let r=tu.exec(n),a=tu.lastIndex,l=r[1],h=r[2]==="]",c=r[3];if(h&&(l=l|0),c===void 0||c==="["&&a+2===s){up(t,c===void 0?new nu(l,i,e):new iu(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new su(l),up(t,u)),t=u}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Py(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function dp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Iy=37297,Ly=0;function Dy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var fp=new qe;function Ny(i){tt._getMatrix(fp,tt.workingColorSpace,i);let e=`mat3( ${fp.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case yo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Dy(i.getShaderSource(e),l)}else return r}function Uy(i,e){let t=Ny(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Oy(i,e){let t;switch(e){case Rf:t="Linear";break;case Cf:t="Reinhard";break;case Pf:t="Cineon";break;case If:t="ACESFilmic";break;case Df:t="AgX";break;case Nf:t="Neutral";break;case Lf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oc=new R;function Fy(){tt.getLuminanceCoefficients(oc);let i=oc.x.toFixed(4),e=oc.y.toFixed(4),t=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function ky(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Jo(i){return i!==""}function mp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(i){return i.replace(Vy,Gy)}var Hy=new Map;function Gy(i,e){let t=Ze[e];if(t===void 0){let n=Hy.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ru(t)}var Wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(Wy,Xy)}function Xy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function qy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===af?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function Yy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bs:case ks:e="ENVMAP_TYPE_CUBE";break;case qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ks:e="ENVMAP_MODE_REFRACTION";break}return e}function Zy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ih:e="ENVMAP_BLENDING_MULTIPLY";break;case Ef:e="ENVMAP_BLENDING_MIX";break;case Af:e="ENVMAP_BLENDING_ADD";break}return e}function Ky(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $y(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,h=qy(t),c=Yy(t),d=jy(t),u=Zy(t),f=Ky(t),m=By(t),_=ky(r),x=s.createProgram(),g,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Jo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Jo).join(`
`),p.length>0&&(p+=`
`)):(g=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),p=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Wi?Oy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Uy("linearToOutputTexel",t.outputColorSpace),Fy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jo).join(`
`)),a=ru(a),a=mp(a,t),a=gp(a,t),l=ru(l),l=mp(l,t),l=gp(l,t),a=_p(a),l=_p(l),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=w+g+a,b=w+p+l,P=dp(s,s.VERTEX_SHADER,E),C=dp(s,s.FRAGMENT_SHADER,b);s.attachShader(x,P),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(N){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(x)||"",W=s.getShaderInfoLog(P)||"",j=s.getShaderInfoLog(C)||"",Q=V.trim(),$=W.trim(),oe=j.trim(),Z=!0,ue=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,C);else{let ge=pp(s,P,"vertex"),Ie=pp(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+Q+`
`+ge+`
`+Ie)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):($===""||oe==="")&&(ue=!1);ue&&(N.diagnostics={runnable:Z,programLog:Q,vertexShader:{log:$,prefix:g},fragmentShader:{log:oe,prefix:p}})}s.deleteShader(P),s.deleteShader(C),I=new jr(s,x),M=zy(s,x)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Iy)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ly++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=C,this}var Jy=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new au(e),t.set(e,n)),n}},au=class{constructor(e){this.id=Jy++,this.code=e,this.usedTimes=0}};function Qy(i,e,t,n,s,r,a){let l=new Pr,h=new ou,c=new Set,d=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,N,V,W){let j=V.fog,Q=W.geometry,$=M.isMeshStandardMaterial?V.environment:null,oe=(M.isMeshStandardMaterial?t:e).get(M.envMap||$),Z=oe&&oe.mapping===qo?oe.image.height:null,ue=_[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let ge=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ie=ge!==void 0?ge.length:0,We=0;Q.morphAttributes.position!==void 0&&(We=1),Q.morphAttributes.normal!==void 0&&(We=2),Q.morphAttributes.color!==void 0&&(We=3);let ze,_t,Ae,J;if(ue){let ut=_i[ue];ze=ut.vertexShader,_t=ut.fragmentShader}else ze=M.vertexShader,_t=M.fragmentShader,h.update(M),Ae=h.getVertexShaderID(M),J=h.getFragmentShaderID(M);let ie=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ve=W.isInstancedMesh===!0,Re=W.isBatchedMesh===!0,Qe=!!M.map,Wt=!!M.matcap,D=!!oe,xt=!!M.aoMap,Ge=!!M.lightMap,Fe=!!M.bumpMap,Te=!!M.normalMap,ht=!!M.displacementMap,A=!!M.emissiveMap,B=!!M.metalnessMap,ee=!!M.roughnessMap,H=M.anisotropy>0,v=M.clearcoat>0,y=M.dispersion>0,U=M.iridescence>0,G=M.sheen>0,te=M.transmission>0,Y=H&&!!M.anisotropyMap,Me=v&&!!M.clearcoatMap,ae=v&&!!M.clearcoatNormalMap,ye=v&&!!M.clearcoatRoughnessMap,Ce=U&&!!M.iridescenceMap,ce=U&&!!M.iridescenceThicknessMap,xe=G&&!!M.sheenColorMap,ke=G&&!!M.sheenRoughnessMap,Pe=!!M.specularMap,me=!!M.specularColorMap,je=!!M.specularIntensityMap,O=te&&!!M.transmissionMap,he=te&&!!M.thicknessMap,de=!!M.gradientMap,Se=!!M.alphaMap,re=M.alphaTest>0,ne=!!M.alphaHash,Ee=!!M.extensions,Xe=Wi;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let Et={shaderID:ue,shaderType:M.type,shaderName:M.name,vertexShader:ze,fragmentShader:_t,defines:M.defines,customVertexShaderID:Ae,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Re,batchingColor:Re&&W._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&W.instanceColor!==null,instancingMorph:Ve&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:rn,alphaToCoverage:!!M.alphaToCoverage,map:Qe,matcap:Wt,envMap:D,envMapMode:D&&oe.mapping,envMapCubeUVHeight:Z,aoMap:xt,lightMap:Ge,bumpMap:Fe,normalMap:Te,displacementMap:f&&ht,emissiveMap:A,normalMapObjectSpace:Te&&M.normalMapType===kf,normalMapTangentSpace:Te&&M.normalMapType===Vh,metalnessMap:B,roughnessMap:ee,anisotropy:H,anisotropyMap:Y,clearcoat:v,clearcoatMap:Me,clearcoatNormalMap:ae,clearcoatRoughnessMap:ye,dispersion:y,iridescence:U,iridescenceMap:Ce,iridescenceThicknessMap:ce,sheen:G,sheenColorMap:xe,sheenRoughnessMap:ke,specularMap:Pe,specularColorMap:me,specularIntensityMap:je,transmission:te,transmissionMap:O,thicknessMap:he,gradientMap:de,opaque:M.transparent===!1&&M.blending===As&&M.alphaToCoverage===!1,alphaMap:Se,alphaTest:re,alphaHash:ne,combine:M.combine,mapUv:Qe&&x(M.map.channel),aoMapUv:xt&&x(M.aoMap.channel),lightMapUv:Ge&&x(M.lightMap.channel),bumpMapUv:Fe&&x(M.bumpMap.channel),normalMapUv:Te&&x(M.normalMap.channel),displacementMapUv:ht&&x(M.displacementMap.channel),emissiveMapUv:A&&x(M.emissiveMap.channel),metalnessMapUv:B&&x(M.metalnessMap.channel),roughnessMapUv:ee&&x(M.roughnessMap.channel),anisotropyMapUv:Y&&x(M.anisotropyMap.channel),clearcoatMapUv:Me&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(M.sheenRoughnessMap.channel),specularMapUv:Pe&&x(M.specularMap.channel),specularColorMapUv:me&&x(M.specularColorMap.channel),specularIntensityMapUv:je&&x(M.specularIntensityMap.channel),transmissionMapUv:O&&x(M.transmissionMap.channel),thicknessMapUv:he&&x(M.thicknessMap.channel),alphaMapUv:Se&&x(M.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Te||H),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Q.attributes.uv&&(Qe||Se),fog:!!j,useFog:M.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:W.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:We,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Qe&&M.map.isVideoTexture===!0&&tt.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:A&&M.emissiveMap.isVideoTexture===!0&&tt.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qt,flipSided:M.side===_n,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ee&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&M.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)S.push(N),S.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(w(S,M),E(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function w(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function E(M,S){l.disableAll(),S.supportsVertexTextures&&l.enable(0),S.instancing&&l.enable(1),S.instancingColor&&l.enable(2),S.instancingMorph&&l.enable(3),S.matcap&&l.enable(4),S.envMap&&l.enable(5),S.normalMapObjectSpace&&l.enable(6),S.normalMapTangentSpace&&l.enable(7),S.clearcoat&&l.enable(8),S.iridescence&&l.enable(9),S.alphaTest&&l.enable(10),S.vertexColors&&l.enable(11),S.vertexAlphas&&l.enable(12),S.vertexUv1s&&l.enable(13),S.vertexUv2s&&l.enable(14),S.vertexUv3s&&l.enable(15),S.vertexTangents&&l.enable(16),S.anisotropy&&l.enable(17),S.alphaHash&&l.enable(18),S.batching&&l.enable(19),S.dispersion&&l.enable(20),S.batchingColor&&l.enable(21),S.gradientMap&&l.enable(22),M.push(l.mask),l.disableAll(),S.fog&&l.enable(0),S.useFog&&l.enable(1),S.flatShading&&l.enable(2),S.logarithmicDepthBuffer&&l.enable(3),S.reversedDepthBuffer&&l.enable(4),S.skinning&&l.enable(5),S.morphTargets&&l.enable(6),S.morphNormals&&l.enable(7),S.morphColors&&l.enable(8),S.premultipliedAlpha&&l.enable(9),S.shadowMapEnabled&&l.enable(10),S.doubleSided&&l.enable(11),S.flipSided&&l.enable(12),S.useDepthPacking&&l.enable(13),S.dithering&&l.enable(14),S.transmission&&l.enable(15),S.sheen&&l.enable(16),S.opaque&&l.enable(17),S.pointsUvs&&l.enable(18),S.decodeVideoTexture&&l.enable(19),S.decodeVideoTextureEmissive&&l.enable(20),S.alphaToCoverage&&l.enable(21),M.push(l.mask)}function b(M){let S=_[M.type],N;if(S){let V=_i[S];N=Kf.clone(V.uniforms)}else N=M.uniforms;return N}function P(M,S){let N;for(let V=0,W=d.length;V<W;V++){let j=d[V];if(j.cacheKey===S){N=j,++N.usedTimes;break}}return N===void 0&&(N=new $y(i,S,M,r),d.push(N)),N}function C(M){if(--M.usedTimes===0){let S=d.indexOf(M);d[S]=d[d.length-1],d.pop(),M.destroy()}}function L(M){h.remove(M)}function I(){h.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:P,releaseProgram:C,releaseShaderCache:L,programs:d,dispose:I}}function ev(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,m,_,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,groupOrder:_,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function l(u,f,m,_,x,g){let p=a(u,f,m,_,x,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function h(u,f,m,_,x,g){let p=a(u,f,m,_,x,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||tv),n.length>1&&n.sort(f||yp),s.length>1&&s.sort(f||yp)}function d(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:d,sort:c}}function nv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new vp,i.set(n,[a])):s>=r.length?(a=new vp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function iv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Oe};break;case"SpotLight":t={position:new R,direction:new R,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rv=0;function ov(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function av(i){let e=new iv,t=sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new De,a=new De;function l(c){let d=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,_=0,x=0,g=0,p=0,w=0,E=0,b=0,P=0,C=0,L=0;c.sort(ov);for(let M=0,S=c.length;M<S;M++){let N=c[M],V=N.color,W=N.intensity,j=N.distance,Q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)d+=V.r*W,u+=V.g*W,f+=V.b*W;else if(N.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(N.sh.coefficients[$],W);L++}else if(N.isDirectionalLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let oe=N.shadow,Z=t.get(N);Z.shadowIntensity=oe.intensity,Z.shadowBias=oe.bias,Z.shadowNormalBias=oe.normalBias,Z.shadowRadius=oe.radius,Z.shadowMapSize=oe.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=N.shadow.matrix,w++}n.directional[m]=$,m++}else if(N.isSpotLight){let $=e.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(V).multiplyScalar(W),$.distance=j,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[x]=$;let oe=N.shadow;if(N.map&&(n.spotLightMap[P]=N.map,P++,oe.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[x]=oe.matrix,N.castShadow){let Z=t.get(N);Z.shadowIntensity=oe.intensity,Z.shadowBias=oe.bias,Z.shadowNormalBias=oe.normalBias,Z.shadowRadius=oe.radius,Z.shadowMapSize=oe.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=Q,b++}x++}else if(N.isRectAreaLight){let $=e.get(N);$.color.copy(V).multiplyScalar(W),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=$,g++}else if(N.isPointLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let oe=N.shadow,Z=t.get(N);Z.shadowIntensity=oe.intensity,Z.shadowBias=oe.bias,Z.shadowNormalBias=oe.normalBias,Z.shadowRadius=oe.radius,Z.shadowMapSize=oe.mapSize,Z.shadowCameraNear=oe.camera.near,Z.shadowCameraFar=oe.camera.far,n.pointShadow[_]=Z,n.pointShadowMap[_]=Q,n.pointShadowMatrix[_]=N.shadow.matrix,E++}n.point[_]=$,_++}else if(N.isHemisphereLight){let $=e.get(N);$.skyColor.copy(N.color).multiplyScalar(W),$.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[p]=$,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==m||I.pointLength!==_||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==w||I.numPointShadows!==E||I.numSpotShadows!==b||I.numSpotMaps!==P||I.numLightProbes!==L)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=b+P-C,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=L,I.directionalLength=m,I.pointLength=_,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=w,I.numPointShadows=E,I.numSpotShadows=b,I.numSpotMaps=P,I.numLightProbes=L,n.version=rv++)}function h(c,d){let u=0,f=0,m=0,_=0,x=0,g=d.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let E=c[p];if(E.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(E.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(E.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:l,setupView:h,state:n}}function bp(i){let e=new av(i),t=[],n=[];function s(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function a(d){n.push(d)}function l(){e.setup(t)}function h(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:a}}function lv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new bp(i),e.set(s,[l])):r>=a.length?(l=new bp(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`;function uv(i,e,t){let n=new Ur,s=new Ue,r=new Ue,a=new lt,l=new sl({depthPacking:Bf}),h=new rl,c={},d=t.maxTextureSize,u={[$n]:_n,[_n]:$n,[qt]:qt},f=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:cv,fragmentShader:hv}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new rt;_.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ye(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let p=this.type;this.render=function(C,L,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Gi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let W=p!==gi&&this.type===gi,j=p===gi&&this.type!==gi;for(let Q=0,$=C.length;Q<$;Q++){let oe=C[Q],Z=oe.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ue=Z.getFrameExtents();if(s.multiply(ue),r.copy(Z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ue.x),s.x=r.x*ue.x,Z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ue.y),s.y=r.y*ue.y,Z.mapSize.y=r.y)),Z.map===null||W===!0||j===!0){let Ie=this.type!==gi?{minFilter:sn,magFilter:sn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new On(s.x,s.y,Ie),Z.map.texture.name=oe.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let ge=Z.getViewportCount();for(let Ie=0;Ie<ge;Ie++){let We=Z.getViewport(Ie);a.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),V.viewport(a),Z.updateMatrices(oe,Ie),n=Z.getFrustum(),b(L,I,Z.camera,oe,this.type)}Z.isPointLightShadow!==!0&&this.type===gi&&w(Z,I),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,S,N)};function w(C,L){let I=e.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new On(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(L,null,I,f,x,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(L,null,I,m,x,null)}function E(C,L,I,M){let S=null,N=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(N!==void 0)S=N;else if(S=I.isPointLight===!0?h:l,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let V=S.uuid,W=L.uuid,j=c[V];j===void 0&&(j={},c[V]=j);let Q=j[W];Q===void 0&&(Q=S.clone(),j[W]=Q,L.addEventListener("dispose",P)),S=Q}if(S.visible=L.visible,S.wireframe=L.wireframe,M===gi?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:u[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let V=i.properties.get(S);V.light=I}return S}function b(C,L,I,M,S){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===gi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);let W=e.update(C),j=C.material;if(Array.isArray(j)){let Q=W.groups;for(let $=0,oe=Q.length;$<oe;$++){let Z=Q[$],ue=j[Z.materialIndex];if(ue&&ue.visible){let ge=E(C,ue,M,S);C.onBeforeShadow(i,C,L,I,W,ge,Z),i.renderBufferDirect(I,null,W,ge,C,Z),C.onAfterShadow(i,C,L,I,W,ge,Z)}}}else if(j.visible){let Q=E(C,j,M,S);C.onBeforeShadow(i,C,L,I,W,Q,null),i.renderBufferDirect(I,null,W,Q,C,null),C.onAfterShadow(i,C,L,I,W,Q,null)}}let V=C.children;for(let W=0,j=V.length;W<j;W++)b(V[W],L,I,M,S)}function P(C){C.target.removeEventListener("dispose",P);for(let I in c){let M=c[I],S=C.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var dv={[fl]:pl,[ml]:xl,[gl]:yl,[Rs]:_l,[pl]:fl,[xl]:ml,[yl]:gl,[_l]:Rs};function fv(i,e){function t(){let O=!1,he=new lt,de=null,Se=new lt(0,0,0,0);return{setMask:function(re){de!==re&&!O&&(i.colorMask(re,re,re,re),de=re)},setLocked:function(re){O=re},setClear:function(re,ne,Ee,Xe,Et){Et===!0&&(re*=Xe,ne*=Xe,Ee*=Xe),he.set(re,ne,Ee,Xe),Se.equals(he)===!1&&(i.clearColor(re,ne,Ee,Xe),Se.copy(he))},reset:function(){O=!1,de=null,Se.set(-1,0,0,0)}}}function n(){let O=!1,he=!1,de=null,Se=null,re=null;return{setReversed:function(ne){if(he!==ne){let Ee=e.get("EXT_clip_control");ne?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),he=ne;let Xe=re;re=null,this.setClear(Xe)}},getReversed:function(){return he},setTest:function(ne){ne?ie(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(ne){de!==ne&&!O&&(i.depthMask(ne),de=ne)},setFunc:function(ne){if(he&&(ne=dv[ne]),Se!==ne){switch(ne){case fl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=ne}},setLocked:function(ne){O=ne},setClear:function(ne){re!==ne&&(he&&(ne=1-ne),i.clearDepth(ne),re=ne)},reset:function(){O=!1,de=null,Se=null,re=null,he=!1}}}function s(){let O=!1,he=null,de=null,Se=null,re=null,ne=null,Ee=null,Xe=null,Et=null;return{setTest:function(ut){O||(ut?ie(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(ut){he!==ut&&!O&&(i.stencilMask(ut),he=ut)},setFunc:function(ut,Ai,oi){(de!==ut||Se!==Ai||re!==oi)&&(i.stencilFunc(ut,Ai,oi),de=ut,Se=Ai,re=oi)},setOp:function(ut,Ai,oi){(ne!==ut||Ee!==Ai||Xe!==oi)&&(i.stencilOp(ut,Ai,oi),ne=ut,Ee=Ai,Xe=oi)},setLocked:function(ut){O=ut},setClear:function(ut){Et!==ut&&(i.clearStencil(ut),Et=ut)},reset:function(){O=!1,he=null,de=null,Se=null,re=null,ne=null,Ee=null,Xe=null,Et=null}}}let r=new t,a=new n,l=new s,h=new WeakMap,c=new WeakMap,d={},u={},f=new WeakMap,m=[],_=null,x=!1,g=null,p=null,w=null,E=null,b=null,P=null,C=null,L=new Oe(0,0,0),I=0,M=!1,S=null,N=null,V=null,W=null,j=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,oe=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Z)[1]),$=oe>=1):Z.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),$=oe>=2);let ue=null,ge={},Ie=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),ze=new lt().fromArray(Ie),_t=new lt().fromArray(We);function Ae(O,he,de,Se){let re=new Uint8Array(4),ne=i.createTexture();i.bindTexture(O,ne),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<de;Ee++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(he+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return ne}let J={};J[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ie(i.DEPTH_TEST),a.setFunc(Rs),Fe(!1),Te(Ah),ie(i.CULL_FACE),xt(Gi);function ie(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function be(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function Ve(O,he){return u[O]!==he?(i.bindFramebuffer(O,he),u[O]=he,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=he),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Re(O,he){let de=m,Se=!1;if(O){de=f.get(he),de===void 0&&(de=[],f.set(he,de));let re=O.textures;if(de.length!==re.length||de[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Ee=re.length;ne<Ee;ne++)de[ne]=i.COLOR_ATTACHMENT0+ne;de.length=re.length,Se=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Se=!0);Se&&i.drawBuffers(de)}function Qe(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let Wt={[is]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};Wt[uf]=i.MIN,Wt[df]=i.MAX;let D={[ff]:i.ZERO,[pf]:i.ONE,[mf]:i.SRC_COLOR,[ja]:i.SRC_ALPHA,[bf]:i.SRC_ALPHA_SATURATE,[yf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[Za]:i.ONE_MINUS_SRC_ALPHA,[vf]:i.ONE_MINUS_DST_COLOR,[xf]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[Sf]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[wf]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(O,he,de,Se,re,ne,Ee,Xe,Et,ut){if(O===Gi){x===!0&&(be(i.BLEND),x=!1);return}if(x===!1&&(ie(i.BLEND),x=!0),O!==lf){if(O!==g||ut!==M){if((p!==is||b!==is)&&(i.blendEquation(i.FUNC_ADD),p=is,b=is),ut)switch(O){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rh:i.blendFunc(i.ONE,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ch:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}w=null,E=null,P=null,C=null,L.set(0,0,0),I=0,g=O,M=ut}return}re=re||he,ne=ne||de,Ee=Ee||Se,(he!==p||re!==b)&&(i.blendEquationSeparate(Wt[he],Wt[re]),p=he,b=re),(de!==w||Se!==E||ne!==P||Ee!==C)&&(i.blendFuncSeparate(D[de],D[Se],D[ne],D[Ee]),w=de,E=Se,P=ne,C=Ee),(Xe.equals(L)===!1||Et!==I)&&(i.blendColor(Xe.r,Xe.g,Xe.b,Et),L.copy(Xe),I=Et),g=O,M=!1}function Ge(O,he){O.side===qt?be(i.CULL_FACE):ie(i.CULL_FACE);let de=O.side===_n;he&&(de=!de),Fe(de),O.blending===As&&O.transparent===!1?xt(Gi):xt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Se=O.stencilWrite;l.setTest(Se),Se&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),A(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function Te(O){O!==rf?(ie(i.CULL_FACE),O!==N&&(O===Ah?i.cullFace(i.BACK):O===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),N=O}function ht(O){O!==V&&($&&i.lineWidth(O),V=O)}function A(O,he,de){O?(ie(i.POLYGON_OFFSET_FILL),(W!==he||j!==de)&&(i.polygonOffset(he,de),W=he,j=de)):be(i.POLYGON_OFFSET_FILL)}function B(O){O?ie(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function ee(O){O===void 0&&(O=i.TEXTURE0+Q-1),ue!==O&&(i.activeTexture(O),ue=O)}function H(O,he,de){de===void 0&&(ue===null?de=i.TEXTURE0+Q-1:de=ue);let Se=ge[de];Se===void 0&&(Se={type:void 0,texture:void 0},ge[de]=Se),(Se.type!==O||Se.texture!==he)&&(ue!==de&&(i.activeTexture(de),ue=de),i.bindTexture(O,he||J[O]),Se.type=O,Se.texture=he)}function v(){let O=ge[ue];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(O){ze.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ze.copy(O))}function ke(O){_t.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),_t.copy(O))}function Pe(O,he){let de=c.get(he);de===void 0&&(de=new WeakMap,c.set(he,de));let Se=de.get(O);Se===void 0&&(Se=i.getUniformBlockIndex(he,O.name),de.set(O,Se))}function me(O,he){let Se=c.get(he).get(O);h.get(he)!==Se&&(i.uniformBlockBinding(he,Se,O.__bindingPointIndex),h.set(he,Se))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ue=null,ge={},u={},f=new WeakMap,m=[],_=null,x=!1,g=null,p=null,w=null,E=null,b=null,P=null,C=null,L=new Oe(0,0,0),I=0,M=!1,S=null,N=null,V=null,W=null,j=null,ze.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ie,disable:be,bindFramebuffer:Ve,drawBuffers:Re,useProgram:Qe,setBlending:xt,setMaterial:Ge,setFlipSided:Fe,setCullFace:Te,setLineWidth:ht,setPolygonOffset:A,setScissorTest:B,activeTexture:ee,bindTexture:H,unbindTexture:v,compressedTexImage2D:y,compressedTexImage3D:U,texImage2D:Ce,texImage3D:ce,updateUBOMapping:Pe,uniformBlockBinding:me,texStorage2D:ae,texStorage3D:ye,texSubImage2D:G,texSubImage3D:te,compressedTexSubImage2D:Y,compressedTexSubImage3D:Me,scissor:xe,viewport:ke,reset:je}}function pv(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,d=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(v,y){return m?new OffscreenCanvas(v,y):Ar("canvas")}function x(v,y,U){let G=1,te=H(v);if((te.width>U||te.height>U)&&(G=U/Math.max(te.width,te.height)),G<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let Y=Math.floor(G*te.width),Me=Math.floor(G*te.height);u===void 0&&(u=_(Y,Me));let ae=y?_(Y,Me):u;return ae.width=Y,ae.height=Me,ae.getContext("2d").drawImage(v,0,0,Y,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Y+"x"+Me+")."),ae}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),v;return v}function g(v){return v.generateMipmaps}function p(v){i.generateMipmap(v)}function w(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(v,y,U,G,te=!1){if(v!==null){if(i[v]!==void 0)return i[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let Y=y;if(y===i.RED&&(U===i.FLOAT&&(Y=i.R32F),U===i.HALF_FLOAT&&(Y=i.R16F),U===i.UNSIGNED_BYTE&&(Y=i.R8)),y===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.R8UI),U===i.UNSIGNED_SHORT&&(Y=i.R16UI),U===i.UNSIGNED_INT&&(Y=i.R32UI),U===i.BYTE&&(Y=i.R8I),U===i.SHORT&&(Y=i.R16I),U===i.INT&&(Y=i.R32I)),y===i.RG&&(U===i.FLOAT&&(Y=i.RG32F),U===i.HALF_FLOAT&&(Y=i.RG16F),U===i.UNSIGNED_BYTE&&(Y=i.RG8)),y===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RG8UI),U===i.UNSIGNED_SHORT&&(Y=i.RG16UI),U===i.UNSIGNED_INT&&(Y=i.RG32UI),U===i.BYTE&&(Y=i.RG8I),U===i.SHORT&&(Y=i.RG16I),U===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),U===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),U===i.UNSIGNED_INT&&(Y=i.RGB32UI),U===i.BYTE&&(Y=i.RGB8I),U===i.SHORT&&(Y=i.RGB16I),U===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),U===i.UNSIGNED_INT&&(Y=i.RGBA32UI),U===i.BYTE&&(Y=i.RGBA8I),U===i.SHORT&&(Y=i.RGBA16I),U===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&(U===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),y===i.RGBA){let Me=te?yo:tt.getTransfer(G);U===i.FLOAT&&(Y=i.RGBA32F),U===i.HALF_FLOAT&&(Y=i.RGBA16F),U===i.UNSIGNED_BYTE&&(Y=Me===pt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(v,y){let U;return v?y===null||y===cs||y===Gr?U=i.DEPTH24_STENCIL8:y===kn?U=i.DEPTH32F_STENCIL8:y===Vr&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===cs||y===Gr?U=i.DEPTH_COMPONENT24:y===kn?U=i.DEPTH_COMPONENT32F:y===Vr&&(U=i.DEPTH_COMPONENT16),U}function P(v,y){return g(v)===!0||v.isFramebufferTexture&&v.minFilter!==sn&&v.minFilter!==mn?Math.log2(Math.max(y.width,y.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?y.mipmaps.length:1}function C(v){let y=v.target;y.removeEventListener("dispose",C),I(y),y.isVideoTexture&&d.delete(y)}function L(v){let y=v.target;y.removeEventListener("dispose",L),S(y)}function I(v){let y=n.get(v);if(y.__webglInit===void 0)return;let U=v.source,G=f.get(U);if(G){let te=G[y.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(v),Object.keys(G).length===0&&f.delete(U)}n.remove(v)}function M(v){let y=n.get(v);i.deleteTexture(y.__webglTexture);let U=v.source,G=f.get(U);delete G[y.__cacheKey],a.memory.textures--}function S(v){let y=n.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),n.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(y.__webglFramebuffer[G]))for(let te=0;te<y.__webglFramebuffer[G].length;te++)i.deleteFramebuffer(y.__webglFramebuffer[G][te]);else i.deleteFramebuffer(y.__webglFramebuffer[G]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[G])}else{if(Array.isArray(y.__webglFramebuffer))for(let G=0;G<y.__webglFramebuffer.length;G++)i.deleteFramebuffer(y.__webglFramebuffer[G]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let G=0;G<y.__webglColorRenderbuffer.length;G++)y.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[G]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let U=v.textures;for(let G=0,te=U.length;G<te;G++){let Y=n.get(U[G]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(U[G])}n.remove(v)}let N=0;function V(){N=0}function W(){let v=N;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),N+=1,v}function j(v){let y=[];return y.push(v.wrapS),y.push(v.wrapT),y.push(v.wrapR||0),y.push(v.magFilter),y.push(v.minFilter),y.push(v.anisotropy),y.push(v.internalFormat),y.push(v.format),y.push(v.type),y.push(v.generateMipmaps),y.push(v.premultiplyAlpha),y.push(v.flipY),y.push(v.unpackAlignment),y.push(v.colorSpace),y.join()}function Q(v,y){let U=n.get(v);if(v.isVideoTexture&&B(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&U.__version!==v.version){let G=v.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(U,v,y);return}}else v.isExternalTexture&&(U.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+y)}function $(v,y){let U=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&U.__version!==v.version){J(U,v,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+y)}function oe(v,y){let U=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&U.__version!==v.version){J(U,v,y);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+y)}function Z(v,y){let U=n.get(v);if(v.version>0&&U.__version!==v.version){ie(U,v,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+y)}let ue={[ss]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[wr]:i.MIRRORED_REPEAT},ge={[sn]:i.NEAREST,[Ml]:i.NEAREST_MIPMAP_NEAREST,[zs]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[zr]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Ie={[zf]:i.NEVER,[qf]:i.ALWAYS,[Vf]:i.LESS,[Hh]:i.LEQUAL,[Hf]:i.EQUAL,[Xf]:i.GEQUAL,[Gf]:i.GREATER,[Wf]:i.NOTEQUAL};function We(v,y){if(y.type===kn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===mn||y.magFilter===zr||y.magFilter===zs||y.magFilter===ei||y.minFilter===mn||y.minFilter===zr||y.minFilter===zs||y.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(v,i.TEXTURE_WRAP_S,ue[y.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,ue[y.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,ue[y.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,ge[y.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,ge[y.minFilter]),y.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,Ie[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===sn||y.minFilter!==zs&&y.minFilter!==ei||y.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(v,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ze(v,y){let U=!1;v.__webglInit===void 0&&(v.__webglInit=!0,y.addEventListener("dispose",C));let G=y.source,te=f.get(G);te===void 0&&(te={},f.set(G,te));let Y=j(y);if(Y!==v.__cacheKey){te[Y]===void 0&&(te[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),te[Y].usedTimes++;let Me=te[v.__cacheKey];Me!==void 0&&(te[v.__cacheKey].usedTimes--,Me.usedTimes===0&&M(y)),v.__cacheKey=Y,v.__webglTexture=te[Y].texture}return U}function _t(v,y,U){return Math.floor(Math.floor(v/U)/y)}function Ae(v,y,U,G){let Y=v.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,U,G,y.data);else{Y.sort((ce,xe)=>ce.start-xe.start);let Me=0;for(let ce=1;ce<Y.length;ce++){let xe=Y[Me],ke=Y[ce],Pe=xe.start+xe.count,me=_t(ke.start,y.width,4),je=_t(xe.start,y.width,4);ke.start<=Pe+1&&me===je&&_t(ke.start+ke.count-1,y.width,4)===me?xe.count=Math.max(xe.count,ke.start+ke.count-xe.start):(++Me,Y[Me]=ke)}Y.length=Me+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),ye=i.getParameter(i.UNPACK_SKIP_PIXELS),Ce=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ce=0,xe=Y.length;ce<xe;ce++){let ke=Y[ce],Pe=Math.floor(ke.start/4),me=Math.ceil(ke.count/4),je=Pe%y.width,O=Math.floor(Pe/y.width),he=me,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,je),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,je,O,he,de,U,G,y.data)}v.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function J(v,y,U){let G=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(G=i.TEXTURE_3D);let te=ze(v,y),Y=y.source;t.bindTexture(G,v.__webglTexture,i.TEXTURE0+U);let Me=n.get(Y);if(Y.version!==Me.__version||te===!0){t.activeTexture(i.TEXTURE0+U);let ae=tt.getPrimaries(tt.workingColorSpace),ye=y.colorSpace===Xi?null:tt.getPrimaries(y.colorSpace),Ce=y.colorSpace===Xi||ae===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ce=x(y.image,!1,s.maxTextureSize);ce=ee(y,ce);let xe=r.convert(y.format,y.colorSpace),ke=r.convert(y.type),Pe=E(y.internalFormat,xe,ke,y.colorSpace,y.isVideoTexture);We(G,y);let me,je=y.mipmaps,O=y.isVideoTexture!==!0,he=Me.__version===void 0||te===!0,de=Y.dataReady,Se=P(y,ce);if(y.isDepthTexture)Pe=b(y.format===Wr,y.type),he&&(O?t.texStorage2D(i.TEXTURE_2D,1,Pe,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ce.width,ce.height,0,xe,ke,null));else if(y.isDataTexture)if(je.length>0){O&&he&&t.texStorage2D(i.TEXTURE_2D,Se,Pe,je[0].width,je[0].height);for(let re=0,ne=je.length;re<ne;re++)me=je[re],O?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,me.width,me.height,xe,ke,me.data):t.texImage2D(i.TEXTURE_2D,re,Pe,me.width,me.height,0,xe,ke,me.data);y.generateMipmaps=!1}else O?(he&&t.texStorage2D(i.TEXTURE_2D,Se,Pe,ce.width,ce.height),de&&Ae(y,ce,xe,ke)):t.texImage2D(i.TEXTURE_2D,0,Pe,ce.width,ce.height,0,xe,ke,ce.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){O&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Pe,je[0].width,je[0].height,ce.depth);for(let re=0,ne=je.length;re<ne;re++)if(me=je[re],y.format!==Pn)if(xe!==null)if(O){if(de)if(y.layerUpdates.size>0){let Ee=Zh(me.width,me.height,y.format,y.type);for(let Xe of y.layerUpdates){let Et=me.data.subarray(Xe*Ee/me.data.BYTES_PER_ELEMENT,(Xe+1)*Ee/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Xe,me.width,me.height,1,xe,Et)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,ce.depth,xe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Pe,me.width,me.height,ce.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,ce.depth,xe,ke,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Pe,me.width,me.height,ce.depth,0,xe,ke,me.data)}else{O&&he&&t.texStorage2D(i.TEXTURE_2D,Se,Pe,je[0].width,je[0].height);for(let re=0,ne=je.length;re<ne;re++)me=je[re],y.format!==Pn?xe!==null?O?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,me.width,me.height,xe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Pe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,me.width,me.height,xe,ke,me.data):t.texImage2D(i.TEXTURE_2D,re,Pe,me.width,me.height,0,xe,ke,me.data)}else if(y.isDataArrayTexture)if(O){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Pe,ce.width,ce.height,ce.depth),de)if(y.layerUpdates.size>0){let re=Zh(ce.width,ce.height,y.format,y.type);for(let ne of y.layerUpdates){let Ee=ce.data.subarray(ne*re/ce.data.BYTES_PER_ELEMENT,(ne+1)*re/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,ce.width,ce.height,1,xe,ke,Ee)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,xe,ke,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ce.width,ce.height,ce.depth,0,xe,ke,ce.data);else if(y.isData3DTexture)O?(he&&t.texStorage3D(i.TEXTURE_3D,Se,Pe,ce.width,ce.height,ce.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,xe,ke,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ce.width,ce.height,ce.depth,0,xe,ke,ce.data);else if(y.isFramebufferTexture){if(he)if(O)t.texStorage2D(i.TEXTURE_2D,Se,Pe,ce.width,ce.height);else{let re=ce.width,ne=ce.height;for(let Ee=0;Ee<Se;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Pe,re,ne,0,xe,ke,null),re>>=1,ne>>=1}}else if(je.length>0){if(O&&he){let re=H(je[0]);t.texStorage2D(i.TEXTURE_2D,Se,Pe,re.width,re.height)}for(let re=0,ne=je.length;re<ne;re++)me=je[re],O?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,xe,ke,me):t.texImage2D(i.TEXTURE_2D,re,Pe,xe,ke,me);y.generateMipmaps=!1}else if(O){if(he){let re=H(ce);t.texStorage2D(i.TEXTURE_2D,Se,Pe,re.width,re.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,ke,ce)}else t.texImage2D(i.TEXTURE_2D,0,Pe,xe,ke,ce);g(y)&&p(G),Me.__version=Y.version,y.onUpdate&&y.onUpdate(y)}v.__version=y.version}function ie(v,y,U){if(y.image.length!==6)return;let G=ze(v,y),te=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+U);let Y=n.get(te);if(te.version!==Y.__version||G===!0){t.activeTexture(i.TEXTURE0+U);let Me=tt.getPrimaries(tt.workingColorSpace),ae=y.colorSpace===Xi?null:tt.getPrimaries(y.colorSpace),ye=y.colorSpace===Xi||Me===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Ce=y.isCompressedTexture||y.image[0].isCompressedTexture,ce=y.image[0]&&y.image[0].isDataTexture,xe=[];for(let ne=0;ne<6;ne++)!Ce&&!ce?xe[ne]=x(y.image[ne],!0,s.maxCubemapSize):xe[ne]=ce?y.image[ne].image:y.image[ne],xe[ne]=ee(y,xe[ne]);let ke=xe[0],Pe=r.convert(y.format,y.colorSpace),me=r.convert(y.type),je=E(y.internalFormat,Pe,me,y.colorSpace),O=y.isVideoTexture!==!0,he=Y.__version===void 0||G===!0,de=te.dataReady,Se=P(y,ke);We(i.TEXTURE_CUBE_MAP,y);let re;if(Ce){O&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,je,ke.width,ke.height);for(let ne=0;ne<6;ne++){re=xe[ne].mipmaps;for(let Ee=0;Ee<re.length;Ee++){let Xe=re[Ee];y.format!==Pn?Pe!==null?O?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,0,0,Xe.width,Xe.height,Pe,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,je,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,0,0,Xe.width,Xe.height,Pe,me,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,je,Xe.width,Xe.height,0,Pe,me,Xe.data)}}}else{if(re=y.mipmaps,O&&he){re.length>0&&Se++;let ne=H(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,je,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ce){O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,xe[ne].width,xe[ne].height,Pe,me,xe[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,je,xe[ne].width,xe[ne].height,0,Pe,me,xe[ne].data);for(let Ee=0;Ee<re.length;Ee++){let Et=re[Ee].image[ne].image;O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,0,0,Et.width,Et.height,Pe,me,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,je,Et.width,Et.height,0,Pe,me,Et.data)}}else{O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Pe,me,xe[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,je,Pe,me,xe[ne]);for(let Ee=0;Ee<re.length;Ee++){let Xe=re[Ee];O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,0,0,Pe,me,Xe.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,je,Pe,me,Xe.image[ne])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),Y.__version=te.version,y.onUpdate&&y.onUpdate(y)}v.__version=y.version}function be(v,y,U,G,te,Y){let Me=r.convert(U.format,U.colorSpace),ae=r.convert(U.type),ye=E(U.internalFormat,Me,ae,U.colorSpace),Ce=n.get(y),ce=n.get(U);if(ce.__renderTarget=y,!Ce.__hasExternalTextures){let xe=Math.max(1,y.width>>Y),ke=Math.max(1,y.height>>Y);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,Y,ye,xe,ke,y.depth,0,Me,ae,null):t.texImage2D(te,Y,ye,xe,ke,0,Me,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,v),A(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,te,ce.__webglTexture,0,ht(y)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,te,ce.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(v,y,U){if(i.bindRenderbuffer(i.RENDERBUFFER,v),y.depthBuffer){let G=y.depthTexture,te=G&&G.isDepthTexture?G.type:null,Y=b(y.stencilBuffer,te),Me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=ht(y);A(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,Y,y.width,y.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,v)}else{let G=y.textures;for(let te=0;te<G.length;te++){let Y=G[te],Me=r.convert(Y.format,Y.colorSpace),ae=r.convert(Y.type),ye=E(Y.internalFormat,Me,ae,Y.colorSpace),Ce=ht(y);U&&A(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ye,y.width,y.height):A(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,ye,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ye,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(v,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,v),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(y.depthTexture);G.__renderTarget=y,(!G.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Q(y.depthTexture,0);let te=G.__webglTexture,Y=ht(y);if(y.depthTexture.format===Er)A(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(y.depthTexture.format===Wr)A(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Qe(v){let y=n.get(v),U=v.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==v.depthTexture){let G=v.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),G){let te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,G.removeEventListener("dispose",te)};G.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=G}if(v.depthTexture&&!y.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let G=v.texture.mipmaps;G&&G.length>0?Re(y.__webglFramebuffer[0],v):Re(y.__webglFramebuffer,v)}else if(U){y.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[G]),y.__webglDepthbuffer[G]===void 0)y.__webglDepthbuffer[G]=i.createRenderbuffer(),Ve(y.__webglDepthbuffer[G],v,!1);else{let te=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,Y)}}else{let G=v.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ve(y.__webglDepthbuffer,v,!1);else{let te=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(v,y,U){let G=n.get(v);y!==void 0&&be(G.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Qe(v)}function D(v){let y=v.texture,U=n.get(v),G=n.get(y);v.addEventListener("dispose",L);let te=v.textures,Y=v.isWebGLCubeRenderTarget===!0,Me=te.length>1;if(Me||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=y.version,a.memory.textures++),Y){U.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer[ae]=[];for(let ye=0;ye<y.mipmaps.length;ye++)U.__webglFramebuffer[ae][ye]=i.createFramebuffer()}else U.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer=[];for(let ae=0;ae<y.mipmaps.length;ae++)U.__webglFramebuffer[ae]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ae=0,ye=te.length;ae<ye;ae++){let Ce=n.get(te[ae]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(v.samples>0&&A(v)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ae=0;ae<te.length;ae++){let ye=te[ae];U.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[ae]);let Ce=r.convert(ye.format,ye.colorSpace),ce=r.convert(ye.type),xe=E(ye.internalFormat,Ce,ce,ye.colorSpace,v.isXRRenderTarget===!0),ke=ht(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,xe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,U.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(U.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),We(i.TEXTURE_CUBE_MAP,y);for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0)for(let ye=0;ye<y.mipmaps.length;ye++)be(U.__webglFramebuffer[ae][ye],v,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye);else be(U.__webglFramebuffer[ae],v,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ae=0,ye=te.length;ae<ye;ae++){let Ce=te[ae],ce=n.get(Ce),xe=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(xe=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ce.__webglTexture),We(xe,Ce),be(U.__webglFramebuffer,v,Ce,i.COLOR_ATTACHMENT0+ae,xe,0),g(Ce)&&p(xe)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ae=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,G.__webglTexture),We(ae,y),y.mipmaps&&y.mipmaps.length>0)for(let ye=0;ye<y.mipmaps.length;ye++)be(U.__webglFramebuffer[ye],v,y,i.COLOR_ATTACHMENT0,ae,ye);else be(U.__webglFramebuffer,v,y,i.COLOR_ATTACHMENT0,ae,0);g(y)&&p(ae),t.unbindTexture()}v.depthBuffer&&Qe(v)}function xt(v){let y=v.textures;for(let U=0,G=y.length;U<G;U++){let te=y[U];if(g(te)){let Y=w(v),Me=n.get(te).__webglTexture;t.bindTexture(Y,Me),p(Y),t.unbindTexture()}}}let Ge=[],Fe=[];function Te(v){if(v.samples>0){if(A(v)===!1){let y=v.textures,U=v.width,G=v.height,te=i.COLOR_BUFFER_BIT,Y=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(v),ae=y.length>1;if(ae)for(let Ce=0;Ce<y.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let ye=v.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ce=0;Ce<y.length;Ce++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ce]);let ce=n.get(y[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,U,G,0,0,U,G,te,i.NEAREST),h===!0&&(Ge.length=0,Fe.length=0,Ge.push(i.COLOR_ATTACHMENT0+Ce),v.depthBuffer&&v.resolveDepthBuffer===!1&&(Ge.push(Y),Fe.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Ce=0;Ce<y.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ce]);let ce=n.get(y[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&h){let y=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ht(v){return Math.min(s.maxSamples,v.samples)}function A(v){let y=n.get(v);return v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function B(v){let y=a.render.frame;d.get(v)!==y&&(d.set(v,y),v.update())}function ee(v,y){let U=v.colorSpace,G=v.format,te=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||U!==rn&&U!==Xi&&(tt.getTransfer(U)===pt?(G!==Pn||te!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),y}function H(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(c.width=v.naturalWidth||v.width,c.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(c.width=v.displayWidth,c.height=v.displayHeight):(c.width=v.width,c.height=v.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=V,this.setTexture2D=Q,this.setTexture2DArray=$,this.setTexture3D=oe,this.setTextureCube=Z,this.rebindTextures=Wt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=A}function mv(i,e){function t(n,s=Xi){let r,a=tt.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return i.BYTE;if(n===Nh)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===Sl)return i.INT;if(n===cs)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Hr)return i.HALF_FLOAT;if(n===Fh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===Pn)return i.RGBA;if(n===Er)return i.DEPTH_COMPONENT;if(n===Wr)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===Al)return i.RED_INTEGER;if(n===kh)return i.RG;if(n===Rl)return i.RG_INTEGER;if(n===Cl)return i.RGBA_INTEGER;if(n===Yo||n===jo||n===Zo||n===Ko)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ul||n===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Ul)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fl||n===Bl||n===kl||n===zl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===jl||n===Zl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Jl||n===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===nc||n===ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_v=`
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

}`,lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Do(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qn({vertexShader:gv,fragmentShader:_v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cu=class extends ci{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,c=null,d=null,u=null,f=null,m=null,_=null,x=typeof XRWebGLBinding<"u",g=new lu,p={},w=t.getContextAttributes(),E=null,b=null,P=[],C=[],L=new Ue,I=null,M=new en;M.viewport=new lt;let S=new en;S.viewport=new lt;let N=[M,S],V=new dl,W=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ie=P[J];return ie===void 0&&(ie=new Ir,P[J]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(J){let ie=P[J];return ie===void 0&&(ie=new Ir,P[J]=ie),ie.getGripSpace()},this.getHand=function(J){let ie=P[J];return ie===void 0&&(ie=new Ir,P[J]=ie),ie.getHandSpace()};function Q(J){let ie=C.indexOf(J.inputSource);if(ie===-1)return;let be=P[ie];be!==void 0&&(be.update(J.inputSource,J.frame,c||a),be.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",oe);for(let J=0;J<P.length;J++){let ie=C[J];ie!==null&&(C[J]=null,P[J].disconnect(ie))}W=null,j=null,g.reset();for(let J in p)delete p[J];e.setRenderTarget(E),m=null,f=null,u=null,s=null,b=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",oe),w.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ve=null,Re=null;w.depth&&(Re=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=w.stencil?Wr:Er,Ve=w.stencil?Gr:cs);let Qe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new On(f.textureWidth,f.textureHeight,{format:Pn,type:ti,depthTexture:new Lo(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new On(m.framebufferWidth,m.framebufferHeight,{format:Pn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(l),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(J){for(let ie=0;ie<J.removed.length;ie++){let be=J.removed[ie],Ve=C.indexOf(be);Ve>=0&&(C[Ve]=null,P[Ve].disconnect(be))}for(let ie=0;ie<J.added.length;ie++){let be=J.added[ie],Ve=C.indexOf(be);if(Ve===-1){for(let Qe=0;Qe<P.length;Qe++)if(Qe>=C.length){C.push(be),Ve=Qe;break}else if(C[Qe]===null){C[Qe]=be,Ve=Qe;break}if(Ve===-1)break}let Re=P[Ve];Re&&Re.connect(be)}}let Z=new R,ue=new R;function ge(J,ie,be){Z.setFromMatrixPosition(ie.matrixWorld),ue.setFromMatrixPosition(be.matrixWorld);let Ve=Z.distanceTo(ue),Re=ie.projectionMatrix.elements,Qe=be.projectionMatrix.elements,Wt=Re[14]/(Re[10]-1),D=Re[14]/(Re[10]+1),xt=(Re[9]+1)/Re[5],Ge=(Re[9]-1)/Re[5],Fe=(Re[8]-1)/Re[0],Te=(Qe[8]+1)/Qe[0],ht=Wt*Fe,A=Wt*Te,B=Ve/(-Fe+Te),ee=B*-Fe;if(ie.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ee),J.translateZ(B),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Re[10]===-1)J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let H=Wt+B,v=D+B,y=ht-ee,U=A+(Ve-ee),G=xt*D/v*H,te=Ge*D/v*H;J.projectionMatrix.makePerspective(y,U,G,te,H,v),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Ie(J,ie){ie===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ie.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ie=J.near,be=J.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(be=g.depthFar)),V.near=S.near=M.near=ie,V.far=S.far=M.far=be,(W!==V.near||j!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),W=V.near,j=V.far),V.layers.mask=J.layers.mask|6,M.layers.mask=V.layers.mask&3,S.layers.mask=V.layers.mask&5;let Ve=J.parent,Re=V.cameras;Ie(V,Ve);for(let Qe=0;Qe<Re.length;Qe++)Ie(Re[Qe],Ve);Re.length===2?ge(V,M,S):V.projectionMatrix.copy(M.projectionMatrix),We(J,V,Ve)};function We(J,ie,be){be===null?J.matrix.copy(ie.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(ie.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Is*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&m===null))return h},this.setFoveation=function(J){h=J,f!==null&&(f.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(J){return p[J]};let ze=null;function _t(J,ie){if(d=ie.getViewerPose(c||a),_=ie,d!==null){let be=d.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let Ve=!1;be.length!==V.cameras.length&&(V.cameras.length=0,Ve=!0);for(let D=0;D<be.length;D++){let xt=be[D],Ge=null;if(m!==null)Ge=m.getViewport(xt);else{let Te=u.getViewSubImage(f,xt);Ge=Te.viewport,D===0&&(e.setRenderTargetTextures(b,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(b))}let Fe=N[D];Fe===void 0&&(Fe=new en,Fe.layers.enable(D),Fe.viewport=new lt,N[D]=Fe),Fe.matrix.fromArray(xt.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(xt.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),D===0&&(V.matrix.copy(Fe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ve===!0&&V.cameras.push(Fe)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(be[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<be.length;D++){let xt=be[D].camera;if(xt){let Ge=p[xt];Ge||(Ge=new Do,p[xt]=Ge);let Fe=u.getCameraImage(xt);Ge.sourceTexture=Fe}}}}for(let be=0;be<P.length;be++){let Ve=C[be],Re=P[be];Ve!==null&&Re!==void 0&&Re.update(Ve,ie,c||a)}ze&&ze(J,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),_=null}let Ae=new Mp;Ae.setAnimationLoop(_t),this.setAnimationLoop=function(J){ze=J},this.dispose=function(){}}},Ws=new Jn,xv=new De;function yv(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,qh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,E,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?h(g,p,w,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=e.get(p),E=w.envMap,b=w.envMapRotation;E&&(g.envMap.value=E,Ws.copy(b),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),g.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(Ws)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function h(g,p,w,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let w=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vv(i,e,t,n){let s={},r={},a=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(w,E){let b=E.program;n.uniformBlockBinding(w,b)}function c(w,E){let b=s[w.id];b===void 0&&(_(w),b=d(w),s[w.id]=b,w.addEventListener("dispose",g));let P=E.program;n.updateUBOMapping(w,P);let C=e.render.frame;r[w.id]!==C&&(f(w),r[w.id]=C)}function d(w){let E=u();w.__bindingPointIndex=E;let b=i.createBuffer(),P=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,P,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,b),b}function u(){for(let w=0;w<l;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let E=s[w.id],b=w.uniforms,P=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let C=0,L=b.length;C<L;C++){let I=Array.isArray(b[C])?b[C]:[b[C]];for(let M=0,S=I.length;M<S;M++){let N=I[M];if(m(N,C,M,P)===!0){let V=N.__offset,W=Array.isArray(N.value)?N.value:[N.value],j=0;for(let Q=0;Q<W.length;Q++){let $=W[Q],oe=x($);typeof $=="number"||typeof $=="boolean"?(N.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,V+j,N.__data)):$.isMatrix3?(N.__data[0]=$.elements[0],N.__data[1]=$.elements[1],N.__data[2]=$.elements[2],N.__data[3]=0,N.__data[4]=$.elements[3],N.__data[5]=$.elements[4],N.__data[6]=$.elements[5],N.__data[7]=0,N.__data[8]=$.elements[6],N.__data[9]=$.elements[7],N.__data[10]=$.elements[8],N.__data[11]=0):($.toArray(N.__data,j),j+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,E,b,P){let C=w.value,L=E+"_"+b;if(P[L]===void 0)return typeof C=="number"||typeof C=="boolean"?P[L]=C:P[L]=C.clone(),!0;{let I=P[L];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return P[L]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function _(w){let E=w.uniforms,b=0,P=16;for(let L=0,I=E.length;L<I;L++){let M=Array.isArray(E[L])?E[L]:[E[L]];for(let S=0,N=M.length;S<N;S++){let V=M[S],W=Array.isArray(V.value)?V.value:[V.value];for(let j=0,Q=W.length;j<Q;j++){let $=W[j],oe=x($),Z=b%P,ue=Z%oe.boundary,ge=Z+ue;b+=ue,ge!==0&&P-ge<oe.storage&&(b+=P-ge),V.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=b,b+=oe.storage}}}let C=b%P;return C>0&&(b+=P-C),w.__size=b,w.__cache={},this}function x(w){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function g(w){let E=w.target;E.removeEventListener("dispose",g);let b=a.indexOf(E.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:h,update:c,dispose:p}}var lc=class{constructor(e={}){let{canvas:t=Yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,w=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,P=!1;this._outputColorSpace=Rt;let C=0,L=0,I=null,M=-1,S=null,N=new lt,V=new lt,W=null,j=new Oe(0),Q=0,$=t.width,oe=t.height,Z=1,ue=null,ge=null,Ie=new lt(0,0,$,oe),We=new lt(0,0,$,oe),ze=!1,_t=new Ur,Ae=!1,J=!1,ie=new De,be=new R,Ve=new lt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function Wt(){return I===null?Z:1}let D=n;function xt(T,F){return t.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",re,!1),D===null){let F="webgl2";if(D=xt(F,T),D===null)throw xt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ge,Fe,Te,ht,A,B,ee,H,v,y,U,G,te,Y,Me,ae,ye,Ce,ce,xe,ke,Pe,me,je;function O(){Ge=new Bx(D),Ge.init(),Pe=new mv(D,Ge),Fe=new Ix(D,Ge,e,Pe),Te=new fv(D,Ge),Fe.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),ht=new Vx(D),A=new ev,B=new pv(D,Ge,Te,A,Fe,Pe,ht),ee=new Dx(b),H=new Fx(b),v=new Yg(D),me=new Cx(D,v),y=new kx(D,v,ht,me),U=new Gx(D,y,v,ht),ce=new Hx(D,Fe,B),ae=new Lx(A),G=new Qy(b,ee,H,Ge,Fe,me,ae),te=new yv(b,A),Y=new nv,Me=new lv(Ge),Ce=new Rx(b,ee,H,Te,U,m,h),ye=new uv(b,U,Fe),je=new vv(D,ht,Fe,Te),xe=new Px(D,Ge,ht),ke=new zx(D,Ge,ht),ht.programs=G.programs,b.capabilities=Fe,b.extensions=Ge,b.properties=A,b.renderLists=Y,b.shadowMap=ye,b.state=Te,b.info=ht}O();let he=new cu(b,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=Ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize($,oe,!1))},this.getSize=function(T){return T.set($,oe)},this.setSize=function(T,F,X=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=T,oe=F,t.width=Math.floor(T*Z),t.height=Math.floor(F*Z),X===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set($*Z,oe*Z).floor()},this.setDrawingBufferSize=function(T,F,X){$=T,oe=F,Z=X,t.width=Math.floor(T*X),t.height=Math.floor(F*X),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy(Ie)},this.setViewport=function(T,F,X,q){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,F,X,q),Te.viewport(N.copy(Ie).multiplyScalar(Z).round())},this.getScissor=function(T){return T.copy(We)},this.setScissor=function(T,F,X,q){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,F,X,q),Te.scissor(V.copy(We).multiplyScalar(Z).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(T){Te.setScissorTest(ze=T)},this.setOpaqueSort=function(T){ue=T},this.setTransparentSort=function(T){ge=T},this.getClearColor=function(T){return T.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,X=!0){let q=0;if(T){let k=!1;if(I!==null){let le=I.texture.format;k=le===Cl||le===Rl||le===Al}if(k){let le=I.texture.type,_e=le===ti||le===cs||le===Vr||le===Gr||le===Tl||le===wl,we=Ce.getClearColor(),ve=Ce.getClearAlpha(),Be=we.r,He=we.g,Le=we.b;_e?(_[0]=Be,_[1]=He,_[2]=Le,_[3]=ve,D.clearBufferuiv(D.COLOR,0,_)):(x[0]=Be,x[1]=He,x[2]=Le,x[3]=ve,D.clearBufferiv(D.COLOR,0,x))}else q|=D.COLOR_BUFFER_BIT}F&&(q|=D.DEPTH_BUFFER_BIT),X&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Ce.dispose(),Y.dispose(),Me.dispose(),A.dispose(),ee.dispose(),H.dispose(),U.dispose(),me.dispose(),je.dispose(),G.dispose(),he.dispose(),he.removeEventListener("sessionstart",oi),he.removeEventListener("sessionend",pd),vs.stop()};function de(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=ht.autoReset,F=ye.enabled,X=ye.autoUpdate,q=ye.needsUpdate,k=ye.type;O(),ht.autoReset=T,ye.enabled=F,ye.autoUpdate=X,ye.needsUpdate=q,ye.type=k}function re(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ne(T){let F=T.target;F.removeEventListener("dispose",ne),Ee(F)}function Ee(T){Xe(T),A.remove(T)}function Xe(T){let F=A.get(T).programs;F!==void 0&&(F.forEach(function(X){G.releaseProgram(X)}),T.isShaderMaterial&&G.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,X,q,k,le){F===null&&(F=Re);let _e=k.isMesh&&k.matrixWorld.determinant()<0,we=Vm(T,F,X,q,k);Te.setMaterial(q,_e);let ve=X.index,Be=1;if(q.wireframe===!0){if(ve=y.getWireframeAttribute(X),ve===void 0)return;Be=2}let He=X.drawRange,Le=X.attributes.position,et=He.start*Be,yt=(He.start+He.count)*Be;le!==null&&(et=Math.max(et,le.start*Be),yt=Math.min(yt,(le.start+le.count)*Be)),ve!==null?(et=Math.max(et,0),yt=Math.min(yt,ve.count)):Le!=null&&(et=Math.max(et,0),yt=Math.min(yt,Le.count));let Ft=yt-et;if(Ft<0||Ft===1/0)return;me.setup(k,q,we,X,ve);let At,St=xe;if(ve!==null&&(At=v.get(ve),St=ke,St.setIndex(At)),k.isMesh)q.wireframe===!0?(Te.setLineWidth(q.wireframeLinewidth*Wt()),St.setMode(D.LINES)):St.setMode(D.TRIANGLES);else if(k.isLine){let Ne=q.linewidth;Ne===void 0&&(Ne=1),Te.setLineWidth(Ne*Wt()),k.isLineSegments?St.setMode(D.LINES):k.isLineLoop?St.setMode(D.LINE_LOOP):St.setMode(D.LINE_STRIP)}else k.isPoints?St.setMode(D.POINTS):k.isSprite&&St.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))St.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ne=k._multiDrawStarts,It=k._multiDrawCounts,at=k._multiDrawCount,wn=ve?v.get(ve).bytesPerElement:1,lr=A.get(q).currentProgram.getUniforms();for(let En=0;En<at;En++)lr.setValue(D,"_gl_DrawID",En),St.render(Ne[En]/wn,It[En])}else if(k.isInstancedMesh)St.renderInstances(et,Ft,k.count);else if(X.isInstancedBufferGeometry){let Ne=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,It=Math.min(X.instanceCount,Ne);St.renderInstances(et,Ft,It)}else St.render(et,Ft)};function Et(T,F,X){T.transparent===!0&&T.side===qt&&T.forceSinglePass===!1?(T.side=_n,T.needsUpdate=!0,ya(T,F,X),T.side=$n,T.needsUpdate=!0,ya(T,F,X),T.side=qt):ya(T,F,X)}this.compile=function(T,F,X=null){X===null&&(X=T),p=Me.get(X),p.init(F),E.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==X&&T.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let q=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let le=k.material;if(le)if(Array.isArray(le))for(let _e=0;_e<le.length;_e++){let we=le[_e];Et(we,X,k),q.add(we)}else Et(le,X,k),q.add(le)}),p=E.pop(),q},this.compileAsync=function(T,F,X=null){let q=this.compile(T,F,X);return new Promise(k=>{function le(){if(q.forEach(function(_e){A.get(_e).currentProgram.isReady()&&q.delete(_e)}),q.size===0){k(T);return}setTimeout(le,10)}Ge.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let ut=null;function Ai(T){ut&&ut(T)}function oi(){vs.stop()}function pd(){vs.start()}let vs=new Mp;vs.setAnimationLoop(Ai),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(T){ut=T,he.setAnimationLoop(T),T===null?vs.stop():vs.start()},he.addEventListener("sessionstart",oi),he.addEventListener("sessionend",pd),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,F,I),p=Me.get(T,E.length),p.init(F),E.push(p),ie.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),_t.setFromProjectionMatrix(ie,Zn,F.reversedDepth),J=this.localClippingEnabled,Ae=ae.init(this.clippingPlanes,J),g=Y.get(T,w.length),g.init(),w.push(g),he.enabled===!0&&he.isPresenting===!0){let le=b.xr.getDepthSensingMesh();le!==null&&kc(le,F,-1/0,b.sortObjects)}kc(T,F,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(ue,ge),Qe=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Qe&&Ce.addToRenderList(g,T),this.info.render.frame++,Ae===!0&&ae.beginShadows();let X=p.state.shadowsArray;ye.render(X,T,F),Ae===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,k=g.transmissive;if(p.setupLights(),F.isArrayCamera){let le=F.cameras;if(k.length>0)for(let _e=0,we=le.length;_e<we;_e++){let ve=le[_e];gd(q,k,T,ve)}Qe&&Ce.render(T);for(let _e=0,we=le.length;_e<we;_e++){let ve=le[_e];md(g,T,ve,ve.viewport)}}else k.length>0&&gd(q,k,T,F),Qe&&Ce.render(T),md(g,T,F);I!==null&&L===0&&(B.updateMultisampleRenderTarget(I),B.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(b,T,F),me.resetDefaultState(),M=-1,S=null,E.pop(),E.length>0?(p=E[E.length-1],Ae===!0&&ae.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function kc(T,F,X,q){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||_t.intersectsSprite(T)){q&&Ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ie);let _e=U.update(T),we=T.material;we.visible&&g.push(T,_e,we,X,Ve.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||_t.intersectsObject(T))){let _e=U.update(T),we=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ve.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ve.copy(_e.boundingSphere.center)),Ve.applyMatrix4(T.matrixWorld).applyMatrix4(ie)),Array.isArray(we)){let ve=_e.groups;for(let Be=0,He=ve.length;Be<He;Be++){let Le=ve[Be],et=we[Le.materialIndex];et&&et.visible&&g.push(T,_e,et,X,Ve.z,Le)}}else we.visible&&g.push(T,_e,we,X,Ve.z,null)}}let le=T.children;for(let _e=0,we=le.length;_e<we;_e++)kc(le[_e],F,X,q)}function md(T,F,X,q){let k=T.opaque,le=T.transmissive,_e=T.transparent;p.setupLightsView(X),Ae===!0&&ae.setGlobalState(b.clippingPlanes,X),q&&Te.viewport(N.copy(q)),k.length>0&&xa(k,F,X),le.length>0&&xa(le,F,X),_e.length>0&&xa(_e,F,X),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function gd(T,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new On(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Hr:ti,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let le=p.state.transmissionRenderTarget[q.id],_e=q.viewport||N;le.setSize(_e.z*b.transmissionResolutionScale,_e.w*b.transmissionResolutionScale);let we=b.getRenderTarget(),ve=b.getActiveCubeFace(),Be=b.getActiveMipmapLevel();b.setRenderTarget(le),b.getClearColor(j),Q=b.getClearAlpha(),Q<1&&b.setClearColor(16777215,.5),b.clear(),Qe&&Ce.render(X);let He=b.toneMapping;b.toneMapping=Wi;let Le=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Ae===!0&&ae.setGlobalState(b.clippingPlanes,q),xa(T,X,q),B.updateMultisampleRenderTarget(le),B.updateRenderTargetMipmap(le),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let yt=0,Ft=F.length;yt<Ft;yt++){let At=F[yt],St=At.object,Ne=At.geometry,It=At.material,at=At.group;if(It.side===qt&&St.layers.test(q.layers)){let wn=It.side;It.side=_n,It.needsUpdate=!0,_d(St,X,q,Ne,It,at),It.side=wn,It.needsUpdate=!0,et=!0}}et===!0&&(B.updateMultisampleRenderTarget(le),B.updateRenderTargetMipmap(le))}b.setRenderTarget(we,ve,Be),b.setClearColor(j,Q),Le!==void 0&&(q.viewport=Le),b.toneMapping=He}function xa(T,F,X){let q=F.isScene===!0?F.overrideMaterial:null;for(let k=0,le=T.length;k<le;k++){let _e=T[k],we=_e.object,ve=_e.geometry,Be=_e.group,He=_e.material;He.allowOverride===!0&&q!==null&&(He=q),we.layers.test(X.layers)&&_d(we,F,X,ve,He,Be)}}function _d(T,F,X,q,k,le){T.onBeforeRender(b,F,X,q,k,le),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(b,F,X,q,T,le),k.transparent===!0&&k.side===qt&&k.forceSinglePass===!1?(k.side=_n,k.needsUpdate=!0,b.renderBufferDirect(X,F,q,k,T,le),k.side=$n,k.needsUpdate=!0,b.renderBufferDirect(X,F,q,k,T,le),k.side=qt):b.renderBufferDirect(X,F,q,k,T,le),T.onAfterRender(b,F,X,q,k,le)}function ya(T,F,X){F.isScene!==!0&&(F=Re);let q=A.get(T),k=p.state.lights,le=p.state.shadowsArray,_e=k.state.version,we=G.getParameters(T,k.state,le,F,X),ve=G.getProgramCacheKey(we),Be=q.programs;q.environment=T.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(T.isMeshStandardMaterial?H:ee).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",ne),Be=new Map,q.programs=Be);let He=Be.get(ve);if(He!==void 0){if(q.currentProgram===He&&q.lightsStateVersion===_e)return yd(T,we),He}else we.uniforms=G.getUniforms(T),T.onBeforeCompile(we,b),He=G.acquireProgram(we,ve),Be.set(ve,He),q.uniforms=we.uniforms;let Le=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=ae.uniform),yd(T,we),q.needsLights=Gm(T),q.lightsStateVersion=_e,q.needsLights&&(Le.ambientLightColor.value=k.state.ambient,Le.lightProbe.value=k.state.probe,Le.directionalLights.value=k.state.directional,Le.directionalLightShadows.value=k.state.directionalShadow,Le.spotLights.value=k.state.spot,Le.spotLightShadows.value=k.state.spotShadow,Le.rectAreaLights.value=k.state.rectArea,Le.ltc_1.value=k.state.rectAreaLTC1,Le.ltc_2.value=k.state.rectAreaLTC2,Le.pointLights.value=k.state.point,Le.pointLightShadows.value=k.state.pointShadow,Le.hemisphereLights.value=k.state.hemi,Le.directionalShadowMap.value=k.state.directionalShadowMap,Le.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Le.spotShadowMap.value=k.state.spotShadowMap,Le.spotLightMatrix.value=k.state.spotLightMatrix,Le.spotLightMap.value=k.state.spotLightMap,Le.pointShadowMap.value=k.state.pointShadowMap,Le.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=He,q.uniformsList=null,He}function xd(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=jr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function yd(T,F){let X=A.get(T);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Vm(T,F,X,q,k){F.isScene!==!0&&(F=Re),B.resetTextureUnits();let le=F.fog,_e=q.isMeshStandardMaterial?F.environment:null,we=I===null?b.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:rn,ve=(q.isMeshStandardMaterial?H:ee).get(q.envMap||_e),Be=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,He=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Le=!!X.morphAttributes.position,et=!!X.morphAttributes.normal,yt=!!X.morphAttributes.color,Ft=Wi;q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ft=b.toneMapping);let At=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,St=At!==void 0?At.length:0,Ne=A.get(q),It=p.state.lights;if(Ae===!0&&(J===!0||T!==S)){let fn=T===S&&q.id===M;ae.setState(q,T,fn)}let at=!1;q.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==It.state.version||Ne.outputColorSpace!==we||k.isBatchedMesh&&Ne.batching===!1||!k.isBatchedMesh&&Ne.batching===!0||k.isBatchedMesh&&Ne.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ne.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ne.instancing===!1||!k.isInstancedMesh&&Ne.instancing===!0||k.isSkinnedMesh&&Ne.skinning===!1||!k.isSkinnedMesh&&Ne.skinning===!0||k.isInstancedMesh&&Ne.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ne.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ne.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ne.instancingMorph===!1&&k.morphTexture!==null||Ne.envMap!==ve||q.fog===!0&&Ne.fog!==le||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ae.numPlanes||Ne.numIntersection!==ae.numIntersection)||Ne.vertexAlphas!==Be||Ne.vertexTangents!==He||Ne.morphTargets!==Le||Ne.morphNormals!==et||Ne.morphColors!==yt||Ne.toneMapping!==Ft||Ne.morphTargetsCount!==St)&&(at=!0):(at=!0,Ne.__version=q.version);let wn=Ne.currentProgram;at===!0&&(wn=ya(q,F,k));let lr=!1,En=!1,lo=!1,Lt=wn.getUniforms(),Dn=Ne.uniforms;if(Te.useProgram(wn.program)&&(lr=!0,En=!0,lo=!0),q.id!==M&&(M=q.id,En=!0),lr||S!==T){Te.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Lt.setValue(D,"projectionMatrix",T.projectionMatrix),Lt.setValue(D,"viewMatrix",T.matrixWorldInverse);let vn=Lt.map.cameraPosition;vn!==void 0&&vn.setValue(D,be.setFromMatrixPosition(T.matrixWorld)),Fe.logarithmicDepthBuffer&&Lt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Lt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,En=!0,lo=!0)}if(k.isSkinnedMesh){Lt.setOptional(D,k,"bindMatrix"),Lt.setOptional(D,k,"bindMatrixInverse");let fn=k.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Lt.setValue(D,"boneTexture",fn.boneTexture,B))}k.isBatchedMesh&&(Lt.setOptional(D,k,"batchingTexture"),Lt.setValue(D,"batchingTexture",k._matricesTexture,B),Lt.setOptional(D,k,"batchingIdTexture"),Lt.setValue(D,"batchingIdTexture",k._indirectTexture,B),Lt.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Lt.setValue(D,"batchingColorTexture",k._colorsTexture,B));let Nn=X.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ce.update(k,X,wn),(En||Ne.receiveShadow!==k.receiveShadow)&&(Ne.receiveShadow=k.receiveShadow,Lt.setValue(D,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Dn.envMap.value=ve,Dn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(Dn.envMapIntensity.value=F.environmentIntensity),En&&(Lt.setValue(D,"toneMappingExposure",b.toneMappingExposure),Ne.needsLights&&Hm(Dn,lo),le&&q.fog===!0&&te.refreshFogUniforms(Dn,le),te.refreshMaterialUniforms(Dn,q,Z,oe,p.state.transmissionRenderTarget[T.id]),jr.upload(D,xd(Ne),Dn,B)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(jr.upload(D,xd(Ne),Dn,B),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Lt.setValue(D,"center",k.center),Lt.setValue(D,"modelViewMatrix",k.modelViewMatrix),Lt.setValue(D,"normalMatrix",k.normalMatrix),Lt.setValue(D,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let fn=q.uniformsGroups;for(let vn=0,zc=fn.length;vn<zc;vn++){let bs=fn[vn];je.update(bs,wn),je.bind(bs,wn)}}return wn}function Hm(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Gm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,F,X){let q=A.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),A.get(T.texture).__webglTexture=F,A.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let X=A.get(T);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};let Wm=D.createFramebuffer();this.setRenderTarget=function(T,F=0,X=0){I=T,C=F,L=X;let q=!0,k=null,le=!1,_e=!1;if(T){let ve=A.get(T);if(ve.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(ve.__webglFramebuffer===void 0)B.setupRenderTarget(T);else if(ve.__hasExternalTextures)B.rebindTextures(T,A.get(T.texture).__webglTexture,A.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Le=T.depthTexture;if(ve.__boundDepthTexture!==Le){if(Le!==null&&A.has(Le)&&(T.width!==Le.image.width||T.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(T)}}let Be=T.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(_e=!0);let He=A.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[F])?k=He[F][X]:k=He[F],le=!0):T.samples>0&&B.useMultisampledRTT(T)===!1?k=A.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?k=He[X]:k=He,N.copy(T.viewport),V.copy(T.scissor),W=T.scissorTest}else N.copy(Ie).multiplyScalar(Z).floor(),V.copy(We).multiplyScalar(Z).floor(),W=ze;if(X!==0&&(k=Wm),Te.bindFramebuffer(D.FRAMEBUFFER,k)&&q&&Te.drawBuffers(T,k),Te.viewport(N),Te.scissor(V),Te.setScissorTest(W),le){let ve=A.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,X)}else if(_e){let ve=F;for(let Be=0;Be<T.textures.length;Be++){let He=A.get(T.textures[Be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Be,He.__webglTexture,X,ve)}}else if(T!==null&&X!==0){let ve=A.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(T,F,X,q,k,le,_e,we=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=A.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(ve=ve[_e]),ve){Te.bindFramebuffer(D.FRAMEBUFFER,ve);try{let Be=T.textures[we],He=Be.format,Le=Be.type;if(!Fe.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-q&&X>=0&&X<=T.height-k&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+we),D.readPixels(F,X,q,k,Pe.convert(He),Pe.convert(Le),le))}finally{let Be=I!==null?A.get(I).__webglFramebuffer:null;Te.bindFramebuffer(D.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(T,F,X,q,k,le,_e,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=A.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(ve=ve[_e]),ve)if(F>=0&&F<=T.width-q&&X>=0&&X<=T.height-k){Te.bindFramebuffer(D.FRAMEBUFFER,ve);let Be=T.textures[we],He=Be.format,Le=Be.type;if(!Fe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,et),D.bufferData(D.PIXEL_PACK_BUFFER,le.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+we),D.readPixels(F,X,q,k,Pe.convert(He),Pe.convert(Le),0);let yt=I!==null?A.get(I).__webglFramebuffer:null;Te.bindFramebuffer(D.FRAMEBUFFER,yt);let Ft=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await jf(D,Ft,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,et),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,le),D.deleteBuffer(et),D.deleteSync(Ft),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,X=0){let q=Math.pow(2,-X),k=Math.floor(T.image.width*q),le=Math.floor(T.image.height*q),_e=F!==null?F.x:0,we=F!==null?F.y:0;B.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,_e,we,k,le),Te.unbindTexture()};let Xm=D.createFramebuffer(),qm=D.createFramebuffer();this.copyTextureToTexture=function(T,F,X=null,q=null,k=0,le=null){le===null&&(k!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=k,k=0):le=0);let _e,we,ve,Be,He,Le,et,yt,Ft,At=T.isCompressedTexture?T.mipmaps[le]:T.image;if(X!==null)_e=X.max.x-X.min.x,we=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,Be=X.min.x,He=X.min.y,Le=X.isBox3?X.min.z:0;else{let Nn=Math.pow(2,-k);_e=Math.floor(At.width*Nn),we=Math.floor(At.height*Nn),T.isDataArrayTexture?ve=At.depth:T.isData3DTexture?ve=Math.floor(At.depth*Nn):ve=1,Be=0,He=0,Le=0}q!==null?(et=q.x,yt=q.y,Ft=q.z):(et=0,yt=0,Ft=0);let St=Pe.convert(F.format),Ne=Pe.convert(F.type),It;F.isData3DTexture?(B.setTexture3D(F,0),It=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(B.setTexture2DArray(F,0),It=D.TEXTURE_2D_ARRAY):(B.setTexture2D(F,0),It=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let at=D.getParameter(D.UNPACK_ROW_LENGTH),wn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),lr=D.getParameter(D.UNPACK_SKIP_PIXELS),En=D.getParameter(D.UNPACK_SKIP_ROWS),lo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,At.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,At.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Be),D.pixelStorei(D.UNPACK_SKIP_ROWS,He),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Le);let Lt=T.isDataArrayTexture||T.isData3DTexture,Dn=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Nn=A.get(T),fn=A.get(F),vn=A.get(Nn.__renderTarget),zc=A.get(fn.__renderTarget);Te.bindFramebuffer(D.READ_FRAMEBUFFER,vn.__webglFramebuffer),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,zc.__webglFramebuffer);for(let bs=0;bs<ve;bs++)Lt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,A.get(T).__webglTexture,k,Le+bs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,A.get(F).__webglTexture,le,Ft+bs)),D.blitFramebuffer(Be,He,_e,we,et,yt,_e,we,D.DEPTH_BUFFER_BIT,D.NEAREST);Te.bindFramebuffer(D.READ_FRAMEBUFFER,null),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||A.has(T)){let Nn=A.get(T),fn=A.get(F);Te.bindFramebuffer(D.READ_FRAMEBUFFER,Xm),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,qm);for(let vn=0;vn<ve;vn++)Lt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nn.__webglTexture,k,Le+vn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nn.__webglTexture,k),Dn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fn.__webglTexture,le,Ft+vn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fn.__webglTexture,le),k!==0?D.blitFramebuffer(Be,He,_e,we,et,yt,_e,we,D.COLOR_BUFFER_BIT,D.NEAREST):Dn?D.copyTexSubImage3D(It,le,et,yt,Ft+vn,Be,He,_e,we):D.copyTexSubImage2D(It,le,et,yt,Be,He,_e,we);Te.bindFramebuffer(D.READ_FRAMEBUFFER,null),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Dn?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(It,le,et,yt,Ft,_e,we,ve,St,Ne,At.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(It,le,et,yt,Ft,_e,we,ve,St,At.data):D.texSubImage3D(It,le,et,yt,Ft,_e,we,ve,St,Ne,At):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,le,et,yt,_e,we,St,Ne,At.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,le,et,yt,At.width,At.height,St,At.data):D.texSubImage2D(D.TEXTURE_2D,le,et,yt,_e,we,St,Ne,At);D.pixelStorei(D.UNPACK_ROW_LENGTH,at),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,wn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,lr),D.pixelStorei(D.UNPACK_SKIP_ROWS,En),D.pixelStorei(D.UNPACK_SKIP_IMAGES,lo),le===0&&F.generateMipmaps&&D.generateMipmap(It),Te.unbindTexture()},this.initRenderTarget=function(T){A.get(T).__webglFramebuffer===void 0&&B.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?B.setTextureCube(T,0):T.isData3DTexture?B.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?B.setTexture2DArray(T,0):B.setTexture2D(T,0),Te.unbindTexture()},this.resetState=function(){C=0,L=0,I=null,Te.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var z=i=>document.querySelector(i),Ys=i=>[...document.querySelectorAll(i)],fe=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),uu={quiet:"M3 9h4l5-4v14l-5-4H3Z M16 9l6 6m0-6-6 6",sound:"M3 9h4l5-4v14l-5-4H3Z M16 9q3 3 0 6m3-9q6 6 0 12",cube:"M12 2 21 7v10l-9 5-9-5V7Z M3 7l9 5 9-5M12 12v10",hand:"M9 12V5a1.6 1.6 0 0 1 3.2 0v6-2a1.5 1.5 0 0 1 3 0v2a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v4q0 3-3 6M10 22l-6-8q-1-3 2-2l3 3M5 7a6 6 0 1 1 12-2",wrench:"M14 3a6 6 0 0 0-6 8L2 17a3 3 0 0 0 5 4l6-7a6 6 0 0 0 8-7l-4 4-4-1-1-4 4-4Z",plus:"M3 12h18 M12 3v18",down:"M6 9l6 6 6-6",comment:"M3 21l1-5a10 10 0 1 1 4 4Z",share:"M12 16V2M6 8l6-6 6 6 M3 14v5q0 2 2 2h14q2 0 2-2v-5",change:"M13 20a9 9 0 0 1-6-1l-5 1 1-5A9 9 0 1 1 20 9 M19.5 19.5l3 3 M20 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0",pointer:"M4 3 21 10 13 13 10 21Z",measure:"M2 16 16 2l6 6L8 22Z M6 12l3 3 M10 8l2 2 M14 4l3 3",edit:"M3 3h5v5H3zM16 3h5v5h-5zM3 16h5v5H3zM16 16h5v5h-5zM8 5h8M5 8v8M19 8v8M8 19h8",explode:"M4 7 12 3l8 4-8 4Z M4 12l8 4 8-4 M4 16l8 5 8-5 M12 16v5",section:"M4 7 12 3l8 4v10l-8 4-8-4Z M16 1 8 23",display:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 2c8 2 8 18 0 20",eye:"M2 12Q12 -3 22 12 12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",off:"M3 3 21 21 M3 9l-1 3q7 10 15 6 M8 6q8-4 14 6l-2 3",list:"M9 5h13M9 12h13M9 19h13M2 4h2v3M2 11h3l-3 3h3M2 18h3v3H2",rotate:"M5 14a7 7 0 1 1 12 2M5 11c-9 7-1 11 10 4S22 6 20 6M3 14l1 4 4-1",check:"M3 12l6 6L21 5",shield:"M12 2 20 5v6q0 7-8 11-8-4-8-11V5Z M8.5 12l2.5 2.5 4.5-5",fit:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",play:"M6 3 21 12 6 21Z",pause:"M8 4v16M16 4v16",reload:"M21 12a9 9 0 1 1-2.64-6.36L21 8 M21 3v5h-5",printer:"M6 9V3h12v6 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v7H6z",layers:"M12 2 2 7l10 5 10-5-10-5Z M2 12l10 5 10-5 M2 17l10 5 10-5",prev:"M15 18l-6-6 6-6",next:"M9 18l6-6-6-6",pcb:"M4 5h16v14H4z M8 9h8v6H8z M2 9h2M2 15h2M20 9h2M20 15h2M9 3v2M15 3v2M9 19v2M15 19v2"},kt=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+uu[i]+'"/></svg>',it=(i,e,t,n="icon",s="")=>'<button class="'+n+'" id="'+i+'" aria-label="'+fe(t)+'">'+(e?kt(e):"")+fe(s)+"</button>",$t=(i,e)=>'<div class="line"><span>'+fe(i)+"</span><b>"+fe(e)+"</b></div>",hc=(i,e,t)=>'<div class="segments">'+e.map((n,s)=>"<button data-"+i+'="'+s+'" class="'+(s===t?"on":"")+'">'+n+"</button>").join("")+"</div>",Ht=(i,e,t)=>'<label class="field">'+e+'<input type="checkbox" id="'+i+'" '+(t?"checked":"")+"></label>",se=(i,e)=>{let t=z("#"+i);t&&(t.onclick=e)},gt=(i,e,t)=>Ys(i).forEach(n=>n.onclick=()=>t(n.dataset[e],n)),Ap=i=>1-Math.pow(1-i,3),Qo=i=>i<.5?8*i*i*i*i:1-Math.pow(-2*i+2,4)/2,bv=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"];function hn(i){i&&(i.traverse(e=>{e.geometry?.dispose?.();for(let t of[].concat(e.material||[]))if(t){for(let n of bv)t[n]?.dispose?.();t.dispose?.()}}),i.clear())}var o={stage:null,side:null,popup:null,badge:null,renderer:null,canvas:null,scene:null,camera:null,controls:null,sun:null,skyLight:null,floor:null,group:null,marks:null,pcbGroup:null,printerGroup:null,asmGuideGroup:null,bench:null,props:null,rig:null,wireGroup:null,probe:null,cut:new nn,printCut:new nn(new R(0,0,-1),1e3),ray:new Ho,hidden:new Set,expanded:new Set,thumbCache:new Map,model:null,mode:0,span:100,center:new R,bounds:null,start:null,angle:0,jointValues:{},sweptJump:null,selected:"",down:null,points:[],busy:!1,grid:null,tool:"",float:"",measure:!1,explosion:0,explodeCurrent:0,section:!1,axis:0,flip:1,plane:0,transparent:!1,xrayEnclosure:!1,showGeoSpecOverlay:!1,showPassingKeepouts:!1,showPcb3d:!1,pcbSvgLayer:"mech",pcbZoom:1,edges:!0,style:0,spacing:-1,unit:0,up:2,draft:null,pending:!0,views:[],notes:[],spin:!1,stamp:0,keep:!1,modelStale:!1,camTween:null,cameraReady:!1,checks:{state:"loading"},checksAbort:null,issue:null,dampingTicks:0,elapsed:0,deskView:0,deskReady:!1,lampOn:!0,showTools:!0,study:null,showRig:!1,inside:!1,leadsOn:!1,runSpeed:1,repeat:!0,poseIndex:0,picked:null,checking:!1,probePts:[],setupPromise:null,probeDistance:"",buildView:"bed",printerId:"bambu_a1",printMat:"pla",layerH:.2,infillPct:20,printProgress:1,printPlaying:!1,printSpeed:1,printLastT:0,bedLayout:null,sliceReport:null,sliceLoading:!1,sliceError:null,sliceAbort:null,builtPrinterKey:"",zCarriageObj:null,gantryObj:null,headObj:null,nozzleRing:null,nozzleLight:null,hotTrail:null,travelLine:null,toolpathCache:null,toolpathKey:"",asmSteps:[],asmIndex:0,asmT:1,asmPlaying:!1,asmLastT:0,asmHold:0,asmDemoT:0,pcbGlbLoadedFor:"",pcbGlbError:null,_tellTimer:null},K={},ct=()=>{o.pending=!0},js=i=>+(i/(o.unit?25.4:1)).toFixed(o.unit?3:2),Zs=()=>o.unit?"in":"mm",In=i=>i.map(js).join(" \xD7 ")+" "+Zs(),ni=i=>+(i/(o.unit?25.4:1)).toFixed(o.unit?4:3)+" "+Zs(),uc=i=>(i<10?+i.toFixed(2):Math.round(i))+" mm\xB3",xi=i=>o.model?.parts.find(e=>e.id===i)?.name||i,Kr=(i,e)=>i+" "+e+(i===1?"":"s");function Ot(i,e=2700){clearTimeout(o._tellTimer);let t=z("#notice");t&&(t.textContent=i),e&&(o._tellTimer=setTimeout(()=>{z("#notice")&&(z("#notice").textContent="")},e))}async function hs(i){try{await navigator.clipboard.writeText(i),Ot("Copied to clipboard"),K.closePop?.()}catch{o.popup&&(o.popup.innerHTML="<textarea readonly>"+fe(i)+"</textarea>",z("#popup textarea")?.select())}}function ea(){return'<label class="field">Units<select id="unit"><option>Metric</option><option>Imperial</option></select></label>'}function ta(){z("#unit")&&(z("#unit").selectedIndex=o.unit,z("#unit").onchange=i=>{o.unit=i.target.selectedIndex,K.panel?.()})}var na=new R;function zn(i,e,t,n,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),h=Math.PI/4;na.copy(e),na[n]=0,na.normalize();let c=.5*a/(a+l),d=1-na.angleTo(i)/h;return Math.sign(na[t])===1?d*c:l/(a+l)+c+c*(1-d)}var dc=class i extends tn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let h=new R,c=new R,d=new R(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,_=u.length/6,x=new R,g=.5/a;for(let p=0,w=0;p<u.length;p+=3,w+=2)switch(h.fromArray(u,p),c.copy(h),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=d.x*Math.sign(h.x)+c.x*r,u[p+1]=d.y*Math.sign(h.y)+c.y*r,u[p+2]=d.z*Math.sign(h.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/_)){case 0:x.set(1,0,0),m[w+0]=zn(x,c,"z","y",r,n),m[w+1]=1-zn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),m[w+0]=1-zn(x,c,"z","y",r,n),m[w+1]=1-zn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),m[w+0]=1-zn(x,c,"x","z",r,e),m[w+1]=zn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),m[w+0]=1-zn(x,c,"x","z",r,e),m[w+1]=1-zn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),m[w+0]=1-zn(x,c,"x","y",r,e),m[w+1]=1-zn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),m[w+0]=zn(x,c,"x","y",r,e),m[w+1]=1-zn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ia=new R,Ks=new R,Rp=new De,Cp=new De,Pp=new De;function Yt(){if(!o.model)return[];if(Array.isArray(o.model.joints)&&o.model.joints.length)return o.model.joints;if(o.model.joint){let i=o.model.joint;return[{id:"yaw",name:i.name||"Joint",parent:null,type:"hinge",parts:i.moving||[],pivotMm:[0,0,0],axis:[0,0,1],limits:[-i.limit,i.limit],initial:0,damping:i.damping??.004,torque:i.torque??.03,unit:"deg"}]}return[]}function $s(){return Yt().length>0}function us(){o.jointValues={};for(let i of Yt())o.jointValues[i.id]=i.initial??0;o.angle=Yt()[0]?.initial??0,o.sweptJump=null}function du(){for(let i of Yt()){let e=o.jointValues[i.id]??i.initial??0;if(Math.abs(e-(i.initial??0))>1e-4)return!0}return Math.abs(o.angle)>1e-4}function fc(i,e){return i.type==="slide"?js(e)+" "+Zs():Number(e).toFixed(1)+"\xB0"}function Mv(i,e){let t=new De;if(ia.set(i.axis[0],i.axis[1],i.axis[2]).normalize(),i.type==="slide")return t.makeTranslation(ia.x*e,ia.y*e,ia.z*e);let n=e*Math.PI/180;return Ks.set(i.pivotMm[0],i.pivotMm[1],i.pivotMm[2]),Rp.makeTranslation(Ks.x,Ks.y,Ks.z),Cp.makeRotationAxis(ia,n),Pp.makeTranslation(-Ks.x,-Ks.y,-Ks.z),t.multiplyMatrices(Rp,Cp).multiply(Pp)}function fu(i,e){let t=new Map(i.map(a=>[a.id,a])),n=new Map,s=a=>{if(n.has(a))return n.get(a);let l=t.get(a),h=Number(e[a]??l.initial??0),c=Mv(l,h),d=l.parent?new De().multiplyMatrices(s(l.parent),c):c;return n.set(a,d),d},r=new Map;for(let a of i){let l=s(a.id);for(let h of a.parts)r.set(h,l)}return r}function pu(i,e,t=null){let n=Yt();if(!n.length){t?i.position.copy(t):i.position.set(0,0,0),i.quaternion.identity(),i.scale.set(1,1,1);return}let r=fu(n,o.jointValues).get(e);if(r){let a=new R,l=new Nt,h=new R;r.decompose(a,l,h),t&&a.add(t),i.position.copy(a),i.quaternion.copy(l),i.scale.copy(h)}else t?i.position.copy(t):i.position.set(0,0,0),i.quaternion.identity(),i.scale.set(1,1,1)}function Ip(i=!1){let e=Yt();if(!e.length)return"";let t=e.map(s=>{let r=o.jointValues[s.id]??s.initial??0,a=s.type==="slide"?.2:.5,l=fe(s.name),h=fc(s,r);return i?'<div class="joint-row"><div class="line"><span>'+l+'</span><b data-jval="'+fe(s.id)+'">'+fe(h)+'</b></div><input type="range" data-jslider="'+fe(s.id)+'" aria-label="'+l+'" aria-valuetext="'+fe(h)+'" min="'+s.limits[0]+'" max="'+s.limits[1]+'" step="'+a+'" value="'+r+'"></div>':'<div class="joint-row"><div class="line"><span>'+l+'</span><b data-jval="'+fe(s.id)+'">'+fe(h)+'</b></div><input type="range" data-jslider="'+fe(s.id)+'" aria-label="'+l+'" aria-valuetext="'+fe(h)+'" min="'+s.limits[0]+'" max="'+s.limits[1]+'" step="'+a+'" value="'+r+'"></div>'}).join(""),n=du()?'<button class="soft menu" id="resetJoints">Reset all joints</button>':"";return t+n}function Lp(){let i=Yt(),e=new Map(i.map(n=>[n.id,n]));document.querySelectorAll("[data-jslider]").forEach(n=>{n.oninput=s=>{let r=s.target.dataset.jslider,a=e.get(r);if(!a)return;let l=Number(s.target.value);o.start=null,o.elapsed=0,o.sweptJump=null,o.jointValues[r]=l,i[0]?.id===r&&(o.angle=l);let h=fc(a,l),c=document.querySelector('[data-jval="'+CSS.escape(r)+'"]');c&&(c.textContent=h),s.target.setAttribute("aria-valuetext",h),K.refresh?.(),K.bars?.()}});let t=document.querySelector("#resetJoints");t&&(t.onclick=()=>{us(),o.start=null,o.elapsed=0,o.badge&&(o.badge.textContent=""),K.refresh?.(),K.bars?.(),K.panel?.()})}var gc,Sv,yi;function Bp(){o.bench=new nt,o.props=new nt,o.bench.add(o.props),o.bench.visible=!1,yi=new Os(16769963,1,3,Math.PI*.33,.92,2),yi.position.set(-.97,.56,.92),yi.target.position.set(-.38,-.02,0),o.bench.add(yi,yi.target),o.scene.add(o.bench),o.rig=new nt,o.wireGroup=new nt,o.probe=new nt,o.rig.add(o.wireGroup,o.probe),o.rig.rotation.z=-Math.PI/2,o.rig.visible=!1,o.scene.add(o.rig)}function $e(){return o.mode===1&&o.showRig&&!!o.study}function vi(){yi&&(yi.visible=o.showTools&&o.lampOn,o.props.visible=o.showTools,gc&&gc.material.color.set(o.lampOn?16774094:8881532),yi.intensity=o.span*o.span*2.25,yi.distance=o.span*3.3,ct())}function kp(){if(o.deskReady)return;o.deskReady=!0;let i=143,e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296;function t(A,B,ee){let H=document.createElement("canvas");H.width=A,H.height=B,ee(H.getContext("2d"),A,B);let v=new Ds(H);return v.colorSpace=Rt,v.anisotropy=Math.min(o.renderer.capabilities.getMaxAnisotropy(),8),v}let n=t(2048,1024,(A,B,ee)=>{let H=A.createImageData(B,ee),v=H.data,y=Array.from({length:8192},()=>e()*2-1);for(let U=0;U<ee;U++)for(let G=0;G<B;G++){let te=Math.floor(U/128),Y=U+3*Math.sin(G*.006+te)+1.6*Math.sin(G*.011+U*.024)+6*Math.cos(.004*G+.023*U),ae=1+.048*(y[100+Math.floor(Y*3)]+y[100+Math.floor(Y)]*.7)+.021*Math.sin(Y*.38)+.035*Math.sin(Y*.093)+.042*(e()-.5)+.04*y[te]-(U%128===0?.12:0),ye=(U*B+G)*4;v[ye]=193*ae,v[ye+1]=136*ae,v[ye+2]=85*ae,v[ye+3]=255}A.putImageData(H,0,0)}),s=t(1800,1400,(A,B,ee)=>{A.fillStyle="#164e50",A.fillRect(0,0,B,ee);function H(v,y,U,G,te=.3,Y=1.8){A.strokeStyle="rgba(192,231,210,"+te+")",A.lineWidth=Y,A.beginPath(),A.moveTo(v,y),A.lineTo(U,G),A.stroke()}A.font="21px Consolas",A.fillStyle="#acd0bc",A.textAlign="center";for(let v=50;v<=1750;v+=50){H(v,50,v,1350,v%250===50?.53:.25);for(let y=0;y<5&&v<1750;y++)H(v+10*y,50,v+10*y,50+(y?9:19),.6);(v-50)%100===0&&A.fillText((v-50)/100,v,36)}for(let v=50;v<=1350;v+=50)H(50,v,1750,v,v%250===50?.53:.25),(v-50)%100===0&&A.fillText((v-50)/100,25,v+7);for(let v of[100,1700])for(let y of[100,1300])H(v-20,y,v+20,y,.95,3),H(v,y-20,v,y+20,.95,3),A.beginPath(),A.arc(v,y,13,0,Math.PI*2),A.stroke();for(let v of[50,1750])for(let y of[50,1350])H(v,y,v+(v===50?300:-300),y+(y===50?300:-300),.36);A.textAlign="left",A.font="21px Geist, sans-serif",A.fillText("B E N C H F O R M",55,1382),A.textAlign="right",A.font="18px Geist, sans-serif",A.fillText("CUTTING MAT    /    MODEL SPACE",1745,1382)}),r=10332078,a=2370354,l=13736530,h=14912318;function c(A,B,ee,H,v,y=o.props,U=0){let G=B.isMaterial?B:new Ut({color:B,roughness:U?.35:.63,metalness:U}),te=new Ye(A,G);return te.position.set(ee,H,v),te.castShadow=te.receiveShadow=!0,y.add(te),te}let d=(A,B,ee,H,v,y,U,G=0,te=o.props,Y=0)=>c(G?new dc(H,v,y,3,G):new tn(H,v,y),U,A,B,ee,te,Y),u=(A,B,ee,H,v,y,U=o.props,G=32,te=H,Y=0)=>{let Me=c(new ui(H,te,v,G),y,A,B,ee,U,Y);return Me.rotation.x=Math.PI/2,Me},f=(A,B,ee,H,v=o.props,y=ee,U=24,G=0)=>{let te=new R(...A),Y=new R(...B),Me=Y.clone().sub(te),ae=te.add(Y).multiplyScalar(.5),ye=c(new ui(y,ee,Me.length(),U),H,ae.x,ae.y,ae.z,v,G);return ye.quaternion.setFromUnitVectors(new R(0,1,0),Me.normalize()),ye},m=(A,B,ee,H=0)=>{let v=new nt;return o.props.add(v),v.position.set(A,B,ee),v.rotation.z=H,v};function _(A,B,ee,H,v,y,U=o.bench){let G=c(new Fn(H,v),new Ut({map:y,roughness:.77}),A,B,ee,U);return G.castShadow=!1,G}let x=t(256,256,A=>{let B=A.createRadialGradient(128,128,20,128,128,128);B.addColorStop(0,"#0009"),B.addColorStop(1,"#0000"),A.fillStyle=B,A.fillRect(0,0,256,256)});function g(A,B,ee,H,v,y=o.props){let U=c(new Fn(H,v),new mt({map:x,transparent:!0,depthWrite:!1,opacity:.68}),A,B,ee,y);return U.castShadow=U.receiveShadow=!1,U}let p=-.023,w=new Ut({map:n,roughness:.59});d(0,.04,-.088,3.65,2.08,.13,w,.027,o.bench),d(0,0,-.012,1.82,1.42,.022,1325625,.01,o.bench),_(0,0,-6e-4,1.8,1.4,s);for(let A of[-1.57,1.57]){for(let B of[-.79,.87])d(A,B,-.83,.115,.115,1.37,a,.009,o.bench,.22);d(A,.04,-.206,.122,1.78,.118,a,.009,o.bench),d(A,.04,-1.47,.125,1.78,.1,a,.01,o.bench)}d(0,.855,-.32,3.1,.09,.22,a,.008,o.bench),d(0,-.31,-.249,2.73,1.08,.19,5715231,.008,o.bench);for(let A of[-.69,.69]){d(A,-.865,-.248,1.36,.069,.169,w,.009,o.bench),d(A,-.923,-.24,.38,.032,.025,a,.006,o.bench,.3);for(let B of[-1,1])d(A+B*.16,-.906,-.24,.021,.05,.022,a,.003,o.bench)}d(0,0,-1.546,60,60,.04,3291198,0,o.bench),g(0,0,-1.524,6.1,3.6,o.bench);let E=t(1400,122,(A,B,ee)=>{let H=A.createLinearGradient(0,0,0,ee);H.addColorStop(0,"#909ca2"),H.addColorStop(.45,"#e3e5e4"),H.addColorStop(1,"#acb2b6"),A.fillStyle=H,A.fillRect(0,0,B,ee),A.fillStyle="#41484c",A.font="bold 19px Consolas",A.textAlign="center";for(let v=0;v<=130;v++){let y=30+v*10;A.fillRect(y,0,2,v%10===0?40:v%5===0?30:17),A.fillRect(y,ee-14,2,14),v%10||A.fillText(v/10,y,69)}}),b=m(-.11,-.85,p,.026);d(0,0,.008,1.42,.134,.016,r,.005,b,.35),_(0,0,.0162,1.41,.126,E,b),u(.67,0,.017,.017,.002,a,b);let P=m(1.285,.48,p,-.06);g(0,0,.001,1,.91,P),d(0,0,.025,.61,.59,.046,a,.021,P);for(let A of[-1,1])d(.294*A,0,.065,.024,.595,.114,4410194,.009,P),d(0,.284*A,.065,.61,.024,.114,4410194,.009,P);d(0,0,.066,.018,.57,.09,5594985,.005,P),d(0,0,.066,.57,.018,.09,5594985,.005,P);for(let A of[-1,1])for(let B of[-1,1])for(let ee=0;ee<4;ee++){let H=A*.143+(ee%2-.5)*.115,v=B*.143+(Math.floor(ee/2)-.5)*.113,y=A*B>0?l:r;if(B>0)u(H,v,.071,.046,.044,y,P,6,.046,.53).rotation.y=e(),u(H,v,.094,.021,.003,2565674,P);else{let U=c(new os(.031,.009,8,28),y,H,v,.059,P,.45);U.scale.z=.7,A<0&&u(H,v,.079,.017,.06,r,P,18,.017,.5)}}let C=m(1.23,-.364,p+.079,1.11),L=(A,B,ee,H,v=ee,y=0)=>f([A,0,0],[B,0,0],ee,H,C,v,32,y);g(-.16,0,-.078,.85,.21,C),L(-.53,-.5,.059,a,.079),L(-.5,-.155,.079,2502713),L(-.478,-.453,.081,h),L(-.17,-.1,.079,a,.046),L(-.106,-.054,.061,h),L(-.054,-.028,.044,a),L(-.028,.46,.017,r,.017,.6),L(.46,.51,.017,6450808,.004,.58);for(let A=0;A<12;A++){let B=A*Math.PI/6;d(-.305,.076*Math.cos(B),.076*Math.sin(B),.235,.011,.014,4805722,.004,C).rotation.x=B}let I=m(-1.172,-.346,p+.027,1.3);f([-.405,0,0],[.385,0,0],.027,15971898,I,.027,6),f([-.464,0,0],[-.402,0,0],.026,13133907,I),f([-.414,0,0],[-.366,0,0],.028,r,I,.028,16,.5),f([.385,0,0],[.465,0,0],.027,16043917,I,.006),f([.456,0,0],[.483,0,0],.009,2435114,I,.001);let M=-1.48,S=.64;g(M,S,p+.001,.66,.61),u(M,S,.014,.214,.074,a,o.props,56,.231,.29),u(M,S,.053,.156,.015,4410451),u(M+.085,S-.071,.067,.029,.021,l);let N=[M,S,.075],V=[-1.665,.79,.649],W=[-1.108,.656,1];for(let A of[-1,1]){let B=ee=>[ee[0],ee[1]+A*.034,ee[2]];f(B(N),B(V),.018,a),f(B(V),B(W),.018,a)}for(let A of[N,V,W]){let[B,ee,H]=A;f([B,ee-.061,H],[B,ee+.061,H],.044,a),f([B,ee-.065,H],[B,ee+.065,H],.021,l)}let j=m(...W);j.quaternion.setFromUnitVectors(new R(0,0,1),new R(-.46,.28,.84).normalize()),u(0,0,-.074,.084,.152,a,j,48,.084,.26),u(0,0,-.119,.088,.021,l,j),Sv=u(0,0,-.218,.09,.148,2699577,j,64,.202,.3),u(0,0,-.29,.206,.018,l,j,64),gc=u(0,0,-.301,.196,.008,16777215,j,64),gc.material=new mt({color:16774094}),yi.position.copy(new R(0,0,-.32).applyQuaternion(j.quaternion).add(j.position));let Q=4345947,$=5662064,oe=2699835,Z=14343381,ue=2391681,ge=15172414,Ie=12142645,We=new nt;o.bench.add(We);let ze=new nt,_t=new nt;We.add(ze,_t),We.userData={rear:ze,left:_t};let Ae=(A,B,ee,H,v,y,U,G=0)=>d(A,B,ee,H,v,y,U,G,ze),J=(A,B,ee,H,v,y,U,G=0)=>d(A,B,ee,H,v,y,U,G,_t),ie=(A,B,ee,H,v,y)=>{let U=_(A,B,ee,H,v,y,ze);return U.rotation.x=Math.PI/2,U},be=(A,B="#263238",ee="#f9e6bb")=>t(512,90,(H,v,y)=>{H.fillStyle=B,H.fillRect(0,0,v,y),H.fillStyle=ee,H.font="600 47px Geist, sans-serif",H.textAlign="center",H.fillText(A,v/2,61,480)});Ae(0,1.93,.78,8.54,.12,4.62,$),J(-4.22,-.42,.78,.12,4.7,4.62,Q);for(let A=-4;A<4.15;A+=.54)Ae(A,1.86,.75,.012,.012,4.55,4543582);for(let A of[-1.44,3.03])Ae(0,1.83,A,8.5,.1,.135,oe),J(-4.13,-.46,A,.1,4.7,.135,oe);let Ve=t(1024,1024,(A,B,ee)=>{A.fillStyle="#454d52",A.fillRect(0,0,B,ee);for(let H=0;H<25e3;H++)A.fillStyle=e()>.5?"#ffffff0a":"#00000010",A.fillRect(e()*B,e()*ee,2,2);A.strokeStyle="#343c41",A.lineWidth=3;for(let H=0;H<=1024;H+=128)A.beginPath(),A.moveTo(H,0),A.lineTo(H,1024),A.moveTo(0,H),A.lineTo(1024,H),A.stroke()});_(0,-1.98,-1.525,8.5,8,Ve,We);let Re=t(2048,1024,(A,B,ee)=>{A.fillStyle="#263239",A.fillRect(0,0,B,ee);for(let H=20;H<B;H+=40)for(let v=20;v<ee;v+=40)A.fillStyle="#58616a",A.beginPath(),A.arc(H,v+2,6,0,7),A.fill(),A.fillStyle="#10191f",A.beginPath(),A.arc(H,v,6,0,7),A.fill()});Ae(0,1.8,1.38,4.56,.1,2.31,w,.024),ie(0,1.747,1.38,4.43,2.18,Re),Ae(0,1.563,2.57,4.76,.55,.082,w,.014);let Qe=new mt({color:16772553});Ae(0,1.333,2.512,4.55,.038,.036,Qe);let Wt=new zi(16769461,1,3.5,2);Wt.position.set(0,.98,2.3),ze.add(Wt),We.userData.light=Wt;let D=(A,B)=>{f([A,1.74,B],[A,1.57,B],.014,r,ze),f([A,1.57,B],[A,1.57,B+.035],.014,r,ze)};function xt(A,B,ee,H,v,y=1.636,U=Math.PI*2){let G=c(new os(ee,H,8,32,U),v,A,y,B,ze,.34);return G.rotation.x=Math.PI/2,G}for(let A=0;A<5;A++){let B=-1.99+A*.241,ee=2.21,H=.88-A*.071;D(B,ee+.058),xt(B,ee,.065,.021,13160657),Ae(B,1.64,ee-H*.5,.075,.039,H-.09,12502988,.015),Ae(B,1.614,ee-H*.5,.036,.009,H-.24,8819611,.004);let v=xt(B,ee-H,.081-A*.005,.032,13160657,1.64,4.7);v.rotation.z=-.76}for(let A=0;A<2;A++){let B=-.72+.36*A,ee=1.97;for(let H of[-1,1])D(B+H*.061,ee+.032),f([B+H*.1,1.64,ee-.48],[B,1.64,ee],.046,A?ge:ue,ze,.032),f([B,1.64,ee],[B-H*.044,1.64,ee+.245],.051,r,ze,.015);f([B,1.58,ee],[B,1.69,ee],.058,12699855,ze)}Ae(1.49,1.605,1.95,1.2,.23,.065,1383714,.012);for(let A=0;A<6;A++){let B=.994+.197*A;u(B,1.602,2.12,.061,.31,A%2?ge:a,ze),u(B,1.602,2.248,.064,.048,A%2?a:ge,ze),u(B,1.602,1.68,.016,.58,r,ze)}D(.45,2.06),Ae(.45,1.64,1.79,.1,.08,.85,w,.02),Ae(.45,1.64,2.18,.44,.135,.15,9674148,.024),Ae(.64,1.64,2.18,.072,.17,.18,a,.01);for(let[A,B]of[[-1.88,ue],[-1.25,11355446],[1.67,14787396]]){D(A,1.114);for(let ee=0;ee<4;ee++)xt(A,.883,.19+.015*ee,.021,B,1.64-ee*.024);f([A+.21,1.6,.91],[A+.15,1.57,.492],.016,B,ze),u(A+.15,1.57,.46,.023,.086,a,ze)}for(let A=0;A<5;A++){let B=-.755+A*.407;Ae(B,1.59,.76,.382,.29,.25,A===3?ge:2388107,.019),Ae(B,1.588,.887,.335,.24,.01,1320235),ie(B,1.441,.77,.24,.05,be(["M2   /   6","M3   /   8","M3   /   12","INSERTS","WASHERS"][A],"#e0decf","#1f2a30"))}function Ge(A,B){Ae(A,1.079,-.84,B,.94,1.28,1976623,.025),Ae(A,1.05,-.147,B+.06,1.04,.091,w,.018);for(let ee=0;ee<5;ee++){let H=-.335-ee*.245;Ae(A,.592,H,B-.07,.044,.218,A<0?ue:Ie,.009),Ae(A,.558,H+.062,B-.15,.045,.037,r,.006),Ae(A-B*.33,.563,H-.025,.18,.015,.056,Z)}}Ge(-3.069,1.34),Ge(3.06,1.53),Ae(3.07,1.14,.291,1.22,.52,.73,12765638,.055);let Fe=t(512,336,(A,B,ee)=>{A.fillStyle="#102633",A.fillRect(0,0,B,ee),A.lineWidth=1,A.strokeStyle="#335362";for(let H=0;H<B;H+=32)A.beginPath(),A.moveTo(H,0),A.lineTo(H,ee),A.moveTo(0,H),A.lineTo(B,H),A.stroke();for(let H=0;H<2;H++){A.lineWidth=4,A.strokeStyle=H?"#94f2ec":"#f7be4f",A.beginPath();for(let v=0;v<B;v++)A.lineTo(v,105+H*140+48*Math.sin(v*.048+H*2));A.stroke()}A.fillStyle="#a9eeda",A.font="18px Consolas",A.fillText("CH1     CH2       5 ms/div",16,28)});Ae(2.91,.875,.307,.776,.04,.53,a,.014),ie(2.91,.852,.307,.73,.48,Fe);for(let A of[3.405,3.55])for(let B of[.17,.34,.51])f([A,.88,B],[A,.806,B],.049,B===.51?ue:a,ze);for(let A of[2.62,3.48])Ae(A,1.1,-.061,.16,.34,.08,a);for(let A=0;A<3;A++){let B=1.02+A*.606;Ae(-3.12,1.549,B,1.526,.56,.058,w,.012);for(let ee=0;ee<3;ee++){let H=-3.608+ee*.492;if(A===1){f([H,1.36,B+.237],[H,1.661,B+.237],.177,[ge,Z,ue][ee],ze);for(let v of[1.34,1.67])f([H,v,B+.237],[H,v+.026,B+.237],.211,a,ze),f([H,v-.012,B+.237],[H,v,B+.237],.064,r,ze)}else Ae(H,1.56,B+.224,.45,.45,.375,ee===2?5859956:3358278,.024),Ae(H,1.56,B+.404,.465,.46,.04,a,.009),ie(H,1.329,B+.237,.26,.06,be(["TOOLS","CABLES","PARTS"][ee],"#dfdfd6","#33414a"))}}let Te=t(660,830,(A,B,ee)=>{A.fillStyle="#1c4358",A.fillRect(0,0,B,ee),A.strokeStyle="#d0e8e6",A.lineWidth=3,A.strokeRect(25,25,610,780),A.fillStyle="#e3eeea",A.font="620 34px Geist, sans-serif",A.fillText("BENCHFORM   /   01",64,100),A.font="22px Geist, sans-serif",A.fillText("ROTARY STAGE     \u2022     ASSEMBLY",64,144);for(let H=0;H<4;H++){let v=260+H*105;for(let y of[0,18])A.beginPath(),A.ellipse(325,v+y,192,57,0,0,7),A.stroke();A.beginPath(),A.ellipse(325,v,85,27,0,0,7),A.stroke()}A.setLineDash([11,9]);for(let H of[180,325,470])A.beginPath(),A.moveTo(H,188),A.lineTo(H,702),A.stroke();A.fillText("MECHANICAL STUDY      REV. J",68,760)});Ae(3.08,1.809,1.827,1.32,.09,1.628,a,.02),ie(3.08,1.76,1.827,1.23,1.55,Te),J(-4.135,-.425,1.33,.054,3.58,2.54,oe),J(-4.095,-.425,1.33,.025,3.42,2.389,new mt({color:12441310}));for(let A of[-1.32,-.425,.47])J(-4.053,A,1.33,.078,.053,2.395,oe);J(-4.05,-.425,1.43,.078,3.42,.058,oe),J(-4.01,-.425,.095,.35,3.64,.08,w),o.bench.userData.room=We;let ht=m(-1.515,-.395,p);g(0,0,.001,.55,.47,ht),u(0,0,.129,.162,.25,14538439,ht,44,.121),u(0,0,.243,.169,.037,15854039,ht,48),u(0,0,.263,.146,.006,4272939,ht);for(let A=0;A<23;A++){let B=A*2.4,ee=1.22-A*.046,H=.246-A*.0035,v=c(new Bn(1,14,10),[5604186,7444580,4157782,10072946][A%4],0,0,0,ht),y=new R(Math.cos(B)*Math.sin(ee),Math.sin(B)*Math.sin(ee),Math.cos(ee));v.position.copy(y).multiplyScalar(H*.52),v.position.z+=.253,v.quaternion.setFromUnitVectors(new R(0,0,1),y),v.scale.set(.041,.046,H*.55)}vi()}async function Tv(){let i=await fetch("motion.bin");if(!i.ok)throw Error("Cannot load the assembly motion file.");let e=await i.arrayBuffer(),t=new DataView(e).getUint32(0,!0),n=t+4,s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=(a,l)=>new Float32Array(e,n+a,l);for(let a of s.parts){let l=new rt;l.setAttribute("position",new Dt(r(a.v,a.n),3)),l.setIndex(new Dt(new Uint32Array(e,n+a.f,a.count),1)),l.computeVertexNormals(),l.computeBoundingBox();let h=/^Shell|Head faceplate|Head head_(mic|back)|Fixed skirt/.test(a.name)?"#e2e6e5":/eye_rings|camera_ring/.test(a.name)?"#24292d":a.name==="Head display_pack"?"#23566c":a.c,c=new Ye(l,new Ut({color:h,roughness:.54,metalness:/race|M3|M2|Rod/.test(a.name)?.38:.04,side:qt}));c.name=a.name,c.matrixAutoUpdate=!1,c.castShadow=!0,c.receiveShadow=!/^Shell|Head faceplate|Fixed skirt/.test(a.name),a.object=c,a.keys=r(a.track,s.frames*16),a.outer=/^Shell|^Fixed skirt|^Head (faceplate|head_back|head_mic)|Body cover/.test(a.name),o.rig.add(c)}for(let[a,l]of s.wires.entries())l.points=r(l.pos,s.frames*l.n*3),l.obj=new Ls(new ui(l.r,l.r,1,7),new Ut({color:[3850662,15110456,4427244,13357281,15946809,4827274,15383096,9990109,2725571][a]}),l.n-1),l.obj.frustumCulled=!1,o.wireGroup.add(l.obj);o.study=s}async function xu(i){if(i&&!o.study){Ot("Loading Revision J\u2026",0);try{await(o.setupPromise??=Tv())}catch(e){Ot(e.message),o.setupPromise=null;return}Ot("")}o.mode===1&&(ds(),K.resetTrial(),o.showRig=i,o.elapsed=0,o.angle=0,o.start=null,o.spin=!1,o.tool="",o.poseIndex=0,o.selected="",o.checking=!1,Gt(),K.refresh?.(),K.fit?.(),K.bars?.(),K.panel?.(),Ct()&&ra())}var sa=new vt,wv=new R(0,1,0),pc=new R,mc=new R,Dp=new R,Np=new R,mu=new R,Ev=new De,Av=new De,gu=new R,Up=new R,_u=new Nt,Op=new Nt,Fp=new R,Rv=new R;function xn(i){if(Ct()){ii();return}if(!$e())return;let e=Math.max(0,Math.min(o.study.frames-1,i)),t=Math.floor(e),n=Math.min(o.study.frames-1,t+1),s=e-t;o.poseIndex=Math.round(e);for(let r of o.study.parts){let a=r.object;a.visible=!(o.inside&&r.outer),s<.001||t===n?a.matrix.fromArray(r.keys,t*16).transpose():(Ev.fromArray(r.keys,t*16).transpose().decompose(gu,_u,Fp),Av.fromArray(r.keys,n*16).transpose().decompose(Up,Op,Rv),gu.lerp(Up,s),_u.slerp(Op,s),a.matrix.compose(gu,_u,Fp)),a.matrixWorldNeedsUpdate=!0,a.material.emissive.set(o.picked===r?8405275:0)}if(o.wireGroup.visible=o.leadsOn,o.leadsOn)for(let r of o.study.wires){let a=t*r.n*3,l=n*r.n*3;for(let h=0;h<r.n-1;h++,a+=3,l+=3)pc.fromArray(r.points,a),mc.fromArray(r.points,a+3),s>=.001&&t!==n&&(Dp.fromArray(r.points,l),Np.fromArray(r.points,l+3),pc.lerp(Dp,s),mc.lerp(Np,s)),mu.subVectors(mc,pc),sa.position.lerpVectors(pc,mc,.5),sa.scale.set(1,mu.length()+.22,1),sa.quaternion.setFromUnitVectors(wv,mu.normalize()),sa.updateMatrix(),r.obj.setMatrixAt(h,sa.matrix);r.obj.instanceMatrix.needsUpdate=!0}if(z("#scrub")){let r=+((o.study.frames-1)/o.study.fps).toFixed(2);z("#scrub").value=o.poseIndex,z("#time").textContent=(e/o.study.fps).toFixed(2)+" / "+r+" s";let a=o.study.angles[t],l=o.study.angles[n],h=c=>a[c]+(l[c]-a[c])*s;z("#readout").textContent="Body "+h(0).toFixed(1)+"\xB0  \xB7  Head R "+h(1).toFixed(1)+"\xB0  P "+h(2).toFixed(1)+"\xB0  Y "+h(3).toFixed(1)+"\xB0",z("#motors")&&(z("#motors").innerHTML=[4,5,6,7,8,9].map((c,d)=>$t("Motor "+d,h(c).toFixed(2)+"\xB0")).join(""))}ct()}function zp(){let i=$e();o.rig.visible=i,o.group.visible=!i,o.stage.classList.toggle("study",i),i&&(o.rig.scale.setScalar(o.span/330),o.rig.position.copy(o.bench.position),o.rig.position.z+=67*o.span/330,xn(o.poseIndex)),z("#share").hidden=i,z("#history").hidden=i,z("#print").hidden=i,z("#reload").hidden=i,z("#test").hidden=o.mode===1||!$s()&&!o.model.hasStudy}function Gt(){hn(o.probe),o.probePts=[],o.probeDistance="",o.badge&&(o.badge.textContent="")}function _c(i){let e=o.canvas.getBoundingClientRect();o.ray.setFromCamera({x:2*(i.clientX-e.left)/e.width-1,y:1-2*(i.clientY-e.top)/e.height},o.camera);let t=o.ray.intersectObjects(o.study.parts.filter(n=>n.object.visible).map(n=>n.object),!1)[0];if(o.picked=o.study.parts.find(n=>n.object===t?.object),!o.picked){o.badge.textContent="",xn(o.poseIndex);return}if(o.checking){o.probePts.length===2&&Gt();let n=o.rig.worldToLocal(t.point.clone());o.probePts.push(n);let s=new Ye(new Bn(2.4,16,8),new mt({color:16758860,depthTest:!1}));if(s.position.copy(n),s.renderOrder=7,o.probe.add(s),o.probePts.length===2){let r=new ln(new rt().setFromPoints(o.probePts),new Vt({color:16766300,depthTest:!1}));r.renderOrder=6,o.probe.add(r),o.probeDistance="Mesh distance \u2248 "+o.probePts[0].distanceTo(o.probePts[1]).toFixed(2)+" mm"}o.badge.textContent=o.probeDistance||"Pick the second point"}else o.badge.textContent=o.picked.name+" \xB7 "+In(o.picked.object.geometry.boundingBox.getSize(new R).toArray());xn(o.poseIndex)}function Vp(){let i=z("#source");if(i.hidden=o.mode!==1,o.mode!==1)return;let e=o.model.joints?.length||(o.model.joint?1:0);i.innerHTML=(o.model.hasStudy?'<select id="subject" aria-label="Simulation model"><option value="rig">Reachy 120% \xB7 Rev J</option><option value="model">'+fe(o.model.title)+"</option></select>":"<span>"+fe(o.model.title)+"</span>")+"<small>"+($e()?"Recorded \xB7 "+o.study.frames+" poses":e?"MuJoCo \xB7 "+e+(e===1?" joint":" joints"):"MuJoCo \xB7 rigid body")+"</small>",z("#subject")&&(z("#subject").value=$e()?"rig":"model",z("#subject").onchange=t=>xu(t.target.value==="rig")),!(!$e()||Ct())&&(z("#bottom").innerHTML='<div class="row playback">'+it("restart","","Restart","","Restart")+it("play",o.start===null?"play":"pause",o.start===null?"Play motion":"Pause","","")+'<input id="scrub" aria-label="Motion frame" type="range" min="0" max="'+(o.study.frames-1)+'" value="'+o.poseIndex+'"><span id="time"></span><select id="rate" aria-label="Speed">'+[.25,.5,1,2].map(t=>'<option value="'+t+'" '+(t===o.runSpeed?"selected":"")+">"+t+"\xD7</option>").join("")+'</select></div><div class="row lower"><span id="readout"></span><button id="cutaway" class="'+(o.inside?"on":"")+'">Cutaway</button><button id="probe" class="'+(o.checking?"on":"")+'">Measure</button></div>',se("restart",()=>{o.start=null,o.elapsed=0,o.checking=!1,Gt(),o.spin=!1,xn(0),K.fit?.(),K.bars?.(),K.panel?.()}),se("play",()=>K.play?.()),se("cutaway",()=>{o.inside=!o.inside,o.leadsOn=o.inside,Gt(),o.picked=null,K.bars?.(),K.panel?.()}),se("probe",()=>{o.checking=!o.checking,o.start=null,Gt(),K.bars?.(),o.checking&&(o.badge.textContent="Pick two points \xB7 paused")}),z("#rate").onchange=t=>{o.runSpeed=+t.target.value,o.start!==null&&(o.start=performance.now()-o.elapsed/o.runSpeed)},z("#scrub").oninput=t=>{K.dismissGuide(),o.start=null,o.elapsed=+t.target.value*1e3/o.study.fps,Gt(),xn(+t.target.value),z("#play").innerHTML=kt("play"),z("#play").setAttribute("aria-label","Play motion")},xn(o.poseIndex))}function Hp(){o.side.innerHTML='<h3>Motion study</h3><p>Jump to a recorded pose</p><div class="segments"><button data-pose="0">Home</button><button data-pose="30">Left</button><button data-pose="60">Right</button><button data-pose="90">Tilt</button></div>'+Ht("loop","Loop playback",o.repeat)+Ht("wires","Cable paths",o.leadsOn)+Ht("spin","Orbit camera",o.spin)+Ht("props","Desk accessories",o.showTools)+Ht("lamp","Task lamp",o.lampOn)+'<hr><h3>Motor angles</h3><div id="motors"></div><p>Revision J \xB7 20 frames/s. Recorded CAD poses and routed cables. No live hardware, contact or load analysis.</p>',gt("[data-pose]","pose",i=>{K.dismissGuide(),o.start=null,o.checking=!1,Gt(),o.elapsed=+i*1e3/o.study.fps,xn(+i),K.bars?.()}),z("#loop").onchange=i=>o.repeat=i.target.checked,z("#wires").onchange=i=>{o.leadsOn=i.target.checked,xn(o.poseIndex)},z("#spin").onchange=i=>{o.spin=i.target.checked,o.stamp=0,ct()},z("#lamp").disabled=!o.showTools,z("#props").onchange=i=>{o.showTools=i.target.checked,z("#lamp").disabled=!o.showTools,vi()},z("#lamp").onchange=i=>{o.lampOn=i.target.checked,vi()},xn(o.poseIndex)}function Gp(){if(o.mode!==1||!o.bench?.userData?.room)return;let i=o.bench.userData.room;i.visible=o.deskView!==2,i.userData.rear.visible=o.camera.position.y<o.bench.position.y+o.span*1.8,i.userData.left.visible=o.camera.position.x>o.bench.position.x-o.span*4,i.userData.light.intensity=o.span*o.span*1.15,i.userData.light.distance=o.span*3.5}var nr=()=>Array(7).fill(0),Wp=["Body turn","Head roll","Head pitch","Head yaw","Forward","Side","Lift"],qp=[20,16,16,24,12,12,14],xc=[0,-1.027,1.027,-1.027,1.027,-1.027,1.027],Js=!0,un=0,la=.5,ca=.25,Qs="",si=!1,Pt,Ln=nr(),Mi,ir=!1,$r=0,Jr=0,er="",fs,Yp=(i,e)=>Math.max(-e,Math.min(e,i)),Ct=()=>$e()&&o.model.hasReachy&&Js,bi=(i,e)=>{let t=z(i);t&&(t.textContent=e)},oa=i=>Math.abs(i)<.05?"0.0":i.toFixed(1),jp=i=>{let e=i.split(" ")[0];return e==="Shell"||e==="Body"?"Body":e==="Fixed"||e==="Head"?e:e+i.slice(-1)},aa=new vt,yu=new R,vu=new R,bu=new R,Cv=new R(0,1,0);function ii(){if(!Ct())return;let i=Pt?.contacts[0],e=new Set(Pt?.contacts.flatMap(t=>[t.a,t.b])||[]);for(let t of o.study.parts){let n=t.object;n.visible=!(o.inside&&t.outer),Pt?n.matrix.fromArray(Pt.transforms[jp(t.name)]).transpose():n.matrix.identity(),n.matrixWorldNeedsUpdate=!0,n.material.emissive.set(e.has(t.name)?10955283:o.picked===t?6570018:0)}fs||(fs=new Ye(new Bn(2.8,20,12),new mt({color:16738376,transparent:!0,depthTest:!1})),fs.renderOrder=12,o.rig.add(fs)),fs.visible=!!i,i&&fs.position.fromArray(i.point),o.wireGroup.visible=o.leadsOn,o.leadsOn&&Pt&&o.study.wires.forEach((t,n)=>{let s=Pt.wires[n],r=s.points,a=t.name===Qs,l=e.has(t.name),h=t.obj.material;h.emissive.set(l?14691596:a?12085782:0),h.depthTest=!a,t.obj.renderOrder=a?10:0;for(let c=0;c<t.n-1;c++)vu.fromArray(r,c*3),bu.fromArray(r,c*3+3),yu.subVectors(bu,vu),aa.position.lerpVectors(vu,bu,.5),aa.scale.set(a?1.25:1,yu.length()+.2,a?1.25:1),aa.quaternion.setFromUnitVectors(Cv,yu.normalize()),aa.updateMatrix(),t.obj.setMatrixAt(c,aa.matrix);t.obj.instanceMatrix.needsUpdate=!0}),Qr(),ct()}function Qr(){let i=Pt?.contacts[0],e=Pt?.pose||nr(),t=z("#liveStatus");o.stage.setAttribute("aria-busy",String(ir));let n=z("#contactReport");if(n&&(n.hidden=!i,n.innerHTML=i?Pt.contacts.map(r=>"<div><b>"+fe(r.a)+" / "+fe(r.b)+"</b><br>"+r.point.map(a=>a.toFixed(1)).join(" \xB7 ")+" mm</div>").join(""):""),!t)return;t.className=i||er?"stop":Pt?"":"wait",t.textContent=er||(i?"Stopped \xB7 "+i.a+" / "+i.b:Pt?si?"Paused":ir?"Solving motion":"No contact at pose":"Building contact meshes\u2026");let s=Pt?.wires.reduce((r,a)=>r.tension>a.tension?r:a);bi("#peakLoad",s?.tension?s.name+" \xB7 "+s.tension.toFixed(2)+" N":"0.00 N"),bi("#reachRead","Body "+oa(e[0])+"\xB0   \xB7   Head R "+oa(e[1])+"\xB0  P "+oa(e[2])+"\xB0  Y "+oa(e[3])+"\xB0");for(let r=0;r<7;r++){let a=z("#axis"+r);if(!a)continue;let l=un===0?e[r]:Pt?.motors[r]??xc[r],h=un===0&&r>=4?" mm":"\xB0";(document.activeElement!==a||!ir)&&(a.value=un===0?Ln[r]:Mi?.[r]??l),a.style.setProperty("--level",(+a.value-Number(a.min))/(Number(a.max)-Number(a.min))*100+"%"),bi("#actual"+r,oa(l)+h),un===1&&bi("#effort"+r,((Pt?.torque[r]||0)*1e3).toFixed(1)+" mN\xB7m")}Pt?.wires.forEach((r,a)=>{bi("#load"+a,r.tension.toFixed(3)+" N");let l=z("#meter"+a);l&&(l.style.width=Math.min(100,r.tension*50)+"%"),r.name===Qs&&bi("#wireDetail",r.name+"   \xB7   "+r.length.toFixed(1)+" mm routed   /   "+r.rest.toFixed(1)+" mm rest")})}async function Su(){if(!Ct()||si||ir)return;ir=!0,er="",Qr();let i=$r;try{for(let e=0;e<120;e++){if(i!==$r||!Ct()||si)return;let t=Jr,n=performance.now(),s=await fetch("reachy",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pose:Pt?.pose||nr(),velocity:Pt?.velocity||nr(),target:Ln,motors:Mi,slack:la,stiffness:ca})}),r=await s.json();if(i!==$r||!Ct()||si)return;if(!s.ok){if(t!==Jr)continue;er=r.error||"Motion unavailable",Ln=Pt?.pose.slice()||nr(),Mi=void 0;return}if(Pt=r,Mi&&t===Jr&&(Ln=r.target.slice()),ii(),r.done&&t===Jr){r.contacts.length&&(Ln=r.pose.slice(),Mi=void 0,o.inside===!1&&o.leadsOn&&(o.inside=!0,K.bars(),ii()));return}await new Promise(a=>setTimeout(a,Math.max(0,40-(performance.now()-n)))),t!==Jr&&(e=0)}er="Motion did not settle"}catch(e){i===$r&&(er=e.message)}finally{i===$r&&(ir=!1,Qr())}}function tr(i,e){if(!Ct())return;let t=o.checking;o.checking=!1,Gt(),o.picked=null,si=!1,t&&K.bars(),Ln=i.map((n,s)=>Yp(n,qp[s])),Mi=e,Jr++,bi("#hold","Pause"),Su(),Qr()}function ds(){$r++,ir=!1,o.stage.removeAttribute("aria-busy"),fs&&(fs.visible=!1);for(let i of o.study?.wires||[])i.obj.material.depthTest=!0,i.obj.material.emissive.set(0),i.obj.renderOrder=0}function Tu(){ds(),Pt=null,er="",Ln=nr(),Mi=void 0,si=!1,o.picked=null,o.checking=!1,Gt(),K.bars(),bi("#hold","Pause"),ii(),Su()}function ra(){Ct()&&(un=0,Qs="",o.start=null,o.inside=!1,o.leadsOn=!0,o.tool=innerWidth>810?"rotate":"",o.deskView=1,o.checking=!1,Gt(),o.picked=null,K.fit(),K.bars(),K.panel(),Tu())}function Xp(i){ds(),K.resetTrial(),Js=i,o.start=null,o.elapsed=0,o.poseIndex=0,o.checking=!1,o.picked=null,Gt(),Ct()?ra():(o.inside=!1,o.leadsOn=!1,o.tool="",o.deskView=0,K.refresh(),K.fit(),K.bars(),K.panel())}function vc(i){if(i==="KeyR")Tu();else if(i==="Space")z("#hold")?.click();else if(i==="ArrowLeft"||i==="ArrowRight"){let e=Ln.slice();e[0]+=i==="ArrowLeft"?2:-2,tr(e)}}function Zp(i){let e=i.object.name;if(e.startsWith("Fixed"))return null;let t=e.match(/^(?:Rod|Lower|Upper|Horn|Ball|Pin) (\d)$/);return{name:e,part:jp(e),axis:t?Number(t[1])+1:0,pose:Pt?.pose.slice()||nr(),motors:Pt?.motors.slice()||xc.slice()}}function Kp(i,e,t,n){if(i.axis){let s=i.motors.slice();s[i.axis]+=Yp(-t*32,14),tr(i.pose,s)}else{let s=i.pose.slice();i.part==="Head"?(s[n?1:3]+=e*36,s[n?6:2]-=t*32):s[0]+=e*38,tr(s)}}function $p(){o.stage.classList.toggle("liveRig",!!Ct()),!(!$e()||!o.model.hasReachy)&&(z("#source small")?.remove(),z("#source").insertAdjacentHTML("beforeend",'<div id="modes"><button id="liveMode">Live</button><button id="replayMode">Replay</button></div>'),z("#liveMode").setAttribute("aria-pressed",String(Js)),z("#replayMode").setAttribute("aria-pressed",String(!Js)),se("liveMode",()=>{Js||Xp(!0)}),se("replayMode",()=>{Js&&Xp(!1)}),Js&&(z("#rotateHint").hidden=!0,z("#bottom").innerHTML=`<div class="liveInfo"><b id="liveStatus" role="status"></b><button id="peakLoad" title="Highest estimated cable tension"></button></div>
 <small id="reachRead"></small><div class="liveButtons"><button id="restart">Home</button><button id="hold">${si?"Resume":"Pause"}</button><i></i>
 <button id="cutaway" aria-pressed="${o.inside}">Cutaway</button><button id="leadView" aria-pressed="${o.leadsOn}">Cables</button><button id="probe" aria-pressed="${o.checking}">Measure</button></div>`,se("restart",Tu),se("hold",()=>{si=!si,ds(),si||Su(),K.bars(),ii()}),se("peakLoad",()=>{un=2,o.tool="rotate",K.bars(),K.panel()}),se("cutaway",()=>{o.inside=!o.inside,o.picked=null,Gt(),K.bars(),ii()}),se("leadView",()=>{o.leadsOn=!o.leadsOn,K.bars(),ii()}),se("probe",()=>{o.checking=!o.checking,Gt(),o.checking&&(si=!0,ds(),o.badge.textContent="Select two points on the robot"),K.bars(),ii()}),Qr()))}function Mu(i,e,t,n,s,r=".1"){return`<label class="reachSlider"><span>${e}</span><output id="actual${i}"></output>
 <input type="range" aria-label="${e}" id="axis${i}" min="${t}" max="${n}" value="${s}" step="${r}"></label>`}function yc(){let i=["Pose","Motors","Cables"];o.side.innerHTML=`<div class="liveTitle"><strong>Reachy</strong><small>REV J</small><button id="closeLive" aria-label="Close motion panel">\xD7</button></div>
 <div class="liveTabs">${i.map((t,n)=>`<button data-live="${n}" aria-pressed="${un===n}">${t}</button>`).join("")}</div>
 <div id="contactReport" hidden></div><div id="liveDetail"></div>`;let e=z("#liveDetail");if(se("closeLive",()=>K.openTool("rotate")),gt("[data-live]","live",t=>{un=+t,Qs="",yc(),ii()}),un<2)e.innerHTML=Wp.map((t,n)=>{let s=un&&n?30:qp[n];return(n===1||!un&&n===4?"<hr>":"")+Mu(n,un&&n?"M"+(n-1):t,-s,s,un?Pt?.motors[n]??xc[n]:Ln[n])+(un?`<small id="effort${n}"></small>`:"")}).join("")+(un?"<p>Signed cable load at each drive. Drag a horn or rod vertically in Cutaway. Infeasible poses stop the move.</p>":"<p>Drag the head to turn and nod. Shift-drag to roll and lift. Drag the body to turn the base.</p>"),Wp.forEach((t,n)=>z("#axis"+n).oninput=s=>{if(un===0){let r=Ln.slice();r[n]=+s.target.value,tr(r)}else{let r=(Mi||Pt?.motors||xc).slice();r[n]=+s.target.value,tr(Ln,r)}});else{e.innerHTML='<div class="wireList">'+o.study.wires.map((n,s)=>`<button data-wire="${s}" aria-pressed="${n.name===Qs}"><span>${fe(n.name)}</span><span class="track"><i id="meter${s}"></i></span><b id="load${s}"></b></button>`).join("")+'</div><small id="wireDetail">Select a lead to trace its path \xB7 bars to 2 N</small><hr>'+Mu(7,"Added slack",0,6,la)+Mu(8,"Axial stiffness",0,2,ca,".05")+"<p>Assumed spring properties for all nine leads. Only stretched leads pull. Forces are estimates.</p>",gt("[data-wire]","wire",n=>{let s=o.study.wires[+n].name;Qs=Qs===s?"":s,o.leadsOn=!0,o.inside=!0,yc(),K.bars(),ii()});let t=()=>{z("#axis7").style.setProperty("--level",la/6*100+"%"),z("#axis8").style.setProperty("--level",ca/2*100+"%"),bi("#actual7",la.toFixed(1)+" mm"),bi("#actual8",ca.toFixed(2)+" N/mm")};z("#axis7").oninput=n=>{la=+n.target.value,t(),tr(Ln,Mi)},z("#axis8").oninput=n=>{ca=+n.target.value,t(),tr(Ln,Mi)},t()}e.insertAdjacentHTML("beforeend",'<details><summary>Workshop</summary><label><input id="props" type="checkbox"> Desk accessories</label><label><input id="lamp" type="checkbox"> Task lamp</label><p>Simulation only \xB7 no hardware connected</p></details>'),z("#props").checked=o.showTools,z("#lamp").checked=o.lampOn,z("#props").onchange=t=>{o.showTools=t.target.checked,vi()},z("#lamp").onchange=t=>{o.lampOn=t.target.checked,vi()},Qr()}var Jp={type:"change"},Eu={type:"start"},em={type:"end"},bc=new hi,Qp=new nn,Pv=Math.cos(70*Vs.DEG2RAD),Jt=new R,Tn=2*Math.PI,bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wu=1e-6,Mc=class extends Wo{constructor(e,t=null){super(e,t),this.state=bt.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:as.ROTATE,MIDDLE:as.DOLLY,RIGHT:as.PAN},this.touches={ONE:ls.ROTATE,TWO:ls.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Nt,this._lastTargetPosition=new R,this._quat=new Nt().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kr,this._sphericalDelta=new kr,this._scale=1,this._panOffset=new R,this._rotateStart=new Ue,this._rotateEnd=new Ue,this._rotateDelta=new Ue,this._panStart=new Ue,this._panEnd=new Ue,this._panDelta=new Ue,this._dollyStart=new Ue,this._dollyEnd=new Ue,this._dollyDelta=new Ue,this._dollyDirection=new R,this._mouse=new Ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lv.bind(this),this._onPointerDown=Iv.bind(this),this._onPointerUp=Dv.bind(this),this._onContextMenu=zv.bind(this),this._onMouseWheel=Ov.bind(this),this._onKeyDown=Fv.bind(this),this._onTouchStart=Bv.bind(this),this._onTouchMove=kv.bind(this),this._onMouseDown=Nv.bind(this),this._onMouseMove=Uv.bind(this),this._interceptControlDown=Vv.bind(this),this._interceptControlUp=Hv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jp),this.update(),this.state=bt.NONE}update(e=null){let t=this.object.position;Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Tn:n>Math.PI&&(n-=Tn),s<-Math.PI?s+=Tn:s>Math.PI&&(s-=Tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=Jt.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),a=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(bc.origin.copy(this.object.position),bc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bc.direction))<Pv?this.object.lookAt(this.target):(Qp.setFromNormalAndCoplanarPoint(this.object.up,this.target),bc.intersectPlane(Qp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wu||this._lastTargetPosition.distanceToSquared(this.target)>wu?(this.dispatchEvent(Jp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){this.screenSpacePanning===!0?Jt.setFromMatrixColumn(t,1):(Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt)),Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Jt.copy(s).sub(this.target);let r=Jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Iv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Lv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Dv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(em),this.state=bt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Nv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case as.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=bt.DOLLY;break;case as.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=bt.ROTATE}break;case as.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=bt.PAN}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(Eu)}function Uv(i){switch(this.state){case bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ov(i){this.enabled===!1||this.enableZoom===!1||this.state!==bt.NONE||(i.preventDefault(),this.dispatchEvent(Eu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(em))}function Fv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Bv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ls.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=bt.TOUCH_ROTATE;break;case ls.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=bt.TOUCH_PAN;break;default:this.state=bt.NONE}break;case 2:switch(this.touches.TWO){case ls.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=bt.TOUCH_DOLLY_PAN;break;case ls.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=bt.TOUCH_DOLLY_ROTATE;break;default:this.state=bt.NONE}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(Eu)}function kv(i){switch(this._trackPointer(i),this.state){case bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=bt.NONE}}function zv(i){this.enabled!==!1&&i.preventDefault()}function Vv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Hv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Au(i,e){if(e===zh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xr||e===$o){let t=i.getIndex();if(t===null){let a=[],l=i.getAttribute("position");if(l!==void 0){for(let h=0;h<l.count;h++)a.push(h);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Xr)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Sc=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Nu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new ju(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Hi.extractUrlBase(e);a=Hi.resolveURL(c,this.path)}else a=Hi.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},h=new Br(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(e,function(c){try{r.parse(c,a,function(d){t(d),r.manager.itemEnd(e)},l)}catch(d){l(d)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},l={},h=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(h.decode(new Uint8Array(e,0,4))===rm){try{a[Je.KHR_BINARY_GLTF]=new Zu(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(h.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new nd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let u=this.pluginCallbacks[d](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){let u=r.extensionsUsed[d],f=r.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:a[u]=new Lu;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ku(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[u]=new $u;break;case Je.KHR_MESH_QUANTIZATION:a[u]=new Ju;break;default:f.indexOf(u)>=0&&l[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Gv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Iu=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,h=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,d=new Oe(16777215);h.color!==void 0&&d.setRGB(h.color[0],h.color[1],h.color[2],rn);let u=h.range!==void 0?h.range:0;switch(h.type){case"directional":c=new Fs(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zi(d),c.distance=u;break;case"spot":c=new Os(d),c.distance=u,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,c.angle=h.spot.outerConeAngle,c.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return c.position.set(0,0,0),Si(c,h),h.intensity!==void 0&&(c.intensity=h.intensity),c.name=t.createUniqueName(h.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(h){return n._getNodeRef(t.cache,l,h)})}},Lu=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return mt}extendParams(e,t,n){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],rn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(s)}},Du=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Nu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let l=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(l,l)}return Promise.all(r)}},Uu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ou=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Fu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let l=a.sheenColorFactor;t.sheenColor.setRGB(l[0],l[1],l[2],rn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Rt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},ku=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let l=a.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(l[0],l[1],l[2],rn),Promise.all(r)}},zu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let l=a.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(l[0],l[1],l[2],rn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Rt)),Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Gu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Xu=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],h=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(h=c)}return n.loadTextureImage(e,a.source,h)}},qu=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],h=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(h=c)}return n.loadTextureImage(e,a.source,h)}},Yu=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let h=s.byteOffset||0,c=s.byteLength||0,d=s.count,u=s.byteStride,f=new Uint8Array(l,h,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,u,f,s.mode,s.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(d*u);return a.decodeGltfBuffer(new Uint8Array(m),d,u,f,s.mode,s.filter),m})})}else return null}},ju=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],h={};for(let c in a)l.push(this.parser.getDependency("accessor",a[c]).then(d=>(h[c]=d,h[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let d=c.pop(),u=d.isGroup?d.children:[d],f=c[0].count,m=[];for(let _ of u){let x=new De,g=new R,p=new Nt,w=new R(1,1,1),E=new Ls(_.geometry,_.material,f);for(let b=0;b<f;b++)h.TRANSLATION&&g.fromBufferAttribute(h.TRANSLATION,b),h.ROTATION&&p.fromBufferAttribute(h.ROTATION,b),h.SCALE&&w.fromBufferAttribute(h.SCALE,b),E.setMatrixAt(b,x.compose(g,p,w));for(let b in h)if(b==="_COLOR_0"){let P=h[b];E.instanceColor=new rs(P.array,P.itemSize,P.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&_.geometry.setAttribute(b,h[b]);vt.prototype.copy.call(E,_),this.parser.assignFinalMaterial(E),m.push(E)}return d.isGroup?(d.clear(),d.add(...m),d):m[0]}))}},rm="glTF",ha=12,tm={JSON:1313821514,BIN:5130562},Zu=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ha),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ha,r=new DataView(e,ha),a=0;for(;a<s;){let l=r.getUint32(a,!0);a+=4;let h=r.getUint32(a,!0);if(a+=4,h===tm.JSON){let c=new Uint8Array(e,ha+a,l);this.content=n.decode(c)}else if(h===tm.BIN){let c=ha+a;this.body=e.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ku=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},h={},c={};for(let d in a){let u=ed[d]||d.toLowerCase();l[u]=a[d]}for(let d in e.attributes){let u=ed[d]||d.toLowerCase();if(a[d]!==void 0){let f=n.accessors[e.attributes[d]],m=eo[f.componentType];c[u]=m.name,h[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(u,f){s.decodeDracoFile(d,function(m){for(let _ in m.attributes){let x=m.attributes[_],g=h[_];g!==void 0&&(x.normalized=g)}u(m)},l,c,rn,f)})})}},$u=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ju=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},Tc=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=l*2,c=l*3,d=s-t,u=(n-t)/d,f=u*u,m=f*u,_=e*c,x=_-c,g=-2*m+3*f,p=m-f,w=1-g,E=p-f+u;for(let b=0;b!==l;b++){let P=a[x+b+l],C=a[x+b+h]*d,L=a[_+b+l],I=a[_+b]*d;r[b]=w*P+E*C+g*L+p*I}return r}},Wv=new Nt,Qu=class extends Tc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Wv.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},eo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},nm={9728:sn,9729:mn,9984:Ml,9985:zr,9986:zs,9987:ei},im={33071:ai,33648:wr,10497:ss},Ru={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ed={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Xv={CUBICSPLINE:void 0,LINEAR:Ps,STEP:Cs},Cu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function qv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),i.DefaultMaterial}function sr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Yv(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,d=e.length;c<d;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],l=[],h=[];for(let c=0,d=e.length;c<d;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;l.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;h.push(f)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(h)]).then(function(c){let d=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function jv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Zv(i){let e,t=i.extensions&&i.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pu(t.attributes):e=i.indices+":"+Pu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Pu(i.targets[n]);return e}function Pu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function td(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Kv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $v=new De,nd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Gv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let h=l.match(/Version\/(\d+)/);s=n&&h?parseInt(h[1],10):-1,r=l.indexOf("Firefox")>-1,a=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Bo(this.options.manager):this.textureLoader=new Vo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Br(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return sr(r,l,s),Si(l,s),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(l)})).then(function(){for(let h of l.scenes)h.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let l=0,h=a.length;l<h;l++)e[a[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,l)=>{let h=this.associations.get(a);h!=null&&this.associations.set(l,h);for(let[c,d]of a.children.entries())r(d,l.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Hi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ru[s.type],l=eo[s.componentType],h=s.normalized===!0,c=new l(s.count*a);return Promise.resolve(new Dt(c,a,h))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let l=a[0],h=Ru[s.type],c=eo[s.componentType],d=c.BYTES_PER_ELEMENT,u=d*h,f=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0,x,g;if(m&&m!==u){let p=Math.floor(f/m),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,E=t.cache.get(w);E||(x=new c(l,p*m,s.count*m/d),E=new Lr(x,m/d),t.cache.add(w,E)),g=new Dr(E,h,f%m/d,_)}else l===null?x=new c(s.count*h):x=new c(l,f,s.count*h),g=new Dt(x,h,_);if(s.sparse!==void 0){let p=Ru.SCALAR,w=eo[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,P=new w(a[1],E,s.sparse.count*p),C=new c(a[2],b,s.sparse.count*h);l!==null&&(g=new Dt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let L=0,I=P.length;L<I;L++){let M=P[L];if(g.setX(M,C[L*h]),h>=2&&g.setY(M,C[L*h+1]),h>=3&&g.setZ(M,C[L*h+2]),h>=4&&g.setW(M,C[L*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=_}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],l=this.textureLoader;if(a.uri){let h=n.manager.getHandler(a.uri);h!==null&&(l=h)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],l=r.images[t],h=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[h])return this.textureCache[h];let c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||l.name||"",d.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(d.name=l.uri);let f=(r.samplers||{})[a.sampler]||{};return d.magFilter=nm[f.magFilter]||mn,d.minFilter=nm[f.minFilter]||ei,d.wrapS=im[f.wrapS]||ss,d.wrapT=im[f.wrapT]||ss,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==sn&&d.minFilter!==mn,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[h]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],l=self.URL||self.webkitURL,h=a.uri||"",c=!1;if(a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return h=l.createObjectURL(f),h});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let d=Promise.resolve(h).then(function(u){return new Promise(function(f,m){let _=f;t.isImageBitmapLoader===!0&&(_=function(x){let g=new jt(x);g.needsUpdate=!0,f(g)}),t.load(Hi.resolveURL(u,r.path),_,void 0,m)})}).then(function(u){return c===!0&&l.revokeObjectURL(h),Si(u,a),u.userData.mimeType=a.mimeType||Kv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let h=r.associations.get(a);a=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),r.associations.set(a,h)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,h=this.cache.get(l);h||(h=new Or,gn.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(l,h)),n=h}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,h=this.cache.get(l);h||(h=new Vt,gn.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(l,h)),n=h}if(s||r||a){let l="ClonedMaterial:"+n.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let h=this.cache.get(l);h||(h=n.clone(),r&&(h.vertexColors=!0),a&&(h.flatShading=!0),s&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(l,h),this.associations.set(h,this.associations.get(n))),n=h}e.material=n}getMaterialType(){return Ut}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,l={},h=r.extensions||{},c=[];if(h[Je.KHR_MATERIALS_UNLIT]){let u=s[Je.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(l,r,t))}else{let u=r.pbrMetallicRoughness||{};if(l.color=new Oe(1,1,1),l.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],rn),l.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",u.baseColorTexture,Rt)),l.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,l.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=qt);let d=r.alphaMode||Cu.OPAQUE;if(d===Cu.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,d===Cu.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==mt&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;l.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==mt&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==mt){let u=r.emissiveFactor;l.emissive=new Oe().setRGB(u[0],u[1],u[2],rn)}return r.emissiveTexture!==void 0&&a!==mt&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(c).then(function(){let u=new a(l);return r.name&&(u.name=r.name),Si(u,r),t.associations.set(u,{materials:e}),r.extensions&&sr(s,u,r),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(l){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(h){return sm(h,l,t)})}let a=[];for(let l=0,h=e.length;l<h;l++){let c=e[l],d=Zv(c),u=s[d];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=sm(new rt,c,t),s[d]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,l=[];for(let h=0,c=a.length;h<c;h++){let d=a[h].material===void 0?qv(this.cache):this.getDependency("material",a[h].material);l.push(d)}return l.push(t.loadGeometries(a)),Promise.all(l).then(function(h){let c=h.slice(0,h.length-1),d=h[h.length-1],u=[];for(let m=0,_=d.length;m<_;m++){let x=d[m],g=a[m],p,w=c[m];if(g.mode===Vn.TRIANGLES||g.mode===Vn.TRIANGLE_STRIP||g.mode===Vn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Ao(x,w):new Ye(x,w),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Vn.TRIANGLE_STRIP?p.geometry=Au(p.geometry,$o):g.mode===Vn.TRIANGLE_FAN&&(p.geometry=Au(p.geometry,Xr));else if(g.mode===Vn.LINES)p=new Cn(x,w);else if(g.mode===Vn.LINE_STRIP)p=new ln(x,w);else if(g.mode===Vn.LINE_LOOP)p=new Po(x,w);else if(g.mode===Vn.POINTS)p=new Io(x,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&jv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Si(p,r),g.extensions&&sr(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let m=0,_=u.length;m<_;m++)t.associations.set(u[m],{meshes:e,primitives:m});if(u.length===1)return r.extensions&&sr(s,u[0],r),u[0];let f=new nt;r.extensions&&sr(s,f,r),t.associations.set(f,{meshes:e});for(let m=0,_=u.length;m<_;m++)f.add(u[m]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new en(Vs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Vi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,l=[],h=[];for(let c=0,d=a.length;c<d;c++){let u=a[c];if(u){l.push(u);let f=new De;r!==null&&f.fromArray(r.array,c*16),h.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Co(l,h)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],l=[],h=[],c=[],d=[];for(let u=0,f=s.channels.length;u<f;u++){let m=s.channels[u],_=s.samplers[m.sampler],x=m.target,g=x.node,p=s.parameters!==void 0?s.parameters[_.input]:_.input,w=s.parameters!==void 0?s.parameters[_.output]:_.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",p)),h.push(this.getDependency("accessor",w)),c.push(_),d.push(x))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(h),Promise.all(c),Promise.all(d)]).then(function(u){let f=u[0],m=u[1],_=u[2],x=u[3],g=u[4],p=[];for(let E=0,b=f.length;E<b;E++){let P=f[E],C=m[E],L=_[E],I=x[E],M=g[E];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();let S=n._createAnimationTracks(P,C,L,I,M);if(S)for(let N=0;N<S.length;N++)p.push(S[N])}let w=new Fo(r,void 0,p);return Si(w,s),w})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let h=0,c=s.weights.length;h<c;h++)l.morphTargetInfluences[h]=s.weights[h]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],l=s.children||[];for(let c=0,d=l.length;c<d;c++)a.push(n.getDependency("node",l[c]));let h=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),h]).then(function(c){let d=c[0],u=c[1],f=c[2];f!==null&&d.traverse(function(m){m.isSkinnedMesh&&m.bind(f,$v)});for(let m=0,_=u.length;m<_;m++)d.add(u[m]);return d})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",l=[],h=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return h&&l.push(h),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let d;if(r.isBone===!0?d=new Nr:c.length>1?d=new nt:c.length===1?d=c[0]:d=new vt,d!==c[0])for(let u=0,f=c.length;u<f;u++)d.add(c[u]);if(r.name&&(d.userData.name=r.name,d.name=a),Si(d,r),r.extensions&&sr(n,d,r),r.matrix!==void 0){let u=new De;u.fromArray(r.matrix),d.applyMatrix4(u)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);if(!s.associations.has(d))s.associations.set(d,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(d);s.associations.set(d,{...u})}return s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new nt;n.name&&(r.name=s.createUniqueName(n.name)),Si(r,n),n.extensions&&sr(t,r,n);let a=n.nodes||[],l=[];for(let h=0,c=a.length;h<c;h++)l.push(s.getDependency("node",a[h]));return Promise.all(l).then(function(h){for(let d=0,u=h.length;d<u;d++)r.add(h[d]);let c=d=>{let u=new Map;for(let[f,m]of s.associations)(f instanceof gn||f instanceof jt)&&u.set(f,m);return d.traverse(f=>{let m=s.associations.get(f);m!=null&&u.set(f,m)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],l=e.name?e.name:e.uuid,h=[];ps[r.path]===ps.weights?e.traverse(function(f){f.morphTargetInfluences&&h.push(f.name?f.name:f.uuid)}):h.push(l);let c;switch(ps[r.path]){case ps.weights:c=di;break;case ps.rotation:c=fi;break;case ps.translation:case ps.scale:c=pi;break;default:switch(n.itemSize){case 1:c=di;break;case 2:case 3:default:c=pi;break}break}let d=s.interpolation!==void 0?Xv[s.interpolation]:Ps,u=this._getArrayFromAccessor(n);for(let f=0,m=h.length;f<m;f++){let _=new c(h[f]+"."+ps[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=td(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof fi?Qu:Tc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Jv(i,e,t){let n=e.attributes,s=new Bt;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],h=l.min,c=l.max;if(h!==void 0&&c!==void 0){if(s.set(new R(h[0],h[1],h[2]),new R(c[0],c[1],c[2])),l.normalized){let d=td(eo[l.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new R,h=new R;for(let c=0,d=r.length;c<d;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],m=f.min,_=f.max;if(m!==void 0&&_!==void 0){if(h.setX(Math.max(Math.abs(m[0]),Math.abs(_[0]))),h.setY(Math.max(Math.abs(m[1]),Math.abs(_[1]))),h.setZ(Math.max(Math.abs(m[2]),Math.abs(_[2]))),f.normalized){let x=td(eo[f.componentType]);h.multiplyScalar(x)}l.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}i.boundingBox=s;let a=new bn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function sm(i,e,t){let n=e.attributes,s=[];function r(a,l){return t.getDependency("accessor",a).then(function(h){i.setAttribute(l,h)})}for(let a in n){let l=ed[a]||a.toLowerCase();l in i.attributes||s.push(r(n[a],l))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});s.push(a)}return tt.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Si(i,e),Jv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Yv(i,e.targets,t):i})}var Qv=new Sc;function id(){return!!(o.model?.hasPcb||o.model?.pcbFactsPresent)}function eb(i){let e=i?.boardOutlineMm||[50,30],t=Math.max(1,Number(e[0])||50),n=Math.max(1,Number(e[1])||30),s=Math.max(t,n)*.16,r=-t/2-s,a=-n/2-s,l=t+s*2,h=n+s*2,c=Math.max(t,n)>80?10:5,d=[];for(let _=Math.ceil(-t/2/c)*c;_<=t/2;_+=c)d.push(`<line x1="${_}" y1="${-n/2}" x2="${_}" y2="${n/2}" stroke="#ffffff14" stroke-width="0.2"/>`);for(let _=Math.ceil(-n/2/c)*c;_<=n/2;_+=c)d.push(`<line x1="${-t/2}" y1="${-_}" x2="${t/2}" y2="${-_}" stroke="#ffffff14" stroke-width="0.2"/>`);let u=(i?.mountingHolesMm||[]).map(([_,x])=>`<g><circle cx="${_}" cy="${-x}" r="1.45" fill="#0c0c0c" stroke="#d8b96a" stroke-width="0.45"/><title>Hole (${_}, ${x}) mm</title></g>`).join(""),f=(i?.components||[]).map(_=>{let x=Number(_.centerMm?.[0]??0),g=Number(_.centerMm?.[1]??0),p=Math.max(1.2,Number(_.sizeMm?.[0]??2)),w=Math.max(1.2,Number(_.sizeMm?.[1]??2)),E=x-p/2,b=-g-w/2;return`<g><rect x="${E}" y="${b}" width="${p}" height="${w}" rx="0.4" fill="#53351e" stroke="#ffab6b" stroke-width="0.35"/><text x="${x}" y="${-g+.7}" fill="#fff3e7" font-size="${Math.min(2.3,Math.max(1.2,p*.35))}" text-anchor="middle" font-family="Geist,sans-serif">${fe(_.name)}</text><title>${fe(_.name)} \xB7 ${p}\xD7${w}\xD7${_.sizeMm?.[2]??1.5} mm (${fe(_.layer||"top")})</title></g>`}).join(""),m=(i?.keepOutsMm||[]).map(_=>{if(!Array.isArray(_.bounds)||_.bounds.length!==2)return"";let[x,g]=_.bounds,p=Number(x[0]),w=Number(x[1]),E=Number(g[0]),b=Number(g[1]),P=E-p,C=b-w;return P>0&&C>0?`<g><rect x="${p}" y="${-b}" width="${P}" height="${C}" fill="#ff6b5b24" stroke="#ff8f75" stroke-width="0.4" stroke-dasharray="1.4 0.8"/><title>Keep-out: ${fe(_.name||"zone")} [${x.join(", ")}]..[${g.join(", ")}]</title></g>`:""}).join("");return`<svg viewBox="${r} ${a} ${l} ${h}" width="100%" height="100%" role="img" aria-label="2D PCB mechanical layout (${t} by ${n} mm)"><rect x="${-t/2}" y="${-n/2}" width="${t}" height="${n}" rx="1.2" fill="#174d33" stroke="#5cc48c" stroke-width="0.6"/>`+d.join("")+m+f+u+`<text x="${-t/2}" y="${n/2+s*.55}" fill="#b5b4b1" font-size="${Math.max(1.8,Math.min(3.2,n*.09))}" font-family="Consolas,monospace">${t} \xD7 ${n} mm \xB7 T=${i?.thicknessMm??1.6} mm</text></svg>`}function am(i,e){let t=e?.placement||o.model?.pcbPlacement,n=t?.originMm||[0,0,0],s=t?.rotationDeg||[0,0,0];i.position.set(n[0],n[1],n[2]),i.rotation.set(s[0]*Math.PI/180,s[1]*Math.PI/180,s[2]*Math.PI/180,"XYZ")}function om(i){let e=new nt,[t,n]=i?.boardOutlineMm||[50,30],s=Number(i?.thicknessMm||1.6),r=new Ye(new tn(t,n,s),new Ut({color:1928003,roughness:.55,metalness:.12}));r.position.set(0,0,s/2),e.add(r);for(let a of i?.components||[]){let l=Number(a.centerMm?.[0]??0),h=Number(a.centerMm?.[1]??0),c=Math.max(1,Number(a.sizeMm?.[0]??2)),d=Math.max(1,Number(a.sizeMm?.[1]??2)),u=Math.max(.6,Number(a.sizeMm?.[2]??1.5)),f=new Ye(new tn(c,d,u),new Ut({color:2765112,roughness:.45,metalness:.35}));f.position.set(l,h,a.layer==="bottom"?-u/2:s+u/2),e.add(f)}return am(e,i),e}function lm(){o.pcbGroup&&hn(o.pcbGroup),o.pcbGlbLoadedFor="",o.pcbGlbError=null}async function wc(){if(!o.pcbGroup||!o.model)return;let i=o.model.pcb,e=(i?.glbFile||"fallback")+"|"+o.model.modelMtime+"|"+JSON.stringify(i?.placement||o.model.pcbPlacement||null);if(!(o.pcbGlbLoadedFor===e&&o.pcbGroup.children.length)){if(hn(o.pcbGroup),o.pcbGlbLoadedFor=e,o.pcbGlbError=null,!i?.glbFile){o.pcbGroup.add(om(i)),ua(),ct();return}try{let t=await new Promise((d,u)=>{Qv.load("pcb/"+encodeURIComponent(i.glbFile),d,void 0,u)});if(o.pcbGlbLoadedFor!==e){hn(t.scene);return}let n=new nt,s=t.scene;s.rotation.x=Math.PI/2,s.updateMatrixWorld(!0);let a=new Bt().setFromObject(s).getSize(new R),l=Number(i.boardOutlineMm?.[0]||0);l>5&&a.x>0&&a.x<l*.05&&(s.scale.setScalar(1e3),s.updateMatrixWorld(!0));let h=new Bt().setFromObject(s),c=h.getCenter(new R);s.position.set(-c.x,-c.y,-h.min.z),n.add(s),am(n,i),o.pcbGroup.add(n),ua(),ct()}catch(t){o.pcbGlbError=String(t?.message||t),o.pcbGroup.add(om(i)),ua(),ct(),o.tool==="pcb"&&K.panel?.()}}}function ua(){if(!o.pcbGroup)return;let i=o.mode===0&&o.showPcb3d&&o.explodeCurrent<.5;if(o.pcbGroup.visible=i,!i)return;let e=o.section&&o.mode===0?[o.cut]:[];o.pcbGroup.traverse(t=>{for(let n of[].concat(t.material||[]))n&&(n.clippingPlanes=e)})}function cm(){let i=o.model?.pcb||{},e=!!o.model?.pcbFactsStale,t=!!o.model?.pcbFactsPresent,n=(i.ercErrors||[]).length,s=(i.drcErrors||[]).length,r=t?e?'<span class="pill-amber">\u26A0 Stale</span>':n+s>0?'<span class="pill-warn">\u2715 '+(n+s)+" ERC/DRC</span>":'<span class="pill-ok">\u2713 Verified</span>':'<span class="pill-amber">\u26A0 Rig outline</span>',a=!!i.svgFile,l=o.pcbSvgLayer==="copper"&&a?`<img class="pcb-copper-img" alt="2D copper PCB preview" src="pcb/${encodeURIComponent(i.svgFile)}?t=${o.model.modelMtime}">`:eb(i),h=(i.bom||[]).map(d=>$t((d.refs||[]).join(", ")||d.type,(d.value?d.value+" \xB7 ":"")+"\xD7"+(d.qty||1))).join(""),c="Use $benchform to run verify_pcb on "+(o.model.title||"this project")+(i.entry?" ("+i.entry+")":"")+" and re-check GeoSpec.";o.side.innerHTML='<div class="row checkhead"><h3>PCB Inspector</h3>'+r+"</div>"+(e?'<div class="pcb-banner"><span class="pill-amber">\u26A0 '+fe(i.entry||"carrier.tsx")+' edited since verify_pcb</span><button id="copyPcbFix" class="soft">Copy fix prompt</button></div>':t?"":"<p>Showing board outline from <code>rig.json</code>. Run <code>verify_pcb</code> to compile <code>"+fe(i.entry||"pcb/carrier.tsx")+'</code> for 3D GLB, copper SVG, and Gerbers.</p><button id="copyPcbFix" class="soft menu">Copy verify_pcb prompt</button>')+(o.pcbGlbError?'<p><span class="pill-amber">\u26A0 GLB fallback</span> '+fe(o.pcbGlbError)+"</p>":"")+'<div class="row pcb-bar">'+(a?'<div class="segments" style="margin:0;flex:1"><button data-pcblayer="mech" class="'+(o.pcbSvgLayer==="mech"?"on":"")+'">Mechanical</button><button data-pcblayer="copper" class="'+(o.pcbSvgLayer==="copper"?"on":"")+'">Copper SVG</button></div>':'<small class="grow">2D Mechanical Footprint</small>')+'<button class="soft" id="pcbZoomOut" aria-label="Zoom out 2D PCB">\u2212</button><button class="soft" id="pcbZoomFit" aria-label="Fit 2D PCB">Fit</button><button class="soft" id="pcbZoomIn" aria-label="Zoom in 2D PCB">+</button><button class="soft" id="pcbExpand">Expand 2D</button></div><div class="pcb-svg-wrap"><div class="pcb-svg-inner" style="transform:scale('+o.pcbZoom+')">'+l+"</div></div>"+Ht("showPcb3d","Show 3D PCB inside assembly",o.showPcb3d)+Ht("xrayEnclosure","X-ray enclosure shells",o.xrayEnclosure)+"<hr>"+$t("Board outline",i.boardOutlineMm?ni(i.boardOutlineMm[0])+" \xD7 "+ni(i.boardOutlineMm[1]):"Not set")+$t("Thickness",ni(i.thicknessMm??1.6))+$t("Mounting holes",String((i.mountingHolesMm||[]).length))+$t("Keep-out zones",String((i.keepOutsMm||[]).length))+(h?"<hr><details><summary><b>BOM</b> <small>"+(i.bom||[]).length+" lines</small></summary>"+h+"</details>":""),o.side.querySelectorAll("[data-pcblayer]").forEach(d=>{d.onclick=()=>{o.pcbSvgLayer=d.dataset.pcblayer,K.panel?.()}}),se("pcbZoomIn",()=>{o.pcbZoom=Math.min(3,+(o.pcbZoom*1.25).toFixed(2)),K.panel?.()}),se("pcbZoomOut",()=>{o.pcbZoom=Math.max(.5,+(o.pcbZoom/1.25).toFixed(2)),K.panel?.()}),se("pcbZoomFit",()=>{o.pcbZoom=1,K.panel?.()}),se("pcbExpand",()=>{o.float="pcbModal",o.popup.className="modal-2d",o.popup.innerHTML='<div class="row checkhead"><h3>PCB 2D Inspector \xB7 '+fe(i.entry||"rig.json")+'</h3><button id="closePcbModal" class="soft">Close</button></div><div class="pcb-svg-modal">'+l+"</div>",se("closePcbModal",()=>K.closePop?.())}),se("copyPcbFix",()=>hs(c)),z("#showPcb3d")&&(z("#showPcb3d").onchange=d=>{o.showPcb3d=d.target.checked,o.showPcb3d&&(o.xrayEnclosure=!0,wc()),K.refresh?.(),K.panel?.()}),z("#xrayEnclosure")&&(z("#xrayEnclosure").onchange=d=>{o.xrayEnclosure=d.target.checked,K.refresh?.()})}function rr(){return o.checks.groups?.flatMap(i=>i.issues)||[]}function tb(i){let e=!i.interferenceChecked,t=c=>(i.clearances||[]).filter(d=>d.status===c),n=t("ok"),s=t("contact").length,r={interference:"overlap",clearance:"gap",keepOut:"keep-out zone",wall:"wall thickness",sweptInterference:"swept motion",pcbFacts:"PCB facts"},a=new Map((i.keepOutChecks||[]).map(c=>[c.zone,c.boundsMm])),l=i.sweptInterferences||[],h=[{title:"Overlaps",note:()=>e?"Off in rig.json":"None",issues:(i.interferences||[]).map(c=>({kind:"interference",parts:[c.partA,c.partB],title:xi(c.partA)+" and "+xi(c.partB)+" overlap",detail:()=>uc(c.overlapVolumeMm3)+" shared"}))},{title:"Gaps",note:()=>e?"Off in rig.json":[n.length?"Smallest "+ni(Math.min(...n.map(c=>c.distanceMm))):"",s?Kr(s,"pair")+" touching":""].filter(Boolean).join(" \xB7 ")||"No close parts",issues:t("tight").map(c=>({kind:"clearance",parts:[c.partA,c.partB],title:xi(c.partA)+" is too close to "+xi(c.partB),detail:()=>ni(c.distanceMm)+" gap, needs "+ni(i.minClearanceMm)}))},{title:"Walls",note:()=>i.minWallMm>0?(i.printability||[]).length?"None found under "+ni(i.minWallMm):"No printed parts":"Off in rig.json",issues:(i.printability||[]).filter(c=>c.thinnestWallMm!==null).map(c=>({kind:"wall",parts:[c.id],point:c.thinnestWallAt,title:c.name+" has a thin wall",detail:()=>ni(c.thinnestWallMm)+" at the marker, needs "+ni(i.minWallMm)}))},{title:"Keep-out zones",note:()=>(i.keepOutChecks||[]).length?Kr(i.keepOutChecks.length,"zone")+" clear":"None defined",issues:(i.keepOutChecks||[]).flatMap(c=>c.violations.map(d=>({kind:"keepOut",parts:[d.part],zone:c.boundsMm,zoneName:c.zone,title:xi(d.part)+" enters "+c.zone,detail:()=>uc(d.overlapVolumeMm3)+" inside the zone"})))},{title:"Overall size",note:()=>In(i.boundsMm),issues:i.summary.boundsOk?[]:[{kind:"bounds",parts:[],title:"Assembly is too large",detail:()=>In(i.boundsMm)+", limit "+In(i.maxBoundsMm)}]}];return(l.length||(i.summary?.sweptPosesChecked||0)>0)&&h.splice(1,0,{title:"Swept motion",note:()=>Kr(i.summary?.sweptPosesChecked||0,"pose")+" clear",issues:l.map(c=>({kind:"swept",parts:[c.partA,c.partB],pose:c.pose,point:c.pointMm,title:xi(c.partA)+" clashes with "+xi(c.partB)+" in motion",detail:()=>{let d=Yt(),u=Object.entries(c.pose||{}).map(([f,m])=>{let _=d.find(x=>x.id===f);return(_?_.name:f)+" "+(_?fc(_,m):m)}).join(", ");return uc(c.overlapVolumeMm3)+" at "+u}}))}),(i.errors||[]).length&&h.unshift({title:"Could not check",note:()=>"",issues:i.errors.map(c=>({kind:"error",parts:(c.subjects||[]).filter(d=>o.model.parts.some(u=>u.id===d)),title:"The "+(r[c.check]||c.check)+" check did not finish",detail:()=>(c.subjects||[]).map(d=>a.has(d)?d:xi(d)).join(", ")+": "+c.message}))}),h}function sd(){let i=o.model;o.checksAbort&&o.checksAbort.abort();let e=new AbortController;o.checksAbort=e,o.checks={state:"loading"},o.issue=null,o.marks&&hn(o.marks),Ec(),fetch("geospec",{signal:e.signal}).then(async t=>{let n=await t.json();if(!t.ok)throw Error(n.error);if(n.revision!==i.versions.length||n.modelMtime!==i.modelMtime)throw Error("The design changed in another tab. Reload this page to check it.");return{state:"done",report:n,groups:tb(n)}}).catch(t=>t.name==="AbortError"?null:{state:"error",message:t.message}).then(t=>{!t||o.model!==i||(o.checks=t,Ec(),ms(),o.tool==="checks"&&K.panel?.())})}function Ec(){let i=z("#checks");if(!i)return;let e=rr().length,t=o.checks.report?.passed,n=!!(o.checks.report?.pcbFactsStale||(o.checks.report?.summary?.overhangWarnings||0)>0),[s,r]=o.checks.state==="loading"?["","Checking\u2026"]:o.checks.state==="error"?["!"," Checks did not run"]:t?["","Checks passed"]:[String(e),e===1?" issue":" issues"];i.disabled=!o.model;let a=o.checks.state==="loading"?"":t?n?"warn":"ok":"bad";i.className=a+(o.tool==="checks"?" on":""),i.setAttribute("aria-expanded",String(o.tool==="checks")),i.setAttribute("aria-busy",String(o.checks.state==="loading")),i.setAttribute("aria-label","Design checks: "+(s+r).trim()),i.querySelector("span").innerHTML=fe(s)+'<span class="word">'+fe(r)+"</span>"}function dm(){!o.model||o.busy||(o.mode&&(K.switchMode?.(0),o.tool=""),K.openTool?.("checks"))}function hm(i,e){let t=new nt,n=o.span*.08,s=o.span*.013,r=new ln(new rt().setFromPoints([new R(0,0,0),new R(0,0,n)]),new Vt({color:16734802,depthTest:!1,transparent:!0})),a=new Ye(new Bn(s,14,12),new mt({color:16734802,depthTest:!1,transparent:!0}));a.position.set(0,0,n);let l=new Ye(new Ns(s*1.15,s*1.6,20),new mt({color:1118481,side:qt,depthTest:!1,transparent:!0,opacity:.85}));l.position.set(0,0,n);for(let c of[r,a,l])c.renderOrder=8;t.add(r,a,l);let h=new R(...i);if(o.mode===2&&o.buildView==="bed"&&o.bedLayout?.offsets?.[e]){let c=o.bedLayout.offsets[e];h.add(new R(c[0],c[1],c[2]))}else if(o.mode===0&&o.explodeCurrent>.1){let c=o.group?.children.find(d=>d.name===e);c?.userData?.split&&h.addScaledVector(c.userData.split,o.explodeCurrent/75)}t.position.copy(h),o.marks.add(t)}function um(i,e){if(!Array.isArray(i)||i.length!==2)return;let t=new Bt(new R(...i[0]),new R(...i[1])),n=t.getSize(new R),s=new tn(n.x,n.y,n.z),r=new Ye(s,new mt({color:e?16739163:5814426,transparent:!0,opacity:e?.24:.08,depthWrite:!1,depthTest:!1})),a=e?new Vt({color:16757922,depthTest:!1,transparent:!0,opacity:.95}):new Uo({color:5814426,depthTest:!1,transparent:!0,opacity:.45,dashSize:2.5,gapSize:1.5}),l=new Cn(new Oi(s),a);e||l.computeLineDistances();for(let h of[r,l])t.getCenter(h.position),h.renderOrder=7,o.marks.add(h)}function ms(){if(!o.marks||o.measure)return;hn(o.marks);let i=o.checks.report,e=o.mode===2&&o.buildView==="bed",t=o.mode===0&&o.explodeCurrent>.5;if(o.issue){o.issue.point&&hm(o.issue.point,o.issue.parts?.[0]),o.issue.zone&&!e&&!t&&um(o.issue.zone,!0),ct();return}if(!o.showGeoSpecOverlay||!i){ct();return}for(let n of i.printability||[])n.thinnestWallMm!==null&&n.thinnestWallAt&&hm(n.thinnestWallAt,n.id);if(!e&&!t&&o.mode===0)for(let n of i.keepOutChecks||[]){let s=(n.violations||[]).length>0;(s||o.showPassingKeepouts)&&um(n.boundsMm,s)}ct()}function nb(i){let e=rr()[i],t=o.issue===e,n=o.side.scrollTop;if(K.reset?.(),!t&&e){if(o.explosion=o.explodeCurrent=0,o.section=o.measure=!1,o.issue=e,o.showGeoSpecOverlay=!0,(e.parts||[]).forEach(s=>o.hidden.delete(s)),e.kind==="keepOut"&&(o.xrayEnclosure=!0),e.pose){o.sweptJump=e.pose;for(let[r,a]of Object.entries(e.pose))o.jointValues[r]=a;let s=Yt()[0];s&&s.id in e.pose&&(o.angle=e.pose[s.id]),o.badge&&(o.badge.innerHTML="Viewing swept clash pose ("+fe(e.detail())+') \xB7 <button id="resetSweptPose" class="soft" style="min-height:20px;padding:1px 7px;margin-left:4px">Reset pose</button>',se("resetSweptPose",()=>{us(),o.issue=null,o.badge&&(o.badge.textContent=""),ms(),K.refresh?.(),K.panel?.()}))}else us(),e.kind==="wall"&&o.badge&&(o.badge.textContent=e.detail());ms()}K.refresh?.(),K.bars?.(),K.panel?.(),o.side.scrollTop=n,z('[data-issue="'+i+'"]')?.focus({preventScroll:!0})}function fm(){let i=o.checks.report,e=rr().length,n='<div class="row checkhead"><h3>Design checks</h3>'+(o.checks.state==="loading"?"<small>Checking\u2026</small>":o.checks.state==="error"?'<span class="pill-warn">\u2715 Did not run</span>':i.passed?i.pcbFactsStale?'<span class="pill-amber">\u26A0 Passed \xB7 PCB stale</span>':'<span class="pill-ok">\u2713 Passed</span>':'<span class="pill-warn">\u2715 '+Kr(e,"issue")+"</span>")+"</div>";if(o.modelStale&&(n+="<p>model.py changed on disk. These results are for the loaded version.</p>"),i?.pcbFactsStale&&(n+='<p><span class="pill-amber">\u26A0 Stale PCB</span> '+fe(i.pcbFactsWarning||"Run verify_pcb to refresh.")+"</p>"),o.checks.state==="loading"&&(n+="<p>Measuring overlaps, gaps, swept joints and walls. Large models can take several seconds.</p>"),o.checks.state==="error"&&(n+="<p>"+fe(o.checks.message)+'</p><button id="recheck" class="soft">Try again</button>'),i){n+=Ht("keepOverlay","Pin 3D overlay while editing",o.showGeoSpecOverlay),(i.keepOutChecks||[]).length&&(n+=Ht("showPassingKo","Show passing keep-outs",o.showPassingKeepouts));let s=0,r=o.checks.groups.filter(h=>h.issues.length),a=o.checks.groups.filter(h=>!h.issues.length);for(let h of[...r,...a]){n+='<div class="check"><div class="row"><b>'+fe(h.title)+"</b><small>"+fe(h.issues.length?Kr(h.issues.length,"issue"):h.note())+"</small></div>";for(let c of h.issues)s=rr().indexOf(c),n+='<button class="issue" data-issue="'+s+'" aria-pressed="'+(o.issue===c)+'"><b>'+fe(c.title)+"</b><small>"+fe(c.detail())+"</small></button>";n+="</div>"}let l=(i.printability||[]).filter(h=>h.needsSupports);n+='<div class="check"><div class="row"><b>Supports</b><small>'+fe(l.length?"Suggested for "+l.map(h=>h.name).join(", "):"None suggested")+"</small></div></div>",(i.ignoredPairs||[]).length&&(n+="<p>Not checked, ignored in rig.json: "+fe(i.ignoredPairs.map(h=>h.map(xi).join(" and ")).join(", "))+".</p>"),(e>0||i.pcbFactsStale)&&(n+='<button id="copyChecksFix" class="soft menu">Copy fix prompt for agent</button>'),n+="<p>"+(e?"Select an issue to find it on the model. ":"")+"Walls are sampled, so a very small thin spot can be missed.</p>"}o.side.innerHTML=n,gt("[data-issue]","issue",s=>nb(+s)),se("recheck",()=>{sd(),K.panel?.()}),z("#keepOverlay")&&(z("#keepOverlay").onchange=s=>{o.showGeoSpecOverlay=s.target.checked,ms(),K.refresh?.()}),z("#showPassingKo")&&(z("#showPassingKo").onchange=s=>{o.showPassingKeepouts=s.target.checked,o.showPassingKeepouts&&(o.showGeoSpecOverlay=!0),ms(),K.panel?.()}),se("copyChecksFix",()=>{let s=rr().map(a=>"- "+a.title+" ("+a.detail()+")").join(`
`),r=i?.pcbFactsStale?`
- Refresh stale PCB via verify_pcb first.`:"";hs("Use $benchform to fix these GeoSpec findings on "+o.model.title+" (v"+o.model.versions.length+`):
`+s+r)})}var ib=[{id:"bambu_a1",name:"Bambu Lab A1 / P1S / X1C",bed:[256,256,256]},{id:"bambu_a1_mini",name:"Bambu Lab A1 mini",bed:[180,180,180]},{id:"prusa_mk4",name:"Prusa MK4S",bed:[250,210,220]},{id:"voron_350",name:"Voron 2.4 350",bed:[350,350,350]}],sb=[{id:"pla",name:"PLA",density:1.24,temp:"210C/60C",speed:1},{id:"petg",name:"PETG",density:1.27,temp:"245C/75C",speed:.82},{id:"abs",name:"ABS",density:1.04,temp:"260C/100C",speed:.88},{id:"tpu",name:"TPU",density:1.21,temp:"225C/45C",speed:.55}];function pm(){o.printerGroup=new nt,o.asmGuideGroup=new nt,o.printerGroup.visible=!1,o.asmGuideGroup.visible=!1,o.scene.add(o.printerGroup,o.asmGuideGroup)}function mm(){return o.model?.printers?.length?o.model.printers:ib}function Ti(){let i=mm();return i.find(e=>e.id===o.printerId)||i[0]}function gm(){return o.model?.materials?.length?o.model.materials:sb}function rb(){let i=gm();return i.find(e=>e.id===o.printMat)||i[0]}function ob(i,e,t,n,s){let r=[];for(let a=0;a<i.length;a+=9){let l=i[a]+e,h=i[a+1]+t,c=i[a+2]+n,d=i[a+3]+e,u=i[a+4]+t,f=i[a+5]+n,m=i[a+6]+e,_=i[a+7]+t,x=i[a+8]+n,g=Math.min(c,f,x),p=Math.max(c,f,x);if(s<=g||s>=p)continue;let w=[],E=(b,P,C,L,I,M)=>{if(C<s&&M>=s||M<s&&C>=s){let S=(s-C)/(M-C);w.push(b+(L-b)*S,P+(I-P)*S)}};if(E(l,h,c,d,u,f),E(d,u,f,m,_,x),E(m,_,x,l,h,c),w.length>=4){let b=w[2]-w[0],P=w[3]-w[1];b*b+P*P>1e-4&&r.push([w[0],w[1],w[2],w[3]])}}return r}function ab(i){if(i.length<=1)return i;let e=new Uint8Array(i.length),t=[],n=0;for(let s=0;s<i.length;s++){e[n]=1;let r=i[n];t.push(r);let a=-1,l=1e12,h=!1,c=r[2],d=r[3];for(let u=0;u<i.length;u++){if(e[u])continue;let f=i[u],m=(f[0]-c)*(f[0]-c)+(f[1]-d)*(f[1]-d),_=(f[2]-c)*(f[2]-c)+(f[3]-d)*(f[3]-d);m<l&&(l=m,a=u,h=!1),_<l&&(l=_,a=u,h=!0)}if(a<0)break;if(h){let u=i[a];i[a]=[u[2],u[3],u[0],u[1]]}n=a}return t}function lb(i,e,t){if(i.length<3)return[];let n=e%2===0?Math.PI/4:-Math.PI/4,s=Math.cos(n),r=Math.sin(n),a=i.map(u=>[u[0]*s-u[1]*r,u[0]*r+u[1]*s,u[2]*s-u[3]*r,u[2]*r+u[3]*s]),l=1e9,h=-1e9;for(let u of a)u[1]<l&&(l=u[1]),u[3]<l&&(l=u[3]),u[1]>h&&(h=u[1]),u[3]>h&&(h=u[3]);let c=[],d=0;for(let u=l+t*.6;u<h-t*.4;u+=t,d++){let f=[];for(let _ of a)(_[1]<u&&_[3]>=u||_[3]<u&&_[1]>=u)&&f.push(_[0]+(_[2]-_[0])*((u-_[1])/(_[3]-_[1])));if(f.length<2)continue;f.sort((_,x)=>_-x);let m=[];for(let _=0;_+1<f.length;_+=2)f[_+1]-f[_]>1.2&&m.push([f[_]+.35,f[_+1]-.35]);d%2===1&&m.reverse();for(let[_,x]of m){let g=d%2===1?x:_,p=d%2===1?_:x;c.push([g*s+u*r,-g*r+u*s,p*s+u*r,-p*r+u*s])}}return c}function cb(){if(!o.bedLayout||!o.model)return null;let i=o.printerId+":"+o.layerH+":"+o.infillPct+":"+o.model.versions.length+":"+o.model.modelMtime;if(o.toolpathCache&&o.toolpathKey===i)return o.toolpathCache;o.toolpathKey=i;let e=o.bedLayout.maxZ,t=Ac(),n=Math.min(64,Math.max(1,t.totalLayers)),s=Math.max(2.6,11.5-o.infillPct*.085),r=[];for(let a=0;a<n;a++){let l=Math.min(e-.04,(a+.5)*(e/n)),h=[],c=null,d=null;for(let f=0;f<o.model.parts.length;f++){let m=o.model.parts[f];if(m.role!=="print")continue;let _=o.bedLayout.offsets[m.id],x=o.group.children[f];if(!_||!x)continue;let g=ob(x.geometry.attributes.position.array,_[0],_[1],_[2],l);if(!g.length)continue;let p=ab(g),w=lb(g,a,s);for(let E of[...p,...w]){if(c!==null){let P=Math.hypot(E[0]-c,E[1]-d);P>2.2&&h.push({x0:c,y0:d,x1:E[0],y1:E[1],len:P*.55,travel:!0})}let b=Math.hypot(E[2]-E[0],E[3]-E[1]);b>.05&&(h.push({x0:E[0],y0:E[1],x1:E[2],y1:E[3],len:b,travel:!1}),c=E[2],d=E[3])}}let u=0;for(let f of h)u+=f.len;r.push({z:l,moves:h,total:Math.max(.001,u)})}return o.toolpathCache=r,r}function no(i=null){if(o.toolpathCache=null,!o.model){o.bedLayout=null;return}let[e,t,n]=i?.printer?.bed||Ti().bed,s=i?.plateOffsets||null,r=5,a=6,l=r,h=r,c=0,d=r,u=r,f=0,m=0,_=[],x=new Set;for(let I=0;I<o.model.parts.length;I++){let M=o.model.parts[I];if(M.role!=="print")continue;let S=o.group.children[I];if(!S)continue;S.geometry.computeBoundingBox();let N=S.geometry.boundingBox,V=N.getSize(new R),W=V.x,j=V.y,Q=V.z;l>r&&l+W>e-r&&(l=r,h+=c+a,c=0),(i?!i.passed:l+W>e-r||h+j>t-r||Q>n)&&x.add(M.id),_.push({id:M.id,name:M.name,x:l,y:h,w:W,l:j,h:Q,min:N.min.clone()}),d=Math.max(d,l+W),u=Math.max(u,h+j),f=Math.max(f,Q),m+=M.volume,l+=W+a,c=Math.max(c,j)}let g=Math.max(0,d-r),p=Math.max(0,u-r),w=Math.max(r,(e-g)/2)-r,E=Math.max(r,(t-p)/2)-r,b={},P=[];for(let I of _){let M=s?.[I.id],S=M?M[0]:I.x+w-I.min.x,N=M?M[1]:I.y+E-I.min.y,V=M?M[2]:-I.min.z;b[I.id]=[S,N,V],P.push({id:I.id,name:I.name,x0:S+I.min.x,y0:N+I.min.y,x1:S+I.min.x+I.w,y1:N+I.min.y+I.l,h:I.h})}let C=i?.footprintMm||[g,p],L=i?!!i.passed:x.size===0;o.bedLayout={fits:L,bed:[e,t,n],offsets:b,boxes:P,maxZ:i?.maxHeightMm??f,totalVol:m,footprint:C,overflowIds:x}}function gs(i=!1){if(!o.model)return;o.sliceAbort&&o.sliceAbort.abort();let e=new AbortController;o.sliceAbort=e;let t=o.model;o.sliceLoading=!0,o.sliceError=null,o.printPlaying=!1,o.tool==="steps"&&K.panel?.();let n=new URLSearchParams({printer:o.printerId,material:o.printMat,layer_height_mm:String(o.layerH),infill_pct:String(o.infillPct)});fetch("slice?"+n.toString(),{signal:e.signal}).then(async s=>{let r=await s.json();if(!s.ok)throw Error(r.error||"Slice request failed");return r}).then(s=>{o.model===t&&(o.sliceReport=s,o.sliceLoading=!1,o.sliceError=null,no(s),o.mode===2&&o.buildView==="bed"&&(io(),i&&K.fit?.(),K.refresh?.(),K.bars?.()),o.tool==="steps"&&K.panel?.())}).catch(s=>{s.name==="AbortError"||o.model!==t||(o.sliceLoading=!1,o.sliceError=s.message,o.tool==="steps"&&K.panel?.())})}function Ac(){let i=rb(),e=o.sliceReport;if(e&&e.printer?.id===o.printerId&&e.material?.id===o.printMat&&Math.abs((e.layerHeightMm||0)-o.layerH)<1e-4&&e.infillPct===o.infillPct){let u=e.estimatedPrintMinutes||0,f=Math.floor(u/60),m=u%60;return{mat:i,totalLayers:e.layers||1,massG:e.estimatedFilamentG||0,filamentM:e.estimatedFilamentM||0,minutes:u,timeStr:f?f+"h "+m+"m":m+" min",maxZ:e.maxHeightMm||o.bedLayout?.maxZ||0,backend:e.slicerBackend||"benchform-analytical",orcaError:e.orcaError||null}}let t=o.bedLayout?.maxZ||0,n=(o.bedLayout?.totalVol||0)/1e3,s=Math.max(1,Math.ceil(t/o.layerH)),r=Math.min(1,.34+.66*(o.infillPct/100)),a=n*i.density*r,l=a/(i.density*Math.PI*.875*.875),h=n>0?Math.max(4,Math.round(n*(.2/o.layerH)*(.55+.45*o.infillPct/100)*1.65/i.speed+4)):0,c=Math.floor(h/60),d=h%60;return{mat:i,totalLayers:s,massG:a,filamentM:l,minutes:h,timeStr:c?c+"h "+d+"m":d+" min",maxZ:t,backend:"benchform-analytical",orcaError:null}}function io(){let i=Ti();if(o.builtPrinterKey===i.id&&o.printerGroup.children.length)return;hn(o.printerGroup),o.builtPrinterKey=i.id;let[e,t,n]=i.bed,s=document.createElement("canvas");s.width=1024,s.height=1024;let r=s.getContext("2d");r.fillStyle="#24211c",r.fillRect(0,0,1024,1024);let a=77,l=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296;for(let g=0;g<18e3;g++)r.fillStyle=l()>.45?"rgba(218,176,105,.075)":"rgba(0,0,0,.14)",r.fillRect(l()*1024,l()*1024,2,2);let h=1024/e,c=1024/t;for(let g=0;g<=e;g+=10){let p=g*h;r.strokeStyle=g%50===0?"rgba(235,198,125,.30)":"rgba(235,198,125,.10)",r.lineWidth=g%50===0?1.6:1,r.beginPath(),r.moveTo(p,0),r.lineTo(p,1024),r.stroke()}for(let g=0;g<=t;g+=10){let p=1024-g*c;r.strokeStyle=g%50===0?"rgba(235,198,125,.30)":"rgba(235,198,125,.10)",r.lineWidth=g%50===0?1.6:1,r.beginPath(),r.moveTo(0,p),r.lineTo(1024,p),r.stroke()}r.save(),r.setLineDash([8,6]),r.strokeStyle="rgba(245,170,82,.42)",r.lineWidth=2,r.strokeRect(5*h,5*c,(e-10)*h,(t-10)*c),r.restore(),r.fillStyle="rgba(245,196,120,.82)",r.font="600 24px Geist, sans-serif",r.textAlign="left",r.fillText(i.name.toUpperCase(),28,996),r.textAlign="right",r.fillText(e+" \xD7 "+t+" \xD7 "+n+" mm  \xB7  TEXTURED PEI",996,996),r.textAlign="left",r.font="18px Consolas",r.fillStyle="rgba(255,185,117,.86)",r.fillText("0,0",14,964),r.fillStyle="#3b3d42",r.fillRect(420,10,184,22);let d=new Ds(s);d.colorSpace=Rt,d.anisotropy=Math.min(o.renderer.capabilities.getMaxAnisotropy(),8);let u=(g,p,w,E,b,P,C,L=.2,I=.55,M=o.printerGroup)=>{let S=new Ye(new tn(g,p,w),C.isMaterial?C:new Ut({color:C,metalness:L,roughness:I}));return S.position.set(E,b,P),S.castShadow=!0,S.receiveShadow=!0,M.add(S),S};u(e+14,t+14,7,e/2,t/2,-5.5,2566960,.45,.45),u(e,t,2,e/2,t/2,-1,3813926,.35,.5);let f=new Ye(new Fn(e,t),new Ut({map:d,roughness:.62,metalness:.22}));f.position.set(e/2,t/2,.05),f.receiveShadow=!0,o.printerGroup.add(f),u(46,12,2.2,e/2,-6,-1,2827548,.3,.55);for(let g of[10,e-10])for(let p of[10,t-10])u(12,12,2.5,g,p,-8.2,5594211,.5,.4);let m=new Cn(new Oi(new tn(e,t,n)),new Vt({color:16755817,transparent:!0,opacity:.22}));m.position.set(e/2,t/2,n/2),o.printerGroup.add(m);let _=n+34;for(let g of[-16,e+16]){u(14,18,_,g,t*.52,_/2-12,2435632,.55,.38);let p=new Ye(new ui(3.2,3.2,_-16,12),new Ut({color:11056060,metalness:.75,roughness:.28}));p.rotation.x=Math.PI/2,p.position.set(g+(g<0?10:-10),t*.52,_/2-12),o.printerGroup.add(p)}u(e+46,18,14,e/2,t*.52,n+22,2435632,.55,.38),u(e+46,t+34,12,e/2,t/2,-16,1645858,.35,.55),o.zCarriageObj=new nt,o.printerGroup.add(o.zCarriageObj);for(let g of[-12,e+12])u(8,t+24,8,g,t/2,34,3028285,.55,.38,o.zCarriageObj),u(3,t+16,3,g+(g<0?4.5:-4.5),t/2,34,12108748,.8,.24,o.zCarriageObj);o.gantryObj=new nt,o.zCarriageObj.add(o.gantryObj),u(e+26,10,12,e/2,0,34,3423043,.6,.35,o.gantryObj),u(e+20,4,4,e/2,-6,34,12766420,.8,.25,o.gantryObj),o.headObj=new nt,o.gantryObj.add(o.headObj),u(24,22,28,0,0,28,2830907,.25,.48,o.headObj),u(26,6,5,0,-10,34,15898976,.1,.3,o.headObj),u(14,14,8,0,0,12,10397872,.75,.3,o.headObj);let x=new Ye(new Fr(3.2,7,14),new Ut({color:14262600,metalness:.85,roughness:.25}));x.rotation.x=-Math.PI/2,x.position.set(0,0,3.5),o.headObj.add(x),o.nozzleRing=new Ye(new os(2.6,.75,8,20),new mt({color:16751931})),o.nozzleRing.position.set(0,0,.4),o.headObj.add(o.nozzleRing),o.nozzleLight=new zi(16751164,0,70,2),o.nozzleLight.position.set(0,0,3),o.headObj.add(o.nozzleLight),o.hotTrail=new Cn(new rt,new Vt({color:16750648,transparent:!0,opacity:.95})),o.hotTrail.renderOrder=4,o.printerGroup.add(o.hotTrail),o.travelLine=new ln(new rt,new Vt({color:16766624,transparent:!0,opacity:.65})),o.travelLine.renderOrder=5,o.printerGroup.add(o.travelLine)}function to(){if(!o.bedLayout||!o.gantryObj||!o.headObj)return;let[i,e,t]=o.bedLayout.bed,n=Ac(),s=Math.max(.1,o.bedLayout.maxZ),r=Math.min(t-34,Math.max(46,s+28)),a=e-18,l=22,h=cb();if(o.printProgress>=.999||!o.bedLayout.boxes.length||!h?.length){o.printCut.constant=s+2,o.zCarriageObj.position.set(0,0,r),o.gantryObj.position.set(0,a,0),o.headObj.position.set(l,0,0),o.nozzleRing&&(o.nozzleRing.visible=!1),o.nozzleLight&&(o.nozzleLight.intensity=0),o.hotTrail&&(o.hotTrail.visible=!1),o.travelLine&&(o.travelLine.visible=!1),z("#printScrub")&&(z("#printScrub").value=1e3),z("#printLayer")&&(z("#printLayer").textContent="Layer "+n.totalLayers+" / "+n.totalLayers+" \xB7 "+s.toFixed(1)+" mm"),z("#printMeta")&&(z("#printMeta").textContent=Ti().name+" \xB7 "+n.mat.name+" \xB7 ~"+n.massG.toFixed(1)+" g \xB7 ~"+n.timeStr);return}let c=Math.max(0,Math.min(1,(o.printProgress-.04)/.92)),d=c*h.length,u=Math.min(h.length-1,Math.floor(d)),f=Math.min(1,d-u),m=h[u],_=Math.max(.08,c*s);o.printCut.constant=_+.04;let x=i/2,g=e/2,p=_,w=!1,E=[],b=null;if(o.printProgress<.04){let C=Ap(o.printProgress/.04),L=h[0].moves[0],I=L?L.x0:i/2,M=L?L.y0:e/2;x=l+(I-l)*C,g=a+(M-a)*C,p=r+(h[0].z-r)*C,o.printCut.constant=.05}else if(o.printProgress>.96){let C=Qo((o.printProgress-.96)/.04),L=h[h.length-1].moves,I=L[L.length-1],M=I?I.x1:i/2,S=I?I.y1:e/2;x=M+(l-M)*C,g=S+(a-S)*C,p=s+(r-s)*C,o.printCut.constant=s+2}else{let C=f*m.total,L=0;for(let I of m.moves)if(L+I.len<=C)I.travel||E.push(I.x0,I.y0,_+.16,I.x1,I.y1,_+.16),L+=I.len,x=I.x1,g=I.y1;else{let M=Math.max(0,Math.min(1,(C-L)/Math.max(1e-4,I.len)));if(x=I.x0+(I.x1-I.x0)*M,g=I.y0+(I.y1-I.y0)*M,I.travel){let S=Math.sin(M*Math.PI)*2;p=_+S,w=!1,b=[I.x0,I.y0,_+.2,x,g,p+.2,I.x1,I.y1,_+.2]}else w=!0,E.push(I.x0,I.y0,_+.16,x,g,_+.16);break}}o.zCarriageObj.position.set(0,0,p),o.gantryObj.position.set(0,g,0),o.headObj.position.set(x,0,0),o.nozzleRing&&(o.nozzleRing.visible=w,w&&o.nozzleRing.scale.setScalar(.86+.2*Math.sin(performance.now()*.028))),o.nozzleLight&&(o.nozzleLight.intensity=w?320:45),o.hotTrail&&(o.hotTrail.visible=E.length>=6,o.hotTrail.visible&&(o.hotTrail.geometry.dispose(),o.hotTrail.geometry=new rt,o.hotTrail.geometry.setAttribute("position",new st(E,3)))),o.travelLine&&(o.travelLine.visible=!!b,b&&(o.travelLine.geometry.dispose(),o.travelLine.geometry=new rt,o.travelLine.geometry.setAttribute("position",new st(b,3))));let P=Math.min(n.totalLayers,Math.max(1,Math.ceil(c*n.totalLayers)));z("#printScrub")&&(z("#printScrub").value=Math.round(o.printProgress*1e3)),z("#printLayer")&&(z("#printLayer").textContent="Layer "+P+" / "+n.totalLayers+" \xB7 "+_.toFixed(1)+" mm"),z("#printMeta")&&(z("#printMeta").textContent=Ti().name+" \xB7 "+n.mat.name+" \xB7 ~"+n.massG.toFixed(1)+" g \xB7 ~"+n.timeStr)}function Rc(){if(o.asmSteps=[],o.asmIndex=0,o.asmT=1,o.asmPlaying=!1,!o.model)return;if(Array.isArray(o.model.assembly)&&o.model.assembly.length){o.asmSteps=o.model.assembly.map((r,a)=>({title:r.title||"Step "+(a+1),note:r.description||"",parts:r.parts||[]}));return}let i=new Set(Yt().flatMap(r=>r.parts)),e=o.model.parts.filter(r=>r.role==="reference"&&!i.has(r.id)),t=o.model.parts.filter(r=>r.role==="print"),n=o.model.parts.filter(r=>r.role==="buy"),s=o.model.parts.filter(r=>i.has(r.id)&&r.role!=="print");e.length&&o.asmSteps.push({title:"Position "+e.map(r=>r.name).join(" & "),note:"Place "+e.map(r=>r.name).join(" and ")+" flat on the workbench and verify mounting dimensions.",parts:e.map(r=>r.id)}),t.forEach((r,a)=>{o.asmSteps.push({title:"Install "+r.name,note:a===0?"Check printed fit on "+r.name+" first, then seat it cleanly onto its mating features.":"Align and seat "+r.name+" symmetrically opposite the previous part.",parts:[r.id]})});for(let r of n)o.asmSteps.push({title:"Add "+r.name,note:"Install hardware component: "+r.name+" and check alignment.",parts:[r.id]});s.length&&o.asmSteps.push({title:"Seat "+s.map(r=>r.name).join(" & "),note:"Seat "+s.map(r=>r.name).join(" and ")+" onto the pivot axis and confirm smooth rotation.",parts:s.map(r=>r.id)}),o.asmSteps.push({title:"Complete assembly",note:o.model.steps&&o.model.steps[o.model.steps.length-1]||"Verify full travel, cable slack, and clearances before use.",parts:[]})}function _m(){let i=new Map,e=new Set(o.asmSteps[o.asmIndex]?.parts||[]),t=new Set;for(let r=0;r<o.asmIndex;r++)for(let a of o.asmSteps[r].parts)t.add(a);let n=Math.max(18,o.span*.42),s=new Set(Yt().flatMap(r=>r.parts));return o.group.children.forEach((r,a)=>{let l=r.name,h=o.model.parts[a];if(t.has(l)||o.asmIndex>=o.asmSteps.length-1){i.set(l,{phase:"done",off:null});return}if(e.has(l)){let c=h.role==="reference"&&!s.has(l),d=c?new R(0,-o.span*.16,o.span*.14):r.userData.split?r.userData.split.clone().multiplyScalar(.75):new R;c||(d.z=Math.max(n,Math.abs(d.z)+n*.65)),i.set(l,{phase:"active",off:d,tiltX:c?0:a%2?1:-1,tiltY:c?0:.5});return}i.set(l,{phase:"future",off:null})}),i}function xm(i){if(hn(o.asmGuideGroup),!i)return;let e=performance.now()*.003%1;o.group.children.forEach(t=>{let n=i.get(t.name);if(!n||n.phase!=="active"||!n.off)return;t.geometry.computeBoundingBox();let s=t.geometry.boundingBox,r=s.getCenter(new R),a=s.getSize(new R);if(o.asmT<.86){let l=Math.max(0,1-o.asmT/.86),h=r.clone().add(n.off),c=r.clone(),d=c.clone().sub(h).normalize();o.asmGuideGroup.add(new ln(new rt().setFromPoints([h,c]),new Vt({color:15898976,transparent:!0,opacity:.65*l})));let u=h.clone().lerp(c,.25+e*.65),f=new Ye(new Fr(Math.max(1.5,o.span*.018),Math.max(4,o.span*.046),12),new mt({color:16758137,transparent:!0,opacity:.9*l}));f.position.copy(u),f.quaternion.setFromUnitVectors(new R(0,1,0),d),o.asmGuideGroup.add(f)}if(o.asmT>=.74&&o.asmT<.995){let l=(o.asmT-.74)/.26,h=Math.max(6,Math.hypot(a.x,a.y)*.42),c=new Ye(new Ns(h*(.82+l*.38),h*(.9+l*.42),36),new mt({color:16761989,side:qt,transparent:!0,opacity:(1-l)*.78,depthWrite:!1}));c.position.set(r.x,r.y,s.min.z+.25),o.asmGuideGroup.add(c)}})}function Hn(i,e){o.model&&(o.buildView=i,e&&(o.tool=e),o.printPlaying=!1,o.asmPlaying=!1,o.stage.style.background=o.mode===2&&o.buildView==="bed"?"radial-gradient(ellipse at 48% 54%,#38291f,#110f0d)":"",i==="bed"&&(no(o.sliceReport),io(),o.printProgress===0&&(o.printProgress=1),gs(!1)),i==="assembly"&&(o.asmSteps.length||Rc(),o.asmT=0,o.asmLastT=0),o.hidden.clear(),o.selected="",K.reset?.(),K.fit?.(),K.refresh?.(),K.bars?.(),K.panel?.())}function da(i){o.asmIndex=Math.max(0,Math.min(o.asmSteps.length-1,i)),o.asmT=o.asmIndex===o.asmSteps.length-1?1:0,o.asmHold=0,o.asmLastT=0,o.asmDemoT=0,o.asmIndex===o.asmSteps.length-1&&Yt().length&&(o.angle=0),K.refresh?.(),K.bars?.(),K.panel?.()}function Cc(){o.printProgress>=.995&&(o.printProgress=0),o.printPlaying=!o.printPlaying,o.printLastT=0,K.bars?.(),ct()}function Pc(){o.asmIndex>=o.asmSteps.length-1&&o.asmT>=1&&(o.asmIndex=0,o.asmT=0),o.asmPlaying=!o.asmPlaying,o.asmLastT=0,o.asmHold=0,K.bars?.(),ct()}function ym(){let i=o.model.parts,e=Ac(),t=Math.min(1,.34+.66*(o.infillPct/100)),n=(l,h,c)=>h.length?'<div class="role-head"><span>'+fe(l)+"</span><span>"+fe(c)+"</span></div>"+h.map(d=>{let u=i.indexOf(d),f=d.volume/1e3*e.mat.density*t;return'<div class="row part '+(o.selected===d.id?"sel ":"")+(o.expanded.has(d.id)?"open ":"")+(o.hidden.has(d.id)?"dim":"")+'" data-id="'+d.id+'"><button class="tiny" data-expand="'+u+'" aria-label="Details of '+fe(d.name)+'">'+kt("down")+'</button><button class="pick" data-pick="'+u+'"><i class="swatch" style="background:'+fe(d.color)+';margin:0"></i><span>'+fe(d.name)+"</span></button><small>"+(d.role==="print"?f.toFixed(1)+" g":d.role==="buy"?"Buy":"Ref")+'</small><button class="eye icon" data-eye="'+u+'" aria-label="'+(o.hidden.has(d.id)?"Show ":"Hide ")+fe(d.name)+'">'+kt(o.hidden.has(d.id)?"off":"eye")+"</button></div>"+(o.expanded.has(d.id)?'<div class="partdata">'+$t("Size",In(d.size))+$t("Volume",(d.volume/1e3).toFixed(2)+" cm\xB3")+(d.role==="print"?$t("Est. filament",f.toFixed(1)+" g ("+e.mat.name+")"):"")+'<div class="row"><button class="soft" data-only="'+u+'">Isolate</button>'+(d.role==="print"?'<button class="soft" data-onbed="'+u+'">View on bed</button>':"")+"</div></div>":"")}).join(""):"",s=i.filter(l=>l.role==="print"),r=i.filter(l=>l.role==="buy"),a=i.filter(l=>l.role==="reference");o.side.innerHTML="<h3>Build parts</h3>"+n("3D Printable",s,s.length+" \xB7 ~"+e.massG.toFixed(1)+" g")+n("Hardware / Buy",r,r.length+" items")+n("Reference / Existing",a,a.length+" parts")+'<div class="stack">'+$t("Overall size",In(o.bounds.getSize(new R).toArray()))+ea()+"</div>"+(o.hidden.size?'<button id="all" class="menu">Show all parts</button>':"")+(s.length?'<hr><button id="goBed" class="white menu">'+kt("printer")+" Open 3D printer simulation</button>":"")+'<button id="goAsm" class="menu">'+kt("layers")+" Open parts assembly</button>",gt("[data-expand]","expand",l=>{let h=i[l].id;o.expanded.has(h)?o.expanded.delete(h):o.expanded.add(h),K.panel?.()}),gt("[data-pick]","pick",l=>K.select?.(i[l].id)),gt("[data-eye]","eye",l=>{let h=i[l].id;o.hidden.has(h)?o.hidden.delete(h):o.hidden.add(h),K.refresh?.(),K.bars?.(),K.panel?.()}),gt("[data-only]","only",l=>{o.hidden.clear(),i.forEach((h,c)=>{c!==+l&&o.hidden.add(h.id)}),o.selected=i[+l].id,K.refresh?.(),K.bars?.(),K.panel?.()}),gt("[data-onbed]","onbed",l=>{o.selected=i[+l].id,Hn("bed","steps")}),se("all",()=>{o.hidden.clear(),K.refresh?.(),K.bars?.(),K.panel?.()}),se("goBed",()=>Hn("bed","steps")),se("goAsm",()=>Hn("assembly","steps")),ta()}function vm(){let i=o.model.parts,e=i.filter(f=>f.role==="print"),t=i.filter(f=>f.role!=="print"),n=i.filter(f=>f.role==="buy"),s=f=>'<img alt="" src="'+K.thumb(f.map(m=>m.id))+'">',r=Ac(),a=Ti(),l=o.bedLayout?o.bedLayout.fits:!0,h=r.orcaError?'<details class="stack"><summary><span class="pill-amber">\u26A0 Analytical \xB7 OrcaSlicer error</span></summary><p>'+fe(r.orcaError)+"</p></details>":"",c=o.sliceError?'<div class="row stack"><span class="pill-warn">\u2715 '+fe(o.sliceError)+'</span><button id="retrySlice" class="soft">Retry</button></div>':"",d=e.length?'<div class="buildrow clickable '+(o.buildView==="bed"?"active":"")+'" id="cardPrint"><div class="row">'+s(e)+'<div class="grow"><b>Make the '+fe(e[0].name.toLowerCase())+(e.length>1?" and "+(e.length-1)+" more":"")+'</b><div class="row"><span class="'+(l?"pill-ok":"pill-warn")+'">'+(l?"\u2713 Fits "+a.bed[0]+"\xD7"+a.bed[1]+" mm":"\u2715 Exceeds bed")+'</span></div><div class="row actions"><button class="white" id="download">Download '+kt("down")+'</button><button id="simPrint">'+(o.buildView==="bed"?"Simulate":"View bed")+'</button><button id="how">Guide</button></div></div></div>'+(o.buildView==="bed"?'<div class="stack"><label class="field">Printer<select id="printerSel">'+mm().map(f=>'<option value="'+f.id+'" '+(f.id===o.printerId?"selected":"")+">"+fe(f.name)+"</option>").join("")+'</select></label><label class="field">Material<select id="matSel">'+gm().map(f=>'<option value="'+f.id+'" '+(f.id===o.printMat?"selected":"")+">"+fe(f.name)+" ("+fe(f.temp)+")</option>").join("")+'</select></label><div class="row"><label class="field grow">Layer<select id="layerSel">'+[.12,.16,.2,.28].map(f=>'<option value="'+f+'" '+(f===o.layerH?"selected":"")+">"+f.toFixed(2)+" mm</option>").join("")+'</select></label><label class="field grow">Infill<select id="infillSel">'+[15,20,40,100].map(f=>'<option value="'+f+'" '+(f===o.infillPct?"selected":"")+">"+f+"%</option>").join("")+'</select></label></div><div class="statgrid'+(o.sliceLoading?" busy":"")+'" aria-live="polite" aria-busy="'+o.sliceLoading+'"><div class="stat"><small>Est. filament</small><b>'+r.massG.toFixed(1)+" g \xB7 "+r.filamentM.toFixed(1)+' m</b></div><div class="stat"><small>Est. print time</small><b>~'+r.timeStr+'</b></div><div class="stat"><small>Layers</small><b>'+r.totalLayers+" ("+r.maxZ.toFixed(1)+' mm)</b></div><div class="stat"><small>Plate footprint</small><b>'+(o.bedLayout?o.bedLayout.footprint[0].toFixed(0)+"\xD7"+o.bedLayout.footprint[1].toFixed(0):"0\xD70")+" mm</b></div></div>"+c+h+"</div>":'<div class="row stack"><span class="num">1</span><div><b>Print '+e.length+" parts</b><p>"+e.map(f=>fe(f.name)).join(", ")+"</p></div></div>")+"</div>":'<div class="buildrow"><p>No printable parts (<code>role="print"</code>) in this model.</p></div>',u='<div class="buildrow clickable '+(o.buildView==="assembly"?"active":"")+'" id="cardAsm"><div class="row">'+s(i)+'<div class="grow"><b>Put it together</b><small>'+o.asmSteps.length+' interactive assembly steps</small><div class="row"><button class="'+(o.buildView==="assembly"?"white":"soft")+'" id="openAsm">'+(o.buildView==="assembly"?o.asmPlaying?"Pause":"Play assembly":"Animate assembly")+"</button></div></div></div>"+(o.buildView==="assembly"?'<div class="stack">'+o.asmSteps.map((f,m)=>'<button class="asm-step '+(m===o.asmIndex?"on":m<o.asmIndex?"done":"")+'" data-asm="'+m+'"><span class="num">'+(m+1)+'</span><div class="grow"><b>'+fe(f.title)+"</b><small>"+fe(f.note)+"</small></div></button>").join("")+"</div>":"<ol>"+o.model.steps.map(f=>"<li>"+fe(f)+"</li>").join("")+"</ol>")+"</div>";o.side.innerHTML=d+u+'<div class="buildrow row"><div class="tile">'+kt("list")+'</div><div class="grow"><b>What to buy</b><div class="row"><button id="copy" class="soft">Copy BOM '+kt("down")+"</button></div></div><small>"+n.length+" items</small></div>"+(t.length?'<div class="row buildrow clickable" id="cardParts">'+s(t)+'<div class="grow"><b>Parts list ('+i.length+")</b><small>"+e.length+" print \xB7 "+n.length+" buy \xB7 "+t.filter(f=>f.role==="reference").length+" ref</small></div></div>":"")+'<button id="package" class="menu">'+kt("share")+"Download build ZIP ("+a.bed[0]+" mm bed)</button>",se("download",f=>{f?.stopPropagation(),K.pop?.("share")}),se("simPrint",f=>{f?.stopPropagation(),o.buildView!=="bed"?Hn("bed","steps"):(o.printProgress=0,o.printPlaying=!0,o.printLastT=0,K.refresh?.(),K.bars?.())}),se("openAsm",f=>{f?.stopPropagation(),o.buildView!=="assembly"?Hn("assembly","steps"):Pc()}),se("cardPrint",f=>{!f.target.closest("button,select,input")&&o.buildView!=="bed"&&Hn("bed","steps")}),se("cardAsm",f=>{!f.target.closest("button,select,input")&&o.buildView!=="assembly"&&Hn("assembly","steps")}),se("cardParts",()=>Hn("parts","parts")),se("retrySlice",()=>gs(!1)),z("#printerSel")&&(z("#printerSel").onchange=f=>{o.printerId=f.target.value,no(),io(),K.fit?.(),K.refresh?.(),K.bars?.(),K.panel?.(),gs(!0)}),z("#matSel")&&(z("#matSel").onchange=f=>{o.printMat=f.target.value,to(),K.panel?.(),gs(!1)}),z("#layerSel")&&(z("#layerSel").onchange=f=>{o.layerH=+f.target.value,to(),K.panel?.(),gs(!1)}),z("#infillSel")&&(z("#infillSel").onchange=f=>{o.infillPct=+f.target.value,to(),K.panel?.(),gs(!1)}),gt("[data-asm]","asm",f=>{o.asmPlaying=!1,da(+f)}),se("package",()=>K.download?.("download.zip")),se("copy",()=>hs(i.map(f=>f.role+" \xB7 "+f.name+" ("+In(f.size)+")").join(`
`))),se("how",f=>{f?.stopPropagation(),o.popup.innerHTML="<h3>How to print</h3><p>Download the 3MF packed for <b>"+fe(a.name)+"</b> ("+a.bed.join(" \xD7 ")+" mm) and open it in Bambu Studio or OrcaSlicer. Confirm material ("+fe(r.mat.name)+"), "+o.layerH.toFixed(2)+" mm layer height, "+o.infillPct+"% infill, supports and clearances before printing.</p>"})}var ad=()=>[0,0,0,1,0,0,0],ri=[],Zi=ad(),zt=null,Gn=0,ji=0,ro=null,fa=!0,Yi,pa=!1,Lc=!0,rd=!1,oo=!1,Mt=()=>oo?[]:Yt(),_s=(i,e,t)=>Math.max(e,Math.min(t,i)),Sm=i=>i.type==="slide"?" mm":"\xB0",bm=(i,e)=>e.toFixed(1)+Sm(i),ma=()=>!oo&&o.model.motion?.qpos?.length?{frames:o.model.motion.qpos,fps:o.model.motion.fps,sweep:!0}:null,or=()=>zt?(zt.frames.length-1)*1e3/zt.fps:0;function ar(i=440,e=.065){if(fa||!Yi)return;let t=Yi.createOscillator(),n=Yi.createGain(),s=Yi.currentTime;t.type="sine",t.frequency.setValueAtTime(i,s),t.frequency.exponentialRampToValueAtTime(i*.56,s+e),n.gain.setValueAtTime(.065,s),n.gain.exponentialRampToValueAtTime(1e-4,s+e),t.connect(n).connect(Yi.destination),t.start(),t.stop(s+e)}function hb(){ji++,o.start=null,Ic(null,!0),o.controls.enabled=!0,o.canvas.style.cursor="",z("#rotateHint").hidden=!0}function ao(i=!1){oo=i,hb(),zt=ma(),o.elapsed=0,Gn=0,Lc=!0,pa=!1,ri=Mt().map(e=>e.initial),Zi=ad(),o.picked=null}function Tm(){let i=Object.fromEntries(Mt().map((n,s)=>[n.id,ri[s]])),e=fu(Mt(),i);return{world:new Map(Mt().map(n=>[n.id,e.get(n.parts[0])])),parts:e}}function ys(){if(o.mode!==1||$e())return;let{parts:i}=Tm(),[e,t,n,s,r,a,l]=Zi,h=new Nt(r,a,l,s),c=o.center.clone().sub(o.center.clone().applyQuaternion(h)).addScaledVector(new R(e,t,n),o.span);for(let u of o.group.children){let f=i.get(u.name);f?f.decompose(u.position,u.quaternion,u.scale):(u.position.copy(c),u.quaternion.copy(h))}let d=Mt()[Gn];z("#readout")&&(z("#readout").textContent=d?d.name+" \xB7 "+bm(d,ri[Gn]):"\u0394z "+(n*o.span).toFixed(1)+" mm"),z("#time")&&(z("#time").textContent=(o.elapsed/1e3).toFixed(2)+" / "+(or()/1e3).toFixed(2)+" s"),z("#scrub")&&(z("#scrub").value=o.elapsed),Mt().forEach((u,f)=>{let m=z("#drive"+f);m&&(m.value=ri[f],z("#value"+f).textContent=bm(u,ri[f]))}),ct()}function so(i){if(!zt)return;o.elapsed=_s(i,0,or());let e=o.elapsed*zt.fps/1e3,t=Math.min(Math.floor(e),zt.frames.length-1),n=zt.frames[t],s=zt.frames[t+1]||n,r=e-t,a=(l,h)=>l+(s[h]-l)*r;if(Mt().length)ri=n.map((l,h)=>_s(a(l,h),...Mt()[h].limits));else{let l=c=>new Nt(c[4],c[5],c[6],c[3]),h=l(n).slerp(l(s),r);Zi=[...n.slice(0,3).map(a),h.w,h.x,h.y,h.z],!pa&&zt.impact!=null&&e>=zt.impact&&(ar(155,.14),pa=!0)}ys()}function Ki(){Lc=!1,z("#rotateHint").hidden=!0}async function od(i){Ki(),o.start=null;let e=++ji,t={free:oo,revision:o.model.versions.length,pose:Mt().length?ri:Zi,...i};try{let n=await fetch("try",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}),s=await n.json();if(e!==ji)return;if(!n.ok||!s.frames?.length)throw Error(s.error||"Restart the scene to continue.");zt=s,o.elapsed=0,pa=!1,o.start=performance.now(),ar(370),K.bars(),so(0)}catch(n){e===ji&&(Ot(n.message,4500),K.bars())}}function xs(i){if(Ki(),$e()){o.checking=!1,Gt(),o.start=null;let e=i>0?30:i<0?60:0;o.elapsed=e*1e3/o.study.fps,xn(e),ar(),K.bars();return}if(Mt().length){let e=ri.slice(),t=Mt()[Gn];e[Gn]=i===0?t.initial:t.limits[i>0?1:0],od({target:e})}else i||(Zi=ad(),Zi[2]=.52,ys()),od({velocity:[-i*2.8,0,0,0,-i*1.6,0]})}function ga(){ao(oo),o.spin=!1,o.poseIndex=0,o.checking=!1,Gt(),Lc=!1,$e()&&xn(0),K.refresh(),K.bars(),K.panel(),ar(280)}function Dc(){if(ji++,Ki(),o.start!==null){o.start=null,K.bars();return}if(!zt){if(!Mt().length){xs(0);return}zt=ma()}zt&&(o.elapsed>=or()&&(o.elapsed=0,pa=!1),o.start=performance.now()-o.elapsed/o.runSpeed,so(o.elapsed),ar(),K.bars())}function wm(i){let e=Math.max(0,i-o.start)*o.runSpeed;if(e>=or()){if(zt.sweep&&rd){o.start=i,so(0);return}o.start=null,so(or()),zt.fell?(ga(),Ot("Off the desk \xB7 returned to start")):K.bars()}else so(e)}function Em(){let i=Mt().map((e,t)=>'<label class="jointControl"><span class="row"><span class="grow">'+fe(e.name)+'</span><b id="value'+t+'"></b></span><input type="range" id="drive'+t+'" min="'+e.limits[0]+'" max="'+e.limits[1]+'" step=".01" aria-label="'+fe(e.name)+'"><small>'+e.limits.join(" \u2026 ")+Sm(e)+" \xB7 "+e.torque+(e.type==="slide"?" N":" N\xB7m")+" limit</small></label>").join("");o.side.innerHTML="<small>MuJoCo \xB7 simulated</small><h3>"+(i?"Joint controls":"Rigid body")+"</h3>"+i+(i?'<p>Drag a moving part to pose it. Use the arrows for a driven move. Joint limits and drive forces are modeled. Part contacts are excluded.</p><button class="white" id="sweep">Run '+ +(o.model.motion.qpos.length-1)/o.model.motion.fps+" s sweep</button>"+Ht("loop","Loop sweep",rd):"<p>Drag to lift, then release to drop or throw. The assembly moves as one convex body under gravity. Only the desktop has contact.</p>")+"<hr><h3>Workshop</h3>"+Ht("spin","Orbit camera",o.spin)+Ht("props","Desk accessories",o.showTools)+Ht("lamp","Task lamp",o.lampOn)+"<p>Drag the background to orbit. Use \u2190 / \u2192 to move and R to restart.</p>",Mt().forEach((e,t)=>{let n=z("#drive"+t);n.oninput=()=>{Ki(),ji++,o.start=null,o.elapsed=0,zt=ma(),Gn=t,ri[t]=+n.value,K.bars(),ys()}}),se("sweep",()=>{ji++,o.start=null,zt=ma(),o.elapsed=0,Dc()}),z("#loop")&&(z("#loop").onchange=e=>rd=e.target.checked),ys()}function Am(){if(Yt().length){let r=z("#source");r.querySelector("small")?.remove(),r.insertAdjacentHTML("beforeend",'<select id="trialKind" aria-label="Physics mode"><option value="drive">Joint motion</option><option value="free">Free body</option></select>'),z("#trialKind").value=oo?"free":"drive",z("#trialKind").onchange=a=>{ao(a.target.value==="free"),o.spin=!1,o.selected="",K.refresh(),K.bars(),K.panel()}}let i=Mt()[Gn],e=i?.type==="hinge",t=e?"Turn":i?"Slide":"Push",n=Mt().length>1?'<select id="axisPick" aria-label="Active joint">'+Mt().map((r,a)=>'<option value="'+a+'">'+fe(r.name)+"</option>").join("")+"</select>":"",s=o.start!==null?"Pause":zt?o.elapsed&&o.elapsed<or()?"Resume":"Play motion":"Drop";z("#bottom").innerHTML='<div class="row playback">'+it("restart","","Restart","","Restart")+it("play",o.start!==null?"pause":"play",s)+'<input type="range" id="scrub" aria-label="Simulation time" min="0" max="'+or()+'" step="1" '+(zt?"":"disabled")+'><span id="time"></span><select id="rate" aria-label="Speed">'+[.25,.5,1,2].map(r=>'<option value="'+r+'" '+(r===o.runSpeed?"selected":"")+">"+r+"\xD7</option>").join("")+'</select></div><div class="row lower">'+n+'<span id="readout"></span>'+it("left","",t+" left","","\u2190 "+t)+it("homePose","",i?"Return to initial position":"Drop","",i?"Home":"Drop")+it("right","",t+" right","",t+" \u2192")+"</div>",z("#axisPick")&&(z("#axisPick").value=Gn,z("#axisPick").onchange=r=>{Gn=+r.target.value,K.bars()}),se("left",()=>xs(i&&!e?-1:1)),se("right",()=>xs(i&&!e?1:-1)),se("homePose",()=>xs(0)),se("restart",ga),se("play",Dc),z("#scrub").oninput=r=>{ji++,o.start=null,Ki(),so(+r.target.value),z("#play").innerHTML=kt("play"),z("#play").setAttribute("aria-label","Play motion")},z("#rate").onchange=r=>{o.runSpeed=+r.target.value,o.start!==null&&(o.start=performance.now()-o.elapsed/o.runSpeed)},ys()}function Rm(){let i=it("mute",fa?"quiet":"sound",fa?"Unmute effects":"Mute effects","icon");z("#bottom .playback").insertAdjacentHTML("beforeend",i),se("mute",()=>{if(!Yi&&window.AudioContext&&(Yi=new AudioContext),!Yi){Ot("Audio unavailable");return}fa=!fa,Yi.resume(),ar(600),K.bars()});let e=z("#rotateHint");o.stage.classList.toggle("recording",$e()),e.hidden=!Lc||o.tool!==""||o.start!==null,e.textContent=$e()?"\u2190  Turn left":Mt().length?Mt()[Gn].type==="slide"?"Slide to limit  \u2192":"\u2190  Turn left":"Lift & drop  \u2193",e.title=$e()?"Drag the robot sideways to scrub recorded poses":Mt().length?"Drag a moving part to set its pose":"Drag the model to lift and release it",e.onclick=()=>xs($e()||Mt().length?1:0)}function ld(i){let e=o.canvas.getBoundingClientRect();return o.ray.setFromCamera({x:2*(i.clientX-e.left)/e.width-1,y:1-2*(i.clientY-e.top)/e.height},o.camera),o.ray.ray}function ub(i){if(o.mode!==1||o.checking||ro||!i.isPrimary||i.button!==0||o.busy)return;ld(i);let e=$e()?o.study.parts.map(r=>r.object):o.group.children,t=o.ray.intersectObjects(e.filter(r=>r.visible),!1)[0];if(!t)return;let n=Mt().findIndex(r=>r.parts.includes(t.object.name));if(!$e()&&Mt().length&&n<0)return;let s={id:i.pointerId,x:i.clientX,y:i.clientY,frame:o.poseIndex,home:Zi.slice(),time:performance.now(),velocity:[0,0,0,0,0,0],moved:!1};if(!(Ct()&&(s.live=Zp(t),!s.live))){if(!$e()&&Mt().length){let r=Mt()[n],a=Tm().world.get(r.parent)||new De;s.axis=new R(...r.axis).transformDirection(a),s.pivot=new R(...r.pivotMm).applyMatrix4(a),s.plane=new nn().setFromNormalAndCoplanarPoint(s.axis,s.pivot),s.arm=t.point.clone().sub(s.pivot).projectOnPlane(s.axis),s.index=n,s.initial=ri[n],s.slide=r.type==="slide"}ro=s,o.controls.enabled=!1,o.spin=!1,o.camTween=null,o.dampingTicks=0,o.down=null,o.canvas.setPointerCapture(i.pointerId),o.canvas.style.cursor="grabbing",i.stopImmediatePropagation()}}function db(i){let e=ro;if(!e||i.pointerId!==e.id)return;i.stopImmediatePropagation();let t=i.clientX-e.x,n=i.clientY-e.y;if(!e.moved&&Math.hypot(t,n)<4)return;e.moved||(e.moved=!0,ji++,o.start=null,Ki(),Gt(),$e()||(Gn=e.index??0,zt=ma(),o.elapsed=0),K.bars());let s=(o.camera.top-o.camera.bottom)/o.camera.zoom/o.canvas.clientHeight;if(Ct()&&e.live){Kp(e.live,t*s/o.span,n*s/o.span,i.shiftKey);return}if($e()){let h=_s(e.frame+t*s/o.span*65,0,o.study.frames-1);o.elapsed=h*1e3/o.study.fps,xn(h);return}let r=new R().setFromMatrixColumn(o.camera.matrixWorld,0),a=new R().setFromMatrixColumn(o.camera.matrixWorld,1),l=r.multiplyScalar(t*s).addScaledVector(a,-n*s);if(e.index!=null){let h=Mt()[e.index],c=ld(i),d=t*s/o.span*120;if(e.slide){let u=1-c.direction.dot(e.axis)**2;d=u>.03?l.dot(e.axis)/u:-n*s}else if(Math.abs(c.direction.dot(e.axis))>.1&&e.arm.length()>o.span*.015){let u=c.intersectPlane(e.plane,new R);if(u){let f=u.sub(e.pivot);d=Vs.radToDeg(Math.atan2(e.axis.dot(e.arm.clone().cross(f)),e.arm.dot(f)))}}ri[e.index]=_s(e.initial+d,...h.limits)}else{l.divideScalar(o.span);let h=performance.now(),c=Math.max(.016,(h-e.time)/1e3),d=[_s(e.home[0]+l.x,-1.3,1.3),_s(e.home[1]+l.y,-.56,.56),_s(e.home[2]+Math.max(l.z,-n*s/o.span*.55),e.home[2],1.1)];for(let u=0;u<3;u++)e.velocity[u]=_s((d[u]-Zi[u])/c,-3,3),Zi[u]=d[u];e.time=h}ys()}function Ic(i,e=!1){let t=ro;!t||i&&i.pointerId!==t.id||(ro=null,o.controls.enabled=!0,o.canvas.style.cursor="",o.canvas.hasPointerCapture(t.id)&&o.canvas.releasePointerCapture(t.id),i?.stopImmediatePropagation(),!e&&(t.moved?!$e()&&t.index==null?(performance.now()-t.time>120&&t.velocity.fill(0),od({velocity:t.velocity})):ar(280):$e()?_c(i):t.index!=null?(Gn=t.index,K.bars(),o.tool!=="rotate"&&K.openTool("rotate")):xs(0)))}var Mm=0;function fb(i){if(o.mode!==1||ro||i.buttons||i.pointerType!=="mouse"||o.busy)return;if(o.checking){o.canvas.style.cursor="crosshair";return}if(performance.now()-Mm<55)return;Mm=performance.now(),ld(i);let e=$e()?o.study.parts.map(s=>s.object):o.group.children,t=o.ray.intersectObjects(e.filter(s=>s.visible),!1)[0],n=t&&(Ct()?!t.object.name.startsWith("Fixed"):$e()||!Mt().length||Mt().some(s=>s.parts.includes(t.object.name)));o.canvas.style.cursor=n?"grab":""}function Cm(){o.canvas.addEventListener("pointermove",fb),o.canvas.addEventListener("pointerdown",ub,!0),o.canvas.addEventListener("pointermove",db,!0),o.canvas.addEventListener("pointerup",Ic,!0);for(let i of["pointercancel","lostpointercapture"])o.canvas.addEventListener(i,e=>Ic(e,!0),!0);window.addEventListener("blur",()=>Ic(null,!0))}function Lm(){return Math.pow(10,Math.floor(Math.log10(o.span/12)))*([1,2,5,10].find(i=>i>=o.span/17/Math.pow(10,Math.floor(Math.log10(o.span/12))))||10)}function Fc(i,e,t=1,n=420){if(!o.cameraReady||n<=0){o.camTween=null,o.camera.position.copy(i),o.controls.target.copy(e),o.camera.zoom=t,o.cameraReady=!0,Ei(),o.controls.update();return}o.camTween={t0:performance.now(),dur:n,p0:o.camera.position.clone(),p1:i.clone(),tA:o.controls.target.clone(),tB:e.clone(),z0:o.camera.zoom,z1:t},Ei(),ct()}function Ei(){let i=o.stage.clientWidth,e=o.stage.clientHeight,t=i/e;if(!i||!e)return;let n=o.side.offsetWidth,s=i>770&&n?Math.ceil((n+12)/2):0,r=(i-s*2)/e,a;if(o.mode===1)a=o.span*Math.max(($e()?[3.35,2.49,2.9,6.09]:[3.05,1.74,2.66,6.09])[o.deskView],[4.4,$e()?1.28:1.94,3.98,8.85][o.deskView]/r);else if(o.mode===2&&o.buildView==="bed"){let[h,c]=Ti().bed;a=Math.max(h,c)*1.46/Math.min(1,r)}else{let h=o.mode===2&&o.buildView==="assembly"?.32:o.explodeCurrent*.006;a=o.span*(1.6+h)/Math.min(1,r)}let l=o.mode===2&&o.buildView==="bed"?Math.max(o.span,Math.max(...Ti().bed))*40:o.span*100;Object.assign(o.camera,{left:-a*t/2,right:a*t/2,top:a/2,bottom:-a/2,near:.01,far:l}),o.camera.setViewOffset(i,e,s,o.mode===1&&o.deskView===0?-e*.018:7,i,e),o.camera.updateProjectionMatrix(),ct()}function Wn(i=0,e=!1){if(o.camera.up.set(0,o.up===1?1:0,o.up===2?1:0),o.mode===2&&o.buildView==="bed"){o.camera.up.set(0,0,1);let[r,a,l]=Ti().bed,h=o.bedLayout?.maxZ||20,c=new R(r/2,a/2,Math.min(l*.22,Math.max(18,h*.75))),d=new R(.62,-1,.62).normalize();Fc(c.clone().addScaledVector(d,Math.max(r,a)*4.5),c,1,e?0:440);return}let t=[[.72,-1,.68],[0,-1e-4,1],[0,-1,1e-4],[1,0,1e-4]][i],n=new R(...o.mode===1?[[.33,-1,.7],[.5,-1,$e()?.32:.95],[0,-1e-5,1],[.36,-1,.37]][o.deskView]:t).normalize();o.up===1&&n.applyAxisAngle(new R(1,0,0),-Math.PI/2);let s=o.center.clone();o.mode===1&&(s.z=o.bounds.min.z+o.span*(o.deskView===3?.91:$e()?o.deskView===1?.81:.56:o.deskView===0?.17:(o.center.z-o.bounds.min.z)/o.span)),Fc(s.clone().addScaledVector(n,o.span*9),s,1,e?0:420)}function Nc(){let i=o.stage.clientWidth,e=o.stage.clientHeight;if(!i||!e)return;let t=Math.min(window.devicePixelRatio||1,2);o.renderer.getPixelRatio()!==t&&o.renderer.setPixelRatio(t),o.renderer.setSize(i,e,!1),Ei()}function yn(){ct(),o.issue&&(o.issue=null,ot()),o.showGeoSpecOverlay?ms():hn(o.marks),o.points=[],o.badge.textContent=o.measure?"Pick two surface points":""}function Bc(){o.grid&&(o.scene.remove(o.grid),o.grid.dispose());let i=o.spacing>0?o.spacing:Lm(),e=Math.min(240,Math.max(24,Math.ceil(o.span*2.5/i)*2));o.grid=new Go(i*e,e,10902062,3287845),o.up===2&&(o.grid.rotation.x=Math.PI/2),o.grid.position.copy(o.center),o.grid.position.setComponent(o.up,o.bounds.min.getComponent(o.up)-o.span*.002),o.grid.material.transparent=!0,o.grid.material.opacity=.62,o.grid.material.depthWrite=!1,o.grid.material.onBeforeCompile=t=>{t.vertexShader=`varying vec3 gp;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 gp=position;`),t.fragmentShader=`varying vec3 gp;
`+t.fragmentShader.replace("#include <opaque_fragment>","diffuseColor.a *= 1.0-smoothstep("+(.37*o.span).toFixed(5)+","+(1.31*o.span).toFixed(5)+`,length(gp));
#include <opaque_fragment>`)},o.grid.material.customProgramCacheKey=()=>String(o.span),o.scene.add(o.grid),ct()}function ot(){if(!o.model)return;let i=o.mode===2&&o.buildView==="bed",e=o.mode===2&&o.buildView==="assembly",t=o.mode===2&&o.buildView==="parts";if(o.grid.visible=o.spacing!==0&&o.mode===0||e||t,o.grid.position.setComponent(o.up,o.bounds.min.getComponent(o.up)-o.span*(.002+(o.mode===0?o.explodeCurrent*.0045:0))),o.cut.normal.set(0,0,0).setComponent(o.axis,-o.flip),o.cut.constant=o.plane*o.flip,o.mode===1&&kp(),o.bench.visible=o.mode===1,o.bench.scale.setScalar(o.span),o.bench.position.copy(o.center),o.bench.position.z=o.bounds.min.z,o.printerGroup.visible=i,o.asmGuideGroup.visible=e,o.controls.maxPolarAngle=o.mode===1||i?Math.PI*.485:Math.PI,o.skyLight.intensity=o.mode===1?1.22:i?1.55:1.84,o.sun.intensity=o.mode===1?2.14:i?1.95:1.74,o.mode===1&&vi(),zp(),i){io();let[a,l,h]=Ti().bed,c=Math.max(a,l);o.sun.position.set(a*.12,-l*.55,h*1.45),o.sun.target.position.set(a/2,l/2,0),Object.assign(o.sun.shadow.camera,{left:-c*.9,right:c*.9,bottom:-c*.9,top:c*.9,near:c*.1,far:c*4}),o.sun.shadow.normalBias=c*.0022,o.sun.shadow.camera.updateProjectionMatrix()}else{o.sun.position.copy(o.center).addScaledVector(new R(-1,-1.7,3),o.span),o.sun.target.position.copy(o.center);let a=o.span*(o.mode===1?3.7:1);o.sun.shadow.camera.right!==a&&(Object.assign(o.sun.shadow.camera,{left:-a,right:a,bottom:-a,top:a,near:o.span*.04,far:o.span*8}),o.sun.shadow.camera.updateProjectionMatrix()),o.sun.shadow.normalBias=o.span*.0026}o.floor.visible=!1,o.renderer.shadowMap.enabled=o.mode===1||i||o.style===2;let n=e?_m():null,s=o.model.pcb?.referencePartId||"pcb_board",r=new Set;if(o.showGeoSpecOverlay&&o.checks.report)for(let a of rr())for(let l of a.parts||[])r.add(l);o.group.children.forEach((a,l)=>{let h=o.model.parts[l],c=a.material;if(i){let x=h.role==="print";a.visible=x&&!o.hidden.has(a.name);let g=o.bedLayout?.offsets[a.name];g?a.position.set(g[0],g[1],g[2]):a.position.set(0,0,0),a.quaternion.identity(),a.scale.set(1,1,1);let p=o.bedLayout?.overflowIds.has(a.name);c.color.set(p?"#e85a4f":h.color),c.emissive.set(a.name===o.selected?7548936:p?4526604:0),c.metalness=.06,c.roughness=.52,c.transparent=!1,c.opacity=1,c.depthWrite=!0,a.children[0].visible=o.printProgress>=.999,a.traverse(w=>{w.material.clippingPlanes=o.printProgress<.999?[o.printCut]:[]});return}if(e){let x=n.get(a.name)||{phase:"done",off:null};if(a.visible=!o.hidden.has(a.name),x.phase==="active"&&x.off){let w;if(o.asmT<.78)w=1-Qo(o.asmT/.78);else{let b=(o.asmT-.78)/.22;w=-Math.sin(b*Math.PI)*Math.exp(-b*2.8)*.04}a.position.copy(x.off).multiplyScalar(w);let E=Math.max(0,w)*.095;a.rotation.set(E*(x.tiltX||0),E*(x.tiltY||0),0)}else o.asmIndex===o.asmSteps.length-1&&$s()?pu(a,a.name):(a.position.set(0,0,0),a.quaternion.identity(),a.scale.set(1,1,1));c.color.set(h.color);let g=x.phase==="active"&&o.asmT>=.78?Math.sin((o.asmT-.78)/.22*Math.PI):0;c.emissive.set(x.phase==="active"?g>.15?9979149:7680265:a.name===o.selected?7548936:0),c.metalness=.08,c.roughness=.55;let p=x.phase==="future";c.transparent=p,c.opacity=p?.14:1,c.depthWrite=!p,a.children[0].visible=!p,a.traverse(w=>{w.material.clippingPlanes=[]});return}let d=o.mode===0&&o.showPcb3d&&o.explodeCurrent<.5&&h.role==="reference"&&a.name===s;a.visible=!o.hidden.has(a.name)&&!d;let u=o.mode===0&&o.explodeCurrent>.01?a.userData.split.clone().multiplyScalar(o.explodeCurrent/75):null;pu(a,a.name,u),c.color.set(o.style===1?["#cd7741","#78ada0","#919cae","#be8bb7","#cab674"][l%5]:h.color),c.metalness=o.mode===1?.08:o.style===2?.27:0,c.roughness=o.mode===1?.48:o.style===2?.37:.82;let f=o.mode===0&&o.xrayEnclosure&&h.role==="print";c.transparent=o.transparent||f,c.opacity=f?.24:o.transparent?.31:1,c.depthWrite=!c.transparent,a.children[0].visible=o.edges&&o.mode!==1;let m=!!o.issue?.parts?.includes(a.name),_=o.showGeoSpecOverlay&&r.has(a.name);if(c.emissive.set(a.name===o.selected?7548936:m?7216406:_?4002318:0),o.issue?.parts?.length){let x=o.issue.parts.includes(a.name);c.transparent=!0,c.opacity=x?.65:.12,c.depthWrite=!1,a.children[0].visible=x}a.traverse(x=>{x.material.clippingPlanes=o.section&&o.mode===0?[o.cut]:[]})}),o.mode===1&&!$e()&&ys(),ua(),(o.showGeoSpecOverlay||o.issue)&&ms(),i&&to(),e&&xm(n),ct()}function Dm(){ao(),hn(o.group),o.thumbCache.clear(),lm(),us(),o.start=null,o.elapsed=0;for(let t of o.model.parts){let n=new rt;n.setAttribute("position",new st(t.v,3)),n.setIndex(t.f);let s=n.toNonIndexed();s.computeVertexNormals();let r=new Ye(s,new Ut({color:t.color,side:qt}));r.castShadow=!0,r.receiveShadow=!0,r.material.clipShadows=!0,r.name=t.id,r.add(new Cn(new Oi(n,25),new Vt({color:1117708,transparent:!0,opacity:.55}))),o.group.add(r),n.dispose()}o.bounds=new Bt().setFromObject(o.group),o.bounds.getCenter(o.center),o.span=Math.max(...o.bounds.getSize(new R).toArray()),o.plane=o.center.getComponent(o.axis),Bc(),o.sun.position.copy(o.center).addScaledVector(new R(-1,-1.7,3),o.span),o.sun.target.position.copy(o.center),Object.assign(o.sun.shadow.camera,{left:-o.span,right:o.span,bottom:-o.span,top:o.span,near:o.span*.1,far:o.span*6}),o.sun.shadow.normalBias=o.span*.0026,o.sun.shadow.bias=-42e-5,o.sun.shadow.camera.updateProjectionMatrix(),o.floor.scale.setScalar(o.span*6),o.floor.position.copy(o.center),o.floor.position.z=o.bounds.min.z-.025;let i=o.group.children.map(t=>new Bt().setFromObject(t)),e=i.map((t,n)=>n).sort((t,n)=>i[t].min.z-i[n].min.z||i[n].max.z-i[t].max.z);o.group.children.forEach((t,n)=>{let s=i[n].getCenter(new R).sub(o.center);s.z=0,s.length()>o.span*.12&&s.normalize().multiplyScalar(.17*o.span),s.z=o.span*(e.indexOf(n)/Math.max(1,e.length-1)-.5)*.62,t.userData.split=s}),document.title=o.model.title+" \xB7 Benchform",z("#history").textContent="v"+o.model.versions.length,z("#test").hidden=!$s()&&!o.model.hasStudy,o.showPcb3d&&id()&&wc(),o.sliceReport=null,no(),Rc(),sd(),Wn(0,!o.cameraReady),ot(),dt(),wt()}function hd(i,e=!1){let t=i&&!o.modelStale;o.modelStale=!!i;let n=z("#reload");n&&(n.classList.toggle("stale",o.modelStale),n.setAttribute("aria-label",o.modelStale?"model.py changed \xB7 Reload":"Reload model.py")),t&&o.tool==="checks"&&wt(),e&&t&&Ot("Project files updated on disk \u2014 click Reload to refresh",5e3)}async function ud(i){if(!o.busy){o.busy=!0,o.side.inert=!0,Ot(i?"Updating design\u2026":"Loading design\u2026",0);try{let e=await fetch(i?"save":"scene",i?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({p:i,revision:o.model.versions.length})}:{}),t=await e.json();if(!e.ok)throw Error(t.error);!o.model&&t.parts.length&&o.expanded.add(t.parts[0].id),o.model=t,o.draft=null,hd(t.modelChanged),Dm(),Ot(i?"Saved \xB7 v"+o.model.versions.length:""),!i&&["#try","#workshop"].includes(location.hash)&&queueMicrotask(()=>_a(1))}catch(e){Ot(e.message,o.model?4200:0)}finally{o.busy=!1,o.side.inert=!1}}}async function pb(){if(!(o.busy||!o.model)){o.busy=!0,o.side.inert=!0,Ot("Reloading model.py\u2026",0);try{let i=await fetch("reload",{method:"POST"}),e=await i.json();if(!i.ok)throw Error(e.error);o.model=e,o.draft=null,hd(!1),Dm(),Ot(e.schemaReset?"Reloaded model.py \xB7 parameters reset to new defaults":"Reloaded model.py \xB7 v"+o.model.versions.length)}catch(i){Ot(i.message,5500)}finally{o.busy=!1,o.side.inert=!1}}}async function Pm(){if(!(o.busy||!o.model||document.visibilityState!=="visible"))try{let i=await fetch("status");if(!i.ok)return;let e=await i.json();hd(e.modelChanged,!0)}catch{}}function dt(){let i=z("#tools"),e=z("#bottom");z("nav .on")?.classList.remove("on"),Ys("nav button")[o.mode].classList.add("on");let t=!!(o.explosion||o.section||o.transparent||o.xrayEnclosure||o.hidden.size||o.style||du()||!o.edges||o.spacing!==-1||o.up!==2||o.camera.zoom!==1);if(o.mode||(i.innerHTML=(t?it("reset","","Reset","","Reset")+it("options","down","Pose and view options","tiny"):"")+it("views","cube","Views")+it("explode","explode","Explode")+it("section","section","Section")+it("display","display","Display")+(id()?it("pcb","pcb","PCB Inspector","","PCB"):"")+it("parts","","Parts","","Parts")),o.mode===1&&(i.innerHTML=["Desk","Close-up","Top","Room"].map((n,s)=>'<button data-desk="'+s+'" aria-pressed="'+(o.deskView===s)+'" class="'+(o.deskView===s?"on":"")+'">'+n+"</button>").join("")+"<i></i>"+it("rotate","rotate","Motion and workshop settings","","Motion"),i.prepend(i.querySelector('[data-desk="3"]')),gt("[data-desk]","desk",n=>{o.deskView=+n,o.spin=!1,Wn(),dt(),wt()})),o.mode===2){let n=o.model.parts.some(s=>s.role==="print");i.innerHTML=(n?it("bview-bed","printer","3D Printer simulation",o.buildView==="bed"?"on":"","Print bed"):"")+it("bview-assembly","layers","Step-by-step parts assembly",o.buildView==="assembly"?"on":"","Assembly")+it("bview-parts","cube","Inspect build parts",o.buildView==="parts"?"on":"","Parts")+"<i></i>"+it("steps","list","Build steps","","Steps")}if(e.hidden=o.mode===2&&o.buildView==="parts"&&!o.hidden.size,o.mode===2&&o.buildView==="bed")e.innerHTML='<div class="row playback">'+it("printRestart","","Restart print","","Restart")+it("printPlay",o.printPlaying?"pause":"play",o.printPlaying?"Pause print simulation":"Play print simulation","","")+'<input id="printScrub" aria-label="Print layer progress" type="range" min="0" max="1000" value="'+Math.round(o.printProgress*1e3)+'"><span id="printLayer"></span><select id="printSpeed" aria-label="Simulation speed">'+[1,2,4].map(n=>'<option value="'+n+'" '+(n===o.printSpeed?"selected":"")+">"+n+"\xD7</option>").join("")+'</select></div><div class="row lower"><span id="printMeta"></span><button id="fitBed">Fit bed</button></div>';else if(o.mode===2&&o.buildView==="assembly"){let n=o.asmSteps[o.asmIndex]||{title:"Assembly"};e.innerHTML=it("asmPrev","prev","Previous step")+it("asmPlay",o.asmPlaying?"pause":"play",o.asmPlaying?"Pause assembly":"Play assembly","","")+it("asmNext","next","Next step")+'<span id="asmMeta">Step '+(o.asmIndex+1)+" / "+Math.max(1,o.asmSteps.length)+" \xB7 "+fe(n.title)+"</span>"+it("asmRestart","","Restart assembly","","Restart")}else o.mode===2&&o.buildView==="parts"?e.innerHTML=o.hidden.size?it("showAllBuild","","Show all parts","","Show all parts"):"":e.innerHTML=o.mode===0?it("pointer","pointer","Select")+it("options2","down","Pointer tools","tiny")+it("measure","measure","Measure")+it("edit","edit","Edit by hand")+it("change","change","Change","","Change"):"";z("#safety").hidden=o.mode===1||o.mode===2&&o.buildView!=="parts";for(let n of["views","explode","section","display","pcb","parts","edit","steps","rotate"]){let s=z("#"+n);s&&(s.classList.toggle("on",o.tool===n||n==="explode"&&!!o.explosion||n==="section"&&o.section||n==="display"&&(o.transparent||o.xrayEnclosure)||n==="pcb"&&o.showPcb3d),s.onclick=()=>dd(n))}se("bview-bed",()=>Hn("bed","steps")),se("bview-assembly",()=>Hn("assembly","steps")),se("bview-parts",()=>Hn("parts","parts")),se("printPlay",Cc),se("printRestart",()=>{o.printPlaying=!1,o.printProgress=0,ot(),dt(),Cc()}),se("fitBed",()=>Wn()),z("#printScrub")&&(z("#printScrub").oninput=n=>{o.printPlaying=!1,o.printProgress=+n.target.value/1e3,ot(),z("#printPlay").innerHTML=kt("play")}),z("#printSpeed")&&(z("#printSpeed").onchange=n=>o.printSpeed=+n.target.value),se("asmPrev",()=>{o.asmPlaying=!1,da(o.asmIndex-1)}),se("asmNext",()=>{o.asmPlaying=!1,da(o.asmIndex+1)}),se("asmPlay",Pc),se("asmRestart",()=>{o.asmPlaying=!1,da(0)}),se("showAllBuild",()=>{o.hidden.clear(),ot(),dt(),wt()}),o.mode===2&&o.buildView==="bed"&&to(),z("#pointer")?.classList.toggle("on",!o.measure&&o.tool!=="edit"),z("#measure")?.classList.toggle("on",o.measure),se("pointer",()=>{o.measure=!1,o.tool="",yn(),dt(),wt()}),se("measure",()=>{o.measure=!o.measure,o.tool="",yn(),dt(),wt()}),se("options2",()=>wi("pointer","low")),se("options",()=>wi("options")),se("change",()=>wi("request","low")),se("reset",Nm),Vp(),o.stage.classList.toggle("trying",o.mode===1),document.title=($e()?"Reachy 120% \xB7 Rev J":o.model.title)+" \xB7 Benchform",o.mode===1&&($e()||Am(),Ct()||Rm(),se("restart",ga)),$p(),Ec()}function dd(i){!o.model||o.busy||(dn(),i==="explode"&&(o.explosion=o.tool==="explode"?0:o.explosion||75,Ei()),i==="section"&&(o.section||(o.plane=o.center.getComponent(o.axis)),o.section=o.tool!=="section"),o.tool=o.tool===i?"":i,i==="explode"&&(o.tool=o.explosion?i:""),i==="section"&&(o.tool=o.section?i:""),i==="edit"&&(o.measure=!1),i==="pcb"&&o.tool==="pcb"&&o.showPcb3d&&wc(),yn(),ot(),dt(),wt())}function Nm(){o.explosion=0,o.section=!1,o.transparent=!1,o.xrayEnclosure=!1,o.measure=!1,o.style=0,o.edges=!0,o.spacing=-1,o.up=2,o.flip=1,o.axis=0,us(),o.selected="",o.tool="",o.hidden.clear(),Bc(),yn(),Wn(),ot(),dt(),wt()}function _a(i){!o.model||o.busy||(ds(),ao(),dn(),o.mode=i,o.poseIndex=0,o.checking=!1,Gt(),o.start=null,o.elapsed=0,o.spin=!1,o.stamp=0,o.printPlaying=!1,o.asmPlaying=!1,o.controls.maxPolarAngle=o.mode===1?Math.PI*.465:Math.PI,Nm(),i===2&&(o.explodeCurrent=0,o.buildView=o.model.parts.some(e=>e.role==="print")?"bed":"assembly",o.printProgress=1,no(o.sliceReport),Rc(),o.asmIndex=0,o.asmT=1,o.asmDemoT=0,o.buildView==="bed"&&(io(),gs(!1))),o.tool=i===2?"steps":"",o.stage.style.background=i===1?"radial-gradient(ellipse at 42% 58%,#29282580,#0b0b0bbe),repeating-linear-gradient(18deg,#1b1a19 0px,#201f1d 2px,#1c1c1b 5px)":i===2&&o.buildView==="bed"?"radial-gradient(ellipse at 48% 54%,#38291f,#110f0d)":"",z("#rotateHint").hidden=!0,i===1&&o.model.hasStudy&&!o.study?xu(!0):i===1&&Ct()&&ra(),Wn(),ot(),dt(),wt())}function Uc(){if(Ct()){vc("Space");return}if(Ki(),$e()){o.checking=!1,Gt(),o.elapsed>=(o.study.frames-1)*1e3/o.study.fps&&(o.elapsed=0),o.start=o.start===null?performance.now()-o.elapsed/o.runSpeed:null,dt(),ct();return}Dc()}function Oc(i){o.selected=i,ot(),Ys(".part").forEach(e=>e.classList.toggle("sel",e.dataset.id===i)),!o.measure&&i&&o.tool==="parts"&&(o.expanded.add(i),wt())}function mb(){if(o.mode===2){ym();return}let i=Yt();o.side.innerHTML=o.model.parts.map((e,t)=>'<div class="row part '+(o.selected===e.id?"sel ":"")+(o.expanded.has(e.id)?"open ":"")+(o.hidden.has(e.id)?"dim":"")+'" data-id="'+e.id+'"><button class="tiny" data-expand="'+t+'" aria-label="Details of '+fe(e.name)+'">'+kt("down")+'</button><button class="pick" data-pick="'+t+'"><i class="swatch" style="background:'+fe(e.color)+';margin:0"></i><span>'+fe(e.name)+"</span></button><small>"+fe(e.role==="print"?"Print":e.role==="buy"?"Buy":"Reference")+'</small><button class="eye icon" data-eye="'+t+'" aria-label="'+(o.hidden.has(e.id)?"Show ":"Hide ")+fe(e.name)+'">'+kt(o.hidden.has(e.id)?"off":"eye")+"</button></div>"+(o.expanded.has(e.id)?'<div class="partdata">'+$t("Size",In(e.size))+$t("Volume",(e.volume/1e3).toFixed(2)+" cm\xB3")+'<button class="menu" data-only="'+t+'">Isolate part</button></div>':"")).join("")+'<div class="stack">'+$t("Total solid volume",(o.model.parts.reduce((e,t)=>e+t.volume,0)/1e3).toFixed(1)+" cm\xB3")+$t("Overall size",In(o.bounds.getSize(new R).toArray()))+ea()+"</div>"+(o.hidden.size?'<button id="all" class="menu">Show all</button>':"")+(i.length?"<hr><details open><summary><b>Joints</b> <small>"+i.length+"</small></summary>"+Ip(!0)+"</details>":"")+(o.mode===0?'<hr><button class="menu" id="dims">'+kt("edit")+" Edit dimensions</button>":""),gt("[data-expand]","expand",e=>{let t=o.model.parts[e].id;o.expanded.has(t)?o.expanded.delete(t):o.expanded.add(t),wt()}),gt("[data-pick]","pick",e=>Oc(o.model.parts[e].id)),gt("[data-eye]","eye",e=>{let t=o.model.parts[e].id;o.hidden.has(t)?o.hidden.delete(t):o.hidden.add(t),yn(),ot(),dt(),wt()}),gt("[data-only]","only",e=>{o.hidden.clear(),o.model.parts.forEach((t,n)=>{n!==+e&&o.hidden.add(t.id)}),yn(),ot(),dt(),wt()}),se("all",()=>{o.hidden.clear(),ot(),dt(),wt()}),se("dims",()=>dd("edit")),Lp(),ta()}function gb(){o.side.innerHTML="<h3>Edit by hand</h3><p>Dimensions \xB7 mm</p><form>"+Object.entries(o.model.params).map(([e,[t,n,s,r,a]])=>'<label class="field">'+fe(t)+'<input type="number" name="'+fe(e)+'" min="'+s+'" max="'+r+'" step="'+a+'" value="'+fe(o.draft?.[e]??o.model.p[e])+'" required></label>').join("")+'<hr><div class="row right"><button id="undo" type="button">Discard</button><button class="white">Apply dimensions</button></div></form>';let i=()=>{o.draft=Object.fromEntries(new FormData(z("form"))),Ys("form input").forEach(e=>e.parentNode.classList.toggle("edited",+e.value!==o.model.p[e.name]))};o.draft&&i(),z("form").oninput=i,z("form").onsubmit=e=>{e.preventDefault(),i(),ud(Object.fromEntries(Object.entries(o.draft).map(([t,n])=>[t,+n])))},se("undo",()=>{o.draft=null,wt()})}function Um(i,e=!1){let t=i.join(",")+"|"+Number(e)+"|"+o.style+"|"+Number(o.edges),n=o.thumbCache.get(t);if(n)return n;let s=o.group.children.map(b=>b.visible),r=o.transparent,a=[o.grid.visible,o.marks.visible,o.floor.visible,o.printerGroup.visible,o.asmGuideGroup.visible,o.pcbGroup.visible],l=o.group.children.map(b=>b.position.clone()),h=o.group.children.map(b=>b.quaternion.clone());o.transparent=e,o.grid.visible=o.marks.visible=o.floor.visible=o.printerGroup.visible=o.asmGuideGroup.visible=o.pcbGroup.visible=!1,o.group.children.forEach((b,P)=>{b.visible=i.includes(b.name),b.position.set(0,0,0),b.quaternion.identity(),b.material.transparent=e,b.material.opacity=e?.31:1,b.material.depthWrite=!e,b.material.color.set(o.model.parts[P].color),b.material.emissive.set(0),b.children[0].visible=o.edges,b.traverse(C=>{C.material.clippingPlanes=[]})});let c=o.camera.clone();c.clearViewOffset(),c.left=-o.span*.82,c.right=o.span*.82,c.top=o.span*.82,c.bottom=-o.span*.82,c.zoom=1,c.updateProjectionMatrix();let d=new Bt().setFromObject(o.group),u=d.getCenter(new R);c.position.copy(u).addScaledVector(new R(.72,-1,.68),o.span*4),c.lookAt(u);let f=160,m=128,_=document.createElement("canvas");_.width=f,_.height=m;let x=new On(f,m);x.texture.colorSpace=Rt,o.renderer.setRenderTarget(x),o.renderer.render(o.scene,c);let g=new Uint8Array(f*m*4);o.renderer.readRenderTargetPixels(x,0,0,f,m,g),o.renderer.setRenderTarget(null),x.dispose();let p=_.getContext("2d"),w=p.createImageData(f,m);for(let b=0;b<m;b++)w.data.set(g.subarray(b*f*4,(b+1)*f*4),(m-1-b)*f*4);p.putImageData(w,0,0),o.transparent=r,[o.grid.visible,o.marks.visible,o.floor.visible,o.printerGroup.visible,o.asmGuideGroup.visible,o.pcbGroup.visible]=a,o.group.children.forEach((b,P)=>{b.visible=s[P],b.position.copy(l[P]),b.quaternion.copy(h[P])}),ot();let E=_.toDataURL();return o.thumbCache.set(t,E),E}function Om(){return'<svg viewBox="0 0 106 106"><path d="M10 10 17 81 90 102 M17 81 101 15" fill="none" stroke="#bf875b"/><path data-face="1" d="M17 26 55 11 99 23 61 41Z" fill="#ffdbb5"/><path data-face="2" d="M17 26 61 41 61 89 17 71Z" fill="#ffa565"/><path data-face="3" d="M61 41 99 23 98 66 61 89Z" fill="#e88342"/><g font-size="10" fill="#444"><text x="48" y="28">Top</text><text x="25" y="58">Front</text><text x="68" y="59">Right</text></g><circle cx="10" cy="10" r="7" fill="#497db9"/><circle cx="98" cy="12" r="7" fill="#4c914c"/><circle cx="87" cy="98" r="7" fill="#c85d44"/><g fill="white" font-size="10"><text x="7" y="14">Z</text><text x="95" y="15">Y</text><text x="84" y="101">X</text></g></svg>'}function Fm(){gt("[data-face]","face",i=>Wn(+i))}function Im(){z("#pinned")?.remove(),o.keep&&o.tool!=="views"&&!o.mode&&(o.stage.insertAdjacentHTML("beforeend",'<div id="pinned" class="cube" style="position:absolute;left:10px;top:8px">'+Om()+"</div>"),Fm())}function fd(){if(o.mode===1||o.mode===2&&o.buildView==="bed"){Wn();return}let i=o.camera.position.clone().sub(o.controls.target).add(o.center);Fc(i,o.center,1,360)}function Bm(){o.views.push({p:o.camera.position.clone(),t:o.controls.target.clone(),z:o.camera.zoom}),Ot("View "+o.views.length+" saved for this session"),wt()}function km(i){let e=o.views[i];Fc(e.p,e.t,e.z,420),dn()}function wt(){if(o.side.innerHTML="",o.side.className=o.tool==="pcb"?"wide":["views","explode","section","display","rotate"].includes(o.tool)?"narrow":"",o.tool==="parts"&&mb(),o.tool==="edit"&&gb(),o.tool==="checks"&&fm(),o.tool==="pcb"&&cm(),o.tool==="views"&&(o.side.innerHTML='<div class="row"><div class="grow"><h3>Views</h3><button class="menu" id="home">Home <kbd class="push">4</kbd></button><button class="menu" id="fit">Fit <kbd class="push">F</kbd></button>'+Ht("pin","Keep cube",o.keep)+'</div><div class="cube">'+Om()+"</div></div><hr><p>Saved views</p>"+o.views.map((i,e)=>'<button class="menu" data-restore="'+e+'">View '+(e+1)+"</button>").join("")+'<button id="saveview" class="menu">'+kt("plus")+" Save this view</button>",se("home",()=>Wn()),se("fit",fd),se("saveview",Bm),z("#pin").onchange=i=>{o.keep=i.target.checked,Im()},gt("[data-restore]","restore",i=>km(i)),Fm()),o.tool==="explode"){o.side.innerHTML='<h3>Explode &nbsp; <kbd>Shift</kbd> <kbd>E</kbd></h3><div class="row"><label class="field">Amount <input style="width:57px" id="amount" type="number" min="0" max="100" value="'+o.explosion+'">%</label><input aria-label="Explode amount" type="range" id="range" min="0" max="100" value="'+o.explosion+'"></div>';for(let i of["amount","range"])z("#"+i).oninput=e=>{o.explosion=Math.max(0,Math.min(100,+e.target.value)),o.explodeCurrent=o.explosion,z("#"+(i==="amount"?"range":"amount")).value=o.explosion,Ei(),ot(),yn()}}if(o.tool==="section"){let i=o.bounds.min.getComponent(o.axis),e=o.bounds.max.getComponent(o.axis);o.side.innerHTML='<div class="row"><div class="grow"><h3>Section &nbsp; <kbd>X</kbd></h3><label class="field">Position <input id="position" type="number" step="any" value="'+js(o.plane)+'">'+Zs()+'</label><div class="line">Axis'+hc("axis",["X","Y","Z"],o.axis)+'</div><div class="row"><button class="soft" id="mid">Center cut</button><button class="soft" id="flip">Flip</button></div></div><input type="range" class="vert" aria-label="Move cut" id="slice" min="'+i+'" max="'+e+'" step="any" value="'+o.plane+'"></div>',gt("[data-axis]","axis",t=>{o.axis=+t,o.plane=o.center.getComponent(o.axis),yn(),wt(),ot()}),z("#slice").oninput=t=>{o.plane=+t.target.value,z("#position").value=js(o.plane),yn(),ot()},z("#position").onchange=t=>{o.plane=Math.max(i,Math.min(e,+t.target.value*(o.unit?25.4:1))),yn(),wt(),ot()},se("mid",()=>{o.plane=o.center.getComponent(o.axis),yn(),wt(),ot()}),se("flip",()=>{o.flip*=-1,yn(),ot()})}if(o.tool==="display"){let i=o.model.parts.map(e=>e.id);o.side.innerHTML='<h3>Display &nbsp; <kbd>Shift</kbd> <kbd>T</kbd></h3><div class="thumbs">'+["Solid","Transparent"].map((e,t)=>'<button data-alpha="'+t+'" class="'+(+o.transparent===t?"on":"")+'"><img alt="" src="'+Um(i,!!t)+'">'+e+"</button>").join("")+"</div>"+hc("style",["Standard","Part colors","Realistic"],o.style)+Ht("edges","Show edges",o.edges)+Ht("xrayDisp","X-ray enclosure shells",o.xrayEnclosure)+'<hr><label class="field">Floor grid<select id="floor">'+[-1,0,1,5,10,20,50].map(e=>'<option value="'+e+'" '+(o.spacing===e?"selected":"")+">"+(e<0?"Auto ("+Lm()+" mm)":e===0?"Off":e+" mm")+"</option>").join("")+'</select></label><div class="line">Up axis'+hc("up",["Y","Z"],o.up-1)+"</div>"+ea(),gt("[data-alpha]","alpha",e=>{o.transparent=!!+e,ot(),dt(),wt()}),gt("[data-style]","style",e=>{o.style=+e,ot(),dt(),wt()}),gt("[data-up]","up",e=>{o.up=+e+1,Bc(),Wn(),ot(),dt(),wt()}),z("#edges").onchange=e=>{o.edges=e.target.checked,ot(),dt()},z("#xrayDisp").onchange=e=>{o.xrayEnclosure=e.target.checked,ot(),dt()},z("#floor").onchange=e=>{o.spacing=+e.target.value,Bc(),ot(),dt()},ta()}if(o.tool==="rotate"&&Ct()){yc();return}if(o.tool==="rotate"&&$e()){Hp();return}o.tool==="rotate"&&(Em(),z("#lamp").disabled=!o.showTools,z("#props").onchange=i=>{o.showTools=i.target.checked,z("#lamp").disabled=!o.showTools,vi()},z("#lamp").onchange=i=>{o.lampOn=i.target.checked,vi()},z("#spin").onchange=i=>{o.spin=i.target.checked,o.stamp=0,ct()}),o.tool==="steps"&&vm(),Im()}async function zm(i){dn(),Ot("Preparing export\u2026",0);try{let e=["download.zip","plate.3mf","parts.zip"].includes(i)?"?printer="+encodeURIComponent(o.printerId):"",t=await fetch(i+e);if(!t.ok)throw Error((await t.json()).error);let n=document.createElement("a");n.href=URL.createObjectURL(await t.blob()),n.download=i==="download.zip"?"benchform-v"+o.model.versions.length+".zip":i,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e4),Ot("Download started")}catch(e){Ot(e.message)}}function dn(){o.popup.innerHTML="",o.popup.className="",o.float=""}function wi(i,e=""){if(!(!o.model||o.busy)){if(o.float===i){dn();return}if(dn(),o.float=i,o.popup.className=e,i==="share"&&(o.popup.innerHTML="<h3>Export</h3>"+[["download.zip","Build ZIP","All files"],["assembly.step","STEP","CAD assembly"],...o.model.parts.some(t=>t.role==="print")?[["plate.3mf","3MF","Print plate"],["parts.zip","STL","One file per part"]]:[]].map(([t,n,s])=>'<button class="menu" data-file="'+t+'">'+n+'<small class="push">'+s+"</small></button>").join("")+"<p>Local downloads \xB7 v"+o.model.versions.length+"</p>",gt("[data-file]","file",zm)),i==="history"&&(o.popup.innerHTML="<h3>Version history</h3>"+o.model.versions.map((t,n)=>"<details><summary>v"+(n+1)+(n===o.model.versions.length-1?" \xB7 Current":"")+"</summary>"+Object.entries(t).map(([s,r])=>$t(o.model.params[s][0],r+" mm")).join("")+(n===o.model.versions.length-1?"":'<button class="white" data-version="'+n+'">Restore this version</button>')+"</details>").reverse().join(""),gt("[data-version]","version",t=>{dn(),ud(o.model.versions[t])})),i==="request"||i==="comment"){let t=o.model.parts.find(s=>s.id===o.selected)?.name||o.model.title;o.popup.innerHTML="<h3>"+(i==="request"?"Ask Codex":"Comment")+"</h3><small>"+fe(t)+'</small><textarea aria-label="Message" placeholder="Describe a change\u2026"></textarea><div class="row right"><button id="cancel">Cancel</button><button class="white" id="send">'+(i==="request"?"Copy request":"Save note")+"</button></div><p>"+(i==="request"?"Paste the copied request into your Codex chat.":"Notes stay in this tab until reload.")+"</p>";let n=z("#popup textarea");n.focus(),se("cancel",dn),se("send",()=>{if(!n.value.trim())return;let s=t+" \xB7 v"+o.model.versions.length+" \u2014 "+n.value.trim();i==="request"?hs("Use $benchform to update "+s):(o.notes.push(s),dn(),Ot("Note saved for this session"))})}if(i==="notes"&&(o.popup.innerHTML="<h3>Session notes</h3>"+(o.notes.length?o.notes.map(t=>"<p>"+fe(t)+"</p>").join(""):"<p>No comments yet.</p>")),i==="new"&&(o.popup.innerHTML='<h3>Views</h3><button id="save" class="menu">'+kt("plus")+"Save this view</button>"+o.views.map((t,n)=>'<button class="menu" data-restore="'+n+'">View '+(n+1)+"</button>").join(""),se("save",()=>{dn(),Bm()}),gt("[data-restore]","restore",t=>km(t))),i==="pointer"||i==="options"){o.popup.innerHTML='<button class="menu" id="home2">Home <kbd class="push">4</kbd></button><button class="menu" id="fit2">Fit <kbd class="push">F</kbd></button><button class="menu" id="zoomIn">Zoom in</button><button class="menu" id="zoomOut">Zoom out</button><button class="menu" id="showAll">Show all parts</button>',se("home2",()=>{Wn(),dn()}),se("fit2",()=>{fd(),dn()});for(let[t,n]of[["zoomIn",1.2],["zoomOut",1/1.2]])se(t,()=>{o.camera.zoom*=n,Ei(),dt()});se("showAll",()=>{o.hidden.clear(),dn(),ot(),dt(),wt()})}}}function cd(){for(let i of document.querySelectorAll("#side input[type=range],#bottom input[type=range]")){let e=Number(i.min||0),t=Number(i.max||100),s=(t>e?100*(i.valueAsNumber-e)/(t-e):0).toFixed(2)+"%";i.style.getPropertyValue("--progress")!==s&&i.style.setProperty("--progress",s)}}function _b(){document.addEventListener("input",cd),new MutationObserver(cd).observe(z("#side"),{childList:!0}),o.stage=z("#stage"),o.side=z("#side"),o.popup=z("#popup"),o.badge=z("#badge"),Ys("[data-i]").forEach(n=>n.insertAdjacentHTML("afterbegin",kt(n.dataset.i)));let i;document.addEventListener("pointerover",n=>{clearTimeout(i);let s=z("#tip");s.hidden=!0;let r=n.target.closest("button[aria-label]");!r||r.textContent.trim()===r.ariaLabel||(i=setTimeout(()=>{if(!r.matches(":hover"))return;s.textContent=r.getAttribute("aria-label"),s.hidden=!1;let a=r.getBoundingClientRect();s.style.left=Math.max(4,Math.min(innerWidth-s.offsetWidth-4,a.left+a.width/2-s.offsetWidth/2))+"px",s.style.top=(a.bottom>innerHeight-128?a.top-33:a.bottom+6)+"px"},520))}),o.renderer=new lc({antialias:!0,alpha:!0}),o.canvas=o.renderer.domElement,o.stage.prepend(o.canvas),o.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),o.renderer.localClippingEnabled=!0,o.scene=new Eo,o.camera=new Vi(-1,1,1,-1,.01,1e5),o.camera.up.set(0,0,1),o.group=new nt,o.marks=new nt,o.pcbGroup=new nt,o.pcbGroup.visible=!1,o.controls=new Mc(o.camera,o.canvas),o.controls.enableDamping=!0,o.controls.dampingFactor=.085,o.sun=new Fs(16775670,1.74),o.sun.position.set(-2,-3,6),o.skyLight=new ko(16777215,15000814,1.84),o.scene.add(o.group,o.marks,o.pcbGroup,o.sun,o.skyLight),o.controls.addEventListener("start",()=>{o.camTween=null,o.dampingTicks=48,ct()}),o.controls.addEventListener("change",()=>{o.camTween||(o.dampingTicks=Math.max(o.dampingTicks,32)),ct()}),o.controls.addEventListener("end",()=>{o.model&&dt()}),o.canvas.addEventListener("webglcontextrestored",ct),o.canvas.addEventListener("wheel",()=>{o.camTween=null},{passive:!0}),o.floor=new Ye(new Fn(1,1),new No({opacity:.28})),o.floor.receiveShadow=!0,o.scene.add(o.floor,o.sun.target),o.renderer.shadowMap.type=Xo,o.sun.shadow.radius=2.3,o.sun.castShadow=!0,o.sun.shadow.mapSize.set(2048,2048),Bp(),Cm(),pm(),Object.assign(K,{resetTrial:ao,dismissGuide:Ki,frame:Ei,fit:Wn,refresh:ot,bars:dt,panel:wt,reset:yn,openTool:dd,switchMode:_a,play:Uc,select:Oc,pop:wi,closePop:dn,thumb:Um,download:zm}),new ResizeObserver(Nc).observe(o.stage),new ResizeObserver(Ei).observe(o.side);let e=()=>matchMedia("(resolution: "+window.devicePixelRatio+"dppx)").addEventListener("change",()=>{Nc(),e()},{once:!0});e(),window.addEventListener("resize",Nc);let t=z("#fullscreen");t.hidden=!document.fullscreenEnabled,t.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ot("Full screen is unavailable in this window. Try F11.")}},document.addEventListener("fullscreenchange",()=>{let n=!!document.fullscreenElement;t.setAttribute("aria-label",n?"Exit full screen":"Enter full screen"),t.setAttribute("aria-pressed",String(n)),t.querySelector("path").setAttribute("d",n?"M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3":uu.fit),Nc()}),o.canvas.onpointerdown=n=>o.down=[n.clientX,n.clientY],o.canvas.onpointerup=n=>{if(ct(),!o.model||!o.down||Math.hypot(n.clientX-o.down[0],n.clientY-o.down[1])>4)return;if($e()){_c(n);return}let s=o.canvas.getBoundingClientRect();o.ray.setFromCamera({x:2*(n.clientX-s.left)/s.width-1,y:1-2*(n.clientY-s.top)/s.height},o.camera);let r=o.ray.intersectObjects(o.group.children,!1).find(l=>l.object.visible&&(!o.section||o.cut.distanceToPoint(l.point)>=0));if(!r){Oc("");return}if(Oc(r.object.name),!o.measure)return;o.points.length===2&&yn(),o.points.push(r.point);let a=new Ye(new Bn(o.span*.009),new mt({color:15898976,depthTest:!1}));if(a.position.copy(r.point),a.renderOrder=5,o.marks.add(a),o.badge.textContent="Pick the second point",o.points.length===2){let l=new ln(new rt().setFromPoints(o.points),new Vt({color:15898976,depthTest:!1}));l.renderOrder=4,o.marks.add(l),o.badge.textContent="Mesh distance \u2248 "+js(o.points[0].distanceTo(o.points[1]))+" "+Zs()+(o.explosion?" \xB7 exploded":"")}},document.addEventListener("pointerdown",n=>{!o.popup.contains(n.target)&&!n.target.closest("header,#bottom,#tools,footer")&&dn(),z("#tip").hidden=!0}),Ys("nav button").forEach((n,s)=>n.onclick=()=>_a(s)),se("print",()=>_a(2)),se("test",async()=>{_a(1),o.model.hasStudy&&!o.study&&await o.setupPromise?.catch(()=>{}),o.mode===1&&!Ct()&&(!o.model.hasStudy||$e())&&Uc()}),se("share",()=>wi("share")),se("checks",dm),se("history",()=>wi("history")),se("reload",pb),se("comment",()=>wi("comment")),se("commentsMore",()=>wi("notes")),se("ask",()=>wi("request","low")),se("new",()=>wi("new","left")),se("rotateHint",Uc),window.addEventListener("keydown",n=>{if(!o.model)return;if(n.key==="Escape"){o.float||o.tool||o.measure?(dn(),o.measure=!1,o.tool="",yn(),dt(),wt()):(o.showGeoSpecOverlay||o.issue||o.sweptJump||o.showPcb3d||o.xrayEnclosure)&&(o.showGeoSpecOverlay=!1,o.issue=null,o.showPcb3d=!1,o.xrayEnclosure=!1,us(),hn(o.marks),o.badge&&(o.badge.textContent=""),ot(),dt(),wt());return}if(n.altKey||n.metaKey||n.ctrlKey||/INPUT|SELECT|TEXTAREA/.test(n.target.tagName))return;if(Ct()&&["KeyR","ArrowLeft","ArrowRight","Space"].includes(n.code)&&!n.target.closest("button")){n.preventDefault(),vc(n.code);return}if(o.mode===1&&["ArrowLeft","ArrowRight","KeyR","KeyM"].includes(n.code)){if(n.preventDefault(),n.repeat)return;if(Ct()){vc(n.code);return}n.code==="KeyR"?ga():n.code==="KeyM"?z("#mute")?.click():$e()?xs(n.code==="ArrowLeft"?1:-1):z(n.code==="ArrowLeft"?"#left":"#right")?.click();return}if(n.code==="Space"&&!n.target.closest("button")){if(o.mode===1){n.preventDefault(),Uc();return}if(o.mode===2&&o.buildView==="bed"){n.preventDefault(),Cc();return}if(o.mode===2&&o.buildView==="assembly"){n.preventDefault(),Pc();return}}let s=n.key.toLowerCase();if(s==="f"&&fd(),s==="4"&&Wn(),(s==="+"||s==="-")&&(o.camera.zoom*=s==="+"?1.2:1/1.2,Ei()),!o.mode){let r={m:"measure",e:"explode",x:"section",s:"section",t:"display",p:"parts",c:"checks",b:"pcb"}[s];r&&z("#"+r)?.click()}}),setInterval(Pm,2500),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Pm()}),o.renderer.setAnimationLoop(n=>{let s=o.mode===2&&o.buildView==="assembly"&&(o.asmPlaying||o.asmT<1||o.asmIndex===o.asmSteps.length-1&&$s()),r=o.mode===2&&o.buildView==="bed"&&o.printPlaying,a=o.mode===0&&Math.abs(o.explosion-o.explodeCurrent)>.12,l=!!o.camTween,h=!o.camTween&&o.dampingTicks>0;if(!(!o.pending&&o.start===null&&!o.spin&&!s&&!r&&!a&&!l&&!h)){if(o.pending=!1,l){let c=Math.min(1,(n-o.camTween.t0)/o.camTween.dur),d=Qo(c);o.camera.position.lerpVectors(o.camTween.p0,o.camTween.p1,d),o.controls.target.lerpVectors(o.camTween.tA,o.camTween.tB,d),o.camera.zoom=o.camTween.z0+(o.camTween.z1-o.camTween.z0)*d,o.camera.updateProjectionMatrix(),o.controls.update(),c>=1&&(o.camTween=null)}else h&&(o.dampingTicks--,o.controls.update());if(a&&(o.explodeCurrent+=(o.explosion-o.explodeCurrent)*.18,Math.abs(o.explosion-o.explodeCurrent)<=.2&&(o.explodeCurrent=o.explosion),Ei(),ot()),r){let c=o.printLastT?Math.min(60,n-o.printLastT):16;o.printLastT=n,o.printProgress=Math.min(1,o.printProgress+c/14e3*o.printSpeed),o.printProgress>=1&&(o.printPlaying=!1,dt()),ot()}else if(s){let c=o.asmLastT?Math.min(60,n-o.asmLastT):16;if(o.asmLastT=n,o.asmT<1)o.asmT=Math.min(1,o.asmT+c/1150),ot();else if(o.asmIndex===o.asmSteps.length-1&&$s()){o.asmPlaying&&(o.asmPlaying=!1,dt()),o.asmDemoT+=c*.001;let d=Yt()[0],u=Math.min(28,(d.limits[1]-d.limits[0])*.3),f=(d.limits[0]+d.limits[1])*.5;o.angle=f+Math.sin(o.asmDemoT*1.65)*u,o.jointValues[d.id]=o.angle,ot()}else o.asmPlaying&&(o.asmHold+=c,o.asmHold>=720&&(o.asmHold=0,o.asmIndex<o.asmSteps.length-1?(o.asmIndex++,o.asmT=o.asmIndex===o.asmSteps.length-1?1:0,o.asmDemoT=0,o.asmIndex===o.asmSteps.length-1&&(o.asmPlaying=!1),dt(),wt(),ot()):(o.asmPlaying=!1,dt())))}if(o.start!==null&&$e()){let c=(o.study.frames-1)*1e3/o.study.fps;o.elapsed=Math.max(0,n-o.start)*o.runSpeed,o.elapsed>=c&&(o.repeat?(o.elapsed%=c,o.start=n-o.elapsed/o.runSpeed):(o.elapsed=c,o.start=null,dt())),xn(o.elapsed*o.study.fps/1e3)}else o.start!==null&&wm(n);if(o.spin){let c=o.stamp?Math.min(50,n-o.stamp):0;o.stamp=n,o.camera.position.sub(o.controls.target).applyAxisAngle(o.camera.up,c*55e-5).add(o.controls.target),o.controls.update()}cd(),Gp(),o.renderer.render(o.scene,o.camera)}}),document.fonts.load("14px Geist").catch(()=>{}).then(()=>ud())}_b();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
