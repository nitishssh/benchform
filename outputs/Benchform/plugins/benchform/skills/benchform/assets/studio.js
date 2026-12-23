(()=>{var cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wf=0,Xh=1,Ef=2;var Qo=1,Af=2,yi=3,ei=0,xn=1,qt=2,qi=0,Rs=1,qh=2,Yh=3,jh=4,Rf=5,os=100,Cf=101,Pf=102,If=103,Lf=104,Df=200,Nf=201,Uf=202,Of=203,il=204,sl=205,Ff=206,Bf=207,kf=208,zf=209,Vf=210,Hf=211,Gf=212,Wf=213,Xf=214,Cl=0,Pl=1,Il=2,Cs=3,Ll=4,Dl=5,Nl=6,Ul=7,Zh=0,qf=1,Yf=2,Yi=0,jf=1,Zf=2,Kf=3,$f=4,Jf=5,Qf=6,ep=7,Dh="attached",tp="detached",Kh=300,zs=301,Vs=302,Ol=303,Fl=304,ea=306,as=1e3,hi=1001,Rr=1002,sn=1003,Bl=1004;var Hs=1005;var mn=1006,Wr=1007;var ii=1008;var si=1009,$h=1010,Jh=1011,Xr=1012,kl=1013,us=1014,Hn=1015,qr=1016,zl=1017,Vl=1018,Yr=1020,Qh=35902,eu=35899,tu=1021,nu=1022,Ln=1023,Cr=1026,jr=1027,Hl=1028,Gl=1029,iu=1030,Wl=1031;var Xl=1033,ta=33776,na=33777,ia=33778,sa=33779,ql=35840,Yl=35841,jl=35842,Zl=35843,Kl=36196,$l=37492,Jl=37496,Ql=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,_c=36284,xc=36285,yc=36286;var Ps=2300,Is=2301,nl=2302,Nh=2400,Uh=2401,Oh=2402,np=2500;var su=0,ra=1,Zr=2,ip=3200,sp=3201;var ru=0,rp=1,ji="",Ct="srgb",rn="srgb-linear",wo="linear",mt="srgb";var As=7680;var Fh=519,op=512,ap=513,lp=514,ou=515,cp=516,hp=517,up=518,dp=519,rl=35044;var au="300 es",Jn=2e3,Eo=2001;var di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kd=1234567,Er=Math.PI/180,Ls=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function lu(i,e){return(i%e+e)%e}function xg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function yg(i,e,t){return i!==e?(t-i)/(e-i):0}function Mo(i,e,t){return(1-t)*i+t*e}function vg(i,e,t,n){return Mo(i,e,1-Math.exp(-t*n))}function bg(i,e=1){return e-Math.abs(lu(i,e*2)-e)}function Mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wg(i,e){return i+Math.random()*(e-i)}function Eg(i){return i*(.5-Math.random())}function Ag(i){i!==void 0&&(kd=i);let e=kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rg(i){return i*Er}function Cg(i){return i*Ls}function Pg(i){return(i&i-1)===0&&i!==0}function Ig(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dg(i,e,t,n,s){let r=Math.cos,a=Math.sin,l=r(t/2),h=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(l*u,h*d,h*f,l*c);break;case"YZY":i.set(h*f,l*u,h*d,l*c);break;case"ZXZ":i.set(h*d,h*f,l*u,l*c);break;case"XZX":i.set(l*u,h*_,h*p,l*c);break;case"YXY":i.set(h*p,l*u,h*_,l*c);break;case"ZYZ":i.set(h*_,h*p,l*u,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gs={DEG2RAD:Er,RAD2DEG:Ls,generateUUID:Qn,clamp:Ke,euclideanModulo:lu,mapLinear:xg,inverseLerp:yg,lerp:Mo,damp:vg,pingpong:bg,smoothstep:Mg,smootherstep:Sg,randInt:Tg,randFloat:wg,randFloatSpread:Eg,seededRandom:Ag,degToRad:Rg,radToDeg:Cg,isPowerOfTwo:Pg,ceilPowerOfTwo:Ig,floorPowerOfTwo:Lg,setQuaternionFromProperEuler:Dg,normalize:pt,denormalize:$n},ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let h=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],_=r[a+2],x=r[a+3];if(l===0){e[t+0]=h,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(l===1){e[t+0]=f,e[t+1]=p,e[t+2]=_,e[t+3]=x;return}if(d!==x||h!==f||c!==p||u!==_){let g=1-l,m=h*f+c*p+u*_+d*x,S=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let P=Math.sqrt(w),I=Math.atan2(P,m*S);g=Math.sin(g*I)/P,l=Math.sin(l*I)/P}let v=l*S;if(h=h*g+f*v,c=c*g+p*v,u=u*g+_*v,d=d*g+x*v,g===1-l){let P=1/Math.sqrt(h*h+c*c+u*u+d*d);h*=P,c*=P,u*=P,d*=P}}e[t]=h,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],h=n[s+1],c=n[s+2],u=n[s+3],d=r[a],f=r[a+1],p=r[a+2],_=r[a+3];return e[t]=l*_+u*d+h*p-c*f,e[t+1]=h*_+u*f+c*d-l*p,e[t+2]=c*_+u*p+l*f-h*d,e[t+3]=u*_-l*d-h*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,h=Math.sin,c=l(n/2),u=l(s/2),d=l(r/2),f=h(n/2),p=h(s/2),_=h(r/2);switch(a){case"XYZ":this._x=f*u*d+c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d-f*p*_;break;case"YXZ":this._x=f*u*d+c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d+f*p*_;break;case"ZXY":this._x=f*u*d-c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d-f*p*_;break;case"ZYX":this._x=f*u*d-c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d+f*p*_;break;case"YZX":this._x=f*u*d+c*p*_,this._y=c*p*d+f*u*_,this._z=c*u*_-f*p*d,this._w=c*u*d-f*p*_;break;case"XZY":this._x=f*u*d-c*p*_,this._y=c*p*d-f*u*_,this._z=c*u*_+f*p*d,this._w=c*u*d+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],h=t[9],c=t[2],u=t[6],d=t[10],f=n+l+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-h)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>l&&n>d){let p=2*Math.sqrt(1+n-l-d);this._w=(u-h)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>d){let p=2*Math.sqrt(1+l-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(h+u)/p}else{let p=2*Math.sqrt(1+d-n-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(h+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,h=t._y,c=t._z,u=t._w;return this._x=n*u+a*l+s*c-r*h,this._y=s*u+a*h+r*l-n*c,this._z=r*u+a*c+n*h-s*l,this._w=a*u-n*l-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,l=a*e._w+n*e._x+s*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let h=1-l*l;if(h<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(h),u=Math.atan2(c,l),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,h=e.w,c=2*(a*s-l*n),u=2*(l*t-r*s),d=2*(r*n-a*t);return this.x=t+h*c+a*d-l*u,this.y=n+h*u+l*c-r*d,this.z=s+h*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,h=t.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new A,zd=new Ut,je=class i{constructor(e,t,n,s,r,a,l,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,h,c)}set(e,t,n,s,r,a,l,h,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=h,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],h=n[6],c=n[1],u=n[4],d=n[7],f=n[2],p=n[5],_=n[8],x=s[0],g=s[3],m=s[6],S=s[1],w=s[4],v=s[7],P=s[2],I=s[5],C=s[8];return r[0]=a*x+l*S+h*P,r[3]=a*g+l*w+h*I,r[6]=a*m+l*v+h*C,r[1]=c*x+u*S+d*P,r[4]=c*g+u*w+d*I,r[7]=c*m+u*v+d*C,r[2]=f*x+p*S+_*P,r[5]=f*g+p*w+_*I,r[8]=f*m+p*v+_*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-n*r*u+n*l*h+s*r*c-s*a*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],c=e[7],u=e[8],d=u*a-l*c,f=l*h-u*r,p=c*r-a*h,_=t*d+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=d*x,e[1]=(s*c-u*n)*x,e[2]=(l*n-s*a)*x,e[3]=f*x,e[4]=(u*t-s*h)*x,e[5]=(s*r-l*t)*x,e[6]=p*x,e[7]=(n*h-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*a+c*l)+a+e,-s*c,s*h,-s*(-c*a+h*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(ih.makeScale(e,t)),this}rotate(e){return this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ih=new je;function cu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fp(){let i=Pr("canvas");return i.style.display="block",i}var Vd={};function Ir(i){i in Vd||(Vd[i]=!0,console.warn(i))}function pp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Hd=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ng(){let i={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rn]:{primaries:e,whitePoint:n,transfer:wo,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var nt=Ng();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=Pr("canvas")),dr.width=e.width,dr.height=e.height;let s=dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ug=0,Lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(sh(s[a].image)):r.push(sh(s[a]))}else r=sh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Og=0,rh=new A,jt=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,s=hi,r=mn,a=ii,l=Ln,h=si,c=i.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Qn(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=h,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case as:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case as:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Kh;jt.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,c=h[0],u=h[4],d=h[8],f=h[1],p=h[5],_=h[9],x=h[2],g=h[6],m=h[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,v=(p+1)/2,P=(m+1)/2,I=(u+f)/4,C=(d+x)/4,L=(_+g)/4;return w>v&&w>P?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=I/n,r=C/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=I/s,r=L/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=C/r,s=L/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-_)*(g-_)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(g-_)/S,this.y=(d-x)/S,this.z=(f-u)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new jt(s);this.textures=[];let a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ao=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bt=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(po),Ca.subVectors(this.max,po),fr.subVectors(e.a,po),pr.subVectors(e.b,po),mr.subVectors(e.c,po),es.subVectors(pr,fr),ts.subVectors(mr,pr),Ss.subVectors(fr,mr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Ss.z,Ss.y,es.z,0,-es.x,ts.z,0,-ts.x,Ss.z,0,-Ss.x,-es.y,es.x,0,-ts.y,ts.x,0,-Ss.y,Ss.x,0];return!oh(t,fr,pr,mr,Ca)||(t=[1,0,0,0,1,0,0,0,1],!oh(t,fr,pr,mr,Ca))?!1:(Pa.crossVectors(es,ts),t=[Pa.x,Pa.y,Pa.z],oh(t,fr,pr,mr,Ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new A,new A,new A,new A,new A,new A,new A,new A],jn=new A,Ra=new Bt,fr=new A,pr=new A,mr=new A,es=new A,ts=new A,Ss=new A,po=new A,Ca=new A,Pa=new A,Ts=new A;function oh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ts.fromArray(i,r);let l=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),h=e.dot(Ts),c=t.dot(Ts),u=n.dot(Ts);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>l)return!1}return!0}var Fg=new Bt,mo=new A,ah=new A,Mn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(ah)),this.expandByPoint(mo.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Li=new A,lh=new A,Ia=new A,ns=new A,ch=new A,La=new A,hh=new A,fi=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lh.copy(e).add(t).multiplyScalar(.5),Ia.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(lh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ia),l=ns.dot(this.direction),h=-ns.dot(Ia),c=ns.lengthSq(),u=Math.abs(1-a*a),d,f,p,_;if(u>0)if(d=a*h-l,f=a*l-h,_=r*u,d>=0)if(f>=-_)if(f<=_){let x=1/u;d*=x,f*=x,p=d*(d+a*f+2*l)+f*(a*d+f+2*h)+c}else f=r,d=Math.max(0,-(a*f+l)),p=-d*d+f*(f+2*h)+c;else f=-r,d=Math.max(0,-(a*f+l)),p=-d*d+f*(f+2*h)+c;else f<=-_?(d=Math.max(0,-(-a*r+l)),f=d>0?-r:Math.min(Math.max(-r,-h),r),p=-d*d+f*(f+2*h)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-h),r),p=f*(f+2*h)+c):(d=Math.max(0,-(a*r+l)),f=d>0?r:Math.min(Math.max(-r,-h),r),p=-d*d+f*(f+2*h)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+l)),p=-d*d+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lh).addScaledVector(Ia,f),p}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,h,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(e.min.z-f.z)*d,h=(e.max.z-f.z)*d):(l=(e.max.z-f.z)*d,h=(e.min.z-f.z)*d),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){ch.subVectors(t,e),La.subVectors(n,e),hh.crossVectors(ch,La);let a=this.direction.dot(hh),l;if(a>0){if(s)return null;l=1}else if(a<0)l=-1,a=-a;else return null;ns.subVectors(this.origin,e);let h=l*this.direction.dot(La.crossVectors(ns,La));if(h<0)return null;let c=l*this.direction.dot(ch.cross(ns));if(c<0||h+c>a)return null;let u=-l*ns.dot(hh);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(e,t,n,s,r,a,l,h,c,u,d,f,p,_,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,h,c,u,d,f,p,_,x,g)}set(e,t,n,s,r,a,l,h,c,u,d,f,p,_,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=h,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=_,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*d,_=l*u,x=l*d;t[0]=h*u,t[4]=-h*d,t[8]=c,t[1]=p+_*c,t[5]=f-x*c,t[9]=-l*h,t[2]=x-f*c,t[6]=_+p*c,t[10]=a*h}else if(e.order==="YXZ"){let f=h*u,p=h*d,_=c*u,x=c*d;t[0]=f+x*l,t[4]=_*l-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-l,t[2]=p*l-_,t[6]=x+f*l,t[10]=a*h}else if(e.order==="ZXY"){let f=h*u,p=h*d,_=c*u,x=c*d;t[0]=f-x*l,t[4]=-a*d,t[8]=_+p*l,t[1]=p+_*l,t[5]=a*u,t[9]=x-f*l,t[2]=-a*c,t[6]=l,t[10]=a*h}else if(e.order==="ZYX"){let f=a*u,p=a*d,_=l*u,x=l*d;t[0]=h*u,t[4]=_*c-p,t[8]=f*c+x,t[1]=h*d,t[5]=x*c+f,t[9]=p*c-_,t[2]=-c,t[6]=l*h,t[10]=a*h}else if(e.order==="YZX"){let f=a*h,p=a*c,_=l*h,x=l*c;t[0]=h*u,t[4]=x-f*d,t[8]=_*d+p,t[1]=d,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=p*d+_,t[10]=f-x*d}else if(e.order==="XZY"){let f=a*h,p=a*c,_=l*h,x=l*c;t[0]=h*u,t[4]=-d,t[8]=c*u,t[1]=f*d+x,t[5]=a*u,t[9]=p*d-_,t[2]=_*d-p,t[6]=l*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bg,e,kg)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),is.crossVectors(n,Cn),is.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),is.crossVectors(n,Cn)),is.normalize(),Da.crossVectors(Cn,is),s[0]=is.x,s[4]=Da.x,s[8]=Cn.x,s[1]=is.y,s[5]=Da.y,s[9]=Cn.y,s[2]=is.z,s[6]=Da.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],h=n[8],c=n[12],u=n[1],d=n[5],f=n[9],p=n[13],_=n[2],x=n[6],g=n[10],m=n[14],S=n[3],w=n[7],v=n[11],P=n[15],I=s[0],C=s[4],L=s[8],M=s[12],T=s[1],N=s[5],z=s[9],H=s[13],q=s[2],Q=s[6],$=s[10],oe=s[14],Z=s[3],ue=s[7],ge=s[11],Le=s[15];return r[0]=a*I+l*T+h*q+c*Z,r[4]=a*C+l*N+h*Q+c*ue,r[8]=a*L+l*z+h*$+c*ge,r[12]=a*M+l*H+h*oe+c*Le,r[1]=u*I+d*T+f*q+p*Z,r[5]=u*C+d*N+f*Q+p*ue,r[9]=u*L+d*z+f*$+p*ge,r[13]=u*M+d*H+f*oe+p*Le,r[2]=_*I+x*T+g*q+m*Z,r[6]=_*C+x*N+g*Q+m*ue,r[10]=_*L+x*z+g*$+m*ge,r[14]=_*M+x*H+g*oe+m*Le,r[3]=S*I+w*T+v*q+P*Z,r[7]=S*C+w*N+v*Q+P*ue,r[11]=S*L+w*z+v*$+P*ge,r[15]=S*M+w*H+v*oe+P*Le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],h=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],_=e[3],x=e[7],g=e[11],m=e[15];return _*(+r*h*d-s*c*d-r*l*f+n*c*f+s*l*p-n*h*p)+x*(+t*h*p-t*c*f+r*a*f-s*a*p+s*c*u-r*h*u)+g*(+t*c*d-t*l*p-r*a*d+n*a*p+r*l*u-n*c*u)+m*(-s*l*u-t*h*d+t*l*f+s*a*d-n*a*f+n*h*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],_=e[12],x=e[13],g=e[14],m=e[15],S=d*g*c-x*f*c+x*h*p-l*g*p-d*h*m+l*f*m,w=_*f*c-u*g*c-_*h*p+a*g*p+u*h*m-a*f*m,v=u*x*c-_*d*c+_*l*p-a*x*p-u*l*m+a*d*m,P=_*d*h-u*x*h-_*l*f+a*x*f+u*l*g-a*d*g,I=t*S+n*w+s*v+r*P;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/I;return e[0]=S*C,e[1]=(x*f*r-d*g*r-x*s*p+n*g*p+d*s*m-n*f*m)*C,e[2]=(l*g*r-x*h*r+x*s*c-n*g*c-l*s*m+n*h*m)*C,e[3]=(d*h*r-l*f*r-d*s*c+n*f*c+l*s*p-n*h*p)*C,e[4]=w*C,e[5]=(u*g*r-_*f*r+_*s*p-t*g*p-u*s*m+t*f*m)*C,e[6]=(_*h*r-a*g*r-_*s*c+t*g*c+a*s*m-t*h*m)*C,e[7]=(a*f*r-u*h*r+u*s*c-t*f*c-a*s*p+t*h*p)*C,e[8]=v*C,e[9]=(_*d*r-u*x*r-_*n*p+t*x*p+u*n*m-t*d*m)*C,e[10]=(a*x*r-_*l*r+_*n*c-t*x*c-a*n*m+t*l*m)*C,e[11]=(u*l*r-a*d*r-u*n*c+t*d*c+a*n*p-t*l*p)*C,e[12]=P*C,e[13]=(u*x*s-_*d*s+_*n*f-t*x*f-u*n*g+t*d*g)*C,e[14]=(_*l*s-a*x*s-_*n*h+t*x*h+a*n*g-t*l*g)*C,e[15]=(a*d*s-u*l*s+u*n*h-t*d*h-a*n*f+t*l*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,h=e.z,c=r*a,u=r*l;return this.set(c*a+n,c*l-s*h,c*h+s*l,0,c*l+s*h,u*l+n,u*h-s*a,0,c*h-s*l,u*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,h=t._w,c=r+r,u=a+a,d=l+l,f=r*c,p=r*u,_=r*d,x=a*u,g=a*d,m=l*d,S=h*c,w=h*u,v=h*d,P=n.x,I=n.y,C=n.z;return s[0]=(1-(x+m))*P,s[1]=(p+v)*P,s[2]=(_-w)*P,s[3]=0,s[4]=(p-v)*I,s[5]=(1-(f+m))*I,s[6]=(g+S)*I,s[7]=0,s[8]=(_+w)*C,s[9]=(g-S)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),l=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zn.copy(this);let c=1/r,u=1/a,d=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,t.setFromRotationMatrix(Zn),n.x=r,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,a,l=Jn,h=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),_,x;if(h)_=r/(a-r),x=a*r/(a-r);else if(l===Jn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Eo)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Jn,h=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),_,x;if(h)_=1/(a-r),x=a/(a-r);else if(l===Jn)_=-2/(a-r),x=-(a+r)/(a-r);else if(l===Eo)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new A,Zn=new De,Bg=new A(0,0,0),kg=new A(1,1,1),is=new A,Da=new A,Cn=new A,Wd=new De,Xd=new Ut,ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],h=s[1],c=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zg=0,qd=new A,_r=new Ut,Di=new De,Na=new A,go=new A,Vg=new A,Hg=new Ut,Yd=new A(1,0,0),jd=new A(0,1,0),Zd=new A(0,0,1),Kd={type:"added"},Gg={type:"removed"},xr={type:"childadded",child:null},uh={type:"childremoved",child:null},vt=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new ti,n=new Ut,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new je}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis(jd,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis(jd,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Na.copy(e):Na.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(go,Na,this.up):Di.lookAt(Na,go,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Di),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kd),xr.child=e,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gg),uh.child=e,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kd),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,Vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,Hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let d=h[c];r(e.shapes,d)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,c=this.material.length;h<c;h++)l.push(r(e.materials,this.material[h]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(e.animations,h))}}if(t){let l=a(e.geometries),h=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let h=[];for(let c in l){let u=l[c];delete u.metadata,h.push(u)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};vt.DEFAULT_UP=new A(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new A,Ni=new A,dh=new A,Ui=new A,yr=new A,vr=new A,$d=new A,fh=new A,ph=new A,mh=new A,gh=new lt,_h=new lt,xh=new lt,Fi=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),Ni.subVectors(n,t),dh.subVectors(e,t);let a=Kn.dot(Kn),l=Kn.dot(Ni),h=Kn.dot(dh),c=Ni.dot(Ni),u=Ni.dot(dh),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*h-l*u)*f,_=(a*u-l*h)*f;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,r,a,l,h){return this.getBarycoord(e,t,n,s,Ui)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Ui.x),h.addScaledVector(a,Ui.y),h.addScaledVector(l,Ui.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return gh.setScalar(0),_h.setScalar(0),xh.setScalar(0),gh.fromBufferAttribute(e,t),_h.fromBufferAttribute(e,n),xh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gh,r.x),a.addScaledVector(_h,r.y),a.addScaledVector(xh,r.z),a}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),Ni.subVectors(e,t),Kn.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),Kn.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;yr.subVectors(s,n),vr.subVectors(r,n),fh.subVectors(e,n);let h=yr.dot(fh),c=vr.dot(fh);if(h<=0&&c<=0)return t.copy(n);ph.subVectors(e,s);let u=yr.dot(ph),d=vr.dot(ph);if(u>=0&&d<=u)return t.copy(s);let f=h*d-u*c;if(f<=0&&h>=0&&u<=0)return a=h/(h-u),t.copy(n).addScaledVector(yr,a);mh.subVectors(e,r);let p=yr.dot(mh),_=vr.dot(mh);if(_>=0&&p<=_)return t.copy(r);let x=p*c-h*_;if(x<=0&&c>=0&&_<=0)return l=c/(c-_),t.copy(n).addScaledVector(vr,l);let g=u*_-p*d;if(g<=0&&d-u>=0&&p-_>=0)return $d.subVectors(r,s),l=(d-u)/(d-u+(p-_)),t.copy(s).addScaledVector($d,l);let m=1/(g+x+f);return a=x*m,l=f*m,t.copy(n).addScaledVector(yr,a).addScaledVector(vr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function yh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=lu(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yh(a,r,e+1/3),this.g=yh(a,r,e),this.b=yh(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=mp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return nt.workingToColorSpace(an.copy(this),e),Math.round(Ke(an.r*255,0,255))*65536+Math.round(Ke(an.g*255,0,255))*256+Math.round(Ke(an.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,c,u=(l+a)/2;if(l===a)h=0,c=0;else{let d=a-l;switch(c=u<=.5?d/(a+l):d/(2-a-l),a){case n:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-n)/d+2;break;case r:h=(n-s)/d+4;break}h/=6}return e.h=h,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Ct){nt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Ua);let n=Mo(ss.h,Ua.h,t),s=Mo(ss.s,Ua.s,t),r=Mo(ss.l,Ua.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Oe;Oe.NAMES=mp;var Wg=0,gn=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Rs,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=sl,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==il&&(n.blendSrc=this.blendSrc),this.blendDst!==sl&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ct=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new A,Oa=new ye,Xg=0,Nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rl,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rl&&(e.usage=this.usage),e}};var Ro=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Co=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},qg=0,Bn=new De,vh=new vt,br=new A,Pn=new Bt,_o=new Bt,Qt=new A,st=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cu(e)?Co:Ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return vh.lookAt(e),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];_o.setFromBufferAttribute(l),this.morphTargetsRelative?(Qt.addVectors(Pn.min,_o.min),Pn.expandByPoint(Qt),Qt.addVectors(Pn.max,_o.max),Pn.expandByPoint(Qt)):(Pn.expandByPoint(_o.min),Pn.expandByPoint(_o.max))}Pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],h=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Qt.fromBufferAttribute(l,c),h&&(br.fromBufferAttribute(e,c),Qt.add(br)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),l=[],h=[];for(let L=0;L<n.count;L++)l[L]=new A,h[L]=new A;let c=new A,u=new A,d=new A,f=new ye,p=new ye,_=new ye,x=new A,g=new A;function m(L,M,T){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,T),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,M),_.fromBufferAttribute(r,T),u.sub(c),d.sub(c),p.sub(f),_.sub(f);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(N),l[L].add(x),l[M].add(x),l[T].add(x),h[L].add(g),h[M].add(g),h[T].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,M=S.length;L<M;++L){let T=S[L],N=T.start,z=T.count;for(let H=N,q=N+z;H<q;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new A,v=new A,P=new A,I=new A;function C(L){P.fromBufferAttribute(s,L),I.copy(P);let M=l[L];w.copy(M),w.sub(P.multiplyScalar(P.dot(M))).normalize(),v.crossVectors(I,M);let N=v.dot(h[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,N)}for(let L=0,M=S.length;L<M;++L){let T=S[L],N=T.start,z=T.count;for(let H=N,q=N+z;H<q;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new A,r=new A,a=new A,l=new A,h=new A,c=new A,u=new A,d=new A;if(e)for(let f=0,p=e.count;f<p;f+=3){let _=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.add(u),h.add(u),c.add(u),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(l,h){let c=l.array,u=l.itemSize,d=l.normalized,f=new c.constructor(h.length*u),p=0,_=0;for(let x=0,g=h.length;x<g;x++){l.isInterleavedBufferAttribute?p=h[x]*l.data.stride+l.offset:p=h[x]*u;for(let m=0;m<u;m++)f[_++]=c[p++]}return new Nt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],c=e(h,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let h=[],c=r[l];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=e(f,n);h.push(p)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[h]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jd=new De,ws=new fi,Fa=new Mn,Qd=new A,Ba=new A,ka=new A,za=new A,bh=new A,Va=new A,ef=new A,Ha=new A,Xe=class extends vt{constructor(e=new st,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Va.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=l[h],d=r[h];u!==0&&(bh.fromBufferAttribute(d,e),a?Va.addScaledVector(bh,u):Va.addScaledVector(bh.sub(t),u))}t.add(Va)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(Fa.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Fa,Qd)===null||ws.origin.distanceToSquared(Qd)>(e.far-e.near)**2))&&(Jd.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Jd),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let g=f[_],m=a[g.materialIndex],S=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=S,P=w;v<P;v+=3){let I=l.getX(v),C=l.getX(v+1),L=l.getX(v+2);s=Ga(this,m,e,n,c,u,d,I,C,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){let S=l.getX(g),w=l.getX(g+1),v=l.getX(g+2);s=Ga(this,a,e,n,c,u,d,S,w,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let g=f[_],m=a[g.materialIndex],S=Math.max(g.start,p.start),w=Math.min(h.count,Math.min(g.start+g.count,p.start+p.count));for(let v=S,P=w;v<P;v+=3){let I=v,C=v+1,L=v+2;s=Ga(this,m,e,n,c,u,d,I,C,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(h.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){let S=g,w=g+1,v=g+2;s=Ga(this,a,e,n,c,u,d,S,w,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Yg(i,e,t,n,s,r,a,l){let h;if(e.side===xn?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,e.side===ei,l),h===null)return null;Ha.copy(l),Ha.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:i}}function Ga(i,e,t,n,s,r,a,l,h,c){i.getVertexPosition(l,Ba),i.getVertexPosition(h,ka),i.getVertexPosition(c,za);let u=Yg(i,e,t,n,Ba,ka,za,ef);if(u){let d=new A;Fi.getBarycoord(ef,Ba,ka,za,d),s&&(u.uv=Fi.getInterpolatedAttribute(s,l,h,c,d,new ye)),r&&(u.uv1=Fi.getInterpolatedAttribute(r,l,h,c,d,new ye)),a&&(u.normal=Fi.getInterpolatedAttribute(a,l,h,c,d,new A),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:h,c,normal:new A,materialIndex:0};Fi.getNormal(Ba,ka,za,f.normal),u.face=f,u.barycoord=d}return u}var tn=class i extends st{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],c=[],u=[],d=[],f=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(d,2));function _(x,g,m,S,w,v,P,I,C,L,M){let T=v/C,N=P/L,z=v/2,H=P/2,q=I/2,Q=C+1,$=L+1,oe=0,Z=0,ue=new A;for(let ge=0;ge<$;ge++){let Le=ge*N-H;for(let We=0;We<Q;We++){let ze=We*T-z;ue[x]=ze*S,ue[g]=Le*w,ue[m]=q,c.push(ue.x,ue.y,ue.z),ue[x]=0,ue[g]=0,ue[m]=I>0?1:-1,u.push(ue.x,ue.y,ue.z),d.push(We/C),d.push(1-ge/L),oe+=1}}for(let ge=0;ge<L;ge++)for(let Le=0;Le<C;Le++){let We=f+Le+Q*ge,ze=f+Le+Q*(ge+1),_t=f+(Le+1)+Q*(ge+1),Re=f+(Le+1)+Q*ge;h.push(We,ze,Re),h.push(ze,_t,Re),Z+=6}l.addGroup(p,Z,M),p+=Z,f+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=Ws(i[t]);for(let s in n)e[s]=n[s]}return e}function jg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var gp={clone:Ws,merge:cn},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Po=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new A,tf=new ye,nf=new ye,en=class extends Po{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/c,s*=a.width/h,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mr=-90,Sr=1,cl=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Mr,Sr,e,t);s.layers=this.layers,this.add(s);let r=new en(Mr,Sr,e,t);r.layers=this.layers,this.add(r);let a=new en(Mr,Sr,e,t);a.layers=this.layers,this.add(a);let l=new en(Mr,Sr,e,t);l.layers=this.layers,this.add(l);let h=new en(Mr,Sr,e,t);h.layers=this.layers,this.add(h);let c=new en(Mr,Sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,h]=t;for(let c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,l),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Io=class extends jt{constructor(e=[],t=zs,n,s,r,a,l,h,c,u){super(e,t,n,s,r,a,l,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hl=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:qi});r.uniforms.tEquirect.value=t;let a=new Xe(s,r),l=t.minFilter;return t.minFilter===ii&&(t.minFilter=mn),new cl(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ye=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$g={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent($g)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Lo=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rl,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new A,Or=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var sf=new A,rf=new lt,of=new lt,Jg=new A,af=new De,Wa=new A,Mh=new Mn,lf=new De,Sh=new fi,Do=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dh,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingSphere.expandByPoint(Wa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mh.copy(this.boundingSphere),Mh.applyMatrix4(s),e.ray.intersectsSphere(Mh)!==!1&&(lf.copy(s).invert(),Sh.copy(e.ray).applyMatrix4(lf),!(this.boundingBox!==null&&Sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;rf.fromBufferAttribute(s.attributes.skinIndex,e),of.fromBufferAttribute(s.attributes.skinWeight,e),sf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=of.getComponent(r);if(a!==0){let l=rf.getComponent(r);af.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(Jg.copy(sf).applyMatrix4(af),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Fr=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},No=class extends jt{constructor(e=null,t=1,n=1,s,r,a,l,h,c=sn,u=sn,d,f){super(null,a,l,h,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cf=new De,Qg=new De,Uo=class i{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:Qg;cf.multiplyMatrices(l,t[r]),cf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new No(t,e,e,Ln,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Fr),this.bones.push(a),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}},ls=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new De,hf=new De,Xa=[],uf=new Bt,e0=new De,xo=new Xe,yo=new Mn,Ds=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,e0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),uf.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),yo.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),hf.multiplyMatrices(n,Tr),xo.matrixWorld=hf,xo.raycast(e,Xa);for(let a=0,l=Xa.length;a<l;a++){let h=Xa[a];h.instanceId=r,h.object=this,t.push(h)}Xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new No(new Float32Array(s*this.count),s,this.count,Hl,Hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*e;r[h]=l,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Th=new A,t0=new A,n0=new je,nn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Th.subVectors(n,t).cross(t0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Th),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||n0.getNormalMatrix(e),s=this.coplanarPoint(Th).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new Mn,i0=new ye(.5,.5),qa=new A,Br=class{constructor(e=new nn,t=new nn,n=new nn,s=new nn,r=new nn,a=new nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],h=r[2],c=r[3],u=r[4],d=r[5],f=r[6],p=r[7],_=r[8],x=r[9],g=r[10],m=r[11],S=r[12],w=r[13],v=r[14],P=r[15];if(s[0].setComponents(c-a,p-u,m-_,P-S).normalize(),s[1].setComponents(c+a,p+u,m+_,P+S).normalize(),s[2].setComponents(c+l,p+d,m+x,P+w).normalize(),s[3].setComponents(c-l,p-d,m-x,P-w).normalize(),n)s[4].setComponents(h,f,g,v).normalize(),s[5].setComponents(c-h,p-f,m-g,P-v).normalize();else if(s[4].setComponents(c-h,p-f,m-g,P-v).normalize(),t===Jn)s[5].setComponents(c+h,p+f,m+g,P+v).normalize();else if(t===Eo)s[5].setComponents(h,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=i0.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qa.x=s.normal.x>0?e.max.x:e.min.x,qa.y=s.normal.y>0?e.max.y:e.min.y,qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vt=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ul=new A,dl=new A,df=new De,vo=new fi,Ya=new Mn,wh=new A,ff=new A,ln=class extends vt{constructor(e=new st,t=new Vt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ul.fromBufferAttribute(t,s-1),dl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ul.distanceTo(dl);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,e.ray.intersectsSphere(Ya)===!1)return;df.copy(s).invert(),vo.copy(e.ray).applyMatrix4(df);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let x=p,g=_-1;x<g;x+=c){let m=u.getX(x),S=u.getX(x+1),w=ja(this,e,vo,h,m,S,x);w&&t.push(w)}if(this.isLineLoop){let x=u.getX(_-1),g=u.getX(p),m=ja(this,e,vo,h,x,g,_-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let x=p,g=_-1;x<g;x+=c){let m=ja(this,e,vo,h,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=ja(this,e,vo,h,_-1,p,_-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function ja(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(ul.fromBufferAttribute(l,s),dl.fromBufferAttribute(l,r),t.distanceSqToSegment(ul,dl,wh,ff)>n)return;wh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wh);if(!(c<e.near||c>e.far))return{distance:c,point:ff.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var pf=new A,mf=new A,In=class extends ln{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)pf.fromBufferAttribute(t,s),mf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pf.distanceTo(mf);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Oo=class extends ln{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},kr=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gf=new De,Bh=new fi,Za=new Mn,Ka=new A,Fo=class extends vt{constructor(e=new st,t=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;gf.copy(s).invert(),Bh.copy(e.ray).applyMatrix4(gf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=l*l,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=f,x=p;_<x;_++){let g=c.getX(_);Ka.fromBufferAttribute(d,g),_f(Ka,g,h,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,x=p;_<x;_++)Ka.fromBufferAttribute(d,_),_f(Ka,_,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function _f(i,e,t,n,s,r,a){let l=Bh.distanceSqToPoint(i);if(l<t){let h=new A;Bh.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ns=class extends jt{constructor(e,t,n,s,r,a,l,h,c){super(e,t,n,s,r,a,l,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bo=class extends jt{constructor(e,t,n=us,s,r,a,l=sn,h=sn,c,u=Cr,d=1){if(u!==Cr&&u!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,l,h,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ko=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Sn=class i extends st{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],p=[],_=0,x=[],g=n/2,m=0;S(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(p,2));function S(){let v=new A,P=new A,I=0,C=(t-e)/n;for(let L=0;L<=r;L++){let M=[],T=L/r,N=T*(t-e)+e;for(let z=0;z<=s;z++){let H=z/s,q=H*h+l,Q=Math.sin(q),$=Math.cos(q);P.x=N*Q,P.y=-T*n+g,P.z=N*$,d.push(P.x,P.y,P.z),v.set(Q,C,$).normalize(),f.push(v.x,v.y,v.z),p.push(H,1-T),M.push(_++)}x.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let T=x[M][L],N=x[M+1][L],z=x[M+1][L+1],H=x[M][L+1];(e>0||M!==0)&&(u.push(T,N,H),I+=3),(t>0||M!==r-1)&&(u.push(N,z,H),I+=3)}c.addGroup(m,I,0),m+=I}function w(v){let P=_,I=new ye,C=new A,L=0,M=v===!0?e:t,T=v===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*T,0),f.push(0,T,0),p.push(.5,.5),_++;let N=_;for(let z=0;z<=s;z++){let q=z/s*h+l,Q=Math.cos(q),$=Math.sin(q);C.x=M*$,C.y=g*T,C.z=M*Q,d.push(C.x,C.y,C.z),f.push(0,T,0),I.x=Q*.5+.5,I.y=$*.5*T+.5,p.push(I.x,I.y),_++}for(let z=0;z<s;z++){let H=P+z,q=N+z;v===!0?u.push(q,q+1,H):u.push(q+1,q,H),L+=3}c.addGroup(m,L,v===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zr=class i extends Sn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $a=new A,Ja=new A,Eh=new A,Qa=new Fi,ki=class extends st{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Er*t),a=e.getIndex(),l=e.getAttribute("position"),h=a?a.count:l.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),f={},p=[];for(let _=0;_<h;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:x,b:g,c:m}=Qa;if(x.fromBufferAttribute(l,c[0]),g.fromBufferAttribute(l,c[1]),m.fromBufferAttribute(l,c[2]),Qa.getNormal(Eh),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let S=0;S<3;S++){let w=(S+1)%3,v=d[S],P=d[w],I=Qa[u[S]],C=Qa[u[w]],L=`${v}_${P}`,M=`${P}_${v}`;M in f&&f[M]?(Eh.dot(f[M].normal)<=r&&(p.push(I.x,I.y,I.z),p.push(C.x,C.y,C.z)),f[M]=null):L in f||(f[L]={index0:c[S],index1:c[w],normal:Eh.clone()})}}for(let _ in f)if(f[_]){let{index0:x,index1:g}=f[_];$a.fromBufferAttribute(l,x),Ja.fromBufferAttribute(l,g),p.push($a.x,$a.y,$a.z),p.push(Ja.x,Ja.y,Ja.z)}this.setAttribute("position",new it(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,h=r-1,c;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=t||(a.isVector2?new ye:new A);return h.copy(l).sub(a).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,s=[],r=[],a=[],l=new A,h=new De;for(let p=0;p<=e;p++){let _=p/e;s[p]=this.getTangentAt(_,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let _=Math.acos(Ke(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(h.makeRotationAxis(l,_))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ke(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(h.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zo=class extends zn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=h-this.aX,p=c-this.aY;h=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return n.set(h,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends zo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uu(){let i=0,e=0,t=0,n=0;function s(r,a,l,h){i=r,e=l,t=-3*r+3*a-2*l-h,n=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,c){s(a,l,c*(l-r),c*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,c,u,d){let f=(a-r)/c-(l-r)/(c+u)+(l-a)/u,p=(l-a)/u-(h-a)/(u+d)+(h-l)/d;f*=u,p*=u,s(a,l,f,p)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var el=new A,Ah=new uu,Rh=new uu,Ch=new uu,Us=class extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(el.subVectors(s[0],s[1]).add(s[0]),c=el);let d=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(el.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=el),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),Ah.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,_,x,g),Rh.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,_,x,g),Ch.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,_,x,g)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Rh.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Ch.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Ah.calc(h),Rh.calc(h),Ch.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,h=i*l;return(2*t-2*n+r+a)*h+(-3*t+3*n-2*r-a)*l+r*i+t}function s0(i,e){let t=1-i;return t*t*e}function r0(i,e){return 2*(1-i)*i*e}function o0(i,e){return i*i*e}function So(i,e,t,n){return s0(i,e)+r0(i,t)+o0(i,n)}function a0(i,e){let t=1-i;return t*t*t*e}function l0(i,e){let t=1-i;return 3*t*t*i*e}function c0(i,e){return 3*(1-i)*i*i*e}function h0(i,e){return i*i*i*e}function To(i,e,t,n,s){return a0(i,e)+l0(i,t)+c0(i,n)+h0(i,s)}var pl=class extends zn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(To(e,s.x,r.x,a.x,l.x),To(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends zn{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(To(e,s.x,r.x,a.x,l.x),To(e,s.y,r.y,a.y,l.y),To(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends zn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends zn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends zn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(So(e,s.x,r.x,a.x),So(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends zn{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(So(e,s.x,r.x,a.x),So(e,s.y,r.y,a.y),So(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(xf(l,h.x,c.x,u.x,d.x),xf(l,h.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},u0=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:Us,CubicBezierCurve:pl,CubicBezierCurve3:ml,EllipseCurve:zo,LineCurve:gl,LineCurve3:_l,QuadraticBezierCurve:xl,QuadraticBezierCurve3:Vo,SplineCurve:yl});var _n=class i extends st{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),h=Math.floor(s),c=l+1,u=h+1,d=e/l,f=t/h,p=[],_=[],x=[],g=[];for(let m=0;m<u;m++){let S=m*f-a;for(let w=0;w<c;w++){let v=w*d-r;_.push(v,-S,0),x.push(0,0,1),g.push(w/l),g.push(1-m/h)}}for(let m=0;m<h;m++)for(let S=0;S<l;S++){let w=S+c*m,v=S+c*(m+1),P=S+1+c*(m+1),I=S+1+c*m;p.push(w,v,I),p.push(v,P,I)}this.setIndex(p),this.setAttribute("position",new it(_,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Os=class i extends st{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],h=[],c=[],u=[],d=e,f=(t-e)/s,p=new A,_=new ye;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),h.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,u.push(_.x,_.y)}d+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let S=m+g,w=S,v=S+n+1,P=S+n+2,I=S+1;l.push(w,v,I),l.push(v,P,I)}}this.setIndex(l),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Vn=class i extends st{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),c=0,u=[],d=new A,f=new A,p=[],_=[],x=[],g=[];for(let m=0;m<=n;m++){let S=[],w=m/n,v=0;m===0&&a===0?v=.5/t:m===n&&h===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){let I=P/t;d.x=-e*Math.cos(s+I*r)*Math.sin(a+w*l),d.y=e*Math.cos(a+w*l),d.z=e*Math.sin(s+I*r)*Math.sin(a+w*l),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(I+v,1-w),S.push(c++)}u.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let w=u[m][S+1],v=u[m][S],P=u[m+1][S],I=u[m+1][S+1];(m!==0||a>0)&&p.push(w,v,I),(m!==n-1||h<Math.PI)&&p.push(v,P,I)}this.setIndex(p),this.setAttribute("position",new it(_,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pi=class i extends st{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],l=[],h=[],c=[],u=new A,d=new A,f=new A;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){let x=_/s*r,g=p/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(d,u).normalize(),h.push(f.x,f.y,f.z),c.push(_/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){let x=(s+1)*p+_-1,g=(s+1)*(p-1)+_-1,m=(s+1)*(p-1)+_,S=(s+1)*p+_;a.push(x,g,S),a.push(g,m,S)}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vr=class i extends st{constructor(e=new Vo(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new A,h=new A,c=new ye,u=new A,d=[],f=[],p=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(p,2));function x(){for(let w=0;w<t;w++)g(w);g(r===!1?t:0),S(),m()}function g(w){u=e.getPointAt(w/t,u);let v=a.normals[w],P=a.binormals[w];for(let I=0;I<=s;I++){let C=I/s*Math.PI*2,L=Math.sin(C),M=-Math.cos(C);h.x=M*v.x+L*P.x,h.y=M*v.y+L*P.y,h.z=M*v.z+L*P.z,h.normalize(),f.push(h.x,h.y,h.z),l.x=u.x+n*h.x,l.y=u.y+n*h.y,l.z=u.z+n*h.z,d.push(l.x,l.y,l.z)}}function m(){for(let w=1;w<=t;w++)for(let v=1;v<=s;v++){let P=(s+1)*(w-1)+(v-1),I=(s+1)*w+(v-1),C=(s+1)*w+v,L=(s+1)*(w-1)+v;_.push(P,I,L),_.push(I,C,L)}}function S(){for(let w=0;w<=t;w++)for(let v=0;v<=s;v++)c.x=w/t,c.y=v/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new u0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ho=class extends gn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Oe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var At=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var vl=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Go=class extends Vt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function tl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function d0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function f0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function yf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let l=t[r]*e;for(let h=0;h!==e;++h)s[a++]=i[l+h]}return s}function _p(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Uh:r=e,l=2*t-n;break;case Oh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Uh:a=e,h=2*n-t;break;case Oh:a=1,h=n+s[1]-s[0];break;default:a=e-1,h=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(h-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),x=_*_,g=x*_,m=-f*g+2*f*x-f*_,S=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*_+1,w=(-1-p)*g+(1.5+p)*x+.5*_,v=p*g-p*x;for(let P=0;P!==l;++P)r[P]=m*a[u+P]+S*a[c+P]+w*a[h+P]+v*a[d+P];return r}},Sl=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,c=h-l,u=(n-t)/(s-t),d=1-u;for(let f=0;f!==l;++f)r[f]=a[c+f]*d+a[h+f]*u;return r}},Tl=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tl(t,this.TimeBufferType),this.values=tl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tl(e.times,Array),values:tl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case nl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,h,a),e=!1;break}a=h}if(s!==void 0&&d0(s))for(let l=0,h=s.length;l!==h;++l){let c=s[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nl,r=e.length-1,a=1;for(let l=1;l<r;++l){let h=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)h=!0;else{let d=l*n,f=d-n,p=d+n;for(let _=0;_!==n;++_){let x=t[d+_];if(x!==t[f+_]||x!==t[p+_]){h=!0;break}}}if(h){if(l!==a){e[a]=e[l];let d=l*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,h=a*n,c=0;c!==n;++c)t[h+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Is;var Vi=class extends wn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ps;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Wo.prototype.ValueTypeName="color";var mi=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};mi.prototype.ValueTypeName="number";var wl=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)Ut.slerpFlat(r,0,a,c-l,a,c,h);return r}},gi=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends wn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Ps;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};_i.prototype.ValueTypeName="vector";var Xo=class{constructor(e="",t=-1,n=[],s=np){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(m0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let l=0;l<r;l++){let h=[],c=[];h.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let u=f0(h);h=yf(h,1,u),c=yf(c,1,u),!s&&h[0]===0&&(h.push(r),c.push(c[0])),a.push(new mi(".morphTargetInfluences["+t[l].name+"]",h,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,h=e.length;l<h;l++){let c=e[l],u=c.name.match(r);if(u&&u.length>1){let d=u[1],f=s[d];f||(s[d]=f=[]),f.push(c)}}let a=[];for(let l in s)a.push(this.CreateFromMorphTargetSequence(l,s[l],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,f,p,_,x){if(p.length!==0){let g=[],m=[];_p(p,g,m,_),g.length!==0&&x.push(new d(f,g,m))}},s=[],r=e.name||"default",a=e.fps||30,l=e.blendMode,h=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let f=c[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},_;for(_=0;_<f.length;_++)if(f[_].morphTargets)for(let x=0;x<f[_].morphTargets.length;x++)p[f[_].morphTargets[x]]=-1;for(let x in p){let g=[],m=[];for(let S=0;S!==f[_].morphTargets.length;++S){let w=f[_];g.push(w.time),m.push(w.morphTarget===x?1:0)}s.push(new mi(".morphTargetInfluence["+x+"]",g,m))}h=p.length*a}else{let p=".bones["+t[d].name+"]";n(_i,p+".position",f,"pos",s),n(gi,p+".quaternion",f,"rot",s),n(_i,p+".scale",f,"scl",s)}}return s.length===0?null:new this(r,h,s,l)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function p0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return _i;case"color":return Wo;case"quaternion":return gi;case"bool":case"boolean":return Vi;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function m0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=p0(i.type);if(i.times===void 0){let t=[],n=[];_p(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ui={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},El=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],_=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xp=new El,xi=class{constructor(e){this.manager=e!==void 0?e:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},kh=class extends Error{constructor(e,t){super(e),this.response=t}},Hr=class extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ui.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:s});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,h=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Oi[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,_=p!==0,x=0,g=new ReadableStream({start(m){S();function S(){d.read().then(({done:w,value:v})=>{if(w)m.close();else{x+=v.byteLength;let P=new ProgressEvent("progress",{lengthComputable:_,loaded:x,total:p});for(let I=0,C=u.length;I<C;I++){let L=u[I];L.onProgress&&L.onProgress(P)}m.enqueue(v),S()}},w=>{m.error(w)})}}});return new Response(g)}else throw new kh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(h){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(l),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(_=>p.decode(_))}}}).then(c=>{ui.add(`file:${e}`,c);let u=Oi[e];delete Oi[e];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Oi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Oi[e];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var wr=new WeakMap,Al=class extends xi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ui.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=wr.get(a);d===void 0&&(d=[],wr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let l=Pr("img");function h(){u(),t&&t(this);let d=wr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onLoad&&p.onLoad(this)}wr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),ui.remove(`image:${e}`);let f=wr.get(this)||[];for(let p=0;p<f.length;p++){let _=f[p];_.onError&&_.onError(d)}wr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){l.removeEventListener("load",h,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",h,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),ui.add(`image:${e}`,l),r.manager.itemStart(e),l.src=e,l}};var qo=class extends xi{constructor(e){super(e)}load(e,t,n,s){let r=new jt,a=new Al(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Fs=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Yo=class extends Fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ph=new De,vf=new A,bf=new A,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(vf),bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bf),t.updateMatrixWorld(),Ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zh=class extends jo{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ls*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Bs=class extends Fs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Mf=new De,bo=new A,Ih=new A,Vh=class extends jo{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),bo.setFromMatrixPosition(e.matrixWorld),n.position.copy(bo),Ih.copy(n.position),Ih.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ih),n.updateMatrixWorld(),s.makeTranslation(-bo.x,-bo.y,-bo.z),Mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mf,n.coordinateSystem,n.reversedDepth)}},Gi=class extends Fs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Wi=class extends Po{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,h=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hh=class extends jo{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Hh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Lh=new WeakMap,Zo=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ui.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Lh.has(a)===!0)s&&s(Lh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let h=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ui.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Lh.set(h,c),ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ui.add(`image-bitmap:${e}`,h),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rl=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var du="\\[\\]\\.:\\/",g0=new RegExp("["+du+"]","g"),fu="[^"+du+"]",_0="[^"+du.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",fu),y0=/(WCOD+)?/.source.replace("WCOD",_0),v0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),M0=new RegExp("^"+x0+y0+v0+b0+"$"),S0=["material","materials","bones","map"],Gh=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(e){let t=M0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);S0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let h=n(l.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Gh;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jb=new Float32Array(1);var Sf=new De,Ko=class{constructor(e,t,n=0,s=1/0){this.ray=new fi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sf),this}intersectObject(e,t=!0,n=[]){return Wh(e,this,n,t),n.sort(Tf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Wh(e[s],this,n,t);return n.sort(Tf),n}};function Tf(i,e){return i.distance-e.distance}function Wh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Wh(r[a],e,t,!0)}}var Gr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $o=class extends In{constructor(e=10,t=10,n=4473924,s=8947848){n=new Oe(n),s=new Oe(s);let r=t/2,a=e/t,l=e/2,h=[],c=[];for(let f=0,p=0,_=-l;f<=t;f++,_+=a){h.push(-l,0,_,l,0,_),h.push(_,0,-l,_,0,l);let x=f===r?n:s;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}let u=new st;u.setAttribute("position",new it(h,3)),u.setAttribute("color",new it(c,3));let d=new Vt({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Jo=class extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function pu(i,e,t,n){let s=T0(n);switch(t){case tu:return i*e;case Hl:return i*e/s.components*s.byteLength;case Gl:return i*e/s.components*s.byteLength;case iu:return i*e*2/s.components*s.byteLength;case Wl:return i*e*2/s.components*s.byteLength;case nu:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case Xl:return i*e*4/s.components*s.byteLength;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Zl:return Math.max(i,16)*Math.max(e,8)/4;case ql:case jl:return Math.max(i,8)*Math.max(e,8)/2;case Kl:case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T0(i){switch(i){case si:case $h:return{byteLength:1,components:1};case Xr:case Jh:case qr:return{byteLength:2,components:1};case zl:case Vl:return{byteLength:2,components:4};case us:case kl:case Hn:return{byteLength:4,components:1};case Qh:case eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Hp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function E0(i){let e=new WeakMap;function t(l,h){let c=l.array,u=l.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,u),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,h,c){let u=h.array,d=h.updateRanges;if(i.bindBuffer(c,l),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){let _=d[f],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let x=d[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:s,remove:r,update:a}}var A0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R0=`#ifdef USE_ALPHAHASH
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
#endif`,C0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D0=`#ifdef USE_AOMAP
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
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
#endif`,O0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z0=`#ifdef USE_IRIDESCENCE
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
#endif`,V0=`#ifdef USE_BUMPMAP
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,K0=`#define PI 3.141592653589793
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
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,J0=`vec3 transformedNormal = objectNormal;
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
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i_="gl_FragColor = linearToOutputTexel( gl_FragColor );",s_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p_=`#ifdef USE_GRADIENTMAP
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
}`,m_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x_=`uniform bool receiveShadow;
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
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,v_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T_=`PhysicalMaterial material;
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
#endif`,w_=`struct PhysicalMaterial {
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
}`,E_=`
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
#endif`,A_=`#if defined( RE_IndirectDiffuse )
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
#endif`,R_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O_=`#if defined( USE_POINTS_UV )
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
#endif`,F_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`#ifdef USE_MORPHTARGETS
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
#endif`,G_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z_=`#ifdef USE_NORMALMAP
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
#endif`,K_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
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
}`,Dx=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Ux=`#define DISTANCE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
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
}`,kx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,Yx=`#define NORMAL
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
}`,jx=`#define PHONG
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
}`,Zx=`#define PHONG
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
}`,Kx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,Jx=`#define TOON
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
}`,Qx=`#define TOON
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
}`,ey=`uniform float size;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 color;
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
}`,sy=`uniform float rotation;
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
}`,ry=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:A0,alphahash_pars_fragment:R0,alphamap_fragment:C0,alphamap_pars_fragment:P0,alphatest_fragment:I0,alphatest_pars_fragment:L0,aomap_fragment:D0,aomap_pars_fragment:N0,batching_pars_vertex:U0,batching_vertex:O0,begin_vertex:F0,beginnormal_vertex:B0,bsdfs:k0,iridescence_fragment:z0,bumpmap_pars_fragment:V0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:G0,clipping_planes_pars_vertex:W0,clipping_planes_vertex:X0,color_fragment:q0,color_pars_fragment:Y0,color_pars_vertex:j0,color_vertex:Z0,common:K0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:J0,displacementmap_pars_vertex:Q0,displacementmap_vertex:e_,emissivemap_fragment:t_,emissivemap_pars_fragment:n_,colorspace_fragment:i_,colorspace_pars_fragment:s_,envmap_fragment:r_,envmap_common_pars_fragment:o_,envmap_pars_fragment:a_,envmap_pars_vertex:l_,envmap_physical_pars_fragment:y_,envmap_vertex:c_,fog_vertex:h_,fog_pars_vertex:u_,fog_fragment:d_,fog_pars_fragment:f_,gradientmap_pars_fragment:p_,lightmap_pars_fragment:m_,lights_lambert_fragment:g_,lights_lambert_pars_fragment:__,lights_pars_begin:x_,lights_toon_fragment:v_,lights_toon_pars_fragment:b_,lights_phong_fragment:M_,lights_phong_pars_fragment:S_,lights_physical_fragment:T_,lights_physical_pars_fragment:w_,lights_fragment_begin:E_,lights_fragment_maps:A_,lights_fragment_end:R_,logdepthbuf_fragment:C_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:I_,logdepthbuf_vertex:L_,map_fragment:D_,map_pars_fragment:N_,map_particle_fragment:U_,map_particle_pars_fragment:O_,metalnessmap_fragment:F_,metalnessmap_pars_fragment:B_,morphinstance_vertex:k_,morphcolor_vertex:z_,morphnormal_vertex:V_,morphtarget_pars_vertex:H_,morphtarget_vertex:G_,normal_fragment_begin:W_,normal_fragment_maps:X_,normal_pars_fragment:q_,normal_pars_vertex:Y_,normal_vertex:j_,normalmap_pars_fragment:Z_,clearcoat_normal_fragment_begin:K_,clearcoat_normal_fragment_maps:$_,clearcoat_pars_fragment:J_,iridescence_pars_fragment:Q_,opaque_fragment:ex,packing:tx,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ox,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:dx,skinning_pars_vertex:fx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:_x,tonemapping_fragment:xx,tonemapping_pars_fragment:yx,transmission_fragment:vx,transmission_pars_fragment:bx,uv_pars_fragment:Mx,uv_pars_vertex:Sx,uv_vertex:Tx,worldpos_vertex:wx,background_vert:Ex,background_frag:Ax,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Ix,depth_vert:Lx,depth_frag:Dx,distanceRGBA_vert:Nx,distanceRGBA_frag:Ux,equirect_vert:Ox,equirect_frag:Fx,linedashed_vert:Bx,linedashed_frag:kx,meshbasic_vert:zx,meshbasic_frag:Vx,meshlambert_vert:Hx,meshlambert_frag:Gx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:jx,meshphong_frag:Zx,meshphysical_vert:Kx,meshphysical_frag:$x,meshtoon_vert:Jx,meshtoon_frag:Qx,points_vert:ey,points_frag:ty,shadow_vert:ny,shadow_frag:iy,sprite_vert:sy,sprite_frag:ry},pe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},vi={basic:{uniforms:cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:cn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:cn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:cn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:cn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:cn([pe.points,pe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:cn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:cn([pe.common,pe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:cn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:cn([pe.sprite,pe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:cn([pe.common,pe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:cn([pe.lights,pe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};vi.physical={uniforms:cn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var vc={r:0,b:0,g:0},Xs=new ti,oy=new De;function ay(i,e,t,n,s,r,a){let l=new Oe(0),h=r===!0?0:1,c,u,d=null,f=0,p=null;function _(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?t:e).get(v)),v}function x(w){let v=!1,P=_(w);P===null?m(l,h):P&&P.isColor&&(m(P,1),v=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,v){let P=_(v);P&&(P.isCubeTexture||P.mapping===ea)?(u===void 0&&(u=new Xe(new tn(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Ws(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Xs.copy(v.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(oy.makeRotationFromEuler(Xs)),u.material.toneMapped=nt.getTransfer(P.colorSpace)!==mt,(d!==P||f!==P.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=P,f=P.version,p=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new Xe(new _n(2,2),new ni({name:"BackgroundMaterial",uniforms:Ws(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=nt.getTransfer(P.colorSpace)!==mt,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||f!==P.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=P,f=P.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,v){w.getRGB(vc,hu(i)),n.buffers.color.setClear(vc.r,vc.g,vc.b,v,a)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(w,v=1){l.set(w),h=v,m(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(w){h=w,m(l,h)},render:x,addToRenderList:g,dispose:S}}function ly(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(T,N,z,H,q){let Q=!1,$=d(H,z,N);r!==$&&(r=$,c(r.object)),Q=p(T,H,z,q),Q&&_(T,H,z,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,v(T,N,z,H),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function h(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function d(T,N,z){let H=z.wireframe===!0,q=n[T.id];q===void 0&&(q={},n[T.id]=q);let Q=q[N.id];Q===void 0&&(Q={},q[N.id]=Q);let $=Q[H];return $===void 0&&($=f(h()),Q[H]=$),$}function f(T){let N=[],z=[],H=[];for(let q=0;q<t;q++)N[q]=0,z[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:H,object:T,attributes:{},index:null}}function p(T,N,z,H){let q=r.attributes,Q=N.attributes,$=0,oe=z.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let ge=q[Z],Le=Q[Z];if(Le===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(Le=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(Le=T.instanceColor)),ge===void 0||ge.attribute!==Le||Le&&ge.data!==Le.data)return!0;$++}return r.attributesNum!==$||r.index!==H}function _(T,N,z,H){let q={},Q=N.attributes,$=0,oe=z.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let ge=Q[Z];ge===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(ge=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(ge=T.instanceColor));let Le={};Le.attribute=ge,ge&&ge.data&&(Le.data=ge.data),q[Z]=Le,$++}r.attributes=q,r.attributesNum=$,r.index=H}function x(){let T=r.newAttributes;for(let N=0,z=T.length;N<z;N++)T[N]=0}function g(T){m(T,0)}function m(T,N){let z=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;z[T]=1,H[T]===0&&(i.enableVertexAttribArray(T),H[T]=1),q[T]!==N&&(i.vertexAttribDivisor(T,N),q[T]=N)}function S(){let T=r.newAttributes,N=r.enabledAttributes;for(let z=0,H=N.length;z<H;z++)N[z]!==T[z]&&(i.disableVertexAttribArray(z),N[z]=0)}function w(T,N,z,H,q,Q,$){$===!0?i.vertexAttribIPointer(T,N,z,q,Q):i.vertexAttribPointer(T,N,z,H,q,Q)}function v(T,N,z,H){x();let q=H.attributes,Q=z.getAttributes(),$=N.defaultAttributeValues;for(let oe in Q){let Z=Q[oe];if(Z.location>=0){let ue=q[oe];if(ue===void 0&&(oe==="instanceMatrix"&&T.instanceMatrix&&(ue=T.instanceMatrix),oe==="instanceColor"&&T.instanceColor&&(ue=T.instanceColor)),ue!==void 0){let ge=ue.normalized,Le=ue.itemSize,We=e.get(ue);if(We===void 0)continue;let ze=We.buffer,_t=We.type,Re=We.bytesPerElement,J=_t===i.INT||_t===i.UNSIGNED_INT||ue.gpuType===kl;if(ue.isInterleavedBufferAttribute){let ie=ue.data,Me=ie.stride,Ve=ue.offset;if(ie.isInstancedInterleavedBuffer){for(let Ce=0;Ce<Z.locationSize;Ce++)m(Z.location+Ce,ie.meshPerAttribute);T.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ce=0;Ce<Z.locationSize;Ce++)g(Z.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let Ce=0;Ce<Z.locationSize;Ce++)w(Z.location+Ce,Le/Z.locationSize,_t,ge,Me*Re,(Ve+Le/Z.locationSize*Ce)*Re,J)}else{if(ue.isInstancedBufferAttribute){for(let ie=0;ie<Z.locationSize;ie++)m(Z.location+ie,ue.meshPerAttribute);T.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ie=0;ie<Z.locationSize;ie++)g(Z.location+ie);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let ie=0;ie<Z.locationSize;ie++)w(Z.location+ie,Le/Z.locationSize,_t,ge,Le*Re,Le/Z.locationSize*ie*Re,J)}}else if($!==void 0){let ge=$[oe];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(Z.location,ge);break;case 3:i.vertexAttrib3fv(Z.location,ge);break;case 4:i.vertexAttrib4fv(Z.location,ge);break;default:i.vertexAttrib1fv(Z.location,ge)}}}}S()}function P(){L();for(let T in n){let N=n[T];for(let z in N){let H=N[z];for(let q in H)u(H[q].object),delete H[q];delete N[z]}delete n[T]}}function I(T){if(n[T.id]===void 0)return;let N=n[T.id];for(let z in N){let H=N[z];for(let q in H)u(H[q].object),delete H[q];delete N[z]}delete n[T.id]}function C(T){for(let N in n){let z=n[N];if(z[T.id]===void 0)continue;let H=z[T.id];for(let q in H)u(H[q].object),delete H[q];delete z[T.id]}}function L(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:I,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function cy(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function l(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=u[_];t.update(p,n,1)}function h(c,u,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],u[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=u[x]*f[x];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function hy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Ln&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(C){let L=C===qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==si&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Hn&&!L)}function h(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=h(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:P,maxSamples:I}}function uy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new nn,l=new je,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let _=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?u(null):c();else{let S=r?0:n,w=S*4,v=m.clippingState||null;h.value=v,v=u(_,f,w,p);for(let P=0;P!==w;++P)v[P]=t[P];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,p,_){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=h.value,_!==!0||g===null){let m=p+x*4,S=f.matrixWorldInverse;l.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,v=p;w!==x;++w,v+=4)a.copy(d[w]).applyMatrix4(S,l),a.normal.toArray(g,v),g[v+3]=a.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function dy(i){let e=new WeakMap;function t(a,l){return l===Ol?a.mapping=zs:l===Fl&&(a.mapping=Vs),a}function n(a){if(a&&a.isTexture){let l=a.mapping;if(l===Ol||l===Fl)if(e.has(a)){let h=e.get(a).texture;return t(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new hl(h.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let l=a.target;l.removeEventListener("dispose",s);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var $r=4,yp=[.125,.215,.35,.446,.526,.582],js=20,mu=new Wi,vp=new Oe,gu=null,_u=0,xu=0,yu=!1,Ys=(1+Math.sqrt(5))/2,Kr=1/Ys,bp=[new A(-Ys,Kr,0),new A(Ys,Kr,0),new A(-Kr,0,Ys),new A(Kr,0,Ys),new A(0,Ys,-Kr),new A(0,Ys,Kr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],fy=new A,Sc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=fy}=r;gu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,l),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gu,_u,xu),this._renderer.xr.enabled=yu,e.scissorTest=!1,bc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zs||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:qr,format:Ln,colorSpace:rn,depthBuffer:!1},s=Mp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=py(r)),this._blurMaterial=my(r,e,t)}return s}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,mu)}_sceneToCubeUV(e,t,n,s,r){let h=new en(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(vp),d.toneMapping=Yi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new ct({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),g=new Xe(new tn,x),m=!1,S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,m=!0):(x.color.copy(vp),m=!0);for(let w=0;w<6;w++){let v=w%3;v===0?(h.up.set(0,c[w],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+u[w],r.y,r.z)):v===1?(h.up.set(0,0,c[w]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+u[w],r.z)):(h.up.set(0,c[w],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+u[w]));let P=this._cubeSize;bc(s,v*P,w>2?P:0,P,P),d.setRenderTarget(s),m&&d.render(g,h),d.render(e,h)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===zs||e.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xe(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=e;let h=this._cubeSize;bc(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,mu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=bp[(s-r-1)%bp.length];this._blur(e,r-1,r,a,l)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,l){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Xe(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*js-1),x=r/_,g=isFinite(r)?1+Math.floor(u*x):js;g>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${js}`);let m=[],S=0;for(let C=0;C<js;++C){let L=C/x,M=Math.exp(-L*L/2);m.push(M),C===0?S+=M:C<g&&(S+=2*M)}for(let C=0;C<m.length;C++)m[C]=m[C]/S;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",l&&(f.poleAxis.value=l);let{_lodMax:w}=this;f.dTheta.value=_,f.mipInt.value=w-n;let v=this._sizeLods[s],P=3*v*(s>w-$r?s-w+$r:0),I=4*(this._cubeSize-v);bc(t,P,I,3*v,2*v),h.setRenderTarget(t),h.render(d,mu)}};function py(i){let e=[],t=[],n=[],s=i,r=i-$r+1+yp.length;for(let a=0;a<r;a++){let l=Math.pow(2,s);t.push(l);let h=1/l;a>i-$r?h=yp[a-i+$r-1]:a===0&&(h=0),n.push(h);let c=1/(l-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,x=3,g=2,m=1,S=new Float32Array(x*_*p),w=new Float32Array(g*_*p),v=new Float32Array(m*_*p);for(let I=0;I<p;I++){let C=I%3*2/3-1,L=I>2?0:-1,M=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];S.set(M,x*_*I),w.set(f,g*_*I);let T=[I,I,I,I,I,I];v.set(T,m*_*I)}let P=new st;P.setAttribute("position",new Nt(S,x)),P.setAttribute("uv",new Nt(w,g)),P.setAttribute("faceIndex",new Nt(v,m)),e.push(P),s>$r&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mp(i,e,t){let n=new kn(i,e,t);return n.texture.mapping=ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function my(i,e,t){let n=new Float32Array(js),s=new A(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Sp(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Tp(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Cu(){return`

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
	`}function gy(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){let h=l.mapping,c=h===Ol||h===Fl,u=h===zs||h===Vs;if(c||u){let d=e.get(l),f=d!==void 0?d.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return t===null&&(t=new Sc(i)),d=c?t.fromEquirectangular(l,d):t.fromCubemap(l,d),d.texture.pmremVersion=l.pmremVersion,e.set(l,d),d.texture;if(d!==void 0)return d.texture;{let p=l.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Sc(i)),d=c?t.fromEquirectangular(l):t.fromCubemap(l),d.texture.pmremVersion=l.pmremVersion,e.set(l,d),l.addEventListener("dispose",r),d.texture):null}}}return l}function s(l){let h=0,c=6;for(let u=0;u<c;u++)l[u]!==void 0&&h++;return h===c}function r(l){let h=l.target;h.removeEventListener("dispose",r);let c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _y(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function xy(i,e,t,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function h(d){let f=d.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(d){let f=[],p=d.index,_=d.attributes.position,x=0;if(p!==null){let S=p.array;x=p.version;for(let w=0,v=S.length;w<v;w+=3){let P=S[w+0],I=S[w+1],C=S[w+2];f.push(P,I,I,C,C,P)}}else if(_!==void 0){let S=_.array;x=_.version;for(let w=0,v=S.length/3-1;w<v;w+=3){let P=w+0,I=w+1,C=w+2;f.push(P,I,I,C,C,P)}}else return;let g=new(cu(f)?Co:Ro)(f,1);g.version=x;let m=r.get(d);m&&e.remove(m),r.set(d,g)}function u(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:l,update:h,getWireframeAttribute:u}}function yy(i,e,t){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function h(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*a,_),t.update(p,n,_))}function u(f,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let g=0;for(let m=0;m<_;m++)g+=p[m];t.update(g,n,1)}function d(f,p,_,x){if(_===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/a,p[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,_);let m=0;for(let S=0;S<_;S++)m+=p[S]*x[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function vy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function by(i,e,t){let n=new WeakMap,s=new lt;function r(a,l,h){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(l);if(f===void 0||f.count!==d){let M=function(){C.dispose(),n.delete(l),l.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],S=l.morphAttributes.color||[],w=0;p===!0&&(w=1),_===!0&&(w=2),x===!0&&(w=3);let v=l.attributes.position.count*w,P=1;v>e.maxTextureSize&&(P=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let I=new Float32Array(v*P*4*d),C=new Ao(I,v,P,d);C.type=Hn,C.needsUpdate=!0;let L=w*4;for(let T=0;T<d;T++){let N=g[T],z=m[T],H=S[T],q=v*P*4*T;for(let Q=0;Q<N.count;Q++){let $=Q*L;p===!0&&(s.fromBufferAttribute(N,Q),I[q+$+0]=s.x,I[q+$+1]=s.y,I[q+$+2]=s.z,I[q+$+3]=0),_===!0&&(s.fromBufferAttribute(z,Q),I[q+$+4]=s.x,I[q+$+5]=s.y,I[q+$+6]=s.z,I[q+$+7]=0),x===!0&&(s.fromBufferAttribute(H,Q),I[q+$+8]=s.x,I[q+$+9]=s.y,I[q+$+10]=s.z,I[q+$+11]=H.itemSize===4?s.w:1)}}f={count:d,texture:C,size:new ye(v,P)},n.set(l,f),l.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let _=l.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function My(i,e,t,n){let s=new WeakMap;function r(h){let c=n.render.frame,u=h.geometry,d=e.get(h,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Gp=new jt,wp=new Bo(1,1),Wp=new Ao,Xp=new ll,qp=new Io,Ep=[],Ap=[],Rp=new Float32Array(16),Cp=new Float32Array(9),Pp=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ep[s];if(r===void 0&&(r=new Float32Array(s),Ep[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wc(i,e){let t=Ap[e];t===void 0&&(t=new Int32Array(e),Ap[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function Ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;Pp.set(n),i.uniformMatrix2fv(this.addr,!1,Pp),Kt(t,n)}}function Ry(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;Cp.set(n),i.uniformMatrix3fv(this.addr,!1,Cp),Kt(t,n)}}function Cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;Rp.set(n),i.uniformMatrix4fv(this.addr,!1,Rp),Kt(t,n)}}function Py(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function By(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wp.compareFunction=ou,r=wp):r=Gp,t.setTexture2D(e||r,s)}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xp,s)}function zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||qp,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wp,s)}function Hy(i){switch(i){case 5126:return Sy;case 35664:return Ty;case 35665:return wy;case 35666:return Ey;case 35674:return Ay;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Py;case 35667:case 35671:return Iy;case 35668:case 35672:return Ly;case 35669:case 35673:return Dy;case 5125:return Ny;case 36294:return Uy;case 36295:return Oy;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return Vy}}function Gy(i,e){i.uniform1fv(this.addr,e)}function Wy(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Xy(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function qy(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function Yy(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jy(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zy(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ky(i,e){i.uniform1iv(this.addr,e)}function $y(i,e){i.uniform2iv(this.addr,e)}function Jy(i,e){i.uniform3iv(this.addr,e)}function Qy(i,e){i.uniform4iv(this.addr,e)}function ev(i,e){i.uniform1uiv(this.addr,e)}function tv(i,e){i.uniform2uiv(this.addr,e)}function nv(i,e){i.uniform3uiv(this.addr,e)}function iv(i,e){i.uniform4uiv(this.addr,e)}function sv(i,e,t){let n=this.cache,s=e.length,r=wc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Gp,r[a])}function rv(i,e,t){let n=this.cache,s=e.length,r=wc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xp,r[a])}function ov(i,e,t){let n=this.cache,s=e.length,r=wc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||qp,r[a])}function av(i,e,t){let n=this.cache,s=e.length,r=wc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wp,r[a])}function lv(i){switch(i){case 5126:return Gy;case 35664:return Wy;case 35665:return Xy;case 35666:return qy;case 35674:return Yy;case 35675:return jy;case 35676:return Zy;case 5124:case 35670:return Ky;case 35667:case 35671:return $y;case 35668:case 35672:return Jy;case 35669:case 35673:return Qy;case 5125:return ev;case 36294:return tv;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return av}}var bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hy(t.type)}},Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lv(t.type)}},Su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},vu=/(\w+)(\])?(\[|\.)?/g;function Ip(i,e){i.seq.push(e),i.map[e.id]=e}function cv(i,e,t){let n=i.name,s=n.length;for(vu.lastIndex=0;;){let r=vu.exec(n),a=vu.lastIndex,l=r[1],h=r[2]==="]",c=r[3];if(h&&(l=l|0),c===void 0||c==="["&&a+2===s){Ip(t,c===void 0?new bu(l,i,e):new Mu(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new Su(l),Ip(t,d)),t=d}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);cv(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Lp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hv=37297,uv=0;function dv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Dp=new je;function fv(i){nt._getMatrix(Dp,nt.workingColorSpace,i);let e=`mat3( ${Dp.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case wo:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Np(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dv(i.getShaderSource(e),l)}else return r}function pv(i,e){let t=fv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mv(i,e){let t;switch(e){case jf:t="Linear";break;case Zf:t="Reinhard";break;case Kf:t="Cineon";break;case $f:t="ACESFilmic";break;case Qf:t="AgX";break;case ep:t="Neutral";break;case Jf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mc=new A;function gv(){nt.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),e=Mc.y.toFixed(4),t=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function xv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function oa(i){return i!==""}function Up(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Op(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(vv,Mv)}var bv=new Map;function Mv(i,e){let t=$e[e];if(t===void 0){let n=bv.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tu(t)}var Sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(i){return i.replace(Sv,Tv)}function Tv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function wv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Af?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ev(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case Vs:e="ENVMAP_TYPE_CUBE";break;case ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Av(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Vs:e="ENVMAP_MODE_REFRACTION";break}return e}function Rv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zh:e="ENVMAP_BLENDING_MULTIPLY";break;case qf:e="ENVMAP_BLENDING_MIX";break;case Yf:e="ENVMAP_BLENDING_ADD";break}return e}function Cv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,h=wv(t),c=Ev(t),u=Av(t),d=Rv(t),f=Cv(t),p=_v(t),_=xv(r),x=s.createProgram(),g,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(oa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(oa).join(`
`),m.length>0&&(m+=`
`)):(g=[Bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),m=[Bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?$e.tonemapping_pars_fragment:"",t.toneMapping!==Yi?mv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,pv("linearToOutputTexel",t.outputColorSpace),gv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),a=Tu(a),a=Up(a,t),a=Op(a,t),l=Tu(l),l=Up(l,t),l=Op(l,t),a=Fp(a),l=Fp(l),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=S+g+a,v=S+m+l,P=Lp(s,s.VERTEX_SHADER,w),I=Lp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,P),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(N){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(P)||"",q=s.getShaderInfoLog(I)||"",Q=z.trim(),$=H.trim(),oe=q.trim(),Z=!0,ue=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,I);else{let ge=Np(s,P,"vertex"),Le=Np(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+Q+`
`+ge+`
`+Le)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):($===""||oe==="")&&(ue=!1);ue&&(N.diagnostics={runnable:Z,programLog:Q,vertexShader:{log:$,prefix:g},fragmentShader:{log:oe,prefix:m}})}s.deleteShader(P),s.deleteShader(I),L=new Jr(s,x),M=yv(s,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,hv)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=I,this}var Iv=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eu(e),t.set(e,n)),n}},Eu=class{constructor(e){this.id=Iv++,this.code=e,this.usedTimes=0}};function Lv(i,e,t,n,s,r,a){let l=new Dr,h=new wu,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,T,N,z,H){let q=z.fog,Q=H.geometry,$=M.isMeshStandardMaterial?z.environment:null,oe=(M.isMeshStandardMaterial?t:e).get(M.envMap||$),Z=oe&&oe.mapping===ea?oe.image.height:null,ue=_[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ge=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Le=ge!==void 0?ge.length:0,We=0;Q.morphAttributes.position!==void 0&&(We=1),Q.morphAttributes.normal!==void 0&&(We=2),Q.morphAttributes.color!==void 0&&(We=3);let ze,_t,Re,J;if(ue){let dt=vi[ue];ze=dt.vertexShader,_t=dt.fragmentShader}else ze=M.vertexShader,_t=M.fragmentShader,h.update(M),Re=h.getVertexShaderID(M),J=h.getFragmentShaderID(M);let ie=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Ve=H.isInstancedMesh===!0,Ce=H.isBatchedMesh===!0,et=!!M.map,Wt=!!M.matcap,D=!!oe,xt=!!M.aoMap,Ge=!!M.lightMap,Fe=!!M.bumpMap,we=!!M.normalMap,ut=!!M.displacementMap,R=!!M.emissiveMap,B=!!M.metalnessMap,ee=!!M.roughnessMap,G=M.anisotropy>0,b=M.clearcoat>0,y=M.dispersion>0,U=M.iridescence>0,W=M.sheen>0,te=M.transmission>0,j=G&&!!M.anisotropyMap,Se=b&&!!M.clearcoatMap,ae=b&&!!M.clearcoatNormalMap,ve=b&&!!M.clearcoatRoughnessMap,Pe=U&&!!M.iridescenceMap,ce=U&&!!M.iridescenceThicknessMap,xe=W&&!!M.sheenColorMap,ke=W&&!!M.sheenRoughnessMap,Ie=!!M.specularMap,me=!!M.specularColorMap,Ze=!!M.specularIntensityMap,O=te&&!!M.transmissionMap,he=te&&!!M.thicknessMap,de=!!M.gradientMap,Te=!!M.alphaMap,re=M.alphaTest>0,ne=!!M.alphaHash,Ae=!!M.extensions,qe=Yi;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(qe=i.toneMapping);let Et={shaderID:ue,shaderType:M.type,shaderName:M.name,vertexShader:ze,fragmentShader:_t,defines:M.defines,customVertexShaderID:Re,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&H._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&H.instanceColor!==null,instancingMorph:Ve&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:rn,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:Wt,envMap:D,envMapMode:D&&oe.mapping,envMapCubeUVHeight:Z,aoMap:xt,lightMap:Ge,bumpMap:Fe,normalMap:we,displacementMap:f&&ut,emissiveMap:R,normalMapObjectSpace:we&&M.normalMapType===rp,normalMapTangentSpace:we&&M.normalMapType===ru,metalnessMap:B,roughnessMap:ee,anisotropy:G,anisotropyMap:j,clearcoat:b,clearcoatMap:Se,clearcoatNormalMap:ae,clearcoatRoughnessMap:ve,dispersion:y,iridescence:U,iridescenceMap:Pe,iridescenceThicknessMap:ce,sheen:W,sheenColorMap:xe,sheenRoughnessMap:ke,specularMap:Ie,specularColorMap:me,specularIntensityMap:Ze,transmission:te,transmissionMap:O,thicknessMap:he,gradientMap:de,opaque:M.transparent===!1&&M.blending===Rs&&M.alphaToCoverage===!1,alphaMap:Te,alphaTest:re,alphaHash:ne,combine:M.combine,mapUv:et&&x(M.map.channel),aoMapUv:xt&&x(M.aoMap.channel),lightMapUv:Ge&&x(M.lightMap.channel),bumpMapUv:Fe&&x(M.bumpMap.channel),normalMapUv:we&&x(M.normalMap.channel),displacementMapUv:ut&&x(M.displacementMap.channel),emissiveMapUv:R&&x(M.emissiveMap.channel),metalnessMapUv:B&&x(M.metalnessMap.channel),roughnessMapUv:ee&&x(M.roughnessMap.channel),anisotropyMapUv:j&&x(M.anisotropyMap.channel),clearcoatMapUv:Se&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(M.sheenRoughnessMap.channel),specularMapUv:Ie&&x(M.specularMap.channel),specularColorMapUv:me&&x(M.specularColorMap.channel),specularIntensityMapUv:Ze&&x(M.specularIntensityMap.channel),transmissionMapUv:O&&x(M.transmissionMap.channel),thicknessMapUv:he&&x(M.thicknessMap.channel),alphaMapUv:Te&&x(M.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(we||G),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Q.attributes.uv&&(et||Te),fog:!!q,useFog:M.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:H.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:We,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&nt.getTransfer(M.map.colorSpace)===mt,decodeVideoTextureEmissive:R&&M.emissiveMap.isVideoTexture===!0&&nt.getTransfer(M.emissiveMap.colorSpace)===mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qt,flipSided:M.side===xn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ae&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&M.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function m(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)T.push(N),T.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(S(T,M),w(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function S(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function w(M,T){l.disableAll(),T.supportsVertexTextures&&l.enable(0),T.instancing&&l.enable(1),T.instancingColor&&l.enable(2),T.instancingMorph&&l.enable(3),T.matcap&&l.enable(4),T.envMap&&l.enable(5),T.normalMapObjectSpace&&l.enable(6),T.normalMapTangentSpace&&l.enable(7),T.clearcoat&&l.enable(8),T.iridescence&&l.enable(9),T.alphaTest&&l.enable(10),T.vertexColors&&l.enable(11),T.vertexAlphas&&l.enable(12),T.vertexUv1s&&l.enable(13),T.vertexUv2s&&l.enable(14),T.vertexUv3s&&l.enable(15),T.vertexTangents&&l.enable(16),T.anisotropy&&l.enable(17),T.alphaHash&&l.enable(18),T.batching&&l.enable(19),T.dispersion&&l.enable(20),T.batchingColor&&l.enable(21),T.gradientMap&&l.enable(22),M.push(l.mask),l.disableAll(),T.fog&&l.enable(0),T.useFog&&l.enable(1),T.flatShading&&l.enable(2),T.logarithmicDepthBuffer&&l.enable(3),T.reversedDepthBuffer&&l.enable(4),T.skinning&&l.enable(5),T.morphTargets&&l.enable(6),T.morphNormals&&l.enable(7),T.morphColors&&l.enable(8),T.premultipliedAlpha&&l.enable(9),T.shadowMapEnabled&&l.enable(10),T.doubleSided&&l.enable(11),T.flipSided&&l.enable(12),T.useDepthPacking&&l.enable(13),T.dithering&&l.enable(14),T.transmission&&l.enable(15),T.sheen&&l.enable(16),T.opaque&&l.enable(17),T.pointsUvs&&l.enable(18),T.decodeVideoTexture&&l.enable(19),T.decodeVideoTextureEmissive&&l.enable(20),T.alphaToCoverage&&l.enable(21),M.push(l.mask)}function v(M){let T=_[M.type],N;if(T){let z=vi[T];N=gp.clone(z.uniforms)}else N=M.uniforms;return N}function P(M,T){let N;for(let z=0,H=u.length;z<H;z++){let q=u[z];if(q.cacheKey===T){N=q,++N.usedTimes;break}}return N===void 0&&(N=new Pv(i,T,M,r),u.push(N)),N}function I(M){if(--M.usedTimes===0){let T=u.indexOf(M);u[T]=u[u.length-1],u.pop(),M.destroy()}}function C(M){h.remove(M)}function L(){h.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:P,releaseProgram:I,releaseShaderCache:C,programs:u,dispose:L}}function Dv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,p,_,x,g){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:f,material:p,groupOrder:_,renderOrder:d.renderOrder,z:x,group:g},i[e]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=p,m.groupOrder=_,m.renderOrder=d.renderOrder,m.z=x,m.group=g),e++,m}function l(d,f,p,_,x,g){let m=a(d,f,p,_,x,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function h(d,f,p,_,x,g){let m=a(d,f,p,_,x,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(d,f){t.length>1&&t.sort(d||Nv),n.length>1&&n.sort(f||kp),s.length>1&&s.sort(f||kp)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:u,sort:c}}function Uv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new zp,i.set(n,[a])):s>=r.length?(a=new zp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Oe};break;case"SpotLight":t={position:new A,direction:new A,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function Fv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bv=0;function kv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zv(i){let e=new Ov,t=Fv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let s=new A,r=new De,a=new De;function l(c){let u=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,_=0,x=0,g=0,m=0,S=0,w=0,v=0,P=0,I=0,C=0;c.sort(kv);for(let M=0,T=c.length;M<T;M++){let N=c[M],z=N.color,H=N.intensity,q=N.distance,Q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=z.r*H,d+=z.g*H,f+=z.b*H;else if(N.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(N.sh.coefficients[$],H);C++}else if(N.isDirectionalLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let oe=N.shadow,Z=t.get(N);Z.shadowIntensity=oe.intensity,Z.shadowBias=oe.bias,Z.shadowNormalBias=oe.normalBias,Z.shadowRadius=oe.radius,Z.shadowMapSize=oe.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=N.shadow.matrix,S++}n.directional[p]=$,p++}else if(N.isSpotLight){let $=e.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(z).multiplyScalar(H),$.distance=q,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[x]=$;let oe=N.shadow;if(N.map&&(n.spotLightMap[P]=N.map,P++,oe.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[x]=oe.matrix,N.castShadow){let Z=t.get(N);Z.shadowIntensity=oe.intensity,Z.shadowBias=oe.bias,Z.shadowNormalBias=oe.normalBias,Z.shadowRadius=oe.radius,Z.shadowMapSize=oe.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=Q,v++}x++}else if(N.isRectAreaLight){let $=e.get(N);$.color.copy(z).multiplyScalar(H),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=$,g++}else if(N.isPointLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let oe=N.shadow,Z=t.get(N);Z.shadowIntensity=oe.intensity,Z.shadowBias=oe.bias,Z.shadowNormalBias=oe.normalBias,Z.shadowRadius=oe.radius,Z.shadowMapSize=oe.mapSize,Z.shadowCameraNear=oe.camera.near,Z.shadowCameraFar=oe.camera.far,n.pointShadow[_]=Z,n.pointShadowMap[_]=Q,n.pointShadowMatrix[_]=N.shadow.matrix,w++}n.point[_]=$,_++}else if(N.isHemisphereLight){let $=e.get(N);$.skyColor.copy(N.color).multiplyScalar(H),$.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[m]=$,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==p||L.pointLength!==_||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==S||L.numPointShadows!==w||L.numSpotShadows!==v||L.numSpotMaps!==P||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+P-I,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,L.directionalLength=p,L.pointLength=_,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=S,L.numPointShadows=w,L.numSpotShadows=v,L.numSpotMaps=P,L.numLightProbes=C,n.version=Bv++)}function h(c,u){let d=0,f=0,p=0,_=0,x=0,g=u.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let w=c[m];if(w.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(w.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:l,setupView:h,state:n}}function Vp(i){let e=new zv(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:a}}function Vv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Vp(i),e.set(s,[l])):r>=a.length?(l=new Vp(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
}`;function Wv(i,e,t){let n=new Br,s=new ye,r=new ye,a=new lt,l=new vl({depthPacking:sp}),h=new bl,c={},u=t.maxTextureSize,d={[ei]:xn,[xn]:ei,[qt]:qt},f=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Hv,fragmentShader:Gv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new st;_.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qo;let m=this.type;this.render=function(I,C,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let M=i.getRenderTarget(),T=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(qi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let H=m!==yi&&this.type===yi,q=m===yi&&this.type!==yi;for(let Q=0,$=I.length;Q<$;Q++){let oe=I[Q],Z=oe.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ue=Z.getFrameExtents();if(s.multiply(ue),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ue.x),s.x=r.x*ue.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ue.y),s.y=r.y*ue.y,Z.mapSize.y=r.y)),Z.map===null||H===!0||q===!0){let Le=this.type!==yi?{minFilter:sn,magFilter:sn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new kn(s.x,s.y,Le),Z.map.texture.name=oe.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let ge=Z.getViewportCount();for(let Le=0;Le<ge;Le++){let We=Z.getViewport(Le);a.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),z.viewport(a),Z.updateMatrices(oe,Le),n=Z.getFrustum(),v(C,L,Z.camera,oe,this.type)}Z.isPointLightShadow!==!0&&this.type===yi&&S(Z,L),Z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,T,N)};function S(I,C){let L=e.update(x);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new kn(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(C,null,L,f,x,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(C,null,L,p,x,null)}function w(I,C,L,M){let T=null,N=L.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(N!==void 0)T=N;else if(T=L.isPointLight===!0?h:l,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let z=T.uuid,H=C.uuid,q=c[z];q===void 0&&(q={},c[z]=q);let Q=q[H];Q===void 0&&(Q=T.clone(),q[H]=Q,C.addEventListener("dispose",P)),T=Q}if(T.visible=C.visible,T.wireframe=C.wireframe,M===yi?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:d[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let z=i.properties.get(T);z.light=L}return T}function v(I,C,L,M,T){if(I.visible===!1)return;if(I.layers.test(C.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&T===yi)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,I.matrixWorld);let H=e.update(I),q=I.material;if(Array.isArray(q)){let Q=H.groups;for(let $=0,oe=Q.length;$<oe;$++){let Z=Q[$],ue=q[Z.materialIndex];if(ue&&ue.visible){let ge=w(I,ue,M,T);I.onBeforeShadow(i,I,C,L,H,ge,Z),i.renderBufferDirect(L,null,H,ge,I,Z),I.onAfterShadow(i,I,C,L,H,ge,Z)}}}else if(q.visible){let Q=w(I,q,M,T);I.onBeforeShadow(i,I,C,L,H,Q,null),i.renderBufferDirect(L,null,H,Q,I,null),I.onAfterShadow(i,I,C,L,H,Q,null)}}let z=I.children;for(let H=0,q=z.length;H<q;H++)v(z[H],C,L,M,T)}function P(I){I.target.removeEventListener("dispose",P);for(let L in c){let M=c[L],T=I.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}var Xv={[Cl]:Pl,[Il]:Nl,[Ll]:Ul,[Cs]:Dl,[Pl]:Cl,[Nl]:Il,[Ul]:Ll,[Dl]:Cs};function qv(i,e){function t(){let O=!1,he=new lt,de=null,Te=new lt(0,0,0,0);return{setMask:function(re){de!==re&&!O&&(i.colorMask(re,re,re,re),de=re)},setLocked:function(re){O=re},setClear:function(re,ne,Ae,qe,Et){Et===!0&&(re*=qe,ne*=qe,Ae*=qe),he.set(re,ne,Ae,qe),Te.equals(he)===!1&&(i.clearColor(re,ne,Ae,qe),Te.copy(he))},reset:function(){O=!1,de=null,Te.set(-1,0,0,0)}}}function n(){let O=!1,he=!1,de=null,Te=null,re=null;return{setReversed:function(ne){if(he!==ne){let Ae=e.get("EXT_clip_control");ne?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),he=ne;let qe=re;re=null,this.setClear(qe)}},getReversed:function(){return he},setTest:function(ne){ne?ie(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(ne){de!==ne&&!O&&(i.depthMask(ne),de=ne)},setFunc:function(ne){if(he&&(ne=Xv[ne]),Te!==ne){switch(ne){case Cl:i.depthFunc(i.NEVER);break;case Pl:i.depthFunc(i.ALWAYS);break;case Il:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Dl:i.depthFunc(i.GEQUAL);break;case Nl:i.depthFunc(i.GREATER);break;case Ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=ne}},setLocked:function(ne){O=ne},setClear:function(ne){re!==ne&&(he&&(ne=1-ne),i.clearDepth(ne),re=ne)},reset:function(){O=!1,de=null,Te=null,re=null,he=!1}}}function s(){let O=!1,he=null,de=null,Te=null,re=null,ne=null,Ae=null,qe=null,Et=null;return{setTest:function(dt){O||(dt?ie(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(dt){he!==dt&&!O&&(i.stencilMask(dt),he=dt)},setFunc:function(dt,Pi,ci){(de!==dt||Te!==Pi||re!==ci)&&(i.stencilFunc(dt,Pi,ci),de=dt,Te=Pi,re=ci)},setOp:function(dt,Pi,ci){(ne!==dt||Ae!==Pi||qe!==ci)&&(i.stencilOp(dt,Pi,ci),ne=dt,Ae=Pi,qe=ci)},setLocked:function(dt){O=dt},setClear:function(dt){Et!==dt&&(i.clearStencil(dt),Et=dt)},reset:function(){O=!1,he=null,de=null,Te=null,re=null,ne=null,Ae=null,qe=null,Et=null}}}let r=new t,a=new n,l=new s,h=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,p=[],_=null,x=!1,g=null,m=null,S=null,w=null,v=null,P=null,I=null,C=new Oe(0,0,0),L=0,M=!1,T=null,N=null,z=null,H=null,q=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,oe=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Z)[1]),$=oe>=1):Z.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),$=oe>=2);let ue=null,ge={},Le=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),ze=new lt().fromArray(Le),_t=new lt().fromArray(We);function Re(O,he,de,Te){let re=new Uint8Array(4),ne=i.createTexture();i.bindTexture(O,ne),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<de;Ae++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(he+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return ne}let J={};J[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ie(i.DEPTH_TEST),a.setFunc(Cs),Fe(!1),we(Xh),ie(i.CULL_FACE),xt(qi);function ie(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Me(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Ve(O,he){return d[O]!==he?(i.bindFramebuffer(O,he),d[O]=he,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=he),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Ce(O,he){let de=p,Te=!1;if(O){de=f.get(he),de===void 0&&(de=[],f.set(he,de));let re=O.textures;if(de.length!==re.length||de[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Ae=re.length;ne<Ae;ne++)de[ne]=i.COLOR_ATTACHMENT0+ne;de.length=re.length,Te=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Te=!0);Te&&i.drawBuffers(de)}function et(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let Wt={[os]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[Pf]:i.FUNC_REVERSE_SUBTRACT};Wt[If]=i.MIN,Wt[Lf]=i.MAX;let D={[Df]:i.ZERO,[Nf]:i.ONE,[Uf]:i.SRC_COLOR,[il]:i.SRC_ALPHA,[Vf]:i.SRC_ALPHA_SATURATE,[kf]:i.DST_COLOR,[Ff]:i.DST_ALPHA,[Of]:i.ONE_MINUS_SRC_COLOR,[sl]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[Bf]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[Gf]:i.ONE_MINUS_CONSTANT_COLOR,[Wf]:i.CONSTANT_ALPHA,[Xf]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(O,he,de,Te,re,ne,Ae,qe,Et,dt){if(O===qi){x===!0&&(Me(i.BLEND),x=!1);return}if(x===!1&&(ie(i.BLEND),x=!0),O!==Rf){if(O!==g||dt!==M){if((m!==os||v!==os)&&(i.blendEquation(i.FUNC_ADD),m=os,v=os),dt)switch(O){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qh:i.blendFunc(i.ONE,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,w=null,P=null,I=null,C.set(0,0,0),L=0,g=O,M=dt}return}re=re||he,ne=ne||de,Ae=Ae||Te,(he!==m||re!==v)&&(i.blendEquationSeparate(Wt[he],Wt[re]),m=he,v=re),(de!==S||Te!==w||ne!==P||Ae!==I)&&(i.blendFuncSeparate(D[de],D[Te],D[ne],D[Ae]),S=de,w=Te,P=ne,I=Ae),(qe.equals(C)===!1||Et!==L)&&(i.blendColor(qe.r,qe.g,qe.b,Et),C.copy(qe),L=Et),g=O,M=!1}function Ge(O,he){O.side===qt?Me(i.CULL_FACE):ie(i.CULL_FACE);let de=O.side===xn;he&&(de=!de),Fe(de),O.blending===Rs&&O.transparent===!1?xt(qi):xt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Te=O.stencilWrite;l.setTest(Te),Te&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),R(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(O){T!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),T=O)}function we(O){O!==wf?(ie(i.CULL_FACE),O!==N&&(O===Xh?i.cullFace(i.BACK):O===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),N=O}function ut(O){O!==z&&($&&i.lineWidth(O),z=O)}function R(O,he,de){O?(ie(i.POLYGON_OFFSET_FILL),(H!==he||q!==de)&&(i.polygonOffset(he,de),H=he,q=de)):Me(i.POLYGON_OFFSET_FILL)}function B(O){O?ie(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function ee(O){O===void 0&&(O=i.TEXTURE0+Q-1),ue!==O&&(i.activeTexture(O),ue=O)}function G(O,he,de){de===void 0&&(ue===null?de=i.TEXTURE0+Q-1:de=ue);let Te=ge[de];Te===void 0&&(Te={type:void 0,texture:void 0},ge[de]=Te),(Te.type!==O||Te.texture!==he)&&(ue!==de&&(i.activeTexture(de),ue=de),i.bindTexture(O,he||J[O]),Te.type=O,Te.texture=he)}function b(){let O=ge[ue];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(O){ze.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ze.copy(O))}function ke(O){_t.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),_t.copy(O))}function Ie(O,he){let de=c.get(he);de===void 0&&(de=new WeakMap,c.set(he,de));let Te=de.get(O);Te===void 0&&(Te=i.getUniformBlockIndex(he,O.name),de.set(O,Te))}function me(O,he){let Te=c.get(he).get(O);h.get(he)!==Te&&(i.uniformBlockBinding(he,Te,O.__bindingPointIndex),h.set(he,Te))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ue=null,ge={},d={},f=new WeakMap,p=[],_=null,x=!1,g=null,m=null,S=null,w=null,v=null,P=null,I=null,C=new Oe(0,0,0),L=0,M=!1,T=null,N=null,z=null,H=null,q=null,ze.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ie,disable:Me,bindFramebuffer:Ve,drawBuffers:Ce,useProgram:et,setBlending:xt,setMaterial:Ge,setFlipSided:Fe,setCullFace:we,setLineWidth:ut,setPolygonOffset:R,setScissorTest:B,activeTexture:ee,bindTexture:G,unbindTexture:b,compressedTexImage2D:y,compressedTexImage3D:U,texImage2D:Pe,texImage3D:ce,updateUBOMapping:Ie,uniformBlockBinding:me,texStorage2D:ae,texStorage3D:ve,texSubImage2D:W,texSubImage3D:te,compressedTexSubImage2D:j,compressedTexSubImage3D:Se,scissor:xe,viewport:ke,reset:Ze}}function Yv(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,y){return p?new OffscreenCanvas(b,y):Pr("canvas")}function x(b,y,U){let W=1,te=G(b);if((te.width>U||te.height>U)&&(W=U/Math.max(te.width,te.height)),W<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let j=Math.floor(W*te.width),Se=Math.floor(W*te.height);d===void 0&&(d=_(j,Se));let ae=y?_(j,Se):d;return ae.width=j,ae.height=Se,ae.getContext("2d").drawImage(b,0,0,j,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+j+"x"+Se+")."),ae}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),b;return b}function g(b){return b.generateMipmaps}function m(b){i.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(b,y,U,W,te=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let j=y;if(y===i.RED&&(U===i.FLOAT&&(j=i.R32F),U===i.HALF_FLOAT&&(j=i.R16F),U===i.UNSIGNED_BYTE&&(j=i.R8)),y===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(j=i.R8UI),U===i.UNSIGNED_SHORT&&(j=i.R16UI),U===i.UNSIGNED_INT&&(j=i.R32UI),U===i.BYTE&&(j=i.R8I),U===i.SHORT&&(j=i.R16I),U===i.INT&&(j=i.R32I)),y===i.RG&&(U===i.FLOAT&&(j=i.RG32F),U===i.HALF_FLOAT&&(j=i.RG16F),U===i.UNSIGNED_BYTE&&(j=i.RG8)),y===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(j=i.RG8UI),U===i.UNSIGNED_SHORT&&(j=i.RG16UI),U===i.UNSIGNED_INT&&(j=i.RG32UI),U===i.BYTE&&(j=i.RG8I),U===i.SHORT&&(j=i.RG16I),U===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(j=i.RGB8UI),U===i.UNSIGNED_SHORT&&(j=i.RGB16UI),U===i.UNSIGNED_INT&&(j=i.RGB32UI),U===i.BYTE&&(j=i.RGB8I),U===i.SHORT&&(j=i.RGB16I),U===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),U===i.UNSIGNED_INT&&(j=i.RGBA32UI),U===i.BYTE&&(j=i.RGBA8I),U===i.SHORT&&(j=i.RGBA16I),U===i.INT&&(j=i.RGBA32I)),y===i.RGB&&(U===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),y===i.RGBA){let Se=te?wo:nt.getTransfer(W);U===i.FLOAT&&(j=i.RGBA32F),U===i.HALF_FLOAT&&(j=i.RGBA16F),U===i.UNSIGNED_BYTE&&(j=Se===mt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(b,y){let U;return b?y===null||y===us||y===Yr?U=i.DEPTH24_STENCIL8:y===Hn?U=i.DEPTH32F_STENCIL8:y===Xr&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===us||y===Yr?U=i.DEPTH_COMPONENT24:y===Hn?U=i.DEPTH_COMPONENT32F:y===Xr&&(U=i.DEPTH_COMPONENT16),U}function P(b,y){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==sn&&b.minFilter!==mn?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function I(b){let y=b.target;y.removeEventListener("dispose",I),L(y),y.isVideoTexture&&u.delete(y)}function C(b){let y=b.target;y.removeEventListener("dispose",C),T(y)}function L(b){let y=n.get(b);if(y.__webglInit===void 0)return;let U=b.source,W=f.get(U);if(W){let te=W[y.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(b),Object.keys(W).length===0&&f.delete(U)}n.remove(b)}function M(b){let y=n.get(b);i.deleteTexture(y.__webglTexture);let U=b.source,W=f.get(U);delete W[y.__cacheKey],a.memory.textures--}function T(b){let y=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(y.__webglFramebuffer[W]))for(let te=0;te<y.__webglFramebuffer[W].length;te++)i.deleteFramebuffer(y.__webglFramebuffer[W][te]);else i.deleteFramebuffer(y.__webglFramebuffer[W]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[W])}else{if(Array.isArray(y.__webglFramebuffer))for(let W=0;W<y.__webglFramebuffer.length;W++)i.deleteFramebuffer(y.__webglFramebuffer[W]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let W=0;W<y.__webglColorRenderbuffer.length;W++)y.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[W]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let U=b.textures;for(let W=0,te=U.length;W<te;W++){let j=n.get(U[W]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(U[W])}n.remove(b)}let N=0;function z(){N=0}function H(){let b=N;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),N+=1,b}function q(b){let y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function Q(b,y){let U=n.get(b);if(b.isVideoTexture&&B(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let W=b.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(U,b,y);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+y)}function $(b,y){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){J(U,b,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+y)}function oe(b,y){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){J(U,b,y);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+y)}function Z(b,y){let U=n.get(b);if(b.version>0&&U.__version!==b.version){ie(U,b,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+y)}let ue={[as]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Rr]:i.MIRRORED_REPEAT},ge={[sn]:i.NEAREST,[Bl]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Le={[op]:i.NEVER,[dp]:i.ALWAYS,[ap]:i.LESS,[ou]:i.LEQUAL,[lp]:i.EQUAL,[up]:i.GEQUAL,[cp]:i.GREATER,[hp]:i.NOTEQUAL};function We(b,y){if(y.type===Hn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===mn||y.magFilter===Wr||y.magFilter===Hs||y.magFilter===ii||y.minFilter===mn||y.minFilter===Wr||y.minFilter===Hs||y.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ue[y.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ue[y.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ue[y.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ge[y.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ge[y.minFilter]),y.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Le[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===sn||y.minFilter!==Hs&&y.minFilter!==ii||y.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ze(b,y){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",I));let W=y.source,te=f.get(W);te===void 0&&(te={},f.set(W,te));let j=q(y);if(j!==b.__cacheKey){te[j]===void 0&&(te[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),te[j].usedTimes++;let Se=te[b.__cacheKey];Se!==void 0&&(te[b.__cacheKey].usedTimes--,Se.usedTimes===0&&M(y)),b.__cacheKey=j,b.__webglTexture=te[j].texture}return U}function _t(b,y,U){return Math.floor(Math.floor(b/U)/y)}function Re(b,y,U,W){let j=b.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,U,W,y.data);else{j.sort((ce,xe)=>ce.start-xe.start);let Se=0;for(let ce=1;ce<j.length;ce++){let xe=j[Se],ke=j[ce],Ie=xe.start+xe.count,me=_t(ke.start,y.width,4),Ze=_t(xe.start,y.width,4);ke.start<=Ie+1&&me===Ze&&_t(ke.start+ke.count-1,y.width,4)===me?xe.count=Math.max(xe.count,ke.start+ke.count-xe.start):(++Se,j[Se]=ke)}j.length=Se+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),ve=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ce=0,xe=j.length;ce<xe;ce++){let ke=j[ce],Ie=Math.floor(ke.start/4),me=Math.ceil(ke.count/4),Ze=Ie%y.width,O=Math.floor(Ie/y.width),he=me,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Ze,O,he,de,U,W,y.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function J(b,y,U){let W=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(W=i.TEXTURE_3D);let te=ze(b,y),j=y.source;t.bindTexture(W,b.__webglTexture,i.TEXTURE0+U);let Se=n.get(j);if(j.version!==Se.__version||te===!0){t.activeTexture(i.TEXTURE0+U);let ae=nt.getPrimaries(nt.workingColorSpace),ve=y.colorSpace===ji?null:nt.getPrimaries(y.colorSpace),Pe=y.colorSpace===ji||ae===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ce=x(y.image,!1,s.maxTextureSize);ce=ee(y,ce);let xe=r.convert(y.format,y.colorSpace),ke=r.convert(y.type),Ie=w(y.internalFormat,xe,ke,y.colorSpace,y.isVideoTexture);We(W,y);let me,Ze=y.mipmaps,O=y.isVideoTexture!==!0,he=Se.__version===void 0||te===!0,de=j.dataReady,Te=P(y,ce);if(y.isDepthTexture)Ie=v(y.format===jr,y.type),he&&(O?t.texStorage2D(i.TEXTURE_2D,1,Ie,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ie,ce.width,ce.height,0,xe,ke,null));else if(y.isDataTexture)if(Ze.length>0){O&&he&&t.texStorage2D(i.TEXTURE_2D,Te,Ie,Ze[0].width,Ze[0].height);for(let re=0,ne=Ze.length;re<ne;re++)me=Ze[re],O?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,me.width,me.height,xe,ke,me.data):t.texImage2D(i.TEXTURE_2D,re,Ie,me.width,me.height,0,xe,ke,me.data);y.generateMipmaps=!1}else O?(he&&t.texStorage2D(i.TEXTURE_2D,Te,Ie,ce.width,ce.height),de&&Re(y,ce,xe,ke)):t.texImage2D(i.TEXTURE_2D,0,Ie,ce.width,ce.height,0,xe,ke,ce.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){O&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ie,Ze[0].width,Ze[0].height,ce.depth);for(let re=0,ne=Ze.length;re<ne;re++)if(me=Ze[re],y.format!==Ln)if(xe!==null)if(O){if(de)if(y.layerUpdates.size>0){let Ae=pu(me.width,me.height,y.format,y.type);for(let qe of y.layerUpdates){let Et=me.data.subarray(qe*Ae/me.data.BYTES_PER_ELEMENT,(qe+1)*Ae/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,qe,me.width,me.height,1,xe,Et)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,ce.depth,xe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Ie,me.width,me.height,ce.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,ce.depth,xe,ke,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Ie,me.width,me.height,ce.depth,0,xe,ke,me.data)}else{O&&he&&t.texStorage2D(i.TEXTURE_2D,Te,Ie,Ze[0].width,Ze[0].height);for(let re=0,ne=Ze.length;re<ne;re++)me=Ze[re],y.format!==Ln?xe!==null?O?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,me.width,me.height,xe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Ie,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,me.width,me.height,xe,ke,me.data):t.texImage2D(i.TEXTURE_2D,re,Ie,me.width,me.height,0,xe,ke,me.data)}else if(y.isDataArrayTexture)if(O){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ie,ce.width,ce.height,ce.depth),de)if(y.layerUpdates.size>0){let re=pu(ce.width,ce.height,y.format,y.type);for(let ne of y.layerUpdates){let Ae=ce.data.subarray(ne*re/ce.data.BYTES_PER_ELEMENT,(ne+1)*re/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,ce.width,ce.height,1,xe,ke,Ae)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,xe,ke,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,ce.width,ce.height,ce.depth,0,xe,ke,ce.data);else if(y.isData3DTexture)O?(he&&t.texStorage3D(i.TEXTURE_3D,Te,Ie,ce.width,ce.height,ce.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,xe,ke,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,ce.width,ce.height,ce.depth,0,xe,ke,ce.data);else if(y.isFramebufferTexture){if(he)if(O)t.texStorage2D(i.TEXTURE_2D,Te,Ie,ce.width,ce.height);else{let re=ce.width,ne=ce.height;for(let Ae=0;Ae<Te;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Ie,re,ne,0,xe,ke,null),re>>=1,ne>>=1}}else if(Ze.length>0){if(O&&he){let re=G(Ze[0]);t.texStorage2D(i.TEXTURE_2D,Te,Ie,re.width,re.height)}for(let re=0,ne=Ze.length;re<ne;re++)me=Ze[re],O?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,xe,ke,me):t.texImage2D(i.TEXTURE_2D,re,Ie,xe,ke,me);y.generateMipmaps=!1}else if(O){if(he){let re=G(ce);t.texStorage2D(i.TEXTURE_2D,Te,Ie,re.width,re.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,ke,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ie,xe,ke,ce);g(y)&&m(W),Se.__version=j.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function ie(b,y,U){if(y.image.length!==6)return;let W=ze(b,y),te=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);let j=n.get(te);if(te.version!==j.__version||W===!0){t.activeTexture(i.TEXTURE0+U);let Se=nt.getPrimaries(nt.workingColorSpace),ae=y.colorSpace===ji?null:nt.getPrimaries(y.colorSpace),ve=y.colorSpace===ji||Se===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Pe=y.isCompressedTexture||y.image[0].isCompressedTexture,ce=y.image[0]&&y.image[0].isDataTexture,xe=[];for(let ne=0;ne<6;ne++)!Pe&&!ce?xe[ne]=x(y.image[ne],!0,s.maxCubemapSize):xe[ne]=ce?y.image[ne].image:y.image[ne],xe[ne]=ee(y,xe[ne]);let ke=xe[0],Ie=r.convert(y.format,y.colorSpace),me=r.convert(y.type),Ze=w(y.internalFormat,Ie,me,y.colorSpace),O=y.isVideoTexture!==!0,he=j.__version===void 0||W===!0,de=te.dataReady,Te=P(y,ke);We(i.TEXTURE_CUBE_MAP,y);let re;if(Pe){O&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ze,ke.width,ke.height);for(let ne=0;ne<6;ne++){re=xe[ne].mipmaps;for(let Ae=0;Ae<re.length;Ae++){let qe=re[Ae];y.format!==Ln?Ie!==null?O?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,qe.width,qe.height,Ie,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,Ze,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,qe.width,qe.height,Ie,me,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,Ze,qe.width,qe.height,0,Ie,me,qe.data)}}}else{if(re=y.mipmaps,O&&he){re.length>0&&Te++;let ne=G(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ze,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ce){O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,xe[ne].width,xe[ne].height,Ie,me,xe[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,xe[ne].width,xe[ne].height,0,Ie,me,xe[ne].data);for(let Ae=0;Ae<re.length;Ae++){let Et=re[Ae].image[ne].image;O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,Et.width,Et.height,Ie,me,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,Ze,Et.width,Et.height,0,Ie,me,Et.data)}}else{O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ie,me,xe[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,Ie,me,xe[ne]);for(let Ae=0;Ae<re.length;Ae++){let qe=re[Ae];O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,Ie,me,qe.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,Ze,Ie,me,qe.image[ne])}}}g(y)&&m(i.TEXTURE_CUBE_MAP),j.__version=te.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function Me(b,y,U,W,te,j){let Se=r.convert(U.format,U.colorSpace),ae=r.convert(U.type),ve=w(U.internalFormat,Se,ae,U.colorSpace),Pe=n.get(y),ce=n.get(U);if(ce.__renderTarget=y,!Pe.__hasExternalTextures){let xe=Math.max(1,y.width>>j),ke=Math.max(1,y.height>>j);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,j,ve,xe,ke,y.depth,0,Se,ae,null):t.texImage2D(te,j,ve,xe,ke,0,Se,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),R(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,te,ce.__webglTexture,0,ut(y)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,te,ce.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(b,y,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),y.depthBuffer){let W=y.depthTexture,te=W&&W.isDepthTexture?W.type:null,j=v(y.stencilBuffer,te),Se=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=ut(y);R(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,j,y.width,y.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,b)}else{let W=y.textures;for(let te=0;te<W.length;te++){let j=W[te],Se=r.convert(j.format,j.colorSpace),ae=r.convert(j.type),ve=w(j.internalFormat,Se,ae,j.colorSpace),Pe=ut(y);U&&R(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ve,y.width,y.height):R(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,ve,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ve,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(b,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(y.depthTexture);W.__renderTarget=y,(!W.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Q(y.depthTexture,0);let te=W.__webglTexture,j=ut(y);if(y.depthTexture.format===Cr)R(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(y.depthTexture.format===jr)R(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function et(b){let y=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==b.depthTexture){let W=b.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),W){let te=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,W.removeEventListener("dispose",te)};W.addEventListener("dispose",te),y.__depthDisposeCallback=te}y.__boundDepthTexture=W}if(b.depthTexture&&!y.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let W=b.texture.mipmaps;W&&W.length>0?Ce(y.__webglFramebuffer[0],b):Ce(y.__webglFramebuffer,b)}else if(U){y.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[W]),y.__webglDepthbuffer[W]===void 0)y.__webglDepthbuffer[W]=i.createRenderbuffer(),Ve(y.__webglDepthbuffer[W],b,!1);else{let te=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,j)}}else{let W=b.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ve(y.__webglDepthbuffer,b,!1);else{let te=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(b,y,U){let W=n.get(b);y!==void 0&&Me(W.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&et(b)}function D(b){let y=b.texture,U=n.get(b),W=n.get(y);b.addEventListener("dispose",C);let te=b.textures,j=b.isWebGLCubeRenderTarget===!0,Se=te.length>1;if(Se||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=y.version,a.memory.textures++),j){U.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer[ae]=[];for(let ve=0;ve<y.mipmaps.length;ve++)U.__webglFramebuffer[ae][ve]=i.createFramebuffer()}else U.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer=[];for(let ae=0;ae<y.mipmaps.length;ae++)U.__webglFramebuffer[ae]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ae=0,ve=te.length;ae<ve;ae++){let Pe=n.get(te[ae]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&R(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ae=0;ae<te.length;ae++){let ve=te[ae];U.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[ae]);let Pe=r.convert(ve.format,ve.colorSpace),ce=r.convert(ve.type),xe=w(ve.internalFormat,Pe,ce,ve.colorSpace,b.isXRRenderTarget===!0),ke=ut(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,xe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,U.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(U.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),We(i.TEXTURE_CUBE_MAP,y);for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)Me(U.__webglFramebuffer[ae][ve],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ve);else Me(U.__webglFramebuffer[ae],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(y)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ae=0,ve=te.length;ae<ve;ae++){let Pe=te[ae],ce=n.get(Pe),xe=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(xe=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ce.__webglTexture),We(xe,Pe),Me(U.__webglFramebuffer,b,Pe,i.COLOR_ATTACHMENT0+ae,xe,0),g(Pe)&&m(xe)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ae=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,W.__webglTexture),We(ae,y),y.mipmaps&&y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)Me(U.__webglFramebuffer[ve],b,y,i.COLOR_ATTACHMENT0,ae,ve);else Me(U.__webglFramebuffer,b,y,i.COLOR_ATTACHMENT0,ae,0);g(y)&&m(ae),t.unbindTexture()}b.depthBuffer&&et(b)}function xt(b){let y=b.textures;for(let U=0,W=y.length;U<W;U++){let te=y[U];if(g(te)){let j=S(b),Se=n.get(te).__webglTexture;t.bindTexture(j,Se),m(j),t.unbindTexture()}}}let Ge=[],Fe=[];function we(b){if(b.samples>0){if(R(b)===!1){let y=b.textures,U=b.width,W=b.height,te=i.COLOR_BUFFER_BIT,j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(b),ae=y.length>1;if(ae)for(let Pe=0;Pe<y.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let ve=b.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Pe=0;Pe<y.length;Pe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Pe]);let ce=n.get(y[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,U,W,0,0,U,W,te,i.NEAREST),h===!0&&(Ge.length=0,Fe.length=0,Ge.push(i.COLOR_ATTACHMENT0+Pe),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Ge.push(j),Fe.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Pe=0;Pe<y.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Pe]);let ce=n.get(y[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&h){let y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ut(b){return Math.min(s.maxSamples,b.samples)}function R(b){let y=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function B(b){let y=a.render.frame;u.get(b)!==y&&(u.set(b,y),b.update())}function ee(b,y){let U=b.colorSpace,W=b.format,te=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==rn&&U!==ji&&(nt.getTransfer(U)===mt?(W!==Ln||te!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),y}function G(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=Q,this.setTexture2DArray=$,this.setTexture3D=oe,this.setTextureCube=Z,this.rebindTextures=Wt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=R}function jv(i,e){function t(n,s=ji){let r,a=nt.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$h)return i.BYTE;if(n===Jh)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===qr)return i.HALF_FLOAT;if(n===tu)return i.ALPHA;if(n===nu)return i.RGB;if(n===Ln)return i.RGBA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===jr)return i.DEPTH_STENCIL;if(n===Hl)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===iu)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===ta||n===na||n===ia||n===sa)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===jl||n===Zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===$l||n===Jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kl||n===$l)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===pc||n===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===_c||n===xc||n===yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ni({vertexShader:Zv,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends di{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,c=null,u=null,d=null,f=null,p=null,_=null,x=typeof XRWebGLBinding<"u",g=new Au,m={},S=t.getContextAttributes(),w=null,v=null,P=[],I=[],C=new ye,L=null,M=new en;M.viewport=new lt;let T=new en;T.viewport=new lt;let N=[M,T],z=new Rl,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ie=P[J];return ie===void 0&&(ie=new Nr,P[J]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(J){let ie=P[J];return ie===void 0&&(ie=new Nr,P[J]=ie),ie.getGripSpace()},this.getHand=function(J){let ie=P[J];return ie===void 0&&(ie=new Nr,P[J]=ie),ie.getHandSpace()};function Q(J){let ie=I.indexOf(J.inputSource);if(ie===-1)return;let Me=P[ie];Me!==void 0&&(Me.update(J.inputSource,J.frame,c||a),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",oe);for(let J=0;J<P.length;J++){let ie=I[J];ie!==null&&(I[J]=null,P[J].disconnect(ie))}H=null,q=null,g.reset();for(let J in m)delete m[J];e.setRenderTarget(w),p=null,f=null,d=null,s=null,v=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",oe),S.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ve=null,Ce=null;S.depth&&(Ce=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=S.stencil?jr:Cr,Ve=S.stencil?Yr:us);let et={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(et),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new kn(f.textureWidth,f.textureHeight,{format:Ln,type:si,depthTexture:new Bo(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new kn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:si,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(l),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(J){for(let ie=0;ie<J.removed.length;ie++){let Me=J.removed[ie],Ve=I.indexOf(Me);Ve>=0&&(I[Ve]=null,P[Ve].disconnect(Me))}for(let ie=0;ie<J.added.length;ie++){let Me=J.added[ie],Ve=I.indexOf(Me);if(Ve===-1){for(let et=0;et<P.length;et++)if(et>=I.length){I.push(Me),Ve=et;break}else if(I[et]===null){I[et]=Me,Ve=et;break}if(Ve===-1)break}let Ce=P[Ve];Ce&&Ce.connect(Me)}}let Z=new A,ue=new A;function ge(J,ie,Me){Z.setFromMatrixPosition(ie.matrixWorld),ue.setFromMatrixPosition(Me.matrixWorld);let Ve=Z.distanceTo(ue),Ce=ie.projectionMatrix.elements,et=Me.projectionMatrix.elements,Wt=Ce[14]/(Ce[10]-1),D=Ce[14]/(Ce[10]+1),xt=(Ce[9]+1)/Ce[5],Ge=(Ce[9]-1)/Ce[5],Fe=(Ce[8]-1)/Ce[0],we=(et[8]+1)/et[0],ut=Wt*Fe,R=Wt*we,B=Ve/(-Fe+we),ee=B*-Fe;if(ie.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ee),J.translateZ(B),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ce[10]===-1)J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let G=Wt+B,b=D+B,y=ut-ee,U=R+(Ve-ee),W=xt*D/b*G,te=Ge*D/b*G;J.projectionMatrix.makePerspective(y,U,W,te,G,b),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Le(J,ie){ie===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ie.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ie=J.near,Me=J.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),z.near=T.near=M.near=ie,z.far=T.far=M.far=Me,(H!==z.near||q!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,q=z.far),z.layers.mask=J.layers.mask|6,M.layers.mask=z.layers.mask&3,T.layers.mask=z.layers.mask&5;let Ve=J.parent,Ce=z.cameras;Le(z,Ve);for(let et=0;et<Ce.length;et++)Le(Ce[et],Ve);Ce.length===2?ge(z,M,T):z.projectionMatrix.copy(M.projectionMatrix),We(J,z,Ve)};function We(J,ie,Me){Me===null?J.matrix.copy(ie.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(ie.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ls*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&p===null))return h},this.setFoveation=function(J){h=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(J){return m[J]};let ze=null;function _t(J,ie){if(u=ie.getViewerPose(c||a),_=ie,u!==null){let Me=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Ve=!1;Me.length!==z.cameras.length&&(z.cameras.length=0,Ve=!0);for(let D=0;D<Me.length;D++){let xt=Me[D],Ge=null;if(p!==null)Ge=p.getViewport(xt);else{let we=d.getViewSubImage(f,xt);Ge=we.viewport,D===0&&(e.setRenderTargetTextures(v,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(v))}let Fe=N[D];Fe===void 0&&(Fe=new en,Fe.layers.enable(D),Fe.viewport=new lt,N[D]=Fe),Fe.matrix.fromArray(xt.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(xt.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),D===0&&(z.matrix.copy(Fe.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ve===!0&&z.cameras.push(Fe)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let D=d.getDepthInformation(Me[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Ce&&Ce.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let D=0;D<Me.length;D++){let xt=Me[D].camera;if(xt){let Ge=m[xt];Ge||(Ge=new ko,m[xt]=Ge);let Fe=d.getCameraImage(xt);Ge.sourceTexture=Fe}}}}for(let Me=0;Me<P.length;Me++){let Ve=I[Me],Ce=P[Me];Ve!==null&&Ce!==void 0&&Ce.update(Ve,ie,c||a)}ze&&ze(J,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),_=null}let Re=new Hp;Re.setAnimationLoop(_t),this.setAnimationLoop=function(J){ze=J},this.dispose=function(){}}},qs=new ti,$v=new De;function Jv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,hu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,w,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?h(g,m,S,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=e.get(m),w=S.envMap,v=S.envMapRotation;w&&(g.envMap.value=w,qs.copy(v),qs.x*=-1,qs.y*=-1,qs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),g.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(qs)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function h(g,m,S,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,S){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qv(i,e,t,n){let s={},r={},a=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,w){let v=w.program;n.uniformBlockBinding(S,v)}function c(S,w){let v=s[S.id];v===void 0&&(_(S),v=u(S),s[S.id]=v,S.addEventListener("dispose",g));let P=w.program;n.updateUBOMapping(S,P);let I=e.render.frame;r[S.id]!==I&&(f(S),r[S.id]=I)}function u(S){let w=d();S.__bindingPointIndex=w;let v=i.createBuffer(),P=S.__size,I=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,v),v}function d(){for(let S=0;S<l;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let w=s[S.id],v=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let I=0,C=v.length;I<C;I++){let L=Array.isArray(v[I])?v[I]:[v[I]];for(let M=0,T=L.length;M<T;M++){let N=L[M];if(p(N,I,M,P)===!0){let z=N.__offset,H=Array.isArray(N.value)?N.value:[N.value],q=0;for(let Q=0;Q<H.length;Q++){let $=H[Q],oe=x($);typeof $=="number"||typeof $=="boolean"?(N.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,z+q,N.__data)):$.isMatrix3?(N.__data[0]=$.elements[0],N.__data[1]=$.elements[1],N.__data[2]=$.elements[2],N.__data[3]=0,N.__data[4]=$.elements[3],N.__data[5]=$.elements[4],N.__data[6]=$.elements[5],N.__data[7]=0,N.__data[8]=$.elements[6],N.__data[9]=$.elements[7],N.__data[10]=$.elements[8],N.__data[11]=0):($.toArray(N.__data,q),q+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,w,v,P){let I=S.value,C=w+"_"+v;if(P[C]===void 0)return typeof I=="number"||typeof I=="boolean"?P[C]=I:P[C]=I.clone(),!0;{let L=P[C];if(typeof I=="number"||typeof I=="boolean"){if(L!==I)return P[C]=I,!0}else if(L.equals(I)===!1)return L.copy(I),!0}return!1}function _(S){let w=S.uniforms,v=0,P=16;for(let C=0,L=w.length;C<L;C++){let M=Array.isArray(w[C])?w[C]:[w[C]];for(let T=0,N=M.length;T<N;T++){let z=M[T],H=Array.isArray(z.value)?z.value:[z.value];for(let q=0,Q=H.length;q<Q;q++){let $=H[q],oe=x($),Z=v%P,ue=Z%oe.boundary,ge=Z+ue;v+=ue,ge!==0&&P-ge<oe.storage&&(v+=P-ge),z.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=oe.storage}}}let I=v%P;return I>0&&(v+=P-I),S.__size=v,S.__cache={},this}function x(S){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function g(S){let w=S.target;w.removeEventListener("dispose",g);let v=a.indexOf(w.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:h,update:c,dispose:m}}var Tc=class{constructor(e={}){let{canvas:t=fp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,S=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,P=!1;this._outputColorSpace=Ct;let I=0,C=0,L=null,M=-1,T=null,N=new lt,z=new lt,H=null,q=new Oe(0),Q=0,$=t.width,oe=t.height,Z=1,ue=null,ge=null,Le=new lt(0,0,$,oe),We=new lt(0,0,$,oe),ze=!1,_t=new Br,Re=!1,J=!1,ie=new De,Me=new A,Ve=new lt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function Wt(){return L===null?Z:1}let D=n;function xt(E,F){return t.getContext(E,F)}try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",re,!1),D===null){let F="webgl2";if(D=xt(F,E),D===null)throw xt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ge,Fe,we,ut,R,B,ee,G,b,y,U,W,te,j,Se,ae,ve,Pe,ce,xe,ke,Ie,me,Ze;function O(){Ge=new _y(D),Ge.init(),Ie=new jv(D,Ge),Fe=new hy(D,Ge,e,Ie),we=new qv(D,Ge),Fe.reversedDepthBuffer&&f&&we.buffers.depth.setReversed(!0),ut=new vy(D),R=new Dv,B=new Yv(D,Ge,we,R,Fe,Ie,ut),ee=new dy(v),G=new gy(v),b=new E0(D),me=new ly(D,b),y=new xy(D,b,ut,me),U=new My(D,y,b,ut),ce=new by(D,Fe,B),ae=new uy(R),W=new Lv(v,ee,G,Ge,Fe,me,ae),te=new Jv(v,R),j=new Uv,Se=new Vv(Ge),Pe=new ay(v,ee,G,we,U,p,h),ve=new Wv(v,U,Fe),Ze=new Qv(D,ut,Fe,we),xe=new cy(D,Ge,ut),ke=new yy(D,Ge,ut),ut.programs=W.programs,v.capabilities=Fe,v.extensions=Ge,v.properties=R,v.renderLists=j,v.shadowMap=ve,v.state=we,v.info=ut}O();let he=new Ru(v,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=Ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(E){E!==void 0&&(Z=E,this.setSize($,oe,!1))},this.getSize=function(E){return E.set($,oe)},this.setSize=function(E,F,X=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,oe=F,t.width=Math.floor(E*Z),t.height=Math.floor(F*Z),X===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set($*Z,oe*Z).floor()},this.setDrawingBufferSize=function(E,F,X){$=E,oe=F,Z=X,t.width=Math.floor(E*X),t.height=Math.floor(F*X),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(Le)},this.setViewport=function(E,F,X,Y){E.isVector4?Le.set(E.x,E.y,E.z,E.w):Le.set(E,F,X,Y),we.viewport(N.copy(Le).multiplyScalar(Z).round())},this.getScissor=function(E){return E.copy(We)},this.setScissor=function(E,F,X,Y){E.isVector4?We.set(E.x,E.y,E.z,E.w):We.set(E,F,X,Y),we.scissor(z.copy(We).multiplyScalar(Z).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(E){we.setScissorTest(ze=E)},this.setOpaqueSort=function(E){ue=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,X=!0){let Y=0;if(E){let k=!1;if(L!==null){let le=L.texture.format;k=le===Xl||le===Wl||le===Gl}if(k){let le=L.texture.type,_e=le===si||le===us||le===Xr||le===Yr||le===zl||le===Vl,Ee=Pe.getClearColor(),be=Pe.getClearAlpha(),Be=Ee.r,He=Ee.g,Ne=Ee.b;_e?(_[0]=Be,_[1]=He,_[2]=Ne,_[3]=be,D.clearBufferuiv(D.COLOR,0,_)):(x[0]=Be,x[1]=He,x[2]=Ne,x[3]=be,D.clearBufferiv(D.COLOR,0,x))}else Y|=D.COLOR_BUFFER_BIT}F&&(Y|=D.DEPTH_BUFFER_BIT),X&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Pe.dispose(),j.dispose(),Se.dispose(),R.dispose(),ee.dispose(),G.dispose(),U.dispose(),me.dispose(),Ze.dispose(),W.dispose(),he.dispose(),he.removeEventListener("sessionstart",ci),he.removeEventListener("sessionend",Dd),bs.stop()};function de(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let E=ut.autoReset,F=ve.enabled,X=ve.autoUpdate,Y=ve.needsUpdate,k=ve.type;O(),ut.autoReset=E,ve.enabled=F,ve.autoUpdate=X,ve.needsUpdate=Y,ve.type=k}function re(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ne(E){let F=E.target;F.removeEventListener("dispose",ne),Ae(F)}function Ae(E){qe(E),R.remove(E)}function qe(E){let F=R.get(E).programs;F!==void 0&&(F.forEach(function(X){W.releaseProgram(X)}),E.isShaderMaterial&&W.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,X,Y,k,le){F===null&&(F=Ce);let _e=k.isMesh&&k.matrixWorld.determinant()<0,Ee=dg(E,F,X,Y,k);we.setMaterial(Y,_e);let be=X.index,Be=1;if(Y.wireframe===!0){if(be=y.getWireframeAttribute(X),be===void 0)return;Be=2}let He=X.drawRange,Ne=X.attributes.position,tt=He.start*Be,yt=(He.start+He.count)*Be;le!==null&&(tt=Math.max(tt,le.start*Be),yt=Math.min(yt,(le.start+le.count)*Be)),be!==null?(tt=Math.max(tt,0),yt=Math.min(yt,be.count)):Ne!=null&&(tt=Math.max(tt,0),yt=Math.min(yt,Ne.count));let Ft=yt-tt;if(Ft<0||Ft===1/0)return;me.setup(k,Y,Ee,X,be);let Rt,St=xe;if(be!==null&&(Rt=b.get(be),St=ke,St.setIndex(Rt)),k.isMesh)Y.wireframe===!0?(we.setLineWidth(Y.wireframeLinewidth*Wt()),St.setMode(D.LINES)):St.setMode(D.TRIANGLES);else if(k.isLine){let Ue=Y.linewidth;Ue===void 0&&(Ue=1),we.setLineWidth(Ue*Wt()),k.isLineSegments?St.setMode(D.LINES):k.isLineLoop?St.setMode(D.LINE_LOOP):St.setMode(D.LINE_STRIP)}else k.isPoints?St.setMode(D.POINTS):k.isSprite&&St.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))St.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ue=k._multiDrawStarts,Lt=k._multiDrawCounts,at=k._multiDrawCount,An=be?b.get(be).bytesPerElement:1,ur=R.get(Y).currentProgram.getUniforms();for(let Rn=0;Rn<at;Rn++)ur.setValue(D,"_gl_DrawID",Rn),St.render(Ue[Rn]/An,Lt[Rn])}else if(k.isInstancedMesh)St.renderInstances(tt,Ft,k.count);else if(X.isInstancedBufferGeometry){let Ue=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Lt=Math.min(X.instanceCount,Ue);St.renderInstances(tt,Ft,Lt)}else St.render(tt,Ft)};function Et(E,F,X){E.transparent===!0&&E.side===qt&&E.forceSinglePass===!1?(E.side=xn,E.needsUpdate=!0,Aa(E,F,X),E.side=ei,E.needsUpdate=!0,Aa(E,F,X),E.side=qt):Aa(E,F,X)}this.compile=function(E,F,X=null){X===null&&(X=E),m=Se.get(X),m.init(F),w.push(m),X.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),E!==X&&E.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let Y=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let le=k.material;if(le)if(Array.isArray(le))for(let _e=0;_e<le.length;_e++){let Ee=le[_e];Et(Ee,X,k),Y.add(Ee)}else Et(le,X,k),Y.add(le)}),m=w.pop(),Y},this.compileAsync=function(E,F,X=null){let Y=this.compile(E,F,X);return new Promise(k=>{function le(){if(Y.forEach(function(_e){R.get(_e).currentProgram.isReady()&&Y.delete(_e)}),Y.size===0){k(E);return}setTimeout(le,10)}Ge.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let dt=null;function Pi(E){dt&&dt(E)}function ci(){bs.stop()}function Dd(){bs.start()}let bs=new Hp;bs.setAnimationLoop(Pi),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(E){dt=E,he.setAnimationLoop(E),E===null?bs.stop():bs.start()},he.addEventListener("sessionstart",ci),he.addEventListener("sessionend",Dd),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,F,L),m=Se.get(E,w.length),m.init(F),w.push(m),ie.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),_t.setFromProjectionMatrix(ie,Jn,F.reversedDepth),J=this.localClippingEnabled,Re=ae.init(this.clippingPlanes,J),g=j.get(E,S.length),g.init(),S.push(g),he.enabled===!0&&he.isPresenting===!0){let le=v.xr.getDepthSensingMesh();le!==null&&eh(le,F,-1/0,v.sortObjects)}eh(E,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ue,ge),et=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,et&&Pe.addToRenderList(g,E),this.info.render.frame++,Re===!0&&ae.beginShadows();let X=m.state.shadowsArray;ve.render(X,E,F),Re===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,k=g.transmissive;if(m.setupLights(),F.isArrayCamera){let le=F.cameras;if(k.length>0)for(let _e=0,Ee=le.length;_e<Ee;_e++){let be=le[_e];Ud(Y,k,E,be)}et&&Pe.render(E);for(let _e=0,Ee=le.length;_e<Ee;_e++){let be=le[_e];Nd(g,E,be,be.viewport)}}else k.length>0&&Ud(Y,k,E,F),et&&Pe.render(E),Nd(g,E,F);L!==null&&C===0&&(B.updateMultisampleRenderTarget(L),B.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(v,E,F),me.resetDefaultState(),M=-1,T=null,w.pop(),w.length>0?(m=w[w.length-1],Re===!0&&ae.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function eh(E,F,X,Y){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||_t.intersectsSprite(E)){Y&&Ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ie);let _e=U.update(E),Ee=E.material;Ee.visible&&g.push(E,_e,Ee,X,Ve.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||_t.intersectsObject(E))){let _e=U.update(E),Ee=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ve.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ve.copy(_e.boundingSphere.center)),Ve.applyMatrix4(E.matrixWorld).applyMatrix4(ie)),Array.isArray(Ee)){let be=_e.groups;for(let Be=0,He=be.length;Be<He;Be++){let Ne=be[Be],tt=Ee[Ne.materialIndex];tt&&tt.visible&&g.push(E,_e,tt,X,Ve.z,Ne)}}else Ee.visible&&g.push(E,_e,Ee,X,Ve.z,null)}}let le=E.children;for(let _e=0,Ee=le.length;_e<Ee;_e++)eh(le[_e],F,X,Y)}function Nd(E,F,X,Y){let k=E.opaque,le=E.transmissive,_e=E.transparent;m.setupLightsView(X),Re===!0&&ae.setGlobalState(v.clippingPlanes,X),Y&&we.viewport(N.copy(Y)),k.length>0&&Ea(k,F,X),le.length>0&&Ea(le,F,X),_e.length>0&&Ea(_e,F,X),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Ud(E,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new kn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?qr:si,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let le=m.state.transmissionRenderTarget[Y.id],_e=Y.viewport||N;le.setSize(_e.z*v.transmissionResolutionScale,_e.w*v.transmissionResolutionScale);let Ee=v.getRenderTarget(),be=v.getActiveCubeFace(),Be=v.getActiveMipmapLevel();v.setRenderTarget(le),v.getClearColor(q),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),et&&Pe.render(X);let He=v.toneMapping;v.toneMapping=Yi;let Ne=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),Re===!0&&ae.setGlobalState(v.clippingPlanes,Y),Ea(E,X,Y),B.updateMultisampleRenderTarget(le),B.updateRenderTargetMipmap(le),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let yt=0,Ft=F.length;yt<Ft;yt++){let Rt=F[yt],St=Rt.object,Ue=Rt.geometry,Lt=Rt.material,at=Rt.group;if(Lt.side===qt&&St.layers.test(Y.layers)){let An=Lt.side;Lt.side=xn,Lt.needsUpdate=!0,Od(St,X,Y,Ue,Lt,at),Lt.side=An,Lt.needsUpdate=!0,tt=!0}}tt===!0&&(B.updateMultisampleRenderTarget(le),B.updateRenderTargetMipmap(le))}v.setRenderTarget(Ee,be,Be),v.setClearColor(q,Q),Ne!==void 0&&(Y.viewport=Ne),v.toneMapping=He}function Ea(E,F,X){let Y=F.isScene===!0?F.overrideMaterial:null;for(let k=0,le=E.length;k<le;k++){let _e=E[k],Ee=_e.object,be=_e.geometry,Be=_e.group,He=_e.material;He.allowOverride===!0&&Y!==null&&(He=Y),Ee.layers.test(X.layers)&&Od(Ee,F,X,be,He,Be)}}function Od(E,F,X,Y,k,le){E.onBeforeRender(v,F,X,Y,k,le),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(v,F,X,Y,E,le),k.transparent===!0&&k.side===qt&&k.forceSinglePass===!1?(k.side=xn,k.needsUpdate=!0,v.renderBufferDirect(X,F,Y,k,E,le),k.side=ei,k.needsUpdate=!0,v.renderBufferDirect(X,F,Y,k,E,le),k.side=qt):v.renderBufferDirect(X,F,Y,k,E,le),E.onAfterRender(v,F,X,Y,k,le)}function Aa(E,F,X){F.isScene!==!0&&(F=Ce);let Y=R.get(E),k=m.state.lights,le=m.state.shadowsArray,_e=k.state.version,Ee=W.getParameters(E,k.state,le,F,X),be=W.getProgramCacheKey(Ee),Be=Y.programs;Y.environment=E.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(E.isMeshStandardMaterial?G:ee).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Be===void 0&&(E.addEventListener("dispose",ne),Be=new Map,Y.programs=Be);let He=Be.get(be);if(He!==void 0){if(Y.currentProgram===He&&Y.lightsStateVersion===_e)return Bd(E,Ee),He}else Ee.uniforms=W.getUniforms(E),E.onBeforeCompile(Ee,v),He=W.acquireProgram(Ee,be),Be.set(be,He),Y.uniforms=Ee.uniforms;let Ne=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=ae.uniform),Bd(E,Ee),Y.needsLights=pg(E),Y.lightsStateVersion=_e,Y.needsLights&&(Ne.ambientLightColor.value=k.state.ambient,Ne.lightProbe.value=k.state.probe,Ne.directionalLights.value=k.state.directional,Ne.directionalLightShadows.value=k.state.directionalShadow,Ne.spotLights.value=k.state.spot,Ne.spotLightShadows.value=k.state.spotShadow,Ne.rectAreaLights.value=k.state.rectArea,Ne.ltc_1.value=k.state.rectAreaLTC1,Ne.ltc_2.value=k.state.rectAreaLTC2,Ne.pointLights.value=k.state.point,Ne.pointLightShadows.value=k.state.pointShadow,Ne.hemisphereLights.value=k.state.hemi,Ne.directionalShadowMap.value=k.state.directionalShadowMap,Ne.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ne.spotShadowMap.value=k.state.spotShadowMap,Ne.spotLightMatrix.value=k.state.spotLightMatrix,Ne.spotLightMap.value=k.state.spotLightMap,Ne.pointShadowMap.value=k.state.pointShadowMap,Ne.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=He,Y.uniformsList=null,He}function Fd(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Jr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Bd(E,F){let X=R.get(E);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function dg(E,F,X,Y,k){F.isScene!==!0&&(F=Ce),B.resetTextureUnits();let le=F.fog,_e=Y.isMeshStandardMaterial?F.environment:null,Ee=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:rn,be=(Y.isMeshStandardMaterial?G:ee).get(Y.envMap||_e),Be=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,He=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ne=!!X.morphAttributes.position,tt=!!X.morphAttributes.normal,yt=!!X.morphAttributes.color,Ft=Yi;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ft=v.toneMapping);let Rt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,St=Rt!==void 0?Rt.length:0,Ue=R.get(Y),Lt=m.state.lights;if(Re===!0&&(J===!0||E!==T)){let fn=E===T&&Y.id===M;ae.setState(Y,E,fn)}let at=!1;Y.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Lt.state.version||Ue.outputColorSpace!==Ee||k.isBatchedMesh&&Ue.batching===!1||!k.isBatchedMesh&&Ue.batching===!0||k.isBatchedMesh&&Ue.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ue.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ue.instancing===!1||!k.isInstancedMesh&&Ue.instancing===!0||k.isSkinnedMesh&&Ue.skinning===!1||!k.isSkinnedMesh&&Ue.skinning===!0||k.isInstancedMesh&&Ue.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ue.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ue.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ue.instancingMorph===!1&&k.morphTexture!==null||Ue.envMap!==be||Y.fog===!0&&Ue.fog!==le||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ae.numPlanes||Ue.numIntersection!==ae.numIntersection)||Ue.vertexAlphas!==Be||Ue.vertexTangents!==He||Ue.morphTargets!==Ne||Ue.morphNormals!==tt||Ue.morphColors!==yt||Ue.toneMapping!==Ft||Ue.morphTargetsCount!==St)&&(at=!0):(at=!0,Ue.__version=Y.version);let An=Ue.currentProgram;at===!0&&(An=Aa(Y,F,k));let ur=!1,Rn=!1,fo=!1,Dt=An.getUniforms(),On=Ue.uniforms;if(we.useProgram(An.program)&&(ur=!0,Rn=!0,fo=!0),Y.id!==M&&(M=Y.id,Rn=!0),ur||T!==E){we.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Dt.setValue(D,"projectionMatrix",E.projectionMatrix),Dt.setValue(D,"viewMatrix",E.matrixWorldInverse);let bn=Dt.map.cameraPosition;bn!==void 0&&bn.setValue(D,Me.setFromMatrixPosition(E.matrixWorld)),Fe.logarithmicDepthBuffer&&Dt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Dt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),T!==E&&(T=E,Rn=!0,fo=!0)}if(k.isSkinnedMesh){Dt.setOptional(D,k,"bindMatrix"),Dt.setOptional(D,k,"bindMatrixInverse");let fn=k.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Dt.setValue(D,"boneTexture",fn.boneTexture,B))}k.isBatchedMesh&&(Dt.setOptional(D,k,"batchingTexture"),Dt.setValue(D,"batchingTexture",k._matricesTexture,B),Dt.setOptional(D,k,"batchingIdTexture"),Dt.setValue(D,"batchingIdTexture",k._indirectTexture,B),Dt.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Dt.setValue(D,"batchingColorTexture",k._colorsTexture,B));let Fn=X.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ce.update(k,X,An),(Rn||Ue.receiveShadow!==k.receiveShadow)&&(Ue.receiveShadow=k.receiveShadow,Dt.setValue(D,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(On.envMap.value=be,On.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(On.envMapIntensity.value=F.environmentIntensity),Rn&&(Dt.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ue.needsLights&&fg(On,fo),le&&Y.fog===!0&&te.refreshFogUniforms(On,le),te.refreshMaterialUniforms(On,Y,Z,oe,m.state.transmissionRenderTarget[E.id]),Jr.upload(D,Fd(Ue),On,B)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Jr.upload(D,Fd(Ue),On,B),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Dt.setValue(D,"center",k.center),Dt.setValue(D,"modelViewMatrix",k.modelViewMatrix),Dt.setValue(D,"normalMatrix",k.normalMatrix),Dt.setValue(D,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let fn=Y.uniformsGroups;for(let bn=0,th=fn.length;bn<th;bn++){let Ms=fn[bn];Ze.update(Ms,An),Ze.bind(Ms,An)}}return An}function fg(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function pg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,F,X){let Y=R.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),R.get(E.texture).__webglTexture=F,R.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let X=R.get(E);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};let mg=D.createFramebuffer();this.setRenderTarget=function(E,F=0,X=0){L=E,I=F,C=X;let Y=!0,k=null,le=!1,_e=!1;if(E){let be=R.get(E);if(be.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(be.__webglFramebuffer===void 0)B.setupRenderTarget(E);else if(be.__hasExternalTextures)B.rebindTextures(E,R.get(E.texture).__webglTexture,R.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ne=E.depthTexture;if(be.__boundDepthTexture!==Ne){if(Ne!==null&&R.has(Ne)&&(E.width!==Ne.image.width||E.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(E)}}let Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(_e=!0);let He=R.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[F])?k=He[F][X]:k=He[F],le=!0):E.samples>0&&B.useMultisampledRTT(E)===!1?k=R.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?k=He[X]:k=He,N.copy(E.viewport),z.copy(E.scissor),H=E.scissorTest}else N.copy(Le).multiplyScalar(Z).floor(),z.copy(We).multiplyScalar(Z).floor(),H=ze;if(X!==0&&(k=mg),we.bindFramebuffer(D.FRAMEBUFFER,k)&&Y&&we.drawBuffers(E,k),we.viewport(N),we.scissor(z),we.setScissorTest(H),le){let be=R.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,X)}else if(_e){let be=F;for(let Be=0;Be<E.textures.length;Be++){let He=R.get(E.textures[Be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Be,He.__webglTexture,X,be)}}else if(E!==null&&X!==0){let be=R.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,be.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(E,F,X,Y,k,le,_e,Ee=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=R.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be){we.bindFramebuffer(D.FRAMEBUFFER,be);try{let Be=E.textures[Ee],He=Be.format,Ne=Be.type;if(!Fe.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-Y&&X>=0&&X<=E.height-k&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ee),D.readPixels(F,X,Y,k,Ie.convert(He),Ie.convert(Ne),le))}finally{let Be=L!==null?R.get(L).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(E,F,X,Y,k,le,_e,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=R.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be)if(F>=0&&F<=E.width-Y&&X>=0&&X<=E.height-k){we.bindFramebuffer(D.FRAMEBUFFER,be);let Be=E.textures[Ee],He=Be.format,Ne=Be.type;if(!Fe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,tt),D.bufferData(D.PIXEL_PACK_BUFFER,le.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ee),D.readPixels(F,X,Y,k,Ie.convert(He),Ie.convert(Ne),0);let yt=L!==null?R.get(L).__webglFramebuffer:null;we.bindFramebuffer(D.FRAMEBUFFER,yt);let Ft=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await pp(D,Ft,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,tt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,le),D.deleteBuffer(tt),D.deleteSync(Ft),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,X=0){let Y=Math.pow(2,-X),k=Math.floor(E.image.width*Y),le=Math.floor(E.image.height*Y),_e=F!==null?F.x:0,Ee=F!==null?F.y:0;B.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,_e,Ee,k,le),we.unbindTexture()};let gg=D.createFramebuffer(),_g=D.createFramebuffer();this.copyTextureToTexture=function(E,F,X=null,Y=null,k=0,le=null){le===null&&(k!==0?(Ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=k,k=0):le=0);let _e,Ee,be,Be,He,Ne,tt,yt,Ft,Rt=E.isCompressedTexture?E.mipmaps[le]:E.image;if(X!==null)_e=X.max.x-X.min.x,Ee=X.max.y-X.min.y,be=X.isBox3?X.max.z-X.min.z:1,Be=X.min.x,He=X.min.y,Ne=X.isBox3?X.min.z:0;else{let Fn=Math.pow(2,-k);_e=Math.floor(Rt.width*Fn),Ee=Math.floor(Rt.height*Fn),E.isDataArrayTexture?be=Rt.depth:E.isData3DTexture?be=Math.floor(Rt.depth*Fn):be=1,Be=0,He=0,Ne=0}Y!==null?(tt=Y.x,yt=Y.y,Ft=Y.z):(tt=0,yt=0,Ft=0);let St=Ie.convert(F.format),Ue=Ie.convert(F.type),Lt;F.isData3DTexture?(B.setTexture3D(F,0),Lt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(B.setTexture2DArray(F,0),Lt=D.TEXTURE_2D_ARRAY):(B.setTexture2D(F,0),Lt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let at=D.getParameter(D.UNPACK_ROW_LENGTH),An=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ur=D.getParameter(D.UNPACK_SKIP_PIXELS),Rn=D.getParameter(D.UNPACK_SKIP_ROWS),fo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Rt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Rt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Be),D.pixelStorei(D.UNPACK_SKIP_ROWS,He),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ne);let Dt=E.isDataArrayTexture||E.isData3DTexture,On=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let Fn=R.get(E),fn=R.get(F),bn=R.get(Fn.__renderTarget),th=R.get(fn.__renderTarget);we.bindFramebuffer(D.READ_FRAMEBUFFER,bn.__webglFramebuffer),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,th.__webglFramebuffer);for(let Ms=0;Ms<be;Ms++)Dt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,R.get(E).__webglTexture,k,Ne+Ms),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,R.get(F).__webglTexture,le,Ft+Ms)),D.blitFramebuffer(Be,He,_e,Ee,tt,yt,_e,Ee,D.DEPTH_BUFFER_BIT,D.NEAREST);we.bindFramebuffer(D.READ_FRAMEBUFFER,null),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||R.has(E)){let Fn=R.get(E),fn=R.get(F);we.bindFramebuffer(D.READ_FRAMEBUFFER,gg),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,_g);for(let bn=0;bn<be;bn++)Dt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fn.__webglTexture,k,Ne+bn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Fn.__webglTexture,k),On?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,fn.__webglTexture,le,Ft+bn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fn.__webglTexture,le),k!==0?D.blitFramebuffer(Be,He,_e,Ee,tt,yt,_e,Ee,D.COLOR_BUFFER_BIT,D.NEAREST):On?D.copyTexSubImage3D(Lt,le,tt,yt,Ft+bn,Be,He,_e,Ee):D.copyTexSubImage2D(Lt,le,tt,yt,Be,He,_e,Ee);we.bindFramebuffer(D.READ_FRAMEBUFFER,null),we.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else On?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Lt,le,tt,yt,Ft,_e,Ee,be,St,Ue,Rt.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Lt,le,tt,yt,Ft,_e,Ee,be,St,Rt.data):D.texSubImage3D(Lt,le,tt,yt,Ft,_e,Ee,be,St,Ue,Rt):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,le,tt,yt,_e,Ee,St,Ue,Rt.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,le,tt,yt,Rt.width,Rt.height,St,Rt.data):D.texSubImage2D(D.TEXTURE_2D,le,tt,yt,_e,Ee,St,Ue,Rt);D.pixelStorei(D.UNPACK_ROW_LENGTH,at),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,An),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ur),D.pixelStorei(D.UNPACK_SKIP_ROWS,Rn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,fo),le===0&&F.generateMipmaps&&D.generateMipmap(Lt),we.unbindTexture()},this.initRenderTarget=function(E){R.get(E).__webglFramebuffer===void 0&&B.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?B.setTextureCube(E,0):E.isData3DTexture?B.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?B.setTexture2DArray(E,0):B.setTexture2D(E,0),we.unbindTexture()},this.resetState=function(){I=0,C=0,L=null,we.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var V=i=>document.querySelector(i),Zs=i=>[...document.querySelectorAll(i)],fe=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Pu={quiet:"M3 9h4l5-4v14l-5-4H3Z M16 9l6 6m0-6-6 6",sound:"M3 9h4l5-4v14l-5-4H3Z M16 9q3 3 0 6m3-9q6 6 0 12",cube:"M12 2 21 7v10l-9 5-9-5V7Z M3 7l9 5 9-5M12 12v10",hand:"M9 12V5a1.6 1.6 0 0 1 3.2 0v6-2a1.5 1.5 0 0 1 3 0v2a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v4q0 3-3 6M10 22l-6-8q-1-3 2-2l3 3M5 7a6 6 0 1 1 12-2",wrench:"M14 3a6 6 0 0 0-6 8L2 17a3 3 0 0 0 5 4l6-7a6 6 0 0 0 8-7l-4 4-4-1-1-4 4-4Z",plus:"M3 12h18 M12 3v18",down:"M6 9l6 6 6-6",comment:"M3 21l1-5a10 10 0 1 1 4 4Z",share:"M12 16V2M6 8l6-6 6 6 M3 14v5q0 2 2 2h14q2 0 2-2v-5",change:"M13 20a9 9 0 0 1-6-1l-5 1 1-5A9 9 0 1 1 20 9 M19.5 19.5l3 3 M20 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0",pointer:"M4 3 21 10 13 13 10 21Z",measure:"M2 16 16 2l6 6L8 22Z M6 12l3 3 M10 8l2 2 M14 4l3 3",edit:"M3 3h5v5H3zM16 3h5v5h-5zM3 16h5v5H3zM16 16h5v5h-5zM8 5h8M5 8v8M19 8v8M8 19h8",explode:"M4 7 12 3l8 4-8 4Z M4 12l8 4 8-4 M4 16l8 5 8-5 M12 16v5",section:"M4 7 12 3l8 4v10l-8 4-8-4Z M16 1 8 23",display:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 2c8 2 8 18 0 20",eye:"M2 12Q12 -3 22 12 12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",off:"M3 3 21 21 M3 9l-1 3q7 10 15 6 M8 6q8-4 14 6l-2 3",list:"M9 5h13M9 12h13M9 19h13M2 4h2v3M2 11h3l-3 3h3M2 18h3v3H2",rotate:"M5 14a7 7 0 1 1 12 2M5 11c-9 7-1 11 10 4S22 6 20 6M3 14l1 4 4-1",check:"M3 12l6 6L21 5",shield:"M12 2 20 5v6q0 7-8 11-8-4-8-11V5Z M8.5 12l2.5 2.5 4.5-5",fit:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",play:"M6 3 21 12 6 21Z",pause:"M8 4v16M16 4v16",reload:"M21 12a9 9 0 1 1-2.64-6.36L21 8 M21 3v5h-5",printer:"M6 9V3h12v6 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v7H6z",layers:"M12 2 2 7l10 5 10-5-10-5Z M2 12l10 5 10-5 M2 17l10 5 10-5",prev:"M15 18l-6-6 6-6",next:"M9 18l6-6-6-6",pcb:"M4 5h16v14H4z M8 9h8v6H8z M2 9h2M2 15h2M20 9h2M20 15h2M9 3v2M15 3v2M9 19v2M15 19v2"},kt=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+Pu[i]+'"/></svg>',rt=(i,e,t,n="icon",s="")=>'<button class="'+n+'" id="'+i+'" aria-label="'+fe(t)+'">'+(e?kt(e):"")+fe(s)+"</button>",$t=(i,e)=>'<div class="line"><span>'+fe(i)+"</span><b>"+fe(e)+"</b></div>",Ec=(i,e,t)=>'<div class="segments">'+e.map((n,s)=>"<button data-"+i+'="'+s+'" class="'+(s===t?"on":"")+'">'+n+"</button>").join("")+"</div>",Ht=(i,e,t)=>'<label class="field">'+e+'<input type="checkbox" id="'+i+'" '+(t?"checked":"")+"></label>",se=(i,e)=>{let t=V("#"+i);t&&(t.onclick=e)},gt=(i,e,t)=>Zs(i).forEach(n=>n.onclick=()=>t(n.dataset[e],n)),Yp=i=>1-Math.pow(1-i,3),aa=i=>i<.5?8*i*i*i*i:1-Math.pow(-2*i+2,4)/2,eb=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"];function hn(i){i&&(i.traverse(e=>{e.geometry?.dispose?.();for(let t of[].concat(e.material||[]))if(t){for(let n of eb)t[n]?.dispose?.();t.dispose?.()}}),i.clear())}var o={stage:null,side:null,popup:null,badge:null,renderer:null,canvas:null,scene:null,camera:null,controls:null,sun:null,skyLight:null,floor:null,group:null,marks:null,pcbGroup:null,printerGroup:null,asmGuideGroup:null,bench:null,props:null,rig:null,wireGroup:null,probe:null,cut:new nn,printCut:new nn(new A(0,0,-1),1e3),ray:new Ko,hidden:new Set,expanded:new Set,thumbCache:new Map,model:null,mode:0,span:100,center:new A,bounds:null,start:null,angle:0,jointValues:{},sweptJump:null,selected:"",down:null,points:[],busy:!1,grid:null,tool:"",float:"",measure:!1,explosion:0,explodeCurrent:0,section:!1,axis:0,flip:1,plane:0,transparent:!1,xrayEnclosure:!1,showGeoSpecOverlay:!1,showPassingKeepouts:!1,showPcb3d:!1,pcbSvgLayer:"mech",pcbZoom:1,edges:!0,style:0,spacing:-1,unit:0,up:2,draft:null,pending:!0,views:[],notes:[],spin:!1,stamp:0,keep:!1,modelStale:!1,camTween:null,cameraReady:!1,checks:{state:"loading"},checksAbort:null,issue:null,dampingTicks:0,elapsed:0,deskView:0,deskReady:!1,lampOn:!0,showTools:!0,study:null,showRig:!1,inside:!1,leadsOn:!1,runSpeed:1,repeat:!0,poseIndex:0,picked:null,checking:!1,probePts:[],setupPromise:null,probeDistance:"",buildView:"bed",printerId:"bambu_a1",printMat:"pla",rigPrint:{},layerH:.2,infillPct:20,printProgress:1,printPlaying:!1,printSpeed:1,printLastT:0,bedLayout:null,sliceReport:null,sliceLoading:!1,sliceError:null,sliceAbort:null,builtPrinterKey:"",bedObj:null,bedSlideY:null,spoolObj:null,feedTube:null,zCarriageObj:null,gantryObj:null,headObj:null,nozzleRing:null,nozzleLight:null,hotTrail:null,travelLine:null,toolpathCache:null,toolpathKey:"",asmSteps:[],asmIndex:0,asmT:1,asmPlaying:!1,asmLastT:0,asmHold:0,asmDemoT:0,pcbGlbLoadedFor:"",pcbGlbError:null,_tellTimer:null},K={},ht=()=>{o.pending=!0},Ks=i=>+(i/(o.unit?25.4:1)).toFixed(o.unit?3:2),$s=()=>o.unit?"in":"mm",Dn=i=>i.map(Ks).join(" \xD7 ")+" "+$s(),ri=i=>+(i/(o.unit?25.4:1)).toFixed(o.unit?4:3)+" "+$s(),Ac=i=>(i<10?+i.toFixed(2):Math.round(i))+" mm\xB3",Mi=i=>o.model?.parts.find(e=>e.id===i)?.name||i,eo=(i,e)=>i+" "+e+(i===1?"":"s");function Ot(i,e=2700){clearTimeout(o._tellTimer);let t=V("#notice");t&&(t.textContent=i),e&&(o._tellTimer=setTimeout(()=>{V("#notice")&&(V("#notice").textContent="")},e))}async function ds(i){try{await navigator.clipboard.writeText(i),Ot("Copied to clipboard"),K.closePop?.()}catch{o.popup&&(o.popup.innerHTML="<textarea readonly>"+fe(i)+"</textarea>",V("#popup textarea")?.select())}}function la(){return'<label class="field">Units<select id="unit"><option>Metric</option><option>Imperial</option></select></label>'}function ca(){V("#unit")&&(V("#unit").selectedIndex=o.unit,V("#unit").onchange=i=>{o.unit=i.target.selectedIndex,K.panel?.()})}var ha=new A;function Gn(i,e,t,n,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),h=Math.PI/4;ha.copy(e),ha[n]=0,ha.normalize();let c=.5*a/(a+l),u=1-ha.angleTo(i)/h;return Math.sign(ha[t])===1?u*c:l/(a+l)+c+c*(1-u)}var to=class i extends tn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let h=new A,c=new A,u=new A(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,_=d.length/6,x=new A,g=.5/a;for(let m=0,S=0;m<d.length;m+=3,S+=2)switch(h.fromArray(d,m),c.copy(h),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=u.x*Math.sign(h.x)+c.x*r,d[m+1]=u.y*Math.sign(h.y)+c.y*r,d[m+2]=u.z*Math.sign(h.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/_)){case 0:x.set(1,0,0),p[S+0]=Gn(x,c,"z","y",r,n),p[S+1]=1-Gn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),p[S+0]=1-Gn(x,c,"z","y",r,n),p[S+1]=1-Gn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),p[S+0]=1-Gn(x,c,"x","z",r,e),p[S+1]=Gn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[S+0]=1-Gn(x,c,"x","z",r,e),p[S+1]=1-Gn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[S+0]=1-Gn(x,c,"x","y",r,e),p[S+1]=1-Gn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),p[S+0]=Gn(x,c,"x","y",r,e),p[S+1]=1-Gn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ua=new A,Js=new A,jp=new De,Zp=new De,Kp=new De;function Yt(){if(!o.model)return[];if(Array.isArray(o.model.joints)&&o.model.joints.length)return o.model.joints;if(o.model.joint){let i=o.model.joint;return[{id:"yaw",name:i.name||"Joint",parent:null,type:"hinge",parts:i.moving||[],pivotMm:[0,0,0],axis:[0,0,1],limits:[-i.limit,i.limit],initial:0,damping:i.damping??.004,torque:i.torque??.03,unit:"deg"}]}return[]}function Qs(){return Yt().length>0}function fs(){o.jointValues={};for(let i of Yt())o.jointValues[i.id]=i.initial??0;o.angle=Yt()[0]?.initial??0,o.sweptJump=null}function Iu(){for(let i of Yt()){let e=o.jointValues[i.id]??i.initial??0;if(Math.abs(e-(i.initial??0))>1e-4)return!0}return Math.abs(o.angle)>1e-4}function Rc(i,e){return i.type==="slide"?Ks(e)+" "+$s():Number(e).toFixed(1)+"\xB0"}function tb(i,e){let t=new De;if(ua.set(i.axis[0],i.axis[1],i.axis[2]).normalize(),i.type==="slide")return t.makeTranslation(ua.x*e,ua.y*e,ua.z*e);let n=e*Math.PI/180;return Js.set(i.pivotMm[0],i.pivotMm[1],i.pivotMm[2]),jp.makeTranslation(Js.x,Js.y,Js.z),Zp.makeRotationAxis(ua,n),Kp.makeTranslation(-Js.x,-Js.y,-Js.z),t.multiplyMatrices(jp,Zp).multiply(Kp)}function Lu(i,e){let t=new Map(i.map(a=>[a.id,a])),n=new Map,s=a=>{if(n.has(a))return n.get(a);let l=t.get(a),h=Number(e[a]??l.initial??0),c=tb(l,h),u=l.parent?new De().multiplyMatrices(s(l.parent),c):c;return n.set(a,u),u},r=new Map;for(let a of i){let l=s(a.id);for(let h of a.parts)r.set(h,l)}return r}function Du(i,e,t=null){let n=Yt();if(!n.length){t?i.position.copy(t):i.position.set(0,0,0),i.quaternion.identity(),i.scale.set(1,1,1);return}let r=Lu(n,o.jointValues).get(e);if(r){let a=new A,l=new Ut,h=new A;r.decompose(a,l,h),t&&a.add(t),i.position.copy(a),i.quaternion.copy(l),i.scale.copy(h)}else t?i.position.copy(t):i.position.set(0,0,0),i.quaternion.identity(),i.scale.set(1,1,1)}function $p(i=!1){let e=Yt();if(!e.length)return"";let t=e.map(s=>{let r=o.jointValues[s.id]??s.initial??0,a=s.type==="slide"?.2:.5,l=fe(s.name),h=Rc(s,r);return i?'<div class="joint-row"><div class="line"><span>'+l+'</span><b data-jval="'+fe(s.id)+'">'+fe(h)+'</b></div><input type="range" data-jslider="'+fe(s.id)+'" aria-label="'+l+'" aria-valuetext="'+fe(h)+'" min="'+s.limits[0]+'" max="'+s.limits[1]+'" step="'+a+'" value="'+r+'"></div>':'<div class="joint-row"><div class="line"><span>'+l+'</span><b data-jval="'+fe(s.id)+'">'+fe(h)+'</b></div><input type="range" data-jslider="'+fe(s.id)+'" aria-label="'+l+'" aria-valuetext="'+fe(h)+'" min="'+s.limits[0]+'" max="'+s.limits[1]+'" step="'+a+'" value="'+r+'"></div>'}).join(""),n=Iu()?'<button class="soft menu" id="resetJoints">Reset all joints</button>':"";return t+n}function Jp(){let i=Yt(),e=new Map(i.map(n=>[n.id,n]));document.querySelectorAll("[data-jslider]").forEach(n=>{n.oninput=s=>{let r=s.target.dataset.jslider,a=e.get(r);if(!a)return;let l=Number(s.target.value);o.start=null,o.elapsed=0,o.sweptJump=null,o.jointValues[r]=l,i[0]?.id===r&&(o.angle=l);let h=Rc(a,l),c=document.querySelector('[data-jval="'+CSS.escape(r)+'"]');c&&(c.textContent=h),s.target.setAttribute("aria-valuetext",h),K.refresh?.(),K.bars?.()}});let t=document.querySelector("#resetJoints");t&&(t.onclick=()=>{fs(),o.start=null,o.elapsed=0,o.badge&&(o.badge.textContent=""),K.refresh?.(),K.bars?.(),K.panel?.()})}var Ic,nb,Si;function sm(){o.bench=new Ye,o.props=new Ye,o.bench.add(o.props),o.bench.visible=!1,Si=new Bs(16769963,1,3,Math.PI*.33,.92,2),Si.position.set(-.97,.56,.92),Si.target.position.set(-.38,-.02,0),o.bench.add(Si,Si.target),o.scene.add(o.bench),o.rig=new Ye,o.wireGroup=new Ye,o.probe=new Ye,o.rig.add(o.wireGroup,o.probe),o.rig.rotation.z=-Math.PI/2,o.rig.visible=!1,o.scene.add(o.rig)}function Je(){return o.mode===1&&o.showRig&&!!o.study}function Ti(){Si&&(Si.visible=o.showTools&&o.lampOn,o.props.visible=o.showTools,Ic&&Ic.material.color.set(o.lampOn?16774094:8881532),Si.intensity=o.span*o.span*2.25,Si.distance=o.span*3.3,ht())}function rm(){if(o.deskReady)return;o.deskReady=!0;let i=143,e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296;function t(R,B,ee){let G=document.createElement("canvas");G.width=R,G.height=B,ee(G.getContext("2d"),R,B);let b=new Ns(G);return b.colorSpace=Ct,b.anisotropy=Math.min(o.renderer.capabilities.getMaxAnisotropy(),8),b}let n=t(2048,1024,(R,B,ee)=>{let G=R.createImageData(B,ee),b=G.data,y=Array.from({length:8192},()=>e()*2-1);for(let U=0;U<ee;U++)for(let W=0;W<B;W++){let te=Math.floor(U/128),j=U+3*Math.sin(W*.006+te)+1.6*Math.sin(W*.011+U*.024)+6*Math.cos(.004*W+.023*U),ae=1+.048*(y[100+Math.floor(j*3)]+y[100+Math.floor(j)]*.7)+.021*Math.sin(j*.38)+.035*Math.sin(j*.093)+.042*(e()-.5)+.04*y[te]-(U%128===0?.12:0),ve=(U*B+W)*4;b[ve]=193*ae,b[ve+1]=136*ae,b[ve+2]=85*ae,b[ve+3]=255}R.putImageData(G,0,0)}),s=t(1800,1400,(R,B,ee)=>{R.fillStyle="#164e50",R.fillRect(0,0,B,ee);function G(b,y,U,W,te=.3,j=1.8){R.strokeStyle="rgba(192,231,210,"+te+")",R.lineWidth=j,R.beginPath(),R.moveTo(b,y),R.lineTo(U,W),R.stroke()}R.font="21px Consolas",R.fillStyle="#acd0bc",R.textAlign="center";for(let b=50;b<=1750;b+=50){G(b,50,b,1350,b%250===50?.53:.25);for(let y=0;y<5&&b<1750;y++)G(b+10*y,50,b+10*y,50+(y?9:19),.6);(b-50)%100===0&&R.fillText((b-50)/100,b,36)}for(let b=50;b<=1350;b+=50)G(50,b,1750,b,b%250===50?.53:.25),(b-50)%100===0&&R.fillText((b-50)/100,25,b+7);for(let b of[100,1700])for(let y of[100,1300])G(b-20,y,b+20,y,.95,3),G(b,y-20,b,y+20,.95,3),R.beginPath(),R.arc(b,y,13,0,Math.PI*2),R.stroke();for(let b of[50,1750])for(let y of[50,1350])G(b,y,b+(b===50?300:-300),y+(y===50?300:-300),.36);R.textAlign="left",R.font="21px Geist, sans-serif",R.fillText("B E N C H F O R M",55,1382),R.textAlign="right",R.font="18px Geist, sans-serif",R.fillText("CUTTING MAT    /    MODEL SPACE",1745,1382)}),r=10332078,a=2370354,l=13736530,h=14912318;function c(R,B,ee,G,b,y=o.props,U=0){let W=B.isMaterial?B:new At({color:B,roughness:U?.35:.63,metalness:U}),te=new Xe(R,W);return te.position.set(ee,G,b),te.castShadow=te.receiveShadow=!0,y.add(te),te}let u=(R,B,ee,G,b,y,U,W=0,te=o.props,j=0)=>c(W?new to(G,b,y,3,W):new tn(G,b,y),U,R,B,ee,te,j),d=(R,B,ee,G,b,y,U=o.props,W=32,te=G,j=0)=>{let Se=c(new Sn(G,te,b,W),y,R,B,ee,U,j);return Se.rotation.x=Math.PI/2,Se},f=(R,B,ee,G,b=o.props,y=ee,U=24,W=0)=>{let te=new A(...R),j=new A(...B),Se=j.clone().sub(te),ae=te.add(j).multiplyScalar(.5),ve=c(new Sn(y,ee,Se.length(),U),G,ae.x,ae.y,ae.z,b,W);return ve.quaternion.setFromUnitVectors(new A(0,1,0),Se.normalize()),ve},p=(R,B,ee,G=0)=>{let b=new Ye;return o.props.add(b),b.position.set(R,B,ee),b.rotation.z=G,b};function _(R,B,ee,G,b,y,U=o.bench){let W=c(new _n(G,b),new At({map:y,roughness:.77}),R,B,ee,U);return W.castShadow=!1,W}let x=t(256,256,R=>{let B=R.createRadialGradient(128,128,20,128,128,128);B.addColorStop(0,"#0009"),B.addColorStop(1,"#0000"),R.fillStyle=B,R.fillRect(0,0,256,256)});function g(R,B,ee,G,b,y=o.props){let U=c(new _n(G,b),new ct({map:x,transparent:!0,depthWrite:!1,opacity:.68}),R,B,ee,y);return U.castShadow=U.receiveShadow=!1,U}let m=-.023,S=new At({map:n,roughness:.59});u(0,.04,-.088,3.65,2.08,.13,S,.027,o.bench),u(0,0,-.012,1.82,1.42,.022,1325625,.01,o.bench),_(0,0,-6e-4,1.8,1.4,s);for(let R of[-1.57,1.57]){for(let B of[-.79,.87])u(R,B,-.83,.115,.115,1.37,a,.009,o.bench,.22);u(R,.04,-.206,.122,1.78,.118,a,.009,o.bench),u(R,.04,-1.47,.125,1.78,.1,a,.01,o.bench)}u(0,.855,-.32,3.1,.09,.22,a,.008,o.bench),u(0,-.31,-.249,2.73,1.08,.19,5715231,.008,o.bench);for(let R of[-.69,.69]){u(R,-.865,-.248,1.36,.069,.169,S,.009,o.bench),u(R,-.923,-.24,.38,.032,.025,a,.006,o.bench,.3);for(let B of[-1,1])u(R+B*.16,-.906,-.24,.021,.05,.022,a,.003,o.bench)}u(0,0,-1.546,60,60,.04,3291198,0,o.bench),g(0,0,-1.524,6.1,3.6,o.bench);let w=t(1400,122,(R,B,ee)=>{let G=R.createLinearGradient(0,0,0,ee);G.addColorStop(0,"#909ca2"),G.addColorStop(.45,"#e3e5e4"),G.addColorStop(1,"#acb2b6"),R.fillStyle=G,R.fillRect(0,0,B,ee),R.fillStyle="#41484c",R.font="bold 19px Consolas",R.textAlign="center";for(let b=0;b<=130;b++){let y=30+b*10;R.fillRect(y,0,2,b%10===0?40:b%5===0?30:17),R.fillRect(y,ee-14,2,14),b%10||R.fillText(b/10,y,69)}}),v=p(-.11,-.85,m,.026);u(0,0,.008,1.42,.134,.016,r,.005,v,.35),_(0,0,.0162,1.41,.126,w,v),d(.67,0,.017,.017,.002,a,v);let P=p(1.285,.48,m,-.06);g(0,0,.001,1,.91,P),u(0,0,.025,.61,.59,.046,a,.021,P);for(let R of[-1,1])u(.294*R,0,.065,.024,.595,.114,4410194,.009,P),u(0,.284*R,.065,.61,.024,.114,4410194,.009,P);u(0,0,.066,.018,.57,.09,5594985,.005,P),u(0,0,.066,.57,.018,.09,5594985,.005,P);for(let R of[-1,1])for(let B of[-1,1])for(let ee=0;ee<4;ee++){let G=R*.143+(ee%2-.5)*.115,b=B*.143+(Math.floor(ee/2)-.5)*.113,y=R*B>0?l:r;if(B>0)d(G,b,.071,.046,.044,y,P,6,.046,.53).rotation.y=e(),d(G,b,.094,.021,.003,2565674,P);else{let U=c(new pi(.031,.009,8,28),y,G,b,.059,P,.45);U.scale.z=.7,R<0&&d(G,b,.079,.017,.06,r,P,18,.017,.5)}}let I=p(1.23,-.364,m+.079,1.11),C=(R,B,ee,G,b=ee,y=0)=>f([R,0,0],[B,0,0],ee,G,I,b,32,y);g(-.16,0,-.078,.85,.21,I),C(-.53,-.5,.059,a,.079),C(-.5,-.155,.079,2502713),C(-.478,-.453,.081,h),C(-.17,-.1,.079,a,.046),C(-.106,-.054,.061,h),C(-.054,-.028,.044,a),C(-.028,.46,.017,r,.017,.6),C(.46,.51,.017,6450808,.004,.58);for(let R=0;R<12;R++){let B=R*Math.PI/6;u(-.305,.076*Math.cos(B),.076*Math.sin(B),.235,.011,.014,4805722,.004,I).rotation.x=B}let L=p(-1.172,-.346,m+.027,1.3);f([-.405,0,0],[.385,0,0],.027,15971898,L,.027,6),f([-.464,0,0],[-.402,0,0],.026,13133907,L),f([-.414,0,0],[-.366,0,0],.028,r,L,.028,16,.5),f([.385,0,0],[.465,0,0],.027,16043917,L,.006),f([.456,0,0],[.483,0,0],.009,2435114,L,.001);let M=-1.48,T=.64;g(M,T,m+.001,.66,.61),d(M,T,.014,.214,.074,a,o.props,56,.231,.29),d(M,T,.053,.156,.015,4410451),d(M+.085,T-.071,.067,.029,.021,l);let N=[M,T,.075],z=[-1.665,.79,.649],H=[-1.108,.656,1];for(let R of[-1,1]){let B=ee=>[ee[0],ee[1]+R*.034,ee[2]];f(B(N),B(z),.018,a),f(B(z),B(H),.018,a)}for(let R of[N,z,H]){let[B,ee,G]=R;f([B,ee-.061,G],[B,ee+.061,G],.044,a),f([B,ee-.065,G],[B,ee+.065,G],.021,l)}let q=p(...H);q.quaternion.setFromUnitVectors(new A(0,0,1),new A(-.46,.28,.84).normalize()),d(0,0,-.074,.084,.152,a,q,48,.084,.26),d(0,0,-.119,.088,.021,l,q),nb=d(0,0,-.218,.09,.148,2699577,q,64,.202,.3),d(0,0,-.29,.206,.018,l,q,64),Ic=d(0,0,-.301,.196,.008,16777215,q,64),Ic.material=new ct({color:16774094}),Si.position.copy(new A(0,0,-.32).applyQuaternion(q.quaternion).add(q.position));let Q=4345947,$=5662064,oe=2699835,Z=14343381,ue=2391681,ge=15172414,Le=12142645,We=new Ye;o.bench.add(We);let ze=new Ye,_t=new Ye;We.add(ze,_t),We.userData={rear:ze,left:_t};let Re=(R,B,ee,G,b,y,U,W=0)=>u(R,B,ee,G,b,y,U,W,ze),J=(R,B,ee,G,b,y,U,W=0)=>u(R,B,ee,G,b,y,U,W,_t),ie=(R,B,ee,G,b,y)=>{let U=_(R,B,ee,G,b,y,ze);return U.rotation.x=Math.PI/2,U},Me=(R,B="#263238",ee="#f9e6bb")=>t(512,90,(G,b,y)=>{G.fillStyle=B,G.fillRect(0,0,b,y),G.fillStyle=ee,G.font="600 47px Geist, sans-serif",G.textAlign="center",G.fillText(R,b/2,61,480)});Re(0,1.93,.78,8.54,.12,4.62,$),J(-4.22,-.42,.78,.12,4.7,4.62,Q);for(let R=-4;R<4.15;R+=.54)Re(R,1.86,.75,.012,.012,4.55,4543582);for(let R of[-1.44,3.03])Re(0,1.83,R,8.5,.1,.135,oe),J(-4.13,-.46,R,.1,4.7,.135,oe);let Ve=t(1024,1024,(R,B,ee)=>{R.fillStyle="#454d52",R.fillRect(0,0,B,ee);for(let G=0;G<25e3;G++)R.fillStyle=e()>.5?"#ffffff0a":"#00000010",R.fillRect(e()*B,e()*ee,2,2);R.strokeStyle="#343c41",R.lineWidth=3;for(let G=0;G<=1024;G+=128)R.beginPath(),R.moveTo(G,0),R.lineTo(G,1024),R.moveTo(0,G),R.lineTo(1024,G),R.stroke()});_(0,-1.98,-1.525,8.5,8,Ve,We);let Ce=t(2048,1024,(R,B,ee)=>{R.fillStyle="#263239",R.fillRect(0,0,B,ee);for(let G=20;G<B;G+=40)for(let b=20;b<ee;b+=40)R.fillStyle="#58616a",R.beginPath(),R.arc(G,b+2,6,0,7),R.fill(),R.fillStyle="#10191f",R.beginPath(),R.arc(G,b,6,0,7),R.fill()});Re(0,1.8,1.38,4.56,.1,2.31,S,.024),ie(0,1.747,1.38,4.43,2.18,Ce),Re(0,1.563,2.57,4.76,.55,.082,S,.014);let et=new ct({color:16772553});Re(0,1.333,2.512,4.55,.038,.036,et);let Wt=new Gi(16769461,1,3.5,2);Wt.position.set(0,.98,2.3),ze.add(Wt),We.userData.light=Wt;let D=(R,B)=>{f([R,1.74,B],[R,1.57,B],.014,r,ze),f([R,1.57,B],[R,1.57,B+.035],.014,r,ze)};function xt(R,B,ee,G,b,y=1.636,U=Math.PI*2){let W=c(new pi(ee,G,8,32,U),b,R,y,B,ze,.34);return W.rotation.x=Math.PI/2,W}for(let R=0;R<5;R++){let B=-1.99+R*.241,ee=2.21,G=.88-R*.071;D(B,ee+.058),xt(B,ee,.065,.021,13160657),Re(B,1.64,ee-G*.5,.075,.039,G-.09,12502988,.015),Re(B,1.614,ee-G*.5,.036,.009,G-.24,8819611,.004);let b=xt(B,ee-G,.081-R*.005,.032,13160657,1.64,4.7);b.rotation.z=-.76}for(let R=0;R<2;R++){let B=-.72+.36*R,ee=1.97;for(let G of[-1,1])D(B+G*.061,ee+.032),f([B+G*.1,1.64,ee-.48],[B,1.64,ee],.046,R?ge:ue,ze,.032),f([B,1.64,ee],[B-G*.044,1.64,ee+.245],.051,r,ze,.015);f([B,1.58,ee],[B,1.69,ee],.058,12699855,ze)}Re(1.49,1.605,1.95,1.2,.23,.065,1383714,.012);for(let R=0;R<6;R++){let B=.994+.197*R;d(B,1.602,2.12,.061,.31,R%2?ge:a,ze),d(B,1.602,2.248,.064,.048,R%2?a:ge,ze),d(B,1.602,1.68,.016,.58,r,ze)}D(.45,2.06),Re(.45,1.64,1.79,.1,.08,.85,S,.02),Re(.45,1.64,2.18,.44,.135,.15,9674148,.024),Re(.64,1.64,2.18,.072,.17,.18,a,.01);for(let[R,B]of[[-1.88,ue],[-1.25,11355446],[1.67,14787396]]){D(R,1.114);for(let ee=0;ee<4;ee++)xt(R,.883,.19+.015*ee,.021,B,1.64-ee*.024);f([R+.21,1.6,.91],[R+.15,1.57,.492],.016,B,ze),d(R+.15,1.57,.46,.023,.086,a,ze)}for(let R=0;R<5;R++){let B=-.755+R*.407;Re(B,1.59,.76,.382,.29,.25,R===3?ge:2388107,.019),Re(B,1.588,.887,.335,.24,.01,1320235),ie(B,1.441,.77,.24,.05,Me(["M2   /   6","M3   /   8","M3   /   12","INSERTS","WASHERS"][R],"#e0decf","#1f2a30"))}function Ge(R,B){Re(R,1.079,-.84,B,.94,1.28,1976623,.025),Re(R,1.05,-.147,B+.06,1.04,.091,S,.018);for(let ee=0;ee<5;ee++){let G=-.335-ee*.245;Re(R,.592,G,B-.07,.044,.218,R<0?ue:Le,.009),Re(R,.558,G+.062,B-.15,.045,.037,r,.006),Re(R-B*.33,.563,G-.025,.18,.015,.056,Z)}}Ge(-3.069,1.34),Ge(3.06,1.53),Re(3.07,1.14,.291,1.22,.52,.73,12765638,.055);let Fe=t(512,336,(R,B,ee)=>{R.fillStyle="#102633",R.fillRect(0,0,B,ee),R.lineWidth=1,R.strokeStyle="#335362";for(let G=0;G<B;G+=32)R.beginPath(),R.moveTo(G,0),R.lineTo(G,ee),R.moveTo(0,G),R.lineTo(B,G),R.stroke();for(let G=0;G<2;G++){R.lineWidth=4,R.strokeStyle=G?"#94f2ec":"#f7be4f",R.beginPath();for(let b=0;b<B;b++)R.lineTo(b,105+G*140+48*Math.sin(b*.048+G*2));R.stroke()}R.fillStyle="#a9eeda",R.font="18px Consolas",R.fillText("CH1     CH2       5 ms/div",16,28)});Re(2.91,.875,.307,.776,.04,.53,a,.014),ie(2.91,.852,.307,.73,.48,Fe);for(let R of[3.405,3.55])for(let B of[.17,.34,.51])f([R,.88,B],[R,.806,B],.049,B===.51?ue:a,ze);for(let R of[2.62,3.48])Re(R,1.1,-.061,.16,.34,.08,a);for(let R=0;R<3;R++){let B=1.02+R*.606;Re(-3.12,1.549,B,1.526,.56,.058,S,.012);for(let ee=0;ee<3;ee++){let G=-3.608+ee*.492;if(R===1){f([G,1.36,B+.237],[G,1.661,B+.237],.177,[ge,Z,ue][ee],ze);for(let b of[1.34,1.67])f([G,b,B+.237],[G,b+.026,B+.237],.211,a,ze),f([G,b-.012,B+.237],[G,b,B+.237],.064,r,ze)}else Re(G,1.56,B+.224,.45,.45,.375,ee===2?5859956:3358278,.024),Re(G,1.56,B+.404,.465,.46,.04,a,.009),ie(G,1.329,B+.237,.26,.06,Me(["TOOLS","CABLES","PARTS"][ee],"#dfdfd6","#33414a"))}}let we=t(660,830,(R,B,ee)=>{R.fillStyle="#1c4358",R.fillRect(0,0,B,ee),R.strokeStyle="#d0e8e6",R.lineWidth=3,R.strokeRect(25,25,610,780),R.fillStyle="#e3eeea",R.font="620 34px Geist, sans-serif",R.fillText("BENCHFORM   /   01",64,100),R.font="22px Geist, sans-serif",R.fillText("ROTARY STAGE     \u2022     ASSEMBLY",64,144);for(let G=0;G<4;G++){let b=260+G*105;for(let y of[0,18])R.beginPath(),R.ellipse(325,b+y,192,57,0,0,7),R.stroke();R.beginPath(),R.ellipse(325,b,85,27,0,0,7),R.stroke()}R.setLineDash([11,9]);for(let G of[180,325,470])R.beginPath(),R.moveTo(G,188),R.lineTo(G,702),R.stroke();R.fillText("MECHANICAL STUDY      REV. J",68,760)});Re(3.08,1.809,1.827,1.32,.09,1.628,a,.02),ie(3.08,1.76,1.827,1.23,1.55,we),J(-4.135,-.425,1.33,.054,3.58,2.54,oe),J(-4.095,-.425,1.33,.025,3.42,2.389,new ct({color:12441310}));for(let R of[-1.32,-.425,.47])J(-4.053,R,1.33,.078,.053,2.395,oe);J(-4.05,-.425,1.43,.078,3.42,.058,oe),J(-4.01,-.425,.095,.35,3.64,.08,S),o.bench.userData.room=We;let ut=p(-1.515,-.395,m);g(0,0,.001,.55,.47,ut),d(0,0,.129,.162,.25,14538439,ut,44,.121),d(0,0,.243,.169,.037,15854039,ut,48),d(0,0,.263,.146,.006,4272939,ut);for(let R=0;R<23;R++){let B=R*2.4,ee=1.22-R*.046,G=.246-R*.0035,b=c(new Vn(1,14,10),[5604186,7444580,4157782,10072946][R%4],0,0,0,ut),y=new A(Math.cos(B)*Math.sin(ee),Math.sin(B)*Math.sin(ee),Math.cos(ee));b.position.copy(y).multiplyScalar(G*.52),b.position.z+=.253,b.quaternion.setFromUnitVectors(new A(0,0,1),y),b.scale.set(.041,.046,G*.55)}Ti()}async function ib(){let i=await fetch("motion.bin");if(!i.ok)throw Error("Cannot load the assembly motion file.");let e=await i.arrayBuffer(),t=new DataView(e).getUint32(0,!0),n=t+4,s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=(a,l)=>new Float32Array(e,n+a,l);for(let a of s.parts){let l=new st;l.setAttribute("position",new Nt(r(a.v,a.n),3)),l.setIndex(new Nt(new Uint32Array(e,n+a.f,a.count),1)),l.computeVertexNormals(),l.computeBoundingBox();let h=/^Shell|Head faceplate|Head head_(mic|back)|Fixed skirt/.test(a.name)?"#e2e6e5":/eye_rings|camera_ring/.test(a.name)?"#24292d":a.name==="Head display_pack"?"#23566c":a.c,c=new Xe(l,new At({color:h,roughness:.54,metalness:/race|M3|M2|Rod/.test(a.name)?.38:.04,side:qt}));c.name=a.name,c.matrixAutoUpdate=!1,c.castShadow=!0,c.receiveShadow=!/^Shell|Head faceplate|Fixed skirt/.test(a.name),a.object=c,a.keys=r(a.track,s.frames*16),a.outer=/^Shell|^Fixed skirt|^Head (faceplate|head_back|head_mic)|Body cover/.test(a.name),o.rig.add(c)}for(let[a,l]of s.wires.entries())l.points=r(l.pos,s.frames*l.n*3),l.obj=new Ds(new Sn(l.r,l.r,1,7),new At({color:[3850662,15110456,4427244,13357281,15946809,4827274,15383096,9990109,2725571][a]}),l.n-1),l.obj.frustumCulled=!1,o.wireGroup.add(l.obj);o.study=s}async function Fu(i){if(i&&!o.study){Ot("Loading Revision J\u2026",0);try{await(o.setupPromise??=ib())}catch(e){Ot(e.message),o.setupPromise=null;return}Ot("")}o.mode===1&&(ps(),K.resetTrial(),o.showRig=i,o.elapsed=0,o.angle=0,o.start=null,o.spin=!1,o.tool="",o.poseIndex=0,o.selected="",o.checking=!1,Gt(),K.refresh?.(),K.fit?.(),K.bars?.(),K.panel?.(),Pt()&&fa())}var da=new vt,sb=new A(0,1,0),Cc=new A,Pc=new A,Qp=new A,em=new A,Nu=new A,rb=new De,ob=new De,Uu=new A,tm=new A,Ou=new Ut,nm=new Ut,im=new A,ab=new A;function yn(i){if(Pt()){oi();return}if(!Je())return;let e=Math.max(0,Math.min(o.study.frames-1,i)),t=Math.floor(e),n=Math.min(o.study.frames-1,t+1),s=e-t;o.poseIndex=Math.round(e);for(let r of o.study.parts){let a=r.object;a.visible=!(o.inside&&r.outer),s<.001||t===n?a.matrix.fromArray(r.keys,t*16).transpose():(rb.fromArray(r.keys,t*16).transpose().decompose(Uu,Ou,im),ob.fromArray(r.keys,n*16).transpose().decompose(tm,nm,ab),Uu.lerp(tm,s),Ou.slerp(nm,s),a.matrix.compose(Uu,Ou,im)),a.matrixWorldNeedsUpdate=!0,a.material.emissive.set(o.picked===r?8405275:0)}if(o.wireGroup.visible=o.leadsOn,o.leadsOn)for(let r of o.study.wires){let a=t*r.n*3,l=n*r.n*3;for(let h=0;h<r.n-1;h++,a+=3,l+=3)Cc.fromArray(r.points,a),Pc.fromArray(r.points,a+3),s>=.001&&t!==n&&(Qp.fromArray(r.points,l),em.fromArray(r.points,l+3),Cc.lerp(Qp,s),Pc.lerp(em,s)),Nu.subVectors(Pc,Cc),da.position.lerpVectors(Cc,Pc,.5),da.scale.set(1,Nu.length()+.22,1),da.quaternion.setFromUnitVectors(sb,Nu.normalize()),da.updateMatrix(),r.obj.setMatrixAt(h,da.matrix);r.obj.instanceMatrix.needsUpdate=!0}if(V("#scrub")){let r=+((o.study.frames-1)/o.study.fps).toFixed(2);V("#scrub").value=o.poseIndex,V("#time").textContent=(e/o.study.fps).toFixed(2)+" / "+r+" s";let a=o.study.angles[t],l=o.study.angles[n],h=c=>a[c]+(l[c]-a[c])*s;V("#readout").textContent="Body "+h(0).toFixed(1)+"\xB0  \xB7  Head R "+h(1).toFixed(1)+"\xB0  P "+h(2).toFixed(1)+"\xB0  Y "+h(3).toFixed(1)+"\xB0",V("#motors")&&(V("#motors").innerHTML=[4,5,6,7,8,9].map((c,u)=>$t("Motor "+u,h(c).toFixed(2)+"\xB0")).join(""))}ht()}function om(){let i=Je();o.rig.visible=i,o.group.visible=!i,o.stage.classList.toggle("study",i),i&&(o.rig.scale.setScalar(o.span/330),o.rig.position.copy(o.bench.position),o.rig.position.z+=67*o.span/330,yn(o.poseIndex)),V("#share").hidden=i,V("#history").hidden=i,V("#print").hidden=i,V("#reload").hidden=i,V("#test").hidden=o.mode===1||!Qs()&&!o.model.hasStudy}function Gt(){hn(o.probe),o.probePts=[],o.probeDistance="",o.badge&&(o.badge.textContent="")}function Lc(i){let e=o.canvas.getBoundingClientRect();o.ray.setFromCamera({x:2*(i.clientX-e.left)/e.width-1,y:1-2*(i.clientY-e.top)/e.height},o.camera);let t=o.ray.intersectObjects(o.study.parts.filter(n=>n.object.visible).map(n=>n.object),!1)[0];if(o.picked=o.study.parts.find(n=>n.object===t?.object),!o.picked){o.badge.textContent="",yn(o.poseIndex);return}if(o.checking){o.probePts.length===2&&Gt();let n=o.rig.worldToLocal(t.point.clone());o.probePts.push(n);let s=new Xe(new Vn(2.4,16,8),new ct({color:16758860,depthTest:!1}));if(s.position.copy(n),s.renderOrder=7,o.probe.add(s),o.probePts.length===2){let r=new ln(new st().setFromPoints(o.probePts),new Vt({color:16766300,depthTest:!1}));r.renderOrder=6,o.probe.add(r),o.probeDistance="Mesh distance \u2248 "+o.probePts[0].distanceTo(o.probePts[1]).toFixed(2)+" mm"}o.badge.textContent=o.probeDistance||"Pick the second point"}else o.badge.textContent=o.picked.name+" \xB7 "+Dn(o.picked.object.geometry.boundingBox.getSize(new A).toArray());yn(o.poseIndex)}function am(){let i=V("#source");if(i.hidden=o.mode!==1,o.mode!==1)return;let e=o.model.joints?.length||(o.model.joint?1:0);i.innerHTML=(o.model.hasStudy?'<select id="subject" aria-label="Simulation model"><option value="rig">Reachy 120% \xB7 Rev J</option><option value="model">'+fe(o.model.title)+"</option></select>":"<span>"+fe(o.model.title)+"</span>")+"<small>"+(Je()?"Recorded \xB7 "+o.study.frames+" poses":e?"MuJoCo \xB7 "+e+(e===1?" joint":" joints"):"MuJoCo \xB7 rigid body")+"</small>",V("#subject")&&(V("#subject").value=Je()?"rig":"model",V("#subject").onchange=t=>Fu(t.target.value==="rig")),!(!Je()||Pt())&&(V("#bottom").innerHTML='<div class="row playback">'+rt("restart","","Restart","","Restart")+rt("play",o.start===null?"play":"pause",o.start===null?"Play motion":"Pause","","")+'<input id="scrub" aria-label="Motion frame" type="range" min="0" max="'+(o.study.frames-1)+'" value="'+o.poseIndex+'"><span id="time"></span><select id="rate" aria-label="Speed">'+[.25,.5,1,2].map(t=>'<option value="'+t+'" '+(t===o.runSpeed?"selected":"")+">"+t+"\xD7</option>").join("")+'</select></div><div class="row lower"><span id="readout"></span><button id="cutaway" class="'+(o.inside?"on":"")+'">Cutaway</button><button id="probe" class="'+(o.checking?"on":"")+'">Measure</button></div>',se("restart",()=>{o.start=null,o.elapsed=0,o.checking=!1,Gt(),o.spin=!1,yn(0),K.fit?.(),K.bars?.(),K.panel?.()}),se("play",()=>K.play?.()),se("cutaway",()=>{o.inside=!o.inside,o.leadsOn=o.inside,Gt(),o.picked=null,K.bars?.(),K.panel?.()}),se("probe",()=>{o.checking=!o.checking,o.start=null,Gt(),K.bars?.(),o.checking&&(o.badge.textContent="Pick two points \xB7 paused")}),V("#rate").onchange=t=>{o.runSpeed=+t.target.value,o.start!==null&&(o.start=performance.now()-o.elapsed/o.runSpeed)},V("#scrub").oninput=t=>{K.dismissGuide(),o.start=null,o.elapsed=+t.target.value*1e3/o.study.fps,Gt(),yn(+t.target.value),V("#play").innerHTML=kt("play"),V("#play").setAttribute("aria-label","Play motion")},yn(o.poseIndex))}function lm(){o.side.innerHTML='<h3>Motion study</h3><p>Jump to a recorded pose</p><div class="segments"><button data-pose="0">Home</button><button data-pose="30">Left</button><button data-pose="60">Right</button><button data-pose="90">Tilt</button></div>'+Ht("loop","Loop playback",o.repeat)+Ht("wires","Cable paths",o.leadsOn)+Ht("spin","Orbit camera",o.spin)+Ht("props","Desk accessories",o.showTools)+Ht("lamp","Task lamp",o.lampOn)+'<hr><h3>Motor angles</h3><div id="motors"></div><p>Revision J \xB7 20 frames/s. Recorded CAD poses and routed cables. No live hardware, contact or load analysis.</p>',gt("[data-pose]","pose",i=>{K.dismissGuide(),o.start=null,o.checking=!1,Gt(),o.elapsed=+i*1e3/o.study.fps,yn(+i),K.bars?.()}),V("#loop").onchange=i=>o.repeat=i.target.checked,V("#wires").onchange=i=>{o.leadsOn=i.target.checked,yn(o.poseIndex)},V("#spin").onchange=i=>{o.spin=i.target.checked,o.stamp=0,ht()},V("#lamp").disabled=!o.showTools,V("#props").onchange=i=>{o.showTools=i.target.checked,V("#lamp").disabled=!o.showTools,Ti()},V("#lamp").onchange=i=>{o.lampOn=i.target.checked,Ti()},yn(o.poseIndex)}function cm(){if(o.mode!==1||!o.bench?.userData?.room)return;let i=o.bench.userData.room;i.visible=o.deskView!==2,i.userData.rear.visible=o.camera.position.y<o.bench.position.y+o.span*1.8,i.userData.left.visible=o.camera.position.x>o.bench.position.x-o.span*4,i.userData.light.intensity=o.span*o.span*1.15,i.userData.light.distance=o.span*3.5}var sr=()=>Array(7).fill(0),hm=["Body turn","Head roll","Head pitch","Head yaw","Forward","Side","Lift"],dm=[20,16,16,24,12,12,14],Dc=[0,-1.027,1.027,-1.027,1.027,-1.027,1.027],er=!0,un=0,ga=.5,_a=.25,tr="",ai=!1,It,Nn=sr(),Ei,rr=!1,no=0,io=0,nr="",ms,fm=(i,e)=>Math.max(-e,Math.min(e,i)),Pt=()=>Je()&&o.model.hasReachy&&er,wi=(i,e)=>{let t=V(i);t&&(t.textContent=e)},pa=i=>Math.abs(i)<.05?"0.0":i.toFixed(1),pm=i=>{let e=i.split(" ")[0];return e==="Shell"||e==="Body"?"Body":e==="Fixed"||e==="Head"?e:e+i.slice(-1)},ma=new vt,Bu=new A,ku=new A,zu=new A,lb=new A(0,1,0);function oi(){if(!Pt())return;let i=It?.contacts[0],e=new Set(It?.contacts.flatMap(t=>[t.a,t.b])||[]);for(let t of o.study.parts){let n=t.object;n.visible=!(o.inside&&t.outer),It?n.matrix.fromArray(It.transforms[pm(t.name)]).transpose():n.matrix.identity(),n.matrixWorldNeedsUpdate=!0,n.material.emissive.set(e.has(t.name)?10955283:o.picked===t?6570018:0)}ms||(ms=new Xe(new Vn(2.8,20,12),new ct({color:16738376,transparent:!0,depthTest:!1})),ms.renderOrder=12,o.rig.add(ms)),ms.visible=!!i,i&&ms.position.fromArray(i.point),o.wireGroup.visible=o.leadsOn,o.leadsOn&&It&&o.study.wires.forEach((t,n)=>{let s=It.wires[n],r=s.points,a=t.name===tr,l=e.has(t.name),h=t.obj.material;h.emissive.set(l?14691596:a?12085782:0),h.depthTest=!a,t.obj.renderOrder=a?10:0;for(let c=0;c<t.n-1;c++)ku.fromArray(r,c*3),zu.fromArray(r,c*3+3),Bu.subVectors(zu,ku),ma.position.lerpVectors(ku,zu,.5),ma.scale.set(a?1.25:1,Bu.length()+.2,a?1.25:1),ma.quaternion.setFromUnitVectors(lb,Bu.normalize()),ma.updateMatrix(),t.obj.setMatrixAt(c,ma.matrix);t.obj.instanceMatrix.needsUpdate=!0}),so(),ht()}function so(){let i=It?.contacts[0],e=It?.pose||sr(),t=V("#liveStatus");o.stage.setAttribute("aria-busy",String(rr));let n=V("#contactReport");if(n&&(n.hidden=!i,n.innerHTML=i?It.contacts.map(r=>"<div><b>"+fe(r.a)+" / "+fe(r.b)+"</b><br>"+r.point.map(a=>a.toFixed(1)).join(" \xB7 ")+" mm</div>").join(""):""),!t)return;t.className=i||nr?"stop":It?"":"wait",t.textContent=nr||(i?"Stopped \xB7 "+i.a+" / "+i.b:It?ai?"Paused":rr?"Solving motion":"No contact at pose":"Building contact meshes\u2026");let s=It?.wires.reduce((r,a)=>r.tension>a.tension?r:a);wi("#peakLoad",s?.tension?s.name+" \xB7 "+s.tension.toFixed(2)+" N":"0.00 N"),wi("#reachRead","Body "+pa(e[0])+"\xB0   \xB7   Head R "+pa(e[1])+"\xB0  P "+pa(e[2])+"\xB0  Y "+pa(e[3])+"\xB0");for(let r=0;r<7;r++){let a=V("#axis"+r);if(!a)continue;let l=un===0?e[r]:It?.motors[r]??Dc[r],h=un===0&&r>=4?" mm":"\xB0";(document.activeElement!==a||!rr)&&(a.value=un===0?Nn[r]:Ei?.[r]??l),a.style.setProperty("--level",(+a.value-Number(a.min))/(Number(a.max)-Number(a.min))*100+"%"),wi("#actual"+r,pa(l)+h),un===1&&wi("#effort"+r,((It?.torque[r]||0)*1e3).toFixed(1)+" mN\xB7m")}It?.wires.forEach((r,a)=>{wi("#load"+a,r.tension.toFixed(3)+" N");let l=V("#meter"+a);l&&(l.style.width=Math.min(100,r.tension*50)+"%"),r.name===tr&&wi("#wireDetail",r.name+"   \xB7   "+r.length.toFixed(1)+" mm routed   /   "+r.rest.toFixed(1)+" mm rest")})}async function Hu(){if(!Pt()||ai||rr)return;rr=!0,nr="",so();let i=no;try{for(let e=0;e<120;e++){if(i!==no||!Pt()||ai)return;let t=io,n=performance.now(),s=await fetch("reachy",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pose:It?.pose||sr(),velocity:It?.velocity||sr(),target:Nn,motors:Ei,slack:ga,stiffness:_a})}),r=await s.json();if(i!==no||!Pt()||ai)return;if(!s.ok){if(t!==io)continue;nr=r.error||"Motion unavailable",Nn=It?.pose.slice()||sr(),Ei=void 0;return}if(It=r,Ei&&t===io&&(Nn=r.target.slice()),oi(),r.done&&t===io){r.contacts.length&&(Nn=r.pose.slice(),Ei=void 0,o.inside===!1&&o.leadsOn&&(o.inside=!0,K.bars(),oi()));return}await new Promise(a=>setTimeout(a,Math.max(0,40-(performance.now()-n)))),t!==io&&(e=0)}nr="Motion did not settle"}catch(e){i===no&&(nr=e.message)}finally{i===no&&(rr=!1,so())}}function ir(i,e){if(!Pt())return;let t=o.checking;o.checking=!1,Gt(),o.picked=null,ai=!1,t&&K.bars(),Nn=i.map((n,s)=>fm(n,dm[s])),Ei=e,io++,wi("#hold","Pause"),Hu(),so()}function ps(){no++,rr=!1,o.stage.removeAttribute("aria-busy"),ms&&(ms.visible=!1);for(let i of o.study?.wires||[])i.obj.material.depthTest=!0,i.obj.material.emissive.set(0),i.obj.renderOrder=0}function Gu(){ps(),It=null,nr="",Nn=sr(),Ei=void 0,ai=!1,o.picked=null,o.checking=!1,Gt(),K.bars(),wi("#hold","Pause"),oi(),Hu()}function fa(){Pt()&&(un=0,tr="",o.start=null,o.inside=!1,o.leadsOn=!0,o.tool=innerWidth>810?"rotate":"",o.deskView=1,o.checking=!1,Gt(),o.picked=null,K.fit(),K.bars(),K.panel(),Gu())}function um(i){ps(),K.resetTrial(),er=i,o.start=null,o.elapsed=0,o.poseIndex=0,o.checking=!1,o.picked=null,Gt(),Pt()?fa():(o.inside=!1,o.leadsOn=!1,o.tool="",o.deskView=0,K.refresh(),K.fit(),K.bars(),K.panel())}function Uc(i){if(i==="KeyR")Gu();else if(i==="Space")V("#hold")?.click();else if(i==="ArrowLeft"||i==="ArrowRight"){let e=Nn.slice();e[0]+=i==="ArrowLeft"?2:-2,ir(e)}}function mm(i){let e=i.object.name;if(e.startsWith("Fixed"))return null;let t=e.match(/^(?:Rod|Lower|Upper|Horn|Ball|Pin) (\d)$/);return{name:e,part:pm(e),axis:t?Number(t[1])+1:0,pose:It?.pose.slice()||sr(),motors:It?.motors.slice()||Dc.slice()}}function gm(i,e,t,n){if(i.axis){let s=i.motors.slice();s[i.axis]+=fm(-t*32,14),ir(i.pose,s)}else{let s=i.pose.slice();i.part==="Head"?(s[n?1:3]+=e*36,s[n?6:2]-=t*32):s[0]+=e*38,ir(s)}}function _m(){o.stage.classList.toggle("liveRig",!!Pt()),!(!Je()||!o.model.hasReachy)&&(V("#source small")?.remove(),V("#source").insertAdjacentHTML("beforeend",'<div id="modes"><button id="liveMode">Live</button><button id="replayMode">Replay</button></div>'),V("#liveMode").setAttribute("aria-pressed",String(er)),V("#replayMode").setAttribute("aria-pressed",String(!er)),se("liveMode",()=>{er||um(!0)}),se("replayMode",()=>{er&&um(!1)}),er&&(V("#rotateHint").hidden=!0,V("#bottom").innerHTML=`<div class="liveInfo"><b id="liveStatus" role="status"></b><button id="peakLoad" title="Highest estimated cable tension"></button></div>
 <small id="reachRead"></small><div class="liveButtons"><button id="restart">Home</button><button id="hold">${ai?"Resume":"Pause"}</button><i></i>
 <button id="cutaway" aria-pressed="${o.inside}">Cutaway</button><button id="leadView" aria-pressed="${o.leadsOn}">Cables</button><button id="probe" aria-pressed="${o.checking}">Measure</button></div>`,se("restart",Gu),se("hold",()=>{ai=!ai,ps(),ai||Hu(),K.bars(),oi()}),se("peakLoad",()=>{un=2,o.tool="rotate",K.bars(),K.panel()}),se("cutaway",()=>{o.inside=!o.inside,o.picked=null,Gt(),K.bars(),oi()}),se("leadView",()=>{o.leadsOn=!o.leadsOn,K.bars(),oi()}),se("probe",()=>{o.checking=!o.checking,Gt(),o.checking&&(ai=!0,ps(),o.badge.textContent="Select two points on the robot"),K.bars(),oi()}),so()))}function Vu(i,e,t,n,s,r=".1"){return`<label class="reachSlider"><span>${e}</span><output id="actual${i}"></output>
 <input type="range" aria-label="${e}" id="axis${i}" min="${t}" max="${n}" value="${s}" step="${r}"></label>`}function Nc(){let i=["Pose","Motors","Cables"];o.side.innerHTML=`<div class="liveTitle"><strong>Reachy</strong><small>REV J</small><button id="closeLive" aria-label="Close motion panel">\xD7</button></div>
 <div class="liveTabs">${i.map((t,n)=>`<button data-live="${n}" aria-pressed="${un===n}">${t}</button>`).join("")}</div>
 <div id="contactReport" hidden></div><div id="liveDetail"></div>`;let e=V("#liveDetail");if(se("closeLive",()=>K.openTool("rotate")),gt("[data-live]","live",t=>{un=+t,tr="",Nc(),oi()}),un<2)e.innerHTML=hm.map((t,n)=>{let s=un&&n?30:dm[n];return(n===1||!un&&n===4?"<hr>":"")+Vu(n,un&&n?"M"+(n-1):t,-s,s,un?It?.motors[n]??Dc[n]:Nn[n])+(un?`<small id="effort${n}"></small>`:"")}).join("")+(un?"<p>Signed cable load at each drive. Drag a horn or rod vertically in Cutaway. Infeasible poses stop the move.</p>":"<p>Drag the head to turn and nod. Shift-drag to roll and lift. Drag the body to turn the base.</p>"),hm.forEach((t,n)=>V("#axis"+n).oninput=s=>{if(un===0){let r=Nn.slice();r[n]=+s.target.value,ir(r)}else{let r=(Ei||It?.motors||Dc).slice();r[n]=+s.target.value,ir(Nn,r)}});else{e.innerHTML='<div class="wireList">'+o.study.wires.map((n,s)=>`<button data-wire="${s}" aria-pressed="${n.name===tr}"><span>${fe(n.name)}</span><span class="track"><i id="meter${s}"></i></span><b id="load${s}"></b></button>`).join("")+'</div><small id="wireDetail">Select a lead to trace its path \xB7 bars to 2 N</small><hr>'+Vu(7,"Added slack",0,6,ga)+Vu(8,"Axial stiffness",0,2,_a,".05")+"<p>Assumed spring properties for all nine leads. Only stretched leads pull. Forces are estimates.</p>",gt("[data-wire]","wire",n=>{let s=o.study.wires[+n].name;tr=tr===s?"":s,o.leadsOn=!0,o.inside=!0,Nc(),K.bars(),oi()});let t=()=>{V("#axis7").style.setProperty("--level",ga/6*100+"%"),V("#axis8").style.setProperty("--level",_a/2*100+"%"),wi("#actual7",ga.toFixed(1)+" mm"),wi("#actual8",_a.toFixed(2)+" N/mm")};V("#axis7").oninput=n=>{ga=+n.target.value,t(),ir(Nn,Ei)},V("#axis8").oninput=n=>{_a=+n.target.value,t(),ir(Nn,Ei)},t()}e.insertAdjacentHTML("beforeend",'<details><summary>Workshop</summary><label><input id="props" type="checkbox"> Desk accessories</label><label><input id="lamp" type="checkbox"> Task lamp</label><p>Simulation only \xB7 no hardware connected</p></details>'),V("#props").checked=o.showTools,V("#lamp").checked=o.lampOn,V("#props").onchange=t=>{o.showTools=t.target.checked,Ti()},V("#lamp").onchange=t=>{o.lampOn=t.target.checked,Ti()},so()}var xm={type:"change"},Xu={type:"start"},vm={type:"end"},Oc=new fi,ym=new nn,cb=Math.cos(70*Gs.DEG2RAD),Jt=new A,En=2*Math.PI,bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wu=1e-6,Fc=class extends Jo{constructor(e,t=null){super(e,t),this.state=bt.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cs.ROTATE,MIDDLE:cs.DOLLY,RIGHT:cs.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Ut,this._lastTargetPosition=new A,this._quat=new Ut().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gr,this._sphericalDelta=new Gr,this._scale=1,this._panOffset=new A,this._rotateStart=new ye,this._rotateEnd=new ye,this._rotateDelta=new ye,this._panStart=new ye,this._panEnd=new ye,this._panDelta=new ye,this._dollyStart=new ye,this._dollyEnd=new ye,this._dollyDelta=new ye,this._dollyDirection=new A,this._mouse=new ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ub.bind(this),this._onPointerDown=hb.bind(this),this._onPointerUp=db.bind(this),this._onContextMenu=yb.bind(this),this._onMouseWheel=mb.bind(this),this._onKeyDown=gb.bind(this),this._onTouchStart=_b.bind(this),this._onTouchMove=xb.bind(this),this._onMouseDown=fb.bind(this),this._onMouseMove=pb.bind(this),this._interceptControlDown=vb.bind(this),this._interceptControlUp=bb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xm),this.update(),this.state=bt.NONE}update(e=null){let t=this.object.position;Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=En:n>Math.PI&&(n-=En),s<-Math.PI?s+=En:s>Math.PI&&(s-=En),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=Jt.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let l=new A(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),a=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Oc.origin.copy(this.object.position),Oc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Oc.direction))<cb?this.object.lookAt(this.target):(ym.setFromNormalAndCoplanarPoint(this.object.up,this.target),Oc.intersectPlane(ym,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Wu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wu||this._lastTargetPosition.distanceToSquared(this.target)>Wu?(this.dispatchEvent(xm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?En/60*this.autoRotateSpeed*e:En/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){this.screenSpacePanning===!0?Jt.setFromMatrixColumn(t,1):(Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt)),Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Jt.copy(s).sub(this.target);let r=Jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function hb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function ub(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function db(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vm),this.state=bt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function fb(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=bt.DOLLY;break;case cs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=bt.ROTATE}break;case cs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=bt.PAN}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(Xu)}function pb(i){switch(this.state){case bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function mb(i){this.enabled===!1||this.enableZoom===!1||this.state!==bt.NONE||(i.preventDefault(),this.dispatchEvent(Xu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(vm))}function gb(i){this.enabled!==!1&&this._handleKeyDown(i)}function _b(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=bt.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=bt.TOUCH_PAN;break;default:this.state=bt.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=bt.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=bt.TOUCH_DOLLY_ROTATE;break;default:this.state=bt.NONE}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(Xu)}function xb(i){switch(this._trackPointer(i),this.state){case bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=bt.NONE}}function yb(i){this.enabled!==!1&&i.preventDefault()}function vb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qu(i,e){if(e===su)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Zr||e===ra){let t=i.getIndex();if(t===null){let a=[],l=i.getAttribute("position");if(l!==void 0){for(let h=0;h<l.count;h++)a.push(h);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Zr)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Bc=class extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Qu(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Xi.extractUrlBase(e);a=Xi.resolveURL(c,this.path)}else a=Xi.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},h=new Hr(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},l={},h=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(h.decode(new Uint8Array(e,0,4))===wm){try{a[Qe.KHR_BINARY_GLTF]=new pd(e)}catch(d){s&&s(d);return}r=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(h.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new bd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case Qe.KHR_MATERIALS_UNLIT:a[d]=new $u;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[d]=new md(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[d]=new gd;break;case Qe.KHR_MESH_QUANTIZATION:a[d]=new _d;break;default:f.indexOf(d)>=0&&l[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Mb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ku=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,h=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Oe(16777215);h.color!==void 0&&u.setRGB(h.color[0],h.color[1],h.color[2],rn);let d=h.range!==void 0?h.range:0;switch(h.type){case"directional":c=new ks(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Gi(u),c.distance=d;break;case"spot":c=new Bs(u),c.distance=d,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,c.angle=h.spot.outerConeAngle,c.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return c.position.set(0,0,0),Ai(c,h),h.intensity!==void 0&&(c.intensity=h.intensity),c.name=t.createUniqueName(h.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(h){return n._getNodeRef(t.cache,l,h)})}},$u=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return ct}extendParams(e,t,n){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],rn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Qu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let l=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(l,l)}return Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let l=a.sheenColorFactor;t.sheenColor.setRGB(l[0],l[1],l[2],rn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ct)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},sd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let l=a.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(l[0],l[1],l[2],rn),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},od=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let l=a.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(l[0],l[1],l[2],rn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ct)),Promise.all(r)}},ad=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},ld=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},cd=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},hd=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],h=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(h=c)}return n.loadTextureImage(e,a.source,h)}},ud=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],h=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(h=c)}return n.loadTextureImage(e,a.source,h)}},dd=class{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let h=s.byteOffset||0,c=s.byteLength||0,u=s.count,d=s.byteStride,f=new Uint8Array(l,h,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(p),u,d,f,s.mode,s.filter),p})})}else return null}},fd=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Wn.TRIANGLES&&c.mode!==Wn.TRIANGLE_STRIP&&c.mode!==Wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],h={};for(let c in a)l.push(this.parser.getDependency("accessor",a[c]).then(u=>(h[c]=u,h[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let _ of d){let x=new De,g=new A,m=new Ut,S=new A(1,1,1),w=new Ds(_.geometry,_.material,f);for(let v=0;v<f;v++)h.TRANSLATION&&g.fromBufferAttribute(h.TRANSLATION,v),h.ROTATION&&m.fromBufferAttribute(h.ROTATION,v),h.SCALE&&S.fromBufferAttribute(h.SCALE,v),w.setMatrixAt(v,x.compose(g,m,S));for(let v in h)if(v==="_COLOR_0"){let P=h[v];w.instanceColor=new ls(P.array,P.itemSize,P.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&_.geometry.setAttribute(v,h[v]);vt.prototype.copy.call(w,_),this.parser.assignFinalMaterial(w),p.push(w)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},wm="glTF",xa=12,bm={JSON:1313821514,BIN:5130562},pd=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-xa,r=new DataView(e,xa),a=0;for(;a<s;){let l=r.getUint32(a,!0);a+=4;let h=r.getUint32(a,!0);if(a+=4,h===bm.JSON){let c=new Uint8Array(e,xa+a,l);this.content=n.decode(c)}else if(h===bm.BIN){let c=xa+a;this.body=e.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},md=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},h={},c={};for(let u in a){let d=yd[u]||u.toLowerCase();l[d]=a[u]}for(let u in e.attributes){let d=yd[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],p=ro[f.componentType];c[d]=p.name,h[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){s.decodeDracoFile(u,function(p){for(let _ in p.attributes){let x=p.attributes[_],g=h[_];g!==void 0&&(x.normalized=g)}d(p)},l,c,rn,f)})})}},gd=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},_d=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},kc=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=l*2,c=l*3,u=s-t,d=(n-t)/u,f=d*d,p=f*d,_=e*c,x=_-c,g=-2*p+3*f,m=p-f,S=1-g,w=m-f+d;for(let v=0;v!==l;v++){let P=a[x+v+l],I=a[x+v+h]*u,C=a[_+v+l],L=a[_+v]*u;r[v]=S*P+w*I+g*C+m*L}return r}},Sb=new Ut,xd=class extends kc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Sb.fromArray(r).normalize().toArray(r),r}},Wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ro={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mm={9728:sn,9729:mn,9984:Bl,9985:Wr,9986:Hs,9987:ii},Sm={33071:hi,33648:Rr,10497:as},Yu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Tb={CUBICSPLINE:void 0,LINEAR:Is,STEP:Ps},ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),i.DefaultMaterial}function or(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Eb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],l=[],h=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(f)}if(s){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;l.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;h.push(f)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(h)]).then(function(c){let u=c[0],d=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Ab(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Rb(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zu(t.attributes):e=i.indices+":"+Zu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Zu(i.targets[n]);return e}function Zu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function vd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Pb=new De,bd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Mb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let h=l.match(/Version\/(\d+)/);s=n&&h?parseInt(h[1],10):-1,r=l.indexOf("Firefox")>-1,a=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new qo(this.options.manager):this.textureLoader=new Zo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return or(r,l,s),Ai(l,s),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(l)})).then(function(){for(let h of l.scenes)h.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let l=0,h=a.length;l<h;l++)e[a[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,l)=>{let h=this.associations.get(a);h!=null&&this.associations.set(l,h);for(let[c,u]of a.children.entries())r(u,l.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Xi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Yu[s.type],l=ro[s.componentType],h=s.normalized===!0,c=new l(s.count*a);return Promise.resolve(new Nt(c,a,h))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let l=a[0],h=Yu[s.type],c=ro[s.componentType],u=c.BYTES_PER_ELEMENT,d=u*h,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0,x,g;if(p&&p!==d){let m=Math.floor(f/p),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,w=t.cache.get(S);w||(x=new c(l,m*p,s.count*p/u),w=new Ur(x,p/u),t.cache.add(S,w)),g=new Or(w,h,f%p/u,_)}else l===null?x=new c(s.count*h):x=new c(l,f,s.count*h),g=new Nt(x,h,_);if(s.sparse!==void 0){let m=Yu.SCALAR,S=ro[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,P=new S(a[1],w,s.sparse.count*m),I=new c(a[2],v,s.sparse.count*h);l!==null&&(g=new Nt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let C=0,L=P.length;C<L;C++){let M=P[C];if(g.setX(M,I[C*h]),h>=2&&g.setY(M,I[C*h+1]),h>=3&&g.setZ(M,I[C*h+2]),h>=4&&g.setW(M,I[C*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=_}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],l=this.textureLoader;if(a.uri){let h=n.manager.getHandler(a.uri);h!==null&&(l=h)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],l=r.images[t],h=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[h])return this.textureCache[h];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Mm[f.magFilter]||mn,u.minFilter=Mm[f.minFilter]||ii,u.wrapS=Sm[f.wrapS]||as,u.wrapT=Sm[f.wrapT]||as,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==sn&&u.minFilter!==mn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[h]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],l=self.URL||self.webkitURL,h=a.uri||"",c=!1;if(a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return h=l.createObjectURL(f),h});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(h).then(function(d){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(x){let g=new jt(x);g.needsUpdate=!0,f(g)}),t.load(Xi.resolveURL(d,r.path),_,void 0,p)})}).then(function(d){return c===!0&&l.revokeObjectURL(h),Ai(d,a),d.userData.mimeType=a.mimeType||Cb(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let h=r.associations.get(a);a=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),r.associations.set(a,h)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,h=this.cache.get(l);h||(h=new kr,gn.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(l,h)),n=h}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,h=this.cache.get(l);h||(h=new Vt,gn.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(l,h)),n=h}if(s||r||a){let l="ClonedMaterial:"+n.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let h=this.cache.get(l);h||(h=n.clone(),r&&(h.vertexColors=!0),a&&(h.flatShading=!0),s&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(l,h),this.associations.set(h,this.associations.get(n))),n=h}e.material=n}getMaterialType(){return At}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,l={},h=r.extensions||{},c=[];if(h[Qe.KHR_MATERIALS_UNLIT]){let d=s[Qe.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(l,r,t))}else{let d=r.pbrMetallicRoughness||{};if(l.color=new Oe(1,1,1),l.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],rn),l.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",d.baseColorTexture,Ct)),l.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,l.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=qt);let u=r.alphaMode||ju.OPAQUE;if(u===ju.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===ju.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ct&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new ye(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;l.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==ct&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ct){let d=r.emissiveFactor;l.emissive=new Oe().setRGB(d[0],d[1],d[2],rn)}return r.emissiveTexture!==void 0&&a!==ct&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let d=new a(l);return r.name&&(d.name=r.name),Ai(d,r),t.associations.set(d,{materials:e}),r.extensions&&or(s,d,r),d})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(l){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(h){return Tm(h,l,t)})}let a=[];for(let l=0,h=e.length;l<h;l++){let c=e[l],u=Rb(c),d=s[u];if(d)a.push(d.promise);else{let f;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Tm(new st,c,t),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,l=[];for(let h=0,c=a.length;h<c;h++){let u=a[h].material===void 0?wb(this.cache):this.getDependency("material",a[h].material);l.push(u)}return l.push(t.loadGeometries(a)),Promise.all(l).then(function(h){let c=h.slice(0,h.length-1),u=h[h.length-1],d=[];for(let p=0,_=u.length;p<_;p++){let x=u[p],g=a[p],m,S=c[p];if(g.mode===Wn.TRIANGLES||g.mode===Wn.TRIANGLE_STRIP||g.mode===Wn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Do(x,S):new Xe(x,S),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Wn.TRIANGLE_STRIP?m.geometry=qu(m.geometry,ra):g.mode===Wn.TRIANGLE_FAN&&(m.geometry=qu(m.geometry,Zr));else if(g.mode===Wn.LINES)m=new In(x,S);else if(g.mode===Wn.LINE_STRIP)m=new ln(x,S);else if(g.mode===Wn.LINE_LOOP)m=new Oo(x,S);else if(g.mode===Wn.POINTS)m=new Fo(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Ab(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ai(m,r),g.extensions&&or(s,m,g),t.assignFinalMaterial(m),d.push(m)}for(let p=0,_=d.length;p<_;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&or(s,d[0],r),d[0];let f=new Ye;r.extensions&&or(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,_=d.length;p<_;p++)f.add(d[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new en(Gs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Wi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,l=[],h=[];for(let c=0,u=a.length;c<u;c++){let d=a[c];if(d){l.push(d);let f=new De;r!==null&&f.fromArray(r.array,c*16),h.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Uo(l,h)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],l=[],h=[],c=[],u=[];for(let d=0,f=s.channels.length;d<f;d++){let p=s.channels[d],_=s.samplers[p.sampler],x=p.target,g=x.node,m=s.parameters!==void 0?s.parameters[_.input]:_.input,S=s.parameters!==void 0?s.parameters[_.output]:_.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),h.push(this.getDependency("accessor",S)),c.push(_),u.push(x))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(h),Promise.all(c),Promise.all(u)]).then(function(d){let f=d[0],p=d[1],_=d[2],x=d[3],g=d[4],m=[];for(let w=0,v=f.length;w<v;w++){let P=f[w],I=p[w],C=_[w],L=x[w],M=g[w];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();let T=n._createAnimationTracks(P,I,C,L,M);if(T)for(let N=0;N<T.length;N++)m.push(T[N])}let S=new Xo(r,void 0,m);return Ai(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let h=0,c=s.weights.length;h<c;h++)l.morphTargetInfluences[h]=s.weights[h]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],l=s.children||[];for(let c=0,u=l.length;c<u;c++)a.push(n.getDependency("node",l[c]));let h=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),h]).then(function(c){let u=c[0],d=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,Pb)});for(let p=0,_=d.length;p<_;p++)u.add(d[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",l=[],h=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return h&&l.push(h),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(r.isBone===!0?u=new Fr:c.length>1?u=new Ye:c.length===1?u=c[0]:u=new vt,u!==c[0])for(let d=0,f=c.length;d<f;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Ai(u,r),r.extensions&&or(n,u,r),r.matrix!==void 0){let d=new De;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ye;n.name&&(r.name=s.createUniqueName(n.name)),Ai(r,n),n.extensions&&or(t,r,n);let a=n.nodes||[],l=[];for(let h=0,c=a.length;h<c;h++)l.push(s.getDependency("node",a[h]));return Promise.all(l).then(function(h){for(let u=0,d=h.length;u<d;u++)r.add(h[u]);let c=u=>{let d=new Map;for(let[f,p]of s.associations)(f instanceof gn||f instanceof jt)&&d.set(f,p);return u.traverse(f=>{let p=s.associations.get(f);p!=null&&d.set(f,p)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],l=e.name?e.name:e.uuid,h=[];gs[r.path]===gs.weights?e.traverse(function(f){f.morphTargetInfluences&&h.push(f.name?f.name:f.uuid)}):h.push(l);let c;switch(gs[r.path]){case gs.weights:c=mi;break;case gs.rotation:c=gi;break;case gs.translation:case gs.scale:c=_i;break;default:switch(n.itemSize){case 1:c=mi;break;case 2:case 3:default:c=_i;break}break}let u=s.interpolation!==void 0?Tb[s.interpolation]:Is,d=this._getArrayFromAccessor(n);for(let f=0,p=h.length;f<p;f++){let _=new c(h[f]+"."+gs[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=vd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gi?xd:kc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ib(i,e,t){let n=e.attributes,s=new Bt;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],h=l.min,c=l.max;if(h!==void 0&&c!==void 0){if(s.set(new A(h[0],h[1],h[2]),new A(c[0],c[1],c[2])),l.normalized){let u=vd(ro[l.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new A,h=new A;for(let c=0,u=r.length;c<u;c++){let d=r[c];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],p=f.min,_=f.max;if(p!==void 0&&_!==void 0){if(h.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),h.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),h.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),f.normalized){let x=vd(ro[f.componentType]);h.multiplyScalar(x)}l.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}i.boundingBox=s;let a=new Mn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Tm(i,e,t){let n=e.attributes,s=[];function r(a,l){return t.getDependency("accessor",a).then(function(h){i.setAttribute(l,h)})}for(let a in n){let l=yd[a]||a.toLowerCase();l in i.attributes||s.push(r(n[a],l))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});s.push(a)}return nt.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Ai(i,e),Ib(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Eb(i,e.targets,t):i})}var Lb=new Bc;function Md(){return!!(o.model?.hasPcb||o.model?.pcbFactsPresent)}function Db(i){let e=i?.boardOutlineMm||[50,30],t=Math.max(1,Number(e[0])||50),n=Math.max(1,Number(e[1])||30),s=Math.max(t,n)*.16,r=-t/2-s,a=-n/2-s,l=t+s*2,h=n+s*2,c=Math.max(t,n)>80?10:5,u=[];for(let _=Math.ceil(-t/2/c)*c;_<=t/2;_+=c)u.push(`<line x1="${_}" y1="${-n/2}" x2="${_}" y2="${n/2}" stroke="#ffffff14" stroke-width="0.2"/>`);for(let _=Math.ceil(-n/2/c)*c;_<=n/2;_+=c)u.push(`<line x1="${-t/2}" y1="${-_}" x2="${t/2}" y2="${-_}" stroke="#ffffff14" stroke-width="0.2"/>`);let d=(i?.mountingHolesMm||[]).map(([_,x])=>`<g><circle cx="${_}" cy="${-x}" r="1.45" fill="#0c0c0c" stroke="#d8b96a" stroke-width="0.45"/><title>Hole (${_}, ${x}) mm</title></g>`).join(""),f=(i?.components||[]).map(_=>{let x=Number(_.centerMm?.[0]??0),g=Number(_.centerMm?.[1]??0),m=Math.max(1.2,Number(_.sizeMm?.[0]??2)),S=Math.max(1.2,Number(_.sizeMm?.[1]??2)),w=x-m/2,v=-g-S/2;return`<g><rect x="${w}" y="${v}" width="${m}" height="${S}" rx="0.4" fill="#2b2923" stroke="#f54e00" stroke-width="0.35"/><text x="${x}" y="${-g+.7}" fill="#edecec" font-size="${Math.min(2.3,Math.max(1.2,m*.35))}" text-anchor="middle" font-family="CursorGothic,Geist,sans-serif">${fe(_.name)}</text><title>${fe(_.name)} \xB7 ${m}\xD7${S}\xD7${_.sizeMm?.[2]??1.5} mm (${fe(_.layer||"top")})</title></g>`}).join(""),p=(i?.keepOutsMm||[]).map(_=>{if(!Array.isArray(_.bounds)||_.bounds.length!==2)return"";let[x,g]=_.bounds,m=Number(x[0]),S=Number(x[1]),w=Number(g[0]),v=Number(g[1]),P=w-m,I=v-S;return P>0&&I>0?`<g><rect x="${m}" y="${-v}" width="${P}" height="${I}" fill="#ff6b5b24" stroke="#ff8f75" stroke-width="0.4" stroke-dasharray="1.4 0.8"/><title>Keep-out: ${fe(_.name||"zone")} [${x.join(", ")}]..[${g.join(", ")}]</title></g>`:""}).join("");return`<svg viewBox="${r} ${a} ${l} ${h}" width="100%" height="100%" role="img" aria-label="2D PCB mechanical layout (${t} by ${n} mm)"><rect x="${-t/2}" y="${-n/2}" width="${t}" height="${n}" rx="1.2" fill="#174d33" stroke="#5cc48c" stroke-width="0.6"/>`+u.join("")+p+f+d+`<text x="${-t/2}" y="${n/2+s*.55}" fill="#b5b4b1" font-size="${Math.max(1.8,Math.min(3.2,n*.09))}" font-family="Consolas,monospace">${t} \xD7 ${n} mm \xB7 T=${i?.thicknessMm??1.6} mm</text></svg>`}function Am(i,e){let t=e?.placement||o.model?.pcbPlacement,n=t?.originMm||[0,0,0],s=t?.rotationDeg||[0,0,0];i.position.set(n[0],n[1],n[2]),i.rotation.set(s[0]*Math.PI/180,s[1]*Math.PI/180,s[2]*Math.PI/180,"XYZ")}function Em(i){let e=new Ye,[t,n]=i?.boardOutlineMm||[50,30],s=Number(i?.thicknessMm||1.6),r=new Xe(new tn(t,n,s),new At({color:1928003,roughness:.55,metalness:.12}));r.position.set(0,0,s/2),e.add(r);for(let a of i?.components||[]){let l=Number(a.centerMm?.[0]??0),h=Number(a.centerMm?.[1]??0),c=Math.max(1,Number(a.sizeMm?.[0]??2)),u=Math.max(1,Number(a.sizeMm?.[1]??2)),d=Math.max(.6,Number(a.sizeMm?.[2]??1.5)),f=new Xe(new tn(c,u,d),new At({color:2765112,roughness:.45,metalness:.35}));f.position.set(l,h,a.layer==="bottom"?-d/2:s+d/2),e.add(f)}return Am(e,i),e}function Rm(){o.pcbGroup&&hn(o.pcbGroup),o.pcbGlbLoadedFor="",o.pcbGlbError=null}async function zc(){if(!o.pcbGroup||!o.model)return;let i=o.model.pcb,e=(i?.glbFile||"fallback")+"|"+o.model.modelMtime+"|"+JSON.stringify(i?.placement||o.model.pcbPlacement||null);if(!(o.pcbGlbLoadedFor===e&&o.pcbGroup.children.length)){if(hn(o.pcbGroup),o.pcbGlbLoadedFor=e,o.pcbGlbError=null,!i?.glbFile){o.pcbGroup.add(Em(i)),ya(),ht();return}try{let t=await new Promise((u,d)=>{Lb.load("pcb/"+encodeURIComponent(i.glbFile),u,void 0,d)});if(o.pcbGlbLoadedFor!==e){hn(t.scene);return}let n=new Ye,s=t.scene;s.rotation.x=Math.PI/2,s.updateMatrixWorld(!0);let a=new Bt().setFromObject(s).getSize(new A),l=Number(i.boardOutlineMm?.[0]||0);l>5&&a.x>0&&a.x<l*.05&&(s.scale.setScalar(1e3),s.updateMatrixWorld(!0));let h=new Bt().setFromObject(s),c=h.getCenter(new A);s.position.set(-c.x,-c.y,-h.min.z),n.add(s),Am(n,i),o.pcbGroup.add(n),ya(),ht()}catch(t){o.pcbGlbError=String(t?.message||t),o.pcbGroup.add(Em(i)),ya(),ht(),o.tool==="pcb"&&K.panel?.()}}}function ya(){if(!o.pcbGroup)return;let i=o.mode===0&&o.showPcb3d&&o.explodeCurrent<.5;if(o.pcbGroup.visible=i,!i)return;let e=o.section&&o.mode===0?[o.cut]:[];o.pcbGroup.traverse(t=>{for(let n of[].concat(t.material||[]))n&&(n.clippingPlanes=e)})}function Cm(){let i=o.model?.pcb||{},e=!!o.model?.pcbFactsStale,t=!!o.model?.pcbFactsPresent,n=(i.ercErrors||[]).length,s=(i.drcErrors||[]).length,r=t?e?'<span class="pill-amber">\u26A0 Stale</span>':n+s>0?'<span class="pill-warn">\u2715 '+(n+s)+" ERC/DRC</span>":'<span class="pill-ok">\u2713 Verified</span>':'<span class="pill-amber">\u26A0 Rig outline</span>',a=!!i.svgFile,l=o.pcbSvgLayer==="copper"&&a?`<img class="pcb-copper-img" alt="2D copper PCB preview" src="pcb/${encodeURIComponent(i.svgFile)}?t=${o.model.modelMtime}">`:Db(i),h=(i.bom||[]).map(u=>$t((u.refs||[]).join(", ")||u.type,(u.value?u.value+" \xB7 ":"")+"\xD7"+(u.qty||1))).join(""),c="Use $benchform to run verify_pcb on "+(o.model.title||"this project")+(i.entry?" ("+i.entry+")":"")+" and re-check GeoSpec.";o.side.innerHTML='<div class="row checkhead"><h3>PCB Inspector</h3>'+r+"</div>"+(e?'<div class="pcb-banner"><span class="pill-amber">\u26A0 '+fe(i.entry||"carrier.tsx")+' edited since verify_pcb</span><button id="copyPcbFix" class="soft">Copy fix prompt</button></div>':t?"":"<p>Showing board outline from <code>rig.json</code>. Run <code>verify_pcb</code> to compile <code>"+fe(i.entry||"pcb/carrier.tsx")+'</code> for 3D GLB, copper SVG, and Gerbers.</p><button id="copyPcbFix" class="soft menu">Copy verify_pcb prompt</button>')+(o.pcbGlbError?'<p><span class="pill-amber">\u26A0 GLB fallback</span> '+fe(o.pcbGlbError)+"</p>":"")+'<div class="row pcb-bar">'+(a?'<div class="segments" style="margin:0;flex:1"><button data-pcblayer="mech" class="'+(o.pcbSvgLayer==="mech"?"on":"")+'">Mechanical</button><button data-pcblayer="copper" class="'+(o.pcbSvgLayer==="copper"?"on":"")+'">Copper SVG</button></div>':'<small class="grow">2D Mechanical Footprint</small>')+'<button class="soft" id="pcbZoomOut" aria-label="Zoom out 2D PCB">\u2212</button><button class="soft" id="pcbZoomFit" aria-label="Fit 2D PCB">Fit</button><button class="soft" id="pcbZoomIn" aria-label="Zoom in 2D PCB">+</button><button class="soft" id="pcbExpand">Expand 2D</button></div><div class="pcb-svg-wrap"><div class="pcb-svg-inner" style="transform:scale('+o.pcbZoom+')">'+l+"</div></div>"+Ht("showPcb3d","Show 3D PCB inside assembly",o.showPcb3d)+Ht("xrayEnclosure","X-ray enclosure shells",o.xrayEnclosure)+"<hr>"+$t("Board outline",i.boardOutlineMm?ri(i.boardOutlineMm[0])+" \xD7 "+ri(i.boardOutlineMm[1]):"Not set")+$t("Thickness",ri(i.thicknessMm??1.6))+$t("Mounting holes",String((i.mountingHolesMm||[]).length))+$t("Keep-out zones",String((i.keepOutsMm||[]).length))+(h?"<hr><details><summary><b>BOM</b> <small>"+(i.bom||[]).length+" lines</small></summary>"+h+"</details>":""),o.side.querySelectorAll("[data-pcblayer]").forEach(u=>{u.onclick=()=>{o.pcbSvgLayer=u.dataset.pcblayer,K.panel?.()}}),se("pcbZoomIn",()=>{o.pcbZoom=Math.min(3,+(o.pcbZoom*1.25).toFixed(2)),K.panel?.()}),se("pcbZoomOut",()=>{o.pcbZoom=Math.max(.5,+(o.pcbZoom/1.25).toFixed(2)),K.panel?.()}),se("pcbZoomFit",()=>{o.pcbZoom=1,K.panel?.()}),se("pcbExpand",()=>{o.float="pcbModal",o.popup.className="modal-2d",o.popup.innerHTML='<div class="row checkhead"><h3>PCB 2D Inspector \xB7 '+fe(i.entry||"rig.json")+'</h3><button id="closePcbModal" class="soft">Close</button></div><div class="pcb-svg-modal">'+l+"</div>",se("closePcbModal",()=>K.closePop?.())}),se("copyPcbFix",()=>ds(c)),V("#showPcb3d")&&(V("#showPcb3d").onchange=u=>{o.showPcb3d=u.target.checked,o.showPcb3d&&(o.xrayEnclosure=!0,zc()),K.refresh?.(),K.panel?.()}),V("#xrayEnclosure")&&(V("#xrayEnclosure").onchange=u=>{o.xrayEnclosure=u.target.checked,K.refresh?.()})}function ar(){return o.checks.groups?.flatMap(i=>i.issues)||[]}function Nb(i){let e=!i.interferenceChecked,t=c=>(i.clearances||[]).filter(u=>u.status===c),n=t("ok"),s=t("contact").length,r={interference:"overlap",clearance:"gap",keepOut:"keep-out zone",wall:"wall thickness",sweptInterference:"swept motion",pcbFacts:"PCB facts"},a=new Map((i.keepOutChecks||[]).map(c=>[c.zone,c.boundsMm])),l=i.sweptInterferences||[],h=[{title:"Overlaps",note:()=>e?"Off in rig.json":"None",issues:(i.interferences||[]).map(c=>({kind:"interference",parts:[c.partA,c.partB],title:Mi(c.partA)+" and "+Mi(c.partB)+" overlap",detail:()=>Ac(c.overlapVolumeMm3)+" shared"}))},{title:"Gaps",note:()=>e?"Off in rig.json":[n.length?"Smallest "+ri(Math.min(...n.map(c=>c.distanceMm))):"",s?eo(s,"pair")+" touching":""].filter(Boolean).join(" \xB7 ")||"No close parts",issues:t("tight").map(c=>({kind:"clearance",parts:[c.partA,c.partB],title:Mi(c.partA)+" is too close to "+Mi(c.partB),detail:()=>ri(c.distanceMm)+" gap, needs "+ri(i.minClearanceMm)}))},{title:"Walls",note:()=>i.minWallMm>0?(i.printability||[]).length?"None found under "+ri(i.minWallMm):"No printed parts":"Off in rig.json",issues:(i.printability||[]).filter(c=>c.thinnestWallMm!==null).map(c=>({kind:"wall",parts:[c.id],point:c.thinnestWallAt,title:c.name+" has a thin wall",detail:()=>ri(c.thinnestWallMm)+" at the marker, needs "+ri(i.minWallMm)}))},{title:"Keep-out zones",note:()=>(i.keepOutChecks||[]).length?eo(i.keepOutChecks.length,"zone")+" clear":"None defined",issues:(i.keepOutChecks||[]).flatMap(c=>c.violations.map(u=>({kind:"keepOut",parts:[u.part],zone:c.boundsMm,zoneName:c.zone,title:Mi(u.part)+" enters "+c.zone,detail:()=>Ac(u.overlapVolumeMm3)+" inside the zone"})))},{title:"Overall size",note:()=>Dn(i.boundsMm),issues:i.summary.boundsOk?[]:[{kind:"bounds",parts:[],title:"Assembly is too large",detail:()=>Dn(i.boundsMm)+", limit "+Dn(i.maxBoundsMm)}]}];return(l.length||(i.summary?.sweptPosesChecked||0)>0)&&h.splice(1,0,{title:"Swept motion",note:()=>eo(i.summary?.sweptPosesChecked||0,"pose")+" clear",issues:l.map(c=>({kind:"swept",parts:[c.partA,c.partB],pose:c.pose,point:c.pointMm,title:Mi(c.partA)+" clashes with "+Mi(c.partB)+" in motion",detail:()=>{let u=Yt(),d=Object.entries(c.pose||{}).map(([f,p])=>{let _=u.find(x=>x.id===f);return(_?_.name:f)+" "+(_?Rc(_,p):p)}).join(", ");return Ac(c.overlapVolumeMm3)+" at "+d}}))}),(i.errors||[]).length&&h.unshift({title:"Could not check",note:()=>"",issues:i.errors.map(c=>({kind:"error",parts:(c.subjects||[]).filter(u=>o.model.parts.some(d=>d.id===u)),title:"The "+(r[c.check]||c.check)+" check did not finish",detail:()=>(c.subjects||[]).map(u=>a.has(u)?u:Mi(u)).join(", ")+": "+c.message}))}),h}function Sd(){let i=o.model;o.checksAbort&&o.checksAbort.abort();let e=new AbortController;o.checksAbort=e,o.checks={state:"loading"},o.issue=null,o.marks&&hn(o.marks),Vc(),fetch("geospec",{signal:e.signal}).then(async t=>{let n=await t.json();if(!t.ok)throw Error(n.error);if(n.revision!==i.versions.length||n.modelMtime!==i.modelMtime)throw Error("The design changed in another tab. Reload this page to check it.");return{state:"done",report:n,groups:Nb(n)}}).catch(t=>t.name==="AbortError"?null:{state:"error",message:t.message}).then(t=>{!t||o.model!==i||(o.checks=t,Vc(),_s(),o.tool==="checks"&&K.panel?.())})}function Vc(){let i=V("#checks");if(!i)return;let e=ar().length,t=o.checks.report?.passed,n=!!(o.checks.report?.pcbFactsStale||(o.checks.report?.summary?.overhangWarnings||0)>0),[s,r]=o.checks.state==="loading"?["","Checking\u2026"]:o.checks.state==="error"?["!"," Checks did not run"]:t?["","Checks passed"]:[String(e),e===1?" issue":" issues"];i.disabled=!o.model;let a=o.checks.state==="loading"?"":t?n?"warn":"ok":"bad";i.className=a+(o.tool==="checks"?" on":""),i.setAttribute("aria-expanded",String(o.tool==="checks")),i.setAttribute("aria-busy",String(o.checks.state==="loading")),i.setAttribute("aria-label","Design checks: "+(s+r).trim()),i.querySelector("span").innerHTML=fe(s)+'<span class="word">'+fe(r)+"</span>"}function Lm(){!o.model||o.busy||(o.mode&&(K.switchMode?.(0),o.tool=""),K.openTool?.("checks"))}function Pm(i,e){let t=new Ye,n=o.span*.08,s=o.span*.013,r=new ln(new st().setFromPoints([new A(0,0,0),new A(0,0,n)]),new Vt({color:16734802,depthTest:!1,transparent:!0})),a=new Xe(new Vn(s,14,12),new ct({color:16734802,depthTest:!1,transparent:!0}));a.position.set(0,0,n);let l=new Xe(new Os(s*1.15,s*1.6,20),new ct({color:1118481,side:qt,depthTest:!1,transparent:!0,opacity:.85}));l.position.set(0,0,n);for(let c of[r,a,l])c.renderOrder=8;t.add(r,a,l);let h=new A(...i);if(o.mode===2&&o.buildView==="bed"&&o.bedLayout?.offsets?.[e]){let c=o.bedLayout.offsets[e];h.add(new A(c[0],c[1],c[2]))}else if(o.mode===0&&o.explodeCurrent>.1){let c=o.group?.children.find(u=>u.name===e);c?.userData?.split&&h.addScaledVector(c.userData.split,o.explodeCurrent/75)}t.position.copy(h),o.marks.add(t)}function Im(i,e){if(!Array.isArray(i)||i.length!==2)return;let t=new Bt(new A(...i[0]),new A(...i[1])),n=t.getSize(new A),s=new tn(n.x,n.y,n.z),r=new Xe(s,new ct({color:e?16739163:5814426,transparent:!0,opacity:e?.24:.08,depthWrite:!1,depthTest:!1})),a=e?new Vt({color:16757922,depthTest:!1,transparent:!0,opacity:.95}):new Go({color:5814426,depthTest:!1,transparent:!0,opacity:.45,dashSize:2.5,gapSize:1.5}),l=new In(new ki(s),a);e||l.computeLineDistances();for(let h of[r,l])t.getCenter(h.position),h.renderOrder=7,o.marks.add(h)}function _s(){if(!o.marks||o.measure)return;hn(o.marks);let i=o.checks.report,e=o.mode===2&&o.buildView==="bed",t=o.mode===0&&o.explodeCurrent>.5;if(o.issue){o.issue.point&&Pm(o.issue.point,o.issue.parts?.[0]),o.issue.zone&&!e&&!t&&Im(o.issue.zone,!0),ht();return}if(!o.showGeoSpecOverlay||!i){ht();return}for(let n of i.printability||[])n.thinnestWallMm!==null&&n.thinnestWallAt&&Pm(n.thinnestWallAt,n.id);if(!e&&!t&&o.mode===0)for(let n of i.keepOutChecks||[]){let s=(n.violations||[]).length>0;(s||o.showPassingKeepouts)&&Im(n.boundsMm,s)}ht()}function Ub(i){let e=ar()[i],t=o.issue===e,n=o.side.scrollTop;if(K.reset?.(),!t&&e){if(o.explosion=o.explodeCurrent=0,o.section=o.measure=!1,o.issue=e,o.showGeoSpecOverlay=!0,(e.parts||[]).forEach(s=>o.hidden.delete(s)),e.kind==="keepOut"&&(o.xrayEnclosure=!0),e.pose){o.sweptJump=e.pose;for(let[r,a]of Object.entries(e.pose))o.jointValues[r]=a;let s=Yt()[0];s&&s.id in e.pose&&(o.angle=e.pose[s.id]),o.badge&&(o.badge.innerHTML="Viewing swept clash pose ("+fe(e.detail())+') \xB7 <button id="resetSweptPose" class="soft" style="min-height:20px;padding:1px 7px;margin-left:4px">Reset pose</button>',se("resetSweptPose",()=>{fs(),o.issue=null,o.badge&&(o.badge.textContent=""),_s(),K.refresh?.(),K.panel?.()}))}else fs(),e.kind==="wall"&&o.badge&&(o.badge.textContent=e.detail());_s()}K.refresh?.(),K.bars?.(),K.panel?.(),o.side.scrollTop=n,V('[data-issue="'+i+'"]')?.focus({preventScroll:!0})}function Dm(){let i=o.checks.report,e=ar().length,n='<div class="row checkhead"><h3>Design checks</h3>'+(o.checks.state==="loading"?"<small>Checking\u2026</small>":o.checks.state==="error"?'<span class="pill-warn">\u2715 Did not run</span>':i.passed?i.pcbFactsStale?'<span class="pill-amber">\u26A0 Passed \xB7 PCB stale</span>':'<span class="pill-ok">\u2713 Passed</span>':'<span class="pill-warn">\u2715 '+eo(e,"issue")+"</span>")+"</div>";if(o.modelStale&&(n+="<p>model.py changed on disk. These results are for the loaded version.</p>"),i?.pcbFactsStale&&(n+='<p><span class="pill-amber">\u26A0 Stale PCB</span> '+fe(i.pcbFactsWarning||"Run verify_pcb to refresh.")+"</p>"),o.checks.state==="loading"&&(n+="<p>Measuring overlaps, gaps, swept joints and walls. Large models can take several seconds.</p>"),o.checks.state==="error"&&(n+="<p>"+fe(o.checks.message)+'</p><button id="recheck" class="soft">Try again</button>'),i){n+=Ht("keepOverlay","Pin 3D overlay while editing",o.showGeoSpecOverlay),(i.keepOutChecks||[]).length&&(n+=Ht("showPassingKo","Show passing keep-outs",o.showPassingKeepouts));let s=0,r=o.checks.groups.filter(h=>h.issues.length),a=o.checks.groups.filter(h=>!h.issues.length);for(let h of[...r,...a]){n+='<div class="check"><div class="row"><b>'+fe(h.title)+"</b><small>"+fe(h.issues.length?eo(h.issues.length,"issue"):h.note())+"</small></div>";for(let c of h.issues)s=ar().indexOf(c),n+='<button class="issue" data-issue="'+s+'" aria-pressed="'+(o.issue===c)+'"><b>'+fe(c.title)+"</b><small>"+fe(c.detail())+"</small></button>";n+="</div>"}let l=(i.printability||[]).filter(h=>h.needsSupports);n+='<div class="check"><div class="row"><b>Supports</b><small>'+fe(l.length?"Suggested for "+l.map(h=>h.name).join(", "):"None suggested")+"</small></div></div>",(i.ignoredPairs||[]).length&&(n+="<p>Not checked, ignored in rig.json: "+fe(i.ignoredPairs.map(h=>h.map(Mi).join(" and ")).join(", "))+".</p>"),(e>0||i.pcbFactsStale)&&(n+='<button id="copyChecksFix" class="soft menu">Copy fix prompt for agent</button>'),n+="<p>"+(e?"Select an issue to find it on the model. ":"")+"Walls are sampled, so a very small thin spot can be missed.</p>"}o.side.innerHTML=n,gt("[data-issue]","issue",s=>Ub(+s)),se("recheck",()=>{Sd(),K.panel?.()}),V("#keepOverlay")&&(V("#keepOverlay").onchange=s=>{o.showGeoSpecOverlay=s.target.checked,_s(),K.refresh?.()}),V("#showPassingKo")&&(V("#showPassingKo").onchange=s=>{o.showPassingKeepouts=s.target.checked,o.showPassingKeepouts&&(o.showGeoSpecOverlay=!0),_s(),K.panel?.()}),se("copyChecksFix",()=>{let s=ar().map(a=>"- "+a.title+" ("+a.detail()+")").join(`
`),r=i?.pcbFactsStale?`
- Refresh stale PCB via verify_pcb first.`:"";ds("Use $benchform to fix these GeoSpec findings on "+o.model.title+" (v"+o.model.versions.length+`):
`+s+r)})}function Nm([i,e,t],n){let s=(C,L,M)=>new At({color:C,metalness:L,roughness:M}),r=s(13883097,.2,.45),a=s(15132648,.04,.55),l=s(2435116,.2,.6),h=s(11121080,.8,.28),c=e/2,u=-74,d=i/2,f=-37,p=i+37,_=c+58,x=t+100,g=(C,L,M,T,N,z=o.printerGroup)=>{let H=new Xe(C,L);return H.position.set(M,T,N),H.castShadow=H.receiveShadow=!0,z.add(H),H},m=(C,L,M,T,...N)=>g(new to(C,L,M,4,T),...N),S=(C,L,M,T,N,z,H,q)=>n(C,L,M,N,z,H,T,0,0,q);m(i+34,384,40,9,a,d,c-12,-48);for(let C of[d-58,d+58])S(9,330,1.2,l,C,c-12,-27.6);for(let C of[18,i-18])for(let L of[c-176,c+152])g(new Sn(12,14,7,20),l,C,L,u+3.5).rotation.x=Math.PI/2;let w=[[40,172,-50],[36,236,-48],[70,262,-46],[104,236,-44],[100,172,-42]].map(([C,L,M])=>new A(C,c+L,M));g(new Vr(new Us(w),40,4.5,10),l,0,0,0),S(170,200,6,l,d,e/2,-12,o.bedObj);for(let C of[d-58,d+58])for(let L of[e/2-66,e/2+66])S(22,34,13,h,C,L,-20.5,o.bedObj);for(let C of[f,p])m(40,46,64,5,l,C,_,u+32),m(34,32,x+12,5,r,C,_,(x-12)/2),m(38,36,24,5,l,C,_,x-4),S(5,1,x-24,l,C,_-16.2,x/2-4);m(i+44,24,18,5,r,d,_,x-3),o.gantryObj=new Ye,o.zCarriageObj.add(o.gantryObj),m(i+128,14,24,3,r,d-4,30,48,o.gantryObj),S(i+90,2,8,h,d,22.4,50,o.gantryObj),S(i+90,1,2,l,d,22.6,42,o.gantryObj),m(30,30,34,5,l,-72,28,46,o.gantryObj),g(new Sn(11,11,30,24),l,-72,28,18,o.gantryObj).rotation.x=Math.PI/2,S(34,8,46,l,f,40,48,o.gantryObj),m(58,44,40,7,a,p+9,28,50,o.gantryObj),m(50,36,5,2,l,p+9,28,71,o.gantryObj),o.headObj=new Ye,o.gantryObj.add(o.headObj),m(44,38,58,7,a,0,0,52,o.headObj),m(34,4,30,2,l,0,-18.5,42,o.headObj);for(let C of[11,7,3])g(new pi(C,.8,8,28),h,0,-20.8,42,o.headObj).rotation.x=Math.PI/2;m(36,32,24,5,r,0,2,92,o.headObj),m(20,20,16,4,l,0,4,110,o.headObj),m(30,28,14,4,l,0,0,18,o.headObj),S(14,12,6,h,0,0,9,o.headObj);let v=new Ye;v.position.set(i+72,c-128,-34),v.rotation.x=.72,o.printerGroup.add(v),m(88,62,8,4,l,0,0,0,v),g(new _n(76,48),new At({color:725526,emissive:1520189,roughness:.25}),0,1,4.3,v);for(let[C,L,M]of[[-22,22,4169579],[8,28,3494239]])g(new _n(L,15),new ct({color:M}),C,8,4.6,v);m(56,34,16,4,l,i+72,c-112,u+8),S(12,12,38,l,i+72,c-112,u+26);let P=new Ye;P.position.set(i+168,c+4,u),o.printerGroup.add(P);for(let C of[-40,40]){for(let L of[-1,1])S(6,7,136,r,C,L*30,64,P).rotation.x=L*.44;S(6,132,7,r,C,0,3.5,P)}for(let C of[-60,60])S(86,7,7,r,0,C,3.5,P);o.spoolObj=new Ye,o.spoolObj.position.z=126,P.add(o.spoolObj);let I=(C,L,M,T,N=0,z=0)=>{g(new Sn(C,C,L,56),M,T,N,z,o.spoolObj).rotation.z=Math.PI/2};I(82,50,s(14708783,.05,.5),0),I(8,92,h,0);for(let C of[-28,28]){I(98,4,l,C);for(let L=0;L<6;L++)I(12,4.6,a,C,Math.cos(L*Math.PI/3)*56,Math.sin(L*Math.PI/3)*56)}o.feedTube=g(new st,s(15265007,0,.4),0,0,0),o.feedTube.castShadow=!1}function Um([i,,e],t,n){let s=o.bedSlideY,r=[[t,s+4,n+116],[t+10,s+4,n+150],[(t+i+168)/2,s,Math.max(n+185,e*.86)],[i+150,s,Math.max(n*.5+190,215)],[i+168,s+4,133]];o.feedTube.geometry.dispose(),o.feedTube.geometry=new Vr(new Us(r.map(a=>new A(...a))),36,2.4,8),o.spoolObj.rotation.x=o.printProgress*Math.PI*6}var Ob=[{id:"bambu_a1",name:"Bambu Lab A1",bed:[256,256,256]},{id:"bambu_p1s",name:"Bambu Lab P1S / X1C",bed:[256,256,256]},{id:"bambu_a1_mini",name:"Bambu Lab A1 mini",bed:[180,180,180]},{id:"prusa_mk4",name:"Prusa MK4S",bed:[250,210,220]},{id:"voron_350",name:"Voron 2.4 350",bed:[350,350,350]}],Fb=[{id:"pla",name:"PLA",density:1.24,temp:"210C/60C",speed:1},{id:"petg",name:"PETG",density:1.27,temp:"245C/75C",speed:.82},{id:"abs",name:"ABS",density:1.04,temp:"260C/100C",speed:.88},{id:"tpu",name:"TPU",density:1.21,temp:"225C/45C",speed:.55}];function Bm(){o.printerGroup=new Ye,o.asmGuideGroup=new Ye,o.printerGroup.visible=!1,o.asmGuideGroup.visible=!1,o.scene.add(o.printerGroup,o.asmGuideGroup)}function km(){let i=o.model.print||{};for(let[e,t]of[["printer","printerId"],["material","printMat"],["layerHeightMm","layerH"],["infillPct","infillPct"]])i[e]!==void 0&&i[e]!==o.rigPrint[e]&&(o[t]=i[e]);o.rigPrint=i}var Om=(i,e)=>[...new Set([...i,e])].sort((t,n)=>t-n);function zm(){return o.model?.printers?.length?o.model.printers:Ob}function Un(){let i=zm();return i.find(e=>e.id===o.printerId)||i[0]}function Vm(){return o.model?.materials?.length?o.model.materials:Fb}function Bb(){let i=Vm();return i.find(e=>e.id===o.printMat)||i[0]}function kb(i,e,t,n,s){let r=[];for(let a=0;a<i.length;a+=9){let l=i[a]+e,h=i[a+1]+t,c=i[a+2]+n,u=i[a+3]+e,d=i[a+4]+t,f=i[a+5]+n,p=i[a+6]+e,_=i[a+7]+t,x=i[a+8]+n,g=Math.min(c,f,x),m=Math.max(c,f,x);if(s<=g||s>=m)continue;let S=[],w=(v,P,I,C,L,M)=>{if(I<s&&M>=s||M<s&&I>=s){let T=(s-I)/(M-I);S.push(v+(C-v)*T,P+(L-P)*T)}};if(w(l,h,c,u,d,f),w(u,d,f,p,_,x),w(p,_,x,l,h,c),S.length>=4){let v=S[2]-S[0],P=S[3]-S[1];v*v+P*P>1e-4&&r.push([S[0],S[1],S[2],S[3]])}}return r}function zb(i){if(i.length<=1)return i;let e=new Uint8Array(i.length),t=[],n=0;for(let s=0;s<i.length;s++){e[n]=1;let r=i[n];t.push(r);let a=-1,l=1e12,h=!1,c=r[2],u=r[3];for(let d=0;d<i.length;d++){if(e[d])continue;let f=i[d],p=(f[0]-c)*(f[0]-c)+(f[1]-u)*(f[1]-u),_=(f[2]-c)*(f[2]-c)+(f[3]-u)*(f[3]-u);p<l&&(l=p,a=d,h=!1),_<l&&(l=_,a=d,h=!0)}if(a<0)break;if(h){let d=i[a];i[a]=[d[2],d[3],d[0],d[1]]}n=a}return t}function Vb(i,e,t){if(i.length<3)return[];let n=e%2===0?Math.PI/4:-Math.PI/4,s=Math.cos(n),r=Math.sin(n),a=i.map(d=>[d[0]*s-d[1]*r,d[0]*r+d[1]*s,d[2]*s-d[3]*r,d[2]*r+d[3]*s]),l=1e9,h=-1e9;for(let d of a)d[1]<l&&(l=d[1]),d[3]<l&&(l=d[3]),d[1]>h&&(h=d[1]),d[3]>h&&(h=d[3]);let c=[],u=0;for(let d=l+t*.6;d<h-t*.4;d+=t,u++){let f=[];for(let _ of a)(_[1]<d&&_[3]>=d||_[3]<d&&_[1]>=d)&&f.push(_[0]+(_[2]-_[0])*((d-_[1])/(_[3]-_[1])));if(f.length<2)continue;f.sort((_,x)=>_-x);let p=[];for(let _=0;_+1<f.length;_+=2)f[_+1]-f[_]>1.2&&p.push([f[_]+.35,f[_+1]-.35]);u%2===1&&p.reverse();for(let[_,x]of p){let g=u%2===1?x:_,m=u%2===1?_:x;c.push([g*s+d*r,-g*r+d*s,m*s+d*r,-m*r+d*s])}}return c}function Hb(){if(!o.bedLayout||!o.model)return null;let i=o.printerId+":"+o.layerH+":"+o.infillPct+":"+o.model.versions.length+":"+o.model.modelMtime;if(o.toolpathCache&&o.toolpathKey===i)return o.toolpathCache;o.toolpathKey=i;let e=o.bedLayout.maxZ,t=Hc(),n=Math.min(o.bedSlideY===null?64:12,Math.max(1,t.totalLayers)),s=Math.max(2.6,11.5-o.infillPct*.085),r=[];for(let a=0;a<n;a++){let l=Math.min(e-.04,(a+.5)*(e/n)),h=[],c=null,u=null;for(let f=0;f<o.model.parts.length;f++){let p=o.model.parts[f];if(p.role!=="print")continue;let _=o.bedLayout.offsets[p.id],x=o.group.children[f];if(!_||!x)continue;let g=kb(x.geometry.attributes.position.array,_[0],_[1],_[2],l);if(!g.length)continue;let m=zb(g),S=Vb(g,a,s);for(let w of[...m,...S]){if(c!==null){let P=Math.hypot(w[0]-c,w[1]-u);P>2.2&&h.push({x0:c,y0:u,x1:w[0],y1:w[1],len:P*.55,travel:!0})}let v=Math.hypot(w[2]-w[0],w[3]-w[1]);v>.05&&(h.push({x0:w[0],y0:w[1],x1:w[2],y1:w[3],len:v,travel:!1}),c=w[2],u=w[3])}}let d=0;for(let f of h)d+=f.len;r.push({z:l,moves:h,total:Math.max(.001,d)})}return o.toolpathCache=r,r}function ao(i=null){if(o.toolpathCache=null,!o.model){o.bedLayout=null;return}let[e,t,n]=i?.printer?.bed||Un().bed,s=i?.plateOffsets||null,r=5,a=6,l=r,h=r,c=0,u=r,d=r,f=0,p=0,_=[],x=new Set;for(let L=0;L<o.model.parts.length;L++){let M=o.model.parts[L];if(M.role!=="print")continue;let T=o.group.children[L];if(!T)continue;T.geometry.computeBoundingBox();let N=T.geometry.boundingBox,z=N.getSize(new A),H=z.x,q=z.y,Q=z.z;l>r&&l+H>e-r&&(l=r,h+=c+a,c=0),(i?!i.passed:l+H>e-r||h+q>t-r||Q>n)&&x.add(M.id),_.push({id:M.id,name:M.name,x:l,y:h,w:H,l:q,h:Q,min:N.min.clone()}),u=Math.max(u,l+H),d=Math.max(d,h+q),f=Math.max(f,Q),p+=M.volume,l+=H+a,c=Math.max(c,q)}let g=Math.max(0,u-r),m=Math.max(0,d-r),S=Math.max(r,(e-g)/2)-r,w=Math.max(r,(t-m)/2)-r,v={},P=[];for(let L of _){let M=s?.[L.id],T=M?M[0]:L.x+S-L.min.x,N=M?M[1]:L.y+w-L.min.y,z=M?M[2]:-L.min.z;v[L.id]=[T,N,z],P.push({id:L.id,name:L.name,x0:T+L.min.x,y0:N+L.min.y,x1:T+L.min.x+L.w,y1:N+L.min.y+L.l,h:L.h})}let I=i?.footprintMm||[g,m],C=i?!!i.passed:x.size===0;o.bedLayout={fits:C,bed:[e,t,n],offsets:v,boxes:P,maxZ:i?.maxHeightMm??f,totalVol:p,footprint:I,overflowIds:x}}function Zi(i=!1){if(!o.model)return;o.sliceAbort&&o.sliceAbort.abort();let e=new AbortController;o.sliceAbort=e;let t=o.model;o.sliceLoading=!0,o.sliceError=null,o.printPlaying=!1,o.tool==="steps"&&K.panel?.();let n=new URLSearchParams({printer:o.printerId,material:o.printMat,layer_height_mm:String(o.layerH),infill_pct:String(o.infillPct)});fetch("slice?"+n.toString(),{signal:e.signal}).then(async s=>{let r=await s.json();if(!s.ok)throw Error(r.error||"Slice request failed");return r}).then(s=>{o.model===t&&(o.sliceReport=s,o.sliceLoading=!1,o.sliceError=null,ao(s),o.mode===2&&o.buildView==="bed"&&(lr(),i&&K.fit?.(),K.refresh?.(),K.bars?.()),o.tool==="steps"&&K.panel?.())}).catch(s=>{s.name==="AbortError"||o.model!==t||(o.sliceLoading=!1,o.sliceError=s.message,o.tool==="steps"&&K.panel?.())})}function Hc(){let i=Bb(),e=o.sliceReport;if(e&&e.printer?.id===o.printerId&&e.material?.id===o.printMat&&Math.abs((e.layerHeightMm||0)-o.layerH)<1e-4&&e.infillPct===o.infillPct){let d=e.estimatedPrintMinutes||0,f=Math.floor(d/60),p=d%60;return{mat:i,totalLayers:e.layers||1,massG:e.estimatedFilamentG||0,filamentM:e.estimatedFilamentM||0,minutes:d,timeStr:f?f+"h "+p+"m":p+" min",maxZ:e.maxHeightMm||o.bedLayout?.maxZ||0,backend:e.slicerBackend||"benchform-analytical",orcaError:e.orcaError||null}}let t=o.bedLayout?.maxZ||0,n=(o.bedLayout?.totalVol||0)/1e3,s=Math.max(1,Math.ceil(t/o.layerH)),r=Math.min(1,.34+.66*(o.infillPct/100)),a=n*i.density*r,l=a/(i.density*Math.PI*.875*.875),h=n>0?Math.max(4,Math.round(n*(.2/o.layerH)*(.55+.45*o.infillPct/100)*1.65/i.speed+4)):0,c=Math.floor(h/60),u=h%60;return{mat:i,totalLayers:s,massG:a,filamentM:l,minutes:h,timeStr:c?c+"h "+u+"m":u+" min",maxZ:t,backend:"benchform-analytical",orcaError:null}}function Fm(i,e,t){let n=o.bedSlideY===null?0:o.bedSlideY-e;o.bedObj.position.y=n,o.zCarriageObj.position.set(0,0,t),o.gantryObj.position.set(0,o.bedSlideY??e,0),o.headObj.position.set(i,0,0);for(let s of o.group.children){let r=o.bedLayout.offsets[s.name];r&&(s.position.y=r[1]+n)}o.feedTube&&Um(o.bedLayout.bed,i,t)}function Gb([i,e,t],n){let s=new In(new ki(new tn(i,e,t)),new Vt({color:16076288,transparent:!0,opacity:.22}));s.position.set(i/2,e/2,t/2),o.printerGroup.add(s);let r=t+34;for(let a of[-16,i+16]){n(14,18,r,a,e*.52,r/2-12,2435632,.55,.38);let l=new Xe(new Sn(3.2,3.2,r-16,12),new At({color:11056060,metalness:.75,roughness:.28}));l.rotation.x=Math.PI/2,l.position.set(a+(a<0?10:-10),e*.52,r/2-12),o.printerGroup.add(l)}n(i+46,18,14,i/2,e*.52,t+22,2435632,.55,.38),n(i+46,e+34,12,i/2,e/2,-16,1645858,.35,.55);for(let a of[-12,i+12])n(8,e+24,8,a,e/2,34,3028285,.55,.38,o.zCarriageObj),n(3,e+16,3,a+(a<0?4.5:-4.5),e/2,34,12108748,.8,.24,o.zCarriageObj);o.gantryObj=new Ye,o.zCarriageObj.add(o.gantryObj),n(i+26,10,12,i/2,0,34,3423043,.6,.35,o.gantryObj),n(i+20,4,4,i/2,-6,34,12766420,.8,.25,o.gantryObj),o.headObj=new Ye,o.gantryObj.add(o.headObj),n(24,22,28,0,0,28,2830907,.25,.48,o.headObj),n(26,6,5,0,-10,34,16076288,.1,.3,o.headObj),n(14,14,8,0,0,12,10397872,.75,.3,o.headObj)}function lr(){let i=Un(),e=i.id+":"+i.bed.join("x");if(o.builtPrinterKey===e&&o.printerGroup.children.length)return;hn(o.printerGroup),o.builtPrinterKey=e;let[t,n,s]=i.bed,r=document.createElement("canvas");r.width=1024,r.height=1024;let a=r.getContext("2d");a.fillStyle="#24211c",a.fillRect(0,0,1024,1024);let l=77,h=()=>(l=Math.imul(1664525,l)+1013904223>>>0)/4294967296;for(let g=0;g<18e3;g++)a.fillStyle=h()>.45?"rgba(218,176,105,.075)":"rgba(0,0,0,.14)",a.fillRect(h()*1024,h()*1024,2,2);let c=1024/t,u=1024/n;for(let g=0;g<=t;g+=10){let m=g*c;a.strokeStyle=g%50===0?"rgba(235,198,125,.30)":"rgba(235,198,125,.10)",a.lineWidth=g%50===0?1.6:1,a.beginPath(),a.moveTo(m,0),a.lineTo(m,1024),a.stroke()}for(let g=0;g<=n;g+=10){let m=1024-g*u;a.strokeStyle=g%50===0?"rgba(235,198,125,.30)":"rgba(235,198,125,.10)",a.lineWidth=g%50===0?1.6:1,a.beginPath(),a.moveTo(0,m),a.lineTo(1024,m),a.stroke()}a.save(),a.setLineDash([8,6]),a.strokeStyle="rgba(245,170,82,.42)",a.lineWidth=2,a.strokeRect(5*c,5*u,(t-10)*c,(n-10)*u),a.restore(),a.fillStyle="rgba(245,196,120,.82)",a.font="600 24px Geist, sans-serif",a.textAlign="left",a.fillText(i.name.toUpperCase(),28,996),a.textAlign="right",a.fillText(t+" \xD7 "+n+" \xD7 "+s+" mm  \xB7  TEXTURED PEI",996,996),a.textAlign="left",a.font="18px Consolas",a.fillStyle="rgba(255,185,117,.86)",a.fillText("0,0",14,964),a.fillStyle="#3b3d42",a.fillRect(420,10,184,22);let d=new Ns(r);d.colorSpace=Ct,d.anisotropy=Math.min(o.renderer.capabilities.getMaxAnisotropy(),8);let f=(g,m,S,w,v,P,I,C=.2,L=.55,M=o.printerGroup)=>{let T=new Xe(new tn(g,m,S),I.isMaterial?I:new At({color:I,metalness:C,roughness:L}));return T.position.set(w,v,P),T.castShadow=!0,T.receiveShadow=!0,M.add(T),T};o.bedSlideY=i.id==="bambu_a1"?n/2:null,o.spoolObj=o.feedTube=null,o.bedObj=new Ye,o.zCarriageObj=new Ye,o.printerGroup.add(o.bedObj,o.zCarriageObj);let p=o.bedSlideY===null?14:4;f(t+p,n+p,7,t/2,n/2,-5.5,2566960,.45,.45,o.bedObj),f(t,n,2,t/2,n/2,-1,3813926,.35,.5,o.bedObj);let _=new Xe(new _n(t,n),new At({map:d,roughness:.62,metalness:.22}));_.position.set(t/2,n/2,.05),_.receiveShadow=!0,o.bedObj.add(_),f(46,12,2.2,t/2,-6,-1,2827548,.3,.55,o.bedObj);for(let g of[10,t-10])for(let m of[10,n-10])f(12,12,2.5,g,m,-8.2,5594211,.5,.4,o.bedObj);o.bedSlideY!==null?Nm(i.bed,f):Gb(i.bed,f);let x=new Xe(new zr(3.2,7,14),new At({color:14262600,metalness:.85,roughness:.25}));x.rotation.x=-Math.PI/2,x.position.set(0,0,3.5),o.headObj.add(x),o.nozzleRing=new Xe(new pi(2.6,.75,8,20),new ct({color:16751931})),o.nozzleRing.position.set(0,0,.4),o.headObj.add(o.nozzleRing),o.nozzleLight=new Gi(16751164,0,70,2),o.nozzleLight.position.set(0,0,3),o.headObj.add(o.nozzleLight),o.hotTrail=new In(new st,new Vt({color:16750648,transparent:!0,opacity:.95})),o.hotTrail.renderOrder=4,o.bedObj.add(o.hotTrail),o.travelLine=new ln(new st,new Vt({color:16766624,transparent:!0,opacity:.65})),o.travelLine.renderOrder=5,o.bedObj.add(o.travelLine)}function oo(){if(!o.bedLayout||!o.gantryObj||!o.headObj)return;let[i,e,t]=o.bedLayout.bed,n=Hc(),s=Math.max(.1,o.bedLayout.maxZ),r=Math.min(t-34,Math.max(46,s+28)),a=o.bedSlideY??e-18,l=o.bedSlideY===null?22:-12,h=Hb();if(o.printProgress>=.999||!o.bedLayout.boxes.length||!h?.length){o.printCut.constant=s+2,Fm(l,a,r),o.nozzleRing&&(o.nozzleRing.visible=!1),o.nozzleLight&&(o.nozzleLight.intensity=0),o.hotTrail&&(o.hotTrail.visible=!1),o.travelLine&&(o.travelLine.visible=!1),V("#printScrub")&&(V("#printScrub").value=1e3),V("#printLayer")&&(V("#printLayer").textContent="Layer "+n.totalLayers+" / "+n.totalLayers+" \xB7 "+s.toFixed(1)+" mm"),V("#printMeta")&&(V("#printMeta").textContent=Un().name+" \xB7 "+n.mat.name+" \xB7 ~"+n.massG.toFixed(1)+" g \xB7 ~"+n.timeStr);return}let c=Math.max(0,Math.min(1,(o.printProgress-.04)/.92)),u=c*h.length,d=Math.min(h.length-1,Math.floor(u)),f=Math.min(1,u-d),p=h[d],_=Math.max(.08,c*s);o.printCut.constant=_+.04;let x=i/2,g=e/2,m=_,S=!1,w=[],v=null;if(o.printProgress<.04){let I=Yp(o.printProgress/.04),C=h[0].moves[0],L=C?C.x0:i/2,M=C?C.y0:e/2;x=l+(L-l)*I,g=a+(M-a)*I,m=r+(h[0].z-r)*I,o.printCut.constant=.05}else if(o.printProgress>.96){let I=aa((o.printProgress-.96)/.04),C=h[h.length-1].moves,L=C[C.length-1],M=L?L.x1:i/2,T=L?L.y1:e/2;x=M+(l-M)*I,g=T+(a-T)*I,m=s+(r-s)*I,o.printCut.constant=s+2}else{let I=f*p.total,C=0;for(let L of p.moves)if(C+L.len<=I)L.travel||w.push(L.x0,L.y0,_+.16,L.x1,L.y1,_+.16),C+=L.len,x=L.x1,g=L.y1;else{let M=Math.max(0,Math.min(1,(I-C)/Math.max(1e-4,L.len)));if(x=L.x0+(L.x1-L.x0)*M,g=L.y0+(L.y1-L.y0)*M,L.travel){let T=Math.sin(M*Math.PI)*2;m=_+T,S=!1,v=[L.x0,L.y0,_+.2,x,g,m+.2,L.x1,L.y1,_+.2]}else S=!0,w.push(L.x0,L.y0,_+.16,x,g,_+.16);break}}Fm(x,g,m),o.nozzleRing&&(o.nozzleRing.visible=S,S&&o.nozzleRing.scale.setScalar(.86+.2*Math.sin(performance.now()*.028))),o.nozzleLight&&(o.nozzleLight.intensity=S?320:45),o.hotTrail&&(o.hotTrail.visible=w.length>=6,o.hotTrail.visible&&(o.hotTrail.geometry.dispose(),o.hotTrail.geometry=new st,o.hotTrail.geometry.setAttribute("position",new it(w,3)))),o.travelLine&&(o.travelLine.visible=!!v,v&&(o.travelLine.geometry.dispose(),o.travelLine.geometry=new st,o.travelLine.geometry.setAttribute("position",new it(v,3))));let P=Math.min(n.totalLayers,Math.max(1,Math.ceil(c*n.totalLayers)));V("#printScrub")&&(V("#printScrub").value=Math.round(o.printProgress*1e3)),V("#printLayer")&&(V("#printLayer").textContent="Layer "+P+" / "+n.totalLayers+" \xB7 "+_.toFixed(1)+" mm"),V("#printMeta")&&(V("#printMeta").textContent=Un().name+" \xB7 "+n.mat.name+" \xB7 ~"+n.massG.toFixed(1)+" g \xB7 ~"+n.timeStr)}function Gc(){if(o.asmSteps=[],o.asmIndex=0,o.asmT=1,o.asmPlaying=!1,!o.model)return;if(Array.isArray(o.model.assembly)&&o.model.assembly.length){o.asmSteps=o.model.assembly.map((r,a)=>({title:r.title||"Step "+(a+1),note:r.description||"",parts:r.parts||[]}));return}let i=new Set(Yt().flatMap(r=>r.parts)),e=o.model.parts.filter(r=>r.role==="reference"&&!i.has(r.id)),t=o.model.parts.filter(r=>r.role==="print"),n=o.model.parts.filter(r=>r.role==="buy"),s=o.model.parts.filter(r=>i.has(r.id)&&r.role!=="print");e.length&&o.asmSteps.push({title:"Position "+e.map(r=>r.name).join(" & "),note:"Place "+e.map(r=>r.name).join(" and ")+" flat on the workbench and verify mounting dimensions.",parts:e.map(r=>r.id)}),t.forEach((r,a)=>{o.asmSteps.push({title:"Install "+r.name,note:a===0?"Check printed fit on "+r.name+" first, then seat it cleanly onto its mating features.":"Align and seat "+r.name+" symmetrically opposite the previous part.",parts:[r.id]})});for(let r of n)o.asmSteps.push({title:"Add "+r.name,note:"Install hardware component: "+r.name+" and check alignment.",parts:[r.id]});s.length&&o.asmSteps.push({title:"Seat "+s.map(r=>r.name).join(" & "),note:"Seat "+s.map(r=>r.name).join(" and ")+" onto the pivot axis and confirm smooth rotation.",parts:s.map(r=>r.id)}),o.asmSteps.push({title:"Complete assembly",note:o.model.steps&&o.model.steps[o.model.steps.length-1]||"Verify full travel, cable slack, and clearances before use.",parts:[]})}function Hm(){let i=new Map,e=new Set(o.asmSteps[o.asmIndex]?.parts||[]),t=new Set;for(let r=0;r<o.asmIndex;r++)for(let a of o.asmSteps[r].parts)t.add(a);let n=Math.max(18,o.span*.42),s=new Set(Yt().flatMap(r=>r.parts));return o.group.children.forEach((r,a)=>{let l=r.name,h=o.model.parts[a];if(t.has(l)||o.asmIndex>=o.asmSteps.length-1){i.set(l,{phase:"done",off:null});return}if(e.has(l)){let c=h.role==="reference"&&!s.has(l),u=c?new A(0,-o.span*.16,o.span*.14):r.userData.split?r.userData.split.clone().multiplyScalar(.75):new A;c||(u.z=Math.max(n,Math.abs(u.z)+n*.65)),i.set(l,{phase:"active",off:u,tiltX:c?0:a%2?1:-1,tiltY:c?0:.5});return}i.set(l,{phase:"future",off:null})}),i}function Gm(i){if(hn(o.asmGuideGroup),!i)return;let e=performance.now()*.003%1;o.group.children.forEach(t=>{let n=i.get(t.name);if(!n||n.phase!=="active"||!n.off)return;t.geometry.computeBoundingBox();let s=t.geometry.boundingBox,r=s.getCenter(new A),a=s.getSize(new A);if(o.asmT<.86){let l=Math.max(0,1-o.asmT/.86),h=r.clone().add(n.off),c=r.clone(),u=c.clone().sub(h).normalize();o.asmGuideGroup.add(new ln(new st().setFromPoints([h,c]),new Vt({color:16076288,transparent:!0,opacity:.65*l})));let d=h.clone().lerp(c,.25+e*.65),f=new Xe(new zr(Math.max(1.5,o.span*.018),Math.max(4,o.span*.046),12),new ct({color:16076288,transparent:!0,opacity:.9*l}));f.position.copy(d),f.quaternion.setFromUnitVectors(new A(0,1,0),u),o.asmGuideGroup.add(f)}if(o.asmT>=.74&&o.asmT<.995){let l=(o.asmT-.74)/.26,h=Math.max(6,Math.hypot(a.x,a.y)*.42),c=new Xe(new Os(h*(.82+l*.38),h*(.9+l*.42),36),new ct({color:16761989,side:qt,transparent:!0,opacity:(1-l)*.78,depthWrite:!1}));c.position.set(r.x,r.y,s.min.z+.25),o.asmGuideGroup.add(c)}})}function Xn(i,e){o.model&&(o.buildView=i,e&&(o.tool=e),o.printPlaying=!1,o.asmPlaying=!1,o.stage.style.background=o.mode===2&&o.buildView==="bed"?"radial-gradient(ellipse at 48% 54%,#26241e,#14120b)":"",i==="bed"&&(ao(o.sliceReport),lr(),o.printProgress===0&&(o.printProgress=1),Zi(!1)),i==="assembly"&&(o.asmSteps.length||Gc(),o.asmT=0,o.asmLastT=0),o.hidden.clear(),o.selected="",K.reset?.(),K.fit?.(),K.refresh?.(),K.bars?.(),K.panel?.())}function va(i){o.asmIndex=Math.max(0,Math.min(o.asmSteps.length-1,i)),o.asmT=o.asmIndex===o.asmSteps.length-1?1:0,o.asmHold=0,o.asmLastT=0,o.asmDemoT=0,o.asmIndex===o.asmSteps.length-1&&Yt().length&&(o.angle=0),K.refresh?.(),K.bars?.(),K.panel?.()}function Wc(){o.printProgress>=.995&&(o.printProgress=0),o.printPlaying=!o.printPlaying,o.printLastT=0,K.bars?.(),ht()}function Xc(){o.asmIndex>=o.asmSteps.length-1&&o.asmT>=1&&(o.asmIndex=0,o.asmT=0),o.asmPlaying=!o.asmPlaying,o.asmLastT=0,o.asmHold=0,K.bars?.(),ht()}function Wm(){let i=o.model.parts,e=Hc(),t=Math.min(1,.34+.66*(o.infillPct/100)),n=(l,h,c)=>h.length?'<div class="role-head"><span>'+fe(l)+"</span><span>"+fe(c)+"</span></div>"+h.map(u=>{let d=i.indexOf(u),f=u.volume/1e3*e.mat.density*t;return'<div class="row part '+(o.selected===u.id?"sel ":"")+(o.expanded.has(u.id)?"open ":"")+(o.hidden.has(u.id)?"dim":"")+'" data-id="'+u.id+'"><button class="tiny" data-expand="'+d+'" aria-label="Details of '+fe(u.name)+'">'+kt("down")+'</button><button class="pick" data-pick="'+d+'"><i class="swatch" style="background:'+fe(u.color)+';margin:0"></i><span>'+fe(u.name)+"</span></button><small>"+(u.role==="print"?f.toFixed(1)+" g":u.role==="buy"?"Buy":"Ref")+'</small><button class="eye icon" data-eye="'+d+'" aria-label="'+(o.hidden.has(u.id)?"Show ":"Hide ")+fe(u.name)+'">'+kt(o.hidden.has(u.id)?"off":"eye")+"</button></div>"+(o.expanded.has(u.id)?'<div class="partdata">'+$t("Size",Dn(u.size))+$t("Volume",(u.volume/1e3).toFixed(2)+" cm\xB3")+(u.role==="print"?$t("Est. filament",f.toFixed(1)+" g ("+e.mat.name+")"):"")+'<div class="row"><button class="soft" data-only="'+d+'">Isolate</button>'+(u.role==="print"?'<button class="soft" data-onbed="'+d+'">View on bed</button>':"")+"</div></div>":"")}).join(""):"",s=i.filter(l=>l.role==="print"),r=i.filter(l=>l.role==="buy"),a=i.filter(l=>l.role==="reference");o.side.innerHTML="<h3>Build parts</h3>"+n("3D Printable",s,s.length+" \xB7 ~"+e.massG.toFixed(1)+" g")+n("Hardware / Buy",r,r.length+" items")+n("Reference / Existing",a,a.length+" parts")+'<div class="stack">'+$t("Overall size",Dn(o.bounds.getSize(new A).toArray()))+la()+"</div>"+(o.hidden.size?'<button id="all" class="menu">Show all parts</button>':"")+(s.length?'<hr><button id="goBed" class="white menu">'+kt("printer")+" Open 3D printer simulation</button>":"")+'<button id="goAsm" class="menu">'+kt("layers")+" Open parts assembly</button>",gt("[data-expand]","expand",l=>{let h=i[l].id;o.expanded.has(h)?o.expanded.delete(h):o.expanded.add(h),K.panel?.()}),gt("[data-pick]","pick",l=>K.select?.(i[l].id)),gt("[data-eye]","eye",l=>{let h=i[l].id;o.hidden.has(h)?o.hidden.delete(h):o.hidden.add(h),K.refresh?.(),K.bars?.(),K.panel?.()}),gt("[data-only]","only",l=>{o.hidden.clear(),i.forEach((h,c)=>{c!==+l&&o.hidden.add(h.id)}),o.selected=i[+l].id,K.refresh?.(),K.bars?.(),K.panel?.()}),gt("[data-onbed]","onbed",l=>{o.selected=i[+l].id,Xn("bed","steps")}),se("all",()=>{o.hidden.clear(),K.refresh?.(),K.bars?.(),K.panel?.()}),se("goBed",()=>Xn("bed","steps")),se("goAsm",()=>Xn("assembly","steps")),ca()}function Xm(){let i=o.model.parts,e=i.filter(f=>f.role==="print"),t=i.filter(f=>f.role!=="print"),n=i.filter(f=>f.role==="buy"),s=f=>'<img alt="" src="'+K.thumb(f.map(p=>p.id))+'">',r=Hc(),a=Un(),l=o.bedLayout?o.bedLayout.fits:!0,h=r.orcaError?'<details class="stack"><summary><span class="pill-amber">\u26A0 Analytical \xB7 OrcaSlicer error</span></summary><p>'+fe(r.orcaError)+"</p></details>":"",c=o.sliceError?'<div class="row stack"><span class="pill-warn">\u2715 '+fe(o.sliceError)+'</span><button id="retrySlice" class="soft">Retry</button></div>':"",u=e.length?'<div class="buildrow clickable '+(o.buildView==="bed"?"active":"")+'" id="cardPrint"><div class="row">'+s(e)+'<div class="grow"><b>Make the '+fe(e[0].name.toLowerCase())+(e.length>1?" and "+(e.length-1)+" more":"")+'</b><div class="row"><span class="'+(l?"pill-ok":"pill-warn")+'">'+(l?"\u2713 Fits "+a.bed[0]+"\xD7"+a.bed[1]+" mm":"\u2715 Exceeds bed")+'</span></div><div class="row actions"><button class="white" id="download">Download '+kt("down")+'</button><button id="simPrint">'+(o.buildView==="bed"?"Simulate":"View bed")+'</button><button id="how">Guide</button></div></div></div>'+(o.buildView==="bed"?'<div class="stack"><label class="field">Printer<select id="printerSel">'+zm().map(f=>'<option value="'+f.id+'" '+(f.id===o.printerId?"selected":"")+">"+fe(f.name)+"</option>").join("")+'</select></label><label class="field">Material<select id="matSel">'+Vm().map(f=>'<option value="'+f.id+'" '+(f.id===o.printMat?"selected":"")+">"+fe(f.name)+" ("+fe(f.temp)+")</option>").join("")+'</select></label><div class="row"><label class="field grow">Layer<select id="layerSel">'+Om([.12,.16,.2,.28],o.layerH).map(f=>'<option value="'+f+'" '+(f===o.layerH?"selected":"")+">"+(+f.toFixed(2)===f?f.toFixed(2):f)+" mm</option>").join("")+'</select></label><label class="field grow">Infill<select id="infillSel">'+Om([15,20,40,100],o.infillPct).map(f=>'<option value="'+f+'" '+(f===o.infillPct?"selected":"")+">"+f+"%</option>").join("")+'</select></label></div><div class="statgrid'+(o.sliceLoading?" busy":"")+'" aria-live="polite" aria-busy="'+o.sliceLoading+'"><div class="stat"><small>Est. filament</small><b>'+r.massG.toFixed(1)+" g \xB7 "+r.filamentM.toFixed(1)+' m</b></div><div class="stat"><small>Est. print time</small><b>~'+r.timeStr+'</b></div><div class="stat"><small>Layers</small><b>'+r.totalLayers+" ("+r.maxZ.toFixed(1)+' mm)</b></div><div class="stat"><small>Plate footprint</small><b>'+(o.bedLayout?o.bedLayout.footprint[0].toFixed(0)+"\xD7"+o.bedLayout.footprint[1].toFixed(0):"0\xD70")+" mm</b></div></div>"+(o.model.print?.warnings||[]).map(f=>"<p>"+fe(f)+"</p>").join("")+c+h+"</div>":'<div class="row stack"><span class="num">1</span><div><b>Print '+e.length+" parts</b><p>"+e.map(f=>fe(f.name)).join(", ")+"</p></div></div>")+"</div>":'<div class="buildrow"><p>No printable parts (<code>role="print"</code>) in this model.</p></div>',d='<div class="buildrow clickable '+(o.buildView==="assembly"?"active":"")+'" id="cardAsm"><div class="row">'+s(i)+'<div class="grow"><b>Put it together</b><small>'+o.asmSteps.length+' interactive assembly steps</small><div class="row"><button class="'+(o.buildView==="assembly"?"white":"soft")+'" id="openAsm">'+(o.buildView==="assembly"?o.asmPlaying?"Pause":"Play assembly":"Animate assembly")+"</button></div></div></div>"+(o.buildView==="assembly"?'<div class="stack">'+o.asmSteps.map((f,p)=>'<button class="asm-step '+(p===o.asmIndex?"on":p<o.asmIndex?"done":"")+'" data-asm="'+p+'"><span class="num">'+(p+1)+'</span><div class="grow"><b>'+fe(f.title)+"</b><small>"+fe(f.note)+"</small></div></button>").join("")+"</div>":"<ol>"+o.model.steps.map(f=>"<li>"+fe(f)+"</li>").join("")+"</ol>")+"</div>";o.side.innerHTML=u+d+'<div class="buildrow row"><div class="tile">'+kt("list")+'</div><div class="grow"><b>What to buy</b><div class="row"><button id="copy" class="soft">Copy BOM '+kt("down")+"</button></div></div><small>"+n.length+" items</small></div>"+(t.length?'<div class="row buildrow clickable" id="cardParts">'+s(t)+'<div class="grow"><b>Parts list ('+i.length+")</b><small>"+e.length+" print \xB7 "+n.length+" buy \xB7 "+t.filter(f=>f.role==="reference").length+" ref</small></div></div>":"")+'<button id="package" class="menu">'+kt("share")+"Download build ZIP ("+a.bed[0]+" mm bed)</button>",se("download",f=>{f?.stopPropagation(),K.pop?.("share")}),se("simPrint",f=>{f?.stopPropagation(),o.buildView!=="bed"?Xn("bed","steps"):(o.printProgress=0,o.printPlaying=!0,o.printLastT=0,K.refresh?.(),K.bars?.())}),se("openAsm",f=>{f?.stopPropagation(),o.buildView!=="assembly"?Xn("assembly","steps"):Xc()}),se("cardPrint",f=>{!f.target.closest("button,select,input")&&o.buildView!=="bed"&&Xn("bed","steps")}),se("cardAsm",f=>{!f.target.closest("button,select,input")&&o.buildView!=="assembly"&&Xn("assembly","steps")}),se("cardParts",()=>Xn("parts","parts")),se("retrySlice",()=>Zi(!1)),V("#printerSel")&&(V("#printerSel").onchange=f=>{o.printerId=f.target.value,ao(),lr(),K.fit?.(),K.refresh?.(),K.bars?.(),K.panel?.(),Zi(!0)}),V("#matSel")&&(V("#matSel").onchange=f=>{o.printMat=f.target.value,oo(),K.panel?.(),Zi(!1)}),V("#layerSel")&&(V("#layerSel").onchange=f=>{o.layerH=+f.target.value,oo(),K.panel?.(),Zi(!1)}),V("#infillSel")&&(V("#infillSel").onchange=f=>{o.infillPct=+f.target.value,oo(),K.panel?.(),Zi(!1)}),gt("[data-asm]","asm",f=>{o.asmPlaying=!1,va(+f)}),se("package",()=>K.download?.("download.zip")),se("copy",()=>ds(i.map(f=>f.role+" \xB7 "+f.name+" ("+Dn(f.size)+")").join(`
`))),se("how",f=>{f?.stopPropagation(),o.popup.innerHTML="<h3>How to print</h3><p>Download the 3MF packed for <b>"+fe(a.name)+"</b> ("+a.bed.join(" \xD7 ")+" mm) and open it in Bambu Studio or OrcaSlicer. Confirm material ("+fe(r.mat.name)+"), "+o.layerH.toFixed(2)+" mm layer height, "+o.infillPct+"% infill, supports and clearances before printing.</p>"})}var Ed=()=>[0,0,0,1,0,0,0],li=[],Ji=Ed(),zt=null,qn=0,$i=0,co=null,ba=!0,Ki,Ma=!1,Yc=!0,Td=!1,ho=!1,Mt=()=>ho?[]:Yt(),xs=(i,e,t)=>Math.max(e,Math.min(t,i)),jm=i=>i.type==="slide"?" mm":"\xB0",qm=(i,e)=>e.toFixed(1)+jm(i),Sa=()=>!ho&&o.model.motion?.qpos?.length?{frames:o.model.motion.qpos,fps:o.model.motion.fps,sweep:!0}:null,cr=()=>zt?(zt.frames.length-1)*1e3/zt.fps:0;function hr(i=440,e=.065){if(ba||!Ki)return;let t=Ki.createOscillator(),n=Ki.createGain(),s=Ki.currentTime;t.type="sine",t.frequency.setValueAtTime(i,s),t.frequency.exponentialRampToValueAtTime(i*.56,s+e),n.gain.setValueAtTime(.065,s),n.gain.exponentialRampToValueAtTime(1e-4,s+e),t.connect(n).connect(Ki.destination),t.start(),t.stop(s+e)}function Wb(){$i++,o.start=null,qc(null,!0),o.controls.enabled=!0,o.canvas.style.cursor="",V("#rotateHint").hidden=!0}function uo(i=!1){ho=i,Wb(),zt=Sa(),o.elapsed=0,qn=0,Yc=!0,Ma=!1,li=Mt().map(e=>e.initial),Ji=Ed(),o.picked=null}function Zm(){let i=Object.fromEntries(Mt().map((n,s)=>[n.id,li[s]])),e=Lu(Mt(),i);return{world:new Map(Mt().map(n=>[n.id,e.get(n.parts[0])])),parts:e}}function vs(){if(o.mode!==1||Je())return;let{parts:i}=Zm(),[e,t,n,s,r,a,l]=Ji,h=new Ut(r,a,l,s),c=o.center.clone().sub(o.center.clone().applyQuaternion(h)).addScaledVector(new A(e,t,n),o.span);for(let d of o.group.children){let f=i.get(d.name);f?f.decompose(d.position,d.quaternion,d.scale):(d.position.copy(c),d.quaternion.copy(h))}let u=Mt()[qn];V("#readout")&&(V("#readout").textContent=u?u.name+" \xB7 "+qm(u,li[qn]):"\u0394z "+(n*o.span).toFixed(1)+" mm"),V("#time")&&(V("#time").textContent=(o.elapsed/1e3).toFixed(2)+" / "+(cr()/1e3).toFixed(2)+" s"),V("#scrub")&&(V("#scrub").value=o.elapsed),Mt().forEach((d,f)=>{let p=V("#drive"+f);p&&(p.value=li[f],V("#value"+f).textContent=qm(d,li[f]))}),ht()}function lo(i){if(!zt)return;o.elapsed=xs(i,0,cr());let e=o.elapsed*zt.fps/1e3,t=Math.min(Math.floor(e),zt.frames.length-1),n=zt.frames[t],s=zt.frames[t+1]||n,r=e-t,a=(l,h)=>l+(s[h]-l)*r;if(Mt().length)li=n.map((l,h)=>xs(a(l,h),...Mt()[h].limits));else{let l=c=>new Ut(c[4],c[5],c[6],c[3]),h=l(n).slerp(l(s),r);Ji=[...n.slice(0,3).map(a),h.w,h.x,h.y,h.z],!Ma&&zt.impact!=null&&e>=zt.impact&&(hr(155,.14),Ma=!0)}vs()}function Qi(){Yc=!1,V("#rotateHint").hidden=!0}async function wd(i){Qi(),o.start=null;let e=++$i,t={free:ho,revision:o.model.versions.length,pose:Mt().length?li:Ji,...i};try{let n=await fetch("try",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}),s=await n.json();if(e!==$i)return;if(!n.ok||!s.frames?.length)throw Error(s.error||"Restart the scene to continue.");zt=s,o.elapsed=0,Ma=!1,o.start=performance.now(),hr(370),K.bars(),lo(0)}catch(n){e===$i&&(Ot(n.message,4500),K.bars())}}function ys(i){if(Qi(),Je()){o.checking=!1,Gt(),o.start=null;let e=i>0?30:i<0?60:0;o.elapsed=e*1e3/o.study.fps,yn(e),hr(),K.bars();return}if(Mt().length){let e=li.slice(),t=Mt()[qn];e[qn]=i===0?t.initial:t.limits[i>0?1:0],wd({target:e})}else i||(Ji=Ed(),Ji[2]=.52,vs()),wd({velocity:[-i*2.8,0,0,0,-i*1.6,0]})}function Ta(){uo(ho),o.spin=!1,o.poseIndex=0,o.checking=!1,Gt(),Yc=!1,Je()&&yn(0),K.refresh(),K.bars(),K.panel(),hr(280)}function jc(){if($i++,Qi(),o.start!==null){o.start=null,K.bars();return}if(!zt){if(!Mt().length){ys(0);return}zt=Sa()}zt&&(o.elapsed>=cr()&&(o.elapsed=0,Ma=!1),o.start=performance.now()-o.elapsed/o.runSpeed,lo(o.elapsed),hr(),K.bars())}function Km(i){let e=Math.max(0,i-o.start)*o.runSpeed;if(e>=cr()){if(zt.sweep&&Td){o.start=i,lo(0);return}o.start=null,lo(cr()),zt.fell?(Ta(),Ot("Off the desk \xB7 returned to start")):K.bars()}else lo(e)}function $m(){let i=Mt().map((e,t)=>'<label class="jointControl"><span class="row"><span class="grow">'+fe(e.name)+'</span><b id="value'+t+'"></b></span><input type="range" id="drive'+t+'" min="'+e.limits[0]+'" max="'+e.limits[1]+'" step=".01" aria-label="'+fe(e.name)+'"><small>'+e.limits.join(" \u2026 ")+jm(e)+" \xB7 "+e.torque+(e.type==="slide"?" N":" N\xB7m")+" limit</small></label>").join("");o.side.innerHTML="<small>MuJoCo \xB7 simulated</small><h3>"+(i?"Joint controls":"Rigid body")+"</h3>"+i+(i?'<p>Drag a moving part to pose it. Use the arrows for a driven move. Joint limits and drive forces are modeled. Part contacts are excluded.</p><button class="white" id="sweep">Run '+ +(o.model.motion.qpos.length-1)/o.model.motion.fps+" s sweep</button>"+Ht("loop","Loop sweep",Td):"<p>Drag to lift, then release to drop or throw. The assembly moves as one convex body under gravity. Only the desktop has contact.</p>")+"<hr><h3>Workshop</h3>"+Ht("spin","Orbit camera",o.spin)+Ht("props","Desk accessories",o.showTools)+Ht("lamp","Task lamp",o.lampOn)+"<p>Drag the background to orbit. Use \u2190 / \u2192 to move and R to restart.</p>",Mt().forEach((e,t)=>{let n=V("#drive"+t);n.oninput=()=>{Qi(),$i++,o.start=null,o.elapsed=0,zt=Sa(),qn=t,li[t]=+n.value,K.bars(),vs()}}),se("sweep",()=>{$i++,o.start=null,zt=Sa(),o.elapsed=0,jc()}),V("#loop")&&(V("#loop").onchange=e=>Td=e.target.checked),vs()}function Jm(){if(Yt().length){let r=V("#source");r.querySelector("small")?.remove(),r.insertAdjacentHTML("beforeend",'<select id="trialKind" aria-label="Physics mode"><option value="drive">Joint motion</option><option value="free">Free body</option></select>'),V("#trialKind").value=ho?"free":"drive",V("#trialKind").onchange=a=>{uo(a.target.value==="free"),o.spin=!1,o.selected="",K.refresh(),K.bars(),K.panel()}}let i=Mt()[qn],e=i?.type==="hinge",t=e?"Turn":i?"Slide":"Push",n=Mt().length>1?'<select id="axisPick" aria-label="Active joint">'+Mt().map((r,a)=>'<option value="'+a+'">'+fe(r.name)+"</option>").join("")+"</select>":"",s=o.start!==null?"Pause":zt?o.elapsed&&o.elapsed<cr()?"Resume":"Play motion":"Drop";V("#bottom").innerHTML='<div class="row playback">'+rt("restart","","Restart","","Restart")+rt("play",o.start!==null?"pause":"play",s)+'<input type="range" id="scrub" aria-label="Simulation time" min="0" max="'+cr()+'" step="1" '+(zt?"":"disabled")+'><span id="time"></span><select id="rate" aria-label="Speed">'+[.25,.5,1,2].map(r=>'<option value="'+r+'" '+(r===o.runSpeed?"selected":"")+">"+r+"\xD7</option>").join("")+'</select></div><div class="row lower">'+n+'<span id="readout"></span>'+rt("left","",t+" left","","\u2190 "+t)+rt("homePose","",i?"Return to initial position":"Drop","",i?"Home":"Drop")+rt("right","",t+" right","",t+" \u2192")+"</div>",V("#axisPick")&&(V("#axisPick").value=qn,V("#axisPick").onchange=r=>{qn=+r.target.value,K.bars()}),se("left",()=>ys(i&&!e?-1:1)),se("right",()=>ys(i&&!e?1:-1)),se("homePose",()=>ys(0)),se("restart",Ta),se("play",jc),V("#scrub").oninput=r=>{$i++,o.start=null,Qi(),lo(+r.target.value),V("#play").innerHTML=kt("play"),V("#play").setAttribute("aria-label","Play motion")},V("#rate").onchange=r=>{o.runSpeed=+r.target.value,o.start!==null&&(o.start=performance.now()-o.elapsed/o.runSpeed)},vs()}function Qm(){let i=rt("mute",ba?"quiet":"sound",ba?"Unmute effects":"Mute effects","icon");V("#bottom .playback").insertAdjacentHTML("beforeend",i),se("mute",()=>{if(!Ki&&window.AudioContext&&(Ki=new AudioContext),!Ki){Ot("Audio unavailable");return}ba=!ba,Ki.resume(),hr(600),K.bars()});let e=V("#rotateHint");o.stage.classList.toggle("recording",Je()),e.hidden=!Yc||o.tool!==""||o.start!==null,e.textContent=Je()?"\u2190  Turn left":Mt().length?Mt()[qn].type==="slide"?"Slide to limit  \u2192":"\u2190  Turn left":"Lift & drop  \u2193",e.title=Je()?"Drag the robot sideways to scrub recorded poses":Mt().length?"Drag a moving part to set its pose":"Drag the model to lift and release it",e.onclick=()=>ys(Je()||Mt().length?1:0)}function Ad(i){let e=o.canvas.getBoundingClientRect();return o.ray.setFromCamera({x:2*(i.clientX-e.left)/e.width-1,y:1-2*(i.clientY-e.top)/e.height},o.camera),o.ray.ray}function Xb(i){if(o.mode!==1||o.checking||co||!i.isPrimary||i.button!==0||o.busy)return;Ad(i);let e=Je()?o.study.parts.map(r=>r.object):o.group.children,t=o.ray.intersectObjects(e.filter(r=>r.visible),!1)[0];if(!t)return;let n=Mt().findIndex(r=>r.parts.includes(t.object.name));if(!Je()&&Mt().length&&n<0)return;let s={id:i.pointerId,x:i.clientX,y:i.clientY,frame:o.poseIndex,home:Ji.slice(),time:performance.now(),velocity:[0,0,0,0,0,0],moved:!1};if(!(Pt()&&(s.live=mm(t),!s.live))){if(!Je()&&Mt().length){let r=Mt()[n],a=Zm().world.get(r.parent)||new De;s.axis=new A(...r.axis).transformDirection(a),s.pivot=new A(...r.pivotMm).applyMatrix4(a),s.plane=new nn().setFromNormalAndCoplanarPoint(s.axis,s.pivot),s.arm=t.point.clone().sub(s.pivot).projectOnPlane(s.axis),s.index=n,s.initial=li[n],s.slide=r.type==="slide"}co=s,o.controls.enabled=!1,o.spin=!1,o.camTween=null,o.dampingTicks=0,o.down=null,o.canvas.setPointerCapture(i.pointerId),o.canvas.style.cursor="grabbing",i.stopImmediatePropagation()}}function qb(i){let e=co;if(!e||i.pointerId!==e.id)return;i.stopImmediatePropagation();let t=i.clientX-e.x,n=i.clientY-e.y;if(!e.moved&&Math.hypot(t,n)<4)return;e.moved||(e.moved=!0,$i++,o.start=null,Qi(),Gt(),Je()||(qn=e.index??0,zt=Sa(),o.elapsed=0),K.bars());let s=(o.camera.top-o.camera.bottom)/o.camera.zoom/o.canvas.clientHeight;if(Pt()&&e.live){gm(e.live,t*s/o.span,n*s/o.span,i.shiftKey);return}if(Je()){let h=xs(e.frame+t*s/o.span*65,0,o.study.frames-1);o.elapsed=h*1e3/o.study.fps,yn(h);return}let r=new A().setFromMatrixColumn(o.camera.matrixWorld,0),a=new A().setFromMatrixColumn(o.camera.matrixWorld,1),l=r.multiplyScalar(t*s).addScaledVector(a,-n*s);if(e.index!=null){let h=Mt()[e.index],c=Ad(i),u=t*s/o.span*120;if(e.slide){let d=1-c.direction.dot(e.axis)**2;u=d>.03?l.dot(e.axis)/d:-n*s}else if(Math.abs(c.direction.dot(e.axis))>.1&&e.arm.length()>o.span*.015){let d=c.intersectPlane(e.plane,new A);if(d){let f=d.sub(e.pivot);u=Gs.radToDeg(Math.atan2(e.axis.dot(e.arm.clone().cross(f)),e.arm.dot(f)))}}li[e.index]=xs(e.initial+u,...h.limits)}else{l.divideScalar(o.span);let h=performance.now(),c=Math.max(.016,(h-e.time)/1e3),u=[xs(e.home[0]+l.x,-1.3,1.3),xs(e.home[1]+l.y,-.56,.56),xs(e.home[2]+Math.max(l.z,-n*s/o.span*.55),e.home[2],1.1)];for(let d=0;d<3;d++)e.velocity[d]=xs((u[d]-Ji[d])/c,-3,3),Ji[d]=u[d];e.time=h}vs()}function qc(i,e=!1){let t=co;!t||i&&i.pointerId!==t.id||(co=null,o.controls.enabled=!0,o.canvas.style.cursor="",o.canvas.hasPointerCapture(t.id)&&o.canvas.releasePointerCapture(t.id),i?.stopImmediatePropagation(),!e&&(t.moved?!Je()&&t.index==null?(performance.now()-t.time>120&&t.velocity.fill(0),wd({velocity:t.velocity})):hr(280):Je()?Lc(i):t.index!=null?(qn=t.index,K.bars(),o.tool!=="rotate"&&K.openTool("rotate")):ys(0)))}var Ym=0;function Yb(i){if(o.mode!==1||co||i.buttons||i.pointerType!=="mouse"||o.busy)return;if(o.checking){o.canvas.style.cursor="crosshair";return}if(performance.now()-Ym<55)return;Ym=performance.now(),Ad(i);let e=Je()?o.study.parts.map(s=>s.object):o.group.children,t=o.ray.intersectObjects(e.filter(s=>s.visible),!1)[0],n=t&&(Pt()?!t.object.name.startsWith("Fixed"):Je()||!Mt().length||Mt().some(s=>s.parts.includes(t.object.name)));o.canvas.style.cursor=n?"grab":""}function eg(){o.canvas.addEventListener("pointermove",Yb),o.canvas.addEventListener("pointerdown",Xb,!0),o.canvas.addEventListener("pointermove",qb,!0),o.canvas.addEventListener("pointerup",qc,!0);for(let i of["pointercancel","lostpointercapture"])o.canvas.addEventListener(i,e=>qc(e,!0),!0);window.addEventListener("blur",()=>qc(null,!0))}function ig(){return Math.pow(10,Math.floor(Math.log10(o.span/12)))*([1,2,5,10].find(i=>i>=o.span/17/Math.pow(10,Math.floor(Math.log10(o.span/12))))||10)}function Jc(i,e,t=1,n=420){if(!o.cameraReady||n<=0){o.camTween=null,o.camera.position.copy(i),o.controls.target.copy(e),o.camera.zoom=t,o.cameraReady=!0,Ci(),o.controls.update();return}o.camTween={t0:performance.now(),dur:n,p0:o.camera.position.clone(),p1:i.clone(),tA:o.controls.target.clone(),tB:e.clone(),z0:o.camera.zoom,z1:t},Ci(),ht()}function Ci(){let i=o.stage.clientWidth,e=o.stage.clientHeight,t=i/e;if(!i||!e)return;let n=o.side.offsetWidth,s=i>770&&n?Math.ceil((n+12)/2):0,r=(i-s*2)/e,a;if(o.mode===1)a=o.span*Math.max((Je()?[3.35,2.49,2.9,6.09]:[3.05,1.74,2.66,6.09])[o.deskView],[4.4,Je()?1.28:1.94,3.98,8.85][o.deskView]/r);else if(o.mode===2&&o.buildView==="bed"){let[h,c]=Un().bed;a=Un().id==="bambu_a1"?Math.max(h,c)*Math.max(2.72,2.6/r):Math.max(h,c)*1.46/Math.min(1,r)}else{let h=o.mode===2&&o.buildView==="assembly"?.32:o.explodeCurrent*.006;a=o.span*(1.6+h)/Math.min(1,r)}let l=o.mode===2&&o.buildView==="bed"?Math.max(o.span,Math.max(...Un().bed))*40:o.span*100;Object.assign(o.camera,{left:-a*t/2,right:a*t/2,top:a/2,bottom:-a/2,near:.01,far:l}),o.camera.setViewOffset(i,e,s,o.mode===1&&o.deskView===0?-e*.018:7,i,e),o.camera.updateProjectionMatrix(),ht()}function Yn(i=0,e=!1){if(o.camera.up.set(0,o.up===1?1:0,o.up===2?1:0),o.mode===2&&o.buildView==="bed"){o.camera.up.set(0,0,1);let[r,a,l]=Un().bed,h=o.bedLayout?.maxZ||20,c=Un().id==="bambu_a1",u=c?new A(r/2+38,a/2,l*.36):new A(r/2,a/2,Math.min(l*.22,Math.max(18,h*.75))),d=new A(c?-.5:.62,-1,c?.5:.62).normalize();Jc(u.clone().addScaledVector(d,Math.max(r,a)*4.5),u,1,e?0:440);return}let t=[[.72,-1,.68],[0,-1e-4,1],[0,-1,1e-4],[1,0,1e-4]][i],n=new A(...o.mode===1?[[.33,-1,.7],[.5,-1,Je()?.32:.95],[0,-1e-5,1],[.36,-1,.37]][o.deskView]:t).normalize();o.up===1&&n.applyAxisAngle(new A(1,0,0),-Math.PI/2);let s=o.center.clone();o.mode===1&&(s.z=o.bounds.min.z+o.span*(o.deskView===3?.91:Je()?o.deskView===1?.81:.56:o.deskView===0?.17:(o.center.z-o.bounds.min.z)/o.span)),Jc(s.clone().addScaledVector(n,o.span*9),s,1,e?0:420)}function Zc(){let i=o.stage.clientWidth,e=o.stage.clientHeight;if(!i||!e)return;let t=Math.min(window.devicePixelRatio||1,2);o.renderer.getPixelRatio()!==t&&o.renderer.setPixelRatio(t),o.renderer.setSize(i,e,!1),Ci()}function vn(){ht(),o.issue&&(o.issue=null,ot()),o.showGeoSpecOverlay?_s():hn(o.marks),o.points=[],o.badge.textContent=o.measure?"Pick two surface points":""}function Qc(){o.grid&&(o.scene.remove(o.grid),o.grid.dispose());let i=o.spacing>0?o.spacing:ig(),e=Math.min(240,Math.max(24,Math.ceil(o.span*2.5/i)*2));o.grid=new $o(i*e,e,16076288,3881523),o.up===2&&(o.grid.rotation.x=Math.PI/2),o.grid.position.copy(o.center),o.grid.position.setComponent(o.up,o.bounds.min.getComponent(o.up)-o.span*.002),o.grid.material.transparent=!0,o.grid.material.opacity=.62,o.grid.material.depthWrite=!1,o.grid.material.onBeforeCompile=t=>{t.vertexShader=`varying vec3 gp;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 gp=position;`),t.fragmentShader=`varying vec3 gp;
`+t.fragmentShader.replace("#include <opaque_fragment>","diffuseColor.a *= 1.0-smoothstep("+(.37*o.span).toFixed(5)+","+(1.31*o.span).toFixed(5)+`,length(gp));
#include <opaque_fragment>`)},o.grid.material.customProgramCacheKey=()=>String(o.span),o.scene.add(o.grid),ht()}function ot(){if(!o.model)return;let i=o.mode===2&&o.buildView==="bed",e=o.mode===2&&o.buildView==="assembly",t=o.mode===2&&o.buildView==="parts";if(o.grid.visible=o.spacing!==0&&o.mode===0||e||t,o.grid.position.setComponent(o.up,o.bounds.min.getComponent(o.up)-o.span*(.002+(o.mode===0?o.explodeCurrent*.0045:0))),o.cut.normal.set(0,0,0).setComponent(o.axis,-o.flip),o.cut.constant=o.plane*o.flip,o.mode===1&&rm(),o.bench.visible=o.mode===1,o.bench.scale.setScalar(o.span),o.bench.position.copy(o.center),o.bench.position.z=o.bounds.min.z,o.printerGroup.visible=i,o.asmGuideGroup.visible=e,o.controls.maxPolarAngle=o.mode===1||i?Math.PI*.485:Math.PI,o.skyLight.intensity=o.mode===1?1.22:i?1.55:1.84,o.sun.intensity=o.mode===1?2.14:i?1.95:1.74,o.mode===1&&Ti(),om(),i){lr();let[a,l,h]=Un().bed,c=Un().id==="bambu_a1",u=Math.max(a,l)*(c?1.8:1);o.sun.position.set(a*.12,-l*.55,h*1.45),o.sun.target.position.set(a/2,l/2,0),c&&o.sun.position.sub(o.sun.target.position).multiplyScalar(1.9).add(o.sun.target.position),Object.assign(o.sun.shadow.camera,{left:-u*.9,right:u*.9,bottom:-u*.9,top:u*.9,near:u*.1,far:u*4}),o.sun.shadow.normalBias=u*.0022,o.sun.shadow.camera.updateProjectionMatrix()}else{o.sun.position.copy(o.center).addScaledVector(new A(-1,-1.7,3),o.span),o.sun.target.position.copy(o.center);let a=o.span*(o.mode===1?3.7:1);o.sun.shadow.camera.right!==a&&(Object.assign(o.sun.shadow.camera,{left:-a,right:a,bottom:-a,top:a,near:o.span*.04,far:o.span*8}),o.sun.shadow.camera.updateProjectionMatrix()),o.sun.shadow.normalBias=o.span*.0026}o.floor.visible=!1,o.renderer.shadowMap.enabled=o.mode===1||i||o.style===2;let n=e?Hm():null,s=o.model.pcb?.referencePartId||"pcb_board",r=new Set;if(o.showGeoSpecOverlay&&o.checks.report)for(let a of ar())for(let l of a.parts||[])r.add(l);o.group.children.forEach((a,l)=>{let h=o.model.parts[l],c=a.material;if(i){let x=h.role==="print";a.visible=x&&!o.hidden.has(a.name);let g=o.bedLayout?.offsets[a.name];g?a.position.set(g[0],g[1],g[2]):a.position.set(0,0,0),a.quaternion.identity(),a.scale.set(1,1,1);let m=o.bedLayout?.overflowIds.has(a.name);c.color.set(m?"#e85a4f":h.color),c.emissive.set(a.name===o.selected?7548936:m?4526604:0),c.metalness=.06,c.roughness=.52,c.transparent=!1,c.opacity=1,c.depthWrite=!0,a.children[0].visible=o.printProgress>=.999,a.traverse(S=>{S.material.clippingPlanes=o.printProgress<.999?[o.printCut]:[]});return}if(e){let x=n.get(a.name)||{phase:"done",off:null};if(a.visible=!o.hidden.has(a.name),x.phase==="active"&&x.off){let S;if(o.asmT<.78)S=1-aa(o.asmT/.78);else{let v=(o.asmT-.78)/.22;S=-Math.sin(v*Math.PI)*Math.exp(-v*2.8)*.04}a.position.copy(x.off).multiplyScalar(S);let w=Math.max(0,S)*.095;a.rotation.set(w*(x.tiltX||0),w*(x.tiltY||0),0)}else o.asmIndex===o.asmSteps.length-1&&Qs()?Du(a,a.name):(a.position.set(0,0,0),a.quaternion.identity(),a.scale.set(1,1,1));c.color.set(h.color);let g=x.phase==="active"&&o.asmT>=.78?Math.sin((o.asmT-.78)/.22*Math.PI):0;c.emissive.set(x.phase==="active"?g>.15?9979149:7680265:a.name===o.selected?7548936:0),c.metalness=.08,c.roughness=.55;let m=x.phase==="future";c.transparent=m,c.opacity=m?.14:1,c.depthWrite=!m,a.children[0].visible=!m,a.traverse(S=>{S.material.clippingPlanes=[]});return}let u=o.mode===0&&o.showPcb3d&&o.explodeCurrent<.5&&h.role==="reference"&&a.name===s;a.visible=!o.hidden.has(a.name)&&!u;let d=o.mode===0&&o.explodeCurrent>.01?a.userData.split.clone().multiplyScalar(o.explodeCurrent/75):null;Du(a,a.name,d),c.color.set(o.style===1?["#cd7741","#78ada0","#919cae","#be8bb7","#cab674"][l%5]:h.color),c.metalness=o.mode===1?.08:o.style===2?.27:0,c.roughness=o.mode===1?.48:o.style===2?.37:.82;let f=o.mode===0&&o.xrayEnclosure&&h.role==="print";c.transparent=o.transparent||f,c.opacity=f?.24:o.transparent?.31:1,c.depthWrite=!c.transparent,a.children[0].visible=o.edges&&o.mode!==1;let p=!!o.issue?.parts?.includes(a.name),_=o.showGeoSpecOverlay&&r.has(a.name);if(c.emissive.set(a.name===o.selected?7548936:p?7216406:_?4002318:0),o.issue?.parts?.length){let x=o.issue.parts.includes(a.name);c.transparent=!0,c.opacity=x?.65:.12,c.depthWrite=!1,a.children[0].visible=x}a.traverse(x=>{x.material.clippingPlanes=o.section&&o.mode===0?[o.cut]:[]})}),o.mode===1&&!Je()&&vs(),ya(),(o.showGeoSpecOverlay||o.issue)&&_s(),i&&oo(),e&&Gm(n),ht()}function sg(){uo(),hn(o.group),o.thumbCache.clear(),Rm(),fs(),o.start=null,o.elapsed=0;for(let t of o.model.parts){let n=new st;n.setAttribute("position",new it(t.v,3)),n.setIndex(t.f);let s=n.toNonIndexed();s.computeVertexNormals();let r=new Xe(s,new At({color:t.color,side:qt}));r.castShadow=!0,r.receiveShadow=!0,r.material.clipShadows=!0,r.name=t.id,r.add(new In(new ki(n,25),new Vt({color:1117708,transparent:!0,opacity:.55}))),o.group.add(r),n.dispose()}o.bounds=new Bt().setFromObject(o.group),o.bounds.getCenter(o.center),o.span=Math.max(...o.bounds.getSize(new A).toArray()),o.plane=o.center.getComponent(o.axis),Qc(),o.sun.position.copy(o.center).addScaledVector(new A(-1,-1.7,3),o.span),o.sun.target.position.copy(o.center),Object.assign(o.sun.shadow.camera,{left:-o.span,right:o.span,bottom:-o.span,top:o.span,near:o.span*.1,far:o.span*6}),o.sun.shadow.normalBias=o.span*.0026,o.sun.shadow.bias=-42e-5,o.sun.shadow.camera.updateProjectionMatrix(),o.floor.scale.setScalar(o.span*6),o.floor.position.copy(o.center),o.floor.position.z=o.bounds.min.z-.025;let i=o.group.children.map(t=>new Bt().setFromObject(t)),e=i.map((t,n)=>n).sort((t,n)=>i[t].min.z-i[n].min.z||i[n].max.z-i[t].max.z);o.group.children.forEach((t,n)=>{let s=i[n].getCenter(new A).sub(o.center);s.z=0,s.length()>o.span*.12&&s.normalize().multiplyScalar(.17*o.span),s.z=o.span*(e.indexOf(n)/Math.max(1,e.length-1)-.5)*.62,t.userData.split=s}),document.title=o.model.title+" \xB7 Benchform",V("#history").textContent="v"+o.model.versions.length,V("#test").hidden=!Qs()&&!o.model.hasStudy,o.showPcb3d&&Md()&&zc(),o.sliceReport=null,km(),ao(),Gc(),o.mode===2&&o.buildView==="bed"&&(lr(),Zi(!1)),Sd(),Yn(0,!o.cameraReady),ot(),ft(),wt()}function Cd(i,e=!1){let t=i&&!o.modelStale;o.modelStale=!!i;let n=V("#reload");n&&(n.classList.toggle("stale",o.modelStale),n.setAttribute("aria-label",o.modelStale?"model.py changed \xB7 Reload":"Reload model.py")),t&&o.tool==="checks"&&wt(),e&&t&&Ot("Project files updated on disk \u2014 click Reload to refresh",5e3)}async function Pd(i){if(!o.busy){o.busy=!0,o.side.inert=!0,Ot(i?"Updating design\u2026":"Loading design\u2026",0);try{let e=await fetch(i?"save":"scene",i?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({p:i,revision:o.model.versions.length})}:{}),t=await e.json();if(!e.ok)throw Error(t.error);!o.model&&t.parts.length&&o.expanded.add(t.parts[0].id),o.model=t,o.draft=null,Cd(t.modelChanged),sg(),Ot(i?"Saved \xB7 v"+o.model.versions.length:""),!i&&["#try","#workshop"].includes(location.hash)&&queueMicrotask(()=>wa(1))}catch(e){Ot(e.message,o.model?4200:0)}finally{o.busy=!1,o.side.inert=!1}}}async function jb(){if(!(o.busy||!o.model)){o.busy=!0,o.side.inert=!0,Ot("Reloading model.py\u2026",0);try{let i=await fetch("reload",{method:"POST"}),e=await i.json();if(!i.ok)throw Error(e.error);o.model=e,o.draft=null,Cd(!1),sg(),Ot(e.schemaReset?"Reloaded model.py \xB7 parameters reset to new defaults":"Reloaded model.py \xB7 v"+o.model.versions.length)}catch(i){Ot(i.message,5500)}finally{o.busy=!1,o.side.inert=!1}}}async function tg(){if(!(o.busy||!o.model||document.visibilityState!=="visible"))try{let i=await fetch("status");if(!i.ok)return;let e=await i.json();Cd(e.modelChanged,!0)}catch{}}function ft(){let i=V("#tools"),e=V("#bottom");V("nav .on")?.classList.remove("on"),Zs("nav button")[o.mode].classList.add("on");let t=!!(o.explosion||o.section||o.transparent||o.xrayEnclosure||o.hidden.size||o.style||Iu()||!o.edges||o.spacing!==-1||o.up!==2||o.camera.zoom!==1);if(o.mode||(i.innerHTML=(t?rt("reset","","Reset","","Reset")+rt("options","down","Pose and view options","tiny"):"")+rt("views","cube","Views")+rt("explode","explode","Explode")+rt("section","section","Section")+rt("display","display","Display")+(Md()?rt("pcb","pcb","PCB Inspector","","PCB"):"")+rt("parts","","Parts","","Parts")),o.mode===1&&(i.innerHTML=["Desk","Close-up","Top","Room"].map((n,s)=>'<button data-desk="'+s+'" aria-pressed="'+(o.deskView===s)+'" class="'+(o.deskView===s?"on":"")+'">'+n+"</button>").join("")+"<i></i>"+rt("rotate","rotate","Motion and workshop settings","","Motion"),i.prepend(i.querySelector('[data-desk="3"]')),gt("[data-desk]","desk",n=>{o.deskView=+n,o.spin=!1,Yn(),ft(),wt()})),o.mode===2){let n=o.model.parts.some(s=>s.role==="print");i.innerHTML=(n?rt("bview-bed","printer","3D Printer simulation",o.buildView==="bed"?"on":"","Print bed"):"")+rt("bview-assembly","layers","Step-by-step parts assembly",o.buildView==="assembly"?"on":"","Assembly")+rt("bview-parts","cube","Inspect build parts",o.buildView==="parts"?"on":"","Parts")+"<i></i>"+rt("steps","list","Build steps","","Steps")}if(e.hidden=o.mode===2&&o.buildView==="parts"&&!o.hidden.size,o.mode===2&&o.buildView==="bed")e.innerHTML='<div class="row playback">'+rt("printRestart","","Restart print","","Restart")+rt("printPlay",o.printPlaying?"pause":"play",o.printPlaying?"Pause print simulation":"Play print simulation","","")+'<input id="printScrub" aria-label="Print layer progress" type="range" min="0" max="1000" value="'+Math.round(o.printProgress*1e3)+'"><span id="printLayer"></span><select id="printSpeed" aria-label="Simulation speed">'+[1,2,4].map(n=>'<option value="'+n+'" '+(n===o.printSpeed?"selected":"")+">"+n+"\xD7</option>").join("")+'</select></div><div class="row lower"><span id="printMeta"></span><button id="fitBed">Fit bed</button></div>';else if(o.mode===2&&o.buildView==="assembly"){let n=o.asmSteps[o.asmIndex]||{title:"Assembly"};e.innerHTML=rt("asmPrev","prev","Previous step")+rt("asmPlay",o.asmPlaying?"pause":"play",o.asmPlaying?"Pause assembly":"Play assembly","","")+rt("asmNext","next","Next step")+'<span id="asmMeta">Step '+(o.asmIndex+1)+" / "+Math.max(1,o.asmSteps.length)+" \xB7 "+fe(n.title)+"</span>"+rt("asmRestart","","Restart assembly","","Restart")}else o.mode===2&&o.buildView==="parts"?e.innerHTML=o.hidden.size?rt("showAllBuild","","Show all parts","","Show all parts"):"":e.innerHTML=o.mode===0?rt("pointer","pointer","Select")+rt("options2","down","Pointer tools","tiny")+rt("measure","measure","Measure")+rt("edit","edit","Edit by hand")+rt("change","change","Change","","Change"):"";V("#safety").hidden=o.mode===1||o.mode===2&&o.buildView!=="parts";for(let n of["views","explode","section","display","pcb","parts","edit","steps","rotate"]){let s=V("#"+n);s&&(s.classList.toggle("on",o.tool===n||n==="explode"&&!!o.explosion||n==="section"&&o.section||n==="display"&&(o.transparent||o.xrayEnclosure)||n==="pcb"&&o.showPcb3d),s.onclick=()=>Id(n))}se("bview-bed",()=>Xn("bed","steps")),se("bview-assembly",()=>Xn("assembly","steps")),se("bview-parts",()=>Xn("parts","parts")),se("printPlay",Wc),se("printRestart",()=>{o.printPlaying=!1,o.printProgress=0,ot(),ft(),Wc()}),se("fitBed",()=>Yn()),V("#printScrub")&&(V("#printScrub").oninput=n=>{o.printPlaying=!1,o.printProgress=+n.target.value/1e3,ot(),V("#printPlay").innerHTML=kt("play")}),V("#printSpeed")&&(V("#printSpeed").onchange=n=>o.printSpeed=+n.target.value),se("asmPrev",()=>{o.asmPlaying=!1,va(o.asmIndex-1)}),se("asmNext",()=>{o.asmPlaying=!1,va(o.asmIndex+1)}),se("asmPlay",Xc),se("asmRestart",()=>{o.asmPlaying=!1,va(0)}),se("showAllBuild",()=>{o.hidden.clear(),ot(),ft(),wt()}),o.mode===2&&o.buildView==="bed"&&oo(),V("#pointer")?.classList.toggle("on",!o.measure&&o.tool!=="edit"),V("#measure")?.classList.toggle("on",o.measure),se("pointer",()=>{o.measure=!1,o.tool="",vn(),ft(),wt()}),se("measure",()=>{o.measure=!o.measure,o.tool="",vn(),ft(),wt()}),se("options2",()=>Ri("pointer","low")),se("options",()=>Ri("options")),se("change",()=>Ri("request","low")),se("reset",rg),am(),o.stage.classList.toggle("trying",o.mode===1),document.title=(Je()?"Reachy 120% \xB7 Rev J":o.model.title)+" \xB7 Benchform",o.mode===1&&(Je()||Jm(),Pt()||Qm(),se("restart",Ta)),_m(),Vc()}function Id(i){!o.model||o.busy||(dn(),i==="explode"&&(o.explosion=o.tool==="explode"?0:o.explosion||75,Ci()),i==="section"&&(o.section||(o.plane=o.center.getComponent(o.axis)),o.section=o.tool!=="section"),o.tool=o.tool===i?"":i,i==="explode"&&(o.tool=o.explosion?i:""),i==="section"&&(o.tool=o.section?i:""),i==="edit"&&(o.measure=!1),i==="pcb"&&o.tool==="pcb"&&o.showPcb3d&&zc(),vn(),ot(),ft(),wt())}function rg(){o.explosion=0,o.section=!1,o.transparent=!1,o.xrayEnclosure=!1,o.measure=!1,o.style=0,o.edges=!0,o.spacing=-1,o.up=2,o.flip=1,o.axis=0,fs(),o.selected="",o.tool="",o.hidden.clear(),Qc(),vn(),Yn(),ot(),ft(),wt()}function wa(i){!o.model||o.busy||(ps(),uo(),dn(),o.mode=i,o.poseIndex=0,o.checking=!1,Gt(),o.start=null,o.elapsed=0,o.spin=!1,o.stamp=0,o.printPlaying=!1,o.asmPlaying=!1,o.controls.maxPolarAngle=o.mode===1?Math.PI*.465:Math.PI,rg(),i===2&&(o.explodeCurrent=0,o.buildView=o.model.parts.some(e=>e.role==="print")?"bed":"assembly",o.printProgress=1,ao(o.sliceReport),Gc(),o.asmIndex=0,o.asmT=1,o.asmDemoT=0,o.buildView==="bed"&&(lr(),Zi(!1))),o.tool=i===2?"steps":"",o.stage.style.background=i===1?"radial-gradient(ellipse at 42% 58%,#2b292380,#14120bbe),repeating-linear-gradient(18deg,#1b1913 0px,#201e18 2px,#1d1b15 5px)":i===2&&o.buildView==="bed"?"radial-gradient(ellipse at 48% 54%,#26241e,#14120b)":"",V("#rotateHint").hidden=!0,i===1&&o.model.hasStudy&&!o.study?Fu(!0):i===1&&Pt()&&fa(),Yn(),ot(),ft(),wt())}function Kc(){if(Pt()){Uc("Space");return}if(Qi(),Je()){o.checking=!1,Gt(),o.elapsed>=(o.study.frames-1)*1e3/o.study.fps&&(o.elapsed=0),o.start=o.start===null?performance.now()-o.elapsed/o.runSpeed:null,ft(),ht();return}jc()}function $c(i){o.selected=i,ot(),Zs(".part").forEach(e=>e.classList.toggle("sel",e.dataset.id===i)),!o.measure&&i&&o.tool==="parts"&&(o.expanded.add(i),wt())}function Zb(){if(o.mode===2){Wm();return}let i=Yt();o.side.innerHTML=o.model.parts.map((e,t)=>'<div class="row part '+(o.selected===e.id?"sel ":"")+(o.expanded.has(e.id)?"open ":"")+(o.hidden.has(e.id)?"dim":"")+'" data-id="'+e.id+'"><button class="tiny" data-expand="'+t+'" aria-label="Details of '+fe(e.name)+'">'+kt("down")+'</button><button class="pick" data-pick="'+t+'"><i class="swatch" style="background:'+fe(e.color)+';margin:0"></i><span>'+fe(e.name)+"</span></button><small>"+fe(e.role==="print"?"Print":e.role==="buy"?"Buy":"Reference")+'</small><button class="eye icon" data-eye="'+t+'" aria-label="'+(o.hidden.has(e.id)?"Show ":"Hide ")+fe(e.name)+'">'+kt(o.hidden.has(e.id)?"off":"eye")+"</button></div>"+(o.expanded.has(e.id)?'<div class="partdata">'+$t("Size",Dn(e.size))+$t("Volume",(e.volume/1e3).toFixed(2)+" cm\xB3")+'<button class="menu" data-only="'+t+'">Isolate part</button></div>':"")).join("")+'<div class="stack">'+$t("Total solid volume",(o.model.parts.reduce((e,t)=>e+t.volume,0)/1e3).toFixed(1)+" cm\xB3")+$t("Overall size",Dn(o.bounds.getSize(new A).toArray()))+la()+"</div>"+(o.hidden.size?'<button id="all" class="menu">Show all</button>':"")+(i.length?"<hr><details open><summary><b>Joints</b> <small>"+i.length+"</small></summary>"+$p(!0)+"</details>":"")+(o.mode===0?'<hr><button class="menu" id="dims">'+kt("edit")+" Edit dimensions</button>":""),gt("[data-expand]","expand",e=>{let t=o.model.parts[e].id;o.expanded.has(t)?o.expanded.delete(t):o.expanded.add(t),wt()}),gt("[data-pick]","pick",e=>$c(o.model.parts[e].id)),gt("[data-eye]","eye",e=>{let t=o.model.parts[e].id;o.hidden.has(t)?o.hidden.delete(t):o.hidden.add(t),vn(),ot(),ft(),wt()}),gt("[data-only]","only",e=>{o.hidden.clear(),o.model.parts.forEach((t,n)=>{n!==+e&&o.hidden.add(t.id)}),vn(),ot(),ft(),wt()}),se("all",()=>{o.hidden.clear(),ot(),ft(),wt()}),se("dims",()=>Id("edit")),Jp(),ca()}function Kb(){o.side.innerHTML="<h3>Edit by hand</h3><p>Dimensions \xB7 mm</p><form>"+Object.entries(o.model.params).map(([e,[t,n,s,r,a]])=>'<label class="field">'+fe(t)+'<input type="number" name="'+fe(e)+'" min="'+s+'" max="'+r+'" step="'+a+'" value="'+fe(o.draft?.[e]??o.model.p[e])+'" required></label>').join("")+'<hr><div class="row right"><button id="undo" type="button">Discard</button><button class="white">Apply dimensions</button></div></form>';let i=()=>{o.draft=Object.fromEntries(new FormData(V("form"))),Zs("form input").forEach(e=>e.parentNode.classList.toggle("edited",+e.value!==o.model.p[e.name]))};o.draft&&i(),V("form").oninput=i,V("form").onsubmit=e=>{e.preventDefault(),i(),Pd(Object.fromEntries(Object.entries(o.draft).map(([t,n])=>[t,+n])))},se("undo",()=>{o.draft=null,wt()})}function og(i,e=!1){let t=i.join(",")+"|"+Number(e)+"|"+o.style+"|"+Number(o.edges),n=o.thumbCache.get(t);if(n)return n;let s=o.group.children.map(v=>v.visible),r=o.transparent,a=[o.grid.visible,o.marks.visible,o.floor.visible,o.printerGroup.visible,o.asmGuideGroup.visible,o.pcbGroup.visible],l=o.group.children.map(v=>v.position.clone()),h=o.group.children.map(v=>v.quaternion.clone());o.transparent=e,o.grid.visible=o.marks.visible=o.floor.visible=o.printerGroup.visible=o.asmGuideGroup.visible=o.pcbGroup.visible=!1,o.group.children.forEach((v,P)=>{v.visible=i.includes(v.name),v.position.set(0,0,0),v.quaternion.identity(),v.material.transparent=e,v.material.opacity=e?.31:1,v.material.depthWrite=!e,v.material.color.set(o.model.parts[P].color),v.material.emissive.set(0),v.children[0].visible=o.edges,v.traverse(I=>{I.material.clippingPlanes=[]})});let c=o.camera.clone();c.clearViewOffset(),c.left=-o.span*.82,c.right=o.span*.82,c.top=o.span*.82,c.bottom=-o.span*.82,c.zoom=1,c.updateProjectionMatrix();let u=new Bt().setFromObject(o.group),d=u.getCenter(new A);c.position.copy(d).addScaledVector(new A(.72,-1,.68),o.span*4),c.lookAt(d);let f=160,p=128,_=document.createElement("canvas");_.width=f,_.height=p;let x=new kn(f,p);x.texture.colorSpace=Ct,o.renderer.setRenderTarget(x),o.renderer.render(o.scene,c);let g=new Uint8Array(f*p*4);o.renderer.readRenderTargetPixels(x,0,0,f,p,g),o.renderer.setRenderTarget(null),x.dispose();let m=_.getContext("2d"),S=m.createImageData(f,p);for(let v=0;v<p;v++)S.data.set(g.subarray(v*f*4,(v+1)*f*4),(p-1-v)*f*4);m.putImageData(S,0,0),o.transparent=r,[o.grid.visible,o.marks.visible,o.floor.visible,o.printerGroup.visible,o.asmGuideGroup.visible,o.pcbGroup.visible]=a,o.group.children.forEach((v,P)=>{v.visible=s[P],v.position.copy(l[P]),v.quaternion.copy(h[P])}),ot();let w=_.toDataURL();return o.thumbCache.set(t,w),w}function ag(){return'<svg viewBox="0 0 106 106"><path d="M10 10 17 81 90 102 M17 81 101 15" fill="none" stroke="#8a8982"/><path data-face="1" d="M17 26 55 11 99 23 61 41Z" fill="#edecec"/><path data-face="2" d="M17 26 61 41 61 89 17 71Z" fill="#d7d6d5"/><path data-face="3" d="M61 41 99 23 98 66 61 89Z" fill="#aeada8"/><g font-size="10" fill="#444"><text x="48" y="28">Top</text><text x="25" y="58">Front</text><text x="68" y="59">Right</text></g><circle cx="10" cy="10" r="7" fill="#497db9"/><circle cx="98" cy="12" r="7" fill="#4c914c"/><circle cx="87" cy="98" r="7" fill="#c85d44"/><g fill="white" font-size="10"><text x="7" y="14">Z</text><text x="95" y="15">Y</text><text x="84" y="101">X</text></g></svg>'}function lg(){gt("[data-face]","face",i=>Yn(+i))}function ng(){V("#pinned")?.remove(),o.keep&&o.tool!=="views"&&!o.mode&&(o.stage.insertAdjacentHTML("beforeend",'<div id="pinned" class="cube" style="position:absolute;left:10px;top:8px">'+ag()+"</div>"),lg())}function Ld(){if(o.mode===1||o.mode===2&&o.buildView==="bed"){Yn();return}let i=o.camera.position.clone().sub(o.controls.target).add(o.center);Jc(i,o.center,1,360)}function cg(){o.views.push({p:o.camera.position.clone(),t:o.controls.target.clone(),z:o.camera.zoom}),Ot("View "+o.views.length+" saved for this session"),wt()}function hg(i){let e=o.views[i];Jc(e.p,e.t,e.z,420),dn()}function wt(){if(o.side.innerHTML="",o.side.className=o.tool==="pcb"?"wide":["views","explode","section","display","rotate"].includes(o.tool)?"narrow":"",o.tool==="parts"&&Zb(),o.tool==="edit"&&Kb(),o.tool==="checks"&&Dm(),o.tool==="pcb"&&Cm(),o.tool==="views"&&(o.side.innerHTML='<div class="row"><div class="grow"><h3>Views</h3><button class="menu" id="home">Home <kbd class="push">4</kbd></button><button class="menu" id="fit">Fit <kbd class="push">F</kbd></button>'+Ht("pin","Keep cube",o.keep)+'</div><div class="cube">'+ag()+"</div></div><hr><p>Saved views</p>"+o.views.map((i,e)=>'<button class="menu" data-restore="'+e+'">View '+(e+1)+"</button>").join("")+'<button id="saveview" class="menu">'+kt("plus")+" Save this view</button>",se("home",()=>Yn()),se("fit",Ld),se("saveview",cg),V("#pin").onchange=i=>{o.keep=i.target.checked,ng()},gt("[data-restore]","restore",i=>hg(i)),lg()),o.tool==="explode"){o.side.innerHTML='<h3>Explode &nbsp; <kbd>Shift</kbd> <kbd>E</kbd></h3><div class="row"><label class="field">Amount <input style="width:57px" id="amount" type="number" min="0" max="100" value="'+o.explosion+'">%</label><input aria-label="Explode amount" type="range" id="range" min="0" max="100" value="'+o.explosion+'"></div>';for(let i of["amount","range"])V("#"+i).oninput=e=>{o.explosion=Math.max(0,Math.min(100,+e.target.value)),o.explodeCurrent=o.explosion,V("#"+(i==="amount"?"range":"amount")).value=o.explosion,Ci(),ot(),vn()}}if(o.tool==="section"){let i=o.bounds.min.getComponent(o.axis),e=o.bounds.max.getComponent(o.axis);o.side.innerHTML='<div class="row"><div class="grow"><h3>Section &nbsp; <kbd>X</kbd></h3><label class="field">Position <input id="position" type="number" step="any" value="'+Ks(o.plane)+'">'+$s()+'</label><div class="line">Axis'+Ec("axis",["X","Y","Z"],o.axis)+'</div><div class="row"><button class="soft" id="mid">Center cut</button><button class="soft" id="flip">Flip</button></div></div><input type="range" class="vert" aria-label="Move cut" id="slice" min="'+i+'" max="'+e+'" step="any" value="'+o.plane+'"></div>',gt("[data-axis]","axis",t=>{o.axis=+t,o.plane=o.center.getComponent(o.axis),vn(),wt(),ot()}),V("#slice").oninput=t=>{o.plane=+t.target.value,V("#position").value=Ks(o.plane),vn(),ot()},V("#position").onchange=t=>{o.plane=Math.max(i,Math.min(e,+t.target.value*(o.unit?25.4:1))),vn(),wt(),ot()},se("mid",()=>{o.plane=o.center.getComponent(o.axis),vn(),wt(),ot()}),se("flip",()=>{o.flip*=-1,vn(),ot()})}if(o.tool==="display"){let i=o.model.parts.map(e=>e.id);o.side.innerHTML='<h3>Display &nbsp; <kbd>Shift</kbd> <kbd>T</kbd></h3><div class="thumbs">'+["Solid","Transparent"].map((e,t)=>'<button data-alpha="'+t+'" class="'+(+o.transparent===t?"on":"")+'"><img alt="" src="'+og(i,!!t)+'">'+e+"</button>").join("")+"</div>"+Ec("style",["Standard","Part colors","Realistic"],o.style)+Ht("edges","Show edges",o.edges)+Ht("xrayDisp","X-ray enclosure shells",o.xrayEnclosure)+'<hr><label class="field">Floor grid<select id="floor">'+[-1,0,1,5,10,20,50].map(e=>'<option value="'+e+'" '+(o.spacing===e?"selected":"")+">"+(e<0?"Auto ("+ig()+" mm)":e===0?"Off":e+" mm")+"</option>").join("")+'</select></label><div class="line">Up axis'+Ec("up",["Y","Z"],o.up-1)+"</div>"+la(),gt("[data-alpha]","alpha",e=>{o.transparent=!!+e,ot(),ft(),wt()}),gt("[data-style]","style",e=>{o.style=+e,ot(),ft(),wt()}),gt("[data-up]","up",e=>{o.up=+e+1,Qc(),Yn(),ot(),ft(),wt()}),V("#edges").onchange=e=>{o.edges=e.target.checked,ot(),ft()},V("#xrayDisp").onchange=e=>{o.xrayEnclosure=e.target.checked,ot(),ft()},V("#floor").onchange=e=>{o.spacing=+e.target.value,Qc(),ot(),ft()},ca()}if(o.tool==="rotate"&&Pt()){Nc();return}if(o.tool==="rotate"&&Je()){lm();return}o.tool==="rotate"&&($m(),V("#lamp").disabled=!o.showTools,V("#props").onchange=i=>{o.showTools=i.target.checked,V("#lamp").disabled=!o.showTools,Ti()},V("#lamp").onchange=i=>{o.lampOn=i.target.checked,Ti()},V("#spin").onchange=i=>{o.spin=i.target.checked,o.stamp=0,ht()}),o.tool==="steps"&&Xm(),ng()}async function ug(i){dn(),Ot("Preparing export\u2026",0);try{let e=["download.zip","plate.3mf","parts.zip"].includes(i)?"?printer="+encodeURIComponent(o.printerId):"",t=await fetch(i+e);if(!t.ok)throw Error((await t.json()).error);let n=document.createElement("a");n.href=URL.createObjectURL(await t.blob()),n.download=i==="download.zip"?"benchform-v"+o.model.versions.length+".zip":i,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e4),Ot("Download started")}catch(e){Ot(e.message)}}function dn(){o.popup.innerHTML="",o.popup.className="",o.float=""}function Ri(i,e=""){if(!(!o.model||o.busy)){if(o.float===i){dn();return}if(dn(),o.float=i,o.popup.className=e,i==="share"&&(o.popup.innerHTML="<h3>Export</h3>"+[["download.zip","Build ZIP","All files"],["assembly.step","STEP","CAD assembly"],...o.model.parts.some(t=>t.role==="print")?[["plate.3mf","3MF","Print plate"],["parts.zip","STL","One file per part"]]:[]].map(([t,n,s])=>'<button class="menu" data-file="'+t+'">'+n+'<small class="push">'+s+"</small></button>").join("")+"<p>Local downloads \xB7 v"+o.model.versions.length+"</p>",gt("[data-file]","file",ug)),i==="history"&&(o.popup.innerHTML="<h3>Version history</h3>"+o.model.versions.map((t,n)=>"<details><summary>v"+(n+1)+(n===o.model.versions.length-1?" \xB7 Current":"")+"</summary>"+Object.entries(t).map(([s,r])=>$t(o.model.params[s][0],r+" mm")).join("")+(n===o.model.versions.length-1?"":'<button class="white" data-version="'+n+'">Restore this version</button>')+"</details>").reverse().join(""),gt("[data-version]","version",t=>{dn(),Pd(o.model.versions[t])})),i==="request"||i==="comment"){let t=o.model.parts.find(s=>s.id===o.selected)?.name||o.model.title;o.popup.innerHTML="<h3>"+(i==="request"?"Ask Codex":"Comment")+"</h3><small>"+fe(t)+'</small><textarea aria-label="Message" placeholder="Describe a change\u2026"></textarea><div class="row right"><button id="cancel">Cancel</button><button class="white" id="send">'+(i==="request"?"Copy request":"Save note")+"</button></div><p>"+(i==="request"?"Paste the copied request into your Codex chat.":"Notes stay in this tab until reload.")+"</p>";let n=V("#popup textarea");n.focus(),se("cancel",dn),se("send",()=>{if(!n.value.trim())return;let s=t+" \xB7 v"+o.model.versions.length+" \u2014 "+n.value.trim();i==="request"?ds("Use $benchform to update "+s):(o.notes.push(s),dn(),Ot("Note saved for this session"))})}if(i==="notes"&&(o.popup.innerHTML="<h3>Session notes</h3>"+(o.notes.length?o.notes.map(t=>"<p>"+fe(t)+"</p>").join(""):"<p>No comments yet.</p>")),i==="new"&&(o.popup.innerHTML='<h3>Views</h3><button id="save" class="menu">'+kt("plus")+"Save this view</button>"+o.views.map((t,n)=>'<button class="menu" data-restore="'+n+'">View '+(n+1)+"</button>").join(""),se("save",()=>{dn(),cg()}),gt("[data-restore]","restore",t=>hg(t))),i==="pointer"||i==="options"){o.popup.innerHTML='<button class="menu" id="home2">Home <kbd class="push">4</kbd></button><button class="menu" id="fit2">Fit <kbd class="push">F</kbd></button><button class="menu" id="zoomIn">Zoom in</button><button class="menu" id="zoomOut">Zoom out</button><button class="menu" id="showAll">Show all parts</button>',se("home2",()=>{Yn(),dn()}),se("fit2",()=>{Ld(),dn()});for(let[t,n]of[["zoomIn",1.2],["zoomOut",1/1.2]])se(t,()=>{o.camera.zoom*=n,Ci(),ft()});se("showAll",()=>{o.hidden.clear(),dn(),ot(),ft(),wt()})}}}function Rd(){for(let i of document.querySelectorAll("#side input[type=range],#bottom input[type=range]")){let e=Number(i.min||0),t=Number(i.max||100),s=(t>e?100*(i.valueAsNumber-e)/(t-e):0).toFixed(2)+"%";i.style.getPropertyValue("--progress")!==s&&i.style.setProperty("--progress",s)}}function $b(){document.addEventListener("input",Rd),new MutationObserver(Rd).observe(V("#side"),{childList:!0}),o.stage=V("#stage"),o.side=V("#side"),o.popup=V("#popup"),o.badge=V("#badge"),Zs("[data-i]").forEach(n=>n.insertAdjacentHTML("afterbegin",kt(n.dataset.i)));let i;document.addEventListener("pointerover",n=>{clearTimeout(i);let s=V("#tip");s.hidden=!0;let r=n.target.closest("button[aria-label]");!r||r.textContent.trim()===r.ariaLabel||(i=setTimeout(()=>{if(!r.matches(":hover"))return;s.textContent=r.getAttribute("aria-label"),s.hidden=!1;let a=r.getBoundingClientRect();s.style.left=Math.max(4,Math.min(innerWidth-s.offsetWidth-4,a.left+a.width/2-s.offsetWidth/2))+"px",s.style.top=(a.bottom>innerHeight-128?a.top-33:a.bottom+6)+"px"},520))}),o.renderer=new Tc({antialias:!0,alpha:!0}),o.canvas=o.renderer.domElement,o.stage.prepend(o.canvas),o.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),o.renderer.localClippingEnabled=!0,o.scene=new Lo,o.camera=new Wi(-1,1,1,-1,.01,1e5),o.camera.up.set(0,0,1),o.group=new Ye,o.marks=new Ye,o.pcbGroup=new Ye,o.pcbGroup.visible=!1,o.controls=new Fc(o.camera,o.canvas),o.controls.enableDamping=!0,o.controls.dampingFactor=.085,o.sun=new ks(16775670,1.74),o.sun.position.set(-2,-3,6),o.skyLight=new Yo(16777215,15000814,1.84),o.scene.add(o.group,o.marks,o.pcbGroup,o.sun,o.skyLight),o.controls.addEventListener("start",()=>{o.camTween=null,o.dampingTicks=48,ht()}),o.controls.addEventListener("change",()=>{o.camTween||(o.dampingTicks=Math.max(o.dampingTicks,32)),ht()}),o.controls.addEventListener("end",()=>{o.model&&ft()}),o.canvas.addEventListener("webglcontextrestored",ht),o.canvas.addEventListener("wheel",()=>{o.camTween=null},{passive:!0}),o.floor=new Xe(new _n(1,1),new Ho({opacity:.28})),o.floor.receiveShadow=!0,o.scene.add(o.floor,o.sun.target),o.renderer.shadowMap.type=Qo,o.sun.shadow.radius=2.3,o.sun.castShadow=!0,o.sun.shadow.mapSize.set(2048,2048),sm(),eg(),Bm(),Object.assign(K,{resetTrial:uo,dismissGuide:Qi,frame:Ci,fit:Yn,refresh:ot,bars:ft,panel:wt,reset:vn,openTool:Id,switchMode:wa,play:Kc,select:$c,pop:Ri,closePop:dn,thumb:og,download:ug}),new ResizeObserver(Zc).observe(o.stage),new ResizeObserver(Ci).observe(o.side);let e=()=>matchMedia("(resolution: "+window.devicePixelRatio+"dppx)").addEventListener("change",()=>{Zc(),e()},{once:!0});e(),window.addEventListener("resize",Zc);let t=V("#fullscreen");t.hidden=!document.fullscreenEnabled,t.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ot("Full screen is unavailable in this window. Try F11.")}},document.addEventListener("fullscreenchange",()=>{let n=!!document.fullscreenElement;t.setAttribute("aria-label",n?"Exit full screen":"Enter full screen"),t.setAttribute("aria-pressed",String(n)),t.querySelector("path").setAttribute("d",n?"M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3":Pu.fit),Zc()}),o.canvas.onpointerdown=n=>o.down=[n.clientX,n.clientY],o.canvas.onpointerup=n=>{if(ht(),!o.model||!o.down||Math.hypot(n.clientX-o.down[0],n.clientY-o.down[1])>4)return;if(Je()){Lc(n);return}let s=o.canvas.getBoundingClientRect();o.ray.setFromCamera({x:2*(n.clientX-s.left)/s.width-1,y:1-2*(n.clientY-s.top)/s.height},o.camera);let r=o.ray.intersectObjects(o.group.children,!1).find(l=>l.object.visible&&(!o.section||o.cut.distanceToPoint(l.point)>=0));if(!r){$c("");return}if($c(r.object.name),!o.measure)return;o.points.length===2&&vn(),o.points.push(r.point);let a=new Xe(new Vn(o.span*.009),new ct({color:16076288,depthTest:!1}));if(a.position.copy(r.point),a.renderOrder=5,o.marks.add(a),o.badge.textContent="Pick the second point",o.points.length===2){let l=new ln(new st().setFromPoints(o.points),new Vt({color:16076288,depthTest:!1}));l.renderOrder=4,o.marks.add(l),o.badge.textContent="Mesh distance \u2248 "+Ks(o.points[0].distanceTo(o.points[1]))+" "+$s()+(o.explosion?" \xB7 exploded":"")}},document.addEventListener("pointerdown",n=>{!o.popup.contains(n.target)&&!n.target.closest("header,#bottom,#tools,footer")&&dn(),V("#tip").hidden=!0}),Zs("nav button").forEach((n,s)=>n.onclick=()=>wa(s)),se("print",()=>wa(2)),se("test",async()=>{wa(1),o.model.hasStudy&&!o.study&&await o.setupPromise?.catch(()=>{}),o.mode===1&&!Pt()&&(!o.model.hasStudy||Je())&&Kc()}),se("share",()=>Ri("share")),se("checks",Lm),se("history",()=>Ri("history")),se("reload",jb),se("comment",()=>Ri("comment")),se("commentsMore",()=>Ri("notes")),se("ask",()=>Ri("request","low")),se("new",()=>Ri("new","left")),se("rotateHint",Kc),window.addEventListener("keydown",n=>{if(!o.model)return;if(n.key==="Escape"){o.float||o.tool||o.measure?(dn(),o.measure=!1,o.tool="",vn(),ft(),wt()):(o.showGeoSpecOverlay||o.issue||o.sweptJump||o.showPcb3d||o.xrayEnclosure)&&(o.showGeoSpecOverlay=!1,o.issue=null,o.showPcb3d=!1,o.xrayEnclosure=!1,fs(),hn(o.marks),o.badge&&(o.badge.textContent=""),ot(),ft(),wt());return}if(n.altKey||n.metaKey||n.ctrlKey||/INPUT|SELECT|TEXTAREA/.test(n.target.tagName))return;if(Pt()&&["KeyR","ArrowLeft","ArrowRight","Space"].includes(n.code)&&!n.target.closest("button")){n.preventDefault(),Uc(n.code);return}if(o.mode===1&&["ArrowLeft","ArrowRight","KeyR","KeyM"].includes(n.code)){if(n.preventDefault(),n.repeat)return;if(Pt()){Uc(n.code);return}n.code==="KeyR"?Ta():n.code==="KeyM"?V("#mute")?.click():Je()?ys(n.code==="ArrowLeft"?1:-1):V(n.code==="ArrowLeft"?"#left":"#right")?.click();return}if(n.code==="Space"&&!n.target.closest("button")){if(o.mode===1){n.preventDefault(),Kc();return}if(o.mode===2&&o.buildView==="bed"){n.preventDefault(),Wc();return}if(o.mode===2&&o.buildView==="assembly"){n.preventDefault(),Xc();return}}let s=n.key.toLowerCase();if(s==="f"&&Ld(),s==="4"&&Yn(),(s==="+"||s==="-")&&(o.camera.zoom*=s==="+"?1.2:1/1.2,Ci()),!o.mode){let r={m:"measure",e:"explode",x:"section",s:"section",t:"display",p:"parts",c:"checks",b:"pcb"}[s];r&&V("#"+r)?.click()}}),setInterval(tg,2500),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&tg()}),o.renderer.setAnimationLoop(n=>{let s=o.mode===2&&o.buildView==="assembly"&&(o.asmPlaying||o.asmT<1||o.asmIndex===o.asmSteps.length-1&&Qs()),r=o.mode===2&&o.buildView==="bed"&&o.printPlaying,a=o.mode===0&&Math.abs(o.explosion-o.explodeCurrent)>.12,l=!!o.camTween,h=!o.camTween&&o.dampingTicks>0;if(!(!o.pending&&o.start===null&&!o.spin&&!s&&!r&&!a&&!l&&!h)){if(o.pending=!1,l){let c=Math.min(1,(n-o.camTween.t0)/o.camTween.dur),u=aa(c);o.camera.position.lerpVectors(o.camTween.p0,o.camTween.p1,u),o.controls.target.lerpVectors(o.camTween.tA,o.camTween.tB,u),o.camera.zoom=o.camTween.z0+(o.camTween.z1-o.camTween.z0)*u,o.camera.updateProjectionMatrix(),o.controls.update(),c>=1&&(o.camTween=null)}else h&&(o.dampingTicks--,o.controls.update());if(a&&(o.explodeCurrent+=(o.explosion-o.explodeCurrent)*.18,Math.abs(o.explosion-o.explodeCurrent)<=.2&&(o.explodeCurrent=o.explosion),Ci(),ot()),r){let c=o.printLastT?Math.min(60,n-o.printLastT):16;o.printLastT=n,o.printProgress=Math.min(1,o.printProgress+c/(o.bedSlideY===null?14e3:28e3)*o.printSpeed),o.printProgress>=1&&(o.printPlaying=!1,ft()),ot()}else if(s){let c=o.asmLastT?Math.min(60,n-o.asmLastT):16;if(o.asmLastT=n,o.asmT<1)o.asmT=Math.min(1,o.asmT+c/1150),ot();else if(o.asmIndex===o.asmSteps.length-1&&Qs()){o.asmPlaying&&(o.asmPlaying=!1,ft()),o.asmDemoT+=c*.001;let u=Yt()[0],d=Math.min(28,(u.limits[1]-u.limits[0])*.3),f=(u.limits[0]+u.limits[1])*.5;o.angle=f+Math.sin(o.asmDemoT*1.65)*d,o.jointValues[u.id]=o.angle,ot()}else o.asmPlaying&&(o.asmHold+=c,o.asmHold>=720&&(o.asmHold=0,o.asmIndex<o.asmSteps.length-1?(o.asmIndex++,o.asmT=o.asmIndex===o.asmSteps.length-1?1:0,o.asmDemoT=0,o.asmIndex===o.asmSteps.length-1&&(o.asmPlaying=!1),ft(),wt(),ot()):(o.asmPlaying=!1,ft())))}if(o.start!==null&&Je()){let c=(o.study.frames-1)*1e3/o.study.fps;o.elapsed=Math.max(0,n-o.start)*o.runSpeed,o.elapsed>=c&&(o.repeat?(o.elapsed%=c,o.start=n-o.elapsed/o.runSpeed):(o.elapsed=c,o.start=null,ft())),yn(o.elapsed*o.study.fps/1e3)}else o.start!==null&&Km(n);if(o.spin){let c=o.stamp?Math.min(50,n-o.stamp):0;o.stamp=n,o.camera.position.sub(o.controls.target).applyAxisAngle(o.camera.up,c*55e-5).add(o.controls.target),o.controls.update()}Rd(),cm(),o.renderer.render(o.scene,o.camera)}}),document.fonts.load("14px Geist").catch(()=>{}).then(()=>Pd())}$b();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
