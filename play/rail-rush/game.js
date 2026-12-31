var Zd=2;var Eh=0,Co=1,Zn=2;var Jd=1,Yr=2;var Kd=5,jn=100,Af=101,Rf=102;var Cf=200,Ah=201,Pf=202,Lf=203,Kl=204,Ms=205,If=206,Uf=207,Df=208,Nf=209,Of=210,Bf=211,Ff=212,kf=213,zf=214,Hf=0,Gf=1,Vf=2,Wf=3,jf=4,Xf=5,qf=6,Yf=7;var Fu="attached",$f="detached",Qd=300,Ur=301,Dr=302,Ql=303,ec=304,Po=306,Ss=1e3,ws=1001,tc=1002,Ui=1003,Zf=1004;var oa=1005;var Ki=1006,_s=1007;var Mn=1008;var wn=1009,ep=1010,tp=1011,Ts=1012,Rh=1013,Xn=1014,Li=1015,Fs=1016,Ch=1017,Ph=1018,Nr=1020,ip=35902,np=1021,rp=1022,Ii=1023,sp=1024,ap=1025,Es=1026,Or=1027,Lh=1028,Ih=1029,op=1030,Uh=1031;var Dh=1033,ka=33776,za=33777,Ha=33778,Ga=33779,ic=35840,nc=35841,rc=35842,sc=35843,ac=36196,oc=37492,lc=37496,cc=37808,hc=37809,uc=37810,dc=37811,pc=37812,fc=37813,mc=37814,gc=37815,vc=37816,_c=37817,yc=37818,xc=37819,bc=37820,Mc=37821,Va=36492,Sc=36494,wc=36495,lp=36283,Tc=36284,Ec=36285,Ac=36286,cp=2200,hp=2201;var ja=2300,Rc=2301,gl=2302,Rr=2400,Cr=2401,Xa=2402,Jf=2500,Kf=2501;var _n="",Gt="srgb",$r="srgb-linear",Lo="linear",it="srgb";var fr=7680;var Qf=512,em=513,tm=514,im=515,nm=516,rm=517,sm=518,am=519,Cc=35044,ks=35048;var ku="300 es",Br=2e3,qa=2001,en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wa=Math.PI/180,Pc=180/Math.PI;function Di(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(zt[255&r]+zt[r>>8&255]+zt[r>>16&255]+zt[r>>24&255]+"-"+zt[255&e]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[63&t|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[255&i]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]).toLowerCase()}function Ft(r,e,t){return Math.max(e,Math.min(t,r))}function om(r,e){return(r%e+e)%e}function vl(r,e,t){return(1-t)*r+t*e}function Gi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function nt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ae=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class r{constructor(e,t,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],d=i[5],f=i[8],v=n[0],m=n[3],g=n[6],_=n[1],y=n[4],x=n[7],b=n[2],M=n[5],P=n[8];return s[0]=a*v+o*_+l*b,s[3]=a*m+o*y+l*M,s[6]=a*g+o*x+l*P,s[1]=c*v+h*_+u*b,s[4]=c*m+h*y+u*M,s[7]=c*g+h*x+u*P,s[2]=p*v+d*_+f*b,s[5]=p*m+d*y+f*M,s[8]=p*g+d*x+f*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,p=o*l-h*s,d=c*s-a*l,f=t*u+i*p+n*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=u*v,e[1]=(n*c-h*i)*v,e[2]=(o*i-n*a)*v,e[3]=p*v,e[4]=(h*t-n*l)*v,e[5]=(n*s-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_l=new Fe;function up(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function As(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function lm(){let r=As("canvas");return r.style.display="block",r}var zu={};function vs(r){r in zu||(zu[r]=!0,console.warn(r))}var Ze={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===it&&(r.r=Qi(r.r),r.g=Qi(r.g),r.b=Qi(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===it&&(r.r=Lr(r.r),r.g=Lr(r.g),r.b=Lr(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_n?Lo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Qi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Lr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Hu=[.64,.33,.3,.6,.15,.06],Gu=[.2126,.7152,.0722],Vu=[.3127,.329],Wu=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mr;Ze.define({[$r]:{primaries:Hu,whitePoint:Vu,transfer:Lo,toXYZ:Wu,fromXYZ:ju,luminanceCoefficients:Gu,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:Hu,whitePoint:Vu,transfer:it,toXYZ:Wu,fromXYZ:ju,luminanceCoefficients:Gu,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}});var Lc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mr===void 0&&(mr=As("canvas")),mr.width=e.width,mr.height=e.height;let i=mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=mr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=As("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*Qi(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Qi(t[i]/255)):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cm=0,Ya=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(yl(n[a].image)):s.push(yl(n[a]))}else s=yl(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function yl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Lc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hm=0,Zt=class r extends en{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Di(),this.name="",this.source=new Ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case ws:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case ws:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null,Zt.DEFAULT_MAPPING=Qd,Zt.DEFAULT_ANISOTROPY=1;var pt=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(d+1)/2,b=(g+1)/2,M=(h+p)/4,P=(u+v)/4,L=(f+m)/4;return y>x&&y>b?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=M/i,s=P/i):x>b?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=M/n,s=L/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=P/s,n=L/s),this.set(i,n,s,t),this}let _=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-v)/_,this.z=(p-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ic=class extends en{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Zt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ya(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Ic{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$a=class extends Zt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ui,this.minFilter=Ui,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends Zt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ui,this.minFilter=Ui,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],p=s[a+0],d=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=p,e[t+1]=d,e[t+2]=f,void(e[t+3]=v);if(u!==v||l!==p||c!==d||h!==f){let m=1-o,g=l*p+c*d+h*f+u*v,_=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(b,g*_);m=Math.sin(m*M)/b,o=Math.sin(o*M)/b}let x=o*_;if(l=l*m+p*x,c=c*m+d*x,h=h*m+f*x,u=u*m+v*x,m===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],p=s[a+1],d=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*d-c*p,e[t+1]=l*f+h*p+c*u-o*d,e[t+2]=c*f+h*d+o*p-l*u,e[t+3]=h*f-o*u-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),p=l(i/2),d=l(n/2),f=l(s/2);switch(a){case"XYZ":this._x=p*h*u+c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u-p*d*f;break;case"YXZ":this._x=p*h*u+c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u+p*d*f;break;case"ZXY":this._x=p*h*u-c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u-p*d*f;break;case"ZYX":this._x=p*h*u-c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u+p*d*f;break;case"YZX":this._x=p*h*u+c*d*f,this._y=c*d*u+p*h*f,this._z=c*h*f-p*d*u,this._w=c*h*u-p*d*f;break;case"XZY":this._x=p*h*u-c*d*f,this._y=c*d*u-p*h*f,this._z=c*h*f+p*d*u,this._w=c*h*u+p*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=i+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(s-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*n+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*u+this._w*p,this._x=i*u+this._x*p,this._y=n*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new T,Xu=new rt,mi=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ri):Ri.fromBufferAttribute(s,a),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cs),ca.subVectors(this.max,cs),gr.subVectors(e.a,cs),vr.subVectors(e.b,cs),_r.subVectors(e.c,cs),dn.subVectors(vr,gr),pn.subVectors(_r,vr),Fn.subVectors(gr,_r);let t=[0,-dn.z,dn.y,0,-pn.z,pn.y,0,-Fn.z,Fn.y,dn.z,0,-dn.x,pn.z,0,-pn.x,Fn.z,0,-Fn.x,-dn.y,dn.x,0,-pn.y,pn.x,0,-Fn.y,Fn.x,0];return!!bl(t,gr,vr,_r,ca)&&(t=[1,0,0,0,1,0,0,0,1],!!bl(t,gr,vr,_r,ca)&&(ha.crossVectors(dn,pn),t=[ha.x,ha.y,ha.z],bl(t,gr,vr,_r,ca)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Ri).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xi=[new T,new T,new T,new T,new T,new T,new T,new T],Ri=new T,la=new mi,gr=new T,vr=new T,_r=new T,dn=new T,pn=new T,Fn=new T,cs=new T,ca=new T,ha=new T,kn=new T;function bl(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){kn.fromArray(r,s);let o=n.x*Math.abs(kn.x)+n.y*Math.abs(kn.y)+n.z*Math.abs(kn.z),l=e.dot(kn),c=t.dot(kn),h=i.dot(kn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var um=new mi,hs=new T,Ml=new T,Vt=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):um.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);let t=hs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(hs,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(Ml)),this.expandByPoint(hs.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qi=new T,Sl=new T,ua=new T,fn=new T,wl=new T,da=new T,Tl=new T,Fr=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Sl.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),fn.copy(this.origin).sub(Sl);let s=.5*e.distanceTo(t),a=-this.direction.dot(ua),o=fn.dot(this.direction),l=-fn.dot(ua),c=fn.lengthSq(),h=Math.abs(1-a*a),u,p,d,f;if(h>0)if(u=a*l-o,p=a*o-l,f=s*h,u>=0)if(p>=-f)if(p<=f){let v=1/h;u*=v,p*=v,d=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p<=-f?(u=Math.max(0,-(-a*s+o)),p=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c):p<=f?(u=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(u=Math.max(0,-(a*s+o)),p=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c);else p=a>0?-s:s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Sl).addScaledVector(ua,p),d}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),n=qi.dot(qi)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,n=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,n=(e.min.x-p.x)*c),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,n,s){wl.subVectors(t,e),da.subVectors(i,e),Tl.crossVectors(wl,da);let a,o=this.direction.dot(Tl);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}fn.subVectors(this.origin,e);let l=a*this.direction.dot(da.crossVectors(fn,da));if(l<0)return null;let c=a*this.direction.dot(wl.cross(fn));if(c<0||l+c>o)return null;let h=-a*fn.dot(Tl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class r{constructor(e,t,i,n,s,a,o,l,c,h,u,p,d,f,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,u,p,d,f,v,m)}set(e,t,i,n,s,a,o,l,c,h,u,p,d,f,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=p,g[3]=d,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/yr.setFromMatrixColumn(e,0).length(),s=1/yr.setFromMatrixColumn(e,1).length(),a=1/yr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=a*h,d=a*u,f=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+f*c,t[5]=p-v*c,t[9]=-o*l,t[2]=v-p*c,t[6]=f+d*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,d=l*u,f=c*h,v=c*u;t[0]=p+v*o,t[4]=f*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-f,t[6]=v+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,d=l*u,f=c*h,v=c*u;t[0]=p-v*o,t[4]=-a*u,t[8]=f+d*o,t[1]=d+f*o,t[5]=a*h,t[9]=v-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,d=a*u,f=o*h,v=o*u;t[0]=l*h,t[4]=f*c-d,t[8]=p*c+v,t[1]=l*u,t[5]=v*c+p,t[9]=d*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,d=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-p*u,t[8]=f*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+f,t[10]=p-v*u}else if(e.order==="XZY"){let p=a*l,d=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+v,t[5]=a*h,t[9]=d*u-f,t[2]=f*u-d,t[6]=o*h,t[10]=v*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dm,e,pm)}lookAt(e,t,i){let n=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),mn.crossVectors(i,oi),mn.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),mn.crossVectors(i,oi)),mn.normalize(),pa.crossVectors(oi,mn),n[0]=mn.x,n[4]=pa.x,n[8]=oi.x,n[1]=mn.y,n[5]=pa.y,n[9]=oi.y,n[2]=mn.z,n[6]=pa.z,n[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],d=i[13],f=i[2],v=i[6],m=i[10],g=i[14],_=i[3],y=i[7],x=i[11],b=i[15],M=n[0],P=n[4],L=n[8],O=n[12],z=n[1],V=n[5],H=n[9],q=n[13],j=n[2],$=n[6],K=n[10],se=n[14],re=n[3],be=n[7],Te=n[11],ie=n[15];return s[0]=a*M+o*z+l*j+c*re,s[4]=a*P+o*V+l*$+c*be,s[8]=a*L+o*H+l*K+c*Te,s[12]=a*O+o*q+l*se+c*ie,s[1]=h*M+u*z+p*j+d*re,s[5]=h*P+u*V+p*$+d*be,s[9]=h*L+u*H+p*K+d*Te,s[13]=h*O+u*q+p*se+d*ie,s[2]=f*M+v*z+m*j+g*re,s[6]=f*P+v*V+m*$+g*be,s[10]=f*L+v*H+m*K+g*Te,s[14]=f*O+v*q+m*se+g*ie,s[3]=_*M+y*z+x*j+b*re,s[7]=_*P+y*V+x*$+b*be,s[11]=_*L+y*H+x*K+b*Te,s[15]=_*O+y*q+x*se+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14];return e[3]*(+s*l*u-n*c*u-s*o*p+i*c*p+n*o*d-i*l*d)+e[7]*(+t*l*d-t*c*p+s*a*p-n*a*d+n*c*h-s*l*h)+e[11]*(+t*c*u-t*o*d-s*a*u+i*a*d+s*o*h-i*c*h)+e[15]*(-n*o*h-t*l*u+t*o*p+n*a*u-i*a*p+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],f=e[12],v=e[13],m=e[14],g=e[15],_=u*m*c-v*p*c+v*l*d-o*m*d-u*l*g+o*p*g,y=f*p*c-h*m*c-f*l*d+a*m*d+h*l*g-a*p*g,x=h*v*c-f*u*c+f*o*d-a*v*d-h*o*g+a*u*g,b=f*u*l-h*v*l-f*o*p+a*v*p+h*o*m-a*u*m,M=t*_+i*y+n*x+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/M;return e[0]=_*P,e[1]=(v*p*s-u*m*s-v*n*d+i*m*d+u*n*g-i*p*g)*P,e[2]=(o*m*s-v*l*s+v*n*c-i*m*c-o*n*g+i*l*g)*P,e[3]=(u*l*s-o*p*s-u*n*c+i*p*c+o*n*d-i*l*d)*P,e[4]=y*P,e[5]=(h*m*s-f*p*s+f*n*d-t*m*d-h*n*g+t*p*g)*P,e[6]=(f*l*s-a*m*s-f*n*c+t*m*c+a*n*g-t*l*g)*P,e[7]=(a*p*s-h*l*s+h*n*c-t*p*c-a*n*d+t*l*d)*P,e[8]=x*P,e[9]=(f*u*s-h*v*s-f*i*d+t*v*d+h*i*g-t*u*g)*P,e[10]=(a*v*s-f*o*s+f*i*c-t*v*c-a*i*g+t*o*g)*P,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*d-t*o*d)*P,e[12]=b*P,e[13]=(h*v*n-f*u*n+f*i*p-t*v*p-h*i*m+t*u*m)*P,e[14]=(f*o*n-a*v*n-f*i*l+t*v*l+a*i*m-t*o*m)*P,e[15]=(a*u*n-h*o*n+h*i*l-t*u*l-a*i*p+t*o*p)*P,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,p=s*c,d=s*h,f=s*u,v=a*h,m=a*u,g=o*u,_=l*c,y=l*h,x=l*u,b=i.x,M=i.y,P=i.z;return n[0]=(1-(v+g))*b,n[1]=(d+x)*b,n[2]=(f-y)*b,n[3]=0,n[4]=(d-x)*M,n[5]=(1-(p+g))*M,n[6]=(m+_)*M,n[7]=0,n[8]=(f+y)*P,n[9]=(m-_)*P,n[10]=(1-(p+v))*P,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=yr.set(n[0],n[1],n[2]).length(),a=yr.set(n[4],n[5],n[6]).length(),o=yr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Ci.copy(this);let l=1/s,c=1/a,h=1/o;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=c,Ci.elements[5]*=c,Ci.elements[6]*=c,Ci.elements[8]*=h,Ci.elements[9]*=h,Ci.elements[10]*=h,t.setFromRotationMatrix(Ci),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),u=(t+e)/(t-e),p=(i+n)/(i-n),d,f;if(o===Br)d=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==qa)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(a-s),p=(t+e)*c,d=(i+n)*h,f,v;if(o===Br)f=(a+s)*u,v=-2*u;else{if(o!==qa)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},yr=new T,Ci=new me,dm=new T(0,0,0),pm=new T(1,1,1),mn=new T,pa=new T,oi=new T,qu=new me,Yu=new rt,Lt=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],p=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lt.DEFAULT_ORDER="XYZ";var Za=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},fm=0,$u=new T,xr=new rt,Yi=new me,fa=new T,us=new T,mm=new T,gm=new rt,Zu=new T(1,0,0),Ju=new T(0,1,0),Ku=new T(0,0,1),Qu={type:"added"},vm={type:"removed"},br={type:"childadded",child:null},El={type:"childremoved",child:null},kt=class r extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new T,t=new Lt,i=new rt,n=new T(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new me},normalMatrix:{value:new Fe}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Zu,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis(Ku,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zu,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis(Ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fa.copy(e):fa.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(us,fa,this.up):Yi.lookAt(fa,us,this.up),this.quaternion.setFromRotationMatrix(Yi),n&&(Yi.extractRotation(n.matrixWorld),xr.setFromRotationMatrix(Yi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),br.child=e,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vm),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),d=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};kt.DEFAULT_UP=new T(0,1,0),kt.DEFAULT_MATRIX_AUTO_UPDATE=!0,kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new T,$i=new T,Al=new T,Zi=new T,Mr=new T,Sr=new T,ed=new T,Rl=new T,Cl=new T,Pl=new T,Ll=new pt,Il=new pt,Ul=new pt,yn=class r{constructor(e=new T,t=new T,i=new T){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Pi.subVectors(e,t),n.cross(Pi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Pi.subVectors(n,t),$i.subVectors(i,t),Al.subVectors(e,t);let a=Pi.dot(Pi),o=Pi.dot($i),l=Pi.dot(Al),c=$i.dot($i),h=$i.dot(Al),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let p=1/u,d=(c*l-o*h)*p,f=(a*h-o*l)*p;return s.set(1-d-f,f,d)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Zi)!==null&&Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return Ll.setScalar(0),Il.setScalar(0),Ul.setScalar(0),Ll.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,i),Ul.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Ll,s.x),a.addScaledVector(Il,s.y),a.addScaledVector(Ul,s.z),a}static isFrontFacing(e,t,i,n){return Pi.subVectors(i,t),$i.subVectors(e,t),Pi.cross($i).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),.5*Pi.cross($i).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;Mr.subVectors(n,i),Sr.subVectors(s,i),Rl.subVectors(e,i);let l=Mr.dot(Rl),c=Sr.dot(Rl);if(l<=0&&c<=0)return t.copy(i);Cl.subVectors(e,n);let h=Mr.dot(Cl),u=Sr.dot(Cl);if(h>=0&&u<=h)return t.copy(n);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Mr,a);Pl.subVectors(e,s);let d=Mr.dot(Pl),f=Sr.dot(Pl);if(f>=0&&d<=f)return t.copy(s);let v=d*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Sr,o);let m=h*f-d*u;if(m<=0&&u-h>=0&&d-f>=0)return ed.subVectors(s,n),o=(u-h)/(u-h+(d-f)),t.copy(n).addScaledVector(ed,o);let g=1/(m+v+p);return a=v*g,o=p*g,t.copy(i).addScaledVector(Mr,a).addScaledVector(Sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Dl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Ze.workingColorSpace){if(e=om(e,1),t=Ft(t,0,1),i=Ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Dl(a,s,e+1/3),this.g=Dl(a,s,e),this.b=Dl(a,s,e-1/3)}return Ze.toWorkingColorSpace(this,n),this}setStyle(e,t=Gt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let i=dp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Ze.fromWorkingColorSpace(Ht.copy(this),e),65536*Math.round(Ft(255*Ht.r,0,255))+256*Math.round(Ft(255*Ht.g,0,255))+Math.round(Ft(255*Ht.b,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(Ht.copy(this),t);let i=Ht.r,n=Ht.g,s=Ht.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Gt){Ze.fromWorkingColorSpace(Ht.copy(this),e);let t=Ht.r,i=Ht.g,n=Ht.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(gn),this.setHSL(gn.h+e,gn.s+t,gn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gn),e.getHSL(ma);let i=vl(gn.h,ma.h,t),n=vl(gn.s,ma.s,t),s=vl(gn.l,ma.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Ee;Ee.NAMES=dp;var _m=0,nn=class extends en{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Di(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Ms,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Kl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ms&&(i.blendDst=this.blendDst),this.blendEquation!==jn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gi=class extends nn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pv=ym();function ym(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var At=new T,ga=new ae,_t=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cc,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),n=nt(n,this.array),s=nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cc&&(e.usage=this.usage),e}};var Ja=class extends _t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ka=class extends _t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pe=class extends _t{constructor(e,t,i){super(new Float32Array(e),t,i)}},xm=0,pi=new me,Nl=new kt,wr=new T,li=new mi,ds=new mi,Ot=new T,Je=class r extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(up(e)?Ka:Ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Fe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(i,3))}else{for(let i=0,n=t.count;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];li.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new T,1/0);if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(li.min,ds.min),li.expandByPoint(Ot),Ot.addVectors(li.max,ds.max),li.expandByPoint(Ot)):(li.expandByPoint(ds.min),li.expandByPoint(ds.max))}li.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Ot.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Ot));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ot.fromBufferAttribute(o,c),l&&(wr.fromBufferAttribute(e,c),Ot.add(wr)),n=Math.max(n,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new T,l[L]=new T;let c=new T,h=new T,u=new T,p=new ae,d=new ae,f=new ae,v=new T,m=new T;function g(L,O,z){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,O),u.fromBufferAttribute(i,z),p.fromBufferAttribute(s,L),d.fromBufferAttribute(s,O),f.fromBufferAttribute(s,z),h.sub(c),u.sub(c),d.sub(p),f.sub(p);let V=1/(d.x*f.y-f.x*d.y);isFinite(V)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(u,-d.y).multiplyScalar(V),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-f.x).multiplyScalar(V),o[L].add(v),o[O].add(v),o[z].add(v),l[L].add(m),l[O].add(m),l[z].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,O=_.length;L<O;++L){let z=_[L],V=z.start;for(let H=V,q=V+z.count;H<q;H+=3)g(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let y=new T,x=new T,b=new T,M=new T;function P(L){b.fromBufferAttribute(n,L),M.copy(b);let O=o[L];y.copy(O),y.sub(b.multiplyScalar(b.dot(O))).normalize(),x.crossVectors(M,O);let z=x.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,z)}for(let L=0,O=_.length;L<O;++L){let z=_[L],V=z.start;for(let H=V,q=V+z.count;H<q;H+=3)P(e.getX(H+0)),P(e.getX(H+1)),P(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _t(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let n=new T,s=new T,a=new T,o=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let p=0,d=e.count;p<d;p+=3){let f=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);n.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)n.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),d=0,f=0;for(let v=0,m=l.length;v<m;v++){d=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)p[f++]=c[d++]}return new _t(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let p=e(c[h],i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},td=new me,zn=new Fr,va=new Vt,id=new T,_a=new T,ya=new T,xa=new T,Ol=new T,ba=new T,nd=new T,Ma=new T,$e=class extends kt{constructor(e=new Je,t=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){ba.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Ol.fromBufferAttribute(u,e),a?ba.addScaledVector(Ol,h):ba.addScaledVector(Ol.sub(t),h))}t.add(ba)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(s),zn.copy(e.ray).recast(e.near),va.containsPoint(zn.origin)===!1&&(zn.intersectSphere(va,id)===null||zn.origin.distanceToSquared(id)>(e.far-e.near)**2))return;td.copy(s).invert(),zn.copy(e.ray).applyMatrix4(td),i.boundingBox!==null&&zn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,zn)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=p.length;f<v;f++){let m=p[f],g=a[m.materialIndex];for(let _=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));_<y;_+=3)n=Sa(this,g,e,i,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);f<v;f+=3)n=Sa(this,a,e,i,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=p.length;f<v;f++){let m=p[f],g=a[m.materialIndex];for(let _=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));_<y;_+=3)n=Sa(this,g,e,i,c,h,u,_,_+1,_+2),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);f<v;f+=3)n=Sa(this,a,e,i,c,h,u,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function Sa(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,_a),r.getVertexPosition(l,ya),r.getVertexPosition(c,xa);let h=(function(u,p,d,f,v,m,g,_){let y;if(y=p.side===1?f.intersectTriangle(g,m,v,!0,_):f.intersectTriangle(v,m,g,p.side===0,_),y===null)return null;Ma.copy(_),Ma.applyMatrix4(u.matrixWorld);let x=d.ray.origin.distanceTo(Ma);return x<d.near||x>d.far?null:{distance:x,point:Ma.clone(),object:u}})(r,e,t,i,_a,ya,xa,nd);if(h){let u=new T;yn.getBarycoord(nd,_a,ya,xa,u),n&&(h.uv=yn.getInterpolatedAttribute(n,o,l,c,u,new ae)),s&&(h.uv1=yn.getInterpolatedAttribute(s,o,l,c,u,new ae)),a&&(h.normal=yn.getInterpolatedAttribute(a,o,l,c,u,new T),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new T,materialIndex:0};yn.getNormal(_a,ya,xa,p.normal),h.face=p,h.barycoord=u}return h}var kr=class r extends Je{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,d=0;function f(v,m,g,_,y,x,b,M,P,L,O){let z=x/P,V=b/L,H=x/2,q=b/2,j=M/2,$=P+1,K=L+1,se=0,re=0,be=new T;for(let Te=0;Te<K;Te++){let ie=Te*V-q;for(let le=0;le<$;le++){let ge=le*z-H;be[v]=ge*_,be[m]=ie*y,be[g]=j,c.push(be.x,be.y,be.z),be[v]=0,be[m]=0,be[g]=M>0?1:-1,h.push(be.x,be.y,be.z),u.push(le/P),u.push(1-Te/L),se+=1}}for(let Te=0;Te<L;Te++)for(let ie=0;ie<P;ie++){let le=p+ie+$*Te,ge=p+ie+$*(Te+1),_e=p+(ie+1)+$*(Te+1),ue=p+(ie+1)+$*Te;l.push(le,ge,ue),l.push(ge,_e,ue),re+=6}o.addGroup(d,re,O),d+=re,p+=se}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,n,a,2),f("x","z","y",1,-1,e,i,-t,n,a,3),f("x","y","z",1,-1,e,t,i,n,s,4),f("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zr(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Yt(r){let e={};for(let t=0;t<r.length;t++){let i=zr(r[t]);for(let n in i)e[n]=i[n]}return e}function pp(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var bm={clone:zr,merge:Yt},St=class extends nn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Rs=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Br}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vn=new T,rd=new ae,sd=new ae,$t=class extends Rs{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Pc*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Wa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Pc*Math.atan(Math.tan(.5*Wa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vn.x,vn.y).multiplyScalar(-e/vn.z),vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vn.x,vn.y).multiplyScalar(-e/vn.z)}getViewSize(e,t){return this.getViewBounds(e,rd,sd),t.subVectors(sd,rd)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Wa*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tr=-90,Dc=class extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new $t(Tr,1,e,t);n.layers=this.layers,this.add(n);let s=new $t(Tr,1,e,t);s.layers=this.layers,this.add(s);let a=new $t(Tr,1,e,t);a.layers=this.layers,this.add(a);let o=new $t(Tr,1,e,t);o.layers=this.layers,this.add(o);let l=new $t(Tr,1,e,t);l.layers=this.layers,this.add(l);let c=new $t(Tr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Br)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==qa)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Qa=class extends Zt{constructor(e,t,i,n,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Ur,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nc=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Qa(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ki}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new kr(5,5,5),s=new St({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new $e(n,s),o=t.minFilter;return t.minFilter===Mn&&(t.minFilter=Ki),new Dc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},Bl=new T,Mm=new T,Sm=new Fe,Ji=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Bl.subVectors(i,t).cross(Mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Bl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sm.getNormalMatrix(e),n=this.coplanarPoint(Bl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hn=new Vt,wa=new T,Tn=class{constructor(e=new Ji,t=new Ji,i=new Ji,n=new Ji,s=new Ji,a=new Ji){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],p=n[7],d=n[8],f=n[9],v=n[10],m=n[11],g=n[12],_=n[13],y=n[14],x=n[15];if(i[0].setComponents(l-s,p-c,m-d,x-g).normalize(),i[1].setComponents(l+s,p+c,m+d,x+g).normalize(),i[2].setComponents(l+a,p+h,m+f,x+_).normalize(),i[3].setComponents(l-a,p-h,m-f,x-_).normalize(),i[4].setComponents(l-o,p-u,m-v,x-y).normalize(),t===Br)i[5].setComponents(l+o,p+u,m+v,x+y).normalize();else{if(t!==qa)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(e){return Hn.center.set(0,0,0),Hn.radius=.7071067811865476,Hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(wa.x=n.normal.x>0?e.max.x:e.min.x,wa.y=n.normal.y>0?e.max.y:e.min.y,wa.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fp(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function wm(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((u,p)=>u.start-p.start));let h=0;for(let u=1;u<c.length;u++){let p=c[h],d=c[u];d.start<=p.start+p.count+1?p.count=Math.max(p.count,d.start+d.count-p.start):(++h,c[h]=d)}c.length=h+1;for(let u=0,p=c.length;u<p;u++){let d=c[u];r.bufferSubData(o,d.start*l.BYTES_PER_ELEMENT,l,d.start,d.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var ii=class r extends Je{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,p=t/l,d=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*p-a;for(let y=0;y<c;y++){let x=y*u-s;f.push(x,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+c*g,x=_+c*(g+1),b=_+1+c*(g+1),M=_+1+c*g;d.push(y,x,M),d.push(x,b,M)}this.setIndex(d),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},ze={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},he={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Hi={basic:{uniforms:Yt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Yt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Yt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Yt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Yt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Yt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Yt([he.points,he.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Yt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Yt([he.common,he.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Yt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Yt([he.sprite,he.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Yt([he.common,he.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Yt([he.lights,he.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Hi.physical={uniforms:Yt([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var Ta={r:0,b:0,g:0},Gn=new Lt,Tm=new me;function Em(r,e,t,i,n,s,a){let o=new Ee(0),l,c,h=s===!0?0:1,u=null,p=0,d=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(Ta,pp(r)),i.buffers.color.setClear(Ta.r,Ta.g,Ta.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,_=f(m);_===null?v(o,h):_&&_.isColor&&(v(_,1),g=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,g){let _=f(g);_&&(_.isCubeTexture||_.mapping===Po)?(c===void 0&&(c=new $e(new kr(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:zr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,x,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Gn.copy(g.backgroundRotation),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(Gn)),c.material.toneMapped=Ze.getTransfer(_.colorSpace)!==it,u===_&&p===_.version&&d===r.toneMapping||(c.material.needsUpdate=!0,u=_,p=_.version,d=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new $e(new ii(2,2),new St({name:"BackgroundMaterial",uniforms:zr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(_.colorSpace)!==it,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&p===_.version&&d===r.toneMapping||(l.material.needsUpdate=!0,u=_,p=_.version,d=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Am(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=c(null),s=n,a=!1;function o(g){return r.bindVertexArray(g)}function l(g){return r.deleteVertexArray(g)}function c(g){let _=[],y=[],x=[];for(let b=0;b<t;b++)_[b]=0,y[b]=0,x[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:x,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let _=0,y=g.length;_<y;_++)g[_]=0}function u(g){p(g,0)}function p(g,_){let y=s.newAttributes,x=s.enabledAttributes,b=s.attributeDivisors;y[g]=1,x[g]===0&&(r.enableVertexAttribArray(g),x[g]=1),b[g]!==_&&(r.vertexAttribDivisor(g,_),b[g]=_)}function d(){let g=s.newAttributes,_=s.enabledAttributes;for(let y=0,x=_.length;y<x;y++)_[y]!==g[y]&&(r.disableVertexAttribArray(y),_[y]=0)}function f(g,_,y,x,b,M,P){P===!0?r.vertexAttribIPointer(g,_,y,b,M):r.vertexAttribPointer(g,_,y,x,b,M)}function v(){m(),a=!0,s!==n&&(s=n,o(s.object))}function m(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(g,_,y,x,b){let M=!1,P=(function(L,O,z){let V=z.wireframe===!0,H=i[L.id];H===void 0&&(H={},i[L.id]=H);let q=H[O.id];q===void 0&&(q={},H[O.id]=q);let j=q[V];return j===void 0&&(j=c(r.createVertexArray()),q[V]=j),j})(x,y,_);s!==P&&(s=P,o(s.object)),M=(function(L,O,z,V){let H=s.attributes,q=O.attributes,j=0,$=z.getAttributes();for(let K in $)if($[K].location>=0){let se=H[K],re=q[K];if(re===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(re=L.instanceColor)),se===void 0||se.attribute!==re||re&&se.data!==re.data)return!0;j++}return s.attributesNum!==j||s.index!==V})(g,x,y,b),M&&(function(L,O,z,V){let H={},q=O.attributes,j=0,$=z.getAttributes();for(let K in $)if($[K].location>=0){let se=q[K];se===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(se=L.instanceColor));let re={};re.attribute=se,se&&se.data&&(re.data=se.data),H[K]=re,j++}s.attributes=H,s.attributesNum=j,s.index=V})(g,x,y,b),b!==null&&e.update(b,r.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(L,O,z,V){h();let H=V.attributes,q=z.getAttributes(),j=O.defaultAttributeValues;for(let $ in q){let K=q[$];if(K.location>=0){let se=H[$];if(se===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(se=L.instanceColor)),se!==void 0){let re=se.normalized,be=se.itemSize,Te=e.get(se);if(Te===void 0)continue;let ie=Te.buffer,le=Te.type,ge=Te.bytesPerElement,_e=le===r.INT||le===r.UNSIGNED_INT||se.gpuType===Rh;if(se.isInterleavedBufferAttribute){let ue=se.data,R=ue.stride,E=se.offset;if(ue.isInstancedInterleavedBuffer){for(let N=0;N<K.locationSize;N++)p(K.location+N,ue.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let N=0;N<K.locationSize;N++)u(K.location+N);r.bindBuffer(r.ARRAY_BUFFER,ie);for(let N=0;N<K.locationSize;N++)f(K.location+N,be/K.locationSize,le,re,R*ge,(E+be/K.locationSize*N)*ge,_e)}else{if(se.isInstancedBufferAttribute){for(let ue=0;ue<K.locationSize;ue++)p(K.location+ue,se.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ue=0;ue<K.locationSize;ue++)u(K.location+ue);r.bindBuffer(r.ARRAY_BUFFER,ie);for(let ue=0;ue<K.locationSize;ue++)f(K.location+ue,be/K.locationSize,le,re,be*ge,be/K.locationSize*ue*ge,_e)}}else if(j!==void 0){let re=j[$];if(re!==void 0)switch(re.length){case 2:r.vertexAttrib2fv(K.location,re);break;case 3:r.vertexAttrib3fv(K.location,re);break;case 4:r.vertexAttrib4fv(K.location,re);break;default:r.vertexAttrib1fv(K.location,re)}}}}d()})(g,_,y,x),b!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in i){let _=i[g];for(let y in _){let x=_[y];for(let b in x)l(x[b].object),delete x[b];delete _[y]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let _=i[g.id];for(let y in _){let x=_[y];for(let b in x)l(x[b].object),delete x[b];delete _[y]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let _ in i){let y=i[_];if(y[g.id]===void 0)continue;let x=y[g.id];for(let b in x)l(x[b].object),delete x[b];delete y[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:d}}function Rm(r,e,t){let i;function n(s,a,o){o!==0&&(r.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){r.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)n(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,i,1)}}}function Cm(r,e,t,i){let n;function s(p){if(p==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(p){return p===Ii||i.convert(p)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(p){let d=p===Fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==wn&&i.convert(p)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&p!==Li&&!d)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Pm(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Ji,o=new Fe,l={value:null,needsUpdate:!1};function c(h,u,p,d){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,d!==!0||v===null){let m=p+4*f,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let _=0,y=p;_!==f;++_,y+=4)a.copy(h[_]).applyMatrix4(g,o),a.normal.toArray(v,y),v[y+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||i!==0||n;return n=u,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,p){let d=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=r.get(h);if(!n||d===null||d.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=s?0:i,_=4*g,y=m.clippingState||null;l.value=y,y=c(d,u,_,p);for(let x=0;x!==_;++x)y[x]=t[x];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function Lm(r){let e=new WeakMap;function t(n,s){return s===Ql?n.mapping=Ur:s===ec&&(n.mapping=Dr),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Ql||s===ec){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Nc(a.height);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var eo=class extends Rs{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ad=[.125,.215,.35,.446,.526,.582],ps=20,Fl=new eo,od=new Ee,kl=null,zl=0,Hl=0,Gl=!1,Wn=(1+Math.sqrt(5))/2,Er=1/Wn,ld=[new T(-Wn,Er,0),new T(Wn,Er,0),new T(-Er,0,Wn),new T(Er,0,Wn),new T(0,Wn,-Er),new T(0,Wn,Er),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],to=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kl,zl,Hl),this._renderer.xr.enabled=Gl,e.scissorTest=!1,Ea(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ur||e.mapping===Dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:Fs,format:Ii,colorSpace:$r,depthBuffer:!1},n=cd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+ad.length;for(let p=0;p<u;p++){let d=Math.pow(2,h);l.push(d);let f=1/d;p>a-4?f=ad[p-a+4-1]:p===0&&(f=0),c.push(f);let v=1/(d-2),m=-v,g=1+v,_=[m,m,g,m,g,g,m,m,g,g,m,g],y=6,x=6,b=3,M=2,P=1,L=new Float32Array(b*x*y),O=new Float32Array(M*x*y),z=new Float32Array(P*x*y);for(let H=0;H<y;H++){let q=H%3*2/3-1,j=H>2?0:-1,$=[q,j,0,q+2/3,j,0,q+2/3,j+1,0,q,j,0,q+2/3,j+1,0,q,j+1,0];L.set($,b*x*H),O.set(_,M*x*H);let K=[H,H,H,H,H,H];z.set(K,P*x*H)}let V=new Je;V.setAttribute("position",new _t(L,b)),V.setAttribute("uv",new _t(O,M)),V.setAttribute("faceIndex",new _t(z,P)),o.push(V),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ps),h=new T(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Fl)}_sceneToCubeUV(e,t,i,n){let s=new $t(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(od),l.toneMapping=0,l.autoClear=!1;let u=new gi({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),p=new $e(new kr,u),d=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,d=!0):(u.color.copy(od),d=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):m===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let g=this._cubeSize;Ea(n,m*g,v>2?g:0,g,g),l.setRenderTarget(n),d&&l.render(p,s),l.render(e,s)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Ur||e.mapping===Dr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hd());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Ea(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Fl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ld[(n-s-1)%ld.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new $e(this._lodPlanes[n],c),u=c.uniforms,p=this._sizeLods[i]-1,d=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,f=s/d,v=isFinite(s)?1+Math.floor(3*f):ps;v>ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let x=0;x<ps;++x){let b=x/f,M=Math.exp(-b*b/2);m.push(M),x===0?g+=M:x<v&&(g+=2*M)}for(let x=0;x<m.length;x++)m[x]=m[x]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=d,u.mipInt.value=_-i;let y=this._sizeLods[n];Ea(t,3*y*(n>_-4?n-_+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,Fl)}};function cd(r,e,t){let i=new tn(r,e,t);return i.texture.mapping=Po,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ea(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function hd(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ud(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Nh(){return`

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
	`}function Im(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Ql||s===ec,o=s===Ur||s===Dr;if(a||o){let l=e.get(n),c=l!==void 0?l.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==c)return t===null&&(t=new to(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),l.texture;if(l!==void 0)return l.texture;{let h=n.image;return a&&h&&h.height>0||o&&h&&(function(u){let p=0,d=6;for(let f=0;f<d;f++)u[f]!==void 0&&p++;return p===d})(h)?(t===null&&(t=new to(r)),l=a?t.fromEquirectangular(n):t.fromCubemap(n),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),n.addEventListener("dispose",i),l.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Um(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&vs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Dm(r,e,t,i){let n={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let p=c.morphAttributes[u];for(let d=0,f=p.length;d<f;d++)e.remove(p[d])}c.removeEventListener("dispose",a),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,p=0;if(h!==null){let v=h.array;p=h.version;for(let m=0,g=v.length;m<g;m+=3){let _=v[m+0],y=v[m+1],x=v[m+2];c.push(_,y,y,x,x,_)}}else{if(u===void 0)return;{let v=u.array;p=u.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let _=m+0,y=m+1,x=m+2;c.push(_,y,y,x,x,_)}}}let d=new(up(c)?Ka:Ja)(c,1);d.version=p;let f=s.get(l);f&&e.remove(f),s.set(l,d)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let p=h[u];for(let d=0,f=p.length;d<f;d++)e.update(p[d],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Nm(r,e,t){let i,n,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(i,l,n,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(i,l,n,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<o.length;p++)a(o[p]/s,l[p],h[p]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,n,o,0,h,0,c);let p=0;for(let d=0;d<c;d++)p+=l[d]*h[d];t.update(p,i,1)}}}function Om(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Bm(r,e,t){let i=new WeakMap,n=new pt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==h){let L=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],_=0;p===!0&&(_=1),d===!0&&(_=2),f===!0&&(_=3);let y=a.attributes.position.count*_,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*x*4*h),M=new $a(b,y,x,h);M.type=Li,M.needsUpdate=!0;let P=4*_;for(let O=0;O<h;O++){let z=v[O],V=m[O],H=g[O],q=y*x*4*O;for(let j=0;j<z.count;j++){let $=j*P;p===!0&&(n.fromBufferAttribute(z,j),b[q+$+0]=n.x,b[q+$+1]=n.y,b[q+$+2]=n.z,b[q+$+3]=0),d===!0&&(n.fromBufferAttribute(V,j),b[q+$+4]=n.x,b[q+$+5]=n.y,b[q+$+6]=n.z,b[q+$+7]=0),f===!0&&(n.fromBufferAttribute(H,j),b[q+$+8]=n.x,b[q+$+9]=n.y,b[q+$+10]=n.z,b[q+$+11]=H.itemSize===4?n.w:1)}}u={count:h,texture:M,size:new ae(y,x)},i.set(a,u),a.addEventListener("dispose",L)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let p=0;for(let f=0;f<l.length;f++)p+=l[f];let d=a.morphTargetsRelative?1:1-p;o.getUniforms().setValue(r,"morphTargetBaseInfluence",d),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Fm(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var io=class extends Zt{constructor(e,t,i,n,s,a,o,l,c,h=1026){if(h!==Es&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Es&&(i=Xn),i===void 0&&h===Or&&(i=Nr),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ui,this.minFilter=l!==void 0?l:Ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mp=new Zt,dd=new io(1,1),gp=new $a,vp=new Uc,_p=new Qa,pd=[],fd=[],md=new Float32Array(16),gd=new Float32Array(9),vd=new Float32Array(4);function Zr(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=pd[n];if(s===void 0&&(s=new Float32Array(n),pd[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function It(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Ut(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Io(r,e){let t=fd[e];t===void 0&&(t=new Int32Array(e),fd[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function km(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function zm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;r.uniform2fv(this.addr,e),Ut(t,e)}}function Hm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;r.uniform3fv(this.addr,e),Ut(t,e)}}function Gm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;r.uniform4fv(this.addr,e),Ut(t,e)}}function Vm(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,i))return;vd.set(i),r.uniformMatrix2fv(this.addr,!1,vd),Ut(t,i)}}function Wm(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,i))return;gd.set(i),r.uniformMatrix3fv(this.addr,!1,gd),Ut(t,i)}}function jm(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,i))return;md.set(i),r.uniformMatrix4fv(this.addr,!1,md),Ut(t,i)}}function Xm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function qm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;r.uniform2iv(this.addr,e),Ut(t,e)}}function Ym(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;r.uniform3iv(this.addr,e),Ut(t,e)}}function $m(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;r.uniform4iv(this.addr,e),Ut(t,e)}}function Zm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Jm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;r.uniform2uiv(this.addr,e),Ut(t,e)}}function Km(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;r.uniform3uiv(this.addr,e),Ut(t,e)}}function Qm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;r.uniform4uiv(this.addr,e),Ut(t,e)}}function eg(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(dd.compareFunction=515,s=dd):s=mp,t.setTexture2D(e||s,n)}function tg(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||vp,n)}function ig(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||_p,n)}function ng(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||gp,n)}function rg(r,e){r.uniform1fv(this.addr,e)}function sg(r,e){let t=Zr(e,this.size,2);r.uniform2fv(this.addr,t)}function ag(r,e){let t=Zr(e,this.size,3);r.uniform3fv(this.addr,t)}function og(r,e){let t=Zr(e,this.size,4);r.uniform4fv(this.addr,t)}function lg(r,e){let t=Zr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function cg(r,e){let t=Zr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function hg(r,e){let t=Zr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ug(r,e){r.uniform1iv(this.addr,e)}function dg(r,e){r.uniform2iv(this.addr,e)}function pg(r,e){r.uniform3iv(this.addr,e)}function fg(r,e){r.uniform4iv(this.addr,e)}function mg(r,e){r.uniform1uiv(this.addr,e)}function gg(r,e){r.uniform2uiv(this.addr,e)}function vg(r,e){r.uniform3uiv(this.addr,e)}function _g(r,e){r.uniform4uiv(this.addr,e)}function yg(r,e,t){let i=this.cache,n=e.length,s=Io(t,n);It(i,s)||(r.uniform1iv(this.addr,s),Ut(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||mp,s[a])}function xg(r,e,t){let i=this.cache,n=e.length,s=Io(t,n);It(i,s)||(r.uniform1iv(this.addr,s),Ut(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||vp,s[a])}function bg(r,e,t){let i=this.cache,n=e.length,s=Io(t,n);It(i,s)||(r.uniform1iv(this.addr,s),Ut(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||_p,s[a])}function Mg(r,e,t){let i=this.cache,n=e.length,s=Io(t,n);It(i,s)||(r.uniform1iv(this.addr,s),Ut(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||gp,s[a])}var Oc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return km;case 35664:return zm;case 35665:return Hm;case 35666:return Gm;case 35674:return Vm;case 35675:return Wm;case 35676:return jm;case 5124:case 35670:return Xm;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return $m;case 5125:return Zm;case 36294:return Jm;case 36295:return Km;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return ng}})(t.type)}},Bc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return rg;case 35664:return sg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return pg;case 35669:case 35673:return fg;case 5125:return mg;case 36294:return gg;case 36295:return vg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Mg}})(t.type)}},Fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function _d(r,e){r.seq.push(e),r.map[e.id]=e}function Sg(r,e,t){let i=r.name,n=i.length;for(Vl.lastIndex=0;;){let s=Vl.exec(i),a=Vl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){_d(t,c===void 0?new Oc(o,r,e):new Bc(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Fc(o),_d(t,h)),t=h}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Sg(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function yd(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var wg=0,xd=new Fe;function bd(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let d=u;d<p;d++){let f=d+1;h.push(`${f===l?">":" "} ${f}: ${c[d]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function Tg(r,e){let t=(function(i){Ze._getMatrix(xd,Ze.workingColorSpace,i);let n=`mat3( ${xd.elements.map((s=>s.toFixed(4)))} )`;switch(Ze.getTransfer(i)){case Lo:return[n,"LinearTransferOETF"];case it:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Eg(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Aa=new T;function Ag(){return Ze.getLuminanceCoefficients(Aa),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Aa.x.toFixed(4)}, ${Aa.y.toFixed(4)}, ${Aa.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fs(r){return r!==""}function Md(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(r){return r.replace(Rg,Pg)}var Cg=new Map;function Pg(r,e){let t=ze[e];if(t===void 0){let i=Cg.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return kc(t)}var Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(r){return r.replace(Lg,Ig)}function Ig(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Td(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ug(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(V){let H="SHADOWMAP_TYPE_BASIC";return V.shadowMapType===1?H="SHADOWMAP_TYPE_PCF":V.shadowMapType===2?H="SHADOWMAP_TYPE_PCF_SOFT":V.shadowMapType===3&&(H="SHADOWMAP_TYPE_VSM"),H})(t),c=(function(V){let H="ENVMAP_TYPE_CUBE";if(V.envMap)switch(V.envMapMode){case Ur:case Dr:H="ENVMAP_TYPE_CUBE";break;case Po:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(V){let H="ENVMAP_MODE_REFLECTION";return V.envMap&&V.envMapMode===Dr&&(H="ENVMAP_MODE_REFRACTION"),H})(t),u=(function(V){let H="ENVMAP_BLENDING_NONE";if(V.envMap)switch(V.combine){case 0:H="ENVMAP_BLENDING_MULTIPLY";break;case 1:H="ENVMAP_BLENDING_MIX";break;case 2:H="ENVMAP_BLENDING_ADD"}return H})(t),p=(function(V){let H=V.envMapCubeUVHeight;if(H===null)return null;let q=Math.log2(H)-2,j=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,q),112)),texelHeight:j,maxMip:q}})(t),d=(function(V){return[V.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",V.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)})(t),f=(function(V){let H=[];for(let q in V){let j=V[q];j!==!1&&H.push("#define "+q+" "+j)}return H.join(`
`)})(s),v=n.createProgram(),m,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fs).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fs).join(`
`),g.length>0&&(g+=`
`)):(m=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),g=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?ze.tonemapping_pars_fragment:"",t.toneMapping!==0?Eg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Tg("linearToOutputTexel",t.outputColorSpace),Ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fs).join(`
`)),a=kc(a),a=Md(a,t),a=Sd(a,t),o=kc(o),o=Md(o,t),o=Sd(o,t),a=wd(a),o=wd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=_+m+a,x=_+g+o,b=yd(n,n.VERTEX_SHADER,y),M=yd(n,n.FRAGMENT_SHADER,x);function P(V){if(r.debug.checkShaderErrors){let H=n.getProgramInfoLog(v).trim(),q=n.getShaderInfoLog(b).trim(),j=n.getShaderInfoLog(M).trim(),$=!0,K=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if($=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,b,M);else{let se=bd(n,b,"vertex"),re=bd(n,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+H+`
`+se+`
`+re)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):q!==""&&j!==""||(K=!1);K&&(V.diagnostics={runnable:$,programLog:H,vertexShader:{log:q,prefix:m},fragmentShader:{log:j,prefix:g}})}n.deleteShader(b),n.deleteShader(M),L=new Ir(n,v),O=(function(H,q){let j={},$=H.getProgramParameter(q,H.ACTIVE_ATTRIBUTES);for(let K=0;K<$;K++){let se=H.getActiveAttrib(q,K),re=se.name,be=1;se.type===H.FLOAT_MAT2&&(be=2),se.type===H.FLOAT_MAT3&&(be=3),se.type===H.FLOAT_MAT4&&(be=4),j[re]={type:se.type,location:H.getAttribLocation(q,re),locationSize:be}}return j})(n,v)}let L,O;n.attachShader(v,b),n.attachShader(v,M),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v),this.getUniforms=function(){return L===void 0&&P(this),L},this.getAttributes=function(){return O===void 0&&P(this),O};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=n.getProgramParameter(v,37297)),z},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=M,this}var Dg=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hc(e),t.set(e,i)),i}},Hc=class{constructor(e){this.id=Dg++,this.code=e,this.usedTimes=0}};function Ng(r,e,t,i,n,s,a){let o=new Za,l=new zc,c=new Set,h=[],u=n.logarithmicDepthBuffer,p=n.vertexTextures,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,_,y,x){let b=y.fog,M=x.geometry,P=m.isMeshStandardMaterial?y.environment:null,L=(m.isMeshStandardMaterial?t:e).get(m.envMap||P),O=L&&L.mapping===Po?L.image.height:null,z=f[m.type];m.precision!==null&&(d=n.getMaxPrecision(m.precision),d!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",d,"instead."));let V=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,H=V!==void 0?V.length:0,q,j,$,K,se=0;if(M.morphAttributes.position!==void 0&&(se=1),M.morphAttributes.normal!==void 0&&(se=2),M.morphAttributes.color!==void 0&&(se=3),z){let as=Hi[z];q=as.vertexShader,j=as.fragmentShader}else q=m.vertexShader,j=m.fragmentShader,l.update(m),$=l.getVertexShaderID(m),K=l.getFragmentShaderID(m);let re=r.getRenderTarget(),be=r.state.buffers.depth.getReversed(),Te=x.isInstancedMesh===!0,ie=x.isBatchedMesh===!0,le=!!m.map,ge=!!m.matcap,_e=!!L,ue=!!m.aoMap,R=!!m.lightMap,E=!!m.bumpMap,N=!!m.normalMap,D=!!m.displacementMap,C=!!m.emissiveMap,U=!!m.metalnessMap,S=!!m.roughnessMap,I=m.anisotropy>0,k=m.clearcoat>0,ee=m.dispersion>0,F=m.iridescence>0,J=m.sheen>0,Z=m.transmission>0,te=I&&!!m.anisotropyMap,pe=k&&!!m.clearcoatMap,de=k&&!!m.clearcoatNormalMap,Se=k&&!!m.clearcoatRoughnessMap,De=F&&!!m.iridescenceMap,Ye=F&&!!m.iridescenceThicknessMap,Ge=J&&!!m.sheenColorMap,we=J&&!!m.sheenRoughnessMap,et=!!m.specularMap,ot=!!m.specularColorMap,gt=!!m.specularIntensityMap,xe=Z&&!!m.transmissionMap,We=Z&&!!m.thicknessMap,st=!!m.gradientMap,dr=!!m.alphaMap,ra=m.alphaTest>0,wi=!!m.alphaHash,ki=!!m.extensions,Dn=0;m.toneMapped&&(re!==null&&re.isXRRenderTarget!==!0||(Dn=r.toneMapping));let G={shaderID:z,shaderType:m.type,shaderName:m.name,vertexShader:q,fragmentShader:j,defines:m.defines,customVertexShaderID:$,customFragmentShaderID:K,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:d,batching:ie,batchingColor:ie&&x._colorsTexture!==null,instancing:Te,instancingColor:Te&&x.instanceColor!==null,instancingMorph:Te&&x.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:re===null?r.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:$r,alphaToCoverage:!!m.alphaToCoverage,map:le,matcap:ge,envMap:_e,envMapMode:_e&&L.mapping,envMapCubeUVHeight:O,aoMap:ue,lightMap:R,bumpMap:E,normalMap:N,displacementMap:p&&D,emissiveMap:C,normalMapObjectSpace:N&&m.normalMapType===1,normalMapTangentSpace:N&&m.normalMapType===0,metalnessMap:U,roughnessMap:S,anisotropy:I,anisotropyMap:te,clearcoat:k,clearcoatMap:pe,clearcoatNormalMap:de,clearcoatRoughnessMap:Se,dispersion:ee,iridescence:F,iridescenceMap:De,iridescenceThicknessMap:Ye,sheen:J,sheenColorMap:Ge,sheenRoughnessMap:we,specularMap:et,specularColorMap:ot,specularIntensityMap:gt,transmission:Z,transmissionMap:xe,thicknessMap:We,gradientMap:st,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:dr,alphaTest:ra,alphaHash:wi,combine:m.combine,mapUv:le&&v(m.map.channel),aoMapUv:ue&&v(m.aoMap.channel),lightMapUv:R&&v(m.lightMap.channel),bumpMapUv:E&&v(m.bumpMap.channel),normalMapUv:N&&v(m.normalMap.channel),displacementMapUv:D&&v(m.displacementMap.channel),emissiveMapUv:C&&v(m.emissiveMap.channel),metalnessMapUv:U&&v(m.metalnessMap.channel),roughnessMapUv:S&&v(m.roughnessMap.channel),anisotropyMapUv:te&&v(m.anisotropyMap.channel),clearcoatMapUv:pe&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(m.sheenRoughnessMap.channel),specularMapUv:et&&v(m.specularMap.channel),specularColorMapUv:ot&&v(m.specularColorMap.channel),specularIntensityMapUv:gt&&v(m.specularIntensityMap.channel),transmissionMapUv:xe&&v(m.transmissionMap.channel),thicknessMapUv:We&&v(m.thicknessMap.channel),alphaMapUv:dr&&v(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(N||I),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!M.attributes.uv&&(le||dr),fog:!!b,useFog:m.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:be,skinning:x.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:se,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:Dn,decodeVideoTexture:le&&m.map.isVideoTexture===!0&&Ze.getTransfer(m.map.colorSpace)===it,decodeVideoTextureEmissive:C&&m.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(m.emissiveMap.colorSpace)===it,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ki&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ki&&m.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return G.vertexUv1s=c.has(1),G.vertexUv2s=c.has(2),G.vertexUv3s=c.has(3),c.clear(),G},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let _ in m.defines)g.push(_),g.push(m.defines[_]);return m.isRawShaderMaterial===!1&&((function(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)})(g,m),(function(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)})(g,m),g.push(r.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],_;if(g){let y=Hi[g];_=bm.clone(y.uniforms)}else _=m.uniforms;return _},acquireProgram:function(m,g){let _;for(let y=0,x=h.length;y<x;y++){let b=h[y];if(b.cacheKey===g){_=b,++_.usedTimes;break}}return _===void 0&&(_=new Ug(r,g,m,s),h.push(_)),_},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Og(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function Bg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Ed(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Ad(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,c,h,u){let p=r[e];return p===void 0?(p={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=p):(p.id=a.id,p.object=a,p.geometry=o,p.material=l,p.groupOrder=c,p.renderOrder=a.renderOrder,p.z=h,p.group=u),e++,p}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,u){let p=s(a,o,l,c,h,u);l.transmission>0?i.push(p):l.transparent===!0?n.push(p):t.push(p)},unshift:function(a,o,l,c,h,u){let p=s(a,o,l,c,h,u);l.transmission>0?i.unshift(p):l.transparent===!0?n.unshift(p):t.unshift(p)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Bg),i.length>1&&i.sort(o||Ed),n.length>1&&n.sort(o||Ed)}}}function Fg(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new Ad,r.set(e,[n])):t>=i.length?(n=new Ad,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function kg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Ee};break;case"SpotLight":t={position:new T,direction:new T,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new T,halfWidth:new T,halfHeight:new T}}return r[e.id]=t,t}}}var zg=0;function Hg(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Gg(r){let e=new kg,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new T);let n=new T,s=new me,a=new me;return{setup:function(o){let l=0,c=0,h=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let u=0,p=0,d=0,f=0,v=0,m=0,g=0,_=0,y=0,x=0,b=0;o.sort(Hg);for(let P=0,L=o.length;P<L;P++){let O=o[P],z=O.color,V=O.intensity,H=O.distance,q=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)l+=z.r*V,c+=z.g*V,h+=z.b*V;else if(O.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(O.sh.coefficients[j],V);b++}else if(O.isDirectionalLight){let j=e.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let $=O.shadow,K=t.get(O);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.directionalShadow[u]=K,i.directionalShadowMap[u]=q,i.directionalShadowMatrix[u]=O.shadow.matrix,m++}i.directional[u]=j,u++}else if(O.isSpotLight){let j=e.get(O);j.position.setFromMatrixPosition(O.matrixWorld),j.color.copy(z).multiplyScalar(V),j.distance=H,j.coneCos=Math.cos(O.angle),j.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),j.decay=O.decay,i.spot[d]=j;let $=O.shadow;if(O.map&&(i.spotLightMap[y]=O.map,y++,$.updateMatrices(O),O.castShadow&&x++),i.spotLightMatrix[d]=$.matrix,O.castShadow){let K=t.get(O);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.spotShadow[d]=K,i.spotShadowMap[d]=q,_++}d++}else if(O.isRectAreaLight){let j=e.get(O);j.color.copy(z).multiplyScalar(V),j.halfWidth.set(.5*O.width,0,0),j.halfHeight.set(0,.5*O.height,0),i.rectArea[f]=j,f++}else if(O.isPointLight){let j=e.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),j.distance=O.distance,j.decay=O.decay,O.castShadow){let $=O.shadow,K=t.get(O);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=q,i.pointShadowMatrix[p]=O.shadow.matrix,g++}i.point[p]=j,p++}else if(O.isHemisphereLight){let j=e.get(O);j.skyColor.copy(O.color).multiplyScalar(V),j.groundColor.copy(O.groundColor).multiplyScalar(V),i.hemi[v]=j,v++}}f>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let M=i.hash;M.directionalLength===u&&M.pointLength===p&&M.spotLength===d&&M.rectAreaLength===f&&M.hemiLength===v&&M.numDirectionalShadows===m&&M.numPointShadows===g&&M.numSpotShadows===_&&M.numSpotMaps===y&&M.numLightProbes===b||(i.directional.length=u,i.spot.length=d,i.rectArea.length=f,i.point.length=p,i.hemi.length=v,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+y-x,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=b,M.directionalLength=u,M.pointLength=p,M.spotLength=d,M.rectAreaLength=f,M.hemiLength=v,M.numDirectionalShadows=m,M.numPointShadows=g,M.numSpotShadows=_,M.numSpotMaps=y,M.numLightProbes=b,i.version=zg++)},setupView:function(o,l){let c=0,h=0,u=0,p=0,d=0,f=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let _=i.directional[c];_.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(f),c++}else if(g.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(f),u++}else if(g.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),a.identity(),s.copy(g.matrixWorld),s.premultiply(f),a.extractRotation(s),_.halfWidth.set(.5*g.width,0,0),_.halfHeight.set(0,.5*g.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(g.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let _=i.hemi[d];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(f),d++}}},state:i}}function Rd(r){let e=new Gg(r),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function Vg(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),s;return n===void 0?(s=new Rd(r),e.set(t,[s])):i>=n.length?(s=new Rd(r),n.push(s)):s=n[i],s},dispose:function(){e=new WeakMap}}}var Gc=class extends nn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vc=class extends nn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wg(r,e,t){let i=new Tn,n=new ae,s=new ae,a=new pt,o=new Gc({depthPacking:3201}),l=new Vc,c={},h=t.maxTextureSize,u={[Eh]:1,[Co]:0,[Zn]:2},p=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let f=new Je;f.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $e(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function _(M,P){let L=e.update(v);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new tn(n.x,n.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(P,null,L,p,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(P,null,L,d,v,null)}function y(M,P,L,O){let z=null,V=L.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(V!==void 0)z=V;else if(z=L.isPointLight===!0?l:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let H=z.uuid,q=P.uuid,j=c[H];j===void 0&&(j={},c[H]=j);let $=j[q];$===void 0&&($=z.clone(),j[q]=$,P.addEventListener("dispose",b)),z=$}return z.visible=P.visible,z.wireframe=P.wireframe,z.side=O===3?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],z.alphaMap=P.alphaMap,z.alphaTest=P.alphaTest,z.map=P.map,z.clipShadows=P.clipShadows,z.clippingPlanes=P.clippingPlanes,z.clipIntersection=P.clipIntersection,z.displacementMap=P.displacementMap,z.displacementScale=P.displacementScale,z.displacementBias=P.displacementBias,z.wireframeLinewidth=P.wireframeLinewidth,z.linewidth=P.linewidth,L.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(r.properties.get(z).light=L),z}function x(M,P,L,O,z){if(M.visible===!1)return;if(M.layers.test(P.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&z===3)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,M.matrixWorld);let H=e.update(M),q=M.material;if(Array.isArray(q)){let j=H.groups;for(let $=0,K=j.length;$<K;$++){let se=j[$],re=q[se.materialIndex];if(re&&re.visible){let be=y(M,re,O,z);M.onBeforeShadow(r,M,P,L,H,be,se),r.renderBufferDirect(L,null,H,be,M,se),M.onAfterShadow(r,M,P,L,H,be,se)}}}else if(q.visible){let j=y(M,q,O,z);M.onBeforeShadow(r,M,P,L,H,j,null),r.renderBufferDirect(L,null,H,j,M,null),M.onAfterShadow(r,M,P,L,H,j,null)}}let V=M.children;for(let H=0,q=V.length;H<q;H++)x(V[H],P,L,O,z)}function b(M){M.target.removeEventListener("dispose",b);for(let P in c){let L=c[P],O=M.target.uuid;O in L&&(L[O].dispose(),delete L[O])}}this.render=function(M,P,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let O=r.getRenderTarget(),z=r.getActiveCubeFace(),V=r.getActiveMipmapLevel(),H=r.state;H.setBlending(0),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let q=g!==3&&this.type===3,j=g===3&&this.type!==3;for(let $=0,K=M.length;$<K;$++){let se=M[$],re=se.shadow;if(re===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;n.copy(re.mapSize);let be=re.getFrameExtents();if(n.multiply(be),s.copy(re.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/be.x),n.x=s.x*be.x,re.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/be.y),n.y=s.y*be.y,re.mapSize.y=s.y)),re.map===null||q===!0||j===!0){let ie=this.type!==3?{minFilter:Ui,magFilter:Ui}:{};re.map!==null&&re.map.dispose(),re.map=new tn(n.x,n.y,ie),re.map.texture.name=se.name+".shadowMap",re.camera.updateProjectionMatrix()}r.setRenderTarget(re.map),r.clear();let Te=re.getViewportCount();for(let ie=0;ie<Te;ie++){let le=re.getViewport(ie);a.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),H.viewport(a),re.updateMatrices(se,ie),i=re.getFrustum(),x(P,L,re.camera,se,this.type)}re.isPointLightShadow!==!0&&this.type===3&&_(re,L),re.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(O,z,V)}}var jg={[Hf]:1,[Vf]:6,[jf]:7,[Wf]:5,[Gf]:0,[qf]:2,[Yf]:4,[Xf]:3};function Xg(r,e){let t=new function(){let S=!1,I=new pt,k=null,ee=new pt(0,0,0,0);return{setMask:function(F){k===F||S||(r.colorMask(F,F,F,F),k=F)},setLocked:function(F){S=F},setClear:function(F,J,Z,te,pe){pe===!0&&(F*=te,J*=te,Z*=te),I.set(F,J,Z,te),ee.equals(I)===!1&&(r.clearColor(F,J,Z,te),ee.copy(I))},reset:function(){S=!1,k=null,ee.set(-1,0,0,0)}}},i=new function(){let S=!1,I=!1,k=null,ee=null,F=null;return{setReversed:function(J){if(I!==J){let Z=e.get("EXT_clip_control");I?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT);let te=F;F=null,this.setClear(te)}I=J},getReversed:function(){return I},setTest:function(J){J?_e(r.DEPTH_TEST):ue(r.DEPTH_TEST)},setMask:function(J){k===J||S||(r.depthMask(J),k=J)},setFunc:function(J){if(I&&(J=jg[J]),ee!==J){switch(J){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}ee=J}},setLocked:function(J){S=J},setClear:function(J){F!==J&&(I&&(J=1-J),r.clearDepth(J),F=J)},reset:function(){S=!1,k=null,ee=null,F=null,I=!1}}},n=new function(){let S=!1,I=null,k=null,ee=null,F=null,J=null,Z=null,te=null,pe=null;return{setTest:function(de){S||(de?_e(r.STENCIL_TEST):ue(r.STENCIL_TEST))},setMask:function(de){I===de||S||(r.stencilMask(de),I=de)},setFunc:function(de,Se,De){k===de&&ee===Se&&F===De||(r.stencilFunc(de,Se,De),k=de,ee=Se,F=De)},setOp:function(de,Se,De){J===de&&Z===Se&&te===De||(r.stencilOp(de,Se,De),J=de,Z=Se,te=De)},setLocked:function(de){S=de},setClear:function(de){pe!==de&&(r.clearStencil(de),pe=de)},reset:function(){S=!1,I=null,k=null,ee=null,F=null,J=null,Z=null,te=null,pe=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,p=!1,d=null,f=null,v=null,m=null,g=null,_=null,y=null,x=new Ee(0,0,0),b=0,M=!1,P=null,L=null,O=null,z=null,V=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,j=0,$=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec($)[1]),q=j>=1):$.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=j>=2);let K=null,se={},re=r.getParameter(r.SCISSOR_BOX),be=r.getParameter(r.VIEWPORT),Te=new pt().fromArray(re),ie=new pt().fromArray(be);function le(S,I,k,ee){let F=new Uint8Array(4),J=r.createTexture();r.bindTexture(S,J),r.texParameteri(S,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(S,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Z=0;Z<k;Z++)S===r.TEXTURE_3D||S===r.TEXTURE_2D_ARRAY?r.texImage3D(I,0,r.RGBA,1,1,ee,0,r.RGBA,r.UNSIGNED_BYTE,F):r.texImage2D(I+Z,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,F);return J}let ge={};function _e(S){o[S]!==!0&&(r.enable(S),o[S]=!0)}function ue(S){o[S]!==!1&&(r.disable(S),o[S]=!1)}ge[r.TEXTURE_2D]=le(r.TEXTURE_2D,r.TEXTURE_2D,1),ge[r.TEXTURE_CUBE_MAP]=le(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[r.TEXTURE_2D_ARRAY]=le(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ge[r.TEXTURE_3D]=le(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),_e(r.DEPTH_TEST),i.setFunc(3),D(!1),C(1),_e(r.CULL_FACE),N(0);let R={[jn]:r.FUNC_ADD,[Af]:r.FUNC_SUBTRACT,[Rf]:r.FUNC_REVERSE_SUBTRACT};R[103]=r.MIN,R[104]=r.MAX;let E={[Cf]:r.ZERO,[Ah]:r.ONE,[Pf]:r.SRC_COLOR,[Kl]:r.SRC_ALPHA,[Of]:r.SRC_ALPHA_SATURATE,[Df]:r.DST_COLOR,[If]:r.DST_ALPHA,[Lf]:r.ONE_MINUS_SRC_COLOR,[Ms]:r.ONE_MINUS_SRC_ALPHA,[Nf]:r.ONE_MINUS_DST_COLOR,[Uf]:r.ONE_MINUS_DST_ALPHA,[Bf]:r.CONSTANT_COLOR,[Ff]:r.ONE_MINUS_CONSTANT_COLOR,[kf]:r.CONSTANT_ALPHA,[zf]:r.ONE_MINUS_CONSTANT_ALPHA};function N(S,I,k,ee,F,J,Z,te,pe,de){if(S!==0){if(p===!1&&(_e(r.BLEND),p=!0),S===5)F=F||I,J=J||k,Z=Z||ee,I===f&&F===g||(r.blendEquationSeparate(R[I],R[F]),f=I,g=F),k===v&&ee===m&&J===_&&Z===y||(r.blendFuncSeparate(E[k],E[ee],E[J],E[Z]),v=k,m=ee,_=J,y=Z),te.equals(x)!==!1&&pe===b||(r.blendColor(te.r,te.g,te.b,pe),x.copy(te),b=pe),d=S,M=!1;else if(S!==d||de!==M){if(f===jn&&g===jn||(r.blendEquation(r.FUNC_ADD),f=jn,g=jn),de)switch(S){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}v=null,m=null,_=null,y=null,x.set(0,0,0),b=0,d=S,M=de}}else p===!0&&(ue(r.BLEND),p=!1)}function D(S){P!==S&&(S?r.frontFace(r.CW):r.frontFace(r.CCW),P=S)}function C(S){S!==0?(_e(r.CULL_FACE),S!==L&&(S===1?r.cullFace(r.BACK):S===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ue(r.CULL_FACE),L=S}function U(S,I,k){S?(_e(r.POLYGON_OFFSET_FILL),z===I&&V===k||(r.polygonOffset(I,k),z=I,V=k)):ue(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:_e,disable:ue,bindFramebuffer:function(S,I){return l[S]!==I&&(r.bindFramebuffer(S,I),l[S]=I,S===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=I),S===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(S,I){let k=h,ee=!1;if(S){k=c.get(I),k===void 0&&(k=[],c.set(I,k));let F=S.textures;if(k.length!==F.length||k[0]!==r.COLOR_ATTACHMENT0){for(let J=0,Z=F.length;J<Z;J++)k[J]=r.COLOR_ATTACHMENT0+J;k.length=F.length,ee=!0}}else k[0]!==r.BACK&&(k[0]=r.BACK,ee=!0);ee&&r.drawBuffers(k)},useProgram:function(S){return u!==S&&(r.useProgram(S),u=S,!0)},setBlending:N,setMaterial:function(S,I){S.side===2?ue(r.CULL_FACE):_e(r.CULL_FACE);let k=S.side===1;I&&(k=!k),D(k),S.blending===1&&S.transparent===!1?N(0):N(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),i.setFunc(S.depthFunc),i.setTest(S.depthTest),i.setMask(S.depthWrite),t.setMask(S.colorWrite);let ee=S.stencilWrite;n.setTest(ee),ee&&(n.setMask(S.stencilWriteMask),n.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),n.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),U(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?_e(r.SAMPLE_ALPHA_TO_COVERAGE):ue(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:D,setCullFace:C,setLineWidth:function(S){S!==O&&(q&&r.lineWidth(S),O=S)},setPolygonOffset:U,setScissorTest:function(S){S?_e(r.SCISSOR_TEST):ue(r.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=r.TEXTURE0+H-1),K!==S&&(r.activeTexture(S),K=S)},bindTexture:function(S,I,k){k===void 0&&(k=K===null?r.TEXTURE0+H-1:K);let ee=se[k];ee===void 0&&(ee={type:void 0,texture:void 0},se[k]=ee),ee.type===S&&ee.texture===I||(K!==k&&(r.activeTexture(k),K=k),r.bindTexture(S,I||ge[S]),ee.type=S,ee.texture=I)},unbindTexture:function(){let S=se[K];S!==void 0&&S.type!==void 0&&(r.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,I){let k=a.get(I);k===void 0&&(k=new WeakMap,a.set(I,k));let ee=k.get(S);ee===void 0&&(ee=r.getUniformBlockIndex(I,S.name),k.set(S,ee))},uniformBlockBinding:function(S,I){let k=a.get(I).get(S);s.get(I)!==k&&(r.uniformBlockBinding(I,k,S.__bindingPointIndex),s.set(I,k))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){Te.equals(S)===!1&&(r.scissor(S.x,S.y,S.z,S.w),Te.copy(S))},viewport:function(S){ie.equals(S)===!1&&(r.viewport(S.x,S.y,S.z,S.w),ie.copy(S))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},K=null,se={},l={},c=new WeakMap,h=[],u=null,p=!1,d=null,f=null,v=null,m=null,g=null,_=null,y=null,x=new Ee(0,0,0),b=0,M=!1,P=null,L=null,O=null,z=null,V=null,Te.set(0,0,r.canvas.width,r.canvas.height),ie.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function Cd(r,e,t,i){let n=(function(s){switch(s){case wn:case ep:return{byteLength:1,components:1};case Ts:case tp:case Fs:return{byteLength:2,components:1};case Ch:case Ph:return{byteLength:2,components:4};case Xn:case Rh:case Li:return{byteLength:4,components:1};case ip:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case np:case sp:return r*e;case ap:return r*e*2;case Lh:case Ih:return r*e/n.components*n.byteLength;case op:case Uh:return r*e*2/n.components*n.byteLength;case rp:return r*e*3/n.components*n.byteLength;case Ii:case Dh:return r*e*4/n.components*n.byteLength;case ka:case za:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Ga:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(r,16)*Math.max(e,8)/4;case ic:case rc:return Math.max(r,8)*Math.max(e,8)/2;case ac:case oc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case lc:case cc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case yc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Va:case Sc:case wc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case lp:case Tc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ec:case Ac:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qg(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,E){return d?new OffscreenCanvas(R,E):As("canvas")}function v(R,E,N){let D=1,C=ue(R);if((C.width>N||C.height>N)&&(D=N/Math.max(C.width,C.height)),D<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let U=Math.floor(D*C.width),S=Math.floor(D*C.height);u===void 0&&(u=f(U,S));let I=E?f(U,S):u;return I.width=U,I.height=S,I.getContext("2d").drawImage(R,0,0,U,S),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+U+"x"+S+")."),I}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),R}return R}function m(R){return R.generateMipmaps}function g(R){r.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(R,E,N,D,C=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let U=E;if(E===r.RED&&(N===r.FLOAT&&(U=r.R32F),N===r.HALF_FLOAT&&(U=r.R16F),N===r.UNSIGNED_BYTE&&(U=r.R8)),E===r.RED_INTEGER&&(N===r.UNSIGNED_BYTE&&(U=r.R8UI),N===r.UNSIGNED_SHORT&&(U=r.R16UI),N===r.UNSIGNED_INT&&(U=r.R32UI),N===r.BYTE&&(U=r.R8I),N===r.SHORT&&(U=r.R16I),N===r.INT&&(U=r.R32I)),E===r.RG&&(N===r.FLOAT&&(U=r.RG32F),N===r.HALF_FLOAT&&(U=r.RG16F),N===r.UNSIGNED_BYTE&&(U=r.RG8)),E===r.RG_INTEGER&&(N===r.UNSIGNED_BYTE&&(U=r.RG8UI),N===r.UNSIGNED_SHORT&&(U=r.RG16UI),N===r.UNSIGNED_INT&&(U=r.RG32UI),N===r.BYTE&&(U=r.RG8I),N===r.SHORT&&(U=r.RG16I),N===r.INT&&(U=r.RG32I)),E===r.RGB_INTEGER&&(N===r.UNSIGNED_BYTE&&(U=r.RGB8UI),N===r.UNSIGNED_SHORT&&(U=r.RGB16UI),N===r.UNSIGNED_INT&&(U=r.RGB32UI),N===r.BYTE&&(U=r.RGB8I),N===r.SHORT&&(U=r.RGB16I),N===r.INT&&(U=r.RGB32I)),E===r.RGBA_INTEGER&&(N===r.UNSIGNED_BYTE&&(U=r.RGBA8UI),N===r.UNSIGNED_SHORT&&(U=r.RGBA16UI),N===r.UNSIGNED_INT&&(U=r.RGBA32UI),N===r.BYTE&&(U=r.RGBA8I),N===r.SHORT&&(U=r.RGBA16I),N===r.INT&&(U=r.RGBA32I)),E===r.RGB&&N===r.UNSIGNED_INT_5_9_9_9_REV&&(U=r.RGB9_E5),E===r.RGBA){let S=C?Lo:Ze.getTransfer(D);N===r.FLOAT&&(U=r.RGBA32F),N===r.HALF_FLOAT&&(U=r.RGBA16F),N===r.UNSIGNED_BYTE&&(U=S===it?r.SRGB8_ALPHA8:r.RGBA8),N===r.UNSIGNED_SHORT_4_4_4_4&&(U=r.RGBA4),N===r.UNSIGNED_SHORT_5_5_5_1&&(U=r.RGB5_A1)}return U!==r.R16F&&U!==r.R32F&&U!==r.RG16F&&U!==r.RG32F&&U!==r.RGBA16F&&U!==r.RGBA32F||e.get("EXT_color_buffer_float"),U}function x(R,E){let N;return R?E===null||E===Xn||E===Nr?N=r.DEPTH24_STENCIL8:E===Li?N=r.DEPTH32F_STENCIL8:E===Ts&&(N=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Xn||E===Nr?N=r.DEPTH_COMPONENT24:E===Li?N=r.DEPTH_COMPONENT32F:E===Ts&&(N=r.DEPTH_COMPONENT16),N}function b(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ui&&R.minFilter!==Ki?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function M(R){let E=R.target;E.removeEventListener("dispose",M),(function(N){let D=i.get(N);if(D.__webglInit===void 0)return;let C=N.source,U=p.get(C);if(U){let S=U[D.__cacheKey];S.usedTimes--,S.usedTimes===0&&L(N),Object.keys(U).length===0&&p.delete(C)}i.remove(N)})(E),E.isVideoTexture&&h.delete(E)}function P(R){let E=R.target;E.removeEventListener("dispose",P),(function(N){let D=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(D.__webglFramebuffer[U]))for(let S=0;S<D.__webglFramebuffer[U].length;S++)r.deleteFramebuffer(D.__webglFramebuffer[U][S]);else r.deleteFramebuffer(D.__webglFramebuffer[U]);D.__webglDepthbuffer&&r.deleteRenderbuffer(D.__webglDepthbuffer[U])}else{if(Array.isArray(D.__webglFramebuffer))for(let U=0;U<D.__webglFramebuffer.length;U++)r.deleteFramebuffer(D.__webglFramebuffer[U]);else r.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&r.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&r.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let U=0;U<D.__webglColorRenderbuffer.length;U++)D.__webglColorRenderbuffer[U]&&r.deleteRenderbuffer(D.__webglColorRenderbuffer[U]);D.__webglDepthRenderbuffer&&r.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let C=N.textures;for(let U=0,S=C.length;U<S;U++){let I=i.get(C[U]);I.__webglTexture&&(r.deleteTexture(I.__webglTexture),a.memory.textures--),i.remove(C[U])}i.remove(N)})(E)}function L(R){let E=i.get(R);r.deleteTexture(E.__webglTexture);let N=R.source;delete p.get(N)[E.__cacheKey],a.memory.textures--}let O=0;function z(R,E){let N=i.get(R);if(R.isVideoTexture&&(function(D){let C=a.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())})(R),R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){let D=R.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(D.complete!==!1)return void K(N,R,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,N.__webglTexture,r.TEXTURE0+E)}let V={[Ss]:r.REPEAT,[ws]:r.CLAMP_TO_EDGE,[tc]:r.MIRRORED_REPEAT},H={[Ui]:r.NEAREST,[Zf]:r.NEAREST_MIPMAP_NEAREST,[oa]:r.NEAREST_MIPMAP_LINEAR,[Ki]:r.LINEAR,[_s]:r.LINEAR_MIPMAP_NEAREST,[Mn]:r.LINEAR_MIPMAP_LINEAR},q={[Qf]:r.NEVER,[am]:r.ALWAYS,[em]:r.LESS,[im]:r.LEQUAL,[tm]:r.EQUAL,[sm]:r.GEQUAL,[nm]:r.GREATER,[rm]:r.NOTEQUAL};function j(R,E){if(E.type!==Li||e.has("OES_texture_float_linear")!==!1||E.magFilter!==Ki&&E.magFilter!==_s&&E.magFilter!==oa&&E.magFilter!==Mn&&E.minFilter!==Ki&&E.minFilter!==_s&&E.minFilter!==oa&&E.minFilter!==Mn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,V[E.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,V[E.wrapT]),R!==r.TEXTURE_3D&&R!==r.TEXTURE_2D_ARRAY||r.texParameteri(R,r.TEXTURE_WRAP_R,V[E.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,H[E.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,H[E.minFilter]),E.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,q[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ui||E.minFilter!==oa&&E.minFilter!==Mn||E.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function $(R,E){let N=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",M));let D=E.source,C=p.get(D);C===void 0&&(C={},p.set(D,C));let U=(function(S){let I=[];return I.push(S.wrapS),I.push(S.wrapT),I.push(S.wrapR||0),I.push(S.magFilter),I.push(S.minFilter),I.push(S.anisotropy),I.push(S.internalFormat),I.push(S.format),I.push(S.type),I.push(S.generateMipmaps),I.push(S.premultiplyAlpha),I.push(S.flipY),I.push(S.unpackAlignment),I.push(S.colorSpace),I.join()})(E);if(U!==R.__cacheKey){C[U]===void 0&&(C[U]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,N=!0),C[U].usedTimes++;let S=C[R.__cacheKey];S!==void 0&&(C[R.__cacheKey].usedTimes--,S.usedTimes===0&&L(E)),R.__cacheKey=U,R.__webglTexture=C[U].texture}return N}function K(R,E,N){let D=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(D=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(D=r.TEXTURE_3D);let C=$(R,E),U=E.source;t.bindTexture(D,R.__webglTexture,r.TEXTURE0+N);let S=i.get(U);if(U.version!==S.__version||C===!0){t.activeTexture(r.TEXTURE0+N);let I=Ze.getPrimaries(Ze.workingColorSpace),k=E.colorSpace===_n?null:Ze.getPrimaries(E.colorSpace),ee=E.colorSpace===_n||I===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let F=v(E.image,!1,n.maxTextureSize);F=_e(E,F);let J=s.convert(E.format,E.colorSpace),Z=s.convert(E.type),te,pe=y(E.internalFormat,J,Z,E.colorSpace,E.isVideoTexture);j(D,E);let de=E.mipmaps,Se=E.isVideoTexture!==!0,De=S.__version===void 0||C===!0,Ye=U.dataReady,Ge=b(E,F);if(E.isDepthTexture)pe=x(E.format===Or,E.type),De&&(Se?t.texStorage2D(r.TEXTURE_2D,1,pe,F.width,F.height):t.texImage2D(r.TEXTURE_2D,0,pe,F.width,F.height,0,J,Z,null));else if(E.isDataTexture)if(de.length>0){Se&&De&&t.texStorage2D(r.TEXTURE_2D,Ge,pe,de[0].width,de[0].height);for(let we=0,et=de.length;we<et;we++)te=de[we],Se?Ye&&t.texSubImage2D(r.TEXTURE_2D,we,0,0,te.width,te.height,J,Z,te.data):t.texImage2D(r.TEXTURE_2D,we,pe,te.width,te.height,0,J,Z,te.data);E.generateMipmaps=!1}else Se?(De&&t.texStorage2D(r.TEXTURE_2D,Ge,pe,F.width,F.height),Ye&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,F.width,F.height,J,Z,F.data)):t.texImage2D(r.TEXTURE_2D,0,pe,F.width,F.height,0,J,Z,F.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&De&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ge,pe,de[0].width,de[0].height,F.depth);for(let we=0,et=de.length;we<et;we++)if(te=de[we],E.format!==Ii)if(J!==null)if(Se){if(Ye)if(E.layerUpdates.size>0){let ot=Cd(te.width,te.height,E.format,E.type);for(let gt of E.layerUpdates){let xe=te.data.subarray(gt*ot/te.data.BYTES_PER_ELEMENT,(gt+1)*ot/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,gt,te.width,te.height,1,J,xe)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,te.width,te.height,F.depth,J,te.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,we,pe,te.width,te.height,F.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ye&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,te.width,te.height,F.depth,J,Z,te.data):t.texImage3D(r.TEXTURE_2D_ARRAY,we,pe,te.width,te.height,F.depth,0,J,Z,te.data)}else{Se&&De&&t.texStorage2D(r.TEXTURE_2D,Ge,pe,de[0].width,de[0].height);for(let we=0,et=de.length;we<et;we++)te=de[we],E.format!==Ii?J!==null?Se?Ye&&t.compressedTexSubImage2D(r.TEXTURE_2D,we,0,0,te.width,te.height,J,te.data):t.compressedTexImage2D(r.TEXTURE_2D,we,pe,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ye&&t.texSubImage2D(r.TEXTURE_2D,we,0,0,te.width,te.height,J,Z,te.data):t.texImage2D(r.TEXTURE_2D,we,pe,te.width,te.height,0,J,Z,te.data)}else if(E.isDataArrayTexture)if(Se){if(De&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ge,pe,F.width,F.height,F.depth),Ye)if(E.layerUpdates.size>0){let we=Cd(F.width,F.height,E.format,E.type);for(let et of E.layerUpdates){let ot=F.data.subarray(et*we/F.data.BYTES_PER_ELEMENT,(et+1)*we/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,F.width,F.height,1,J,Z,ot)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,J,Z,F.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,pe,F.width,F.height,F.depth,0,J,Z,F.data);else if(E.isData3DTexture)Se?(De&&t.texStorage3D(r.TEXTURE_3D,Ge,pe,F.width,F.height,F.depth),Ye&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,J,Z,F.data)):t.texImage3D(r.TEXTURE_3D,0,pe,F.width,F.height,F.depth,0,J,Z,F.data);else if(E.isFramebufferTexture){if(De)if(Se)t.texStorage2D(r.TEXTURE_2D,Ge,pe,F.width,F.height);else{let we=F.width,et=F.height;for(let ot=0;ot<Ge;ot++)t.texImage2D(r.TEXTURE_2D,ot,pe,we,et,0,J,Z,null),we>>=1,et>>=1}}else if(de.length>0){if(Se&&De){let we=ue(de[0]);t.texStorage2D(r.TEXTURE_2D,Ge,pe,we.width,we.height)}for(let we=0,et=de.length;we<et;we++)te=de[we],Se?Ye&&t.texSubImage2D(r.TEXTURE_2D,we,0,0,J,Z,te):t.texImage2D(r.TEXTURE_2D,we,pe,J,Z,te);E.generateMipmaps=!1}else if(Se){if(De){let we=ue(F);t.texStorage2D(r.TEXTURE_2D,Ge,pe,we.width,we.height)}Ye&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,J,Z,F)}else t.texImage2D(r.TEXTURE_2D,0,pe,J,Z,F);m(E)&&g(D),S.__version=U.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function se(R,E,N,D,C,U){let S=s.convert(N.format,N.colorSpace),I=s.convert(N.type),k=y(N.internalFormat,S,I,N.colorSpace),ee=i.get(E),F=i.get(N);if(F.__renderTarget=E,!ee.__hasExternalTextures){let J=Math.max(1,E.width>>U),Z=Math.max(1,E.height>>U);C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY?t.texImage3D(C,U,k,J,Z,E.depth,0,S,I,null):t.texImage2D(C,U,k,J,Z,0,S,I,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),ge(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,D,C,F.__webglTexture,0,le(E)):(C===r.TEXTURE_2D||C>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&C<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,D,C,F.__webglTexture,U),t.bindFramebuffer(r.FRAMEBUFFER,null)}function re(R,E,N){if(r.bindRenderbuffer(r.RENDERBUFFER,R),E.depthBuffer){let D=E.depthTexture,C=D&&D.isDepthTexture?D.type:null,U=x(E.stencilBuffer,C),S=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,I=le(E);ge(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,I,U,E.width,E.height):N?r.renderbufferStorageMultisample(r.RENDERBUFFER,I,U,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,U,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,S,r.RENDERBUFFER,R)}else{let D=E.textures;for(let C=0;C<D.length;C++){let U=D[C],S=s.convert(U.format,U.colorSpace),I=s.convert(U.type),k=y(U.internalFormat,S,I,U.colorSpace),ee=le(E);N&&ge(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,k,E.width,E.height):ge(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee,k,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,k,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function be(R){let E=i.get(R),N=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let D=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),D){let C=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,D.removeEventListener("dispose",C)};D.addEventListener("dispose",C),E.__depthDisposeCallback=C}E.__boundDepthTexture=D}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");(function(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!C.depthTexture||!C.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=i.get(C.depthTexture);U.__renderTarget=C,U.__webglTexture&&C.depthTexture.image.width===C.width&&C.depthTexture.image.height===C.height||(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),z(C.depthTexture,0);let S=U.__webglTexture,I=le(C);if(C.depthTexture.format===Es)ge(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,S,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,S,0);else{if(C.depthTexture.format!==Or)throw new Error("Unknown depthTexture format");ge(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,S,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,S,0)}})(E.__webglFramebuffer,R)}else if(N){E.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[D]),E.__webglDepthbuffer[D]===void 0)E.__webglDepthbuffer[D]=r.createRenderbuffer(),re(E.__webglDepthbuffer[D],R,!1);else{let C=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=E.__webglDepthbuffer[D];r.bindRenderbuffer(r.RENDERBUFFER,U),r.framebufferRenderbuffer(r.FRAMEBUFFER,C,r.RENDERBUFFER,U)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),re(E.__webglDepthbuffer,R,!1);else{let D=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,D,r.RENDERBUFFER,C)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Te=[],ie=[];function le(R){return Math.min(n.maxSamples,R.samples)}function ge(R){let E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function _e(R,E){let N=R.colorSpace,D=R.format,C=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||N!==$r&&N!==_n&&(Ze.getTransfer(N)===it?D===Ii&&C===wn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),E}function ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=function(){let R=O;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),O+=1,R},this.resetTextureUnits=function(){O=0},this.setTexture2D=z,this.setTexture2DArray=function(R,E){let N=i.get(R);R.version>0&&N.__version!==R.version?K(N,R,E):t.bindTexture(r.TEXTURE_2D_ARRAY,N.__webglTexture,r.TEXTURE0+E)},this.setTexture3D=function(R,E){let N=i.get(R);R.version>0&&N.__version!==R.version?K(N,R,E):t.bindTexture(r.TEXTURE_3D,N.__webglTexture,r.TEXTURE0+E)},this.setTextureCube=function(R,E){let N=i.get(R);R.version>0&&N.__version!==R.version?(function(D,C,U){if(C.image.length!==6)return;let S=$(D,C),I=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+U);let k=i.get(I);if(I.version!==k.__version||S===!0){t.activeTexture(r.TEXTURE0+U);let ee=Ze.getPrimaries(Ze.workingColorSpace),F=C.colorSpace===_n?null:Ze.getPrimaries(C.colorSpace),J=C.colorSpace===_n||ee===F?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let Z=C.isCompressedTexture||C.image[0].isCompressedTexture,te=C.image[0]&&C.image[0].isDataTexture,pe=[];for(let xe=0;xe<6;xe++)pe[xe]=Z||te?te?C.image[xe].image:C.image[xe]:v(C.image[xe],!0,n.maxCubemapSize),pe[xe]=_e(C,pe[xe]);let de=pe[0],Se=s.convert(C.format,C.colorSpace),De=s.convert(C.type),Ye=y(C.internalFormat,Se,De,C.colorSpace),Ge=C.isVideoTexture!==!0,we=k.__version===void 0||S===!0,et=I.dataReady,ot,gt=b(C,de);if(j(r.TEXTURE_CUBE_MAP,C),Z){Ge&&we&&t.texStorage2D(r.TEXTURE_CUBE_MAP,gt,Ye,de.width,de.height);for(let xe=0;xe<6;xe++){ot=pe[xe].mipmaps;for(let We=0;We<ot.length;We++){let st=ot[We];C.format!==Ii?Se!==null?Ge?et&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,st.width,st.height,Se,st.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,Ye,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?et&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,st.width,st.height,Se,De,st.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,Ye,st.width,st.height,0,Se,De,st.data)}}}else{if(ot=C.mipmaps,Ge&&we){ot.length>0&&gt++;let xe=ue(pe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,gt,Ye,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(te){Ge?et&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,pe[xe].width,pe[xe].height,Se,De,pe[xe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ye,pe[xe].width,pe[xe].height,0,Se,De,pe[xe].data);for(let We=0;We<ot.length;We++){let st=ot[We].image[xe].image;Ge?et&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,st.width,st.height,Se,De,st.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,Ye,st.width,st.height,0,Se,De,st.data)}}else{Ge?et&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Se,De,pe[xe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ye,Se,De,pe[xe]);for(let We=0;We<ot.length;We++){let st=ot[We];Ge?et&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,Se,De,st.image[xe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,Ye,Se,De,st.image[xe])}}}m(C)&&g(r.TEXTURE_CUBE_MAP),k.__version=I.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version})(N,R,E):t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+E)},this.rebindTextures=function(R,E,N){let D=i.get(R);E!==void 0&&se(D.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),N!==void 0&&be(R)},this.setupRenderTarget=function(R){let E=R.texture,N=i.get(R),D=i.get(E);R.addEventListener("dispose",P);let C=R.textures,U=R.isWebGLCubeRenderTarget===!0,S=C.length>1;if(S||(D.__webglTexture===void 0&&(D.__webglTexture=r.createTexture()),D.__version=E.version,a.memory.textures++),U){N.__webglFramebuffer=[];for(let I=0;I<6;I++)if(E.mipmaps&&E.mipmaps.length>0){N.__webglFramebuffer[I]=[];for(let k=0;k<E.mipmaps.length;k++)N.__webglFramebuffer[I][k]=r.createFramebuffer()}else N.__webglFramebuffer[I]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){N.__webglFramebuffer=[];for(let I=0;I<E.mipmaps.length;I++)N.__webglFramebuffer[I]=r.createFramebuffer()}else N.__webglFramebuffer=r.createFramebuffer();if(S)for(let I=0,k=C.length;I<k;I++){let ee=i.get(C[I]);ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&ge(R)===!1){N.__webglMultisampledFramebuffer=r.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let I=0;I<C.length;I++){let k=C[I];N.__webglColorRenderbuffer[I]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,N.__webglColorRenderbuffer[I]);let ee=s.convert(k.format,k.colorSpace),F=s.convert(k.type),J=y(k.internalFormat,ee,F,k.colorSpace,R.isXRRenderTarget===!0),Z=le(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,J,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+I,r.RENDERBUFFER,N.__webglColorRenderbuffer[I])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(N.__webglDepthRenderbuffer=r.createRenderbuffer(),re(N.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(U){t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture),j(r.TEXTURE_CUBE_MAP,E);for(let I=0;I<6;I++)if(E.mipmaps&&E.mipmaps.length>0)for(let k=0;k<E.mipmaps.length;k++)se(N.__webglFramebuffer[I][k],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,k);else se(N.__webglFramebuffer[I],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(E)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(S){for(let I=0,k=C.length;I<k;I++){let ee=C[I],F=i.get(ee);t.bindTexture(r.TEXTURE_2D,F.__webglTexture),j(r.TEXTURE_2D,ee),se(N.__webglFramebuffer,R,ee,r.COLOR_ATTACHMENT0+I,r.TEXTURE_2D,0),m(ee)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let I=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(I,D.__webglTexture),j(I,E),E.mipmaps&&E.mipmaps.length>0)for(let k=0;k<E.mipmaps.length;k++)se(N.__webglFramebuffer[k],R,E,r.COLOR_ATTACHMENT0,I,k);else se(N.__webglFramebuffer,R,E,r.COLOR_ATTACHMENT0,I,0);m(E)&&g(I),t.unbindTexture()}R.depthBuffer&&be(R)},this.updateRenderTargetMipmap=function(R){let E=R.textures;for(let N=0,D=E.length;N<D;N++){let C=E[N];if(m(C)){let U=_(R),S=i.get(C).__webglTexture;t.bindTexture(U,S),g(U),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(ge(R)===!1){let E=R.textures,N=R.width,D=R.height,C=r.COLOR_BUFFER_BIT,U=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,S=i.get(R),I=E.length>1;if(I)for(let k=0;k<E.length;k++)t.bindFramebuffer(r.FRAMEBUFFER,S.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,S.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,S.__webglFramebuffer);for(let k=0;k<E.length;k++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(C|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(C|=r.STENCIL_BUFFER_BIT)),I){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,S.__webglColorRenderbuffer[k]);let ee=i.get(E[k]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ee,0)}r.blitFramebuffer(0,0,N,D,0,0,N,D,C,r.NEAREST),l===!0&&(Te.length=0,ie.length=0,Te.push(r.COLOR_ATTACHMENT0+k),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Te.push(U),ie.push(U),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ie)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),I)for(let k=0;k<E.length;k++){t.bindFramebuffer(r.FRAMEBUFFER,S.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,S.__webglColorRenderbuffer[k]);let ee=i.get(E[k]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,ee,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,S.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let E=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ge}function Yg(r,e){return{convert:function(t,i=""){let n,s=Ze.getTransfer(i);if(t===wn)return r.UNSIGNED_BYTE;if(t===Ch)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Ph)return r.UNSIGNED_SHORT_5_5_5_1;if(t===ip)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===ep)return r.BYTE;if(t===tp)return r.SHORT;if(t===Ts)return r.UNSIGNED_SHORT;if(t===Rh)return r.INT;if(t===Xn)return r.UNSIGNED_INT;if(t===Li)return r.FLOAT;if(t===Fs)return r.HALF_FLOAT;if(t===np)return r.ALPHA;if(t===rp)return r.RGB;if(t===Ii)return r.RGBA;if(t===sp)return r.LUMINANCE;if(t===ap)return r.LUMINANCE_ALPHA;if(t===Es)return r.DEPTH_COMPONENT;if(t===Or)return r.DEPTH_STENCIL;if(t===Lh)return r.RED;if(t===Ih)return r.RED_INTEGER;if(t===op)return r.RG;if(t===Uh)return r.RG_INTEGER;if(t===Dh)return r.RGBA_INTEGER;if(t===ka||t===za||t===Ha||t===Ga)if(s===it){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===ka)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===za)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ha)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ga)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===ka)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===za)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ha)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ga)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===ic||t===nc||t===rc||t===sc){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===ic)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===nc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===rc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===sc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===ac||t===oc||t===lc){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===ac||t===oc)return s===it?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===lc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===cc||t===hc||t===uc||t===dc||t===pc||t===fc||t===mc||t===gc||t===vc||t===_c||t===yc||t===xc||t===bc||t===Mc){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===cc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===hc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===uc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===dc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===pc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===fc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===mc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===gc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===vc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===_c)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===yc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===xc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===bc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Mc)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Va||t===Sc||t===wc){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===Va)return s===it?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Sc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===wc)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===lp||t===Tc||t===Ec||t===Ac){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===Va)return n.COMPRESSED_RED_RGTC1_EXT;if(t===Tc)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Ec)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ac)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Nr?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Wc=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pt=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$g={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,f=.005;c.inputState.pinching&&p>d+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new Zt;e.properties.get(n).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new St({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends en{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,f=null,v=new jc,m=t.getContextAttributes(),g=null,_=null,y=[],x=[],b=new ae,M=null,P=new $t;P.viewport=new pt;let L=new $t;L.viewport=new pt;let O=[P,L],z=new Wc,V=null,H=null;function q(ie){let le=x.indexOf(ie.inputSource);if(le===-1)return;let ge=y[le];ge!==void 0&&(ge.update(ie.inputSource,ie.frame,c||a),ge.dispatchEvent({type:ie.type,data:ie.inputSource}))}function j(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",j),n.removeEventListener("inputsourceschange",$);for(let ie=0;ie<y.length;ie++){let le=x[ie];le!==null&&(x[ie]=null,y[ie].disconnect(le))}V=null,H=null,v.reset(),e.setRenderTarget(g),d=null,p=null,u=null,n=null,_=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}function $(ie){for(let le=0;le<ie.removed.length;le++){let ge=ie.removed[le],_e=x.indexOf(ge);_e>=0&&(x[_e]=null,y[_e].disconnect(ge))}for(let le=0;le<ie.added.length;le++){let ge=ie.added[le],_e=x.indexOf(ge);if(_e===-1){for(let R=0;R<y.length;R++){if(R>=x.length){x.push(ge),_e=R;break}if(x[R]===null){x[R]=ge,_e=R;break}}if(_e===-1)break}let ue=y[_e];ue&&ue.connect(ge)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let le=y[ie];return le===void 0&&(le=new ys,y[ie]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ie){let le=y[ie];return le===void 0&&(le=new ys,y[ie]=le),le.getGripSpace()},this.getHand=function(ie){let le=y[ie];return le===void 0&&(le=new ys,y[ie]=le),le.getHandSpace()},this.setFramebufferScaleFactor=function(ie){s=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(ie){if(n=ie,n!==null){if(g=e.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",j),n.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),n.renderState.layers===void 0){let le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,t,le),n.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new tn(d.framebufferWidth,d.framebufferHeight,{format:Ii,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let le=null,ge=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?Or:Es,ge=m.stencil?Nr:Xn);let ue={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};u=new XRWebGLBinding(n,t),p=u.createProjectionLayer(ue),n.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new tn(p.textureWidth,p.textureHeight,{format:Ii,type:wn,depthTexture:new io(p.textureWidth,p.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Te.setContext(n),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let K=new T,se=new T;function re(ie,le){le===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(le.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(n===null)return;let le=ie.near,ge=ie.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),z.near=L.near=P.near=le,z.far=L.far=P.far=ge,V===z.near&&H===z.far||(n.updateRenderState({depthNear:z.near,depthFar:z.far}),V=z.near,H=z.far),P.layers.mask=2|ie.layers.mask,L.layers.mask=4|ie.layers.mask,z.layers.mask=P.layers.mask|L.layers.mask;let _e=ie.parent,ue=z.cameras;re(z,_e);for(let R=0;R<ue.length;R++)re(ue[R],_e);ue.length===2?(function(R,E,N){K.setFromMatrixPosition(E.matrixWorld),se.setFromMatrixPosition(N.matrixWorld);let D=K.distanceTo(se),C=E.projectionMatrix.elements,U=N.projectionMatrix.elements,S=C[14]/(C[10]-1),I=C[14]/(C[10]+1),k=(C[9]+1)/C[5],ee=(C[9]-1)/C[5],F=(C[8]-1)/C[0],J=(U[8]+1)/U[0],Z=S*F,te=S*J,pe=D/(-F+J),de=pe*-F;if(E.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(de),R.translateZ(pe),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),C[10]===-1)R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse);else{let Se=S+pe,De=I+pe,Ye=Z-de,Ge=te+(D-de),we=k*I/De*Se,et=ee*I/De*Se;R.projectionMatrix.makePerspective(Ye,Ge,we,et,Se,De),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}})(z,P,L):z.projectionMatrix.copy(P.projectionMatrix),(function(R,E,N){N===null?R.matrix.copy(E.matrixWorld):(R.matrix.copy(N.matrixWorld),R.matrix.invert(),R.matrix.multiply(E.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=2*Pc*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)})(ie,z,_e)},this.getCamera=function(){return z},this.getFoveation=function(){if(p!==null||d!==null)return l},this.setFoveation=function(ie){l=ie,p!==null&&(p.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)};let be=null,Te=new fp;Te.setAnimationLoop((function(ie,le){if(h=le.getViewerPose(c||a),f=le,h!==null){let ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let _e=!1;ge.length!==z.cameras.length&&(z.cameras.length=0,_e=!0);for(let R=0;R<ge.length;R++){let E=ge[R],N=null;if(d!==null)N=d.getViewport(E);else{let C=u.getViewSubImage(p,E);N=C.viewport,R===0&&(e.setRenderTargetTextures(_,C.colorTexture,p.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(_))}let D=O[R];D===void 0&&(D=new $t,D.layers.enable(R),D.viewport=new pt,O[R]=D),D.matrix.fromArray(E.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(E.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(N.x,N.y,N.width,N.height),R===0&&(z.matrix.copy(D.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),_e===!0&&z.cameras.push(D)}let ue=n.enabledFeatures;if(ue&&ue.includes("depth-sensing")){let R=u.getDepthInformation(ge[0]);R&&R.isValid&&R.texture&&v.init(e,R,n.renderState)}}for(let ge=0;ge<y.length;ge++){let _e=x[ge],ue=y[ge];_e!==null&&ue!==void 0&&ue.update(_e,le,c||a)}be&&be(ie,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),f=null})),this.setAnimationLoop=function(ie){be=ie},this.dispose=function(){}}},Vn=new Lt,Zg=new me;function Jg(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===1&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===1&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(n.envMap.value=o,Vn.copy(l),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),n.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(Vn)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,pp(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,u,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*p,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Kg(r,e,t,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,p,d,f){let v=u.value,m=p+"_"+d;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=f[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return f[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=48,p.storage=48):u.isMatrix4?(p.boundary=64,p.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),p}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=a.indexOf(p.__bindingPointIndex);a.splice(d,1),r.deleteBuffer(n[p.id]),delete n[p.id],delete s[p.id]}return{bind:function(u,p){let d=p.program;i.uniformBlockBinding(u,d)},update:function(u,p){let d=n[u.id];d===void 0&&((function(m){let g=m.uniforms,_=0,y=16;for(let b=0,M=g.length;b<M;b++){let P=Array.isArray(g[b])?g[b]:[g[b]];for(let L=0,O=P.length;L<O;L++){let z=P[L],V=Array.isArray(z.value)?z.value:[z.value];for(let H=0,q=V.length;H<q;H++){let j=c(V[H]),$=_%y,K=$%j.boundary,se=$+K;_+=K,se!==0&&y-se<j.storage&&(_+=y-se),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=j.storage}}}let x=_%y;x>0&&(_+=y-x),m.__size=_,m.__cache={}})(u),d=(function(m){let g=(function(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let _=r.createBuffer(),y=m.__size,x=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,y,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,_),_})(u),n[u.id]=d,u.addEventListener("dispose",h));let f=p.program;i.updateUBOMapping(u,f);let v=e.render.frame;s[u.id]!==v&&((function(m){let g=n[m.id],_=m.uniforms,y=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let x=0,b=_.length;x<b;x++){let M=Array.isArray(_[x])?_[x]:[_[x]];for(let P=0,L=M.length;P<L;P++){let O=M[P];if(l(O,x,P,y)===!0){let z=O.__offset,V=Array.isArray(O.value)?O.value:[O.value],H=0;for(let q=0;q<V.length;q++){let j=V[q],$=c(j);typeof j=="number"||typeof j=="boolean"?(O.__data[0]=j,r.bufferSubData(r.UNIFORM_BUFFER,z+H,O.__data)):j.isMatrix3?(O.__data[0]=j.elements[0],O.__data[1]=j.elements[1],O.__data[2]=j.elements[2],O.__data[3]=0,O.__data[4]=j.elements[3],O.__data[5]=j.elements[4],O.__data[6]=j.elements[5],O.__data[7]=0,O.__data[8]=j.elements[6],O.__data[9]=j.elements[7],O.__data[10]=j.elements[8],O.__data[11]=0):(j.toArray(O.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,O.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);a=[],n={},s={}}}}var no=class{constructor(e={}){let{canvas:t=lm(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e,d;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let f=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this.toneMapping=0,this.toneMappingExposure=1;let x=this,b=!1,M=0,P=0,L=null,O=-1,z=null,V=new pt,H=new pt,q=null,j=new Ee(0),$=0,K=t.width,se=t.height,re=1,be=null,Te=null,ie=new pt(0,0,K,se),le=new pt(0,0,K,se),ge=!1,_e=new Tn,ue=!1,R=!1,E=new me,N=new me,D=new T,C=new pt,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function I(){return L===null?re:1}let k,ee,F,J,Z,te,pe,de,Se,De,Ye,Ge,we,et,ot,gt,xe,We,st,dr,ra,wi,ki,Dn,G=i;function as(w,W){return t.getContext(w,W)}try{let w={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Mu,!1),t.addEventListener("webglcontextrestored",Su,!1),t.addEventListener("webglcontextcreationerror",wu,!1),G===null){let W="webgl2";if(G=as(W,w),G===null)throw as(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function bu(){k=new Um(G),k.init(),wi=new Yg(G,k),ee=new Cm(G,k,e,wi),F=new Xg(G,k),ee.reverseDepthBuffer&&p&&F.buffers.depth.setReversed(!0),J=new Om(G),Z=new Og,te=new qg(G,k,F,Z,ee,wi,J),pe=new Lm(x),de=new Im(x),Se=new wm(G),ki=new Am(G,Se),De=new Dm(G,Se,J,ki),Ye=new Fm(G,De,Se,J),st=new Bm(G,ee,te),gt=new Pm(Z),Ge=new Ng(x,pe,de,k,ee,ki,gt),we=new Jg(x,Z),et=new Fg,ot=new Vg(k),We=new Em(x,pe,de,F,Ye,d,l),xe=new Wg(x,Ye,ee),Dn=new Kg(G,J,ee,F),dr=new Rm(G,k,J),ra=new Nm(G,k,J),J.programs=Ge.programs,x.capabilities=ee,x.extensions=k,x.properties=Z,x.renderLists=et,x.shadowMap=xe,x.state=F,x.info=J}bu();let Nt=new Xc(x,G);function Mu(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Su(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=J.autoReset,W=xe.enabled,Y=xe.autoUpdate,Q=xe.needsUpdate,X=xe.type;bu(),J.autoReset=w,xe.enabled=W,xe.autoUpdate=Y,xe.needsUpdate=Q,xe.type=X}function wu(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Tu(w){let W=w.target;W.removeEventListener("dispose",Tu),(function(Y){(function(Q){let X=Z.get(Q).programs;X!==void 0&&(X.forEach((function(oe){Ge.releaseProgram(oe)})),Q.isShaderMaterial&&Ge.releaseShaderCache(Q))})(Y),Z.remove(Y)})(W)}function Eu(w,W,Y){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,aa(w,W,Y),w.side=0,w.needsUpdate=!0,aa(w,W,Y),w.side=2):aa(w,W,Y)}this.xr=Nt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=k.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=k.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(w){w!==void 0&&(re=w,this.setSize(K,se,!1))},this.getSize=function(w){return w.set(K,se)},this.setSize=function(w,W,Y=!0){Nt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(K=w,se=W,t.width=Math.floor(w*re),t.height=Math.floor(W*re),Y===!0&&(t.style.width=w+"px",t.style.height=W+"px"),this.setViewport(0,0,w,W))},this.getDrawingBufferSize=function(w){return w.set(K*re,se*re).floor()},this.setDrawingBufferSize=function(w,W,Y){K=w,se=W,re=Y,t.width=Math.floor(w*Y),t.height=Math.floor(W*Y),this.setViewport(0,0,w,W)},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(ie)},this.setViewport=function(w,W,Y,Q){w.isVector4?ie.set(w.x,w.y,w.z,w.w):ie.set(w,W,Y,Q),F.viewport(V.copy(ie).multiplyScalar(re).round())},this.getScissor=function(w){return w.copy(le)},this.setScissor=function(w,W,Y,Q){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,W,Y,Q),F.scissor(H.copy(le).multiplyScalar(re).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(w){F.setScissorTest(ge=w)},this.setOpaqueSort=function(w){be=w},this.setTransparentSort=function(w){Te=w},this.getClearColor=function(w){return w.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(w=!0,W=!0,Y=!0){let Q=0;if(w){let X=!1;if(L!==null){let oe=L.texture.format;X=oe===Dh||oe===Uh||oe===Ih}if(X){let oe=L.texture.type,fe=oe===wn||oe===Xn||oe===Ts||oe===Nr||oe===Ch||oe===Ph,Me=We.getClearColor(),Re=We.getClearAlpha(),Be=Me.r,ke=Me.g,Ce=Me.b;fe?(f[0]=Be,f[1]=ke,f[2]=Ce,f[3]=Re,G.clearBufferuiv(G.COLOR,0,f)):(v[0]=Be,v[1]=ke,v[2]=Ce,v[3]=Re,G.clearBufferiv(G.COLOR,0,v))}else Q|=G.COLOR_BUFFER_BIT}W&&(Q|=G.DEPTH_BUFFER_BIT),Y&&(Q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Mu,!1),t.removeEventListener("webglcontextrestored",Su,!1),t.removeEventListener("webglcontextcreationerror",wu,!1),et.dispose(),ot.dispose(),Z.dispose(),pe.dispose(),de.dispose(),Ye.dispose(),ki.dispose(),Dn.dispose(),Ge.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Au),Nt.removeEventListener("sessionend",Ru),Nn.stop()},this.renderBufferDirect=function(w,W,Y,Q,X,oe){W===null&&(W=U);let fe=X.isMesh&&X.matrixWorld.determinant()<0,Me=(function(qe,Xt,Bt,He,Ne){Xt.isScene!==!0&&(Xt=U),te.resetTextureUnits();let Ti=Xt.fog,hl=He.isMeshStandardMaterial?Xt.environment:null,os=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:$r,pr=(He.isMeshStandardMaterial?de:pe).get(He.envMap||hl),ul=He.vertexColors===!0&&!!Bt.attributes.color&&Bt.attributes.color.itemSize===4,dl=!!Bt.attributes.tangent&&(!!He.normalMap||He.anisotropy>0),pl=!!Bt.morphAttributes.position,hn=!!Bt.morphAttributes.normal,wf=!!Bt.morphAttributes.color,Du=0;He.toneMapped&&(L!==null&&L.isXRRenderTarget!==!0||(Du=x.toneMapping));let Nu=Bt.morphAttributes.position||Bt.morphAttributes.normal||Bt.morphAttributes.color,Tf=Nu!==void 0?Nu.length:0,je=Z.get(He),Ef=g.state.lights;if(ue===!0&&(R===!0||qe!==z)){let di=qe===z&&He.id===O;gt.setState(He,qe,di)}let Ei=!1;He.version===je.__version?je.needsLights&&je.lightsStateVersion!==Ef.state.version||je.outputColorSpace!==os||Ne.isBatchedMesh&&je.batching===!1?Ei=!0:Ne.isBatchedMesh||je.batching!==!0?Ne.isBatchedMesh&&je.batchingColor===!0&&Ne.colorTexture===null||Ne.isBatchedMesh&&je.batchingColor===!1&&Ne.colorTexture!==null||Ne.isInstancedMesh&&je.instancing===!1?Ei=!0:Ne.isInstancedMesh||je.instancing!==!0?Ne.isSkinnedMesh&&je.skinning===!1?Ei=!0:Ne.isSkinnedMesh||je.skinning!==!0?Ne.isInstancedMesh&&je.instancingColor===!0&&Ne.instanceColor===null||Ne.isInstancedMesh&&je.instancingColor===!1&&Ne.instanceColor!==null||Ne.isInstancedMesh&&je.instancingMorph===!0&&Ne.morphTexture===null||Ne.isInstancedMesh&&je.instancingMorph===!1&&Ne.morphTexture!==null||je.envMap!==pr||He.fog===!0&&je.fog!==Ti?Ei=!0:je.numClippingPlanes===void 0||je.numClippingPlanes===gt.numPlanes&&je.numIntersection===gt.numIntersection?(je.vertexAlphas!==ul||je.vertexTangents!==dl||je.morphTargets!==pl||je.morphNormals!==hn||je.morphColors!==wf||je.toneMapping!==Du||je.morphTargetsCount!==Tf)&&(Ei=!0):Ei=!0:Ei=!0:Ei=!0:Ei=!0:(Ei=!0,je.__version=He.version);let On=je.currentProgram;Ei===!0&&(On=aa(He,Xt,Ne));let Ou=!1,ls=!1,fl=!1,Mt=On.getUniforms(),un=je.uniforms;if(F.useProgram(On.program)&&(Ou=!0,ls=!0,fl=!0),He.id!==O&&(O=He.id,ls=!0),Ou||z!==qe){F.buffers.depth.getReversed()?(E.copy(qe.projectionMatrix),(function(Bn){let mt=Bn.elements;mt[2]=.5*mt[2]+.5*mt[3],mt[6]=.5*mt[6]+.5*mt[7],mt[10]=.5*mt[10]+.5*mt[11],mt[14]=.5*mt[14]+.5*mt[15]})(E),(function(Bn){let mt=Bn.elements;mt[11]===-1?(mt[10]=-mt[10]-1,mt[14]=-mt[14]):(mt[10]=-mt[10],mt[14]=1-mt[14])})(E),Mt.setValue(G,"projectionMatrix",E)):Mt.setValue(G,"projectionMatrix",qe.projectionMatrix),Mt.setValue(G,"viewMatrix",qe.matrixWorldInverse);let di=Mt.map.cameraPosition;di!==void 0&&di.setValue(G,D.setFromMatrixPosition(qe.matrixWorld)),ee.logarithmicDepthBuffer&&Mt.setValue(G,"logDepthBufFC",2/(Math.log(qe.far+1)/Math.LN2)),(He.isMeshPhongMaterial||He.isMeshToonMaterial||He.isMeshLambertMaterial||He.isMeshBasicMaterial||He.isMeshStandardMaterial||He.isShaderMaterial)&&Mt.setValue(G,"isOrthographic",qe.isOrthographicCamera===!0),z!==qe&&(z=qe,ls=!0,fl=!0)}if(Ne.isSkinnedMesh){Mt.setOptional(G,Ne,"bindMatrix"),Mt.setOptional(G,Ne,"bindMatrixInverse");let di=Ne.skeleton;di&&(di.boneTexture===null&&di.computeBoneTexture(),Mt.setValue(G,"boneTexture",di.boneTexture,te))}Ne.isBatchedMesh&&(Mt.setOptional(G,Ne,"batchingTexture"),Mt.setValue(G,"batchingTexture",Ne._matricesTexture,te),Mt.setOptional(G,Ne,"batchingIdTexture"),Mt.setValue(G,"batchingIdTexture",Ne._indirectTexture,te),Mt.setOptional(G,Ne,"batchingColorTexture"),Ne._colorsTexture!==null&&Mt.setValue(G,"batchingColorTexture",Ne._colorsTexture,te));let ml=Bt.morphAttributes;ml.position===void 0&&ml.normal===void 0&&ml.color===void 0||st.update(Ne,Bt,On),(ls||je.receiveShadow!==Ne.receiveShadow)&&(je.receiveShadow=Ne.receiveShadow,Mt.setValue(G,"receiveShadow",Ne.receiveShadow)),He.isMeshGouraudMaterial&&He.envMap!==null&&(un.envMap.value=pr,un.flipEnvMap.value=pr.isCubeTexture&&pr.isRenderTargetTexture===!1?-1:1),He.isMeshStandardMaterial&&He.envMap===null&&Xt.environment!==null&&(un.envMapIntensity.value=Xt.environmentIntensity),ls&&(Mt.setValue(G,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&(Ai=fl,(zi=un).ambientLightColor.needsUpdate=Ai,zi.lightProbe.needsUpdate=Ai,zi.directionalLights.needsUpdate=Ai,zi.directionalLightShadows.needsUpdate=Ai,zi.pointLights.needsUpdate=Ai,zi.pointLightShadows.needsUpdate=Ai,zi.spotLights.needsUpdate=Ai,zi.spotLightShadows.needsUpdate=Ai,zi.rectAreaLights.needsUpdate=Ai,zi.hemisphereLights.needsUpdate=Ai),Ti&&He.fog===!0&&we.refreshFogUniforms(un,Ti),we.refreshMaterialUniforms(un,He,re,se,g.state.transmissionRenderTarget[qe.id]),Ir.upload(G,Iu(je),un,te));var zi,Ai;if(He.isShaderMaterial&&He.uniformsNeedUpdate===!0&&(Ir.upload(G,Iu(je),un,te),He.uniformsNeedUpdate=!1),He.isSpriteMaterial&&Mt.setValue(G,"center",Ne.center),Mt.setValue(G,"modelViewMatrix",Ne.modelViewMatrix),Mt.setValue(G,"normalMatrix",Ne.normalMatrix),Mt.setValue(G,"modelMatrix",Ne.matrixWorld),He.isShaderMaterial||He.isRawShaderMaterial){let di=He.uniformsGroups;for(let Bn=0,mt=di.length;Bn<mt;Bn++){let Bu=di[Bn];Dn.update(Bu,On),Dn.bind(Bu,On)}}return On})(w,W,Y,Q,X);F.setMaterial(Q,fe);let Re=Y.index,Be=1;if(Q.wireframe===!0){if(Re=De.getWireframeAttribute(Y),Re===void 0)return;Be=2}let ke=Y.drawRange,Ce=Y.attributes.position,Ve=ke.start*Be,xt=(ke.start+ke.count)*Be;oe!==null&&(Ve=Math.max(Ve,oe.start*Be),xt=Math.min(xt,(oe.start+oe.count)*Be)),Re!==null?(Ve=Math.max(Ve,0),xt=Math.min(xt,Re.count)):Ce!=null&&(Ve=Math.max(Ve,0),xt=Math.min(xt,Ce.count));let lt=xt-Ve;if(lt<0||lt===1/0)return;let Ct;ki.setup(X,Q,Me,Y,Re);let ut=dr;if(Re!==null&&(Ct=Se.get(Re),ut=ra,ut.setIndex(Ct)),X.isMesh)Q.wireframe===!0?(F.setLineWidth(Q.wireframeLinewidth*I()),ut.setMode(G.LINES)):ut.setMode(G.TRIANGLES);else if(X.isLine){let qe=Q.linewidth;qe===void 0&&(qe=1),F.setLineWidth(qe*I()),X.isLineSegments?ut.setMode(G.LINES):X.isLineLoop?ut.setMode(G.LINE_LOOP):ut.setMode(G.LINE_STRIP)}else X.isPoints?ut.setMode(G.POINTS):X.isSprite&&ut.setMode(G.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ut.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let qe=X._multiDrawStarts,Xt=X._multiDrawCounts,Bt=X._multiDrawCount,He=Re?Se.get(Re).bytesPerElement:1,Ne=Z.get(Q).currentProgram.getUniforms();for(let Ti=0;Ti<Bt;Ti++)Ne.setValue(G,"_gl_DrawID",Ti),ut.render(qe[Ti]/He,Xt[Ti])}else if(X.isInstancedMesh)ut.renderInstances(Ve,lt,X.count);else if(Y.isInstancedBufferGeometry){let qe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Xt=Math.min(Y.instanceCount,qe);ut.renderInstances(Ve,lt,Xt)}else ut.render(Ve,lt)},this.compile=function(w,W,Y=null){Y===null&&(Y=w),g=ot.get(Y),g.init(W),y.push(g),Y.traverseVisible((function(X){X.isLight&&X.layers.test(W.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))})),w!==Y&&w.traverseVisible((function(X){X.isLight&&X.layers.test(W.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))})),g.setupLights();let Q=new Set;return w.traverse((function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let oe=X.material;if(oe)if(Array.isArray(oe))for(let fe=0;fe<oe.length;fe++){let Me=oe[fe];Eu(Me,Y,X),Q.add(Me)}else Eu(oe,Y,X),Q.add(oe)})),y.pop(),g=null,Q},this.compileAsync=function(w,W,Y=null){let Q=this.compile(w,W,Y);return new Promise((X=>{function oe(){Q.forEach((function(fe){Z.get(fe).currentProgram.isReady()&&Q.delete(fe)})),Q.size!==0?setTimeout(oe,10):X(w)}k.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)}))};let ll=null;function Au(){Nn.stop()}function Ru(){Nn.start()}let Nn=new fp;function cl(w,W,Y,Q){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)g.pushLight(w),w.castShadow&&g.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||_e.intersectsSprite(w)){Q&&C.setFromMatrixPosition(w.matrixWorld).applyMatrix4(N);let oe=Ye.update(w),fe=w.material;fe.visible&&m.push(w,oe,fe,Y,C.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||_e.intersectsObject(w))){let oe=Ye.update(w),fe=w.material;if(Q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),C.copy(w.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),C.copy(oe.boundingSphere.center)),C.applyMatrix4(w.matrixWorld).applyMatrix4(N)),Array.isArray(fe)){let Me=oe.groups;for(let Re=0,Be=Me.length;Re<Be;Re++){let ke=Me[Re],Ce=fe[ke.materialIndex];Ce&&Ce.visible&&m.push(w,oe,Ce,Y,C.z,ke)}}else fe.visible&&m.push(w,oe,fe,Y,C.z,null)}}let X=w.children;for(let oe=0,fe=X.length;oe<fe;oe++)cl(X[oe],W,Y,Q)}function Cu(w,W,Y,Q){let X=w.opaque,oe=w.transmissive,fe=w.transparent;g.setupLightsView(Y),ue===!0&&gt.setGlobalState(x.clippingPlanes,Y),Q&&F.viewport(V.copy(Q)),X.length>0&&sa(X,W,Y),oe.length>0&&sa(oe,W,Y),fe.length>0&&sa(fe,W,Y),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Pu(w,W,Y,Q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Q.id]===void 0&&(g.state.transmissionRenderTarget[Q.id]=new tn(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?Fs:wn,minFilter:Mn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));let X=g.state.transmissionRenderTarget[Q.id],oe=Q.viewport||V;X.setSize(oe.z,oe.w);let fe=x.getRenderTarget();x.setRenderTarget(X),x.getClearColor(j),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),S&&We.render(Y);let Me=x.toneMapping;x.toneMapping=0;let Re=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),g.setupLightsView(Q),ue===!0&&gt.setGlobalState(x.clippingPlanes,Q),sa(w,Y,Q),te.updateMultisampleRenderTarget(X),te.updateRenderTargetMipmap(X),k.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ke=0,Ce=W.length;ke<Ce;ke++){let Ve=W[ke],xt=Ve.object,lt=Ve.geometry,Ct=Ve.material,ut=Ve.group;if(Ct.side===2&&xt.layers.test(Q.layers)){let qe=Ct.side;Ct.side=1,Ct.needsUpdate=!0,Lu(xt,Y,Q,lt,Ct,ut),Ct.side=qe,Ct.needsUpdate=!0,Be=!0}}Be===!0&&(te.updateMultisampleRenderTarget(X),te.updateRenderTargetMipmap(X))}x.setRenderTarget(fe),x.setClearColor(j,$),Re!==void 0&&(Q.viewport=Re),x.toneMapping=Me}function sa(w,W,Y){let Q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,oe=w.length;X<oe;X++){let fe=w[X],Me=fe.object,Re=fe.geometry,Be=Q===null?fe.material:Q,ke=fe.group;Me.layers.test(Y.layers)&&Lu(Me,W,Y,Re,Be,ke)}}function Lu(w,W,Y,Q,X,oe){w.onBeforeRender(x,W,Y,Q,X,oe),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(x,W,Y,Q,w,oe),X.transparent===!0&&X.side===2&&X.forceSinglePass===!1?(X.side=1,X.needsUpdate=!0,x.renderBufferDirect(Y,W,Q,X,w,oe),X.side=0,X.needsUpdate=!0,x.renderBufferDirect(Y,W,Q,X,w,oe),X.side=2):x.renderBufferDirect(Y,W,Q,X,w,oe),w.onAfterRender(x,W,Y,Q,X,oe)}function aa(w,W,Y){W.isScene!==!0&&(W=U);let Q=Z.get(w),X=g.state.lights,oe=g.state.shadowsArray,fe=X.state.version,Me=Ge.getParameters(w,X.state,oe,W,Y),Re=Ge.getProgramCacheKey(Me),Be=Q.programs;Q.environment=w.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(w.isMeshStandardMaterial?de:pe).get(w.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",Tu),Be=new Map,Q.programs=Be);let ke=Be.get(Re);if(ke!==void 0){if(Q.currentProgram===ke&&Q.lightsStateVersion===fe)return Uu(w,Me),ke}else Me.uniforms=Ge.getUniforms(w),w.onBeforeCompile(Me,x),ke=Ge.acquireProgram(Me,Re),Be.set(Re,ke),Q.uniforms=Me.uniforms;let Ce=Q.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Ce.clippingPlanes=gt.uniform),Uu(w,Me),Q.needsLights=(function(Ve){return Ve.isMeshLambertMaterial||Ve.isMeshToonMaterial||Ve.isMeshPhongMaterial||Ve.isMeshStandardMaterial||Ve.isShadowMaterial||Ve.isShaderMaterial&&Ve.lights===!0})(w),Q.lightsStateVersion=fe,Q.needsLights&&(Ce.ambientLightColor.value=X.state.ambient,Ce.lightProbe.value=X.state.probe,Ce.directionalLights.value=X.state.directional,Ce.directionalLightShadows.value=X.state.directionalShadow,Ce.spotLights.value=X.state.spot,Ce.spotLightShadows.value=X.state.spotShadow,Ce.rectAreaLights.value=X.state.rectArea,Ce.ltc_1.value=X.state.rectAreaLTC1,Ce.ltc_2.value=X.state.rectAreaLTC2,Ce.pointLights.value=X.state.point,Ce.pointLightShadows.value=X.state.pointShadow,Ce.hemisphereLights.value=X.state.hemi,Ce.directionalShadowMap.value=X.state.directionalShadowMap,Ce.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ce.spotShadowMap.value=X.state.spotShadowMap,Ce.spotLightMatrix.value=X.state.spotLightMatrix,Ce.spotLightMap.value=X.state.spotLightMap,Ce.pointShadowMap.value=X.state.pointShadowMap,Ce.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=ke,Q.uniformsList=null,ke}function Iu(w){if(w.uniformsList===null){let W=w.currentProgram.getUniforms();w.uniformsList=Ir.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function Uu(w,W){let Y=Z.get(w);Y.outputColorSpace=W.outputColorSpace,Y.batching=W.batching,Y.batchingColor=W.batchingColor,Y.instancing=W.instancing,Y.instancingColor=W.instancingColor,Y.instancingMorph=W.instancingMorph,Y.skinning=W.skinning,Y.morphTargets=W.morphTargets,Y.morphNormals=W.morphNormals,Y.morphColors=W.morphColors,Y.morphTargetsCount=W.morphTargetsCount,Y.numClippingPlanes=W.numClippingPlanes,Y.numIntersection=W.numClipIntersection,Y.vertexAlphas=W.vertexAlphas,Y.vertexTangents=W.vertexTangents,Y.toneMapping=W.toneMapping}Nn.setAnimationLoop((function(w){ll&&ll(w)})),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(w){ll=w,Nt.setAnimationLoop(w),w===null?Nn.stop():Nn.start()},Nt.addEventListener("sessionstart",Au),Nt.addEventListener("sessionend",Ru),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(W),W=Nt.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,W,L),g=ot.get(w,y.length),g.init(W),y.push(g),N.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),_e.setFromProjectionMatrix(N),R=this.localClippingEnabled,ue=gt.init(this.clippingPlanes,R),m=et.get(w,_.length),m.init(),_.push(m),Nt.enabled===!0&&Nt.isPresenting===!0){let oe=x.xr.getDepthSensingMesh();oe!==null&&cl(oe,W,-1/0,x.sortObjects)}cl(w,W,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(be,Te),S=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,S&&We.addToRenderList(m,w),this.info.render.frame++,ue===!0&&gt.beginShadows();let Y=g.state.shadowsArray;xe.render(Y,w,W),ue===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,X=m.transmissive;if(g.setupLights(),W.isArrayCamera){let oe=W.cameras;if(X.length>0)for(let fe=0,Me=oe.length;fe<Me;fe++)Pu(Q,X,w,oe[fe]);S&&We.render(w);for(let fe=0,Me=oe.length;fe<Me;fe++){let Re=oe[fe];Cu(m,w,Re,Re.viewport)}}else X.length>0&&Pu(Q,X,w,W),S&&We.render(w),Cu(m,w,W);L!==null&&(te.updateMultisampleRenderTarget(L),te.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(x,w,W),ki.resetDefaultState(),O=-1,z=null,y.pop(),y.length>0?(g=y[y.length-1],ue===!0&&gt.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,_.pop(),m=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,W,Y){Z.get(w.texture).__webglTexture=W,Z.get(w.depthTexture).__webglTexture=Y;let Q=Z.get(w);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=Y===void 0,Q.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,W){let Y=Z.get(w);Y.__webglFramebuffer=W,Y.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,Y=0){L=w,M=W,P=Y;let Q=!0,X=null,oe=!1,fe=!1;if(w){let Me=Z.get(w);if(Me.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(G.FRAMEBUFFER,null),Q=!1;else if(Me.__webglFramebuffer===void 0)te.setupRenderTarget(w);else if(Me.__hasExternalTextures)te.rebindTextures(w,Z.get(w.texture).__webglTexture,Z.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ke=w.depthTexture;if(Me.__boundDepthTexture!==ke){if(ke!==null&&Z.has(ke)&&(w.width!==ke.image.width||w.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(w)}}let Re=w.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(fe=!0);let Be=Z.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(X=Array.isArray(Be[W])?Be[W][Y]:Be[W],oe=!0):X=w.samples>0&&te.useMultisampledRTT(w)===!1?Z.get(w).__webglMultisampledFramebuffer:Array.isArray(Be)?Be[Y]:Be,V.copy(w.viewport),H.copy(w.scissor),q=w.scissorTest}else V.copy(ie).multiplyScalar(re).floor(),H.copy(le).multiplyScalar(re).floor(),q=ge;if(F.bindFramebuffer(G.FRAMEBUFFER,X)&&Q&&F.drawBuffers(w,X),F.viewport(V),F.scissor(H),F.setScissorTest(q),oe){let Me=Z.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,Me.__webglTexture,Y)}else if(fe){let Me=Z.get(w.texture),Re=W||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Me.__webglTexture,Y||0,Re)}O=-1},this.readRenderTargetPixels=function(w,W,Y,Q,X,oe,fe){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Z.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me){F.bindFramebuffer(G.FRAMEBUFFER,Me);try{let Re=w.texture,Be=Re.format,ke=Re.type;if(!ee.textureFormatReadable(Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=w.width-Q&&Y>=0&&Y<=w.height-X&&G.readPixels(W,Y,Q,X,wi.convert(Be),wi.convert(ke),oe)}finally{let Re=L!==null?Z.get(L).__webglFramebuffer:null;F.bindFramebuffer(G.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(w,W,Y,Q,X,oe,fe){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Z.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me){let Re=w.texture,Be=Re.format,ke=Re.type;if(!ee.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=w.width-Q&&Y>=0&&Y<=w.height-X){F.bindFramebuffer(G.FRAMEBUFFER,Me);let Ce=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ce),G.bufferData(G.PIXEL_PACK_BUFFER,oe.byteLength,G.STREAM_READ),G.readPixels(W,Y,Q,X,wi.convert(Be),wi.convert(ke),0);let Ve=L!==null?Z.get(L).__webglFramebuffer:null;F.bindFramebuffer(G.FRAMEBUFFER,Ve);let xt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await(function(lt,Ct,ut){return new Promise((function(qe,Xt){setTimeout((function Bt(){switch(lt.clientWaitSync(Ct,lt.SYNC_FLUSH_COMMANDS_BIT,0)){case lt.WAIT_FAILED:Xt();break;case lt.TIMEOUT_EXPIRED:setTimeout(Bt,ut);break;default:qe()}}),ut)}))})(G,xt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ce),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,oe),G.deleteBuffer(Ce),G.deleteSync(xt),oe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,W=null,Y=0){w.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1]);let Q=Math.pow(2,-Y),X=Math.floor(w.image.width*Q),oe=Math.floor(w.image.height*Q),fe=W!==null?W.x:0,Me=W!==null?W.y:0;te.setTexture2D(w,0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,fe,Me,X,oe),F.unbindTexture()},this.copyTextureToTexture=function(w,W,Y=null,Q=null,X=0){let oe,fe,Me,Re,Be,ke,Ce,Ve,xt;w.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,w=arguments[1],W=arguments[2],X=arguments[3]||0,Y=null);let lt=w.isCompressedTexture?w.mipmaps[X]:w.image;Y!==null?(oe=Y.max.x-Y.min.x,fe=Y.max.y-Y.min.y,Me=Y.isBox3?Y.max.z-Y.min.z:1,Re=Y.min.x,Be=Y.min.y,ke=Y.isBox3?Y.min.z:0):(oe=lt.width,fe=lt.height,Me=lt.depth||1,Re=0,Be=0,ke=0),Q!==null?(Ce=Q.x,Ve=Q.y,xt=Q.z):(Ce=0,Ve=0,xt=0);let Ct=wi.convert(W.format),ut=wi.convert(W.type),qe;W.isData3DTexture?(te.setTexture3D(W,0),qe=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(te.setTexture2DArray(W,0),qe=G.TEXTURE_2D_ARRAY):(te.setTexture2D(W,0),qe=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);let Xt=G.getParameter(G.UNPACK_ROW_LENGTH),Bt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),He=G.getParameter(G.UNPACK_SKIP_PIXELS),Ne=G.getParameter(G.UNPACK_SKIP_ROWS),Ti=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,lt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,lt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Re),G.pixelStorei(G.UNPACK_SKIP_ROWS,Be),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ke);let hl=w.isDataArrayTexture||w.isData3DTexture,os=W.isDataArrayTexture||W.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let pr=Z.get(w),ul=Z.get(W),dl=Z.get(pr.__renderTarget),pl=Z.get(ul.__renderTarget);F.bindFramebuffer(G.READ_FRAMEBUFFER,dl.__webglFramebuffer),F.bindFramebuffer(G.DRAW_FRAMEBUFFER,pl.__webglFramebuffer);for(let hn=0;hn<Me;hn++)hl&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Z.get(w).__webglTexture,X,ke+hn),w.isDepthTexture?(os&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Z.get(W).__webglTexture,X,xt+hn),G.blitFramebuffer(Re,Be,oe,fe,Ce,Ve,oe,fe,G.DEPTH_BUFFER_BIT,G.NEAREST)):os?G.copyTexSubImage3D(qe,X,Ce,Ve,xt+hn,Re,Be,oe,fe):G.copyTexSubImage2D(qe,X,Ce,Ve,xt+hn,Re,Be,oe,fe);F.bindFramebuffer(G.READ_FRAMEBUFFER,null),F.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else os?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(qe,X,Ce,Ve,xt,oe,fe,Me,Ct,ut,lt.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(qe,X,Ce,Ve,xt,oe,fe,Me,Ct,lt.data):G.texSubImage3D(qe,X,Ce,Ve,xt,oe,fe,Me,Ct,ut,lt):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,X,Ce,Ve,oe,fe,Ct,ut,lt.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,X,Ce,Ve,lt.width,lt.height,Ct,lt.data):G.texSubImage2D(G.TEXTURE_2D,X,Ce,Ve,oe,fe,Ct,ut,lt);G.pixelStorei(G.UNPACK_ROW_LENGTH,Xt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Bt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,He),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ne),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ti),X===0&&W.generateMipmaps&&G.generateMipmap(qe),F.unbindTexture()},this.copyTextureToTexture3D=function(w,W,Y=null,Q=null,X=0){return w.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Q=arguments[1]||null,w=arguments[2],W=arguments[3],X=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,W,Y,Q,X)},this.initRenderTarget=function(w){Z.get(w).__webglFramebuffer===void 0&&te.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?te.setTextureCube(w,0):w.isData3DTexture?te.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?te.setTexture2DArray(w,0):te.setTexture2D(w,0),F.unbindTexture()},this.resetState=function(){M=0,P=0,L=null,F.reset(),ki.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Br}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var ro=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ee(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},so=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lt,this.environmentIntensity=1,this.environmentRotation=new Lt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cc,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qt=new T,Cs=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),n=nt(n,this.array),s=nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Lv=new T,Iv=new T,Uv=new T,Dv=new ae,Nv=new ae,Ov=new me,Bv=new T,Fv=new T,kv=new T,zv=new ae,Hv=new ae,Gv=new ae;var Vv=new T,Wv=new T;var Pd=new T,Ld=new pt,Id=new pt,Qg=new T,Ud=new me,Ra=new T,Wl=new Vt,Dd=new me,jl=new Fr,Hr=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fu,this.bindMatrix=new me,this.bindMatrixInverse=new me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ra),this.boundingSphere.expandByPoint(Ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wl.copy(this.boundingSphere),Wl.applyMatrix4(n),e.ray.intersectsSphere(Wl)!==!1&&(Dd.copy(n).invert(),jl.copy(e.ray).applyMatrix4(Dd),this.boundingBox!==null&&jl.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,jl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$f?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;Ld.fromBufferAttribute(n.attributes.skinIndex,e),Id.fromBufferAttribute(n.attributes.skinWeight,e),Pd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Id.getComponent(s);if(a!==0){let o=Ld.getComponent(s);Ud.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Qg.copy(Pd).applyMatrix4(Ud),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},qn=class extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ao=class extends Zt{constructor(e=null,t=1,i=1,n,s,a,o,l,c=1003,h=1003,u,p){super(null,a,o,l,c,h,n,s,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nd=new me,e0=new me,Gr=class r{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new me)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new me;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:e0;Nd.multiplyMatrices(o,t[s]),Nd.toArray(i,16*s)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ao(t,e,e,Ii,Li);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let s=e.bones[i],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new qn),this.bones.push(a),this.boneInverses.push(new me().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},vi=class extends _t{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new me,Od=new me,Ca=[],Bd=new mi,t0=new me,ms=new $e,gs=new Vt,Vr=class extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,t0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),Bd.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Bd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),gs.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(i),e.ray.intersectsSphere(gs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Ar),Od.multiplyMatrices(i,Ar),ms.matrixWorld=Od,ms.raycast(e,Ca);for(let a=0,o=Ca.length;a<o;a++){let l=Ca[a];l.instanceId=s,l.object=this,t.push(l)}Ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ao(new Float32Array(n*this.count),n,this.count,Lh,Li));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Yc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},jv=new me,Xv=new Ee(1,1,1),qv=new Tn,Yv=new mi,$v=new Vt,Zv=new T,Jv=new T,Kv=new T,Qv=new Yc,e_=new $e;var t_=new T,i_=new T,n_=new me,r_=new Fr,s_=new Vt,a_=new T,o_=new T;var l_=new T,c_=new T;var $c=class extends nn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fd=new me,Zc=new Fr,Pa=new Vt,La=new T,oo=class extends kt{constructor(e=new Je,t=new $c){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(n),Pa.radius+=s,e.ray.intersectsSphere(Pa)===!1)return;Fd.copy(n).invert(),Zc.copy(e.ray).applyMatrix4(Fd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);u<p;u++){let d=c.getX(u);La.fromBufferAttribute(h,d),kd(La,d,l,n,e,t,this)}else for(let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);u<p;u++)La.fromBufferAttribute(h,u),kd(La,u,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function kd(r,e,t,i,n,s,a){let o=Zc.distanceSqToPoint(r);if(o<t){let l=new T;Zc.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var lo=class extends Zt{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new ae:new T);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new T,n=[],s=[],a=[],o=new T,l=new me;for(let d=0;d<=e;d++){let f=d/e;n[d]=this.getTangentAt(f,new T)}s[0]=new T,a[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),p=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ft(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,f))}a[d].crossVectors(n[d],s[d])}if(t===!0){let d=Math.acos(Ft(s[0].dot(s[e]),-1,1));d/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(n[f],d*f)),a[f].crossVectors(n[f],s[f])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ps=class extends _i{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let i=t,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jc=class extends Ps{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,d*=h,n(a,o,p,d)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var Ia=new T,Xl=new Oh,ql=new Oh,Yl=new Oh,Kc=class extends _i{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new T){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(Ia.subVectors(n[0],n[1]).add(n[0]),o=Ia);let u=n[c%s],p=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(Ia.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(l),d);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),Xl.initNonuniformCatmullRom(o.x,u.x,p.x,l.x,f,v,m),ql.initNonuniformCatmullRom(o.y,u.y,p.y,l.y,f,v,m),Yl.initNonuniformCatmullRom(o.z,u.z,p.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(o.x,u.x,p.x,l.x,this.tension),ql.initCatmullRom(o.y,u.y,p.y,l.y,this.tension),Yl.initCatmullRom(o.z,u.z,p.z,l.z,this.tension));return i.set(Xl.calc(h),ql.calc(h),Yl.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new T().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zd(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function xs(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function bs(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var co=class extends _i{constructor(e=new ae,t=new ae,i=new ae,n=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ae){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(bs(e,n.x,s.x,a.x,o.x),bs(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qc=class extends _i{constructor(e=new T,t=new T,i=new T,n=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new T){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(bs(e,n.x,s.x,a.x,o.x),bs(e,n.y,s.y,a.y,o.y),bs(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends _i{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eh=class extends _i{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends _i{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(xs(e,n.x,s.x,a.x),xs(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends _i{constructor(e=new T,t=new T,i=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new T){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(xs(e,n.x,s.x,a.x),xs(e,n.y,s.y,a.y),xs(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(zd(o,l.x,c.x,h.x,u.x),zd(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ae().fromArray(n))}return this}},mo=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:Kc,CubicBezierCurve:co,CubicBezierCurve3:Qc,EllipseCurve:Ps,LineCurve:ho,LineCurve3:eh,QuadraticBezierCurve:uo,QuadraticBezierCurve3:po,SplineCurve:fo}),th=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new mo[n.type]().fromJSON(n))}return this}},Ls=class extends th{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ho(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new uo(this.currentPoint.clone(),new ae(e,t),new ae(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new co(this.currentPoint.clone(),new ae(e,t),new ae(i,n),new ae(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new fo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new Ps(e,t,i,n,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},go=class r extends Je{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Ft(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new T,p=new ae,d=new T,f=new T,v=new T,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=1*g,d.y=-m,d.z=0*g,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=1*g,d.y=-m,d.z=0*g,f.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(f)}for(let _=0;_<=t;_++){let y=i+_*h*n,x=Math.sin(y),b=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*b,a.push(u.x,u.y,u.z),p.x=_/t,p.y=M/(e.length-1),o.push(p.x,p.y);let P=l[3*M+0]*x,L=l[3*M+1],O=l[3*M+0]*b;c.push(P,L,O)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,b=x,M=x+e.length,P=x+e.length+1,L=x+1;s.push(b,M,L),s.push(P,L,M)}this.setIndex(s),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ih=class r extends go{constructor(e=1,t=1,i=4,n=8){let s=new Ls;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},nh=class r extends Je{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new T,h=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let d=i+u/t*n;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vo=class r extends Je{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],p=[],d=[],f=0,v=[],m=i/2,g=0;function _(y){let x=f,b=new ae,M=new T,P=0,L=y===!0?e:t,O=y===!0?1:-1;for(let V=1;V<=n;V++)u.push(0,m*O,0),p.push(0,O,0),d.push(.5,.5),f++;let z=f;for(let V=0;V<=n;V++){let H=V/n*l+o,q=Math.cos(H),j=Math.sin(H);M.x=L*j,M.y=m*O,M.z=L*q,u.push(M.x,M.y,M.z),p.push(0,O,0),b.x=.5*q+.5,b.y=.5*j*O+.5,d.push(b.x,b.y),f++}for(let V=0;V<n;V++){let H=x+V,q=z+V;y===!0?h.push(q,q+1,H):h.push(q+1,q,H),P+=3}c.addGroup(g,P,y===!0?1:2),g+=P}(function(){let y=new T,x=new T,b=0,M=(t-e)/i;for(let P=0;P<=s;P++){let L=[],O=P/s,z=O*(t-e)+e;for(let V=0;V<=n;V++){let H=V/n,q=H*l+o,j=Math.sin(q),$=Math.cos(q);x.x=z*j,x.y=-O*i+m,x.z=z*$,u.push(x.x,x.y,x.z),y.set(j,M,$).normalize(),p.push(y.x,y.y,y.z),d.push(H,1-O),L.push(f++)}v.push(L)}for(let P=0;P<n;P++)for(let L=0;L<s;L++){let O=v[L][P],z=v[L+1][P],V=v[L+1][P+1],H=v[L][P+1];(e>0||L!==0)&&(h.push(O,z,H),b+=3),(t>0||L!==s-1)&&(h.push(z,V,H),b+=3)}c.addGroup(g,b,0),g+=b})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(p,3)),this.setAttribute("uv",new Pe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Is=class r extends vo{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yn=class r extends Je{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(p,d,f,v){let m=v+1,g=[];for(let _=0;_<=m;_++){g[_]=[];let y=p.clone().lerp(f,_/m),x=d.clone().lerp(f,_/m),b=m-_;for(let M=0;M<=b;M++)g[_][M]=M===0&&_===m?y:y.clone().lerp(x,M/b)}for(let _=0;_<m;_++)for(let y=0;y<2*(m-_)-1;y++){let x=Math.floor(y/2);y%2==0?(l(g[_][x+1]),l(g[_+1][x]),l(g[_][x])):(l(g[_][x+1]),l(g[_+1][x+1]),l(g[_+1][x]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,d){let f=3*p;d.x=e[f+0],d.y=e[f+1],d.z=e[f+2]}function h(p,d,f,v){v<0&&p.x===1&&(a[d]=p.x-1),f.x===0&&f.z===0&&(a[d]=v/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}(function(p){let d=new T,f=new T,v=new T;for(let m=0;m<t.length;m+=3)c(t[m+0],d),c(t[m+1],f),c(t[m+2],v),o(d,f,v,p)})(n),(function(p){let d=new T;for(let f=0;f<s.length;f+=3)d.x=s[f+0],d.y=s[f+1],d.z=s[f+2],d.normalize().multiplyScalar(p),s[f+0]=d.x,s[f+1]=d.y,s[f+2]=d.z})(i),(function(){let p=new T;for(let f=0;f<s.length;f+=3){p.x=s[f+0],p.y=s[f+1],p.z=s[f+2];let v=u(p)/2/Math.PI+.5,m=(d=p,Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))/Math.PI+.5);a.push(v,1-m)}var d;(function(){let f=new T,v=new T,m=new T,g=new T,_=new ae,y=new ae,x=new ae;for(let b=0,M=0;b<s.length;b+=9,M+=6){f.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),m.set(s[b+6],s[b+7],s[b+8]),_.set(a[M+0],a[M+1]),y.set(a[M+2],a[M+3]),x.set(a[M+4],a[M+5]),g.copy(f).add(v).add(m).divideScalar(3);let P=u(g);h(_,M+0,f,P),h(y,M+2,v,P),h(x,M+4,m,P)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],m=a[f+2],g=a[f+4],_=Math.max(v,m,g),y=Math.min(v,m,g);_>.9&&y<.1&&(v<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),g<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(s.slice(),3)),this.setAttribute("uv",new Pe(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},rh=class r extends Yn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ua=new T,Da=new T,$l=new T,Na=new yn,sh=class extends Je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Wa*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p={},d=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:g}=Na;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Na.getNormal($l),u[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let y=(_+1)%3,x=u[_],b=u[y],M=Na[h[_]],P=Na[h[y]],L=`${x}_${b}`,O=`${b}_${x}`;O in p&&p[O]?($l.dot(p[O].normal)<=s&&(d.push(M.x,M.y,M.z),d.push(P.x,P.y,P.z)),p[O]=null):L in p||(p[L]={index0:c[_],index1:c[y],normal:$l.clone()})}}for(let f in p)if(p[f]){let{index0:v,index1:m}=p[f];Ua.fromBufferAttribute(o,v),Da.fromBufferAttribute(o,m),d.push(Ua.x,Ua.y,Ua.z),d.push(Da.x,Da.y,Da.z)}this.setAttribute("position",new Pe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},_o=class extends Ls{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Ls().fromJSON(n))}return this}},i0=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Hd(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,p,d;if(i&&(s=(function(f,v,m,g){let _=[],y,x,b,M,P;for(y=0,x=v.length;y<x;y++)b=v[y]*g,M=y<x-1?v[y+1]*g:f.length,P=Hd(f,b,M,g,!1),P===P.next&&(P.steiner=!0),_.push(h0(P));for(_.sort(o0),y=0;y<_.length;y++)m=l0(_[y],m);return m})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<n;f+=t)u=r[f],p=r[f+1],u<o&&(o=u),p<l&&(l=p),u>c&&(c=u),p>h&&(h=p);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Us(s,a,t,o,l,d,0),a};function Hd(r,e,t,i,n){let s,a;if(n===(function(o,l,c,h){let u=0;for(let p=l,d=c-h;p<c;p+=h)u+=(o[d]-o[p])*(o[p+1]+o[d+1]),d=p;return u})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=Gd(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=Gd(s,r[s],r[s+1],a);return a&&Uo(a,a.next)&&(Ns(a),a=a.next),a}function $n(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Uo(i,i.next)&&vt(i.prev,i,i.next)!==0)i=i.next;else{if(Ns(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Us(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,u,p,d){let f=h;do f.z===0&&(f.z=ah(f.x,f.y,u,p,d)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let m,g,_,y,x,b,M,P,L=1;do{for(g=v,v=null,x=null,b=0;g;){for(b++,_=g,M=0,m=0;m<L&&(M++,_=_.nextZ,_);m++);for(P=L;M>0||P>0&&_;)M!==0&&(P===0||!_||g.z<=_.z)?(y=g,g=g.nextZ,M--):(y=_,_=_.nextZ,P--),x?x.nextZ=y:v=y,y.prevZ=x,x=y;g=_}x.nextZ=null,L*=2}while(b>1)})(f)})(r,i,n,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?r0(r,i,n,s):n0(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Ns(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Us(r=s0($n(r),e,t),e,t,i,n,s,2):a===2&&a0(r,e,t,i,n,s):Us($n(r),e,t,i,n,s,1);break}}function n0(r){let e=r.prev,t=r,i=r.next;if(vt(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,p=n>s?n>a?n:a:s>a?s:a,d=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=p&&f.y>=u&&f.y<=d&&Pr(n,o,s,l,a,c,f.x,f.y)&&vt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function r0(r,e,t,i){let n=r.prev,s=r,a=r.next;if(vt(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,u=s.y,p=a.y,d=o<l?o<c?o:c:l<c?l:c,f=h<u?h<p?h:p:u<p?u:p,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>p?h:p:u>p?u:p,g=ah(d,f,e,t,i),_=ah(v,m,e,t,i),y=r.prevZ,x=r.nextZ;for(;y&&y.z>=g&&x&&x.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&Pr(o,h,l,u,c,p,y.x,y.y)&&vt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=v&&x.y>=f&&x.y<=m&&x!==n&&x!==a&&Pr(o,h,l,u,c,p,x.x,x.y)&&vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=v&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&Pr(o,h,l,u,c,p,y.x,y.y)&&vt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=f&&x.y<=m&&x!==n&&x!==a&&Pr(o,h,l,u,c,p,x.x,x.y)&&vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function s0(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!Uo(n,s)&&yp(n,i,i.next,s)&&Ds(n,s)&&Ds(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Ns(i),Ns(i.next),i=r=s),i=i.next}while(i!==r);return $n(i)}function a0(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&u0(a,o)){let l=xp(a,o);return a=$n(a,a.next),l=$n(l,l.next),Us(a,e,t,i,n,s,0),void Us(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function o0(r,e){return r.x-e.x}function l0(r,e){let t=(function(n,s){let a,o=s,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,p=a.x,d=a.y,f,v=1/0;o=a;do c>=o.x&&o.x>=p&&c!==o.x&&Pr(h<d?c:l,h,p,d,h<d?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Ds(o,n)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&c0(a,o)))&&(a=o,v=f)),o=o.next;while(o!==u);return a})(r,e);if(!t)return e;let i=xp(t,r);return $n(i,i.next),$n(t,t.next)}function c0(r,e){return vt(r.prev,r,e.prev)<0&&vt(e.next,r,r.next)<0}function ah(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function h0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Pr(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function u0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&yp(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(Ds(r,e)&&Ds(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(vt(r.prev,r,e.prev)||vt(r,e.prev,e))||Uo(r,e)&&vt(r.prev,r,r.next)>0&&vt(e.prev,e,e.next)>0)}function vt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Uo(r,e){return r.x===e.x&&r.y===e.y}function yp(r,e,t,i){let n=Ba(vt(r,e,t)),s=Ba(vt(r,e,i)),a=Ba(vt(t,i,r)),o=Ba(vt(t,i,e));return n!==s&&a!==o||!(n!==0||!Oa(r,t,e))||!(s!==0||!Oa(r,i,e))||!(a!==0||!Oa(t,r,i))||!(o!==0||!Oa(t,e,i))}function Oa(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ba(r){return r>0?1:r<0?-1:0}function Ds(r,e){return vt(r.prev,r,r.next)<0?vt(r,e,r.next)>=0&&vt(r,r.prev,e)>=0:vt(r,e,r.prev)<0||vt(r,r.next,e)<0}function xp(r,e){let t=new oh(r.i,r.x,r.y),i=new oh(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Gd(r,e,t,i){let n=new oh(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ns(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function oh(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Sn=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];Vd(e),Wd(i,e);let a=e.length;t.forEach(Vd);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Wd(i,t[l]);let o=i0(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Vd(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Wd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var lh=class r extends Je{constructor(e=new _o([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:d0,y,x,b,M,P,L=!1;g&&(y=g.getSpacedPoints(h),L=!0,p=!1,x=g.computeFrenetFrames(h,!1),b=new T,M=new T,P=new T),p||(m=0,d=0,f=0,v=0);let O=o.extractPoints(c),z=O.shape,V=O.holes;if(!Sn.isClockWise(z)){z=z.reverse();for(let D=0,C=V.length;D<C;D++){let U=V[D];Sn.isClockWise(U)&&(V[D]=U.reverse())}}let H=Sn.triangulateShape(z,V),q=z;for(let D=0,C=V.length;D<C;D++){let U=V[D];z=z.concat(U)}function j(D,C,U){return C||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(C,U)}let $=z.length,K=H.length;function se(D,C,U){let S,I,k,ee=D.x-C.x,F=D.y-C.y,J=U.x-D.x,Z=U.y-D.y,te=ee*ee+F*F,pe=ee*Z-F*J;if(Math.abs(pe)>Number.EPSILON){let de=Math.sqrt(te),Se=Math.sqrt(J*J+Z*Z),De=C.x-F/de,Ye=C.y+ee/de,Ge=((U.x-Z/Se-De)*Z-(U.y+J/Se-Ye)*J)/(ee*Z-F*J);S=De+ee*Ge-D.x,I=Ye+F*Ge-D.y;let we=S*S+I*I;if(we<=2)return new ae(S,I);k=Math.sqrt(we/2)}else{let de=!1;ee>Number.EPSILON?J>Number.EPSILON&&(de=!0):ee<-Number.EPSILON?J<-Number.EPSILON&&(de=!0):Math.sign(F)===Math.sign(Z)&&(de=!0),de?(S=-F,I=ee,k=Math.sqrt(te)):(S=ee,I=F,k=Math.sqrt(te/2))}return new ae(S/k,I/k)}let re=[];for(let D=0,C=q.length,U=C-1,S=D+1;D<C;D++,U++,S++)U===C&&(U=0),S===C&&(S=0),re[D]=se(q[D],q[U],q[S]);let be=[],Te,ie=re.concat();for(let D=0,C=V.length;D<C;D++){let U=V[D];Te=[];for(let S=0,I=U.length,k=I-1,ee=S+1;S<I;S++,k++,ee++)k===I&&(k=0),ee===I&&(ee=0),Te[S]=se(U[S],U[k],U[ee]);be.push(Te),ie=ie.concat(Te)}for(let D=0;D<m;D++){let C=D/m,U=d*Math.cos(C*Math.PI/2),S=f*Math.sin(C*Math.PI/2)+v;for(let I=0,k=q.length;I<k;I++){let ee=j(q[I],re[I],S);_e(ee.x,ee.y,-U)}for(let I=0,k=V.length;I<k;I++){let ee=V[I];Te=be[I];for(let F=0,J=ee.length;F<J;F++){let Z=j(ee[F],Te[F],S);_e(Z.x,Z.y,-U)}}}let le=f+v;for(let D=0;D<$;D++){let C=p?j(z[D],ie[D],le):z[D];L?(M.copy(x.normals[0]).multiplyScalar(C.x),b.copy(x.binormals[0]).multiplyScalar(C.y),P.copy(y[0]).add(M).add(b),_e(P.x,P.y,P.z)):_e(C.x,C.y,0)}for(let D=1;D<=h;D++)for(let C=0;C<$;C++){let U=p?j(z[C],ie[C],le):z[C];L?(M.copy(x.normals[D]).multiplyScalar(U.x),b.copy(x.binormals[D]).multiplyScalar(U.y),P.copy(y[D]).add(M).add(b),_e(P.x,P.y,P.z)):_e(U.x,U.y,u/h*D)}for(let D=m-1;D>=0;D--){let C=D/m,U=d*Math.cos(C*Math.PI/2),S=f*Math.sin(C*Math.PI/2)+v;for(let I=0,k=q.length;I<k;I++){let ee=j(q[I],re[I],S);_e(ee.x,ee.y,u+U)}for(let I=0,k=V.length;I<k;I++){let ee=V[I];Te=be[I];for(let F=0,J=ee.length;F<J;F++){let Z=j(ee[F],Te[F],S);L?_e(Z.x,Z.y+y[h-1].y,y[h-1].x+U):_e(Z.x,Z.y,u+U)}}}function ge(D,C){let U=D.length;for(;--U>=0;){let S=U,I=U-1;I<0&&(I=D.length-1);for(let k=0,ee=h+2*m;k<ee;k++){let F=$*k,J=$*(k+1);R(C+S+F,C+I+F,C+I+J,C+S+J)}}}function _e(D,C,U){l.push(D),l.push(C),l.push(U)}function ue(D,C,U){E(D),E(C),E(U);let S=n.length/3,I=_.generateTopUV(i,n,S-3,S-2,S-1);N(I[0]),N(I[1]),N(I[2])}function R(D,C,U,S){E(D),E(C),E(S),E(C),E(U),E(S);let I=n.length/3,k=_.generateSideWallUV(i,n,I-6,I-3,I-2,I-1);N(k[0]),N(k[1]),N(k[3]),N(k[1]),N(k[2]),N(k[3])}function E(D){n.push(l[3*D+0]),n.push(l[3*D+1]),n.push(l[3*D+2])}function N(D){s.push(D.x),s.push(D.y)}(function(){let D=n.length/3;if(p){let C=0,U=$*C;for(let S=0;S<K;S++){let I=H[S];ue(I[2]+U,I[1]+U,I[0]+U)}C=h+2*m,U=$*C;for(let S=0;S<K;S++){let I=H[S];ue(I[0]+U,I[1]+U,I[2]+U)}}else{for(let C=0;C<K;C++){let U=H[C];ue(U[2],U[1],U[0])}for(let C=0;C<K;C++){let U=H[C];ue(U[0]+$*h,U[1]+$*h,U[2]+$*h)}}i.addGroup(D,n.length/3-D,0)})(),(function(){let D=n.length/3,C=0;ge(q,C),C+=q.length;for(let U=0,S=V.length;U<S;U++){let I=V[U];ge(I,C),C+=I.length}i.addGroup(D,n.length/3-D,1)})()}this.setAttribute("position",new Pe(n,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new mo[n.type]().fromJSON(n)),new r(i,e.options)}},d0={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new ae(s,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],p=e[3*n],d=e[3*n+1],f=e[3*n+2],v=e[3*s],m=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-u),new ae(p,1-f),new ae(v,1-g)]:[new ae(o,1-l),new ae(h,1-u),new ae(d,1-f),new ae(m,1-g)]}},ch=class r extends Yn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},hh=class r extends Yn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},uh=class r extends Je{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,p=(t-e)/(n=Math.max(1,n)),d=new T,f=new ae;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let g=s+m/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),f.x=(d.x/t+1)/2,f.y=(d.y/t+1)/2,h.push(f.x,f.y)}u+=p}for(let v=0;v<n;v++){let m=v*(i+1);for(let g=0;g<i;g++){let _=g+m,y=_,x=_+i+1,b=_+i+2,M=_+1;o.push(y,x,M),o.push(x,b,M)}}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},dh=class r extends Je{constructor(e=new _o([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=n.length/3,p=h.extractPoints(t),d=p.shape,f=p.holes;Sn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=f.length;m<g;m++){let _=f[m];Sn.isClockWise(_)===!0&&(f[m]=_.reverse())}let v=Sn.triangulateShape(d,f);for(let m=0,g=f.length;m<g;m++){let _=f[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];n.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],y=_[0]+u,x=_[1]+u,b=_[2]+u;i.push(y,x,b),l+=3}}this.setIndex(i),this.setAttribute("position",new Pe(n,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},Ni=class r extends Je{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new T,p=new T,d=[],f=[],v=[],m=[];for(let g=0;g<=i;g++){let _=[],y=g/i,x=0;g===0&&a===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(n+M*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(n+M*s)*Math.sin(a+y*o),f.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(M+x,1-y),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let y=h[g][_+1],x=h[g][_],b=h[g+1][_],M=h[g+1][_+1];(g!==0||a>0)&&d.push(y,x,M),(g!==i-1||l<Math.PI)&&d.push(x,b,M)}this.setIndex(d),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ph=class r extends Yn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Os=class r extends Je{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new T,u=new T,p=new T;for(let d=0;d<=i;d++)for(let f=0;f<=n;f++){let v=f/n*s,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(f/n),c.push(d/i)}for(let d=1;d<=i;d++)for(let f=1;f<=n;f++){let v=(n+1)*d+f-1,m=(n+1)*(d-1)+f-1,g=(n+1)*(d-1)+f,_=(n+1)*d+f;a.push(v,m,_),a.push(m,g,_)}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},fh=class r extends Je{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],u=new T,p=new T,d=new T,f=new T,v=new T,m=new T,g=new T;for(let y=0;y<=i;++y){let x=y/i*s*Math.PI*2;_(x,s,a,e,d),_(x+.01,s,a,e,f),m.subVectors(f,d),g.addVectors(f,d),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let b=0;b<=n;++b){let M=b/n*Math.PI*2,P=-t*Math.cos(M),L=t*Math.sin(M);u.x=d.x+(P*g.x+L*v.x),u.y=d.y+(P*g.y+L*v.y),u.z=d.z+(P*g.z+L*v.z),l.push(u.x,u.y,u.z),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(y/i),h.push(b/n)}}for(let y=1;y<=i;y++)for(let x=1;x<=n;x++){let b=(n+1)*(y-1)+(x-1),M=(n+1)*y+(x-1),P=(n+1)*y+x,L=(n+1)*(y-1)+x;o.push(b,M,L),o.push(M,P,L)}function _(y,x,b,M,P){let L=Math.cos(y),O=Math.sin(y),z=b/x*y,V=Math.cos(z);P.x=M*(2+V)*.5*L,P.y=M*(2+V)*O*.5,P.z=M*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},mh=class r extends Je{constructor(e=new po(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new T,l=new T,c=new ae,h=new T,u=[],p=[],d=[],f=[];function v(m){h=e.getPointAt(m/t,h);let g=a.normals[m],_=a.binormals[m];for(let y=0;y<=n;y++){let x=y/n*Math.PI*2,b=Math.sin(x),M=-Math.cos(x);l.x=M*g.x+b*_.x,l.y=M*g.y+b*_.y,l.z=M*g.z+b*_.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=n;g++)c.x=m/t,c.y=g/n,d.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=n;g++){let _=(n+1)*(m-1)+(g-1),y=(n+1)*m+(g-1),x=(n+1)*m+g,b=(n+1)*(m-1)+g;f.push(_,y,b),f.push(y,x,b)}})()})(),this.setIndex(f),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(p,3)),this.setAttribute("uv",new Pe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new mo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},gh=class extends Je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new T,s=new T;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],p=u.start;for(let d=p,f=p+u.count;d<f;d+=3)for(let v=0;v<3;v++){let m=o.getX(d+v),g=o.getX(d+(v+1)%3);n.fromBufferAttribute(a,m),s.fromBufferAttribute(a,g),jd(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),jd(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function jd(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var h_=Object.freeze({__proto__:null,BoxGeometry:kr,CapsuleGeometry:ih,CircleGeometry:nh,ConeGeometry:Is,CylinderGeometry:vo,DodecahedronGeometry:rh,EdgesGeometry:sh,ExtrudeGeometry:lh,IcosahedronGeometry:ch,LatheGeometry:go,OctahedronGeometry:hh,PlaneGeometry:ii,PolyhedronGeometry:Yn,RingGeometry:uh,ShapeGeometry:dh,SphereGeometry:Ni,TetrahedronGeometry:ph,TorusGeometry:Os,TorusKnotGeometry:fh,TubeGeometry:mh,WireframeGeometry:gh});var yo=class extends nn{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new Ee(16777215),this.specular=new Ee(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wr=class extends nn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Fa(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function p0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function f0(r){let e=r.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort((function(i,n){return r[i]-r[n]})),t}function Xd(r,e,t){let i=r.length,n=new r.constructor(i);for(let s=0,a=0;a!==i;++s){let o=t[s]*e;for(let l=0;l!==e;++l)n[a++]=r[o+l]}return n}function bp(r,e,t,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[n++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[n++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=r[n++];while(s!==void 0)}var jr=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];e:{t:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break t}a=t.length;break i}if(e>=s)break e;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break t}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vh=class extends jr{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rr,endingEnd:Rr}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cr:s=e,o=2*t-i;break;case Xa:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cr:a=e,l=2*i-t;break;case Xa:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,f=(i-t)/(n-t),v=f*f,m=v*f,g=-p*m+2*p*v-p*f,_=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*f+1,y=(-1-d)*m+(1.5+d)*v+.5*f,x=d*m-d*v;for(let b=0;b!==o;++b)s[b]=g*a[h+b]+_*a[c+b]+y*a[l+b]+x*a[u+b];return s}},xo=class extends jr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*u+a[l+p]*h;return s}},_h=class extends jr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},fi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fa(t,this.TimeBufferType),this.values=Fa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fa(e.times,Array),values:Fa(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ja:t=this.InterpolantFactoryMethodDiscrete;break;case Rc:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return Rc;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&p0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===gl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,u=h-i,p=h+i;for(let d=0;d!==i;++d){let f=t[h+d];if(f!==t[u+d]||f!==t[p+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};fi.prototype.TimeBufferType=Float32Array,fi.prototype.ValueBufferType=Float32Array,fi.prototype.DefaultInterpolation=Rc;var xn=class extends fi{constructor(e,t,i){super(e,t,i)}};xn.prototype.ValueTypeName="bool",xn.prototype.ValueBufferType=Array,xn.prototype.DefaultInterpolation=ja,xn.prototype.InterpolantFactoryMethodLinear=void 0,xn.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends fi{};bo.prototype.ValueTypeName="color";var Xr=class extends fi{};Xr.prototype.ValueTypeName="number";var yh=class extends jr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)rt.slerpFlat(s,0,a,c-o,a,c,l);return s}},En=class extends fi{InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}};En.prototype.ValueTypeName="quaternion",En.prototype.InterpolantFactoryMethodSmooth=void 0;var bn=class extends fi{constructor(e,t,i){super(e,t,i)}};bn.prototype.ValueTypeName="string",bn.prototype.ValueBufferType=Array,bn.prototype.DefaultInterpolation=ja,bn.prototype.InterpolantFactoryMethodLinear=void 0,bn.prototype.InterpolantFactoryMethodSmooth=void 0;var An=class extends fi{};An.prototype.ValueTypeName="vector";var qr=class{constructor(e="",t=-1,i=[],n=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=Di(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(m0(i[a]).scale(n));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=i.length;s!==a;++s)t.push(fi.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=f0(l);l=Xd(l,1,h),c=Xd(c,1,h),n||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new Xr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],p=n[u];p||(n[u]=p=[]),p.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,u,p,d,f){if(p.length!==0){let v=[],m=[];bp(p,v,m,d),v.length!==0&&f.push(new h(u,v,m))}},n=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let p={},d;for(d=0;d<u.length;d++)if(u[d].morphTargets)for(let f=0;f<u[d].morphTargets.length;f++)p[u[d].morphTargets[f]]=-1;for(let f in p){let v=[],m=[];for(let g=0;g!==u[d].morphTargets.length;++g){let _=u[d];v.push(_.time),m.push(_.morphTarget===f?1:0)}n.push(new Xr(".morphTargetInfluence["+f+"]",v,m))}l=p.length*a}else{let p=".bones["+t[h].name+"]";i(An,p+".position",u,"pos",n),i(En,p+".quaternion",u,"rot",n),i(An,p+".scale",u,"scl",n)}}return n.length===0?null:new this(s,l,n,o)}resetDuration(){let e=0;for(let t=0,i=this.tracks.length;t!==i;++t){let n=this.tracks[t];e=Math.max(e,n.times[n.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function m0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xr;case"vector":case"vector2":case"vector3":case"vector4":return An;case"color":return bo;case"quaternion":return En;case"bool":case"boolean":return xn;case"string":return bn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],i=[];bp(r.keys,t,i,"value"),r.times=t,r.values=i}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var qd={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},xh=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],f=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null}}},g0=new xh,Bs=class{constructor(e){this.manager=e!==void 0?e:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";var bh=class extends Bs{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=qd.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=As("img");function l(){h(),qd.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),n&&n(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Mo=class extends Bs{constructor(e){super(e)}load(e,t,i,n){let s=new Zt,a=new bh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),i,n),s}},So=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wo=class extends So{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zl=new me,Yd=new T,$d=new T,Mh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tn,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var u_=new me,d_=new T,p_=new T;var Sh=class extends Mh{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends So{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Eo=class extends Je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var f_=new me,m_=new me,g_=new me;var v_=new T,__=new rt,y_=new T,x_=new T;var b_=new T,M_=new rt,S_=new T,w_=new T;var wh=class{constructor(e,t,i){let n,s,a;switch(this.binding=e,this.valueSize=i,t){case"quaternion":n=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*i),this._workIndex=5;break;case"string":case"bool":n=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(5*i);break;default:n=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*i)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,n=this.valueSize,s=e*n+n,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==n;++o)i[s+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,s,0,o,n)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,n,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,n=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(i,n,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,n);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,n=i*this._origIndex;e.getValue(t,n);for(let s=i,a=n;s!==a;++s)t[s]=t[n+s%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,n,s){if(n>=.5)for(let a=0;a!==s;++a)e[t+a]=e[i+a]}_slerp(e,t,i,n){rt.slerpFlat(e,t,e,t,e,i,n)}_slerpAdditive(e,t,i,n,s){let a=this._workIndex*s;rt.multiplyQuaternionsFlat(e,a,e,t,e,i),rt.slerpFlat(e,t,e,t,e,a,n)}_lerp(e,t,i,n,s){let a=1-n;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[i+o]*n}}_lerpAdditive(e,t,i,n,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[i+a]*n}}},Bh="\\[\\]\\.:\\/",v0=new RegExp("["+Bh+"]","g"),Jl="[^"+Bh+"]",_0="[^"+Bh.replace("\\.","")+"]",y0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Jl)+/(WCOD+)?/.source.replace("WCOD",_0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl)+"$"),x0=["material","materials","bones","map"],dt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(e){let t=y0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);x0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=class{constructor(r,e,t){let i=t||dt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray],dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Th=class{constructor(e,t,i=null,n=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=n;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:Rr,endingEnd:Rr};for(let c=0;c!==a;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let n=this._clip.duration,s=e._clip.duration,a=s/n,o=n/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let n=this._mixer,s=n.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,n){if(!this.enabled)return void this._updateWeight(e);let s=this._startTime;if(s!==null){let l=(e-s)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;if(this.blendMode===Kf)for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);else for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(n,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;i!==null&&(t*=i.evaluate(e)[0],e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,n=this.time+e,s=this._loopCount,a=i===2202;if(e===0)return s===-1||!a||1&~s?n:t-n;if(i===2200){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(n>=t)n=t;else{if(!(n<0)){this.time=n;break e}n=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),n>=t||n<0){let o=Math.floor(n/t);n-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=e>0?t:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=n;if(a&&!(1&~s))return t-n}return n}_setEndings(e,t,i){let n=this._interpolantSettings;i?(n.endingStart=Cr,n.endingEnd=Cr):(n.endingStart=e?this.zeroSlopeAtStart?Cr:Rr:Xa,n.endingEnd=t?this.zeroSlopeAtEnd?Cr:Rr:Xa)}_scheduleFading(e,t,i){let n=this._mixer,s=n.time,a=this._weightInterpolant;a===null&&(a=n._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=i,this}},b0=new Float32Array(1),Ao=class extends en{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,n=e._clip.tracks,s=n.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let p=n[u],d=p.name,f=h[d];if(f!==void 0)++f.referenceCount,a[u]=f;else{if(f=a[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,d));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;f=new wh(dt.create(i,d,v),p.ValueTypeName,p.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,d),a[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,n=e._clip.uuid,s=this._actionsByClip[n];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,n,i)}let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let s=t[i];s.useCount++==0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let s=t[i];--s.useCount==0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let n=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=n.length,n.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],n=e._cacheIndex;i._cacheIndex=n,t[n]=i,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let s=t[i];--s.referenceCount==0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,n=this._nActiveActions++,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,n=--this._nActiveActions,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_addInactiveBinding(e,t,i){let n=this._bindingsByRootAndName,s=this._bindings,a=n[t];a===void 0&&(a={},n[t]=a),a[i]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,n=i.rootNode.uuid,s=i.path,a=this._bindingsByRootAndName,o=a[n],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[n]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,n=this._nActiveBindings++,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,n=--this._nActiveBindings,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new xo(new Float32Array(2),new Float32Array(2),1,b0),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,n=--this._nActiveControlInterpolants,s=t[n];e.__cacheIndex=n,t[n]=e,s.__cacheIndex=i,t[i]=s}clipAction(e,t,i){let n=t||this._root,s=n.uuid,a=typeof e=="string"?qr.findByName(n,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(i===void 0&&(i=a!==null?a.blendMode:Jf),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Th(this,a,t,i);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let i=t||this._root,n=i.uuid,s=typeof e=="string"?qr.findByName(i,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[n]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,n=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(n,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,n=this._actionsByClip,s=n[i];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete n[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let s in i){let a=i[s].actionByRoot[t];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let n=this._bindingsByRootAndName[t];if(n!==void 0)for(let s in n){let a=n[s];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var Ro=class extends qc{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var T_=new me;var E_=new ae;var A_=new T,R_=new T;var C_=new T;var P_=new T,L_=new me,I_=new me;var U_=new T,D_=new Ee,N_=new Ee;var O_=new T,B_=new T,F_=new T;var k_=new T,z_=new Rs;var H_=new mi;var G_=new T;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Jr(r){let e=window.__ASSETS;return e&&e[r]?e[r]:"assets/"+r}function Jn(r,e={}){return new Promise((t,i)=>new Mo().load(Jr(r),n=>{n.colorSpace=Gt,e.repeat&&(n.wrapS=n.wrapT=Ss),n.anisotropy=e.aniso||1,e.flipY!==void 0&&(n.flipY=e.flipY),t(n)},void 0,i))}async function Mp(r){return(await fetch(Jr(r))).arrayBuffer()}var M0={i16:Int16Array,u16:Uint16Array,i8:Int8Array,u8:Uint8Array,u32:Uint32Array,f32:Float32Array};async function Sp(r){let e=window.__ASSETS&&window.__ASSETS[r+".gz"],t=e?await new Response((await fetch(e)).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():await(await fetch(Jr(r))).arrayBuffer(),i=new Uint32Array(t,0,1)[0];return{meta:JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),arr:a=>new M0[a[2]](t,4+i+a[0],a[1])}}function ct(r,e,t){return new _t(r,e,t)}var Ie=(r,e,t)=>Math.min(t,Math.max(e,r)),wt=(r,e,t)=>r+(e-r)*t,at=r=>(r=Ie(r,0,1),r*r*(3-2*r)),Fh=(r,e,t)=>at((t-r)/(e-r)),ci=(r,e,t,i)=>r+(e-r)*(1-Math.exp(-t*i)),Rn=class{constructor(e){this.s=e>>>0||1}next(){let e=this.s+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}sign(){return this.next()<.5?-1:1}pick(e){return e[Math.floor(this.next()*e.length)]}weighted(e){let t=0;for(let n in e)t+=Math.max(0,e[n]);let i=this.next()*t;for(let n in e)if(i-=Math.max(0,e[n]),i<=0)return n;return Object.keys(e)[0]}};var kh=new rt,S0=new rt,w0=new rt,wp=new Lt,Z_=new T,ni=null;function Ap(r,e,t){let{meta:i,arr:n}=r,s={bones:i.bones,parent:i.parent,bodies:{},clips:{},id:{}};i.bones.forEach((a,o)=>{s.id[a]=o});for(let[a,o]of Object.entries(i.bodies)){let l=new Je,c=n(o.pos),h=new Float32Array(c.length);for(let g=0;g<c.length;g++)h[g]=c[g]*o.scale;l.setAttribute("position",ct(h,3)),l.setAttribute("normal",ct(n(o.nor),3,!0)),l.setAttribute("uv",ct(n(o.uv),2,!0)),l.setAttribute("skinIndex",ct(n(o.joints),4)),l.setAttribute("skinWeight",ct(n(o.weights),4,!0)),l.setIndex(ct(n(o.index),1)),l.boundingSphere=new Vt(new T(0,1.8,0),4);let u=n(o.ib),p=[];for(let g=0;g<i.bones.length;g++)p.push(new me().fromArray(u,g*16));let d=e.meta["@body_"+a],f=new Je,v=e.arr(d.pos),m=new Float32Array(v.length);for(let g=0;g<v.length;g++)m[g]=v[g]*d.scale;f.setAttribute("position",ct(m,3)),f.setAttribute("normal",ct(e.arr(d.nor),3,!0)),f.setAttribute("uv",ct(e.arr(d.uv),2,!0)),f.setAttribute("skinIndex",ct(e.arr(d.joints),4)),f.setAttribute("skinWeight",ct(e.arr(d.weights),4,!0)),f.setIndex(ct(e.arr(d.index),1)),f.boundingSphere=l.boundingSphere,t.set(l,f),s.bodies[a]={geo:l,inv:p,rest:n(o.rest),top:o.hi[1]}}for(let[a,o]of Object.entries(i.clips))s.clips[a]={dur:o.dur,n:o.n,q:n(o.q),hy:T0(o,n(o.t),s.id.HipsCtrl)};return ni=s,s}function T0(r,e,t){let i=r.tb.indexOf(t),n=r.tb.length,s=new Float32Array(r.n);for(let a=0;a<r.n;a++)s[a]=e[(a*n+i)*3+1];return s}var zh=()=>ni.bones.length,Kr=class{constructor(){this.q=new Float32Array(zh()*4),this.y=1.45}copy(e){return this.q.set(e.q),this.y=e.y,this}};function Tp(r,e,t,i){let n=ni.clips[e],s=1/32767,a=n.n-1,o=t/n.dur*a;o=i?(o%a+a)%a:Ie(o,0,a);let l=Math.min(a-1,Math.floor(o)),c=o-l,h=zh()*4,u=l*h,p=u+h;for(let d=0;d<h;d+=4){let f=0;for(let g=0;g<4;g++)f+=n.q[u+d+g]*n.q[p+d+g];let v=f<0?-1:1,m=0;for(let g=0;g<4;g++){let _=(n.q[u+d+g]*(1-c)+n.q[p+d+g]*c*v)*s;r.q[d+g]=_,m+=_*_}m=1/Math.sqrt(m);for(let g=0;g<4;g++)r.q[d+g]*=m}r.y=wt(n.hy[l],n.hy[l+1],c)}function Ep(r,e,t,i){let n=zh()*4;for(let s=0;s<n;s+=4){let a=0;for(let h=0;h<4;h++)a+=e.q[s+h]*t.q[s+h];let o=a<0?-1:1,l=0,c=[0,0,0,0];for(let h=0;h<4;h++)c[h]=e.q[s+h]*(1-i)+t.q[s+h]*i*o,l+=c[h]*c[h];l=1/Math.sqrt(l);for(let h=0;h<4;h++)r.q[s+h]=c[h]*l}r.y=wt(e.y,t.y,i)}var Do=class{constructor(e,t){let i=ni.bodies[e];this.body=e,this.bones=ni.bones.map(n=>{let s=new qn;return s.name=n,s}),ni.parent.forEach((n,s)=>{n>=0&&this.bones[n].add(this.bones[s])}),i.rest&&this.bones.forEach((n,s)=>{n.position.fromArray(i.rest,s*10),n.quaternion.fromArray(i.rest,s*10+3),n.scale.fromArray(i.rest,s*10+7)}),this.hipRest=this.bones[ni.id.HipsCtrl].position.clone(),this.mesh=new Hr(i.geo,t),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.root=new Pt,this.spin=new Pt,this.inner=new Pt,this.root.add(this.spin),this.spin.add(this.inner),this.inner.add(this.mesh),ni.parent.forEach((n,s)=>{n<0&&this.mesh.add(this.bones[s])}),this.mesh.bind(new Gr(this.bones,i.inv),new me),this.head=this.bones[ni.id.Head],this.chest=this.bones[ni.id.UpperChest],this.cur=new Kr,this.tgt=new Kr,this.from=new Kr,this.tmp=new Kr,this.fade=1,this.fadeT=.12,this.state=null,this.up=0,this.wq=ni.bones.map(()=>new rt),this.height=i.top}clip(e,t,i=!0){return Tp(this.tgt,e,t,i),this}blend(e,t,i,n=!0){return Tp(this.tmp,e,t,n),Ep(this.tgt,this.tgt,this.tmp,i),this}turn(e,t,i=0,n=0){return(this.turns||(this.turns=[])).push([ni.id[e],t,i,n]),this}apply(e,t,i=.12){if(e!==this.state&&(this.from.copy(this.cur),this.fade=this.state===null?1:0,this.fadeT=i,this.state=e),this.turns){let a={};for(let c of this.turns)(a[c[0]]=a[c[0]]||[]).push(c);let o=ni.parent,l=this.tgt.q;for(let c=0;c<o.length;c++){kh.fromArray(l,c*4);let h=o[c]>=0?this.wq[o[c]]:w0.identity(),u=this.wq[c].copy(h).multiply(kh);if(a[c]){for(let p of a[c])wp.set(p[1],p[2],p[3],"YXZ"),u.premultiply(S0.setFromEuler(wp));kh.copy(h).invert().multiply(u).normalize().toArray(l,c*4)}}this.turns=null}this.fade=Math.min(1,this.fade+t/this.fadeT),this.fade<1?Ep(this.cur,this.from,this.tgt,at(this.fade)):this.cur.copy(this.tgt);let n=this.cur.q;for(let a=0;a<this.bones.length;a++)this.bones[a].quaternion.fromArray(n,a*4);let s=this.hipRest.y/1.56;this.upS=this.up,this.up=0,this.bones[ni.id.HipsCtrl].position.set(this.hipRest.x,(this.cur.y+this.upS)*s,this.hipRest.z)}dispose(){this.mesh.skeleton.dispose()}};var Hs=3,Tt=r=>(r-1)*Hs,ve={JUMP_T:1.1,JUMP_T_FAST:.86,JUMP_H:2.95,HI_T:1.55,HI_H:6,POGO_T:2.9,POGO_H:10.5,FALL_G:24,ROLL_T:.58,SLAM:34,LANE_T:.29,LANE_T_FAST:.22,HOP_T:.48,HOP_H:.5,STEP:.55,H:1.5,H_ROLL:.7,HW:.34,TRAIN_H:3.5,TRAIN_W:2.6,CAR:8.95,CAR_GAP:.35,RAMP:9,JET_Y:9.2},yt={v0:17.4,acc:.27,accT:30,vmax:33,diffLen:2600,scorePerM:.67,ACT:78,CHASE_START:4.5,CHASE_NEAR:6.5},zs=[],Rp=5;(function(){let e=0,t=0,i=0,n=.02,s=yt.v0+yt.acc*yt.accT,a=o=>o<yt.accT?yt.v0+yt.acc*o:s+(yt.vmax-s)*(1-Math.exp(-(o-yt.accT)*yt.acc/(yt.vmax-s)));for(;zs.length<1400;)t>=i&&(zs.push(a(e)),i+=Rp),t+=a(e)*n,e+=n})();function Cn(r){let e=Ie(r/Rp,0,zs.length-1.001),t=Math.floor(e);return wt(zs[t],zs[t+1],e-t)}var Cp=r=>Ie((r-yt.v0)/(yt.vmax-yt.v0),0,1),Gs=r=>wt(ve.JUMP_T,ve.JUMP_T_FAST,Cp(r)),Pp=r=>wt(ve.LANE_T,ve.LANE_T_FAST,Cp(r));function Lp(r){return Ie(Math.max(0,r)/yt.diffLen,0,1)}var Jt={fov:68,height:4.8,back:7.45,pitch:19,follow:.75,bendY:66e-5,bendX:-.0022},yi=[{id:"remy",name:"Remy",price:0,tag:"Never without his headphones.",body:"medium",acc:[["phones",1.3,0,.08,.02,0,.83]]},{id:"zara",name:"Zara",price:1500,tag:"Gold tips, gold star, gold medals.",body:"feminine",acc:[["dreads",.8,0,0,0,0,.86]]},{id:"tobi",name:"Tobi",price:7e3,tag:"Small, sunny and surprisingly quick.",body:"small",acc:[["straw",2.35,0,.98,.02,-.1]]},{id:"priya",name:"Priya",price:12e3,tag:"Safety first. Speed second.",body:"feminine",acc:[["hardhat",.74,0,.27,.04,0]]},{id:"nico",name:"Nico",price:2e4,tag:"Paints by day, sprints by night.",body:"medium",acc:[["beret",1.4,.1,.92,-.05,0]]},{id:"juno",name:"Juno",price:3e4,tag:"Half human, half upgrade.",body:"feminine",acc:[]},{id:"sterling",name:"Sterling",price:8e4,tag:"Dressed for a gala. Running anyway.",body:"large",acc:[["tophat",.98,0,.36,-.02,-.08]]},{id:"nova",name:"Nova",price:15e4,tag:"One small hop for Nova.",body:"medium",acc:[["@helmet",1.72,0,.42,.02,0],["@pack",1,0,0,0,0]]}],xi=[{id:"plank",name:"Plank",price:0,shape:"round",a:"#ff8f4a",b:"#2f3a5c",glow:"#8fe3ff",tag:"Where every rider starts."},{id:"blaze",name:"Blaze",price:3e3,shape:"fish",a:"#ff4a2a",b:"#ffd23f",glow:"#ff8a2a",tag:"Hot off the line."},{id:"tidal",name:"Tidal",price:6e3,shape:"surf",a:"#17b6d8",b:"#ffffff",glow:"#3ff0ff",tag:"Rides rails like waves."},{id:"neon",name:"Neon",price:12e3,shape:"blade",a:"#241447",b:"#39ff9a",glow:"#ff3fd2",tag:"Glows louder than the city."},{id:"frost",name:"Frost",price:2e4,shape:"sled",a:"#dff3ff",b:"#5aa2ff",glow:"#bfe9ff",tag:"Made in Pine Pass."},{id:"goldie",name:"Goldie",price:45e3,shape:"wing",a:"#ffc52e",b:"#8b45e8",glow:"#fff0a0",tag:"First class, no ticket needed."}],sn={jet:{name:"Jetpack",base:6,per:1.2,color:"#ff7a1a",desc:"Fly over everything and scoop up sky coins."},shoes:{name:"Spring Shoes",base:10,per:2.5,color:"#3fd45a",desc:"Jump high enough to land on a train."},magnet:{name:"Coin Magnet",base:10,per:2.5,color:"#ff4a4a",desc:"Pulls coins in from every lane."},x2:{name:"Double Score",base:10,per:2.5,color:"#4aa3ff",desc:"Doubles your score while it lasts."}};var Vs=[500,1e3,3e3,1e4,6e4,1e5],Ws=Vs.length,Ip=(r,e)=>sn[r].base+sn[r].per*e,No=[{id:"board",name:"Hoverboard",price:300,desc:"Saves you from one crash. Lasts 30 seconds."},{id:"box",name:"Mystery Box",price:500,desc:"Opens straight away."},{id:"booster",name:"Score Booster",price:3e3,desc:"Adds 5 to your multiplier for one run."},{id:"headstart",name:"Headstart",price:2e3,desc:"Blast off for the first 750 m of a run."}],Up=30,Hh=750,Dp=5,Oo=[{w:34,type:"coins",n:250},{w:22,type:"coins",n:500},{w:10,type:"coins",n:1200},{w:3,type:"coins",n:5e3,jackpot:!0},{w:16,type:"board",n:1},{w:4,type:"board",n:3},{w:9,type:"key",n:2},{w:2,type:"headstart",n:1},{w:2,type:"booster",n:1}],Bo=r=>Math.pow(2,r),Gh=7,Vh=["ENGINE","TICKET","SIGNAL","TUNNEL","BRIDGE","JUNGLE","ROCKET","PLANET","CASTLE","GUITAR","WINTER","ISLAND","PIRATE","ORANGE","CIRCUS","MAGNET","THUNDER","COMET","PUZZLE","STATION"],Wh=[500,750,1e3,1500,2500],Kn=[{id:"coins",text:"Collect {n} coins",goals:[200,500,1e3,2e3,3500,5e3]},{id:"scoreRun",run:!0,text:"Score {n} points in one run",goals:[500,1e3,2500,5e3,1e4,18e3,3e4,5e4]},{id:"power",text:"Pick up {n} power-ups",goals:[2,4,8,14,20,30]},{id:"coinsRun",run:!0,text:"Collect {n} coins in one run",goals:[50,100,180,280,400,550,750,1e3]},{id:"distRun",run:!0,text:"Run {n} m in one run",goals:[500,900,1500,2300,3300,4500,6e3]},{id:"jumpsRun",run:!0,text:"Jump {n} times in one run",goals:[10,20,35,50,70,100]},{id:"rollsRun",run:!0,text:"Roll {n} times in one run",goals:[8,15,25,40,60,80]},{id:"jumps",text:"Jump {n} times",goals:[40,100,200,350,600]},{id:"rolls",text:"Roll {n} times",goals:[30,80,150,300,500]},{id:"jets",text:"Fly with the Jetpack {n} times",goals:[1,3,6,10,15]},{id:"pogos",text:"Bounce on a Pogo {n} times",goals:[1,3,6,10,15]},{id:"magnets",text:"Pick up {n} Coin Magnets",goals:[1,4,8,14,20]},{id:"boardsUsed",text:"Use {n} hoverboards",goals:[1,2,4,7,10]},{id:"roofRun",run:!0,text:"Run {n} m on train roofs in one run",goals:[60,150,300,500,800]},{id:"dodgeRun",run:!0,text:"Dodge {n} oncoming trains in one run",goals:[2,4,7,10,15]},{id:"nearRun",run:!0,text:"Get {n} near misses in one run",goals:[2,4,7,11,16]},{id:"stumbles",text:"Stumble {n} times",goals:[2,6,12,20]},{id:"boxes",text:"Open {n} Mystery Boxes",goals:[1,3,6,10]},{id:"lanes",text:"Change lanes {n} times",goals:[80,250,500,900,1500]},{id:"letters",text:"Find {n} letters",goals:[2,5,10,18,30]}],Np=30,Fo=r=>250+r*150,Qn=[{id:"nojump",name:"Feet on the ground",text:"Score 150 in one run without jumping or rolling",stat:"noJumpScore",goal:150,keys:3},{id:"inline",name:"Straight and narrow",text:"Score 100 without changing lane",stat:"noLaneScore",goal:100,keys:3},{id:"runs",name:"Season ticket",text:"Finish 25 runs",stat:"runs",goal:25,keys:3},{id:"missions",name:"On a mission",text:"Complete 9 missions",stat:"missions",goal:9,keys:4},{id:"dist",name:"Long hauler",text:"Run 50,000 m in total",stat:"dist",goal:5e4,keys:5},{id:"crew",name:"Full carriage",text:"Own 4 runners",stat:"crewOwned",goal:4,keys:5},{id:"districts",name:"Grand tour",text:"Run through all 5 districts in one run",stat:"bestDistricts",goal:5,keys:6},{id:"best",name:"Express service",text:"Score 25,000 in one run",stat:"best",goal:25e3,keys:8}],Vi=528,Kt=[{id:"maple",name:"Maple Yard"},{id:"harbour",name:"Harbour Line"},{id:"pine",name:"Pine Pass"},{id:"neon",name:"Neon Quarter"},{id:"canyon",name:"Red Canyon"}],er=r=>Math.floor(Math.max(0,r)/Vi);var Op=Math.PI*2,{sin:tt,cos:ty,abs:E0,min:iy,max:Bp}=Math,ri={run(r,e,t){r.clip("run",e);let i=e/.667*Op,n=t.lean||0;r.turn("Spine",.1,n*.25,0).turn("Hips",.05,n*.45,-n*.18).turn("Head",-.16,n*.2,0),r.turn("LeftArm",0,0,.12).turn("RightArm",0,0,-.12),r.turn("Chest",0,tt(i)*.1,0),r.up=0},lane(r,e,t){let i=Ie(t.u,0,1),n=t.d,s=tt(i*Math.PI);r.clip("run",.12),r.turn("Hips",.12,-n*.5*s,n*.42*s).turn("Spine",.12,-n*.2*s,-n*.18*s).turn("Head",-.1,n*.25*s,-n*.2*s);let a=n<0?1:0;r.turn("LeftArm",-.2,0,(a?1.5:1)*s).turn("RightArm",-.2,0,-(a?1:1.5)*s),r.turn("LeftUpLeg",(a?-.7:.35)*s,0,(a?.35:.1)*s).turn("RightUpLeg",(a?.35:-.7)*s,0,-(a?.1:.35)*s)},jump(r,e,t){let i=Ie(t.v,-1,1),n=Bp(0,i),s=Bp(0,-i),a=t.style||0;if(r.clip("jump",.25,!1),r.turn("Spine",.05-.3*n+.15*s,0,0).turn("Head",.1-.25*n+.15*s),a===1)r.turn("LeftUpLeg",-.75,0,.1).turn("LeftLeg",-.2+.3*s).turn("RightUpLeg",.9-.3*s,0,0).turn("RightLeg",.6),r.turn("RightArm",-1.5,0,-.5).turn("LeftArm",.5,0,.9);else{r.turn("LeftUpLeg",-.25+.45*s,0,.18).turn("RightUpLeg",.25+.1*s,0,-.18).turn("RightLeg",.35);let o=tt(e*22)*.12*s;r.turn("LeftArm",-.2,0,1.25+.7*n+.35*s+o).turn("RightArm",-.2,0,-1.25-.7*n-.35*s-o),r.turn("LeftForeArm",0,0,.35).turn("RightForeArm",0,0,-.35)}},land(r,e){r.clip("crouch",.42*(1-at(e/.18))*.6,!1),r.turn("LeftArm",0,0,.5).turn("RightArm",0,0,-.5)},roll(r,e,t){r.clip("crouch",.42,!1),r.turn("Spine",.55).turn("Chest",.4).turn("UpperChest",.3).turn("Neck",.45).turn("Head",.4),r.turn("LeftUpLeg",-.85,0,.12).turn("RightUpLeg",-.85,0,-.12).turn("LeftLeg",.65).turn("RightLeg",.65),r.turn("LeftArm",-.75,0,.1).turn("RightArm",-.75,0,-.1).turn("LeftForeArm",-.7).turn("RightForeArm",-.7)},stumble(r,e){r.clip("run",e*.9);let t=tt(e*17),i=1-at(e/.75);r.turn("Spine",.6*i,t*.2*i,t*.25*i).turn("Head",-.35*i,0,-t*.2*i),r.turn("LeftArm",-1.2*i+t*.6*i,0,1.3*i).turn("RightArm",-1.2*i-t*.6*i,0,-1.3*i)},surf(r,e,t){let i=t.lean||0,n=t.air||0,s=tt(e*3.1),a=tt(e*2.3+1);r.clip("crouch",.2-.04*s+.1*n,!1),r.turn("Hips",.05,1.05,i*.1).turn("Spine",.15+n*.15,-.35,-.04*s).turn("Chest",.05,-.25,0).turn("Head",-.1,-.5,0),r.turn("LeftUpLeg",0,0,.42).turn("RightUpLeg",0,0,-.42).turn("LeftFoot",0,0,-.3).turn("RightFoot",0,0,.3),r.turn("LeftArm",0,.2,1+.15*s+i*.4+n*.5).turn("RightArm",0,0,-1.05-.15*a+i*.4-n*.5),r.turn("LeftForeArm",-.2,0,.2).turn("RightForeArm",-.3,0,-.25)},fly(r,e,t){let i=t.lean||0,n=tt(e*5),s=tt(e*4.1+2);r.clip("jump",.25,!1),r.turn("Hips",.62,-i*.3,-i*.5).turn("Spine",-.12,0,0).turn("Head",-.5,0,0),r.turn("LeftUpLeg",.55+n*.12,0,.1).turn("RightUpLeg",.3-n*.12,0,-.1).turn("LeftLeg",-.35).turn("RightLeg",-.2+.15*n),r.turn("RightArm",-2.3+.06*s,0,-.1).turn("LeftArm",.35,0,.75+.08*n).turn("LeftForeArm",0,0,.3)},spring(r,e,t){r.clip("jump",.25,!1);let i=tt(e*6);r.turn("Spine",-.15).turn("Head",-.1).turn("LeftUpLeg",-.1,0,.2).turn("RightUpLeg",.2,0,-.2),r.turn("LeftArm",-.1,0,2.3+i*.1).turn("RightArm",-.1,0,-2.3-i*.1)},crash(r,e){let t=at(e/.12),i=Ie((e-.45)/.5,0,1);r.clip(i>0?"death":"jump",i>0?.25+i*.48:.25,!1);let n=t*(1-at(i*1.6));r.turn("LeftArm",0,0,1.9*n).turn("RightArm",0,0,-1.9*n).turn("LeftUpLeg",.1*n,0,.65*n).turn("RightUpLeg",.1*n,0,-.65*n).turn("LeftLeg",.5*n).turn("RightLeg",.5*n).turn("Head",-.3*n,.5*n,0)},caught(r,e){r.clip("jump",.25,!1);let t=tt(e*9),i=tt(e*7.3);r.turn("Spine",.15,0,.05*i).turn("Head",.2,.25*tt(e*2.2),.1*t),r.turn("LeftArm",-.3,0,.7+.25*t).turn("RightArm",-.3,0,-.7+.25*i).turn("LeftUpLeg",.35*t,0,.1).turn("RightUpLeg",-.35*t,0,-.1).turn("LeftLeg",.3+.3*i).turn("RightLeg",.3-.3*i)},idle(r,e){r.clip("idle",e),r.turn("Head",.03*tt(e*1.1),.22*tt(e*.7),0).turn("Spine",0,.06*tt(e*.7),.02*tt(e*1.3))},groove(r,e){r.clip("idle",e);let t=e*Op*.98,i=tt(t),n=E0(tt(t/2)),s=at((tt(e*.55)-.55)*5);r.up=-n*.09,r.turn("Hips",0,.12*tt(t/2),.07*tt(t/2)).turn("Spine",.05*n,-.12*tt(t/2),-.06*tt(t/2)).turn("Head",.14*n,.12*tt(e*.8),.08*tt(t/2)),r.turn("LeftUpLeg",-.16*n).turn("RightUpLeg",-.16*n).turn("LeftLeg",.32*n).turn("RightLeg",.32*n).turn("LeftFoot",-.16*n).turn("RightFoot",-.16*n),r.turn("LeftArm",-.35-.12*i,0,.18).turn("LeftForeArm",-.7-.15*i),r.turn("RightArm",wt(-.35+.12*i,-.2,s),0,-wt(.18,2.3,s)).turn("RightForeArm",wt(-.7+.15*i,0,s),0,s*(-.3+.45*tt(e*9)))},cheer(r,e){let t=e*1.7%1,i=tt(t*Math.PI);r.clip("idle",e),r.up=i*.55,r.turn("Spine",-.12*i).turn("Head",-.15*i).turn("LeftArm",-.1,0,2.2+.3*i).turn("RightArm",-.1,0,-2.2-.3*i).turn("LeftForeArm",0,0,.3*i).turn("RightForeArm",0,0,-.3*i),r.turn("LeftUpLeg",-.5*i,0,.15*i).turn("RightUpLeg",.35*i,0,-.15*i).turn("LeftLeg",.9*i).turn("RightLeg",.6*i)},sad(r,e){r.clip("idle",e*.6),r.turn("Spine",.22).turn("Neck",.2).turn("Head",.3+.03*tt(e*1.4),.2*tt(e*1.4),0).turn("LeftArm",.05,0,-.04).turn("RightArm",.05,0,.04)}};var Ke={uBendY:{value:Jt.bendY},uBendX:{value:Jt.bendX},uBendS:{value:Jt.back},uGlow:{value:0},uTime:{value:0},uRim:{value:new Ee(16777215)},uRimK:{value:.1},uSunD:{value:new T(0,1,0)},uSunC:{value:new Ee},uHemiS:{value:new Ee},uHemiG:{value:new Ee},uFogC:{value:new Ee},uFogN:{value:50},uFogF:{value:150},uShMap:{value:null},uShM:{value:new me}},A0=`
uniform float uBendY; uniform float uBendX; uniform float uBendS;
`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
vec4 wPos = modelMatrix * mvPosition;
float bz = max( 0.0, cameraPosition.z - wPos.z - uBendS );
vec4 bent = wPos; bent.y -= uBendY * bz * bz; bent.x += uBendX * bz * bz;
mvPosition = viewMatrix * bent;
gl_Position = projectionMatrix * mvPosition;`;function C0(r,e,t="",i="",n="",s="",a=""){return r.onBeforeCompile=o=>{Object.assign(o.uniforms,Ke),o.vertexShader=A0+t+`
`+o.vertexShader.replace("#include <project_vertex>",R0+`
`+i),o.fragmentShader=`uniform float uGlow; uniform float uTime; uniform vec3 uRim; uniform float uRimK;
`+n+`
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+s).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+a)},r.customProgramCacheKey=()=>e,r}function Oi(r,e="b"){return C0(r,"bend-"+e+r.type)}var P0=`vec3 scr( vec3 c ) { return 1.055 * pow( max( c, 0.0032 ), vec3( 0.41667 ) ) - 0.055; }
`,zp=`uniform float uBendY, uBendX, uBendS, uGlow, uRimK, uFogN, uFogF; uniform vec3 uRim, uSunD, uSunC, uHemiS, uHemiG, uFogC; uniform mat4 uShM;
`+P0,L0=.38,I0=`uniform sampler2D uShMap; varying vec3 vSh;
  float shTap( ivec2 p ) { return step( vSh.z, dot( texelFetch( uShMap, p, 0 ), vec4( 255.0 / 256.0, 255.0 / 65536.0, 255.0 / 16777216.0, 1.0 / 16777216.0 ) ) ); }
  float shade() { if ( vSh.x < 0.002 || vSh.x > 0.998 || vSh.y < 0.002 || vSh.y > 0.998 || vSh.z > 1.0 ) return 1.0;
    vec2 q = vSh.xy * 1024.0 - 0.5, f = fract( q ); ivec2 p = ivec2( q ); return mix( mix( shTap( p ), shTap( p + ivec2( 1, 0 ) ), f.x ), mix( shTap( p + ivec2( 0, 1 ) ), shTap( p + ivec2( 1, 1 ) ), f.x ), f.y ); }
`;function Qr(r={}){let e=!r.single,t=new St({side:r.double?Zn:Eh,vertexShader:`attribute vec4 aCol; ${e?"attribute vec3 iA; attribute vec3 iB;":""} varying vec3 vC; ${r.map?"varying vec3 vD;":""} ${r.shadow?"varying vec3 vS; varying vec3 vSh;":""} ${r.water?"varying vec3 vW;":""}
      ${zp}
      void main() {
        mat4 M = modelMatrix${e?" * instanceMatrix":""}; vec4 w = M * vec4( position, 1.0 ); vec3 n = normalize( mat3( M ) * normal );
        float bz = max( 0.0, cameraPosition.z - w.z - uBendS ); vec4 b = w; b.y -= uBendY * bz * bz; b.x += uBendX * bz * bz;
        vec4 mv = viewMatrix * b; gl_Position = projectionMatrix * mv;
        vec3 c = pow( aCol.rgb, vec3( 2.2 ) ); float s = floor( aCol.a * 255.0 + 0.5 ); ${e?"if ( s == 1.0 ) c *= iA; else if ( s == 2.0 ) c *= iB;":""}
        vec3 e = vec3( 0.0 ); if ( s == 3.0 ) { e = mix( vec3( 1.0, 0.72, 0.30 ), vec3( 1.0, 0.86, 0.55 ), fract( w.y * 0.37 ) ) * uGlow * 1.15; c *= 1.0 - uGlow * 0.7; }
        float rim = 1.0 - max( 0.0, dot( normalize( cameraPosition - b.xyz ), n ) ); e += ( uRim * ( rim * rim * rim * uRimK )${r.shine?" + 0.42":""} ) * c;
        vec3 sun = uSunC * max( 0.0, dot( n, uSunD ) ), sky = mix( uHemiG, uHemiS, 0.5 * n.y + 0.5 ); float f = smoothstep( uFogN, uFogF, -mv.z );
        vC = scr( mix( c * ( sky + sun ) * 0.3183 + e, uFogC, f ) );
        ${r.shadow?`vS = scr( mix( c * ( sky + sun * ${L0} ) * 0.3183 + e, uFogC, f ) ); vSh = ( uShM * vec4( w.xyz + n * 0.05, 1.0 ) ).xyz; vSh.z -= 0.0012;`:""}
        ${r.dull?"vC *= 1.0 - 0.288 * mix( 0.5, 0.2, smoothstep( 4.8, 7.0, abs( w.x ) ) ) * ( 1.0 - f );":""}
        ${r.map?"vD = vec3( w.xz * 0.19, s > 3.5 ? 0.0 : mix( 0.5, 0.2, smoothstep( 4.8, 7.0, abs( w.x ) ) ) * ( 1.0 - f ) );":""} ${r.water?"vW = vec3( w.xz * vec2( 0.55, 0.16 ), s > 3.5 ? 1.0 - f : 0.0 );":""}
      }`,fragmentShader:`varying vec3 vC; ${r.map?"varying vec3 vD; uniform sampler2D uDet;":""} ${r.shadow?"varying vec3 vS;"+I0:""} ${r.water?"varying vec3 vW; uniform float uTime;":""}
      void main() { vec3 c = vC; ${r.shadow?"vec3 g = vC - vS; if ( g.x + g.y + g.z > 0.03 ) c = vC - g * ( 1.0 - shade() );":""}
      ${r.water?"if ( vW.z > 0.0 ) { float t = uTime, w = sin( vW.x * 2.1 + t * 1.3 + sin( vW.y * 3.0 + t ) * 1.4 ) * sin( vW.y * 5.3 - t * 1.1 + sin( vW.x * 1.7 ) ); c += ( vec3( 0.2, 0.1, 0.08 ) * smoothstep( 0.25, 0.9, w ) + ( 1.0 - c ) * 0.75 * smoothstep( 0.86, 0.97, w ) ) * vW.z; }":""} gl_FragColor = vec4( c${r.map?" * ( 1.0 + vD.z * ( texture2D( uDet, vD.xy ).g * 1.348 - 1.0 ) )":""}, 1.0 ); }`});return t.uniforms={uDet:{value:r.map||null},...Ke},t}function Xh(r,e){let t=new St({vertexShader:`#include <common>
#include <skinning_pars_vertex>
 varying vec3 vL; ${r?"varying vec2 vT;":"attribute vec3 color;"} ${zp}
      void main() {
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        vec4 w = modelMatrix * vec4( transformed, 1.0 ); vec3 n = normalize( mat3( modelMatrix ) * objectNormal ); float bz = max( 0.0, cameraPosition.z - w.z - uBendS ); w.y -= uBendY * bz * bz; w.x += uBendX * bz * bz;
        gl_Position = projectionMatrix * viewMatrix * w; vec3 l = ( mix( uHemiG, uHemiS, 0.5 * n.y + 0.5 ) + uSunC * max( 0.0, dot( n, uSunD ) ) ) * 0.3183;
        ${r?`vL = scr( l + ${e} ); vT = uv;`:`vL = scr( color * l + vec3( ${e} ) );`}
      }`,fragmentShader:r?"varying vec3 vL; varying vec2 vT; uniform sampler2D map; void main() { gl_FragColor = vec4( texture2D( map, vT ).rgb * vL, 1.0 ); }":"varying vec3 vL; void main() { gl_FragColor = vec4( vL, 1.0 ); }"});return t.uniforms={map:{value:r},...Ke},t}function es(r,e=1){let t=r.clone();return t.colorSpace=_n,t.anisotropy=e,t.needsUpdate=!0,t}function tr(r,e){let t=r.meta[e];if(!t)throw new Error("no model "+e);let i=r.arr(t.p),n=new Float32Array(i.length);for(let a=0;a<i.length;a++)n[a]=i[a]*t.s;let s=new Je;return s.setAttribute("position",new _t(n,3)),s.setAttribute("normal",new _t(r.arr(t.n),3,!0)),s.setAttribute("aCol",new _t(r.arr(t.c),4,!0)),s.setIndex(new _t(r.arr(t.i),1)),s.userData.box=t.b,s.boundingSphere=new Vt(new T,1e5),s}var U0=new me,D0=new rt,N0=new T,O0=new T,Fp=new Lt,B0=[1,1,1],jh=new Map;function kp(r){if(typeof r!="string")return r||B0;if(!jh.has(r)){let e=new Ee(r);jh.set(r,[e.r,e.g,e.b])}return jh.get(r)}var an={near:30,far:70,margin:0},ko=class{constructor(e){this.parent=e,this.sets=new Map,this.all=[],this.P=Array.from({length:5},()=>[0,0,0,0]),this.F=new Tn,this.PM=new me}define(e,t,i,n,s,a){let o=t[0].userData.box,l={L:[],cx:(o[0]+o[3])/2,cy:(o[1]+o[4])/2,cz:(o[2]+o[5])/2,r:Math.hypot(o[3]-o[0],o[4]-o[1],o[5]-o[2])/2,shadow:s,big:1},c=/^(g_|track|water|quay)/.test(e);l.big=c?1:Math.min(2.2,Math.max(1,l.r/6)),l.keep=/^ship/.test(e)?3.4:Math.min(1.3,l.big),t.forEach((h,u)=>{if(!h){l.L[u]=l.L[u-1];return}let p=new Ro(new Float32Array(n*6),6),d=new Cs(p,3,0),f=new Cs(p,3,3);p.setUsage(ks),h.setAttribute("iA",d),h.setAttribute("iB",f);let v=new vi(new Float32Array(n*16),16);v.setUsage(ks);let m=u===2&&i[2]||i[0],g=new Vr(h,m,n);g.instanceMatrix=v,g.frustumCulled=!1,g.count=0,g.visible=!1,g.castShadow=!!s&&u<2,g.name=e,g.renderOrder=c?1:u===2?.5:0,this.parent.add(g);let _={mesh:g,buf:p,im:v,n:0,cap:n,plain:m,mat:i,recv:a&&u<2};l.L[u]=_,this.all.push(_)}),this.sets.set(e,l)}setShadows(e){for(let t of this.all)t.mesh.material=e&&t.recv?t.mat[1]:t.plain}has(e){return this.sets.has(e)}begin(e){for(let t of this.all)t.n=0;this.cam=e.position,this.F.setFromProjectionMatrix(this.PM.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.F.planes.forEach((t,i)=>{if(i===4)return;let n=this.P[i>4?4:i];n[0]=t.normal.x,n[1]=t.normal.y,n[2]=t.normal.z,n[3]=t.constant})}add(e,t,i,n,s=0,a=1,o=a,l=a,c=null,h=null,u=0,p=0){let d=this.sets.get(e);if(!d)return;let f=Math.cos(s),v=Math.sin(s),m=d.cx*a,g=d.cz*l,_=this.cam.z-n,y=Math.max(0,_-Ke.uBendS.value),x=y*y,b=t+m*f+g*v+Ke.uBendX.value*x,M=i+d.cy*o-Ke.uBendY.value*x,P=n-m*v+g*f,L=d.r*Math.max(a,o,l)*1.08+.6+(d.shadow?an.margin:0);for(let $ of this.P)if($[0]*b+$[1]*M+$[2]*P+$[3]<-L)return;let O=Math.max(_,Math.abs(t-this.cam.x)),z=d.L[O<an.near*d.keep?0:O<an.far*d.big?1:2];if(z.n>=z.cap)return;Fp.set(u,s,p,"YXZ"),U0.compose(N0.set(t,i,n),D0.setFromEuler(Fp),O0.set(a,o,l)).toArray(z.im.array,z.n*16);let V=kp(c),H=kp(h),q=z.buf.array,j=z.n*6;q[j]=V[0],q[j+1]=V[1],q[j+2]=V[2],q[j+3]=H[0],q[j+4]=H[1],q[j+5]=H[2],z.n++}end(){for(let e of this.all)e.mesh.count=e.n,e.mesh.visible=e.n>0,e.n&&(e.im.clearUpdateRanges(),e.im.addUpdateRange(0,e.n*16),e.im.needsUpdate=!0,e.buf.clearUpdateRanges(),e.buf.addUpdateRange(0,e.n*6),e.buf.needsUpdate=!0)}};var ir=Math.PI*2,Qt=null;function Vp(r){Qt=r,Qt.acmat=Qr({single:!0,double:!0})}var zo=new Map,Xs=new Map;function Wp(r,e){r.traverse(t=>{if(!t.isMesh)return;let i=t.userData.full||(t.userData.full=t.geometry),n=e&&Xs.get(i)||i;t.geometry!==n&&(t.geometry=n)})}function Bi(r){if(!zo.has(r)){let t=[Qt.custom,Qt.props,Qt.acc].find(i=>i.meta[r]);zo.set(r,tr(t,r)),Qt.lods.meta[r+"~1"]&&Xs.set(zo.get(r),tr(Qt.lods,r+"~1"))}let e=new $e(zo.get(r),Qt.acmat);return e.frustumCulled=!1,e.castShadow=!0,e}function Pn(r,e,t=1){let i=new $e(new ii(1,1),Oi(new gi({map:Qt.glow,color:r,transparent:!0,opacity:t,blending:Yr,depthWrite:!1,fog:!1}),"g"));return i.scale.setScalar(e),i.frustumCulled=!1,i.renderOrder=3,i}var qh=new Map;function F0(r){return qh.has(r)||qh.set(r,Xh(es(Qt.skins[r],2),"0.016")),qh.get(r)}var Hp=new me,Gp=new me,k0=new Lt,z0=new rt,js=new T,H0=new T;function ts(r,e,t,i,n,s,a=1,o=0,l=0,c=1){let h=r.bones.findIndex(p=>p.name===e),u=r.mesh.skeleton.boneInverses[h];return Hp.copy(u).invert(),js.setFromMatrixPosition(Hp),Gp.compose(js.set(js.x+i,js.y+n,js.z+s),z0.setFromEuler(k0.set(o,l,0)),H0.set(a,a*c,a)),t.matrixAutoUpdate=!1,t.matrix.copy(u).multiply(Gp),r.bones[h].add(t),t}function G0(r){let e=new Do(r.body,F0(r.id)),t=r.body==="feminine"||r.body==="large";e.headK=t?1.34:1,e.k=ve.H/(t?3.36:r.body==="small"?3.6:3.77),e.inner.scale.setScalar(e.k);for(let[i,n,s,a,o,l,c]of r.acc)if(i==="@helmet"){let h=new Pt,u=new $e(new Ni(.5,20,14),Oi(new yo({color:12576511,transparent:!0,opacity:.13,shininess:120,specular:16777215,depthWrite:!1}),"h")),p=new $e(new Os(.4,.075,8,24),Oi(new Wr({color:16738859}),"t"));u.renderOrder=2,p.rotation.x=Math.PI/2,p.position.y=-.33;let d=new $e(new Ni(.5,16,10,0,ir,0,.75),Oi(new Wr({color:16054011}),"t"));d.scale.setScalar(1.03),d.rotation.x=-.75,h.add(u,p,d),ts(e,"Head",h,s,a,o,n,l)}else if(i==="@pack"){let h=Bi("jetpack").clone();ts(e,"UpperChest",h,0,-.42,-.5,1.05)}else{let h=Bi(i).clone();if(ts(e,"Head",h,s,a,o,n,l,0,c||1),i==="dreads"){let u=new $e(new Ni(.42,16,10,0,ir,0,1.6),Oi(new Wr({color:2823954}),"t"));u.position.set(0,.42,0),h.add(u)}}return e}var Ho=class{constructor(e){this.scene=e,this.root=new Pt,e.add(this.root),this.shadow=new $e(new ii(1,1).rotateX(-Math.PI/2),Oi(new gi({map:Qt.glow,color:1182768,transparent:!0,opacity:.5,depthWrite:!1}),"sh")),this.shadow.renderOrder=1,this.shadow.frustumCulled=!1,e.add(this.shadow),this.jet=Bi("jetpack").clone(),this.flames=[-1,1].map(t=>{let i=new $e(new Is(.13,1,10,1,!0).translate(0,-.5,0),Oi(new gi({color:16753210,transparent:!0,opacity:.85,blending:Yr,depthWrite:!1,fog:!1,side:Zn}),"g"));i.position.set(t*.2,-.12,0),this.jet.add(i);let n=i.clone();return n.material=i.material.clone(),Oi(n.material,"g"),n.material.color.set(16773808),n.scale.set(.5,.6,.5),this.jet.add(n),i.core=n,i}),this.springs=[Bi("spring").clone(),Bi("spring").clone()],this.pogo=Bi("pogo").clone(),this.pogo.visible=!1,this.root.add(this.pogo),this.stars=new Pt;for(let t=0;t<4;t++){let i=Bi("star").clone();i.scale.setScalar(.16),i.position.set(Math.cos(t*ir/4)*.42,0,Math.sin(t*ir/4)*.42),this.stars.add(i)}this.stars.visible=!1,this.root.add(this.stars),this.t=0,this.st="",this.stT=0,this.runT=0,this.lean=0,this.tilt=0,this.yaw=0}setCrew(e){this.k&&(this.root.remove(this.k.root),this.k.dispose()),this.crew=e;let t=this.k=G0(yi.find(i=>i.id===e)||yi[0]);this.root.add(t.root),ts(t,"UpperChest",this.jet,0,-.45,-.52,1.35),ts(t,"LeftFoot",this.springs[0],.02,-.72,.12,1.5),ts(t,"RightFoot",this.springs[1],-.02,-.72,.12,1.5),this.jet.visible=!1,this.springs.forEach(i=>{i.visible=!1}),this.st=""}setBoard(e){this.board&&this.root.remove(this.board);let t=xi.find(s=>s.id===e)||xi[0];this.boardId=e,this.board=new Pt;let i=Bi("b_"+t.shape).clone();i.scale.setScalar(.92),this.board.add(i);let n=Pn(t.glow,2.3,.6);n.rotation.x=-Math.PI/2,n.scale.set(1.5,2.6,1),n.position.y=-.1,this.board.add(n),this.glow=n,this.board.visible=!1,this.root.add(this.board)}slim(e){(this.thin!==e||this.thinK!==this.k||this.thinB!==this.board)&&(this.thin=e,this.thinK=this.k,this.thinB=this.board,Wp(this.root,e))}update(e,t,i,n){let s=this.k;if(!s)return;this.t+=e;let a=b=>(b!==this.st?(this.st=b,this.stT=0):this.stT+=e,b);s.head.scale.setScalar(s.headK);let o=0,l=.12,c=0,h=0,u=0,p=0,d=0,f=Math.PI;if(this.jet.visible=!1,this.pogo.visible=!1,this.springs.forEach(b=>{b.visible=!1}),this.stars.visible=!1,this.board.visible=!1,i!=="run"){this.root.position.y=0,s.spin.rotation.set(0,0,0),s.spin.position.set(0,0,0),s.inner.position.set(0,0,0),ri[i](s,this.t,{}),a(i),s.apply(i,e,.25),this.shadowAt(0,1);return}let v=Ie(t.speed/17.4,.6,1.9),m=Tt(t.lane)-t.x;if(this.lean=ci(this.lean,Ie(m*.6,-1,1),12,e),this.runT+=e*(.78+.34*v),t.alive)if(t.flying)ri.fly(s,this.t,{lean:-this.lean}),a("fly"),this.jet.visible=!0,l=.22,p=-this.lean*.15;else if(t.pogo>0){let b=t.airT/ve.POGO_T;a("spring"),ri.spring(s,this.t,{}),b>.2&&b<.5&&(h=ir*at((b-.2)/.3)),this.pogo.visible=b<.62,this.pogo.position.set(0,-.62,.1),this.pogo.scale.setScalar(1.1)}else if(t.boardT>0){let b=t.grounded?0:1;this.air=ci(this.air||0,b,10,e),t.roll>0?(ri.surf(s,this.t,{lean:-this.lean}),s.clip("crouch",.42,!1),s.turns=null,ri.surf(s,this.t,{air:1}),a("surfduck"),u=-.34):(ri.surf(s,this.t,{lean:-this.lean,air:this.air}),a("surf")),this.board.visible=!0,d=.3+Math.sin(this.t*7)*.04+(t.roll>0?-.12:0),this.board.position.y=d-.17,this.board.rotation.set(b?-t.vy*.025:0,this.lean*-.35,-this.lean*.45),p=-this.lean*.3,this.glow.material.opacity=.5+.2*Math.sin(this.t*12)}else if(t.roll>0){let b=1-t.roll/ve.ROLL_T;a("roll"),ri.roll(s,0,{}),c=ir*at(Ie((b-.08)/.8,0,1)),u=-.42*Math.sin(Math.min(1,b*1.15)*Math.PI)**.5,l=.07}else if(t.grounded)t.stumT<.7?(a("stumble"),ri.stumble(s,t.stumT),l=.06):t.hop<1?(a("lane"),ri.lane(s,0,{u:t.hop,d:t.hopD}),o=ve.HOP_H*Math.sin(t.hop*Math.PI),l=.08):t.landT<.13&&this.st.startsWith("jump")?(ri.land(s,t.landT),s.apply("land",e,.05)):(a("run"),ri.run(s,this.runT,{lean:-this.lean}),l=.13);else{let b=Ie(t.vy/(t.airV||10),-1,1),M=t.shoes>0&&t.jumps;if(a("jump"+t.jumpStyle),ri.jump(s,this.stT,{v:b,style:t.jumpStyle===1?1:0}),t.jumpStyle===2&&t.vy!==0&&t.airV>9){let P=2*t.airV/t.g;h=ir*at(Ie((t.airT/P-.12)/.62,0,1))}l=.09,p=-this.lean*.12,M&&this.springs.forEach(P=>{P.visible=!0})}else{let b=t.crashKind==="caught",M=a(b?"caught":"crash");ri[M](s,this.stT,{}),l=.08,b?d=.55*at(this.stT/.35):t.crashKind!=="barrier"?d=.5*(1-Fh(.4,.75,this.stT)):d=.12*(1-Fh(.4,.75,this.stT))}t.shoes>0&&t.alive&&!t.flying&&!t.pogo&&t.boardT<=0&&(this.springs.forEach(b=>{b.visible=!0}),d+=t.roll>0?0:.24),t.near>0&&t.alive&&t.stumbles&&(this.stars.visible=!0,this.stars.position.y=ve.H+.35+(d||0),this.stars.rotation.y=this.t*5),s.apply(this.st,e,l),this.root.position.set(t.x,t.y,-t.s),this.root.rotation.set(0,0,0),s.root.rotation.y=f,s.root.position.y=d+o;let g=.62;s.spin.position.y=g+u,s.inner.position.y=-g,s.spin.rotation.set(c,h,p),this.jet.visible&&this.flames.forEach((b,M)=>{let P=.75+Math.random()*.7;b.scale.set(1,P,1),b.core.position.copy(b.position),b.core.scale.set(.5,P*.6,.5)}),s.root.visible=!(t.alive&&t.inv>.06&&!t.flying&&Math.floor(this.t*15)%2);let _=n?n.laneTop(Ie(Math.round(t.x/Tt(2))+1,0,2),t.s):0,y=t.y>=_-ve.STEP?_:0;this.shadow.position.set(t.x,y+.07,-t.s);let x=t.y-y+o;this.shadowAt(x,t.flying?.6:1)}shadowAt(e,t){let i=1.7*Ie(1-e*.05,.5,1);this.shadow.scale.set(i,1,i*.9),this.shadow.material.opacity=.62*t*Ie(1-e*.045,.3,1)}},Go=class{constructor(e){let{meta:t,arr:i}=Qt.robot,n=t.mesh,s=new Je,a=i(n.pos),o=new Float32Array(a.length);for(let x=0;x<a.length;x++)o[x]=a[x]*n.scale;let l=i(n.col),c=new Float32Array(l.length);for(let x=0;x<l.length;x++)c[x]=Math.pow(l[x]/255,2.2);s.setAttribute("position",ct(o,3)),s.setAttribute("normal",ct(i(n.nor),3,!0)),s.setAttribute("color",ct(c,3)),s.setAttribute("skinIndex",ct(i(n.joints),4)),s.setAttribute("skinWeight",ct(i(n.weights),4,!0)),s.setIndex(ct(i(n.index),1));let h=i(t.rest),u=t.bones.map((x,b)=>{let M=new qn;return M.name="b"+b,M.position.fromArray(h,b*10),M.quaternion.fromArray(h,b*10+3),M.scale.fromArray(h,b*10+7),M}),p=i(n.ib),d=u.map((x,b)=>new me().fromArray(p,b*16));this.mesh=new Hr(s,Xh(null,"0.0095, 0.0103, 0.0194")),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0;let f=Qt.lods.meta["@robot"],v=new Je,m=Qt.lods.arr;{let x=m(f.pos),b=new Float32Array(x.length),M=m(f.col),P=new Float32Array(M.length);for(let L=0;L<x.length;L++)b[L]=x[L]*f.scale,P[L]=Math.pow(M[L]/255,2.2);v.setAttribute("position",ct(b,3)),v.setAttribute("normal",ct(m(f.nor),3,!0)),v.setAttribute("color",ct(P,3)),v.setAttribute("skinIndex",ct(m(f.joints),4)),v.setAttribute("skinWeight",ct(m(f.weights),4,!0)),v.setIndex(ct(m(f.index),1)),Xs.set(s,v)}t.parent.forEach((x,b)=>{x>=0?u[x].add(u[b]):this.mesh.add(u[b])}),this.mesh.bind(new Gr(u,d),new me),this.root=new Pt,this.body=new Pt,this.root.add(this.body),this.body.add(this.mesh),this.body.scale.setScalar(.43),this.body.rotation.y=Math.PI,e.add(this.root),this.head=u[t.bones.indexOf("Head")],this.lamp=new $e(new Ni(.2,10,8),Oi(new gi({color:16756768}),"t")),this.beacon=Pn("#ffb020",2.2,.8);let g=t.bones.indexOf("Head"),_=new me().copy(d[g]).invert(),y=new T().setFromMatrixPosition(_);for(let[x,b,M]of[[this.lamp,4.62,1]])x.matrixAutoUpdate=!1,x.matrix.copy(d[g]).multiply(new me().makeTranslation(y.x,b,0)),u[g].add(x);this.root.add(this.beacon),this.beacon.position.y=1.98,this.mixer=new Ao(this.mesh),this.acts={};for(let[x,b]of Object.entries(t.clips)){let M=new Float32Array(b.n);for(let L=0;L<b.n;L++)M[L]=L/(b.n-1)*b.dur;let P=b.tracks.map(([L,O,z])=>{let V=i(z);if(O==="q"){let H=new Float32Array(V.length);for(let q=0;q<V.length;q++)H[q]=V[q]/32767;return new En(`b${L}.quaternion`,H.length===4?[0]:M,H)}return new An(`b${L}.position`,V.length===3?[0]:M,V.slice())});this.acts[x]=this.mixer.clipAction(new qr(x,b.dur,P))}this.shadow=new $e(new ii(1,1).rotateX(-Math.PI/2),Oi(new gi({map:Qt.glow,color:1182768,transparent:!0,opacity:.5,depthWrite:!1}),"sh")),this.shadow.renderOrder=1,this.shadow.scale.set(2.6,1,2.2),this.shadow.position.y=.08,this.root.add(this.shadow),this.reset()}slim(e){this.thin!==e&&(this.thin=e,Wp(this.root,e))}play(e,t=.18,i=!1){if(this.now===e)return;let n=this.acts[e],s=this.now&&this.acts[this.now];n.reset(),n.setLoop(i?cp:hp),n.clampWhenFinished=i,n.fadeIn(t).play(),s&&s.fadeOut(t),this.now=e}reset(){this.dist=40,this.chase=0,this.x=0,this.y=0,this.t=0,this.jumpT=9,this.root.visible=!1}startChase(e){this.chase=e,this.dist=3.75}hop(){this.jumpT=0}update(e,t){this.t+=e;let i=t.near>0||this.chase>0;this.chase>0&&(this.chase-=e);let n=i?3.75:26;t.alive||(n=t.crashKind==="caught"?.75:t.crashKind==="moving"?40:1.7),t.safe&&(n=40),i&&t.alive&&this.dist>9&&(this.dist=9),!t.alive&&this.dist>9&&t.crashKind!=="moving"&&(this.dist=9),this.dist=ci(this.dist,n,t.alive?i?5:t.safe?1.6:.5:3.4,e),this.x=ci(this.x,t.x+(!t.alive&&t.crashKind!=="caught"?t.x>.5?-1.25:1.25:0),i||!t.alive?6:2,e),this.y=ci(this.y,t.alive&&t.grounded||this.y>2&&t.y>2?t.y:0,8,e);let s=this.dist<11;if(this.root.visible=s,!s)return;this.jumpT+=e;let a=this.jumpT<.7?Math.sin(this.jumpT/.7*Math.PI):0;this.root.position.set(this.x,this.y+a*.9,-(t.s-this.dist)),!t.alive&&this.dist<n+.25?this.play(t.crashKind==="caught"?"yes":"thumbsup",.2):a?this.play("jump",.08):(this.play("running",.12),this.acts.running.timeScale=Ie(t.speed/13,1.2,2.2));let l=Math.sin(this.t*14)>0;this.lamp.material.color.set(l?16769162:14187024),this.beacon.material.opacity=l?.5:.1,this.shadow.position.y=.08-a*.9,this.mixer.update(e)}};var rr=33,Ys=r=>new Ee(r),$h={maple:{top:"#2f8df2",mid:"#8fd0ff",hor:"#dff4ff",fog:"#c9e9ff",sun:"#fff0cf",sunK:3.1,hemi:"#e4f3ff",gnd:"#c2a88e",hemiK:2.15,glow:0,ring:"#8fc0c8",ring2:"#b5d9e6",rimK:.12},harbour:{top:"#4f6fe0",mid:"#ff9fa8",hor:"#ffd9a0",fog:"#ffc7a6",sun:"#ffcf96",sunK:3.05,hemi:"#ffe3dc",gnd:"#9c7fc0",hemiK:2.1,glow:.35,ring:"#c98fae",ring2:"#eeb3a6",rimK:.2},pine:{top:"#4a93ee",mid:"#b4d6ff",hor:"#ffeef4",fog:"#e2ecff",sun:"#fff4ea",sunK:2.75,hemi:"#eef4ff",gnd:"#a8b4ee",hemiK:2.25,glow:.15,ring:"#a9bfe8",ring2:"#d3e0fa",rimK:.15},neon:{top:"#120f3a",mid:"#3d2a86",hor:"#c45ac0",fog:"#5b3a9e",sun:"#c4ccff",sunK:2.7,hemi:"#cfc8ff",gnd:"#94559f",hemiK:3,glow:1,ring:"#33256e",ring2:"#5a3a9a",rimK:.45},canyon:{top:"#2f8fdc",mid:"#9fd6ee",hor:"#ffe9c0",fog:"#ffdcae",sun:"#ffe6b8",sunK:3.2,hemi:"#fff0dc",gnd:"#d08a5c",hemiK:2,glow:0,ring:"#d98a5a",ring2:"#efb58a",rimK:.12}};for(let r of Object.values($h))for(let e of["top","mid","hor","fog","sun","hemi","gnd","ring","ring2"])r[e]=Ys(r[e]);var qs=["#fff2da","#ffe1b6","#ffcfbf","#d6ebff","#e2f7d2","#ffe9f2"],nr=["#e4583e","#3f7fd8","#8f5ccc","#2ea88c","#f0a02c","#c8405a"],Jh=["#6fc24a","#57b04c","#86cf52","#4aa35a"],V0=["#f0a030","#e8703a","#f2c53a","#d9503a"],Ln=["#8f7bff","#ff7bd0","#6bd6ff","#a86bff","#7bffd0","#ff9f7b"],Wt=Math.PI/2,W0={maple:[["homes",3,(r,e)=>{for(let t of[8,25])r("house_"+e.pick(["a","c","g","k","n","r","u"]),19+e.range(0,2),t,{a:e.pick(qs),b:e.pick(nr),y:.35}),r("fence",9.6,t-4,{y:.3}),r("fence",9.6,t+4,{y:.3});r("lamp",7.6,16.5),In(r,e,12.5,16.5,.95),Yh(r,e,4),In(r,e,33,6,1.5),In(r,e,35,24,1.6),e.chance(.6)&&r("house_"+e.pick(["a","k","n"]),38,15,{a:e.pick(qs),b:e.pick(nr),y:2.5})}],["mural",2.4,(r,e)=>{for(let t=0;t<3;t++)r("wall",7.3,5.5+t*11),r("@mural",7.02,5.5+t*11,{m:e.int(0,9)});for(let t of[4,13,22,30])In(r,e,10.5+e.range(0,2),t,1.05);r("shop_"+e.pick(["g","i","k"]),20,16,{a:e.pick(qs),b:e.pick(nr)})}],["park",1.8,(r,e)=>{r("fountain",15,17,{y:.4});for(let t=0;t<8;t++)In(r,e,e.range(9.5,34),e.range(1,32),e.range(.9,1.4));Yh(r,e,9),r("planter",9.2,9,{r:Wt}),r("planter",9.2,24,{r:Wt}),r("lamp",7.6,2),r("stall",11.5,26,{y:.3})}],["station",1.3,(r,e)=>{r("station",5.35,9),r("station",5.35,25.5),r("shop_"+e.pick(["c","e"]),19,16,{a:e.pick(qs),b:e.pick(nr)}),In(r,e,13,3,1),In(r,e,14,31,1.1),In(r,e,28,8,1.4)}],["shops",1.6,(r,e)=>{for(let t of[7,24])r("shop_"+e.pick(["c","e","g","i"]),18.5,t,{a:e.pick(qs),b:e.pick(nr),y:.2}),r("awning",12.6,t,{b:e.pick(nr),y:.3}),r("parasol",10.5,t+5,{b:e.pick(nr),y:.35});r("car_"+e.pick(["a","b","c","d"]),9.8,15.5,{r:Wt,y:.3}),r("lamp",7.6,1),Yh(r,e,3)}]],harbour:[["boats",3,(r,e)=>{r(e.pick(["boat_sail_a","boat_tug_a","boat_house_a"]),e.range(15,24),8,{r:Wt+e.range(-.4,.4),y:-3.1,bob:1}),r(e.pick(["boat_sail_a","boat_tug_a"]),e.range(28,44),25,{r:-Wt+e.range(-.5,.5),y:-3.1,bob:1}),r("buoy",12,28,{y:-3.2,bob:1}),e.chance(.3)&&r("ship_cargo_a",52,14,{r:Wt,y:-3.6,s:1.3,bob:1})},0],["liner",.8,(r,e)=>{r("ship_ocean_liner",58,10,{r:Wt,y:-4.5,bob:1}),r("boat_tug_a",20,24,{r:Wt,y:-3.1,bob:1}),r("buoy",13,6,{y:-3.2,bob:1})},0],["sails",1.5,(r,e)=>{for(let t=0;t<3;t++)r("boat_sail_a",16+t*8+e.range(-2,2),5+t*10,{r:e.range(-1,1),y:-3.1,bob:1})},0],["stacks",3,(r,e)=>{r("quay",0,0,{raw:1});for(let t=0;t<3;t++)for(let i=0;i<2;i++){let n=e.int(1,3);for(let s=0;s<n;s++)r("cargo_container_"+e.pick(["a","b","c"]),12+i*4.1,6+t*10,{r:Wt,y:s*2.88})}r("crane",27,e.range(8,24),{r:e.range(-1,1),s:.85}),r("lamp2",8.9,16)},1],["sheds",2,(r,e)=>{r("quay",0,0,{raw:1}),r("works_"+e.pick(["c","f","l","r"]),23,10,{a:e.pick(["#ffe0a8","#ffc9b0","#cfe3ff"]),b:"#fff"}),r("tank",16,27),r("barrel",10.4,5),r("barrel",10.8,6.6),r("box",11,20),r("box",11.4,22.6,{r:.4}),r("lamp2",8.9,.5)},1],["market",1.4,(r,e)=>{r("quay",0,0,{raw:1});for(let t=0;t<3;t++)r("stall",13,5+t*10);for(let t of[1,11,21,31])r("tree_palmDetailedTall",10.4,t,{s:.9,b:"#5fc468"});r("shop_e",24,16,{a:"#ffd9b0",b:"#e4583e"})},1]],pine:[["forest",3,(r,e)=>{for(let t=0;t<10;t++)r("tree_snow_"+e.pick(["a","b","c"]),e.range(9.5,36),e.range(0,33),{r:e.range(0,6),s:e.range(.8,1.35),y:.6,up:1});r("snow_pile",8.6,e.range(3,30),{y:.5}),r("rocks_large",24,16,{r:e.range(0,6),y:1})}],["cabins",2.6,(r,e)=>{for(let t of[8,26])r("house_"+e.pick(["a","k","r","u"]),18.5,t,{a:e.pick(["#d99a6a","#c8805a","#e0a878","#b8705a"]),b:"#ffffff",y:.8});r("lantern",8.8,17,{y:.5}),r("snowman_hat",10.5,e.range(14,20),{y:.7}),r("tree_decorated_snow",11.5,.5,{y:.6,s:.85}),r("tree_snow_a",30,17,{s:1.4,y:2}),r("sled_long",9.6,24,{r:.6,y:.7})}],["cliffs",1.8,(r,e)=>{for(let t=0;t<4;t++)r("stone_tallG",e.range(15,22),t*9+2,{s:e.range(1.6,2.6),sy:e.range(1.8,3),r:e.range(0,6),y:.2,a:"#fff"});for(let t=0;t<5;t++)r("tree_snow_"+e.pick(["a","b"]),e.range(9.5,13),e.range(0,33),{y:.6,s:e.range(.7,1),r:e.range(0,6)});r("snow_bunker",9.5,16,{y:.4,r:Wt})}],["mural",1,(r,e)=>{for(let t=0;t<3;t++)r("wall_snow",7.3,5.5+t*11),r("@mural",7.02,5.5+t*11,{m:e.int(0,9)});for(let t=0;t<6;t++)r("tree_snow_"+e.pick(["a","b","c"]),e.range(11,26),e.range(0,33),{y:.8,s:e.range(1,1.4)})}]],neon:[["towers",3,(r,e)=>{r("sky_"+e.pick(["a","b","d","e"]),25,9,{a:e.pick(Ln),b:"#fff",y:.2}),r("sky_"+e.pick(["a","b","d","e"]),27,26,{a:e.pick(Ln),b:"#fff",y:.2}),r("car_"+e.pick(["a","b","c","d"]),12.5,e.range(3,12),{r:Wt}),r("car_"+e.pick(["a","b","c","d"]),15,e.range(18,30),{r:-Wt}),r("lamp",8.1,1,{y:.25}),r("lamp",8.1,17.5,{y:.25}),r("@sign",17.8,16.5,{m:e.int(0,9),y:e.range(7,10)})}],["shops",2.4,(r,e)=>{for(let t of[6,17,28])r("shop_"+e.pick(["c","g","i","l"]),22,t,{a:e.pick(Ln),b:e.pick(Ln),y:.2}),r("@sign",16.6,t,{m:e.int(0,9),y:e.range(4.5,6)});r("lamp",8.1,11,{y:.25}),r("lamp",8.1,27,{y:.25}),r("car_a",12.5,e.range(4,28),{r:Wt}),r("sky_b",42,16,{a:"#6a58d8",b:"#fff"})}],["mural",1.6,(r,e)=>{for(let t=0;t<3;t++)r("wall_neon",7.4,5.5+t*11),r("@mural",7.12,5.5+t*11,{m:e.int(0,9)});r("sky_a",22,8,{a:e.pick(Ln),b:"#fff"}),r("sky_e",24,25,{a:e.pick(Ln),b:"#fff"})}],["station",1.2,(r,e)=>{r("station_neon",5.35,9),r("station_neon",5.35,25.5),r("sky_d",24,16,{a:e.pick(Ln),b:"#fff"}),r("shop_g",21,31,{a:e.pick(Ln),b:"#fff"})}]],canyon:[["mesas",3,(r,e)=>{for(let t=0;t<4;t++)r("rock_tall"+e.pick(["D","G","B"]),e.range(17,30),t*9+3,{s:e.range(1.3,2.4),sy:e.range(1.4,2.6),r:e.range(0,6),b:"#ff9a58",y:.3});for(let t=0;t<4;t++)r("cactus_"+e.pick(["tall","short"]),e.range(8.8,14),e.range(0,33),{r:e.range(0,6),s:e.range(.8,1.5),b:"#56b868",y:.4});r("rock_largeA",10,e.range(0,30),{b:"#ffab6b",s:.9,y:.3})}],["town",2,(r,e)=>{r("house_k",18,7,{a:"#f0b878",b:"#b8503a",y:.4}),r("house_r",18,25,{a:"#ffd29a",b:"#8a4a5a",y:.4}),r("watertower",11.6,16,{y:.4}),r("barrel",9,5,{y:.4}),r("barrel",9.6,6.4,{y:.4}),r("box",9.4,27,{y:.4}),r("cactus_tall",10,32,{b:"#56b868",y:.4}),r("rock_tallG",32,16,{s:2.6,sy:3,b:"#ff9a58"})}],["turbines",1.6,(r,e)=>{r("turbine",21,8,{y:1}),r("turbine",30,26,{y:2,s:1.2}),r("tent_detailedOpen",11.5,20,{y:.4}),r("log_stack",9.4,27,{y:.4});for(let t=0;t<3;t++)r("cactus_short",e.range(9,16),e.range(0,33),{b:"#56b868",y:.4,r:e.range(0,6)});r("rock_largeC",14,4,{b:"#ffab6b",s:1.4,y:.4})}],["mural",1.2,(r,e)=>{for(let t=0;t<3;t++)r("wall_red",7.3,5.5+t*11),r("@mural",7.02,5.5+t*11,{m:e.int(0,9)});for(let t=0;t<3;t++)r("rock_tall"+e.pick(["D","G"]),e.range(13,20),t*12+3,{s:e.range(1.2,1.9),sy:2,b:"#ff9a58"})}]]};function In(r,e,t,i,n){let s=e.chance(.2);r(e.pick(["tree_oak","tree_fat","tree_detailed","tree_default"]),t,i,{s:n*e.range(.9,1.15),r:e.range(0,6),b:e.pick(s?V0:Jh),y:.3,up:1})}function Yh(r,e,t){for(let i=0;i<t;i++)r(e.pick(["plant_bushLarge","plant_bush","flower_redA","flower_yellowB","flower_purpleC","grass_large"]),e.range(7.6,13),e.range(0,33),{b:e.pick(Jh),y:.25,r:e.range(0,6),s:e.range(.9,1.3)})}var j0={maple:"g_maple",harbour:"g_harbour",pine:"g_pine",neon:"g_neon",canyon:"g_canyon"},X0={maple:"track",harbour:"track",pine:"track_snow",neon:"track_neon",canyon:"track"},q0={maple:"tunnel",harbour:"truss",pine:"tunnel_snow",neon:"tunnel_neon",canyon:"tunnel_red"},Vo=class{constructor(e,t){this.inst=e,this.scene=t,this.chunks=new Map,this.quality=1,this.buildSky(t),this.cornerSky()}reset(e){this.seed=e,this.chunks.clear(),this.lookK=null}build(e){let t=e*rr,i=er(t+1),n=Kt[i%Kt.length].id,s=new Rn((this.seed^40503)+e*7919),a=[],o=Math.round((t-i*Vi)/rr),l=Math.round(Vi/rr)-1,c=Kt[(i+1)%Kt.length].id,h=(d,f,v,m={})=>a.push({name:d,x:f,z:-(t+v),y:m.y||0,r:m.r||0,sx:m.s||1,sy:m.sy||m.s||1,sz:m.s||1,a:m.a,b:m.b,m:m.m,bob:m.bob?s.range(.1,6):0});h(X0[n],0,0),h(j0[n],0,0),n==="harbour"&&h("water",0,0);let u=q0[c];if(e>0&&o>=l-1&&u!=="truss"){if(h(u,0,0,{}),o===l-1&&h(u+"_face",0,0,{}),o===l-1)for(let d of[-1,1])for(let f=0;f<3;f++)c==="pine"?h("tree_snow_a",d*(13+f*8),4+f*3,{y:13,s:1.1}):c==="canyon"?h("rock_tallD",d*(13+f*8),5,{y:12.5,s:1.5,b:"#ff9a58"}):c==="maple"&&h("tree_oak",d*(12+f*8),4,{y:13,s:1.2,b:Jh[f]});return{i:e,s0:t,L:a,tunnel:!0,id:n}}if(n==="harbour"&&(o>=0&&o<3||o>6&&o<10))for(let d=0;d<3;d++)h("truss",0,d*11);else e>2&&s.chance(.3)&&h("gantry",0,16.5);return[-1,1].forEach((d,f)=>{let v=W0[n].filter(y=>y[3]===void 0||y[3]===f),m=this["prev"+f],g;for(let y=0;y<4;y++){let x={};if(v.forEach((b,M)=>{x[M]=b[1]}),g=v[s.weighted(x)],g[0]!==m)break}e===0&&(g=v.find(y=>y[0]===(d<0?"mural":"homes"))||g),e===1&&n==="maple"&&(g=v.find(y=>y[0]===(d<0?"park":"shops"))||g),this["prev"+f]=g[0];let _=(y,x,b,M={})=>{if(!(this.quality<1&&/flower|grass|bush/.test(y))){if(M.raw)return h(y,0,0,M);h(y,d*x,b,{...M,r:(M.r||0)+(y==="station"||y==="station_neon"?d<0?Math.PI:0:y.startsWith("wall")?0:-d*Wt)})}};g[2](_,s)}),{i:e,s0:t,L:a,tunnel:!1,id:n}}draw(e,t,i,n){let s=Math.floor((e-t)/rr),a=Math.floor((e+i)/rr),o=Ke.uTime.value;for(let l of this.chunks.keys())l<s-1&&this.chunks.delete(l);this.inTunnel=!1;for(let l=s;l<=a;l++){let c=this.chunks.get(l);c||(c=this.build(l),this.chunks.set(l,c)),c.tunnel&&e>c.s0-4&&e<c.s0+rr&&(this.inTunnel=!n);for(let h of c.L)n&&c.tunnel&&(h.name.startsWith("tunnel")||h.y>10)||n&&(h.name==="truss"||h.name==="gantry")||(h.name==="@mural"||h.name==="@sign"?this.murals.add(h):this.inst.add(h.name,h.x,h.bob?h.y+Math.sin(o*1.3+h.bob)*.18:h.y,h.z,h.r,h.sx,h.sy,h.sz,h.a,h.b,0,h.bob?Math.sin(o*1.1+h.bob*2)*.04:0))}}buildSky(e){this.sky=new $e(new Ni(400,24,16),new St({side:Co,depthWrite:!1,fog:!1,uniforms:{top:{value:Ys("#fff")},mid:{value:Ys("#fff")},hor:{value:Ys("#fff")},stars:{value:0},sunC:{value:Ys("#fff")}},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * viewMatrix * vec4( position + cameraPosition, 1.0 ); gl_Position.z = gl_Position.w * 0.99999; }",fragmentShader:`varying vec3 d; uniform vec3 top; uniform vec3 mid; uniform vec3 hor; uniform vec3 sunC; uniform float stars;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9,78.2,37.7)))*43758.5); }
        void main(){ vec3 n = normalize(d); float y = n.y + 0.13; vec3 c = mix(hor, mid, smoothstep(0.0, 0.26, y)); c = mix(c, top, smoothstep(0.2, 0.72, y));
          float s = max(0.0, dot(n, normalize(vec3(-0.35, 0.16, -1.0)))); c += sunC * (pow(s, 220.0) * 0.9 + pow(s, 14.0) * 0.22) * (1.0 - stars);
          if (stars > 0.01) { vec3 g = floor(n * 110.0); float k = step(0.9965, h(g)); c += vec3(0.9, 0.9, 1.0) * k * stars * smoothstep(0.1, 0.4, y); }
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=2,e.add(this.sky);let t=(i,n,s,a,o,l)=>{let c=new Rn(i),h=[],u=64,p=(s+a)/2,d=[];for(let m=0;m<=u;m++)o&&m%2?d.push(d[m-1]):(p=Ie(p+c.range(-1,1)*(a-s)*l,s,a),d.push(p));d[u]=d[0];for(let m=0;m<u;m++){let g=m/u*Math.PI*2,_=(m+1)/u*Math.PI*2,y=Math.sin(g)*n,x=-Math.cos(g)*n,b=Math.sin(_)*n,M=-Math.cos(_)*n,P=d[m],L=o?d[m]:d[m+1],O=-.32*n;h.push(y,O,x,b,O,M,b,L,M,y,O,x,b,L,M,y,P,x)}let f=new Je;f.setAttribute("position",new Pe(h,3));let v=new $e(f,new gi({color:16777215,fog:!1,side:Zn,depthWrite:!1}));return v.frustumCulled=!1,e.add(v),v};this.hills=[t(11,380,-34,14,!1,.35),t(5,360,-42,-8,!1,.3)],this.town=[t(21,380,-34,26,!0,.9),t(25,360,-40,4,!0,.8)],this.hills[0].renderOrder=this.town[0].renderOrder=3,this.hills[1].renderOrder=this.town[1].renderOrder=4}setMurals(e){this.murals=new Zh(this.scene,e)}light(e,t){let i=er(e),n=Kt.length,s=e-i*Vi,a=at((s-(Vi-55))/50),o=$h[Kt[i%n].id],l=$h[Kt[(i+1)%n].id],c=(v,m)=>v.copy(o[m]).lerp(l[m],a),h=v=>wt(o[v],l[v],a);this.id=Kt[(a>.5?i+1:i)%n].id;let u=this.sky.material.uniforms;c(u.top.value,"top"),c(u.mid.value,"mid"),c(u.hor.value,"hor"),c(u.sunC.value,"sun");let p=h("glow");u.stars.value=Ie((p-.5)*2,0,1),Ke.uGlow.value=p,Ke.uRimK.value=h("rimK"),c(Ke.uRim.value,"hor"),c(t.fog.color,"fog"),c(t.sun.color,"sun"),t.sun.intensity=h("sunK"),c(t.hemi.color,"hemi"),c(t.hemi.groundColor,"gnd"),t.hemi.intensity=h("hemiK");let d=this.inTunnel?1:0;this.tk=this.tk===void 0?0:this.tk+(d-this.tk)*.12,t.sun.intensity*=1-.55*this.tk,t.hemi.intensity*=1-.12*this.tk,Ke.uSunC.value.copy(t.sun.color).multiplyScalar(t.sun.intensity),Ke.uHemiS.value.copy(t.hemi.color).multiplyScalar(t.hemi.intensity),Ke.uHemiG.value.copy(t.hemi.groundColor).multiplyScalar(t.hemi.intensity),Ke.uFogC.value.copy(t.fog.color),Ke.uFogN.value=t.fog.near,Ke.uFogF.value=t.fog.far,this.starry.visible=u.stars.value>.01;let f=this.id==="neon"||this.id==="harbour";for(let[v,m]of[[this.hills,!f],[this.town,f]])v.forEach((g,_)=>{g.visible=m,c(g.material.color,_?"ring":"ring2")})}cornerSky(){{let e=this.sky.material,t=e.fragmentShader,i=t.indexOf("vec3 n = normalize"),n=t.indexOf("if (stars"),s=t.slice(i,n);this.skyLite=[new St({side:Co,depthWrite:!1,fog:!1,uniforms:e.uniforms,vertexShader:`varying vec3 vC; uniform vec3 top; uniform vec3 mid; uniform vec3 hor; uniform vec3 sunC; uniform float stars; void main(){ vec3 d = position; ${s} vC = pow( clamp( c, 0.0, 1.0 ), vec3( 0.4545 ) ); gl_Position = projectionMatrix * viewMatrix * vec4( position + cameraPosition, 1.0 ); gl_Position.z = gl_Position.w * 0.99999; }`,fragmentShader:"varying vec3 vC; void main(){ gl_FragColor = vec4( vC, 1.0 ); }"}),new Ni(400,44,22,0,Math.PI*2,0,Math.PI*.6)],this.sunDisc=new $e(new ii(1,1),new St({transparent:!0,depthWrite:!1,blending:Yr,uniforms:{sunC:e.uniforms.sunC,stars:e.uniforms.stars},vertexShader:"varying vec2 v; void main() { v = position.xy * 0.44; vec3 d = normalize( vec3( -0.35, 0.16, -1.0 ) ), r = normalize( cross( d, vec3( 0.0, 1.0, 0.0 ) ) ), u = cross( r, d ); gl_Position = projectionMatrix * viewMatrix * vec4( cameraPosition + ( d + r * v.x + u * v.y ) * 400.0, 1.0 ); gl_Position.z = gl_Position.w * 0.99998; }",fragmentShader:"varying vec2 v; uniform vec3 sunC; uniform float stars; void main() { gl_FragColor = vec4( pow( sunC, vec3( 0.4545 ) ) * exp( -150.0 * dot( v, v ) ) * 0.2 * ( 1.0 - stars ), 1.0 ); }"})),this.sunDisc.frustumCulled=!1,this.sunDisc.renderOrder=2.5,this.scene.add(this.sunDisc);let a=new Rn(404),o=[];for(;o.length<900;){let l=a.range(-1.5,1.5),c=a.range(0,.95),h=Math.sqrt(1-c*c);o.push(Math.sin(l)*h*390,c*390,-Math.cos(l)*h*390)}this.starry=new oo(new Je().setAttribute("position",new Pe(o,3)),new St({transparent:!0,depthWrite:!1,blending:Yr,uniforms:{stars:e.uniforms.stars,px:{value:1}},vertexShader:"uniform float px; varying float a; void main() { float y = position.y / 390.0 + 0.13; a = smoothstep( 0.1, 0.4, y ) * ( 0.55 + 0.45 * fract( position.x * 7.3 ) ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); gl_Position.z = gl_Position.w * 0.99998; gl_PointSize = ( 2.0 + 3.0 * fract( position.z * 3.7 ) ) * px; }",fragmentShader:"uniform float stars; varying float a; void main() { gl_FragColor = vec4( vec3( 0.92, 0.92, 1.0 ) * a * stars, 1.0 ); }"})),this.starry.frustumCulled=!1,this.starry.renderOrder=2.5,this.scene.add(this.starry)}[this.sky.material,this.sky.geometry]=this.skyLite}follow(e){this.starry.position.copy(e.position);for(let t of[...this.hills,...this.town])t.position.copy(e.position),t.position.y+=0}},Zh=class{constructor(e,t){let i=new ii(1,1),n=90;this.cap=n,this.uv=new vi(new Float32Array(n*3),3),i.setAttribute("iUv",this.uv);let s=new St({transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6,vertexShader:`attribute vec3 iUv; varying vec2 vT; varying vec4 vL; uniform float uBendY, uBendX, uBendS, uGlow, uFogN, uFogF; uniform vec3 uSunD, uSunC, uHemiS, uHemiG;
        void main() { vT = uv * vec2( 0.5, 0.2 ) + iUv.xy; vec4 w = instanceMatrix * vec4( position, 1.0 ); vec3 n = normalize( mat3( instanceMatrix ) * normal ); float bz = max( 0.0, cameraPosition.z - w.z - uBendS ); w.y -= uBendY * bz * bz; w.x += uBendX * bz * bz;
          vec4 v = viewMatrix * w; gl_Position = projectionMatrix * v; vec3 l = ( mix( uHemiG, uHemiS, 0.5 * n.y + 0.5 ) + uSunC * max( 0.0, dot( n, uSunD ) ) ) * 0.3183 + iUv.z * 0.95 + uGlow * 0.35; vL = vec4( pow( l, vec3( 0.4545 ) ), smoothstep( uFogN, uFogF, -v.z ) ); }`,fragmentShader:"uniform sampler2D map; uniform vec3 uFogC; varying vec2 vT; varying vec4 vL; void main() { vec4 t = texture2D( map, vT ); if ( t.a < 0.35 ) discard; gl_FragColor = vec4( mix( min( t.rgb * vL.rgb, 1.0 ), pow( uFogC, vec3( 0.4545 ) ), vL.a ), t.a ); }"});s.uniforms={map:{value:es(t,4)},...Ke},this.mesh=new Vr(i,s,n),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ks),e.add(this.mesh),this.n=0,this.M=new me,this.q=new rt,this.e=new Lt,this.p=new T,this.s=new T}begin(){this.n=0}add(e){if(this.n>=this.cap)return;let t=e.name==="@sign",i=e.w||(t?7.2:10),n=e.h||(t?2.7:3.7),s=e.x<0;this.e.set(0,s?Wt:-Wt,0),this.M.compose(this.p.set(e.x,t||e.w?e.y:2.35,e.z),this.q.setFromEuler(this.e),this.s.set(i,n,1)).toArray(this.mesh.instanceMatrix.array,this.n*16);let a=e.m%2,o=Math.floor(e.m/2),l=this.n*3;this.uv.array[l]=a*.5,this.uv.array[l+1]=1-(o+1)*.2,this.uv.array[l+2]=t?1:0,this.n++}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.uv.needsUpdate=!0}};var Y0={track:9,track_snow:9,track_neon:9,water:9,quay:9,wall:40,wall_neon:40,wall_red:40,wall_snow:40,coin:260,bar_low:24,bar_high:24,bar_mid:24,ramp:14,truss:30,gantry:8,cloud:14,station:22,station_neon:22},$0={jet:["jetpack",1.35,.2],shoes:["shoe",1.15,.1],magnet:["magnet",1.25,0],x2:["x2",1.05,0],pogo:["pogo",.92,0],box:["gift",1.15,0],key:["key",1.25,.6]},Z0=/^t_(coal|dirt|wood|tank|box|flat)/,jp={maple:["#e8504a","#2f9d8f","#3f6fd8","#f0a030"],harbour:["#2f7f9f","#e86a4a","#f2c04a"],pine:["#f4f8ff"],neon:["#22c6d8","#e24ab8","#7a5cf0"],canyon:["#c8483c","#2f8f8a","#f0b040"]},Xp={maple:["#4a90e0","#e0604a"],harbour:["#d8543f","#2f8fa8","#f0b03a"],pine:["#d8433c","#2f9a6a","#3f74d0"],neon:["#6a4ae0","#d83aa0"],canyon:["#3f8fa8","#d8543f","#e8a030"]};function J0(r,e,t){let i=e.attributes.position.array,n=e.attributes.normal.array,s=e.attributes.aCol,a=s.array.slice(),o=Z0.test(r),l=[],c=[];for(let u=0;u<a.length/4;u++){let p=a[u*4],d=a[u*4+1],f=a[u*4+2],v=Math.max(p,d,f),m=Math.min(p,d,f),g=i[u*3+1];a[u*4+3]||v<60||(v-m)/v>.36||(!o&&n[u*3+1]>40&&g>2.75?l.push(u):o&&g>1&&v>84&&c.push(u))}let h={};e.userData.ks=h;for(let[u,p]of[[l,2],[c,1]]){if(u.length<4)continue;let d=u.map(v=>Math.max(a[v*4],a[v*4+1],a[v*4+2])).sort((v,m)=>v-m),f=h[p]=t&&t.userData.ks[p]||235/d[Math.floor(d.length*.85)];for(let v of u){let m=Math.min(255,Math.max(a[v*4],a[v*4+1],a[v*4+2])*f);a[v*4]=a[v*4+1]=m,a[v*4+2]=Math.min(255,m*1.04),a[v*4+3]=p}}return e.setAttribute("aCol",new _t(a,4,!0)),e}var Wo=class{constructor(e,t,i){this.scene=e,this.inst=new ko(e);let n=es(i.pebbles,2),s=f=>[Qr(f),Qr({...f,shadow:!0})],a=s({}),o=s({double:!0}),l=[...s({map:n}),Qr({dull:!0})],c=s({water:!0}),h=s({double:!0,shine:!0}),u=t.lods.meta;this.det=n;let p=(f,v)=>{let m=v.startsWith("t_"),g=tr(t[f],v),_=[u[v+"~0"]?Object.assign(tr(t.lods,v+"~0")):g,...[1,2].map(y=>u[`${v}~${y}`]&&tr(t.lods,`${v}~${y}`))];return _[0].userData.box=g.userData.box,v.startsWith("g_")&&(_[2]=g.clone()),m?_.map(y=>y&&J0(v,y,g)):_},d=f=>/^(g_|track|t_|ramp|bar_|wall|station|gantry|truss|quay|tunnel)/.test(f);for(let f of Object.keys(t.props.meta))this.inst.define(f,p("props",f),f==="key"||f==="gift"?h:a,f.startsWith("t_")?34:/tree|flower|bush|grass|cactus/.test(f)?90:26,f.startsWith("t_"),d(f));for(let f of Object.keys(t.custom.meta))this.inst.define(f,p("custom",f),f==="water"?c:f.startsWith("g_")?l:/^(coin|star|x2|key|shoe|jetpack|magnet|spring|pogo)$/.test(f)?h:o,Y0[f]||12,/^(bar_|ramp|truss|gantry|station)/.test(f),d(f));this.scn=new Vo(this.inst,e),this.scn.setMurals(i.murals),this.letters={},this.letTex=i.letters,this.rays=[];for(let f=0;f<6;f++){let v=Pn("#fff3b0",3.6,.9);v.material.map=i.burst,v.visible=!1,e.add(v),this.rays.push(v)}this.t=0,this.lights=[];for(let f=0;f<8;f++){let v=Pn("#fff0c0",1.5,.9);v.visible=!1,e.add(v),this.lights.push(v)}this.cards=[];for(let f=0;f<3;f++){let v=new $e(new ii(1.25,1.25),Pn("#fff",1).material.clone());v.material.blending=Jd,v.visible=!1,e.add(v),this.cards.push(v)}this.cloudR=Array.from({length:11},(f,v)=>[v*97%260-130,44+v*37%34,-110-v*53%150,.8+v%4*.35])}setLevel(e,t){this.inst.setShadows(e===2),[an.near,an.far,an.margin]=[[0,42,0],[0,60,0],[17,50,4]][e],this.near0=an.near;let i=this.det,n=e===2&&!t?4:1,s=e===0?_s:Mn;(i.anisotropy!==n||i.minFilter!==s)&&(i.anisotropy=n,i.minFilter=s,i.needsUpdate=!0)}close(e){an.near=e?16:this.near0}reset(e){this.scn.reset(e)}drawTrain(e,t,i){if(e.s1<t-14||e.s0>t+i)return;let n=this.inst,s=Tt(e.lane),a=e.moving&&e.active?Math.sin(this.t*22)*.012:0,o=e.s0,l=Kt[Math.floor(Math.max(0,e.home=e.home??e.s0)/Vi)%Kt.length].id,c=jp[l][e.id%jp[l].length],h=e.id;e.ramp&&(n.add("ramp",s,0,-(o+e.ramp/2)),o+=e.ramp);for(let u of e.cars)o<t+i&&o+ve.CAR>t-14&&n.add(u,s,0,-(o+ve.CAR/2),0,1,1,1,Xp[l][h++%Xp[l].length],c,0,a),o+=e.gap}draw(e,t,i,n,s,a,o){this.t+=e,Ke.uTime.value=this.t;let l=this.inst,c=this.scn;c.quality=o?.5:1,l.begin(n),c.murals.begin(),c.draw(i,14,s,a);let h=0;for(let d of t.obs)if(!d.gone)if(d.kind==="train"){if(this.drawTrain(d,i,s),d.moving&&d.active&&d.s0>i&&d.s0<i+110&&h<7)for(let f of[-1,1]){let v=this.lights[h++];v.visible=!0,v.position.set(Tt(d.lane)+f*.75,1.15,-d.s0+.25),v.scale.setScalar(1.5+Math.sin(this.t*30+f)*.08)}}else d.s0>i-12&&d.s0<i+s&&l.add("bar_"+d.type,Tt(d.lane),0,-d.s);for(;h<8;h++)this.lights[h].visible=!1;for(let d of t.coins)d.alive&&d.s>i-9&&d.s<i+Math.min(s,120)&&l.add("coin",d.x,d.y,-d.s,this.t*3.4-d.s*.16,1.06);let u=0,p=0;for(let d of t.picks){if(!d.alive||d.s<i-6||d.s>i+s)continue;let f=d.y+Math.sin(this.t*3.2+d.s)*.12;if(u<6){let _=this.rays[u++];_.visible=!0,_.position.set(d.x,f+.1,-d.s-.5),_.rotation.z=this.t*.9;let y=3.7+Math.sin(this.t*5)*.3;_.scale.set(y,y,1),_.material.color.set(d.type==="letter"?"#ffe98a":d.type==="box"?"#ffc2f0":"#fff6cf")}if(d.type==="letter"){if(p<3){let _=this.cards[p++],y=t.word||"A",x=this.letTex(y[Math.min(y.length-1,t.got||0)]);_.material.map!==x&&(_.material.map=x,_.material.needsUpdate=!0),_.visible=!0,_.position.set(d.x,f+.1,-d.s),_.rotation.y=Math.sin(this.t*2.4)*.5}continue}let[v,m,g]=$0[d.type];l.add(v,d.x,f-.62*m+g,-d.s,this.t*2.1,m)}for(;u<6;u++)this.rays[u].visible=!1;for(;p<3;p++)this.cards[p].visible=!1;for(let[d,f,v,m]of this.cloudR)l.add("cloud",n.position.x*.9+(d+this.t*.7+130)%260-130,f,n.position.z+v,0,m*.95,m*.5,m*.7);i<30&&c.murals.add({name:"@mural",x:-1.735,y:2.12,z:-.75,m:5,w:8.2,h:2.75}),l.end(),c.murals.end(),c.follow(n)}};var Kh={low:[0,1.15],high:[1,3.45],mid:[.8,1.4]},sr=2.6,qp={maple:[["t_subway_a","t_subway_b","t_subway_c"],["t_city_a","t_city_c","t_city_c"],["t_loco_a","t_coach_a","t_coach_b"],["t_square_b","t_square_c","t_square_b"]],harbour:[["t_diesel_a","t_cont_red","t_cont_blue","t_cont_green"],["t_cont_green","t_cont_blue","t_cont_red"],["t_double_a","t_double_b","t_double_c"],["t_tank","t_tank_large","t_cont_red"]],pine:[["t_loco_c","t_coach_a","t_coach_b"],["t_bullet_a","t_bullet_b","t_bullet_c"],["t_diesel_a","t_wood","t_coal","t_wood"],["t_loco_b","t_coach_b","t_coach_a"]],neon:[["t_bullet_a","t_bullet_b","t_bullet_c"],["t_subway_a","t_subway_b","t_subway_c"],["t_double_a","t_double_b","t_double_c"],["t_city_a","t_city_c","t_city_c"]],canyon:[["t_loco_b","t_coal","t_dirt","t_wood"],["t_diesel_a","t_tank_large","t_tank","t_dirt"],["t_loco_a","t_coach_b","t_coach_a"],["t_dirt","t_coal","t_wood"]]},Yp=["maple","harbour","pine","neon","canyon"],ar=class{constructor(e,t={}){this.reset(e,t)}reset(e,{tutorial:t=!1,startTrain:i=!0}={}){this.seed=e,this.rng=new Rn(e),this.obs=[],this.coins=[],this.picks=[],this.genS=62,this.tutorial=t,this.tutStep=0,this.lastPower=0,this.lastLetter=0,this.uid=0,this.letter=!0,this.version=0,i&&this.addTrain(0,-13,2,{set:["t_cont_blue","t_cont_green"]})}trainTop(e,t){return t<e.s0||t>e.s1?0:e.ramp&&t<e.s0+e.ramp?ve.TRAIN_H*Ie((t-e.s0)/e.ramp,0,1):ve.TRAIN_H}laneTop(e,t){let i=0;for(let n of this.obs)n.kind==="train"&&n.lane===e&&!n.gone&&t>=n.s0&&t<=n.s1&&(i=Math.max(i,this.trainTop(n,t)));return i}groundAt(e,t,i){let n=Ie(Math.round(e/Tt(2))+1,0,2),s=Math.max(this.laneTop(n,t-ve.HW*.5),this.laneTop(n,t+ve.HW));return i>=s-ve.STEP?s:0}near(e,t){let i=[];for(let n of this.obs)!n.gone&&n.s1>=e&&n.s0<=t&&i.push(n);return i}addTrain(e,t,i,n={}){let s=this.rng,a=n.ramp?ve.RAMP:0,o=i*ve.CAR+(i-1)*ve.CAR_GAP,l=Yp[Math.floor(Math.max(0,t)/Vi)%Yp.length],c=n.set||s.pick(qp[l]);n.moving&&(c=qp[l].filter(p=>/subway_a|city_a|loco|diesel|bullet_a|double_a/.test(p[0]))[s.int(0,1)]);let h=[];for(let p=0;p<i;p++)h.push(p===0?a?c[1]:c[0]:c[1+(p-1)%(c.length-1)]);let u={id:++this.uid,kind:"train",lane:e,s0:t,s1:t+a+o,ramp:a,moving:!!n.moving,vt:n.vt||0,active:!1,cars:h,gap:ve.CAR+ve.CAR_GAP};return this.obs.push(u),this.version++,u}addBarrier(e,t,i){let n={id:++this.uid,kind:"bar",type:i,lane:e,s0:t-.22,s1:t+.22,s:t};return this.obs.push(n),this.version++,n}addCoin(e,t,i){this.coins.push({x:Tt(e),s:t,y:i,alive:!0,mag:!1})}coinLine(e,t,i,n=.95,s=sr){for(let a=0;a<i;a++)this.addCoin(e,t+a*s,n)}coinArc(e,t,i,n=0){let s=Gs(i),a=7;for(let o=0;o<a;o++){let l=o/(a-1),c=.1+.8*l;this.addCoin(e,t+i*s*(c-.5),n+.95+ve.JUMP_H*4*c*(1-c))}}coinRamp(e,t){let i=Math.min(e.s1-1.5,e.s0+e.ramp+t);for(let n=e.s0+2;n<i;n+=sr)this.addCoin(e.lane,n,this.trainTop(e,n)+.95)}addPick(e,t,i,n=1.15){let s={id:++this.uid,type:i,lane:e,x:Tt(e),s:t,y:n,alive:!0};return this.picks.push(s),s}skyCoins(e,t,i){let n=this.rng.int(0,2),s=e;for(;s<t;){let a=this.rng.int(9,16);for(let o=0;o<a&&s<t;o++,s+=sr*1.2)this.addCoin(n,s,i);n=Ie(n+this.rng.sign(),0,2),s+=4}}pogoCoins(e,t,i){let n=ve.POGO_T,s=this.rng;for(let a=0;a<3;a++)for(let o=0;o<15;o++){let l=.12+o/14*.7;this.addCoin(a,e+i*n*l,t+1+ve.POGO_H*4*l*(1-l))}s.chance(.6)&&this.addPick(s.int(0,2),e+i*n*.86,s.pick(["magnet","shoes","x2"]),t+1.2+ve.POGO_H*4*.86*.14)}genTutorial(){let e=this.genS,t=this.tutStep,i=Cn(e),n=e,s=(a,o)=>{this.addTrain(0,a,o),this.addTrain(2,a+3,o)};t===0||t===1?(t===0&&s(e-34,7),this.addBarrier(1,e+4,"low").tut="U",n=e+4):t===2||t===3?(t===2&&s(e-14,7),this.addBarrier(1,e,"high").tut="D",n=e):t===4?(this.addTrain(1,e,2).tut="L",this.addTrain(2,e-12,3),n=e+8):t===5?(this.addTrain(0,e,2).tut="R",n=e+6):t===6?(this.addTrain(1,e,3).tut="R",this.coinLine(2,e,8),n=e+24):(this.tutBoard=e,n=e+40),this.tutStep++,this.tutStep>7&&(this.tutorial=!1),this.genS=n+i*(t<7?1.75:1.2)}genSection(){if(this.tutorial)return this.genTutorial();let e=this.rng,t=this.genS,i=Cn(t),n=Lp(t),s=ve.CAR+ve.CAR_GAP,a;t<100?a="intro":a=e.weighted({row:1.7-n*.7,zig:1+n*.7,trains:3,wall:1+n*.9,oncoming:.9+n*1.4,breather:.45-n*.25,corridor:1.1+n*.5}),this.forceType&&(a=this.forceType);let o=t,l=!1,c=f=>[0,1,2].filter(v=>!f.includes(v)),h=()=>e.weighted({low:1.1,high:.9,mid:.7}),u=(f,v,m,g)=>{m==="high"?this.coinLine(f,v-sr*2,5,.6):this.coinArc(f,v,g)};if(a==="intro")this.addTrain(0,t-8,2),e.chance(.6)&&this.addTrain(2,t-2,2),this.coinLine(1,t-4,8),o=t+16;else if(a==="row"){let f=e.int(1,n>.2?3:2),v=[0,1,2].sort(()=>e.next()-.5),m=v.slice(0,f),g=m.map(h);m.forEach((y,x)=>this.addBarrier(y,t,g[x]));let _=c(m);if(_.length&&e.chance(.5))this.coinLine(e.pick(_),t-9,8);else{let y=e.int(0,f-1);u(m[y],t,g[y],i)}o=t+1}else if(a==="zig"){let f=e.int(2,3+Math.round(n*2)),v=t,m=e.int(0,2);for(let g=0;g<f;g++){let _=Ie(m+e.int(-1,1),0,2),y=[_];e.chance(.35+n*.35)&&y.push(e.pick(c(y)));for(let x of y){let b=h();this.addBarrier(x,v,b),x===_&&e.chance(.35)&&u(x,v,b,i)}e.chance(.4)&&this.coinLine(e.pick(c(y)),v-4,4),m=_,o=v+1,v+=i*e.range(1.15,1.45)}}else if(a==="trains"||a==="corridor"){let v=a==="corridor"||e.chance(.5+n*.25)?e.pick([[0,1],[1,2],[0,2],[0,2]]):[e.int(0,2)],m=e.chance(.42)?e.pick(v):-1,g=[],_=t;for(let b of v){let M=t+e.range(0,i*.3),P=a==="corridor"||e.chance(.35)?2:1;for(let L=0;L<P;L++){let O=a==="corridor"?e.int(2,4):e.int(1,2+Math.round(n*2)),z=this.addTrain(b,M,O,{ramp:b===m&&L===0});if(g.push(z),_=Math.max(_,z.s1),L+1<P){let V=i*Gs(i)*e.range(.42,.55);b===m&&this.coinArc(b,z.s1+V*.5,i,ve.TRAIN_H),M=z.s1+V}}}let y=c(v),x=t+i*.85;if(a==="corridor"||e.chance(.4+n*.35))for(;x<_-3;){let b=e.pick(y),M=h();this.addBarrier(b,x,M),e.chance(.3)&&u(b,x,M,i),x+=i*e.range(1.3,1.75)}else this.coinLine(e.pick(y),t+3,Math.max(4,Math.min(16,Math.floor((_-t-6)/sr))));for(let b of g)b.ramp&&(this.coinRamp(b,26),l=!0);o=_}else if(a==="wall"){let f=[0,1,2].sort(()=>e.next()-.5),v=f.slice(0,e.chance(.35)?2:1),m=e.int(2,3+Math.round(n*2)),g=t+2,_=[],y=g;for(let M=0;M<3;M++){let P=v.includes(M),L=this.addTrain(M,P?g:g+ve.RAMP*.6,Math.max(2,m+(e.chance(.3)?e.sign():0)),{ramp:P});_.push(L),y=Math.max(y,L.s1)}let x=_[v[0]];this.coinRamp(x,12);let b=x.lane;for(let M=x.s0+x.ramp+14;M<y-2;M+=sr){e.chance(.05)&&(b=Ie(b+e.sign(),0,2));let P=_[b];M<P.s1-1.5&&M>P.s0+P.ramp+1&&this.addCoin(b,M,ve.TRAIN_H+.95)}e.chance(.3)&&t-this.lastPower>200&&(this.addPick(x.lane,x.s0+x.ramp+12,e.pick(["shoes","magnet","x2","pogo"]),ve.TRAIN_H+1.15),this.lastPower=t),l=!0,o=y}else if(a==="oncoming"){let f=e.int(0,2),v=e.int(2,3+Math.round(n)),m=e.range(10,14)+n*4,g=t+4,_=Cn(g),y=v*s,x=g+yt.ACT*m/(_+m),b=g+y*_/(_+m),M=this.addTrain(f,x,v,{moving:!0,vt:m});M.meet=g,o=Math.max(x+y,b);let P=c([f]);if(e.chance(.55+n*.2)){let L=e.pick(P),O=e.chance(.35),z=this.addTrain(L,g-e.range(0,8),e.int(1,2+Math.round(n*2)),{ramp:O});O&&(this.coinRamp(z,26),l=!0),o=Math.max(o,z.s1);let V=P.filter(H=>H!==L)[0];if(e.chance(.5+n*.3))for(let H=g+i*.9;H<z.s1-3;H+=i*e.range(1.35,1.75))this.addBarrier(V,H,h());else this.coinLine(V,g,8)}else this.coinLine(e.pick(P),g-4,9)}else{let f=e.int(0,2),v=t,m=i*e.range(1.2,1.8);for(;v<t+m;){let g=e.int(4,7);this.coinLine(f,v,g),v+=g*sr+4,f=Ie(f+e.sign(),0,2)}o=t+m}let p=i*wt(1.15,.82,n)*e.range(1,1.25)+(l?i*.55:0),d=o+p*(l?.7:.5)+1;t>170&&d-this.lastPower>230&&e.chance(.42)?(this.addPick(e.int(0,2),d,e.weighted({magnet:3,shoes:2.4,jet:2,x2:2.2,pogo:2.2,box:1.1,key:t>900?.4:0})),this.lastPower=d):this.letter&&t>120&&d-this.lastLetter>330&&d-this.lastPower>60&&e.chance(.5)&&(this.addPick(e.int(0,2),d,"letter"),this.lastLetter=d),this.genS=o+p}update(e,t,i){for(;this.genS<t+i;)this.genSection();for(let a of this.obs)if(!(!a.moving||a.gone)&&(!a.active&&a.s0-t<yt.ACT&&(a.active=!0,a.justActive=!0),a.active)){let o=a.vt*e;a.s0-=o,a.s1-=o}let n=t-22,s=!1;for(let a of this.obs)if(a.s1<n){s=!0;break}s&&(this.obs=this.obs.filter(a=>a.s1>=n),this.version++),(this.coins.length>400||this.coins.length&&this.coins[0].s<n)&&(this.coins=this.coins.filter(a=>a.alive&&a.s>=n)),this.picks.some(a=>!a.alive||a.s<n)&&(this.picks=this.picks.filter(a=>a.alive&&a.s>=n))}clear(e,t){let i=[];for(let n of this.obs)n.gone||(n.s1>=e&&n.s0<=t||n.moving&&n.active&&n.s0<t+70&&n.s1>e)&&(n.gone=!0,i.push(n));return this.version++,i}};var $s=class{constructor(){this.reset()}reset(){this.s=0,this.x=0,this.y=0,this.vy=0,this.g=ve.FALL_G,this.speed=0,this.lane=1,this.laneFrom=1,this.x0=0,this.laneP=1,this.hop=1,this.hopD=1,this.grounded=!0,this.fall0=0,this.airT=0,this.landT=9,this.roll=0,this.rollQ=!1,this.jumpBuf=0,this.rollBuf=0,this.alive=!0,this.started=!1,this.inv=0,this.landInv=!1,this.blink=0,this.jet=0,this.jetMax=0,this.hs=0,this.hsMax=0,this.pogo=0,this.shoes=0,this.magnet=0,this.x2=0,this.maxT={jet:1,shoes:1,magnet:1,x2:1},this.boardT=0,this.near=0,this.stumT=9,this.stumK="",this.time=0,this.score=0,this.coins=0,this.mult=1,this.baseMult=1,this.jumps=0,this.rolls=0,this.powerups=0,this.roofM=0,this.dodged=0,this.lanes=0,this.stumbles=0,this.nearMiss=0,this.revives=0,this.letters=0,this.noJumpScore=0,this.noLaneScore=0,this.crashKind="",this.crashO=null,this.jumpStyle=0,this.queue=[]}get flying(){return this.jet>0||this.hs>0}get safe(){return this.flying||this.pogo>0}get height(){return this.roll>0?ve.H_ROLL:ve.H}get onRoof(){return this.grounded&&this.y>2}act(e){this.alive&&this.started&&this.queue.push(e)}step(e,t,i){if(!this.alive)return;for(this.time+=e,this.landT+=e,this.stumT+=e;this.queue.length;)this.input(this.queue.shift(),i);let n=Cn(this.s)*(this.hs>0?2.3:1),s=n*e,a=this.x;if(this.speed=n,this.s+=s,this.laneP<1){this.laneP=Math.min(1,this.laneP+e/Pp(n));let o=1-(1-this.laneP)*(1-this.laneP);this.x=this.x0+(Tt(this.lane)-this.x0)*(this.laneP>=1?1:o)}this.hop<1&&(this.hop=Math.min(1,this.hop+e/ve.HOP_T)),this.roll>0&&(this.roll=Math.max(0,this.roll-e)),this.jumpBuf>0&&(this.jumpBuf-=e),this.inv>0&&(this.inv-=e,this.inv<=0&&this.insideTrain(t)&&(this.inv=.05));for(let o of["shoes","magnet","x2"])this[o]>0&&(this[o]-=e,this[o]<=0&&(this[o]=0,i&&i.push({type:"powerEnd",id:o})));if(this.boardT>0&&(this.boardT-=e,this.boardT<=0&&(this.boardT=0,i&&i.push({type:"boardEnd"}))),this.near>0&&(this.near-=e),this.vertical(e,s,t,i),i&&!this.grounded&&(this.pogo&&this.vy<0||this.landInv)&&this.insideTrain(t)&&i.push({type:"clear"}),!this.safe&&this.inv<=0&&!this.landInv&&this.collide(t,a,i),this.mult=(this.x2>0?2:1)*this.baseMult,this.score+=s*yt.scorePerM*this.mult,!this.jumps&&!this.rolls&&(this.noJumpScore=this.score),this.lanes||(this.noLaneScore=this.score),i)for(let o of t.obs)o.moving&&o.active&&!o.passed&&o.s1<this.s&&(o.passed=!0,o.gone||(this.dodged++,i.push({type:"dodge"})))}input(e,t){if(e==="L"||e==="R"){let i=e==="L"?-1:1,n=this.lane+i;if(n<0||n>2){t&&t.push({type:"bump",d:i});return}this.laneFrom=this.lane,this.lane=n,this.x0=this.x,this.laneP=0,this.lanes++,this.hopD=i,this.grounded&&(this.hop=0),t&&t.push({type:"lane",d:i})}else if(e==="U"){if(this.safe)return;this.grounded?this.jump(t):this.jumpBuf=.2}else if(e==="D"){if(this.safe)return;this.grounded?this.startRoll(t):(this.vy=Math.min(this.vy,-ve.SLAM),this.rollQ=!0,t&&t.push({type:"slam"}))}else e==="B"&&t&&t.push({type:"boardReq"})}startRoll(e){this.roll=ve.ROLL_T,this.rolls++,this.hop=1,e&&e.push({type:"roll"})}jump(e){let t=this.shoes>0,i=t?ve.HI_T:Gs(this.speed||yt.v0),n=t?ve.HI_H:ve.JUMP_H;this.g=8*n/(i*i),this.vy=4*n/i,this.airV=this.vy,this.grounded=!1,this.fall0=this.y,this.airT=0,this.roll=0,this.hop=1,this.jumps++,this.jumpStyle=(this.jumpStyle+1+this.jumps%2)%3,e&&e.push({type:"jump",hi:t})}startPogo(e){let t=ve.POGO_T,i=ve.POGO_H;this.pogo=1,this.g=8*i/(t*t),this.vy=4*i/t,this.airV=this.vy,this.grounded=!1,this.fall0=this.y,this.airT=0,this.roll=0,this.hop=1}vertical(e,t,i,n){if(this.flying){this.jet>0&&(this.jet-=e,this.jet<=0&&(this.jet=0,this.endFlight(n,"jet"))),this.hs>0&&(this.hs-=t,this.hs<=0&&(this.hs=0,this.endFlight(n,"hs"))),this.flying&&(this.y=ci(this.y,ve.JET_Y,3,e),this.vy=0,this.grounded=!1,this.airT+=e);return}let s=this.inv>0&&this.insideTrain(i)?0:i.groundAt(this.x,this.s,this.y);if(this.grounded&&this.y>s+.08&&(this.grounded=!1,this.vy=0,this.g=ve.FALL_G,this.airV=8,this.fall0=this.y,this.airT=0),this.grounded){this.y=s,this.y>2&&(this.roofM+=t);return}if(this.airT+=e,this.vy-=this.g*e,this.y+=this.vy*e,this.fall0=Math.max(this.fall0,this.y),this.y>s||this.vy>0&&this.pogo)return;let a=this.fall0-s;this.y=s,this.vy=0,this.grounded=!0,this.landT=0,this.pogo&&(this.pogo=0,this.inv=Math.max(this.inv,.5)),this.landInv&&(this.landInv=!1,this.inv=Math.max(this.inv,.5)),n&&n.push({type:"land",drop:a}),this.rollQ?(this.rollQ=!1,this.startRoll(n)):this.jumpBuf>0&&(this.jumpBuf=0,this.jump(n))}endFlight(e,t){this.grounded=!1,this.vy=0,this.g=16,this.airV=8,this.fall0=this.y,this.landInv=!0,e&&e.push({type:"flightEnd",what:t})}insideTrain(e){for(let t of e.near(this.s-ve.HW,this.s+ve.HW))if(!(t.kind!=="train"||Math.abs(this.x-Tt(t.lane))>ve.TRAIN_W/2+ve.HW)&&this.y<e.trainTop(t,Ie(this.s+ve.HW,t.s0+.01,t.s1))-ve.STEP)return!0;return!1}collide(e,t,i){let n=ve.HW,s=this.y,a=this.y+this.height;for(let o of e.obs){if(o.gone||o.s1<=this.s-n||o.s0>=this.s+n)continue;let l=Tt(o.lane),c=o.kind==="train"?ve.TRAIN_W/2:1.2;if(this.x+n<=l-c||this.x-n>=l+c)continue;let h;if(o.kind==="train")h=s<e.trainTop(o,Math.min(o.s1,this.s+n))-ve.STEP;else{let[p,d]=Kh[o.type];h=s<d-(this.vy<0?.25:.1)&&a>p+.05}if(!h){if(i&&o.kind==="bar"&&!o.nm&&Math.abs(this.s-o.s)<.4){o.nm=!0;let[p,d]=Kh[o.type];(s>.3&&s-d<.35||this.roll>0&&this.roll<.16)&&(this.nearMiss++,i.push({type:"near"}))}continue}!(t+n>l-c&&t-n<l+c)&&this.laneP<1?this.stumble(i,o):this.crash(i,o);return}if(i)for(let o of e.obs)o.kind==="train"&&!o.nm&&!o.gone&&o.lane===this.laneFrom&&this.laneP>.5&&this.lane!==this.laneFrom&&o.s0-this.s>0&&o.s0-this.s<this.speed*.13&&this.y<2&&(o.nm=!0,this.nearMiss++,i.push({type:"near"}))}stumble(e,t){if(this.boardT>0)return this.breakBoard(e);if(this.lane=this.laneFrom,this.x0=this.x,this.laneP=.25,this.hop=1,this.stumbles++,this.stumT=0,this.near>0)return this.crash(e,t,"caught");this.near=yt.CHASE_NEAR,e&&e.push({type:"stumble",d:Math.sign(this.x0-Tt(this.lane))||1})}crash(e,t,i){if(this.boardT>0)return this.breakBoard(e);this.alive=!1,this.crashO=t,this.roll=0,this.crashKind=i||(t&&t.kind==="train"?t.moving?"moving":"train":"barrier"),e&&e.push({type:"crash",kind:this.crashKind})}breakBoard(e){this.boardT=0,this.inv=1.2,this.near=0,e&&e.push({type:"boardBreak"})}revive(){this.alive=!0,this.inv=2,this.near=0,this.queue.length=0,this.revives++,this.roll=0,this.stumT=9,this.lane=Ie(Math.round(this.x/Hs)+1,0,2),this.laneFrom=this.lane,this.x0=this.x,this.laneP=0,this.vy=0,this.y>.1&&(this.grounded=!1,this.g=ve.FALL_G)}usePower(e,t,i){if(this.powerups++,e==="pogo"){this.startPogo(i),i&&i.push({type:"power",id:e});return}let n=Ip(e,t);this.maxT[e]=n,e==="jet"?(this.jet=n,this.jetMax=n,this.pogo=0,this.vy=0,this.grounded=!1,this.roll=0,this.airT=0,this.fall0=this.y):this[e]=n,i&&i.push({type:"power",id:e,t:n})}startBoard(){this.boardT=Up}startHeadstart(e){this.hs=e,this.hsMax=e,this.jet=0,this.grounded=!1,this.airT=0}collect(e,t,i){if(!this.alive)return;let n=this.y+this.height*.5,s=this.magnet>0||this.hs>0;for(let a of e.coins){if(!a.alive)continue;let o=a.s-this.s;if(!(o<-2||o>30)){if(s&&!a.mag&&o<17&&Math.abs(a.x-this.x)<7&&Math.abs(a.y-n)<6&&(a.mag=!0),a.mag){let l=1-Math.exp(-13*t);a.s+=(this.s+.3-a.s)*l+this.speed*t*.55,a.x+=(this.x-a.x)*l,a.y+=(n-a.y)*l}Math.abs(a.s-this.s)<.95&&Math.abs(a.x-this.x)<1.1&&a.y>this.y-.7&&a.y<this.y+this.height+.7&&(a.alive=!1,this.coins++,i.push({type:"coin",x:a.x,y:a.y,s:a.s}))}}for(let a of e.picks)a.alive&&Math.abs(a.s-this.s)<1.3&&Math.abs(a.x-this.x)<1.2&&a.y>this.y-.9&&a.y<this.y+this.height+.9&&(a.alive=!1,i.push({type:"pickup",id:a.type,p:a}))}};var Qh=1/60,$p=8,K0=22,Q0=36,ev=["","L","R","U","D"],jo=class{constructor(e={}){this.t=0,this.plan=[],this.coins=e.coins!==!1}think(e,t){return!e.alive||!e.started?"":this.t>0?(this.t--,""):(this.t=$p-1,(!this.plan.length||this.age++>=2)&&(this.plan=this.search(e,t),this.age=0),this.plan.shift()||"")}search(e,t){let i=Object.create(ar.prototype);i.obs=t.obs.filter(c=>!c.gone&&c.s1>e.s-4&&c.s0<e.s+190).map(c=>({...c}));let n=this.coins?t.coins.filter(c=>c.alive&&c.s>e.s&&c.s<e.s+90):[],s=t.picks.filter(c=>c.alive&&c.s>e.s&&c.s<e.s+110),a=c=>{let h=Object.assign(Object.create(Object.getPrototypeOf(c)),c);return h.queue=[],h},o=[{r:a(e),path:[],v:0}],l=o[0];for(let c=0;c<K0&&o.length;c++){let h=new Map,u=[];for(let p of o)for(let d of ev){let f=p.r;if(d==="L"&&(f.lane===0||f.laneP<.7)||d==="R"&&(f.lane===2||f.laneP<.7)||d==="U"&&(!f.grounded||f.safe)||d==="D"&&(f.roll>.1||f.safe))continue;let v=a(f);d&&v.queue.push(d),u.push({r:v,path:c<6?p.path.concat(d):p.path,v:p.v-(d?.35:0)-(d==="L"||d==="R"?.1:0)})}for(let p=0;p<$p;p++){let d=u.length?u[0].r.s:0;for(let f of i.obs)f.moving&&(!f.active&&f.s0-d<78&&(f.active=!0),f.active&&(f.s0-=f.vt*Qh,f.s1-=f.vt*Qh));for(let f of u)f.r.alive&&f.r.step(Qh,i,null)}for(let p of u){if(!p.r.alive||p.r.stumbles>e.stumbles)continue;let d=p.r;for(let m of n)Math.abs(m.s-d.s)<2.4&&Math.abs(m.x-d.x)<1.2&&Math.abs(m.y-d.y-.75)<1.5&&(p.v+=.3);for(let m of s)Math.abs(m.s-d.s)<2.4&&Math.abs(m.x-d.x)<1.2&&Math.abs(m.y-d.y-.75)<1.5&&(p.v+=3);let f=d.lane+"|"+Math.round(d.y*2)+"|"+(d.grounded?1:d.vy>0?2:3)+"|"+(d.roll>0?1:0)+"|"+(d.laneP<1?1:0),v=h.get(f);(!v||v.v<p.v)&&h.set(f,p)}o=[...h.values()].sort((p,d)=>d.v-p.v).slice(0,Q0),o.length&&(l=o[0])}return this.dead=!o.length,l.path.slice()}};var Et={glow:0,smoke:1,star:2,spark:3,ring:4,burst:5,ray:6,streak:7},Xo=new Ee,qo=class{constructor(e,t,i=420){this.max=i,this.list=[],this.k=1;let n=new Eo;n.setAttribute("position",new Pe([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),n.setIndex([0,1,2,0,2,3]),this.A=new vi(new Float32Array(i*4),4),this.B=new vi(new Float32Array(i*4),4),this.C=new vi(new Float32Array(i*4),4),n.setAttribute("a",this.A),n.setAttribute("b",this.B),n.setAttribute("c",this.C),n.instanceCount=0,this.g=n;let s=new St({uniforms:{map:{value:t},uBendY:Ke.uBendY,uBendX:Ke.uBendX,uBendS:Ke.uBendS},transparent:!0,depthWrite:!1,blending:Kd,blendSrc:Ah,blendDst:Ms,vertexShader:`attribute vec4 a; attribute vec4 b; attribute vec4 c; varying vec4 vc; varying vec2 vu; varying float ad; uniform float uBendY; uniform float uBendX; uniform float uBendS;
        void main(){ float t = floor(c.x); ad = c.y; vu = (uv() + vec2(mod(t, 4.0), 1.0 - floor(t / 4.0))) * vec2(0.25, 0.5); vc = b;
          vec4 w = vec4(a.xyz, 1.0); float bz = max(0.0, cameraPosition.z - w.z - uBendS); w.y -= uBendY * bz * bz; w.x += uBendX * bz * bz;
          float s = sin(c.z), q = cos(c.z); vec2 p = vec2(position.x * c.w, position.y) * a.w; p = vec2(p.x * q - p.y * s, p.x * s + p.y * q); vec4 v = viewMatrix * w; v.xy += p; gl_Position = projectionMatrix * v; }`.replace("uv()","(position.xy + 0.5)"),fragmentShader:`uniform sampler2D map; varying vec4 vc; varying vec2 vu; varying float ad; void main(){ float al = texture2D(map, vu).a * vc.a; if (al < 0.01) discard; gl_FragColor = vec4(vc.rgb * al, al * (1.0 - ad));
#include <colorspace_fragment>
 }`});this.mesh=new $e(n,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh)}clear(){this.list.length=0}emit(e){this.list.length>=this.max&&this.list.shift(),Xo.set(e.col||"#ffffff"),this.list.push({x:e.x,y:e.y,z:e.z,vx:e.vx||0,vy:e.vy||0,vz:e.vz||0,age:0,life:e.life||.5,s0:e.s0??.3,s1:e.s1??0,R:Xo.r,G:Xo.g,B:Xo.b,a:e.a??1,t:e.t||0,add:e.add?1:0,drag:e.drag||0,g:e.g||0,r:e.r??0,vr:e.vr||0,w:e.w||1,hold:e.hold||0})}burst(e,t,i,n,s,a=3,o=1){e=Math.ceil(e*this.k);for(let l=0;l<e;l++){let c=Math.random()*6.283,h=Math.random()*1.6-.3,u=a*(.4+Math.random()*.8);this.emit({...s,x:t,y:i,z:n,vx:Math.cos(c)*u+(s.vx||0),vy:h*u*o+(s.vy||0),vz:Math.sin(c)*u+(s.vz||0),r:Math.random()*6.28,vr:(Math.random()-.5)*8,life:(s.life||.5)*(.7+Math.random()*.6),s0:(s.s0||.3)*(.7+Math.random()*.6)})}}update(e){let t=0,i=this.list,n=0;for(let s=0;s<i.length;s++){let a=i[s];if(a.age+=e,a.age>=a.life)continue;i[n++]=a;let o=a.age/a.life,l=Math.exp(-a.drag*e);a.vx*=l,a.vy=a.vy*l-a.g*e,a.vz*=l,a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,a.r+=a.vr*e;let c=t*4;this.A.array.set([a.x,a.y,a.z,a.s0+(a.s1-a.s0)*o],c),this.B.array.set([a.R,a.G,a.B,a.a*(o<a.hold?1:1-(o-a.hold)/(1-a.hold))],c),this.C.array.set([a.t,a.add,a.r,a.w],c),t++}i.length=n,this.g.instanceCount=t,this.A.needsUpdate=this.B.needsUpdate=this.C.needsUpdate=!0,this.mesh.visible=t>0}};var eu={jump:[["jump"],.5,.12],lane:[["lane"],.32,.12],roll:[["roll"],.5,.08],swoosh:[["swoosh"],.4,.1],near:[["near"],.6,.05],land:[["land"],.45,.1],landRoof:[["landRoof"],.5,.1],thud:[["thud"],.6,.05],bump:[["bump"],.5,.05],spring:[["spring"],.5,.08],boing:[["boing"],.5,.05],stumble:[["stumble"],.7,.05],alarm:[["alarm"],.35,.02,.8],crash:[["crash"],.9,.04],break:[["break"],.8,.05],caught:[["caught"],.7,.03],horn:[["horn"],.42,.1,1.2],jet:[["jetup"],.6,.03],power:[["power"],.5,0],powerEnd:[["powerEnd"],.28,0],board:[["board"],.6,.03],revive:[["revive"],.6,0],rewind:[["rewind"],.5,0],letter:[["letter"],.6,0],key:[["key"],.6,0],district:[["district"],.4,0],start:[["start"],.5,0],mission:[["mission"],.6,0],fanfare:[["fanfare"],.65,0],boxin:[["boxin"],.6,.05],boxopen:[["boxopen"],.65,0],click:[["click"],.8,.06],pick:[["pick"],.5,0],buy:[["buy"],.55,0],deny:[["deny"],.4,0]},tu={gravel:["step0","step1","step2","step3"],roof:["roof0","roof1","roof2"],snow:["snow0","snow1","snow2"]},tv={gravel:.2,roof:.2,snow:.3},Zp={run:[66.55,.42],menu:[55.17,.34]},Yo=class{constructor(){this.b={},this.on=!0,this.mus=!0,this.loops={},this.last={},this.want="menu",this.log={}}load(){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ac=new e;let t=(o,l)=>{let c=this.ac.createGain();return c.gain.value=o,c.connect(l),c},i=this.ac.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=5,i.connect(this.ac.destination),this.master=t(1,i),this.sfx=t(1,this.master),this.mg=t(1,this.master),this.md=t(1,this.mg),this.setSound(this.on),this.setMusic(this.mus);let n=async(o,l)=>{try{this.b[o]=await this.ac.decodeAudioData(await Mp(l))}catch{this.failed=(this.failed||[]).concat(o)}},s=new Set(["coin","pass","jet","hum"]);for(let o in eu)eu[o][0].forEach(l=>s.add(l));for(let o in tu)tu[o].forEach(l=>s.add(l));for(let o of s)n(o,`sounds/${o}.mp3`);for(let o in Zp)n("m_"+o,`music/${o}.mp3`).then(()=>{this.want===o&&this.music(o)});let a=()=>this.unlock();for(let o of["pointerdown","keydown","touchend"])window.addEventListener(o,a,{passive:!0})}unlock(){this.ac&&this.ac.state==="suspended"&&!this.hid&&this.ac.resume()}src(e,t,i=1,n=0,s=this.sfx){if(!this.ac||!this.b[e]||this.ac.state!=="running")return null;let a=this.ac.createBufferSource(),o=this.ac.createGain();a.buffer=this.b[e],a.playbackRate.value=i,o.gain.value=t,a.connect(o);let l=o;return n&&this.ac.createStereoPanner&&(l=this.ac.createStereoPanner(),l.pan.value=Ie(n,-1,1),o.connect(l)),l.connect(s),a.start(),{s:a,g:o}}play(e){this.log[e]=(this.log[e]||0)+1;let t=eu[e];if(!t||!this.on||!this.ac)return;let i=this.ac.currentTime;t[3]&&i-(this.last[e]||-9)<t[3]||(this.last[e]=i,this.src(t[0][Math.random()*t[0].length|0],t[1],1+(Math.random()-.5)*2*t[2]))}coin(e){if(this.log.coin=(this.log.coin||0)+1,!this.on||!this.ac)return;let t=this.ac.currentTime;if(t-(this.last.coin||-9)<.045)return;this.last.coin=t;let i=[0,2,4,5,7,9,11,12,12,14,14,16,16,17,19];this.src("coin",.34,Math.pow(2,i[e]/12)*.9)}foot(e){if(this.log.foot=(this.log.foot||0)+1,this.on){let t=tu[e];this.fi=((this.fi||0)+1)%t.length,this.src(t[this.fi],tv[e],.95+Math.random()*.14)}}pass(e){this.log.pass=(this.log.pass||0)+1,this.on&&this.src("pass",.6,1.25,e/4)}loop(e,t){this.log["loop_"+e]=(this.log["loop_"+e]||0)+(t?1:0);let i=this.loops[e];if(t){if(i||!this.on)return;let n=this.src(e,1e-4,1);if(!n)return;n.s.loop=!0,n.g.gain.linearRampToValueAtTime(e==="jet"?.38:.16,this.ac.currentTime+.25),this.loops[e]=n}else if(i){delete this.loops[e];let n=this.ac.currentTime;i.g.gain.cancelScheduledValues(n),i.g.gain.setValueAtTime(i.g.gain.value,n),i.g.gain.linearRampToValueAtTime(0,n+.3),i.s.stop(n+.35)}}music(e){if(this.want=e,!this.ac||!this.b["m_"+e]||this.cur&&this.cur.n===e)return;let t=this.ac.currentTime,[i,n]=Zp[e];if(this.cur){let o=this.cur;o.g.gain.setValueAtTime(o.g.gain.value,t),o.g.gain.linearRampToValueAtTime(0,t+.6),o.s.stop(t+.7)}let s=this.ac.createBufferSource(),a=this.ac.createGain();s.buffer=this.b["m_"+e],s.loop=!0,s.loopStart=.08,s.loopEnd=.08+i,a.gain.value=1e-4,a.gain.linearRampToValueAtTime(n,t+.5),s.connect(a),a.connect(this.md),s.start(0,.08),this.cur={n:e,s,g:a}}ramp(e,t,i=.25){if(!this.ac)return;let n=this.ac.currentTime;e.gain.cancelScheduledValues(n),e.gain.setValueAtTime(e.gain.value,n),e.gain.linearRampToValueAtTime(t,n+i)}duckMusic(e){this.md&&this.ramp(this.md,e,.4)}duck(e){if(this.ac)if(this.ramp(this.md,e?.35:1),e)for(let t of Object.keys(this.loops))this.held=(this.held||[]).concat(t),this.loop(t,!1);else{let t=this.held||[];this.held=[],t.forEach(i=>this.loop(i,!0))}}setSound(e){this.on=e,this.sfx&&this.ramp(this.sfx,e?1:0,.05)}setMusic(e){this.mus=e,this.mg&&this.ramp(this.mg,e?1:0,.2)}hidden(e){this.hid=e,this.ac&&(e?this.ac.suspend():this.ac.resume())}update(e,t,i){if(i==="home"||i==="over"){this.held=[];for(let n of Object.keys(this.loops))this.loop(n,!1)}}};var Jp={ArrowLeft:"L",KeyA:"L",ArrowRight:"R",KeyD:"R",ArrowUp:"U",KeyW:"U",ArrowDown:"D",KeyS:"D",Space:"B"},$o=class{constructor(e){this.actions=[],this.listeners=[],this.enabled=!1,this.swipe=null,this.lastTap=0,window.addEventListener("keydown",i=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space"].includes(i.code)&&i.preventDefault(),i.repeat)return;let n=i.target&&i.target.closest&&i.target.closest("button")&&["Space","Enter","NumpadEnter"].includes(i.code);if(this.enabled&&Jp[i.code]&&this.actions.push(Jp[i.code]),!n)for(let s of this.listeners)s(i)}),e.addEventListener("pointerdown",i=>{this.enabled&&(this.swipe={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now(),done:!1})}),e.addEventListener("pointermove",i=>{let n=this.swipe;if(!n||n.id!==i.pointerId||n.done||!this.enabled)return;let s=i.clientX-n.x,a=i.clientY-n.y,o=Math.max(24,Math.min(window.innerWidth,window.innerHeight)*.045);Math.abs(s)<o&&Math.abs(a)<o||(n.done=!0,Math.abs(s)>Math.abs(a)?this.actions.push(s<0?"L":"R"):this.actions.push(a<0?"U":"D"))});let t=i=>{let n=this.swipe;if(!n||n.id!==i.pointerId||(this.swipe=null,!this.enabled||n.done))return;let s=performance.now();s-n.t<300&&(s-this.lastTap<320?(this.actions.push("B"),this.lastTap=0):this.lastTap=s)};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",()=>{this.swipe=null})}onKey(e){this.listeners.push(e)}take(){let e=this.actions;return this.actions=[],e}clear(){this.actions.length=0,this.swipe=null}};var Kp="railrush_s1";function iu(){return{coins:0,keys:5,boards:3,headstarts:0,boosters:0,crew:"remy",crewOwned:["remy"],board:"plank",boardsOwned:["plank"],up:{jet:0,shoes:0,magnet:0,x2:0},mult:1,set:0,missions:null,totals:{},runs:[],stats:{runs:0,coins:0,dist:0,best:0,missions:0,noJumpScore:0,noLaneScore:0,bestDistricts:0,crewOwned:1},claimed:[],word:{day:"",word:"",got:0,done:!1,streak:0},settings:{sound:!0,music:!0,gfx:"auto"},tutDone:!1,autoLow:!1}}function Qp(r,e){for(let t in e)e[t]&&typeof e[t]=="object"&&!Array.isArray(e[t])&&r[t]&&typeof r[t]=="object"?Qp(r[t],e[t]):e[t]!==void 0&&(r[t]=e[t]);return r}function iv(){try{let r=localStorage.getItem(Kp);if(r)return Qp(iu(),JSON.parse(r))}catch{}return iu()}var B=iv();function ft(){try{localStorage.setItem(Kp,JSON.stringify(B))}catch{}}B.missions||su();function ef(){let r=iu();for(let e of Object.keys(B))delete B[e];Object.assign(B,r),su(),or(),ft()}function or(){let r=new Date,e=`${r.getFullYear()}-${r.getMonth()+1}-${r.getDate()}`,t=B.word;if(t.day!==e){let i=new Date(r-864e5),n=`${i.getFullYear()}-${i.getMonth()+1}-${i.getDate()}`;t.streak=t.done&&t.day===n?t.streak:0,t.day=e,t.word=Vh[Math.floor(r/864e5)%Vh.length],t.got=0,t.done=!1}return t}var nu=()=>Wh[Math.min(Wh.length-1,B.word.streak)];function tf(){let r=or();if(r.done)return null;r.got++;let e=0;return r.got>=r.word.length&&(e=nu(),r.done=!0,r.streak++,B.coins+=e),ft(),{i:r.got-1,pay:e}}function nf(){let r=new Date,e=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1),t=Math.floor((e-r)/6e4);return`${Math.floor(t/60)}h ${t%60}m`}var nv=[["nova",9e4],["sterling",6e4],["juno",4e4],["nico",24e3],["priya",14e3],["tobi",7e3],["zara",3e3],["remy",1e3]];function rf(r,e,t){B.runs.push({s:Math.floor(r),c:e,d:Math.floor(t),w:B.crew}),B.runs.sort((i,n)=>n.s-i.s),B.runs.length=Math.min(B.runs.length,10)}function sf(r=10){let e=nv.map(([t,i])=>({name:yi.find(n=>n.id===t).name,id:t,s:i}));return B.runs.slice(0,5).forEach(t=>e.push({name:"You",id:t.w,s:t.s,me:!0})),e.sort((t,i)=>i.s-t.s).slice(0,r)}var is=r=>({v:Math.min(r.goal,Math.floor(B.stats[r.stat]||0)),done:(B.stats[r.stat]||0)>=r.goal,claimed:B.claimed.includes(r.id)}),ru=()=>Qn.some(r=>{let e=is(r);return e.done&&!e.claimed});function su(){let r=B.set,e=977+r*7919,t=()=>(e=e*16807%2147483647,e/2147483647),i=Kn.slice(),n=[];for(;n.length<3&&i.length;){let s=Math.floor(t()*i.length),a=i.splice(s,1)[0];n.some(o=>o.id.replace("Run","")===a.id.replace("Run",""))||n.push(a)}r===0&&(n.length=0,n.push(Kn[0],Kn[1],Kn[2])),B.missions=n.map(s=>{let a=Math.floor(r/2),o=s.goals[Math.min(s.goals.length-1,a)]*(a>=s.goals.length?1+.25*(a-s.goals.length+1):1);return{id:s.id,goal:Math.round(o),prog:0,done:!1}});for(let s of B.missions)Kn.find(o=>o.id===s.id).run||(B.totals[s.id]=0)}function Zo(r){let e=Kn.find(t=>t.id===r.id);return r.goal===1?e.text.replace("Pick up {n}","Pick up a").replace("Use {n}","Use a").replace("Open {n}","Open a").replace(" {n} times"," once").replace("Boxes","Box").replace(/(Magnet|hoverboard)s$/,"$1"):e.text.replace("{n}",r.goal.toLocaleString("en-GB"))}function si(r,e,t){let i=[];for(let n of B.missions){if(n.done)continue;let s=r;if(n.id===s+"Run"&&e!==null)n.prog=Math.max(n.prog,Math.floor(e));else if(n.id===s&&t)B.totals[n.id]=(B.totals[n.id]||0)+t,n.prog=B.totals[n.id];else continue;n.prog>=n.goal&&(n.prog=n.goal,n.done=!0,B.stats.missions++,i.push(n))}return i}function ns(){return B.missions.every(r=>r.done)}function af(){if(!ns())return null;let r=Fo(B.set);return B.coins+=r,B.mult=Math.min(Np,B.mult+1),B.set+=1,su(),ft(),{reward:r,mult:B.mult}}var Ae=r=>document.getElementById(r),Rt=r=>Math.floor(r).toLocaleString("en-GB"),bi=r=>Jr(`ui/${r}.webp`),au=r=>`<span class="pic"><img src="${bi(r)}" alt=""></span>`,of=()=>`<img src="${bi("coin")}" alt="coins">`,rv=()=>`<img src="${bi("key")}" alt="keys">`,sv={menu:[["close","home","Menu"],["missions","list","Missions"],["shop","cart","Shop"]],me:[["close","home","Menu"],["crew","person","Runners"],["boards","fast","Boards"],["awards","medal","Awards"]],over:[["close","home","Menu"],["shop","cart","Boosts"],["again","fast","Run","go"]],pause:[["quit","home","Menu"],["settings","gear","Settings"],["resume","fast","Resume","go"]],back:[["back","left","Back"]]},Jo=class{constructor(e){this.h=e,this.cur="loading",this.panel=null,this.last={},document.querySelectorAll("img[data-t]").forEach(i=>{i.src=bi(i.dataset.t)});let t=(i,n)=>Ae(i).addEventListener("click",s=>{s.stopPropagation(),n(s)});t("tapRun",()=>e.play()),t("bSet",()=>e.open("settings")),t("bBoards",()=>e.open("boards")),t("bSnd",()=>e.toggleSound()),t("bTop",()=>e.open("top")),t("bMe",()=>e.open("crew")),t("bShop",()=>e.open("shop")),t("bMis",()=>e.open("missions")),t("bPause",()=>e.pause()),t("useHead",()=>e.useHead()),t("useBoost",()=>e.useBoost()),t("useBoard",()=>e.useBoard()),t("saveKey",()=>e.revive("key")),t("saveCoin",()=>e.revive("coin")),t("saveNo",()=>e.noSave()),Ae("best").addEventListener("click",()=>e.next()),Ae("box").addEventListener("click",()=>e.next()),t("pX",()=>e.act("x")),Ae("pBody").addEventListener("click",i=>{let n=i.target.closest("[data-a]");n&&e.act(n.dataset.a,n.dataset.v)}),Ae("tabs").addEventListener("click",i=>{let n=i.target.closest("[data-a]");n&&e.act(n.dataset.a,n.dataset.v)})}show(e){this.cur=e,e!=="hud"&&Ae("toast").classList.remove("on");for(let t of document.querySelectorAll(".scr"))t.classList.toggle("on",t.id===e);this.purse(),e==="home"&&this.home()}loading(e,t){Ae("loadBar").style.width=4+96*e+"%",t&&(Ae("loadTxt").textContent=t)}purse(){document.querySelectorAll(".vCoins").forEach(e=>{e.textContent=Rt(B.coins)}),document.querySelectorAll(".vKeys").forEach(e=>{e.textContent=Rt(B.keys)})}home(){Ae("hBoards").textContent=B.boards,Ae("meDot").classList.toggle("on",ru()),Ae("misDot").classList.toggle("on",ns()),Ae("bBoards").querySelector("img").src=bi("board_"+B.board),this.sound()}sound(){Ae("bSnd").firstElementChild.className="i "+(B.settings.sound||B.settings.music?"sound":"soundoff")}open(e,t,i=!0){let n={settings:"Settings",top:"Top runs",shop:"Shop",missions:"Missions",crew:"My crew",boards:"Boards",awards:"Awards",over:"Last stop",pause:"Paused"};this.panel=e,this.tabsN=t;let s=e==="crew"||e==="boards";Ae("panel").classList.toggle("live",s),Ae("panel").dataset.p=e,Ae("pTitle").textContent=n[e],Ae("pX").style.display=i?"":"none";let a=this.shown===e?Ae("pBody").scrollTop:0;Ae("pBody").innerHTML=(this.note?`<div class="note"><em class="i star"></em><span>${this.note}</span></div>`:"")+this["p_"+e](),this.note="",Ae("pBody").scrollTop=a,this.shown=e,Ae("tabs").innerHTML=(sv[t]||[]).map(([o,l,c,h])=>`<button data-a="${o}" class="${h||""} ${o===e?"on":""}"><em class="i ${l}"></em>${c}${o==="awards"&&ru()?"<u></u>":""}</button>`).join(""),this.cur!=="panel"?this.show("panel"):this.purse()}p_settings(){let e=B.settings,t=(n,s,a)=>`<div class="sw">${a.map(([o,l])=>`<button data-a="set" data-v="${n}:${o}" class="${String(s)===o?"on":""}">${l}</button>`).join("")}</div>`,i=[["true","On"],["false","Off"]];return`<div class="row"><div class="t"><b>Sound</b></div>${t("sound",e.sound,i)}</div><div class="row"><div class="t"><b>Music</b></div>${t("music",e.music,i)}</div>
      <div class="row"><div class="t"><b>Graphics</b><small>Auto switches to a lighter look if the game runs slowly.</small></div>${t("gfx",e.gfx,[["auto","Auto"],["high","High"],["low","Light"]])}</div>
      <div class="row"><div class="t"><b>Full screen</b></div><button class="btn blue" data-a="full"><b>Switch</b></button></div>
      <div class="row"><div class="t"><b>Controls</b><small>Arrow keys or WASD to move, Space for a hoverboard, P to pause, M to mute.<br>On a phone: swipe to move, double tap for a hoverboard.</small></div></div>
      <div class="row"><div class="t"><b>Tutorial</b></div><button class="btn blue" data-a="tut"><b>Replay</b></button></div>
      <div class="row"><div class="t"><b>Start again</b><small>Wipes coins, runners and scores on this device.</small></div><button class="btn red" data-a="reset"><b>Reset</b></button></div><p style="text-align:center;color:#6a6e9c">Rail Rush is a make-believe obstacle course. Real railways are not for playing on.</p>`}p_top(){return`<table class="tb">${sf(10).map((e,t)=>`<tr class="${e.me?"me":""}"><td>${t+1}</td><td><img src="${bi("face_"+e.id)}" alt="">${e.name}</td><td>${Rt(e.s)}</td></tr>`).join("")}</table>`}p_shop(){let e={board:B.boards,booster:B.boosters,headstart:B.headstarts};return"<h3>Single use</h3>"+No.map(t=>`<div class="row">${au(t.id==="board"?"board_"+B.board:t.id)}<div class="t"><b>${t.name}</b><small>${t.desc}${t.id in e?` You&nbsp;have&nbsp;${e[t.id]}.`:""}</small></div>${this.price("buy",t.id,t.price)}</div>`).join("")+"<h3>Upgrades</h3>"+Object.entries(sn).map(([t,i])=>{let n=B.up[t];return`<div class="row">${au(t)}<div class="t"><b>${i.name}</b><small>${i.desc}</small><div class="pips">${Array.from({length:Ws},(s,a)=>`<i class="${a<n?"on":""}"></i>`).join("")}</div></div>${n>=Ws?'<button class="btn sel"><b>Full</b></button>':this.price("up",t,Vs[n])}</div>`}).join("")}price(e,t,i){return`<button class="btn ${B.coins>=i?"green":"off"}" data-a="${e}" data-v="${t}"><b>${Rt(i)}</b>${of()}</button>`}words(){let e=or();return`<div class="wordbox"><div class="t"><b>Word of the day</b><div class="ls">${[...e.word].map((t,i)=>`<span class="lt ${i<e.got?"on":""}">${t}</span>`).join("")}</div></div><div class="rw">${e.done?'<span class="tick" style="margin:auto"><em class="i check"></em></span>Done':`<img src="${bi("box")}" alt="">${Rt(nu())}`}<br><small>${nf()}</small></div></div>`}missionRows(){return B.missions.map(e=>`<div class="row ${e.done?"done":""}"><div class="t"><b>${Zo(e)}</b><div class="prog"><i style="width:${Math.min(100,e.prog/e.goal*100)}%"></i><em>${Rt(e.prog)} / ${Rt(e.goal)}</em></div></div>${e.done?'<span class="tick"><em class="i check"></em></span>':""}</div>`).join("")}p_missions(){let e=ns();return this.words()+`<div class="set3"><h3>Mission set ${B.set+1}</h3><span>x${B.mult} &rarr; x${B.mult+1}</span></div>`+this.missionRows()+(e?`<div style="text-align:center"><button class="btn green" data-a="claim"><b>Collect ${Rt(Fo(B.set))} and x${B.mult+1}</b></button></div>`:'<p style="text-align:center;color:#6a6e9c">Finish all three to raise your score multiplier for good.</p>')}p_pause(){return this.p_missions()}p_crew(){let e=this.look||B.crew,t=yi.find(n=>n.id===e),i=B.crewOwned.includes(e);return`<div class="who"><h1>${t.name}</h1><p>${t.tag}</p>${B.crew===e?'<button class="btn sel"><b>Selected</b></button>':i?`<button class="btn green" data-a="pickCrew" data-v="${e}"><b>Select</b></button>`:this.price("buyCrew",e,t.price)}</div><div class="grid">${yi.map(n=>{let s=B.crewOwned.includes(n.id);return`<button class="card ${n.id===e?"on":""} ${s?"":"no"}" data-a="lookCrew" data-v="${n.id}" aria-label="${n.name}"><img src="${bi("crew_"+n.id)}" alt="">${s?"":'<em class="i lock"></em>'}${B.crew===n.id?'<span class="tick"><em class="i check"></em></span>':""}</button>`}).join("")}</div>`}p_boards(){let e=this.lookB||B.board,t=xi.find(n=>n.id===e),i=B.boardsOwned.includes(e);return`<div class="who"><h1>${t.name}</h1><p>${t.tag} You&nbsp;have&nbsp;${B.boards}&nbsp;rides.</p>${B.board===e?'<button class="btn sel"><b>Selected</b></button>':i?`<button class="btn green" data-a="pickBoard" data-v="${e}"><b>Select</b></button>`:this.price("buyBoard",e,t.price)}</div><div class="grid b">${xi.map(n=>{let s=B.boardsOwned.includes(n.id);return`<button class="card ${n.id===e?"on":""} ${s?"":"no"}" data-a="lookBoard" data-v="${n.id}" aria-label="${n.name}"><img src="${bi("board_"+n.id)}" alt="">${s?"":'<em class="i lock"></em>'}${B.board===n.id?'<span class="tick"><em class="i check"></em></span>':""}</button>`}).join("")}</div>`}p_awards(){return Qn.map(e=>{let t=is(e);return`<div class="row ${t.claimed?"done":""}">${au("i_award")}<div class="t"><b>${e.name}</b><small>${e.text}</small>${t.done?"":`<div class="prog"><i style="width:${t.v/e.goal*100}%"></i><em>${Rt(t.v)} / ${Rt(e.goal)}</em></div>`}</div>${t.claimed?'<span class="tick"><em class="i check"></em></span>':`<button class="btn ${t.done?"green":"off"}" data-a="award" data-v="${e.id}"><b>${e.keys}</b>${rv()}</button>`}</div>`}).join("")}p_over(){let e=this.result;return`<div class="res"><img src="${bi("crew_"+B.crew)}" alt=""><div><div class="sc"><small>${e.best?"New best score!":"Score"}</small><b>${Rt(e.score)}</b></div><div class="two"><div><small>Coins</small>${of()} ${Rt(e.coins)}</div><div><small>Distance</small>${Rt(e.dist)} m</div></div><div class="two"><div><small>Multiplier</small>x${e.mult}</div><div><small>Best</small>${Rt(B.stats.best)}</div></div></div></div>`+(e.awards&&e.awards.length?`<button class="note" data-a="awards"><em class="i medal"></em><span>Award ready: ${e.awards.join(", ")}</span><em class="i right"></em></button>`:"")+this.p_missions()}hudReset(){this.last={},Ae("bars").innerHTML="",this.bar={},this.prompt(null),Ae("word").classList.remove("on"),Ae("pop").classList.remove("on"),Ae("hud").classList.remove("off"),this.boosts(!1)}boosts(e){for(let[t,i]of[["useHead",B.headstarts],["useBoost",B.boosters]])Ae(t).classList.toggle("on",e&&i>0),Ae(t).lastElementChild.textContent=i}hud(e){let t=this.last,i=String(Math.floor(e.score)).padStart(6,"0"),n="x"+e.mult;if(t.sc!==i&&(Ae("hScore").textContent=t.sc=i),t.m!==n&&(Ae("hMult").textContent=t.m=n,Ae("hMult").classList.toggle("hot",e.x2>0)),t.c!==e.coins){Ae("hCoins").textContent=t.c=e.coins;let o=Ae("hCoins").parentElement;o.classList.remove("hit"),o.offsetWidth,o.classList.add("hit")}let s={};e.boardT>0&&(s.board=[e.boardT,30,"#8f6bff","board_"+B.board]),e.jet>0&&(s.jet=[e.jet,e.jetMax,sn.jet.color,"jet"]);for(let o of["shoes","magnet","x2"])e[o]>0&&(s[o]=[e[o],e.maxT[o],sn[o].color,o]);for(let o in this.bar)s[o]||(this.bar[o].remove(),delete this.bar[o]);for(let o in s){let[l,c,h,u]=s[o],p=this.bar[o];p||(p=this.bar[o]=document.createElement("div"),p.className="pb",p.innerHTML=`<i><img src="${bi(u)}" alt=""></i><span><s style="background:${h}"></s></span>`,Ae("bars").append(p));let d=Math.ceil(l/c*15)/15*100;p._w!==d&&(p._w=d,p.querySelector("s").style.width=d+"%",p.classList.toggle("low",l<3))}let a=B.boards>0&&e.boardT<=0&&!e.safe&&e.started&&e.alive&&document.body.classList.contains("touch");(t.can!==a||t.nb!==B.boards)&&(t.can=a,t.nb=B.boards,Ae("useBoard").classList.toggle("on",a),Ae("useBoard").lastElementChild.textContent=B.boards,Ae("useBoard").firstElementChild.src=bi("board_"+B.board))}prompt(e,t){Ae("prompt").classList.toggle("on",!!e),e&&(Ae("arrow").className=e,Ae("prompt").querySelector("span").textContent=t)}pop(e){let t=Ae("pop");t.textContent=e,t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}toast(e,t="check"){let i=Ae("toast");i.innerHTML=`<em class="i ${t}"></em><span>${e}</span>`,i.classList.add("on"),clearTimeout(this.tt),this.tt=setTimeout(()=>i.classList.remove("on"),2600)}word(e){let t=B.word,i=Ae("word");i.innerHTML=[...t.word].map((n,s)=>`<span class="lt ${s<t.got?"on":""} ${s===e?"new":""}">${n}</span>`).join(""),i.classList.add("on"),clearTimeout(this.tw),this.tw=setTimeout(()=>i.classList.remove("on"),2400)}count(e){let t=Ae("count");t.style.display=e?"block":"none",e&&t.dataset.n!==String(e)&&(t.dataset.n=e,t.innerHTML=`Starting in<b>${e}</b>`),e||(t.dataset.n="")}saveMe(e,t){let i=Bo(e);Ae("saveKey").firstElementChild.textContent=i,Ae("saveKey").className="btn "+(B.keys>=i?"blue":"off"),Ae("saveCoin").firstElementChild.textContent=Rt(t),Ae("saveCoin").className="btn "+(B.coins>=t?"green":"off"),this.show("save")}ring(e){Ae("ringF").style.strokeDashoffset=113.1*(1-e)}best(e){Ae("bestV").textContent=Rt(e),this.show("best")}box(e,t){Ae("boxTxt").innerHTML=`<h1>${e}</h1><p>${t}</p>`,this.show("box")}};var av=document.getElementById("c"),pu=document.getElementById("app"),ur=!1;try{let r=document.createElement("canvas").getContext("webgl2"),e=r.getExtension("WEBGL_debug_renderer_info"),t=String(r.getParameter(e?e.UNMASKED_RENDERER_WEBGL:r.RENDERER));ur=/swiftshader|llvmpipe|software|basic render/i.test(t),B.settings.gfx==="auto"&&!B.autoLow&&(B.autoLow=ur||/mali-[4gt]|powervr|adreno \(tm\) [3-5]|videocore/i.test(t)?2:/CrOS/.test(navigator.userAgent)?1:!1),r.getExtension("WEBGL_lose_context").loseContext()}catch{}var cn=new no({canvas:av,antialias:!(B.settings.gfx==="low"||B.settings.gfx==="auto"&&B.autoLow===2),powerPreference:"high-performance"});cn.shadowMap.enabled=!0;cn.shadowMap.type=Zd;cn.info.autoReset=!0;var ai=new so;ai.fog=new ro(16777215,62,172);var pf=new wo(16777215,8947848,1.7),Dt=new To(16777215,2.5);Dt.castShadow=!0;Dt.shadow.mapSize.set(1024,1024);Object.assign(Dt.shadow.camera,{left:-13,right:13,top:30,bottom:-24,near:1,far:90});Dt.shadow.bias=-.0012;Dt.shadow.normalBias=.04;Dt.shadow.intensity=.62;ai.add(pf,Dt,Dt.target);var ei=new $t(Jt.fov,1,.15,620),ne=new Yo,tl=new $o(pu);(matchMedia("(pointer: coarse)").matches||"ontouchstart"in window)&&document.body.classList.add("touch");var ou=document.getElementById("flash"),Si,Le,bt,ht,Oe,ce,il=null,A=new $s,Qs=[],ye="loading",ti=0,ta=0,ss=0,Fi=0,hi=0,fu=0;var lr=0,Xe=null,mu=0,ff=1,ji=null,lf=new Set,nl=0,ia=null,Un="home",Ue={level:2,cam:new T,look:new T,camY:0,camX:0},Ko=(r,e)=>{B.stats[r]=Math.max(B.stats[r]||0,e)};async function ov(){ce=new Jo(rs),ce.loading(.05,"Oiling the wheels");let r=0,e=18,t=m=>m.then(g=>(ce.loading(++r/e),g)),i=["props.bin","custom.bin","acc.bin","robot.bin","chars.bin","lods.bin"],[n,s,a,o,l,c,h,u,p,d,f,...v]=await Promise.all([...i.map(m=>t(Sp(m))),t(Jn("textures/murals.webp",{aniso:4})),t(Jn("textures/pebbles.webp",{repeat:!0,aniso:4})),t(Jn("textures/fx.png")),t(Jn("textures/glow.png")),t(Jn("textures/burst.png")),...yi.map(m=>t(Jn(`skins/${m.id}.png`,{flipY:!1,aniso:4})))]);await Promise.race([document.fonts.load("40px Lucky"),new Promise(m=>setTimeout(m,1500))]),Ap(l,c,Xs),Vp({props:n,custom:s,acc:a,robot:o,lods:c,glow:d,skins:Object.fromEntries(yi.map((m,g)=>[m.id,v[g]]))}),Si=new Wo(ai,{props:n,custom:s,lods:c},{murals:h,pebbles:u,burst:f,letters:lv}),Le=new Ho(ai),bt=new Go(ai),ht=new qo(ai,p),or(),rl(),na(),cr(),ne.load(),ne.setSound(B.settings.sound),ne.setMusic(B.settings.music),window.__cc={get state(){return ce.cur==="home"?"menu":ye},get run(){return A},get track(){return Oe},save:B,ui:ce,world:Si,scene:ai,cam:ei,renderer:cn,G:Ue,view:Le,chaser:bt,sound:ne,fx:ht,U:Ke,setBot(m){il=m?new jo:null},get bot(){return il},start:()=>rs.play(),step:m=>Sf(m),set state_(m){jt(m)},get tut(){return Xe},persist:ft,Track:ar,Runner:$s,toHome:cr,manual:!1,jump(m){Sv(m)}},requestAnimationFrame(Mf)}var lu={};function lv(r){if(lu[r])return lu[r];let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.font="118px Lucky",t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=22,t.strokeStyle="#1b2150",t.strokeText(r,64,74),t.lineWidth=10,t.strokeStyle="#fff",t.strokeText(r,64,74);let i=t.createLinearGradient(0,24,0,110);i.addColorStop(0,"#8df58a"),i.addColorStop(1,"#1fa85c"),t.fillStyle=i,t.fillText(r,64,74);let n=new lo(e);return n.colorSpace=Gt,lu[r]=n}function rl(){B.settings.gfx==="auto"&&ur&&(B.autoLow=2);let r=B.settings.gfx;Ue.level=r==="high"?2:r==="low"?0:B.autoLow?B.autoLow===2?0:1:2;let e=Ue.level===2;Dt.castShadow!==e&&(Dt.castShadow=e,ai.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})),document.body.classList.toggle("lite",Ue.level===0),Ue.ahead=[92,140,165][Ue.level],ai.fog.near=[32,52,62][Ue.level],ai.fog.far=[96,146,172][Ue.level],Si&&Si.setLevel(Ue.level,ur),ht&&(ht.k=[.45,.8,1][Ue.level]),na()}var Qe={n:0,t:0,wait:0,res:0,top:1},cv=()=>ur?.62:.8;function hv(r){if(document.hidden||r>240)return;let e=B.settings.gfx==="auto";if(!e&&Ue.level)return;if(Qe.wait>0){Qe.wait-=r;return}if(Qe.n++,Qe.t+=r,Qe.t<1e3||Qe.n<6)return;let t=Qe.t/Qe.n;if(Qe.n=0,Qe.t=0,Ue.level){t>24&&(B.autoLow=Ue.level===2&&t<34?1:2,ft(),Qe.wait=500,rl());return}let i=e?.5:.6;t>31&&Qe.res>i?(Qe.top=Math.max(i,Qe.res-.06),Qe.res=Qe.top,Qe.wait=300,na()):t<17.6&&!ur&&Qe.res<Qe.top&&(Qe.res=Math.min(Qe.top,Qe.res+.07),Qe.wait=300,na())}function na(){let r=pu.clientWidth||innerWidth,e=pu.clientHeight||innerHeight,t=window.devicePixelRatio||1;Qe.res||(Qe.res=cv()),cn.setPixelRatio(Ue.level?Math.min(t,Ue.level===1?1.15:1.75):Math.min(t,1.25)*Qe.res),cn.setSize(r,e,!1),Si&&(Si.scn.starry.material.uniforms.px.value=cn.getPixelRatio()),ei.aspect=r/e,Ue.portrait=r<e,ei.updateProjectionMatrix()}addEventListener("resize",()=>na());function jt(r){ye=r,ti=0,tl.enabled=r==="run",r!=="run"&&tl.clear(),document.body.dataset.state=r}function cr(r){let e=window.__seed||Math.random()*1e9|0;Oe=new ar(e,{tutorial:!B.tutDone}),Si.reset(e),A.reset(),A.baseMult=B.mult,Oe.letter=!or().done,Oe.word=B.word.word,Oe.got=B.word.got,bt.reset(),ht.clear(),Le.crew!==B.crew&&Le.setCrew(B.crew),Le.boardId!==B.board&&Le.setBoard(B.board),Ue.camY=0,Ue.camX=0,ss=0,ta=0,Xe=null,ia=null,nl=0,ff=1,ji=null,Mi&&(Mi.visible=!1),Oe.update(0,0,190),ce.hudReset(),jt("home"),r||ce.show("home"),ne.music("menu")}var Qo=null;function sl(){ne.unlock(),ne.play("start"),ne.music("run"),Qo={p:ei.position.clone(),q:ei.quaternion.clone(),f:ei.fov},ce.show("none"),Qe.wait=400,jt("intro"),bt.reset(),bt.dist=9,A.speed=0,Qe.n=Qe.t=0}function uv(){A.started=!0,A.baseMult=B.mult,bt.startChase(yt.CHASE_START),bt.hop(),ne.play("alarm"),B.tutDone||(Xe={i:0}),ce.show("hud"),ce.boosts(B.tutDone),jt("run")}var rs={play(){ye==="home"&&ce.cur==="home"&&sl()},open(r){ne.unlock(),ne.play("click"),Un="home",Le.lookId=null,ce.look=ce.lookB=null,ce.open(r,r==="crew"||r==="boards"||r==="awards"?"me":"menu")},act(r,e){el(r,e)},toggleSound(){let r=!(B.settings.sound||B.settings.music);B.settings.sound=B.settings.music=r,ft(),ne.unlock(),ne.setSound(r),ne.setMusic(r),ne.play("click"),ce.sound()},pause(){ye==="run"&&A.alive&&!lr&&(ne.play("click"),ne.duck(!0),jt("paused"),ce.open("pause","pause",!1))},useHead(){B.headstarts>0&&A.s<200&&!A.flying&&ye==="run"&&(B.headstarts--,ft(),A.startHeadstart(Hh),Oe.skyCoins(A.s+30,A.s+Hh-10,ve.JET_Y+.9),ne.play("jet"),ne.loop("jet",!0),ol(A.x,A.y+.5,A.s,"#ffb02a"),ce.boosts(!1))},useBoost(){B.boosters>0&&A.s<200&&ye==="run"&&(B.boosters--,ft(),A.baseMult+=Dp,ne.play("power"),ce.pop(`x${A.baseMult}!`),ce.boosts(!1))},useBoard(){gf()},revive(r){bv(r)},noSave(){ye==="save"&&ti>.4&&xu()},next(){mf()}};function el(r,e){let t=()=>{ne.play("deny")},i=(s,a)=>{if(B.coins<s)return t();B.coins-=s,a(),ft(),ne.play("buy")},n=()=>ce.open(ce.panel,ce.tabsN,ce.panel!=="pause"&&ce.panel!=="over");if(r==="close"||r==="x"&&Un==="home"){ne.play("click"),Le.crew!==B.crew&&Le.setCrew(B.crew),Le.boardId!==B.board&&Le.setBoard(B.board),Un==="home"?ce.show("home"):cr();return}if(r==="x"||r==="back")return ne.play("click"),Un==="pause"?ce.open("pause","pause",!1):ce.open("over","over",!1);if(r==="quit"){ne.play("click"),ne.duck(!1),xf(),cr();return}if(r==="resume")return gu();if(r==="again")return cr(!0),sl();if(["missions","shop","crew","boards","awards","settings","top"].includes(r))return ne.play("click"),ye==="paused"?Un="pause":ye==="over"&&(Un="over"),ce.look=ce.lookB=null,Le.crew!==B.crew&&Le.setCrew(B.crew),Le.boardId!==B.board&&Le.setBoard(B.board),ce.open(r,Un==="home"?["crew","boards","awards"].includes(r)?"me":"menu":"back");if(r==="set"){let[s,a]=e.split(":");return s==="gfx"?(B.settings.gfx=a,B.autoLow=a==="auto"&&ur?2:!1,Qe.res=0,Qe.top=1,Qe.wait=600,rl()):(B.settings[s]=a==="true",s==="sound"?ne.setSound(B.settings.sound):ne.setMusic(B.settings.music)),ft(),ne.unlock(),ne.play("click"),n()}if(r==="full"){ne.play("click");let s=document,a=s.documentElement;s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(a.requestFullscreen||a.webkitRequestFullscreen||(()=>{})).call(a);return}if(r==="tut")return B.tutDone=!1,ft(),ne.duck(!1),cr(!0),sl();if(r==="reset"){let s=document.querySelector("[data-a=reset] b");return s&&s.textContent==="Reset"?(s.textContent="Sure?",ne.play("deny")):(ef(),rl(),ne.setSound(!0),ne.setMusic(!0),ne.duck(!1),cr())}if(r==="buy"){let s=No.find(a=>a.id===e);return i(s.price,()=>{e==="board"?B.boards++:e==="headstart"?B.headstarts++:e==="booster"?B.boosters++:ss=1,e==="box"?(ea={panel:ce.panel,tabs:ce.tabsN,st:ye},ft(),yu()):n()})||B.coins<s.price&&n()}if(r==="up"){let s=B.up[e];s<Ws&&i(Vs[s],()=>{B.up[e]++,n()});return}if(r==="lookCrew")return ce.look=e,Le.setCrew(e),ne.play("click"),ln(0,.6,0,"#ffffff",10),n();if(r==="pickCrew")return B.crew=e,ft(),ne.play("pick"),n();if(r==="buyCrew")return i(yi.find(s=>s.id===e).price,()=>{B.crewOwned.push(e),B.crew=e,Ko("crewOwned",B.crewOwned.length),cf(),ne.play("fanfare"),n()});if(r==="lookBoard")return ce.lookB=e,Le.setBoard(e),ne.play("click"),n();if(r==="pickBoard")return B.board=e,ft(),ne.play("pick"),n();if(r==="buyBoard")return i(xi.find(s=>s.id===e).price,()=>{B.boardsOwned.push(e),B.board=e,cf(),ne.play("fanfare"),n()});if(r==="claim"){let s=af();return s&&(ne.play("fanfare"),ce.note=`Set done! +${Rt(s.reward)} coins and x${s.mult} for good`,A.baseMult=B.mult),n()}if(r==="award"){let s=Qn.find(o=>o.id===e),a=is(s);return!a.done||a.claimed?t():(B.claimed.push(e),B.keys+=s.keys,ft(),ne.play("fanfare"),n())}}function gu(){ne.play("click"),ce.show("hud"),lr=2.4,jt("count")}var ea=null,Mi=null;function yu(){Mi||(Mi=new Pt,Mi.add(Bi("gift").clone()),Mi.ray=Pn("#ffe08a",7,.7),Mi.add(Mi.ray),ai.add(Mi)),ss--,ui(si("boxes",null,1));let r=Oo.reduce((t,i)=>t+i.w,0)*Math.random(),e=Oo[0];for(let t of Oo)if(r-=t.w,r<=0){e=t;break}ji={t:0,p:e,open:!1},jt("box"),ce.box("Mystery box","Tap to open"),ne.play("boxin")}function dv(){let{p:r}=ji;ji.open=!0,ji.t=0;let e={coins:`${Rt(r.n)} coins`,board:r.n>1?`${r.n} hoverboards`:"A hoverboard",key:`${r.n} keys`,headstart:"A headstart",booster:"A score booster"};r.type==="coins"?B.coins+=r.n:r.type==="board"?B.boards+=r.n:r.type==="key"?B.keys+=r.n:r.type==="headstart"?B.headstarts++:B.boosters++,ft(),ce.purse(),ce.box(r.jackpot?"Jackpot!":e[r.type],r.jackpot?e[r.type]:"Tap to carry on"),ne.play(r.jackpot?"fanfare":"boxopen");let t=Mi.position;ht.burst(r.jackpot?70:36,t.x,t.y+.6,t.z,{t:Et.star,col:"#ffe46b",add:1,life:1.1,s0:.6,drag:1.5,g:3},5,1.6),_f(t.x,t.y+.6,t.z)}function mf(){if(ye==="best"&&ti>.6)return al();if(ye==="box"){if(!ji.open)ji.t>.35&&dv();else if(ji.t>.5){if(ne.play("click"),Mi.visible=!1,ji=null,ss>0)return yu();if(ea){let r=ea;return ea=null,jt(r.st),ce.open(r.panel,r.tabs)}al()}}}var pv=()=>({coins:A.coins,score:A.score,dist:A.s,jumps:A.jumps,rolls:A.rolls,roof:A.roofM,dodge:A.dodged,near:A.nearMiss});function ui(r){for(let e of r)ce.toast(`<b>Mission complete</b><br>${Zo(e)}`),ne.play("mission");r.length&&(ft(),ns()&&A.alive&&ye==="run"&&setTimeout(()=>ce.toast("<b>All three done!</b><br>Collect your multiplier after this run","star"),2700))}function gf(){ye!=="run"||!A.alive||A.boardT>0||A.safe||B.boards<=0||(B.boards--,ft(),A.startBoard(),ne.play("board"),ne.loop("hum",!0),ol(A.x,A.y+.2,A.s,xi.find(r=>r.id===B.board).glow),ui(si("boardsUsed",null,1)),Xe&&Xe.board&&(Xe.board=!1,ce.prompt(null)))}function ln(r,e,t,i="#e8dcc8",n=7,s=2){ht.burst(n,r,e,-t,{t:Et.smoke,col:i,a:.75,life:.45,s0:.35,s1:1,drag:3},s,.5)}function ol(r,e,t,i){ht.emit({x:r,y:e+.5,z:-t,t:Et.ring,col:i,add:1,life:.4,s0:.5,s1:5}),ht.burst(12,r,e+.5,-t,{t:Et.star,col:i,add:1,life:.5,s0:.5,drag:2},5)}var vf=["#ff5a4a","#ffc52e","#12b5a6","#3f9dff","#8b45e8","#ff6ac8"];function _f(r,e,t){for(let i=0;i<6;i++)ht.burst(7,r,e,t,{t:Et.ray,col:vf[i],life:1.4,s0:.17,s1:.13,drag:1.4,g:5,hold:.7},4.5,2.2)}function cf(){_f(0,1.4,.4)}var cu=0,hf=0;function fv(r){switch(r.type){case"coin":cu=A.time-hf<.5?Math.min(cu+1,14):0,hf=A.time,ne.coin(cu),ht.emit({x:r.x,y:r.y,z:-A.s-.4,vy:1.2,vz:-A.speed*.8,t:Et.star,col:"#ffe98a",add:1,life:.26,s0:1.15,s1:.2,vr:6}),Ue.level&&ht.burst(3,r.x,r.y,-A.s-.5,{t:Et.glow,col:"#ffc52e",add:1,life:.4,s0:.22,drag:2,vz:-A.speed*.75},2.2),ui(si("coins",A.coins,1));break;case"lane":ne.play("lane"),ln(A.x-r.d*.3,A.y+.15,A.s,hr(),4,1.6),ui(si("lanes",null,1)),hu(r.d<0?"L":"R");break;case"jump":ne.play(r.hi?"spring":"jump"),ln(A.x,A.y+.1,A.s,hr(),7,2),ui(si("jumps",null,1)),hu("U"),bt.chase>0&&setTimeout(()=>bt.hop(),180);break;case"roll":ne.play("roll"),ln(A.x,A.y+.15,A.s,hr(),6,1.8),ui(si("rolls",null,1)),hu("D");break;case"slam":ne.play("swoosh");break;case"land":r.drop>.6&&(ne.play(A.y>2?"landRoof":"land"),ln(A.x,A.y+.1,A.s,hr(),r.drop>5?16:9,r.drop>5?3.4:2.4),r.drop>5&&(Fi=.25,ne.play("thud")));break;case"bump":ne.play("bump"),Fi=Math.max(Fi,.1);break;case"near":mu=.5,ne.play("near"),ce.pop("Close one!"),A.score+=10*A.mult;break;case"dodge":break;case"stumble":ne.play("stumble"),ne.play("alarm"),Fi=.4,ht.burst(10,A.x+r.d*.6,A.y+1,-A.s,{t:Et.star,col:"#fff3a0",add:1,life:.45,s0:.5},4),ui(si("stumbles",null,1)),bt.dist=Math.min(bt.dist,8);break;case"crash":gv(r);break;case"boardBreak":{ne.play("break"),ne.loop("hum",!1),Fi=.6,hi=.75;let e=xi.find(t=>t.id===B.board);for(let t=0;t<2;t++)ht.burst(12,A.x,A.y+.4,-A.s,{t:Et.ray,col:t?e.a:e.b,life:.8,s0:.3,s1:.2,g:9,hold:.6,vz:-A.speed*.5},6,2);vu(),ce.pop("Saved!");break}case"boardEnd":ne.loop("hum",!1),ne.play("powerEnd"),ln(A.x,A.y+.2,A.s,"#ffffff",8);break;case"boardReq":gf();break;case"power":break;case"clear":vu(),hi=Math.max(hi,.3);break;case"powerEnd":ne.play("powerEnd");break;case"flightEnd":ne.loop("jet",!1),ne.play("powerEnd"),r.what==="hs"&&(A.inv=0);break;case"pickup":mv(r);break}}var hr=()=>({maple:"#efe0c4",harbour:"#f3dcc0",pine:"#ffffff",neon:"#a99be8",canyon:"#f7c48e"})[Si.scn.id]||"#efe0c4";function vu(){for(let r of Oe.clear(A.s-3,A.s+A.speed*1.9)){let e=Tt(r.lane);for(let t=0;t<(r.kind==="train"?5:1);t++)ht.burst(4,e,1.4,-Ie(r.s0+t*9,A.s+3,A.s+60),{t:Et.smoke,col:"#ffffff",a:.9,life:.7,s0:1.2,s1:3,drag:2},3,1)}}function mv(r){let e=r.id,t=r.p;if(ol(t.x,t.y,t.s,e in sn?sn[e].color:"#ffe08a"),e==="box"){ss++,ne.play("boxin"),ce.toast("<b>Mystery Box!</b><br>Opens at the end of the run","star");return}if(e==="key"){B.keys++,ft(),ne.play("key"),ce.toast("<b>You found a key!</b>","star");return}if(e==="letter"){let n=tf();if(!n)return;A.letters++,Oe.got=B.word.got,ui(si("letters",null,1)),ce.word(n.i),n.pay?(Oe.letter=!1,ne.play("fanfare"),ce.toast(`<b>Word complete!</b><br>+${Rt(n.pay)} coins`,"star")):ne.play("letter");return}let i=A.y;A.usePower(e,B.up[e]||0,Qs),ui(si("power",null,1)),ne.play("power"),e==="jet"&&(ui(si("jets",null,1)),ne.play("jet"),ne.loop("jet",!0),Oe.skyCoins(A.s+A.speed*1.2,A.s+A.speed*(A.jet-.3),ve.JET_Y+.9)),e==="pogo"&&(ui(si("pogos",null,1)),ne.play("spring"),ne.play("boing"),Oe.pogoCoins(A.s,i,A.speed),hi=Math.max(hi,.25)),e==="magnet"&&ui(si("magnets",null,1))}function gv(r){if(ne.loop("jet",!1),ne.loop("hum",!1),ne.play(r.kind==="caught"?"caught":"crash"),r.kind==="moving"&&ne.play("horn"),Fi=r.kind==="caught"?.3:.9,hi=r.kind==="caught"?0:.35,r.kind!=="caught"&&(ht.burst(16,A.x,A.y+1,-A.s-.4,{t:Et.star,col:"#ffe98a",add:1,life:.6,s0:.8},6),ln(A.x,A.y+.7,A.s,hr(),14,4)),Xe){jt("rewind"),ia={t:0,from:A.s,to:0};return}ne.duckMusic(.35),jt("dying")}var vv={U:["Up arrow to jump","Swipe up to jump"],D:["Down arrow to roll","Swipe down to roll"],L:["Left arrow to dodge","Swipe left to dodge"],R:["Right arrow to dodge","Swipe right to dodge"]};function hu(r){Xe&&Xe.o&&Xe.o.tut===r&&(ce.prompt(null),Xe.did=Xe.o.id)}function _v(){let r=Oe.obs.filter(t=>t.tut&&t.s0>A.s-1).sort((t,i)=>t.s0-i.s0),e=r[0];if(e&&e.s0-A.s<A.speed*1.9){Xe.o!==e&&(Xe.o=e,Xe.did=0);let t=e.tut;(t==="L"||t==="R")&&(A.lane!==e.lane?t=null:t=e.lane===0?"R":e.tut),t&&Xe.did!==e.id?ce.prompt(t,vv[t][document.body.classList.contains("touch")?1:0]):ce.prompt(null)}else Oe.tutBoard&&!Oe.tutorial?(A.s>Oe.tutBoard-8&&!Xe.boardShown&&(Xe.boardShown=!0,Xe.board=!0,Xe.t=0,ce.prompt("S",document.body.classList.contains("touch")?"Double tap for a hoverboard":"Space for a hoverboard")),Xe.board&&(Xe.t+=1/60,Xe.t>3&&(Xe.board=!1,ce.prompt(null))),Xe.boardShown&&!Xe.board&&(Xe=null,B.tutDone=!0,ft(),ce.prompt(null),ce.pop("You are ready. Go!"),ne.play("fanfare"))):ce.prompt(null)}function yv(){return A.s>40}function yf(){return 750*Math.pow(2,ta)}function xv(){if(!yv())return xu();jt("save"),ce.saveMe(ta,yf())}function bv(r){if(ye!=="save"||ti<.25)return;let e=Bo(ta),t=yf();if(r==="key"?B.keys<e:B.coins<t)return ne.play("deny");r==="key"?B.keys-=e:B.coins-=t,ft(),ta++,A.revive(),bt.reset(),vu(),hi=.8,ne.play("revive"),ne.duckMusic(1),ol(A.x,A.y,A.s,"#9fe8ff"),ce.show("hud"),jt("run")}function xf(){let r=B.stats,e=Math.floor(A.s);r.runs++,r.coins+=A.coins,r.dist+=e,B.coins+=A.coins,Ko("noJumpScore",A.noJumpScore),Ko("noLaneScore",A.noLaneScore),Ko("bestDistricts",er(A.s)+1);let t=Math.floor(A.score)>r.best;return t&&(r.best=Math.floor(A.score)),rf(A.score,A.coins,A.s),ft(),ce.result={score:Math.floor(A.score),coins:A.coins,dist:e,mult:A.baseMult,best:t},t}function xu(){let r=xf();ne.duckMusic(1),r&&B.stats.runs>0&&A.score>60?(jt("best"),ce.best(A.score),ne.play("fanfare"),ht.clear(),Mv()):al()}function Mv(){Oe.clear(A.s-14,A.s+34),Oe.coins=Oe.coins.filter(r=>r.s>A.s+40),Oe.picks=Oe.picks.filter(r=>r.s>A.s+40),Oe.version++,A.x=0,A.lane=1,A.y=Oe.laneTop(1,A.s),bt.root.visible=!1,A.alive=!0}function al(){if(ss>0)return ea=null,yu();jt("over"),Un="over",ne.music("menu");let r=Qn.filter(e=>is(e).done&&!B.claimed.includes(e.id)&&!lf.has(e.id));r.forEach(e=>lf.add(e.id)),ce.result.awards=r.map(e=>e.name),ce.open("over","over",!1)}tl.onKey(r=>{let e=r.code;if(e==="KeyM"){B.settings.sound=B.settings.music=!(B.settings.sound||B.settings.music),ne.setSound(B.settings.sound),ne.setMusic(B.settings.music),ft(),ce.sound();return}(e==="Space"||e==="Enter")&&(ye==="home"&&ce.cur==="home"?sl():ye==="best"||ye==="box"?mf():ye==="over"&&ce.panel==="over"&&ti>.5?el("again"):ye==="paused"&&ce.panel==="pause"&&gu()),(e==="Escape"||e==="KeyP")&&(ye==="run"?rs.pause():ye==="paused"?ce.panel==="pause"?gu():el("back"):ye==="home"&&ce.cur==="panel"&&el("close")),e==="KeyH"&&ye==="run"&&rs.useHead(),e==="KeyB"&&ye==="run"&&rs.useBoost()});document.addEventListener("visibilitychange",()=>{document.hidden&&ye==="run"&&rs.pause(),ne.hidden(document.hidden)});function Sv(r){A.s=r,nl=er(r+30),Oe.genS=r+40,Oe.obs=[],Oe.coins=[],Oe.picks=[],Oe.version++}var _u=new T,ux=new rt,bf=new me;function uf(r){let e=Ue.portrait,t=e?6.3:Jt.height,i=e?9.4:Jt.back,n=(e?25:Jt.pitch)*Math.PI/180,s=e?.92:Jt.follow;r.p.set(Ue.camX*s,Ue.camY+t,-A.s+i),_u.set(0,0,-1).applyAxisAngle(new T(1,0,0),-n),r.q.setFromRotationMatrix(bf.lookAt(new T,_u,new T(0,1,0))),r.f=(e?76:Jt.fov)+fu*5}var Wi={p:new T,q:new rt,f:60},on={p:new T,q:new rt,f:50};function Zs(r,e,t,i,n,s,a,o){r.p.set(e,t,i),r.q.setFromRotationMatrix(bf.lookAt(r.p,_u.set(n,s,a),new T(0,1,0))),r.f=o}function wv(r){let e=A.grounded?A.y:Oe.laneTop(Ie(Math.round(A.x/Hs)+1,0,2),A.s)*(A.y>3?1:0),t=Math.min(e,A.y),i=A.flying?A.y*.92:A.pogo?A.y*.74:t+(A.y-t)*.28;Ue.camY=ci(Ue.camY,i,A.flying||A.pogo?6:A.grounded?7:9,r),Ue.camX=ci(Ue.camX,A.x,11,r),fu=ci(fu,A.hs>0?2.2:A.flying?1:Ie((A.speed-17.4)/15.6,0,1),3,r);let n=Wi;if(ye==="home"||ye==="intro"){let a=Ue.portrait,o=ce.cur==="panel"&&document.getElementById("panel").classList.contains("live"),l=Math.sin(Le.t*.35)*.12;o?Zs(on,a?.3:1.9,1.35,a?5.6:4.3,a?0:1.35,a?-.35:.85,0,a?46:38):a?Zs(on,1.5+l,1.5,5.2,-.35,1.35,0,58):Zs(on,1.75+l,1.5,4.7,-.75,.8,-.6,47),Ue.hp||(Ue.hp={p:on.p.clone(),q:on.q.clone(),f:on.f});let c=1-Math.exp(-6*r);if(Ue.hp.p.lerp(on.p,c),Ue.hp.q.slerp(on.q,c),Ue.hp.f=wt(Ue.hp.f,on.f,c),n=Ue.hp,ye==="intro"){uf(Wi);let h=at(Ie((ti-.35)/1.25,0,1));n={p:Qo.p.clone().lerp(Wi.p,h),q:Qo.q.clone().slerp(Wi.q,h),f:wt(Qo.f,Wi.f,h)},n.p.y+=Math.sin(h*Math.PI)*.7}}else if(ye==="best"){let a=Le.t*.5;Zs(Wi,A.x+Math.sin(a)*1.2,A.y+1,-A.s+(Ue.portrait?6:4.4),A.x,A.y+.95,-A.s,46)}else if(ye==="box")Zs(Wi,0,1.6,-A.s+6,0,1.15,-A.s,45);else if(Ue.hp=null,uf(Wi),!A.alive&&ye!=="rewind"){let a=at(Ie(ti/1.1,0,1))*1;Wi.p.z-=a*1.6,Wi.p.y-=a*.7}if(ei.position.copy(n.p),ei.quaternion.copy(n.q),ei.fov=n.f,Fi>0){let a=Fi*Fi*.55;ei.position.x+=(Math.random()-.5)*a,ei.position.y+=(Math.random()-.5)*a,Fi=Math.max(0,Fi-r*1.9)}ei.updateProjectionMatrix(),ei.updateMatrixWorld(),Ke.uBendS.value=ye==="home"?30:Jt.back;let s=Jt.bendX*(.62+.38*Math.cos(A.s*.0042));Ke.uBendX.value=ci(Ke.uBendX.value,ye==="home"?Jt.bendX:s,1,r)}var Js=1/60,Ks=0,df=0,uu=0,du=0;function Mf(r){requestAnimationFrame(Mf);let e=Math.min(250,r-df);df=r,!window.__cc.manual&&((ye==="run"||ye==="home")&&hv(e),Sf(Math.min(.1,e/1e3)))}function Sf(r){if(ti+=r,ye==="run")Tv(r*ff);else if(ye==="intro")ti>1.7&&uv(),Oe.update(r,0,190);else if(ye==="count")lr-=r,ce.count(lr>0?Math.ceil(lr/.8):0),lr<=0&&(lr=0,ce.count(0),ne.duck(!1),jt("run"));else if(ye==="dying"){if(Oe.update(r,A.s,Ue.ahead),A.crashKind==="moving"&&A.crashO){let e=A.crashO,t=Math.max(0,1-ti/.7);e.s0+=e.vt*r*(1-t),e.s1+=e.vt*r*(1-t),A.s=Math.min(A.s,e.s0-.35)}ti>1.5&&xv()}else if(ye==="save")ce.ring(Math.max(0,1-ti/Gh)),ti>Gh&&xu();else if(ye==="rewind")Ev(r);else if(ye==="best"){if(Math.random()<r*5){let e=A.x+(Math.random()-.5)*5;ht.burst(8,e,A.y+2.6,-A.s-.5,{t:Et.ray,col:vf[Math.random()*6|0],life:1.5,s0:.15,s1:.12,g:3,drag:1.5,hold:.7},2.5,1)}ti>6&&al()}else ye==="box"&&Rv(r);Cv(r)}function Tv(r){Ks+=r;let e=0;for(;Ks>=Js&&e++<8&&A.alive;){if(Ks-=Js,Oe.update(Js,A.s,190),il){let n=il.think(A,Oe);n&&A.act(n)}else for(let n of tl.take())A.act(n);A.step(Js,Oe,Qs),A.collect(Oe,Js,Qs),Xe&&A.alive&&(_v(),A.near=0);for(let n of Oe.obs)n.justActive&&(n.justActive=!1,ne.play("horn"),ne.pass(Tt(n.lane)));for(;Qs.length;)fv(Qs.shift());if(ye!=="run"){Ks=0;break}}e>=8&&(Ks=0);let t=pv();for(let n in t)ui(si(n,t[n],0));A.s>200&&ce.boosts(!1);let i=er(A.s+30);i!==nl&&(nl=i,ce.pop(Kt[i%Kt.length].name),ne.play("district")),ce.hud(A),mu=Math.max(0,mu-r),Av(r)}function Ev(r){let e=ia;if(e.t+=r,e.t<.75)return;e.go||(e.go=!0,e.to=Math.max(4,(Xe.o?Xe.o.s0:A.s)-Cn(A.s)*2.15),e.from=A.s,e.x=A.x,e.lane=Xe.o&&Xe.o.tut==="R"&&Xe.o.lane===0?0:1,Xe.o&&Xe.o.lane===1&&(e.lane=1),ne.play("rewind"));let t=Ie((e.t-.75)/.7,0,1);if(A.s=wt(e.from,e.to,at(t)),A.x=wt(e.x,Tt(e.lane),at(t)),A.y=0,hi=.12*(1-t),t>=1){A.alive=!0,A.lane=A.laneFrom=e.lane,A.x=Tt(e.lane),A.laneP=1,A.vy=0,A.grounded=!0,A.roll=0,A.near=0,A.stumT=9,A.inv=0,A.queue.length=0,Xe.did=0,ia=null;for(let i of Oe.coins)i.s>A.s&&(i.alive=!0);jt("run")}}function Av(r){du-=r;let e=-A.s,t=A.speed;if(A.grounded&&A.alive&&A.boardT<=0&&A.roll<=0&&(uu-=r*(.8+t/26),uu<0&&(uu=.3,ne.foot(A.y>2?"roof":Si.scn.id==="pine"?"snow":"gravel"),Ue.level&&t>22&&ln(A.x,A.y+.08,A.s,hr(),1,.8))),!(du>0)){if(du=.03,A.flying)for(let i of[-1,1])ht.emit({x:A.x+i*.12,y:A.y+.35,z:e+.45,vx:(Math.random()-.5)*.8,vy:-3,vz:-t*.55,t:Et.smoke,col:A.hs>0?"#ffd9f2":"#fff1e0",a:.26,life:.38,s0:.3,s1:.8}),ht.emit({x:A.x+i*.12,y:A.y+.4,z:e+.4,vy:-4,vz:-t*.8,t:Et.glow,col:"#ff9a2a",add:1,life:.2,s0:.6});if(A.pogo&&A.vy>0&&ht.emit({x:A.x,y:A.y-.2,z:e,vz:-t*.7,vx:(Math.random()-.5)*1.5,t:Math.random()<.5?Et.star:Et.glow,col:Math.random()<.5?"#ff8af0":"#ffe06a",add:1,a:.8,life:.4,s0:.5,s1:.1,vr:5}),A.roll>0&&ln(A.x,A.y+.12,A.s,hr(),1,1.2),A.boardT>0&&A.alive){let i=xi.find(n=>n.id===B.board);ht.emit({x:A.x+(Math.random()-.5)*.4,y:A.y+.16,z:e+.8,vz:-t*.72,t:Et.glow,col:i.glow,add:1,life:.4,s0:.45,s1:.05})}if(A.shoes>0&&!A.grounded&&A.vy>0&&ht.emit({x:A.x,y:A.y+.1,z:e,vz:-t*.8,t:Et.star,col:"#8dff9a",add:1,life:.35,s0:.5}),A.magnet>0&&Math.random()<.3&&ht.emit({x:A.x,y:A.y+.8,z:e-.3,vz:-t,t:Et.ring,col:"#ff7a8a",add:1,a:.6,life:.35,s0:3.4,s1:.4}),t>25&&Ue.level&&A.alive){let i=Math.random()*6.28;ht.emit({x:Ue.camX*.7+Math.cos(i)*9,y:Ue.camY+3.6+Math.abs(Math.sin(i))*5,z:e-34,vz:14,t:Et.glow,col:"#ffffff",add:1,a:.35,life:.7,s0:.5,s1:.1,w:.16})}}}function Rv(r){let e=ji,t=Mi;if(!e)return;e.t+=r,t.visible=!0,t.position.set(0,.75,-A.s);let i=e.open?1:at(e.t/.35),n=t.children[0];if(n.rotation.y=Le.t*1.4,n.visible=!e.open,n.scale.setScalar(1.25*i*(1+.05*Math.sin(e.t*9))),n.rotation.z=e.open?0:Math.sin(e.t*16)*.05,n.position.y=Math.abs(Math.sin(e.t*3.3))*.2,t.ray.position.set(0,.5,-.8),t.ray.rotation.z=Le.t*.8,t.ray.scale.setScalar(e.open?8:5),e.open&&!e.icon){let s={coins:"coin",board:"b_"+xi.find(a=>a.id===B.board).shape,key:"key",headstart:"jetpack",booster:"star"}[e.p.type];e.icon=Bi(s).clone(),t.add(e.icon)}if(e.icon){let s={coins:1.7,board:1.1,key:1.2,headstart:1.6,booster:1.4}[e.p.type];e.icon.scale.setScalar(s*at(e.t/.25)),e.icon.position.y=e.p.type==="coins"?.7:.15,e.p.type==="board"?e.icon.rotation.set(1.25,0,.5+Math.sin(Le.t*2)*.35):e.icon.rotation.y=Le.t*2.2}else for(let s of t.children.slice(2))t.remove(s)}function Cv(r){let e=ye==="paused"||ye==="count",t=e?0:r,i=ye==="box",n=ye==="home"?ce.cur==="panel"&&ce.panel==="boards"?"boardshow":"groove":ye==="best"?"cheer":"run";if(ye==="intro"){let o=ti;Le.update(t,A,o<.55?"groove":"run",Oe),Le.root.rotation.y=o<.55?at((o-.2)/.35)*Math.PI:0;let l=Ie((o-.12)/.55,0,1),c=at(Ie((o-.75)/.8,0,1));if(bt.dist=wt(6.4,2.7,at(l))+c*1.05,A.speed=o>.55?14:0,bt.x=-1.3*(1-c),bt.root.visible=o>.12,o>.12){A.near=.1;let h=bt.dist;bt.update(t,A),bt.dist=h,A.near=0}}else n==="boardshow"?(A.boardT=9,A.speed=17,Le.update(t,A,"run",Oe),Le.root.rotation.y=2.1+Math.sin(Le.t*.6)*.5,A.boardT=0,A.speed=0):n==="cheer"?(Le.root.position.set(A.x,A.y,-A.s),Le.update(t,A,"cheer",Oe),Le.root.position.set(A.x,A.y,-A.s),Le.root.rotation.y=0,Le.k.root.rotation.y=0,Le.k.root.position.y=0,Le.k.root.visible=!0):n==="groove"?(Le.update(t,A,"groove",Oe),Le.root.position.set(0,0,0),Le.root.rotation.y=ce.cur==="panel"&&ce.panel==="crew"?Math.sin(Le.t*.5)*.45+.1:.35,Le.k.root.rotation.y=0,Le.k.root.position.y=0,Le.k.root.visible=!0,Le.shadow.position.set(0,.07,0)):(Le.update(ye==="rewind"&&ia.go?r*.2:t,A,"run",Oe),bt.update(t,A));Le.root.visible=!i,Le.shadow.visible=!i,(i||ye==="home")&&(bt.root.visible=!1),wv(r),Si.scn.light(A.s,{fog:ai.fog,sun:Dt,hemi:pf});let s=-A.s;Dt.position.set(A.x-9,26,s+11),Dt.target.position.set(A.x*.5,0,s-9),Dt.target.updateMatrixWorld(),Ke.uSunD.value.copy(Dt.position).sub(Dt.target.position).normalize();let a=Ue.level===0&&ye!=="home"&&ye!=="best";Le.slim(a),bt.slim(a),Ke.uShM.value=Dt.shadow.matrix,Ke.uShMap.value=Dt.shadow.map?Dt.shadow.map.texture:null,Ue.level<2&&Si.close(ye==="home"||ye==="intro"),cn.setClearColor(ai.fog.color),ht.update(t),Si.draw(t,Oe,A.s,ei,Ue.ahead,A.safe,Ue.level===0),hi=Math.max(0,hi-r*2.4),ou._o!==hi&&(ou._o=hi,ou.style.opacity=hi),ne.update(r,A,ye),cn.render(ai,ei)}ov();
