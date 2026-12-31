var Hu=2;var jd=0,Dh=1,hn=2;var Gu=2;var Cn=100,qd=101,Yd=102;var Zd=200,Kd=201,Jd=202,Qd=203,hl=204,cl=205,ep=206,tp=207,ip=208,np=209,sp=210,rp=211,ap=212,op=213,lp=214,hp=0,cp=1,up=2,dp=3,pp=4,fp=5,mp=6,gp=7;var Cc="attached",vp="detached",Vu=300,ms=301,gs=302,ul=303,dl=304,Ba=306,pl=1e3,Zs=1001,fl=1002,bi=1003,xp=1004;var Ar=1005;var Qt=1006,Eo=1007;var us=1008;var nn=1009,Wu=1010,Xu=1011,Ks=1012,Nh=1013,Ln=1014,yi=1015,mr=1016,zh=1017,Oh=1018,vs=1020,$u=35902,ju=1021,qu=1022,_i=1023,Yu=1024,Zu=1025,Js=1026,xs=1027,kh=1028,Bh=1029,Ku=1030,Fh=1031;var Hh=1033,na=33776,sa=33777,ra=33778,aa=33779,ml=35840,gl=35841,vl=35842,xl=35843,yl=36196,_l=37492,bl=37496,Ml=37808,Sl=37809,wl=37810,Tl=37811,El=37812,Al=37813,Rl=37814,Cl=37815,Pl=37816,Il=37817,Ll=37818,Ul=37819,Dl=37820,Nl=37821,oa=36492,zl=36494,Ol=36495,Ju=36283,kl=36284,Bl=36285,Fl=36286;var ha=2300,Hl=2301,Ao=2302,Pc=2400,Ic=2401,Lc=2402;var Qu=3201;var cs="",ri="srgb",cn="srgb-linear",Fa="linear",Ze="srgb";var Zn=7680;var yp=512,_p=513,bp=514,Mp=515,Sp=516,wp=517,Tp=518,Ep=519,Gl=35044,Ha=35048;var Uc="300 es",ys=2e3,ca=2001,sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var la=Math.PI/180,Vl=180/Math.PI;function Ci(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Ut[255&r]+Ut[r>>8&255]+Ut[r>>16&255]+Ut[r>>24&255]+"-"+Ut[255&e]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[63&t|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[255&i]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]).toLowerCase()}function Pt(r,e,t){return Math.max(e,Math.min(t,r))}function Ap(r,e){return(r%e+e)%e}function Ro(r,e,t){return(1-t)*r+t*e}function Ri(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ke(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ne=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class r{constructor(e,t,i,n,s,a,o,l,h){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,h)}set(e,t,i,n,s,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=n,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=n[0],v=n[3],p=n[6],g=n[1],y=n[4],_=n[7],S=n[2],b=n[5],R=n[8];return s[0]=a*x+o*g+l*S,s[3]=a*v+o*y+l*b,s[6]=a*p+o*_+l*R,s[1]=h*x+c*g+d*S,s[4]=h*v+c*y+d*b,s[7]=h*p+c*_+d*R,s[2]=u*x+f*g+m*S,s[5]=u*v+f*y+m*b,s[8]=u*p+f*_+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*s*c+i*o*l+n*s*h-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=c*a-o*h,u=o*l-c*s,f=h*s-a*l,m=t*d+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(n*h-c*i)*x,e[2]=(o*i-n*a)*x,e[3]=u*x,e[4]=(c*t-n*l)*x,e[5]=(n*s-o*t)*x,e[6]=f*x,e[7]=(i*l-h*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-n*h,n*l,-n*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Co.makeScale(e,t)),this}rotate(e){return this.premultiply(Co.makeRotation(-e)),this}translate(e,t){return this.premultiply(Co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Co=new Pe;function ed(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Qs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Rp(){let r=Qs("canvas");return r.style.display="block",r}var Dc={};function $s(r){r in Dc||(Dc[r]=!0,console.warn(r))}var Ge={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Ze&&(r.r=Bi(r.r),r.g=Bi(r.g),r.b=Bi(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ze&&(r.r=ps(r.r),r.g=ps(r.g),r.b=ps(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===cs?Fa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Bi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function ps(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Nc=[.64,.33,.3,.6,.15,.06],zc=[.2126,.7152,.0722],Oc=[.3127,.329],kc=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bc=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Kn;Ge.define({[cn]:{primaries:Nc,whitePoint:Oc,transfer:Fa,toXYZ:kc,fromXYZ:Bc,luminanceCoefficients:zc,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:Nc,whitePoint:Oc,transfer:Ze,toXYZ:kc,fromXYZ:Bc,luminanceCoefficients:zc,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}});var Wl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Kn===void 0&&(Kn=Qs("canvas")),Kn.width=e.width,Kn.height=e.height;let i=Kn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Kn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*Bi(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Bi(t[i]/255)):t[i]=Bi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cp=0,ua=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Po(n[a].image)):s.push(Po(n[a]))}else s=Po(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Po(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Wl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pp=0,Wt=class r extends sn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,h=r.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Ci(),this.name="",this.source=new ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pl:e.x=e.x-Math.floor(e.x);break;case Zs:e.x=e.x<0?0:1;break;case fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case pl:e.y=e.y-Math.floor(e.y);break;case Zs:e.y=e.y<0?0:1;break;case fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null,Wt.DEFAULT_MAPPING=Vu,Wt.DEFAULT_ANISOTROPY=1;var it=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],v=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-v)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+v)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(h+1)/2,_=(f+1)/2,S=(p+1)/2,b=(c+u)/4,R=(d+x)/4,P=(m+v)/4;return y>_&&y>S?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=b/i,s=R/i):_>S?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=b/n,s=P/n):S<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(S),i=R/s,n=P/s),this.set(i,n,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(d-x)*(d-x)+(u-c)*(u-c));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(d-x)/g,this.z=(u-c)/g,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xl=class extends sn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Wt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ua(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends Xl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},da=class extends Wt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bi,this.minFilter=bi,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $l=class extends Wt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bi,this.minFilter=bi,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],d=i[n+3],u=s[a+0],f=s[a+1],m=s[a+2],x=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=h,e[t+2]=c,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=f,e[t+2]=m,void(e[t+3]=x);if(d!==x||l!==u||h!==f||c!==m){let v=1-o,p=l*u+h*f+c*m+d*x,g=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let S=Math.sqrt(y),b=Math.atan2(S,p*g);v=Math.sin(v*b)/S,o=Math.sin(o*b)/S}let _=o*g;if(l=l*v+u*_,h=h*v+f*_,c=c*v+m*_,d=d*v+x*_,v===1-o){let S=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=S,h*=S,c*=S,d*=S}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],d=s[a],u=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+c*d+l*f-h*u,e[t+1]=l*m+c*u+h*d-o*f,e[t+2]=h*m+c*f+o*u-l*d,e[t+3]=c*m-o*d-l*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),d=o(s/2),u=l(i/2),f=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=u*c*d+h*f*m,this._y=h*f*d-u*c*m,this._z=h*c*m+u*f*d,this._w=h*c*d-u*f*m;break;case"YXZ":this._x=u*c*d+h*f*m,this._y=h*f*d-u*c*m,this._z=h*c*m-u*f*d,this._w=h*c*d+u*f*m;break;case"ZXY":this._x=u*c*d-h*f*m,this._y=h*f*d+u*c*m,this._z=h*c*m+u*f*d,this._w=h*c*d-u*f*m;break;case"ZYX":this._x=u*c*d-h*f*m,this._y=h*f*d+u*c*m,this._z=h*c*m-u*f*d,this._w=h*c*d+u*f*m;break;case"YZX":this._x=u*c*d+h*f*m,this._y=h*f*d+u*c*m,this._z=h*c*m-u*f*d,this._w=h*c*d-u*f*m;break;case"XZY":this._x=u*c*d-h*f*m,this._y=h*f*d-u*c*m,this._z=h*c*m+u*f*d,this._w=h*c*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(s-h)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+h)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-h)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(s+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+n*h-s*l,this._y=n*c+a*l+s*o-i*h,this._z=s*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-t)*c)/h,u=Math.sin(t*c)/h;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*n-o*i),c=2*(o*t-s*n),d=2*(s*i-a*t);return this.x=t+l*h+a*d-o*c,this.y=i+l*c+o*h-s*d,this.z=n+l*d+s*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Io.copy(this).projectOnVector(e),this.sub(Io)}reflect(e){return this.sub(Io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Io=new E,Fc=new zt,qt=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(s,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rr.copy(i.boundingBox)),Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ks),Cr.subVectors(this.max,ks),Jn.subVectors(e.a,ks),Qn.subVectors(e.b,ks),es.subVectors(e.c,ks),qi.subVectors(Qn,Jn),Yi.subVectors(es,Qn),Mn.subVectors(Jn,es);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-Mn.z,Mn.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,Mn.z,0,-Mn.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-Mn.y,Mn.x,0];return!!Lo(t,Jn,Qn,es,Cr)&&(t=[1,0,0,0,1,0,0,0,1],!!Lo(t,Jn,Qn,es,Cr)&&(Pr.crossVectors(qi,Yi),t=[Pr.x,Pr.y,Pr.z],Lo(t,Jn,Qn,es,Cr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(gi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ui=[new E,new E,new E,new E,new E,new E,new E,new E],gi=new E,Rr=new qt,Jn=new E,Qn=new E,es=new E,qi=new E,Yi=new E,Mn=new E,ks=new E,Cr=new E,Pr=new E,Sn=new E;function Lo(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Sn.fromArray(r,s);let o=n.x*Math.abs(Sn.x)+n.y*Math.abs(Sn.y)+n.z*Math.abs(Sn.z),l=e.dot(Sn),h=t.dot(Sn),c=i.dot(Sn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Ip=new qt,Bs=new E,Uo=new E,St=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ip.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Bs,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(Uo)),this.expandByPoint(Bs.copy(e.center).sub(Uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Di=new E,Do=new E,Ir=new E,Zi=new E,No=new E,Lr=new E,zo=new E,_s=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Do.copy(e).add(t).multiplyScalar(.5),Ir.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Do);let s=.5*e.distanceTo(t),a=-this.direction.dot(Ir),o=Zi.dot(this.direction),l=-Zi.dot(Ir),h=Zi.lengthSq(),c=Math.abs(1-a*a),d,u,f,m;if(c>0)if(d=a*l-o,u=a*o-l,m=s*c,d>=0)if(u>=-m)if(u<=m){let x=1/c;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+h}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+h):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+h):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+h);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Do).addScaledVector(Ir,u),f}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let i=Di.dot(this.direction),n=Di.dot(Di)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,n=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,n=(e.min.x-u.x)*h),c>=0?(s=(e.min.y-u.y)*c,a=(e.max.y-u.y)*c):(s=(e.max.y-u.y)*c,a=(e.min.y-u.y)*c),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,n,s){No.subVectors(t,e),Lr.subVectors(i,e),zo.crossVectors(No,Lr);let a,o=this.direction.dot(zo);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Zi.subVectors(this.origin,e);let l=a*this.direction.dot(Lr.crossVectors(Zi,Lr));if(l<0)return null;let h=a*this.direction.dot(No.cross(Zi));if(h<0||l+h>o)return null;let c=-a*Zi.dot(zo);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class r{constructor(e,t,i,n,s,a,o,l,h,c,d,u,f,m,x,v){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,h,c,d,u,f,m,x,v)}set(e,t,i,n,s,a,o,l,h,c,d,u,f,m,x,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/ts.setFromMatrixColumn(e,0).length(),s=1/ts.setFromMatrixColumn(e,1).length(),a=1/ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*c,f=a*d,m=o*c,x=o*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=f+m*h,t[5]=u-x*h,t[9]=-o*l,t[2]=x-u*h,t[6]=m+f*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*c,f=l*d,m=h*c,x=h*d;t[0]=u+x*o,t[4]=m*o-f,t[8]=a*h,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=f*o-m,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*c,f=l*d,m=h*c,x=h*d;t[0]=u-x*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*c,t[9]=x-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*c,f=a*d,m=o*c,x=o*d;t[0]=l*c,t[4]=m*h-f,t[8]=u*h+x,t[1]=l*d,t[5]=x*h+u,t[9]=f*h-m,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*h,m=o*l,x=o*h;t[0]=l*c,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*h,m=o*l,x=o*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=u*d+x,t[5]=a*c,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*c,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lp,e,Up)}lookAt(e,t,i){let n=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Ki.crossVectors(i,Kt),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Ki.crossVectors(i,Kt)),Ki.normalize(),Ur.crossVectors(Kt,Ki),n[0]=Ki.x,n[4]=Ur.x,n[8]=Kt.x,n[1]=Ki.y,n[5]=Ur.y,n[9]=Kt.y,n[2]=Ki.z,n[6]=Ur.z,n[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],v=i[10],p=i[14],g=i[3],y=i[7],_=i[11],S=i[15],b=n[0],R=n[4],P=n[8],D=n[12],G=n[1],N=n[5],L=n[9],W=n[13],B=n[2],$=n[6],q=n[10],ie=n[14],te=n[3],ge=n[7],be=n[11],ee=n[15];return s[0]=a*b+o*G+l*B+h*te,s[4]=a*R+o*N+l*$+h*ge,s[8]=a*P+o*L+l*q+h*be,s[12]=a*D+o*W+l*ie+h*ee,s[1]=c*b+d*G+u*B+f*te,s[5]=c*R+d*N+u*$+f*ge,s[9]=c*P+d*L+u*q+f*be,s[13]=c*D+d*W+u*ie+f*ee,s[2]=m*b+x*G+v*B+p*te,s[6]=m*R+x*N+v*$+p*ge,s[10]=m*P+x*L+v*q+p*be,s[14]=m*D+x*W+v*ie+p*ee,s[3]=g*b+y*G+_*B+S*te,s[7]=g*R+y*N+_*$+S*ge,s[11]=g*P+y*L+_*q+S*be,s[15]=g*D+y*W+_*ie+S*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],d=e[6],u=e[10],f=e[14];return e[3]*(+s*l*d-n*h*d-s*o*u+i*h*u+n*o*f-i*l*f)+e[7]*(+t*l*f-t*h*u+s*a*u-n*a*f+n*h*c-s*l*c)+e[11]*(+t*h*d-t*o*f-s*a*d+i*a*f+s*o*c-i*h*c)+e[15]*(-n*o*c-t*l*d+t*o*u+n*a*d-i*a*u+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],v=e[14],p=e[15],g=d*v*h-x*u*h+x*l*f-o*v*f-d*l*p+o*u*p,y=m*u*h-c*v*h-m*l*f+a*v*f+c*l*p-a*u*p,_=c*x*h-m*d*h+m*o*f-a*x*f-c*o*p+a*d*p,S=m*d*l-c*x*l-m*o*u+a*x*u+c*o*v-a*d*v,b=t*g+i*y+n*_+s*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return e[0]=g*R,e[1]=(x*u*s-d*v*s-x*n*f+i*v*f+d*n*p-i*u*p)*R,e[2]=(o*v*s-x*l*s+x*n*h-i*v*h-o*n*p+i*l*p)*R,e[3]=(d*l*s-o*u*s-d*n*h+i*u*h+o*n*f-i*l*f)*R,e[4]=y*R,e[5]=(c*v*s-m*u*s+m*n*f-t*v*f-c*n*p+t*u*p)*R,e[6]=(m*l*s-a*v*s-m*n*h+t*v*h+a*n*p-t*l*p)*R,e[7]=(a*u*s-c*l*s+c*n*h-t*u*h-a*n*f+t*l*f)*R,e[8]=_*R,e[9]=(m*d*s-c*x*s-m*i*f+t*x*f+c*i*p-t*d*p)*R,e[10]=(a*x*s-m*o*s+m*i*h-t*x*h-a*i*p+t*o*p)*R,e[11]=(c*o*s-a*d*s-c*i*h+t*d*h+a*i*f-t*o*f)*R,e[12]=S*R,e[13]=(c*x*n-m*d*n+m*i*u-t*x*u-c*i*v+t*d*v)*R,e[14]=(m*o*n-a*x*n-m*i*l+t*x*l+a*i*v-t*o*v)*R,e[15]=(a*d*n-c*o*n+c*i*l-t*d*l-a*i*u+t*o*u)*R,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,h=s*a,c=s*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,c=a+a,d=o+o,u=s*h,f=s*c,m=s*d,x=a*c,v=a*d,p=o*d,g=l*h,y=l*c,_=l*d,S=i.x,b=i.y,R=i.z;return n[0]=(1-(x+p))*S,n[1]=(f+_)*S,n[2]=(m-y)*S,n[3]=0,n[4]=(f-_)*b,n[5]=(1-(u+p))*b,n[6]=(v+g)*b,n[7]=0,n[8]=(m+y)*R,n[9]=(v-g)*R,n[10]=(1-(u+x))*R,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=ts.set(n[0],n[1],n[2]).length(),a=ts.set(n[4],n[5],n[6]).length(),o=ts.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],vi.copy(this);let l=1/s,h=1/a,c=1/o;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=c,vi.elements[9]*=c,vi.elements[10]*=c,t.setFromRotationMatrix(vi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,h=2*s/(t-e),c=2*s/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n),f,m;if(o===ys)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==ca)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),m=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,h=1/(t-e),c=1/(i-n),d=1/(a-s),u=(t+e)*h,f=(i+n)*c,m,x;if(o===ys)m=(a+s)*d,x=-2*d;else{if(o!==ca)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=s*d,x=-1*d}return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ts=new E,vi=new _e,Lp=new E(0,0,0),Up=new E(1,1,1),Ki=new E,Ur=new E,Kt=new E,Hc=new _e,Gc=new zt,wt=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],d=n[2],u=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wt.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Dp=0,Vc=new E,is=new zt,Ni=new _e,Dr=new E,Fs=new E,Np=new E,zp=new zt,Wc=new E(1,0,0),Xc=new E(0,1,0),$c=new E(0,0,1),jc={type:"added"},Op={type:"removed"},ns={type:"childadded",child:null},Oo={type:"childremoved",child:null},Nt=class r extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new E,t=new wt,i=new zt,n=new E(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new _e},normalMatrix:{value:new Pe}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(Xc,e)}rotateZ(e){return this.rotateOnAxis($c,e)}translateOnAxis(e,t){return Vc.copy(e).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(Xc,e)}translateZ(e){return this.translateOnAxis($c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Dr.copy(e):Dr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Fs,Dr,this.up):Ni.lookAt(Dr,Fs,this.up),this.quaternion.setFromRotationMatrix(Ni),n&&(Ni.extractRotation(n.matrixWorld),is.setFromRotationMatrix(Ni),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),ns.child=e,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Op),Oo.child=e,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,Np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,zp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Nt.DEFAULT_UP=new E(0,1,0),Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new E,zi=new E,ko=new E,Oi=new E,ss=new E,rs=new E,qc=new E,Bo=new E,Fo=new E,Ho=new E,Go=new it,Vo=new it,Wo=new it,en=class r{constructor(e=new E,t=new E,i=new E){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),xi.subVectors(e,t),n.cross(xi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){xi.subVectors(n,t),zi.subVectors(i,t),ko.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(zi),l=xi.dot(ko),h=zi.dot(zi),c=zi.dot(ko),d=a*h-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(h*l-o*c)*u,m=(a*c-o*l)*u;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Oi)!==null&&Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return Go.setScalar(0),Vo.setScalar(0),Wo.setScalar(0),Go.fromBufferAttribute(e,t),Vo.fromBufferAttribute(e,i),Wo.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Go,s.x),a.addScaledVector(Vo,s.y),a.addScaledVector(Wo,s.z),a}static isFrontFacing(e,t,i,n){return xi.subVectors(i,t),zi.subVectors(e,t),xi.cross(zi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),.5*xi.cross(zi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;ss.subVectors(n,i),rs.subVectors(s,i),Bo.subVectors(e,i);let l=ss.dot(Bo),h=rs.dot(Bo);if(l<=0&&h<=0)return t.copy(i);Fo.subVectors(e,n);let c=ss.dot(Fo),d=rs.dot(Fo);if(c>=0&&d<=c)return t.copy(n);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector(ss,a);Ho.subVectors(e,s);let f=ss.dot(Ho),m=rs.dot(Ho);if(m>=0&&f<=m)return t.copy(s);let x=f*h-l*m;if(x<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(i).addScaledVector(rs,o);let v=c*m-f*d;if(v<=0&&d-c>=0&&f-m>=0)return qc.subVectors(s,n),o=(d-c)/(d-c+(f-m)),t.copy(n).addScaledVector(qc,o);let p=1/(v+x+u);return a=x*p,o=u*p,t.copy(i).addScaledVector(ss,a).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function Xo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ge.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ge.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Ge.workingColorSpace){if(e=Ap(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Xo(a,s,e+1/3),this.g=Xo(a,s,e),this.b=Xo(a,s,e-1/3)}return Ge.toWorkingColorSpace(this,n),this}setStyle(e,t=ri){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){let i=td[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return Ge.fromWorkingColorSpace(Dt.copy(this),e),65536*Math.round(Pt(255*Dt.r,0,255))+256*Math.round(Pt(255*Dt.g,0,255))+Math.round(Pt(255*Dt.b,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.fromWorkingColorSpace(Dt.copy(this),t);let i=Dt.r,n=Dt.g,s=Dt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Ge.workingColorSpace){return Ge.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=ri){Ge.fromWorkingColorSpace(Dt.copy(this),e);let t=Dt.r,i=Dt.g,n=Dt.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Nr);let i=Ro(Ji.h,Nr.h,t),n=Ro(Ji.s,Nr.s,t),s=Ro(Ji.l,Nr.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new Ie;Ie.NAMES=td;var kp=0,Un=class extends sn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Ci(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=cl,this.blendEquation=Cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zn,this.stencilZFail=Zn,this.stencilZPass=Zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hl&&(i.blendSrc=this.blendSrc),this.blendDst!==cl&&(i.blendDst=this.blendDst),this.blendEquation!==Cn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xt=class extends Un{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dg=Bp();function Bp(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):h<-14?(i[l]=1024>>-h-14,i[256|l]=1024>>-h-14|32768,n[l]=-h-1,n[256|l]=-h-1):h<=15?(i[l]=h+15<<10,i[256|l]=h+15<<10|32768,n[l]=13,n[256|l]=13):h<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;!(8388608&h);)h<<=1,c-=8388608;h&=-8388609,c+=947912704,s[l]=h|c}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var dt=new E,zr=new ne,Ve=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gl,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ke(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array),n=Ke(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gl&&(e.usage=this.usage),e}};var fa=class extends Ve{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ma=class extends Ve{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ee=class extends Ve{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fp=0,si=new _e,$o=new Nt,as=new E,Jt=new qt,Hs=new qt,Mt=new E,je=class r extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ed(e)?ma:fa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Pe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return $o.lookAt(e),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(i,3))}else{for(let i=0,n=t.count;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Jt.setFromBufferAttribute(s),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new St);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new E,1/0);if(e){let i=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Mt.addVectors(Jt.min,Hs.min),Jt.expandByPoint(Mt),Mt.addVectors(Jt.max,Hs.max),Jt.expandByPoint(Mt)):(Jt.expandByPoint(Hs.min),Jt.expandByPoint(Hs.max))}Jt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Mt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Mt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Mt.fromBufferAttribute(o,h),l&&(as.fromBufferAttribute(e,h),Mt.add(as)),n=Math.max(n,i.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new E,l[P]=new E;let h=new E,c=new E,d=new E,u=new ne,f=new ne,m=new ne,x=new E,v=new E;function p(P,D,G){h.fromBufferAttribute(i,P),c.fromBufferAttribute(i,D),d.fromBufferAttribute(i,G),u.fromBufferAttribute(s,P),f.fromBufferAttribute(s,D),m.fromBufferAttribute(s,G),c.sub(h),d.sub(h),f.sub(u),m.sub(u);let N=1/(f.x*m.y-m.x*f.y);isFinite(N)&&(x.copy(c).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(N),v.copy(d).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(N),o[P].add(x),o[D].add(x),o[G].add(x),l[P].add(v),l[D].add(v),l[G].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let P=0,D=g.length;P<D;++P){let G=g[P],N=G.start;for(let L=N,W=N+G.count;L<W;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new E,_=new E,S=new E,b=new E;function R(P){S.fromBufferAttribute(n,P),b.copy(S);let D=o[P];y.copy(D),y.sub(S.multiplyScalar(S.dot(D))).normalize(),_.crossVectors(b,D);let G=_.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,G)}for(let P=0,D=g.length;P<D;++P){let G=g[P],N=G.start;for(let L=N,W=N+G.count;L<W;L+=3)R(e.getX(L+0)),R(e.getX(L+1)),R(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ve(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new E,s=new E,a=new E,o=new E,l=new E,h=new E,c=new E,d=new E;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),x=e.getX(u+1),v=e.getX(u+2);n.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,v),c.subVectors(a,s),d.subVectors(n,s),c.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,v),o.add(c),l.add(c),h.add(c),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),c.subVectors(a,s),d.subVectors(n,s),c.cross(d),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),f=0,m=0;for(let x=0,v=l.length;x<v;x++){f=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*c;for(let p=0;p<c;p++)u[m++]=h[f++]}return new Ve(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let c=0,d=h.length;c<d;c++){let u=e(h[c],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(e.data))}c.length>0&&(n[l]=c,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(t))}let s=e.morphAttributes;for(let h in s){let c=[],d=s[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yc=new _e,wn=new _s,Or=new St,Zc=new E,kr=new E,Br=new E,Fr=new E,jo=new E,Hr=new E,Kc=new E,Gr=new E,Ye=class extends Nt{constructor(e=new je,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Hr.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let c=o[l],d=s[l];c!==0&&(jo.fromBufferAttribute(d,e),a?Hr.addScaledVector(jo,c):Hr.addScaledVector(jo.sub(t),c))}t.add(Hr)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(s),wn.copy(e.ray).recast(e.near),Or.containsPoint(wn.origin)===!1&&(wn.intersectSphere(Or,Zc)===null||wn.origin.distanceToSquared(Zc)>(e.far-e.near)**2))return;Yc.copy(s).invert(),wn.copy(e.ray).applyMatrix4(Yc),i.boundingBox!==null&&wn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,wn)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let v=u[m],p=a[v.materialIndex];for(let g=Math.max(v.start,f.start),y=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));g<y;g+=3)n=Vr(this,p,e,i,h,c,d,o.getX(g),o.getX(g+1),o.getX(g+2)),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=v.materialIndex,t.push(n))}else for(let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);m<x;m+=3)n=Vr(this,a,e,i,h,c,d,o.getX(m),o.getX(m+1),o.getX(m+2)),n&&(n.faceIndex=Math.floor(m/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let v=u[m],p=a[v.materialIndex];for(let g=Math.max(v.start,f.start),y=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));g<y;g+=3)n=Vr(this,p,e,i,h,c,d,g,g+1,g+2),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=v.materialIndex,t.push(n))}else for(let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);m<x;m+=3)n=Vr(this,a,e,i,h,c,d,m,m+1,m+2),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}};function Vr(r,e,t,i,n,s,a,o,l,h){r.getVertexPosition(o,kr),r.getVertexPosition(l,Br),r.getVertexPosition(h,Fr);let c=(function(d,u,f,m,x,v,p,g){let y;if(y=u.side===1?m.intersectTriangle(p,v,x,!0,g):m.intersectTriangle(x,v,p,u.side===0,g),y===null)return null;Gr.copy(g),Gr.applyMatrix4(d.matrixWorld);let _=f.ray.origin.distanceTo(Gr);return _<f.near||_>f.far?null:{distance:_,point:Gr.clone(),object:d}})(r,e,t,i,kr,Br,Fr,Kc);if(c){let d=new E;en.getBarycoord(Kc,kr,Br,Fr,d),n&&(c.uv=en.getInterpolatedAttribute(n,o,l,h,d,new ne)),s&&(c.uv1=en.getInterpolatedAttribute(s,o,l,h,d,new ne)),a&&(c.normal=en.getInterpolatedAttribute(a,o,l,h,d,new E),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new E,materialIndex:0};en.getNormal(kr,Br,Fr,u.normal),c.face=u,c.barycoord=d}return c}var rn=class r extends je{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=0,f=0;function m(x,v,p,g,y,_,S,b,R,P,D){let G=_/R,N=S/P,L=_/2,W=S/2,B=b/2,$=R+1,q=P+1,ie=0,te=0,ge=new E;for(let be=0;be<q;be++){let ee=be*N-W;for(let re=0;re<$;re++){let de=re*G-L;ge[x]=de*g,ge[v]=ee*y,ge[p]=B,h.push(ge.x,ge.y,ge.z),ge[x]=0,ge[v]=0,ge[p]=b>0?1:-1,c.push(ge.x,ge.y,ge.z),d.push(re/R),d.push(1-be/P),ie+=1}}for(let be=0;be<P;be++)for(let ee=0;ee<R;ee++){let re=u+ee+$*be,de=u+ee+$*(be+1),fe=u+(ee+1)+$*(be+1),oe=u+(ee+1)+$*be;l.push(re,de,oe),l.push(de,fe,oe),te+=6}o.addGroup(f,te,D),f+=te,u+=ie}m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,s,4),m("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bs(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Gt(r){let e={};for(let t=0;t<r.length;t++){let i=bs(r[t]);for(let n in i)e[n]=i[n]}return e}function id(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ge.workingColorSpace}var Hp={clone:bs,merge:Gt},pt=class extends Un{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},er=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=ys}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new E,Jc=new ne,Qc=new ne,Vt=class extends er{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Vl*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*la*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Vl*Math.atan(Math.tan(.5*la*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Jc,Qc),t.subVectors(Qc,Jc)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*la*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},os=-90,jl=class extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Vt(os,1,e,t);n.layers=this.layers,this.add(n);let s=new Vt(os,1,e,t);s.layers=this.layers,this.add(s);let a=new Vt(os,1,e,t);a.layers=this.layers,this.add(a);let o=new Vt(os,1,e,t);o.layers=this.layers,this.add(o);let l=new Vt(os,1,e,t);l.layers=this.layers,this.add(l);let h=new Vt(os,1,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let h of t)this.remove(h);if(e===ys)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ca)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,h),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,n),e.render(t,c),e.setRenderTarget(d,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ga=class extends Wt{constructor(e,t,i,n,s,a,o,l,h,c){super(e=e!==void 0?e:[],t=t!==void 0?t:ms,i,n,s,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ql=class extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ga(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new rn(5,5,5),s=new pt({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Ye(n,s),o=t.minFilter;return t.minFilter===us&&(t.minFilter=Qt),new jl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},qo=new E,Gp=new E,Vp=new Pe,ki=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=qo.subVectors(i,t).cross(Gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(qo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Vp.getNormalMatrix(e),n=this.coplanarPoint(qo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tn=new St,Wr=new E,an=class{constructor(e=new ki,t=new ki,i=new ki,n=new ki,s=new ki,a=new ki){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],h=n[4],c=n[5],d=n[6],u=n[7],f=n[8],m=n[9],x=n[10],v=n[11],p=n[12],g=n[13],y=n[14],_=n[15];if(i[0].setComponents(l-s,u-h,v-f,_-p).normalize(),i[1].setComponents(l+s,u+h,v+f,_+p).normalize(),i[2].setComponents(l+a,u+c,v+m,_+g).normalize(),i[3].setComponents(l-a,u-c,v-m,_-g).normalize(),i[4].setComponents(l-o,u-d,v-x,_-y).normalize(),t===ys)i[5].setComponents(l+o,u+d,v+x,_+y).normalize();else{if(t!==ca)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,x,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(e){return Tn.center.set(0,0,0),Tn.radius=.7071067811865476,Tn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Wr.x=n.normal.x>0?e.max.x:e.min.x,Wr.y=n.normal.y>0?e.max.y:e.min.y,Wr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nd(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Wp(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,h=o.byteLength,c=r.createBuffer(),d;if(r.bindBuffer(a,c),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=r.FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=r.SHORT;else if(o instanceof Uint32Array)d=r.UNSIGNED_INT;else if(o instanceof Int32Array)d=r.INT;else if(o instanceof Int8Array)d=r.BYTE;else if(o instanceof Uint8Array)d=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=r.UNSIGNED_BYTE}return{buffer:c,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:h}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,h=a.updateRanges;if(r.bindBuffer(o,s),h.length===0)r.bufferSubData(o,0,l);else{h.sort(((d,u)=>d.start-u.start));let c=0;for(let d=1;d<h.length;d++){let u=h[c],f=h[d];f.start<=u.start+u.count+1?u.count=Math.max(u.count,f.start+f.count-u.start):(++c,h[c]=f)}h.length=c+1;for(let d=0,u=h.length;d<u;d++){let f=h[d];r.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var ai=class r extends je{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,d=e/o,u=t/l,f=[],m=[],x=[],v=[];for(let p=0;p<c;p++){let g=p*u-a;for(let y=0;y<h;y++){let _=y*d-s;m.push(_,-g,0),x.push(0,0,1),v.push(y/o),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<o;g++){let y=g+h*p,_=g+h*(p+1),S=g+1+h*(p+1),b=g+1+h*p;f.push(y,_,b),f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},De={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ae={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},Ai={basic:{uniforms:Gt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Gt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Gt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Gt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Gt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Gt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Gt([ae.points,ae.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Gt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Gt([ae.common,ae.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Gt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Gt([ae.sprite,ae.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:Gt([ae.common,ae.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:Gt([ae.lights,ae.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Ai.physical={uniforms:Gt([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var Xr={r:0,b:0,g:0},En=new wt,Xp=new _e;function $p(r,e,t,i,n,s,a){let o=new Ie(0),l,h,c=s===!0?0:1,d=null,u=0,f=null;function m(v){let p=v.isScene===!0?v.background:null;return p&&p.isTexture&&(p=(v.backgroundBlurriness>0?t:e).get(p)),p}function x(v,p){v.getRGB(Xr,id(r)),i.buffers.color.setClear(Xr.r,Xr.g,Xr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(v,p=1){o.set(v),c=p,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,x(o,c)},render:function(v){let p=!1,g=m(v);g===null?x(o,c):g&&g.isColor&&(x(g,1),p=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||p)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(v,p){let g=m(p);g&&(g.isCubeTexture||g.mapping===Ba)?(h===void 0&&(h=new Ye(new rn(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:bs(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),En.copy(p.backgroundRotation),En.x*=-1,En.y*=-1,En.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(En.y*=-1,En.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(En)),h.material.toneMapped=Ge.getTransfer(g.colorSpace)!==Ze,d===g&&u===g.version&&f===r.toneMapping||(h.material.needsUpdate=!0,d=g,u=g.version,f=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ye(new ai(2,2),new pt({name:"BackgroundMaterial",uniforms:bs(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=Ge.getTransfer(g.colorSpace)!==Ze,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&u===g.version&&f===r.toneMapping||(l.material.needsUpdate=!0,d=g,u=g.version,f=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}}}function jp(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=h(null),s=n,a=!1;function o(p){return r.bindVertexArray(p)}function l(p){return r.deleteVertexArray(p)}function h(p){let g=[],y=[],_=[];for(let S=0;S<t;S++)g[S]=0,y[S]=0,_[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:y,attributeDivisors:_,object:p,attributes:{},index:null}}function c(){let p=s.newAttributes;for(let g=0,y=p.length;g<y;g++)p[g]=0}function d(p){u(p,0)}function u(p,g){let y=s.newAttributes,_=s.enabledAttributes,S=s.attributeDivisors;y[p]=1,_[p]===0&&(r.enableVertexAttribArray(p),_[p]=1),S[p]!==g&&(r.vertexAttribDivisor(p,g),S[p]=g)}function f(){let p=s.newAttributes,g=s.enabledAttributes;for(let y=0,_=g.length;y<_;y++)g[y]!==p[y]&&(r.disableVertexAttribArray(y),g[y]=0)}function m(p,g,y,_,S,b,R){R===!0?r.vertexAttribIPointer(p,g,y,S,b):r.vertexAttribPointer(p,g,y,_,S,b)}function x(){v(),a=!0,s!==n&&(s=n,o(s.object))}function v(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(p,g,y,_,S){let b=!1,R=(function(P,D,G){let N=G.wireframe===!0,L=i[P.id];L===void 0&&(L={},i[P.id]=L);let W=L[D.id];W===void 0&&(W={},L[D.id]=W);let B=W[N];return B===void 0&&(B=h(r.createVertexArray()),W[N]=B),B})(_,y,g);s!==R&&(s=R,o(s.object)),b=(function(P,D,G,N){let L=s.attributes,W=D.attributes,B=0,$=G.getAttributes();for(let q in $)if($[q].location>=0){let ie=L[q],te=W[q];if(te===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),ie===void 0||ie.attribute!==te||te&&ie.data!==te.data)return!0;B++}return s.attributesNum!==B||s.index!==N})(p,_,y,S),b&&(function(P,D,G,N){let L={},W=D.attributes,B=0,$=G.getAttributes();for(let q in $)if($[q].location>=0){let ie=W[q];ie===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let te={};te.attribute=ie,ie&&ie.data&&(te.data=ie.data),L[q]=te,B++}s.attributes=L,s.attributesNum=B,s.index=N})(p,_,y,S),S!==null&&e.update(S,r.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(P,D,G,N){c();let L=N.attributes,W=G.getAttributes(),B=D.defaultAttributeValues;for(let $ in W){let q=W[$];if(q.location>=0){let ie=L[$];if(ie===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor)),ie!==void 0){let te=ie.normalized,ge=ie.itemSize,be=e.get(ie);if(be===void 0)continue;let ee=be.buffer,re=be.type,de=be.bytesPerElement,fe=re===r.INT||re===r.UNSIGNED_INT||ie.gpuType===Nh;if(ie.isInterleavedBufferAttribute){let oe=ie.data,A=oe.stride,T=ie.offset;if(oe.isInstancedInterleavedBuffer){for(let O=0;O<q.locationSize;O++)u(q.location+O,oe.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let O=0;O<q.locationSize;O++)d(q.location+O);r.bindBuffer(r.ARRAY_BUFFER,ee);for(let O=0;O<q.locationSize;O++)m(q.location+O,ge/q.locationSize,re,te,A*de,(T+ge/q.locationSize*O)*de,fe)}else{if(ie.isInstancedBufferAttribute){for(let oe=0;oe<q.locationSize;oe++)u(q.location+oe,ie.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let oe=0;oe<q.locationSize;oe++)d(q.location+oe);r.bindBuffer(r.ARRAY_BUFFER,ee);for(let oe=0;oe<q.locationSize;oe++)m(q.location+oe,ge/q.locationSize,re,te,ge*de,ge/q.locationSize*oe*de,fe)}}else if(B!==void 0){let te=B[$];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(q.location,te);break;case 3:r.vertexAttrib3fv(q.location,te);break;case 4:r.vertexAttrib4fv(q.location,te);break;default:r.vertexAttrib1fv(q.location,te)}}}}f()})(p,g,y,_),S!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:x,resetDefaultState:v,dispose:function(){x();for(let p in i){let g=i[p];for(let y in g){let _=g[y];for(let S in _)l(_[S].object),delete _[S];delete g[y]}delete i[p]}},releaseStatesOfGeometry:function(p){if(i[p.id]===void 0)return;let g=i[p.id];for(let y in g){let _=g[y];for(let S in _)l(_[S].object),delete _[S];delete g[y]}delete i[p.id]},releaseStatesOfProgram:function(p){for(let g in i){let y=i[g];if(y[p.id]===void 0)continue;let _=y[p.id];for(let S in _)l(_[S].object),delete _[S];delete y[p.id]}},initAttributes:c,enableAttribute:d,disableUnusedAttributes:f}}function qp(r,e,t){let i;function n(s,a,o){o!==0&&(r.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){r.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let h=0;h<o;h++)l+=a[h];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let c=0;c<s.length;c++)n(s[c],a[c],l[c]);else{h.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let c=0;for(let d=0;d<o;d++)c+=a[d]*l[d];t.update(c,i,1)}}}function Yp(r,e,t,i){let n;function s(u){if(u==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),c=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(u){return u===_i||i.convert(u)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let f=u===mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==nn&&i.convert(u)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==yi&&!f)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:h,maxTextures:c,maxVertexTextures:d,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Zp(r){let e=this,t=null,i=0,n=!1,s=!1,a=new ki,o=new Pe,l={value:null,needsUpdate:!1};function h(c,d,u,f){let m=c!==null?c.length:0,x=null;if(m!==0){if(x=l.value,f!==!0||x===null){let v=u+4*m,p=d.matrixWorldInverse;o.getNormalMatrix(p),(x===null||x.length<v)&&(x=new Float32Array(v));for(let g=0,y=u;g!==m;++g,y+=4)a.copy(c[g]).applyMatrix4(p,o),a.normal.toArray(x,y),x[y+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){let u=c.length!==0||d||i!==0||n;return n=d,i=c.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,d){t=h(c,d,0)},this.setState=function(c,d,u){let f=c.clippingPlanes,m=c.clipIntersection,x=c.clipShadows,v=r.get(c);if(!n||f===null||f.length===0||s&&!x)s?h(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let p=s?0:i,g=4*p,y=v.clippingState||null;l.value=y,y=h(f,d,g,u);for(let _=0;_!==g;++_)y[_]=t[_];v.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=p}}}function Kp(r){let e=new WeakMap;function t(n,s){return s===ul?n.mapping=ms:s===dl&&(n.mapping=gs),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===ul||s===dl){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new ql(a.height);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var va=class extends er{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eu=[.125,.215,.35,.446,.526,.582],Gs=20,Yo=new va,tu=new Ie,Zo=null,Ko=0,Jo=0,Qo=!1,Rn=(1+Math.sqrt(5))/2,ls=1/Rn,iu=[new E(-Rn,ls,0),new E(Rn,ls,0),new E(-ls,0,Rn),new E(ls,0,Rn),new E(0,Rn,-ls),new E(0,Rn,ls),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Zo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zo,Ko,Jo),this._renderer.xr.enabled=Qo,e.scissorTest=!1,$r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ms||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:mr,format:_i,colorSpace:cn,depthBuffer:!1},n=nu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],h=[],c=a,d=a-4+1+eu.length;for(let u=0;u<d;u++){let f=Math.pow(2,c);l.push(f);let m=1/f;u>a-4?m=eu[u-a+4-1]:u===0&&(m=0),h.push(m);let x=1/(f-2),v=-x,p=1+x,g=[v,v,p,v,p,p,v,v,p,p,v,p],y=6,_=6,S=3,b=2,R=1,P=new Float32Array(S*_*y),D=new Float32Array(b*_*y),G=new Float32Array(R*_*y);for(let L=0;L<y;L++){let W=L%3*2/3-1,B=L>2?0:-1,$=[W,B,0,W+2/3,B,0,W+2/3,B+1,0,W,B,0,W+2/3,B+1,0,W,B+1,0];P.set($,S*_*L),D.set(g,b*_*L);let q=[L,L,L,L,L,L];G.set(q,R*_*L)}let N=new je;N.setAttribute("position",new Ve(P,S)),N.setAttribute("uv",new Ve(D,b)),N.setAttribute("faceIndex",new Ve(G,R)),o.push(N),c>4&&c--}return{lodPlanes:o,sizeLods:l,sigmas:h}})(s)),this._blurMaterial=(function(a,o,l){let h=new Float32Array(Gs),c=new E(0,1,0);return new pt({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:h},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,Yo)}_sceneToCubeUV(e,t,i,n){let s=new Vt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,c=l.toneMapping;l.getClearColor(tu),l.toneMapping=0,l.autoClear=!1;let d=new Xt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new Ye(new rn,d),f=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,f=!0):(d.color.copy(tu),f=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(s.up.set(0,a[x],0),s.lookAt(o[x],0,0)):v===1?(s.up.set(0,0,a[x]),s.lookAt(0,o[x],0)):(s.up.set(0,a[x],0),s.lookAt(0,0,o[x]));let p=this._cubeSize;$r(n,v*p,x>2?p:0,p,p),l.setRenderTarget(n),f&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=c,l.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===ms||e.mapping===gs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new Ye(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;$r(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Yo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=iu[(n-s-1)%iu.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new Ye(this._lodPlanes[n],h),d=h.uniforms,u=this._sizeLods[i]-1,f=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,m=s/f,x=isFinite(s)?1+Math.floor(3*m):Gs;x>Gs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let v=[],p=0;for(let _=0;_<Gs;++_){let S=_/m,b=Math.exp(-S*S/2);v.push(b),_===0?p+=b:_<x&&(p+=2*b)}for(let _=0;_<v.length;_++)v[_]=v[_]/p;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=v,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:g}=this;d.dTheta.value=f,d.mipInt.value=g-i;let y=this._sizeLods[n];$r(t,3*y*(n>g-4?n-g+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(c,Yo)}};function nu(r,e,t){let i=new Fi(r,e,t);return i.texture.mapping=Ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $r(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function su(){return new pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ru(){return new pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function Jp(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===ul||s===dl,o=s===ms||s===gs;if(a||o){let l=e.get(n),h=l!==void 0?l.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==h)return t===null&&(t=new xa(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),l.texture;if(l!==void 0)return l.texture;{let c=n.image;return a&&c&&c.height>0||o&&c&&(function(d){let u=0,f=6;for(let m=0;m<f;m++)d[m]!==void 0&&u++;return u===f})(c)?(t===null&&(t=new xa(r)),l=a?t.fromEquirectangular(n):t.fromCubemap(n),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),n.addEventListener("dispose",i),l.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Qp(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&$s("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function ef(r,e,t,i){let n={},s=new WeakMap;function a(l){let h=l.target;h.index!==null&&e.remove(h.index);for(let d in h.attributes)e.remove(h.attributes[d]);for(let d in h.morphAttributes){let u=h.morphAttributes[d];for(let f=0,m=u.length;f<m;f++)e.remove(u[f])}h.removeEventListener("dispose",a),delete n[h.id];let c=s.get(h);c&&(e.remove(c),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(l){let h=[],c=l.index,d=l.attributes.position,u=0;if(c!==null){let x=c.array;u=c.version;for(let v=0,p=x.length;v<p;v+=3){let g=x[v+0],y=x[v+1],_=x[v+2];h.push(g,y,y,_,_,g)}}else{if(d===void 0)return;{let x=d.array;u=d.version;for(let v=0,p=x.length/3-1;v<p;v+=3){let g=v+0,y=v+1,_=v+2;h.push(g,y,y,_,_,g)}}}let f=new(ed(h)?ma:fa)(h,1);f.version=u;let m=s.get(l);m&&e.remove(m),s.set(l,f)}return{get:function(l,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,t.memory.geometries++),h},update:function(l){let h=l.attributes;for(let d in h)e.update(h[d],r.ARRAY_BUFFER);let c=l.morphAttributes;for(let d in c){let u=c[d];for(let f=0,m=u.length;f<m;f++)e.update(u[f],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let h=s.get(l);if(h){let c=l.index;c!==null&&h.version<c.version&&o(l)}else o(l);return s.get(l)}}}function tf(r,e,t){let i,n,s;function a(o,l,h){h!==0&&(r.drawElementsInstanced(i,l,n,o*s,h),t.update(l,i,h))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(i,l,n,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,o,0,h);let c=0;for(let d=0;d<h;d++)c+=l[d];t.update(c,i,1)},this.renderMultiDrawInstances=function(o,l,h,c){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,l[u],c[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,n,o,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f]*c[f];t.update(u,i,1)}}}function nf(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function sf(r,e,t){let i=new WeakMap,n=new it;return{update:function(s,a,o){let l=s.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==c){let P=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],p=a.morphAttributes.color||[],g=0;u===!0&&(g=1),f===!0&&(g=2),m===!0&&(g=3);let y=a.attributes.position.count*g,_=1;y>e.maxTextureSize&&(_=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*_*4*c),b=new da(S,y,_,c);b.type=yi,b.needsUpdate=!0;let R=4*g;for(let D=0;D<c;D++){let G=x[D],N=v[D],L=p[D],W=y*_*4*D;for(let B=0;B<G.count;B++){let $=B*R;u===!0&&(n.fromBufferAttribute(G,B),S[W+$+0]=n.x,S[W+$+1]=n.y,S[W+$+2]=n.z,S[W+$+3]=0),f===!0&&(n.fromBufferAttribute(N,B),S[W+$+4]=n.x,S[W+$+5]=n.y,S[W+$+6]=n.z,S[W+$+7]=0),m===!0&&(n.fromBufferAttribute(L,B),S[W+$+8]=n.x,S[W+$+9]=n.y,S[W+$+10]=n.z,S[W+$+11]=L.itemSize===4?n.w:1)}}d={count:c,texture:b,size:new ne(y,_)},i.set(a,d),a.addEventListener("dispose",P)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let f=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(r,"morphTargetBaseInfluence",f),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}}}function rf(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,h=e.get(a,l);if(n.get(h)!==o&&(e.update(h),n.set(h,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let c=a.skeleton;n.get(c)!==o&&(c.update(),n.set(c,o))}return h},dispose:function(){n=new WeakMap}}}var ya=class extends Wt{constructor(e,t,i,n,s,a,o,l,h,c=1026){if(c!==Js&&c!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Js&&(i=Ln),i===void 0&&c===xs&&(i=vs),super(null,n,s,a,o,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:bi,this.minFilter=l!==void 0?l:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sd=new Wt,au=new ya(1,1),rd=new da,ad=new $l,od=new ga,ou=[],lu=[],hu=new Float32Array(16),cu=new Float32Array(9),uu=new Float32Array(4);function ws(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=ou[n];if(s===void 0&&(s=new Float32Array(n),ou[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function mt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function gt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Ga(r,e){let t=lu[e];t===void 0&&(t=new Int32Array(e),lu[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function af(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function of(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2fv(this.addr,e),gt(t,e)}}function lf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;r.uniform3fv(this.addr,e),gt(t,e)}}function hf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4fv(this.addr,e),gt(t,e)}}function cf(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;uu.set(i),r.uniformMatrix2fv(this.addr,!1,uu),gt(t,i)}}function uf(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;cu.set(i),r.uniformMatrix3fv(this.addr,!1,cu),gt(t,i)}}function df(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;hu.set(i),r.uniformMatrix4fv(this.addr,!1,hu),gt(t,i)}}function pf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ff(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2iv(this.addr,e),gt(t,e)}}function mf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3iv(this.addr,e),gt(t,e)}}function gf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4iv(this.addr,e),gt(t,e)}}function vf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function xf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2uiv(this.addr,e),gt(t,e)}}function yf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3uiv(this.addr,e),gt(t,e)}}function _f(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4uiv(this.addr,e),gt(t,e)}}function bf(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(au.compareFunction=515,s=au):s=sd,t.setTexture2D(e||s,n)}function Mf(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||ad,n)}function Sf(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||od,n)}function wf(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||rd,n)}function Tf(r,e){r.uniform1fv(this.addr,e)}function Ef(r,e){let t=ws(e,this.size,2);r.uniform2fv(this.addr,t)}function Af(r,e){let t=ws(e,this.size,3);r.uniform3fv(this.addr,t)}function Rf(r,e){let t=ws(e,this.size,4);r.uniform4fv(this.addr,t)}function Cf(r,e){let t=ws(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Pf(r,e){let t=ws(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function If(r,e){let t=ws(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Lf(r,e){r.uniform1iv(this.addr,e)}function Uf(r,e){r.uniform2iv(this.addr,e)}function Df(r,e){r.uniform3iv(this.addr,e)}function Nf(r,e){r.uniform4iv(this.addr,e)}function zf(r,e){r.uniform1uiv(this.addr,e)}function Of(r,e){r.uniform2uiv(this.addr,e)}function kf(r,e){r.uniform3uiv(this.addr,e)}function Bf(r,e){r.uniform4uiv(this.addr,e)}function Ff(r,e,t){let i=this.cache,n=e.length,s=Ga(t,n);mt(i,s)||(r.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||sd,s[a])}function Hf(r,e,t){let i=this.cache,n=e.length,s=Ga(t,n);mt(i,s)||(r.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||ad,s[a])}function Gf(r,e,t){let i=this.cache,n=e.length,s=Ga(t,n);mt(i,s)||(r.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||od,s[a])}function Vf(r,e,t){let i=this.cache,n=e.length,s=Ga(t,n);mt(i,s)||(r.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||rd,s[a])}var Yl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return af;case 35664:return of;case 35665:return lf;case 35666:return hf;case 35674:return cf;case 35675:return uf;case 35676:return df;case 5124:case 35670:return pf;case 35667:case 35671:return ff;case 35668:case 35672:return mf;case 35669:case 35673:return gf;case 5125:return vf;case 36294:return xf;case 36295:return yf;case 36296:return _f;case 35678:case 36198:case 36298:case 36306:case 35682:return bf;case 35679:case 36299:case 36307:return Mf;case 35680:case 36300:case 36308:case 36293:return Sf;case 36289:case 36303:case 36311:case 36292:return wf}})(t.type)}},Zl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return Tf;case 35664:return Ef;case 35665:return Af;case 35666:return Rf;case 35674:return Cf;case 35675:return Pf;case 35676:return If;case 5124:case 35670:return Lf;case 35667:case 35671:return Uf;case 35668:case 35672:return Df;case 35669:case 35673:return Nf;case 5125:return zf;case 36294:return Of;case 36295:return kf;case 36296:return Bf;case 35678:case 36198:case 36298:case 36306:case 35682:return Ff;case 35679:case 36299:case 36307:return Hf;case 35680:case 36300:case 36308:case 36293:return Gf;case 36289:case 36303:case 36311:case 36292:return Vf}})(t.type)}},Kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},el=/(\w+)(\])?(\[|\.)?/g;function du(r,e){r.seq.push(e),r.map[e.id]=e}function Wf(r,e,t){let i=r.name,n=i.length;for(el.lastIndex=0;;){let s=el.exec(i),a=el.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o|=0),h===void 0||h==="["&&a+2===n){du(t,h===void 0?new Yl(o,r,e):new Zl(o,r,e));break}{let c=t.map[o];c===void 0&&(c=new Kl(o),du(t,c)),t=c}}}var fs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Wf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function pu(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Xf=0,fu=new Pe;function mu(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let h=o.split(`
`),c=[],d=Math.max(l-6,0),u=Math.min(l+6,h.length);for(let f=d;f<u;f++){let m=f+1;c.push(`${m===l?">":" "} ${m}: ${h[f]}`)}return c.join(`
`)})(r.getShaderSource(e),a)}return n}function $f(r,e){let t=(function(i){Ge._getMatrix(fu,Ge.workingColorSpace,i);let n=`mat3( ${fu.elements.map((s=>s.toFixed(4)))} )`;switch(Ge.getTransfer(i)){case Fa:return[n,"LinearTransferOETF"];case Ze:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jf(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jr=new E;function qf(){return Ge.getLuminanceCoefficients(jr),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${jr.x.toFixed(4)}, ${jr.y.toFixed(4)}, ${jr.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vs(r){return r!==""}function gu(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vu(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(r){return r.replace(Yf,Kf)}var Zf=new Map;function Kf(r,e){let t=De[e];if(t===void 0){let i=Zf.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=De[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Jl(t)}var Jf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(r){return r.replace(Jf,Qf)}function Qf(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function yu(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function em(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(N){let L="SHADOWMAP_TYPE_BASIC";return N.shadowMapType===1?L="SHADOWMAP_TYPE_PCF":N.shadowMapType===2?L="SHADOWMAP_TYPE_PCF_SOFT":N.shadowMapType===3&&(L="SHADOWMAP_TYPE_VSM"),L})(t),h=(function(N){let L="ENVMAP_TYPE_CUBE";if(N.envMap)switch(N.envMapMode){case ms:case gs:L="ENVMAP_TYPE_CUBE";break;case Ba:L="ENVMAP_TYPE_CUBE_UV"}return L})(t),c=(function(N){let L="ENVMAP_MODE_REFLECTION";return N.envMap&&N.envMapMode===gs&&(L="ENVMAP_MODE_REFRACTION"),L})(t),d=(function(N){let L="ENVMAP_BLENDING_NONE";if(N.envMap)switch(N.combine){case 0:L="ENVMAP_BLENDING_MULTIPLY";break;case 1:L="ENVMAP_BLENDING_MIX";break;case 2:L="ENVMAP_BLENDING_ADD"}return L})(t),u=(function(N){let L=N.envMapCubeUVHeight;if(L===null)return null;let W=Math.log2(L)-2,B=1/L;return{texelWidth:1/(3*Math.max(Math.pow(2,W),112)),texelHeight:B,maxMip:W}})(t),f=(function(N){return[N.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",N.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)})(t),m=(function(N){let L=[];for(let W in N){let B=N[W];B!==!1&&L.push("#define "+W+" "+B)}return L.join(`
`)})(s),x=n.createProgram(),v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vs).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Vs).join(`
`),p.length>0&&(p+=`
`)):(v=[yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),p=[yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?De.tonemapping_pars_fragment:"",t.toneMapping!==0?jf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,$f("linearToOutputTexel",t.outputColorSpace),qf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vs).join(`
`)),a=Jl(a),a=gu(a,t),a=vu(a,t),o=Jl(o),o=gu(o,t),o=vu(o,t),a=xu(a),o=xu(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+v+a,_=g+p+o,S=pu(n,n.VERTEX_SHADER,y),b=pu(n,n.FRAGMENT_SHADER,_);function R(N){if(r.debug.checkShaderErrors){let L=n.getProgramInfoLog(x).trim(),W=n.getShaderInfoLog(S).trim(),B=n.getShaderInfoLog(b).trim(),$=!0,q=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if($=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,S,b);else{let ie=mu(n,S,"vertex"),te=mu(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+L+`
`+ie+`
`+te)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):W!==""&&B!==""||(q=!1);q&&(N.diagnostics={runnable:$,programLog:L,vertexShader:{log:W,prefix:v},fragmentShader:{log:B,prefix:p}})}n.deleteShader(S),n.deleteShader(b),P=new fs(n,x),D=(function(L,W){let B={},$=L.getProgramParameter(W,L.ACTIVE_ATTRIBUTES);for(let q=0;q<$;q++){let ie=L.getActiveAttrib(W,q),te=ie.name,ge=1;ie.type===L.FLOAT_MAT2&&(ge=2),ie.type===L.FLOAT_MAT3&&(ge=3),ie.type===L.FLOAT_MAT4&&(ge=4),B[te]={type:ie.type,location:L.getAttribLocation(W,te),locationSize:ge}}return B})(n,x)}let P,D;n.attachShader(x,S),n.attachShader(x,b),t.index0AttributeName!==void 0?n.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x),this.getUniforms=function(){return P===void 0&&R(this),P},this.getAttributes=function(){return D===void 0&&R(this),D};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=n.getProgramParameter(x,37297)),G},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xf++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}var tm=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new eh(e),t.set(e,i)),i}},eh=class{constructor(e){this.id=tm++,this.code=e,this.usedTimes=0}};function im(r,e,t,i,n,s,a){let o=new pa,l=new Ql,h=new Set,c=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures,f=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return h.add(v),v===0?"uv":`uv${v}`}return{getParameters:function(v,p,g,y,_){let S=y.fog,b=_.geometry,R=v.isMeshStandardMaterial?y.environment:null,P=(v.isMeshStandardMaterial?t:e).get(v.envMap||R),D=P&&P.mapping===Ba?P.image.height:null,G=m[v.type];v.precision!==null&&(f=n.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let N=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,L=N!==void 0?N.length:0,W,B,$,q,ie=0;if(b.morphAttributes.position!==void 0&&(ie=1),b.morphAttributes.normal!==void 0&&(ie=2),b.morphAttributes.color!==void 0&&(ie=3),G){let Ns=Ai[G];W=Ns.vertexShader,B=Ns.fragmentShader}else W=v.vertexShader,B=v.fragmentShader,l.update(v),$=l.getVertexShaderID(v),q=l.getFragmentShaderID(v);let te=r.getRenderTarget(),ge=r.state.buffers.depth.getReversed(),be=_.isInstancedMesh===!0,ee=_.isBatchedMesh===!0,re=!!v.map,de=!!v.matcap,fe=!!P,oe=!!v.aoMap,A=!!v.lightMap,T=!!v.bumpMap,O=!!v.normalMap,z=!!v.displacementMap,C=!!v.emissiveMap,U=!!v.metalnessMap,M=!!v.roughnessMap,I=v.anisotropy>0,F=v.clearcoat>0,J=v.dispersion>0,k=v.iridescence>0,Z=v.sheen>0,Y=v.transmission>0,Q=I&&!!v.anisotropyMap,he=F&&!!v.clearcoatMap,le=F&&!!v.clearcoatNormalMap,xe=F&&!!v.clearcoatRoughnessMap,Re=k&&!!v.iridescenceMap,Xe=k&&!!v.iridescenceThicknessMap,Oe=Z&&!!v.sheenColorMap,ye=Z&&!!v.sheenRoughnessMap,qe=!!v.specularMap,Qe=!!v.specularColorMap,at=!!v.specularIntensityMap,me=Y&&!!v.transmissionMap,Be=Y&&!!v.thicknessMap,Je=!!v.gradientMap,qn=!!v.alphaMap,wr=v.alphaTest>0,di=!!v.alphaHash,Ti=!!v.extensions,xn=0;v.toneMapped&&(te!==null&&te.isXRRenderTarget!==!0||(xn=r.toneMapping));let H={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:B,defines:v.defines,customVertexShaderID:$,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:ee,batchingColor:ee&&_._colorsTexture!==null,instancing:be,instancingColor:be&&_.instanceColor!==null,instancingMorph:be&&_.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?r.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:cn,alphaToCoverage:!!v.alphaToCoverage,map:re,matcap:de,envMap:fe,envMapMode:fe&&P.mapping,envMapCubeUVHeight:D,aoMap:oe,lightMap:A,bumpMap:T,normalMap:O,displacementMap:u&&z,emissiveMap:C,normalMapObjectSpace:O&&v.normalMapType===1,normalMapTangentSpace:O&&v.normalMapType===0,metalnessMap:U,roughnessMap:M,anisotropy:I,anisotropyMap:Q,clearcoat:F,clearcoatMap:he,clearcoatNormalMap:le,clearcoatRoughnessMap:xe,dispersion:J,iridescence:k,iridescenceMap:Re,iridescenceThicknessMap:Xe,sheen:Z,sheenColorMap:Oe,sheenRoughnessMap:ye,specularMap:qe,specularColorMap:Qe,specularIntensityMap:at,transmission:Y,transmissionMap:me,thicknessMap:Be,gradientMap:Je,opaque:v.transparent===!1&&v.blending===1&&v.alphaToCoverage===!1,alphaMap:qn,alphaTest:wr,alphaHash:di,combine:v.combine,mapUv:re&&x(v.map.channel),aoMapUv:oe&&x(v.aoMap.channel),lightMapUv:A&&x(v.lightMap.channel),bumpMapUv:T&&x(v.bumpMap.channel),normalMapUv:O&&x(v.normalMap.channel),displacementMapUv:z&&x(v.displacementMap.channel),emissiveMapUv:C&&x(v.emissiveMap.channel),metalnessMapUv:U&&x(v.metalnessMap.channel),roughnessMapUv:M&&x(v.roughnessMap.channel),anisotropyMapUv:Q&&x(v.anisotropyMap.channel),clearcoatMapUv:he&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:ye&&x(v.sheenRoughnessMap.channel),specularMapUv:qe&&x(v.specularMap.channel),specularColorMapUv:Qe&&x(v.specularColorMap.channel),specularIntensityMapUv:at&&x(v.specularIntensityMap.channel),transmissionMapUv:me&&x(v.transmissionMap.channel),thicknessMapUv:Be&&x(v.thicknessMap.channel),alphaMapUv:qn&&x(v.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(O||I),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!b.attributes.uv&&(re||qn),fog:!!S,useFog:v.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ge,skinning:_.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:ie,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:xn,decodeVideoTexture:re&&v.map.isVideoTexture===!0&&Ge.getTransfer(v.map.colorSpace)===Ze,decodeVideoTextureEmissive:C&&v.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(v.emissiveMap.colorSpace)===Ze,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===2,flipSided:v.side===1,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ti&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ti&&v.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return H.vertexUv1s=h.has(1),H.vertexUv2s=h.has(2),H.vertexUv3s=h.has(3),h.clear(),H},getProgramCacheKey:function(v){let p=[];if(v.shaderID?p.push(v.shaderID):(p.push(v.customVertexShaderID),p.push(v.customFragmentShaderID)),v.defines!==void 0)for(let g in v.defines)p.push(g),p.push(v.defines[g]);return v.isRawShaderMaterial===!1&&((function(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)})(p,v),(function(g,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),g.push(o.mask)})(p,v),p.push(r.outputColorSpace)),p.push(v.customProgramCacheKey),p.join()},getUniforms:function(v){let p=m[v.type],g;if(p){let y=Ai[p];g=Hp.clone(y.uniforms)}else g=v.uniforms;return g},acquireProgram:function(v,p){let g;for(let y=0,_=c.length;y<_;y++){let S=c[y];if(S.cacheKey===p){g=S,++g.usedTimes;break}}return g===void 0&&(g=new em(r,p,v,s),c.push(g)),g},releaseProgram:function(v){if(--v.usedTimes==0){let p=c.indexOf(v);c[p]=c[c.length-1],c.pop(),v.destroy()}},releaseShaderCache:function(v){l.remove(v)},programs:c,dispose:function(){l.dispose()}}}function nm(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function sm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function _u(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function bu(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,h,c,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:h,renderOrder:a.renderOrder,z:c,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=h,u.renderOrder=a.renderOrder,u.z=c,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,h,c,d){let u=s(a,o,l,h,c,d);l.transmission>0?i.push(u):l.transparent===!0?n.push(u):t.push(u)},unshift:function(a,o,l,h,c,d){let u=s(a,o,l,h,c,d);l.transmission>0?i.unshift(u):l.transparent===!0?n.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||sm),i.length>1&&i.sort(o||_u),n.length>1&&n.sort(o||_u)}}}function rm(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new bu,r.set(e,[n])):t>=i.length?(n=new bu,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function am(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new Ie};break;case"SpotLight":t={position:new E,direction:new E,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new E,halfWidth:new E,halfHeight:new E}}return r[e.id]=t,t}}}var om=0;function lm(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function hm(r){let e=new am,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new E);let n=new E,s=new _e,a=new _e;return{setup:function(o){let l=0,h=0,c=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,u=0,f=0,m=0,x=0,v=0,p=0,g=0,y=0,_=0,S=0;o.sort(lm);for(let R=0,P=o.length;R<P;R++){let D=o[R],G=D.color,N=D.intensity,L=D.distance,W=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)l+=G.r*N,h+=G.g*N,c+=G.b*N;else if(D.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(D.sh.coefficients[B],N);S++}else if(D.isDirectionalLight){let B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,q=t.get(D);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=D.shadow.matrix,v++}i.directional[d]=B,d++}else if(D.isSpotLight){let B=e.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(G).multiplyScalar(N),B.distance=L,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,i.spot[f]=B;let $=D.shadow;if(D.map&&(i.spotLightMap[y]=D.map,y++,$.updateMatrices(D),D.castShadow&&_++),i.spotLightMatrix[f]=$.matrix,D.castShadow){let q=t.get(D);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,i.spotShadow[f]=q,i.spotShadowMap[f]=W,g++}f++}else if(D.isRectAreaLight){let B=e.get(D);B.color.copy(G).multiplyScalar(N),B.halfWidth.set(.5*D.width,0,0),B.halfHeight.set(0,.5*D.height,0),i.rectArea[m]=B,m++}else if(D.isPointLight){let B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){let $=D.shadow,q=t.get(D);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,q.shadowCameraNear=$.camera.near,q.shadowCameraFar=$.camera.far,i.pointShadow[u]=q,i.pointShadowMap[u]=W,i.pointShadowMatrix[u]=D.shadow.matrix,p++}i.point[u]=B,u++}else if(D.isHemisphereLight){let B=e.get(D);B.skyColor.copy(D.color).multiplyScalar(N),B.groundColor.copy(D.groundColor).multiplyScalar(N),i.hemi[x]=B,x++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=c;let b=i.hash;b.directionalLength===d&&b.pointLength===u&&b.spotLength===f&&b.rectAreaLength===m&&b.hemiLength===x&&b.numDirectionalShadows===v&&b.numPointShadows===p&&b.numSpotShadows===g&&b.numSpotMaps===y&&b.numLightProbes===S||(i.directional.length=d,i.spot.length=f,i.rectArea.length=m,i.point.length=u,i.hemi.length=x,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=p,i.pointShadowMap.length=p,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=p,i.spotLightMatrix.length=g+y-_,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=S,b.directionalLength=d,b.pointLength=u,b.spotLength=f,b.rectAreaLength=m,b.hemiLength=x,b.numDirectionalShadows=v,b.numPointShadows=p,b.numSpotShadows=g,b.numSpotMaps=y,b.numLightProbes=S,i.version=om++)},setupView:function(o,l){let h=0,c=0,d=0,u=0,f=0,m=l.matrixWorldInverse;for(let x=0,v=o.length;x<v;x++){let p=o[x];if(p.isDirectionalLight){let g=i.directional[h];g.direction.setFromMatrixPosition(p.matrixWorld),n.setFromMatrixPosition(p.target.matrixWorld),g.direction.sub(n),g.direction.transformDirection(m),h++}else if(p.isSpotLight){let g=i.spot[d];g.position.setFromMatrixPosition(p.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(p.matrixWorld),n.setFromMatrixPosition(p.target.matrixWorld),g.direction.sub(n),g.direction.transformDirection(m),d++}else if(p.isRectAreaLight){let g=i.rectArea[u];g.position.setFromMatrixPosition(p.matrixWorld),g.position.applyMatrix4(m),a.identity(),s.copy(p.matrixWorld),s.premultiply(m),a.extractRotation(s),g.halfWidth.set(.5*p.width,0,0),g.halfHeight.set(0,.5*p.height,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),u++}else if(p.isPointLight){let g=i.point[c];g.position.setFromMatrixPosition(p.matrixWorld),g.position.applyMatrix4(m),c++}else if(p.isHemisphereLight){let g=i.hemi[f];g.direction.setFromMatrixPosition(p.matrixWorld),g.direction.transformDirection(m),f++}}},state:i}}function Mu(r){let e=new hm(r),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function cm(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),s;return n===void 0?(s=new Mu(r),e.set(t,[s])):i>=n.length?(s=new Mu(r),n.push(s)):s=n[i],s},dispose:function(){e=new WeakMap}}}var tr=class extends Un{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},th=class extends Un{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function um(r,e,t){let i=new an,n=new ne,s=new ne,a=new it,o=new tr({depthPacking:3201}),l=new th,h={},c=t.maxTextureSize,d={[jd]:1,[Dh]:0,[hn]:2},u=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new je;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ye(m,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;function g(b,R){let P=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Fi(n.x,n.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(R,null,P,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(R,null,P,f,x,null)}function y(b,R,P,D){let G=null,N=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)G=N;else if(G=P.isPointLight===!0?l:o,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let L=G.uuid,W=R.uuid,B=h[L];B===void 0&&(B={},h[L]=B);let $=B[W];$===void 0&&($=G.clone(),B[W]=$,R.addEventListener("dispose",S)),G=$}return G.visible=R.visible,G.wireframe=R.wireframe,G.side=D===3?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:d[R.side],G.alphaMap=R.alphaMap,G.alphaTest=R.alphaTest,G.map=R.map,G.clipShadows=R.clipShadows,G.clippingPlanes=R.clippingPlanes,G.clipIntersection=R.clipIntersection,G.displacementMap=R.displacementMap,G.displacementScale=R.displacementScale,G.displacementBias=R.displacementBias,G.wireframeLinewidth=R.wireframeLinewidth,G.linewidth=R.linewidth,P.isPointLight===!0&&G.isMeshDistanceMaterial===!0&&(r.properties.get(G).light=P),G}function _(b,R,P,D,G){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&G===3)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);let L=e.update(b),W=b.material;if(Array.isArray(W)){let B=L.groups;for(let $=0,q=B.length;$<q;$++){let ie=B[$],te=W[ie.materialIndex];if(te&&te.visible){let ge=y(b,te,D,G);b.onBeforeShadow(r,b,R,P,L,ge,ie),r.renderBufferDirect(P,null,L,ge,b,ie),b.onAfterShadow(r,b,R,P,L,ge,ie)}}}else if(W.visible){let B=y(b,W,D,G);b.onBeforeShadow(r,b,R,P,L,B,null),r.renderBufferDirect(P,null,L,B,b,null),b.onAfterShadow(r,b,R,P,L,B,null)}}let N=b.children;for(let L=0,W=N.length;L<W;L++)_(N[L],R,P,D,G)}function S(b){b.target.removeEventListener("dispose",S);for(let R in h){let P=h[R],D=b.target.uuid;D in P&&(P[D].dispose(),delete P[D])}}this.render=function(b,R,P){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;let D=r.getRenderTarget(),G=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),L=r.state;L.setBlending(0),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let W=p!==3&&this.type===3,B=p===3&&this.type!==3;for(let $=0,q=b.length;$<q;$++){let ie=b[$],te=ie.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;n.copy(te.mapSize);let ge=te.getFrameExtents();if(n.multiply(ge),s.copy(te.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/ge.x),n.x=s.x*ge.x,te.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/ge.y),n.y=s.y*ge.y,te.mapSize.y=s.y)),te.map===null||W===!0||B===!0){let ee=this.type!==3?{minFilter:bi,magFilter:bi}:{};te.map!==null&&te.map.dispose(),te.map=new Fi(n.x,n.y,ee),te.map.texture.name=ie.name+".shadowMap",te.camera.updateProjectionMatrix()}r.setRenderTarget(te.map),r.clear();let be=te.getViewportCount();for(let ee=0;ee<be;ee++){let re=te.getViewport(ee);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),L.viewport(a),te.updateMatrices(ie,ee),i=te.getFrustum(),_(R,P,te.camera,ie,this.type)}te.isPointLightShadow!==!0&&this.type===3&&g(te,P),te.needsUpdate=!1}p=this.type,v.needsUpdate=!1,r.setRenderTarget(D,G,N)}}var dm={[hp]:1,[up]:6,[pp]:7,[dp]:5,[cp]:0,[mp]:2,[gp]:4,[fp]:3};function pm(r,e){let t=new function(){let M=!1,I=new it,F=null,J=new it(0,0,0,0);return{setMask:function(k){F===k||M||(r.colorMask(k,k,k,k),F=k)},setLocked:function(k){M=k},setClear:function(k,Z,Y,Q,he){he===!0&&(k*=Q,Z*=Q,Y*=Q),I.set(k,Z,Y,Q),J.equals(I)===!1&&(r.clearColor(k,Z,Y,Q),J.copy(I))},reset:function(){M=!1,F=null,J.set(-1,0,0,0)}}},i=new function(){let M=!1,I=!1,F=null,J=null,k=null;return{setReversed:function(Z){if(I!==Z){let Y=e.get("EXT_clip_control");I?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT);let Q=k;k=null,this.setClear(Q)}I=Z},getReversed:function(){return I},setTest:function(Z){Z?fe(r.DEPTH_TEST):oe(r.DEPTH_TEST)},setMask:function(Z){F===Z||M||(r.depthMask(Z),F=Z)},setFunc:function(Z){if(I&&(Z=dm[Z]),J!==Z){switch(Z){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}J=Z}},setLocked:function(Z){M=Z},setClear:function(Z){k!==Z&&(I&&(Z=1-Z),r.clearDepth(Z),k=Z)},reset:function(){M=!1,F=null,J=null,k=null,I=!1}}},n=new function(){let M=!1,I=null,F=null,J=null,k=null,Z=null,Y=null,Q=null,he=null;return{setTest:function(le){M||(le?fe(r.STENCIL_TEST):oe(r.STENCIL_TEST))},setMask:function(le){I===le||M||(r.stencilMask(le),I=le)},setFunc:function(le,xe,Re){F===le&&J===xe&&k===Re||(r.stencilFunc(le,xe,Re),F=le,J=xe,k=Re)},setOp:function(le,xe,Re){Z===le&&Y===xe&&Q===Re||(r.stencilOp(le,xe,Re),Z=le,Y=xe,Q=Re)},setLocked:function(le){M=le},setClear:function(le){he!==le&&(r.clearStencil(le),he=le)},reset:function(){M=!1,I=null,F=null,J=null,k=null,Z=null,Y=null,Q=null,he=null}}},s=new WeakMap,a=new WeakMap,o={},l={},h=new WeakMap,c=[],d=null,u=!1,f=null,m=null,x=null,v=null,p=null,g=null,y=null,_=new Ie(0,0,0),S=0,b=!1,R=null,P=null,D=null,G=null,N=null,L=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,B=0,$=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec($)[1]),W=B>=1):$.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),W=B>=2);let q=null,ie={},te=r.getParameter(r.SCISSOR_BOX),ge=r.getParameter(r.VIEWPORT),be=new it().fromArray(te),ee=new it().fromArray(ge);function re(M,I,F,J){let k=new Uint8Array(4),Z=r.createTexture();r.bindTexture(M,Z),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Y=0;Y<F;Y++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(I,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,k):r.texImage2D(I+Y,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,k);return Z}let de={};function fe(M){o[M]!==!0&&(r.enable(M),o[M]=!0)}function oe(M){o[M]!==!1&&(r.disable(M),o[M]=!1)}de[r.TEXTURE_2D]=re(r.TEXTURE_2D,r.TEXTURE_2D,1),de[r.TEXTURE_CUBE_MAP]=re(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[r.TEXTURE_2D_ARRAY]=re(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),de[r.TEXTURE_3D]=re(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),fe(r.DEPTH_TEST),i.setFunc(3),z(!1),C(1),fe(r.CULL_FACE),O(0);let A={[Cn]:r.FUNC_ADD,[qd]:r.FUNC_SUBTRACT,[Yd]:r.FUNC_REVERSE_SUBTRACT};A[103]=r.MIN,A[104]=r.MAX;let T={[Zd]:r.ZERO,[Kd]:r.ONE,[Jd]:r.SRC_COLOR,[hl]:r.SRC_ALPHA,[sp]:r.SRC_ALPHA_SATURATE,[ip]:r.DST_COLOR,[ep]:r.DST_ALPHA,[Qd]:r.ONE_MINUS_SRC_COLOR,[cl]:r.ONE_MINUS_SRC_ALPHA,[np]:r.ONE_MINUS_DST_COLOR,[tp]:r.ONE_MINUS_DST_ALPHA,[rp]:r.CONSTANT_COLOR,[ap]:r.ONE_MINUS_CONSTANT_COLOR,[op]:r.CONSTANT_ALPHA,[lp]:r.ONE_MINUS_CONSTANT_ALPHA};function O(M,I,F,J,k,Z,Y,Q,he,le){if(M!==0){if(u===!1&&(fe(r.BLEND),u=!0),M===5)k=k||I,Z=Z||F,Y=Y||J,I===m&&k===p||(r.blendEquationSeparate(A[I],A[k]),m=I,p=k),F===x&&J===v&&Z===g&&Y===y||(r.blendFuncSeparate(T[F],T[J],T[Z],T[Y]),x=F,v=J,g=Z,y=Y),Q.equals(_)!==!1&&he===S||(r.blendColor(Q.r,Q.g,Q.b,he),_.copy(Q),S=he),f=M,b=!1;else if(M!==f||le!==b){if(m===Cn&&p===Cn||(r.blendEquation(r.FUNC_ADD),m=Cn,p=Cn),le)switch(M){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}x=null,v=null,g=null,y=null,_.set(0,0,0),S=0,f=M,b=le}}else u===!0&&(oe(r.BLEND),u=!1)}function z(M){R!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),R=M)}function C(M){M!==0?(fe(r.CULL_FACE),M!==P&&(M===1?r.cullFace(r.BACK):M===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):oe(r.CULL_FACE),P=M}function U(M,I,F){M?(fe(r.POLYGON_OFFSET_FILL),G===I&&N===F||(r.polygonOffset(I,F),G=I,N=F)):oe(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:fe,disable:oe,bindFramebuffer:function(M,I){return l[M]!==I&&(r.bindFramebuffer(M,I),l[M]=I,M===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=I),M===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(M,I){let F=c,J=!1;if(M){F=h.get(I),F===void 0&&(F=[],h.set(I,F));let k=M.textures;if(F.length!==k.length||F[0]!==r.COLOR_ATTACHMENT0){for(let Z=0,Y=k.length;Z<Y;Z++)F[Z]=r.COLOR_ATTACHMENT0+Z;F.length=k.length,J=!0}}else F[0]!==r.BACK&&(F[0]=r.BACK,J=!0);J&&r.drawBuffers(F)},useProgram:function(M){return d!==M&&(r.useProgram(M),d=M,!0)},setBlending:O,setMaterial:function(M,I){M.side===2?oe(r.CULL_FACE):fe(r.CULL_FACE);let F=M.side===1;I&&(F=!F),z(F),M.blending===1&&M.transparent===!1?O(0):O(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),i.setFunc(M.depthFunc),i.setTest(M.depthTest),i.setMask(M.depthWrite),t.setMask(M.colorWrite);let J=M.stencilWrite;n.setTest(J),J&&(n.setMask(M.stencilWriteMask),n.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),n.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),U(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?fe(r.SAMPLE_ALPHA_TO_COVERAGE):oe(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:z,setCullFace:C,setLineWidth:function(M){M!==D&&(W&&r.lineWidth(M),D=M)},setPolygonOffset:U,setScissorTest:function(M){M?fe(r.SCISSOR_TEST):oe(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+L-1),q!==M&&(r.activeTexture(M),q=M)},bindTexture:function(M,I,F){F===void 0&&(F=q===null?r.TEXTURE0+L-1:q);let J=ie[F];J===void 0&&(J={type:void 0,texture:void 0},ie[F]=J),J.type===M&&J.texture===I||(q!==F&&(r.activeTexture(F),q=F),r.bindTexture(M,I||de[M]),J.type=M,J.texture=I)},unbindTexture:function(){let M=ie[q];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,I){let F=a.get(I);F===void 0&&(F=new WeakMap,a.set(I,F));let J=F.get(M);J===void 0&&(J=r.getUniformBlockIndex(I,M.name),F.set(M,J))},uniformBlockBinding:function(M,I){let F=a.get(I).get(M);s.get(I)!==F&&(r.uniformBlockBinding(I,F,M.__bindingPointIndex),s.set(I,F))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){be.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),be.copy(M))},viewport:function(M){ee.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),ee.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},q=null,ie={},l={},h=new WeakMap,c=[],d=null,u=!1,f=null,m=null,x=null,v=null,p=null,g=null,y=null,_=new Ie(0,0,0),S=0,b=!1,R=null,P=null,D=null,G=null,N=null,be.set(0,0,r.canvas.width,r.canvas.height),ee.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function Su(r,e,t,i){let n=(function(s){switch(s){case nn:case Wu:return{byteLength:1,components:1};case Ks:case Xu:case mr:return{byteLength:2,components:1};case zh:case Oh:return{byteLength:2,components:4};case Ln:case Nh:case yi:return{byteLength:4,components:1};case $u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case ju:case Yu:return r*e;case Zu:return r*e*2;case kh:case Bh:return r*e/n.components*n.byteLength;case Ku:case Fh:return r*e*2/n.components*n.byteLength;case qu:return r*e*3/n.components*n.byteLength;case _i:case Hh:return r*e*4/n.components*n.byteLength;case na:case sa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ra:case aa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case gl:case xl:return Math.max(r,16)*Math.max(e,8)/4;case ml:case vl:return Math.max(r,8)*Math.max(e,8)/2;case yl:case _l:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case bl:case Ml:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Il:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case oa:case zl:case Ol:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ju:case kl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Bl:case Fl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fm(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new ne,c=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,T){return f?new OffscreenCanvas(A,T):Qs("canvas")}function x(A,T,O){let z=1,C=oe(A);if((C.width>O||C.height>O)&&(z=O/Math.max(C.width,C.height)),z<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let U=Math.floor(z*C.width),M=Math.floor(z*C.height);d===void 0&&(d=m(U,M));let I=T?m(U,M):d;return I.width=U,I.height=M,I.getContext("2d").drawImage(A,0,0,U,M),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+U+"x"+M+")."),I}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),A}return A}function v(A){return A.generateMipmaps}function p(A){r.generateMipmap(A)}function g(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(A,T,O,z,C=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let U=T;if(T===r.RED&&(O===r.FLOAT&&(U=r.R32F),O===r.HALF_FLOAT&&(U=r.R16F),O===r.UNSIGNED_BYTE&&(U=r.R8)),T===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(U=r.R8UI),O===r.UNSIGNED_SHORT&&(U=r.R16UI),O===r.UNSIGNED_INT&&(U=r.R32UI),O===r.BYTE&&(U=r.R8I),O===r.SHORT&&(U=r.R16I),O===r.INT&&(U=r.R32I)),T===r.RG&&(O===r.FLOAT&&(U=r.RG32F),O===r.HALF_FLOAT&&(U=r.RG16F),O===r.UNSIGNED_BYTE&&(U=r.RG8)),T===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(U=r.RG8UI),O===r.UNSIGNED_SHORT&&(U=r.RG16UI),O===r.UNSIGNED_INT&&(U=r.RG32UI),O===r.BYTE&&(U=r.RG8I),O===r.SHORT&&(U=r.RG16I),O===r.INT&&(U=r.RG32I)),T===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(U=r.RGB8UI),O===r.UNSIGNED_SHORT&&(U=r.RGB16UI),O===r.UNSIGNED_INT&&(U=r.RGB32UI),O===r.BYTE&&(U=r.RGB8I),O===r.SHORT&&(U=r.RGB16I),O===r.INT&&(U=r.RGB32I)),T===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(U=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(U=r.RGBA16UI),O===r.UNSIGNED_INT&&(U=r.RGBA32UI),O===r.BYTE&&(U=r.RGBA8I),O===r.SHORT&&(U=r.RGBA16I),O===r.INT&&(U=r.RGBA32I)),T===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(U=r.RGB9_E5),T===r.RGBA){let M=C?Fa:Ge.getTransfer(z);O===r.FLOAT&&(U=r.RGBA32F),O===r.HALF_FLOAT&&(U=r.RGBA16F),O===r.UNSIGNED_BYTE&&(U=M===Ze?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(U=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(U=r.RGB5_A1)}return U!==r.R16F&&U!==r.R32F&&U!==r.RG16F&&U!==r.RG32F&&U!==r.RGBA16F&&U!==r.RGBA32F||e.get("EXT_color_buffer_float"),U}function _(A,T){let O;return A?T===null||T===Ln||T===vs?O=r.DEPTH24_STENCIL8:T===yi?O=r.DEPTH32F_STENCIL8:T===Ks&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ln||T===vs?O=r.DEPTH_COMPONENT24:T===yi?O=r.DEPTH_COMPONENT32F:T===Ks&&(O=r.DEPTH_COMPONENT16),O}function S(A,T){return v(A)===!0||A.isFramebufferTexture&&A.minFilter!==bi&&A.minFilter!==Qt?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function b(A){let T=A.target;T.removeEventListener("dispose",b),(function(O){let z=i.get(O);if(z.__webglInit===void 0)return;let C=O.source,U=u.get(C);if(U){let M=U[z.__cacheKey];M.usedTimes--,M.usedTimes===0&&P(O),Object.keys(U).length===0&&u.delete(C)}i.remove(O)})(T),T.isVideoTexture&&c.delete(T)}function R(A){let T=A.target;T.removeEventListener("dispose",R),(function(O){let z=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(z.__webglFramebuffer[U]))for(let M=0;M<z.__webglFramebuffer[U].length;M++)r.deleteFramebuffer(z.__webglFramebuffer[U][M]);else r.deleteFramebuffer(z.__webglFramebuffer[U]);z.__webglDepthbuffer&&r.deleteRenderbuffer(z.__webglDepthbuffer[U])}else{if(Array.isArray(z.__webglFramebuffer))for(let U=0;U<z.__webglFramebuffer.length;U++)r.deleteFramebuffer(z.__webglFramebuffer[U]);else r.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&r.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&r.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let U=0;U<z.__webglColorRenderbuffer.length;U++)z.__webglColorRenderbuffer[U]&&r.deleteRenderbuffer(z.__webglColorRenderbuffer[U]);z.__webglDepthRenderbuffer&&r.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let C=O.textures;for(let U=0,M=C.length;U<M;U++){let I=i.get(C[U]);I.__webglTexture&&(r.deleteTexture(I.__webglTexture),a.memory.textures--),i.remove(C[U])}i.remove(O)})(T)}function P(A){let T=i.get(A);r.deleteTexture(T.__webglTexture);let O=A.source;delete u.get(O)[T.__cacheKey],a.memory.textures--}let D=0;function G(A,T){let O=i.get(A);if(A.isVideoTexture&&(function(z){let C=a.render.frame;c.get(z)!==C&&(c.set(z,C),z.update())})(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){let z=A.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(z.complete!==!1)return void q(O,A,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+T)}let N={[pl]:r.REPEAT,[Zs]:r.CLAMP_TO_EDGE,[fl]:r.MIRRORED_REPEAT},L={[bi]:r.NEAREST,[xp]:r.NEAREST_MIPMAP_NEAREST,[Ar]:r.NEAREST_MIPMAP_LINEAR,[Qt]:r.LINEAR,[Eo]:r.LINEAR_MIPMAP_NEAREST,[us]:r.LINEAR_MIPMAP_LINEAR},W={[yp]:r.NEVER,[Ep]:r.ALWAYS,[_p]:r.LESS,[Mp]:r.LEQUAL,[bp]:r.EQUAL,[Tp]:r.GEQUAL,[Sp]:r.GREATER,[wp]:r.NOTEQUAL};function B(A,T){if(T.type!==yi||e.has("OES_texture_float_linear")!==!1||T.magFilter!==Qt&&T.magFilter!==Eo&&T.magFilter!==Ar&&T.magFilter!==us&&T.minFilter!==Qt&&T.minFilter!==Eo&&T.minFilter!==Ar&&T.minFilter!==us||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,N[T.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,N[T.wrapT]),A!==r.TEXTURE_3D&&A!==r.TEXTURE_2D_ARRAY||r.texParameteri(A,r.TEXTURE_WRAP_R,N[T.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,L[T.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,L[T.minFilter]),T.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,W[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bi||T.minFilter!==Ar&&T.minFilter!==us||T.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function $(A,T){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",b));let z=T.source,C=u.get(z);C===void 0&&(C={},u.set(z,C));let U=(function(M){let I=[];return I.push(M.wrapS),I.push(M.wrapT),I.push(M.wrapR||0),I.push(M.magFilter),I.push(M.minFilter),I.push(M.anisotropy),I.push(M.internalFormat),I.push(M.format),I.push(M.type),I.push(M.generateMipmaps),I.push(M.premultiplyAlpha),I.push(M.flipY),I.push(M.unpackAlignment),I.push(M.colorSpace),I.join()})(T);if(U!==A.__cacheKey){C[U]===void 0&&(C[U]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),C[U].usedTimes++;let M=C[A.__cacheKey];M!==void 0&&(C[A.__cacheKey].usedTimes--,M.usedTimes===0&&P(T)),A.__cacheKey=U,A.__webglTexture=C[U].texture}return O}function q(A,T,O){let z=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(z=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(z=r.TEXTURE_3D);let C=$(A,T),U=T.source;t.bindTexture(z,A.__webglTexture,r.TEXTURE0+O);let M=i.get(U);if(U.version!==M.__version||C===!0){t.activeTexture(r.TEXTURE0+O);let I=Ge.getPrimaries(Ge.workingColorSpace),F=T.colorSpace===cs?null:Ge.getPrimaries(T.colorSpace),J=T.colorSpace===cs||I===F?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let k=x(T.image,!1,n.maxTextureSize);k=fe(T,k);let Z=s.convert(T.format,T.colorSpace),Y=s.convert(T.type),Q,he=y(T.internalFormat,Z,Y,T.colorSpace,T.isVideoTexture);B(z,T);let le=T.mipmaps,xe=T.isVideoTexture!==!0,Re=M.__version===void 0||C===!0,Xe=U.dataReady,Oe=S(T,k);if(T.isDepthTexture)he=_(T.format===xs,T.type),Re&&(xe?t.texStorage2D(r.TEXTURE_2D,1,he,k.width,k.height):t.texImage2D(r.TEXTURE_2D,0,he,k.width,k.height,0,Z,Y,null));else if(T.isDataTexture)if(le.length>0){xe&&Re&&t.texStorage2D(r.TEXTURE_2D,Oe,he,le[0].width,le[0].height);for(let ye=0,qe=le.length;ye<qe;ye++)Q=le[ye],xe?Xe&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,Q.width,Q.height,Z,Y,Q.data):t.texImage2D(r.TEXTURE_2D,ye,he,Q.width,Q.height,0,Z,Y,Q.data);T.generateMipmaps=!1}else xe?(Re&&t.texStorage2D(r.TEXTURE_2D,Oe,he,k.width,k.height),Xe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,k.width,k.height,Z,Y,k.data)):t.texImage2D(r.TEXTURE_2D,0,he,k.width,k.height,0,Z,Y,k.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xe&&Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Oe,he,le[0].width,le[0].height,k.depth);for(let ye=0,qe=le.length;ye<qe;ye++)if(Q=le[ye],T.format!==_i)if(Z!==null)if(xe){if(Xe)if(T.layerUpdates.size>0){let Qe=Su(Q.width,Q.height,T.format,T.type);for(let at of T.layerUpdates){let me=Q.data.subarray(at*Qe/Q.data.BYTES_PER_ELEMENT,(at+1)*Qe/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,at,Q.width,Q.height,1,Z,me)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,Q.width,Q.height,k.depth,Z,Q.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,he,Q.width,Q.height,k.depth,0,Q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Xe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,Q.width,Q.height,k.depth,Z,Y,Q.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,he,Q.width,Q.height,k.depth,0,Z,Y,Q.data)}else{xe&&Re&&t.texStorage2D(r.TEXTURE_2D,Oe,he,le[0].width,le[0].height);for(let ye=0,qe=le.length;ye<qe;ye++)Q=le[ye],T.format!==_i?Z!==null?xe?Xe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,Q.width,Q.height,Z,Q.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,he,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Xe&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,Q.width,Q.height,Z,Y,Q.data):t.texImage2D(r.TEXTURE_2D,ye,he,Q.width,Q.height,0,Z,Y,Q.data)}else if(T.isDataArrayTexture)if(xe){if(Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Oe,he,k.width,k.height,k.depth),Xe)if(T.layerUpdates.size>0){let ye=Su(k.width,k.height,T.format,T.type);for(let qe of T.layerUpdates){let Qe=k.data.subarray(qe*ye/k.data.BYTES_PER_ELEMENT,(qe+1)*ye/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,qe,k.width,k.height,1,Z,Y,Qe)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,Z,Y,k.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,he,k.width,k.height,k.depth,0,Z,Y,k.data);else if(T.isData3DTexture)xe?(Re&&t.texStorage3D(r.TEXTURE_3D,Oe,he,k.width,k.height,k.depth),Xe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,Z,Y,k.data)):t.texImage3D(r.TEXTURE_3D,0,he,k.width,k.height,k.depth,0,Z,Y,k.data);else if(T.isFramebufferTexture){if(Re)if(xe)t.texStorage2D(r.TEXTURE_2D,Oe,he,k.width,k.height);else{let ye=k.width,qe=k.height;for(let Qe=0;Qe<Oe;Qe++)t.texImage2D(r.TEXTURE_2D,Qe,he,ye,qe,0,Z,Y,null),ye>>=1,qe>>=1}}else if(le.length>0){if(xe&&Re){let ye=oe(le[0]);t.texStorage2D(r.TEXTURE_2D,Oe,he,ye.width,ye.height)}for(let ye=0,qe=le.length;ye<qe;ye++)Q=le[ye],xe?Xe&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,Z,Y,Q):t.texImage2D(r.TEXTURE_2D,ye,he,Z,Y,Q);T.generateMipmaps=!1}else if(xe){if(Re){let ye=oe(k);t.texStorage2D(r.TEXTURE_2D,Oe,he,ye.width,ye.height)}Xe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Z,Y,k)}else t.texImage2D(r.TEXTURE_2D,0,he,Z,Y,k);v(T)&&p(z),M.__version=U.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function ie(A,T,O,z,C,U){let M=s.convert(O.format,O.colorSpace),I=s.convert(O.type),F=y(O.internalFormat,M,I,O.colorSpace),J=i.get(T),k=i.get(O);if(k.__renderTarget=T,!J.__hasExternalTextures){let Z=Math.max(1,T.width>>U),Y=Math.max(1,T.height>>U);C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY?t.texImage3D(C,U,F,Z,Y,T.depth,0,M,I,null):t.texImage2D(C,U,F,Z,Y,0,M,I,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),de(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,z,C,k.__webglTexture,0,re(T)):(C===r.TEXTURE_2D||C>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&C<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,z,C,k.__webglTexture,U),t.bindFramebuffer(r.FRAMEBUFFER,null)}function te(A,T,O){if(r.bindRenderbuffer(r.RENDERBUFFER,A),T.depthBuffer){let z=T.depthTexture,C=z&&z.isDepthTexture?z.type:null,U=_(T.stencilBuffer,C),M=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,I=re(T);de(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,I,U,T.width,T.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,I,U,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,U,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,A)}else{let z=T.textures;for(let C=0;C<z.length;C++){let U=z[C],M=s.convert(U.format,U.colorSpace),I=s.convert(U.type),F=y(U.internalFormat,M,I,U.colorSpace),J=re(T);O&&de(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,J,F,T.width,T.height):de(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,J,F,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,F,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ge(A){let T=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let z=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),z){let C=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,z.removeEventListener("dispose",C)};z.addEventListener("dispose",C),T.__depthDisposeCallback=C}T.__boundDepthTexture=z}if(A.depthTexture&&!T.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");(function(z,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,z),!C.depthTexture||!C.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=i.get(C.depthTexture);U.__renderTarget=C,U.__webglTexture&&C.depthTexture.image.width===C.width&&C.depthTexture.image.height===C.height||(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),G(C.depthTexture,0);let M=U.__webglTexture,I=re(C);if(C.depthTexture.format===Js)de(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0);else{if(C.depthTexture.format!==xs)throw new Error("Unknown depthTexture format");de(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0)}})(T.__webglFramebuffer,A)}else if(O){T.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[z]),T.__webglDepthbuffer[z]===void 0)T.__webglDepthbuffer[z]=r.createRenderbuffer(),te(T.__webglDepthbuffer[z],A,!1);else{let C=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=T.__webglDepthbuffer[z];r.bindRenderbuffer(r.RENDERBUFFER,U),r.framebufferRenderbuffer(r.FRAMEBUFFER,C,r.RENDERBUFFER,U)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),te(T.__webglDepthbuffer,A,!1);else{let z=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,z,r.RENDERBUFFER,C)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let be=[],ee=[];function re(A){return Math.min(n.maxSamples,A.samples)}function de(A){let T=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(A,T){let O=A.colorSpace,z=A.format,C=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==cn&&O!==cs&&(Ge.getTransfer(O)===Ze?z===_i&&C===nn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),T}function oe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=function(){let A=D;return A>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+n.maxTextures),D+=1,A},this.resetTextureUnits=function(){D=0},this.setTexture2D=G,this.setTexture2DArray=function(A,T){let O=i.get(A);A.version>0&&O.__version!==A.version?q(O,A,T):t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+T)},this.setTexture3D=function(A,T){let O=i.get(A);A.version>0&&O.__version!==A.version?q(O,A,T):t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+T)},this.setTextureCube=function(A,T){let O=i.get(A);A.version>0&&O.__version!==A.version?(function(z,C,U){if(C.image.length!==6)return;let M=$(z,C),I=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+U);let F=i.get(I);if(I.version!==F.__version||M===!0){t.activeTexture(r.TEXTURE0+U);let J=Ge.getPrimaries(Ge.workingColorSpace),k=C.colorSpace===cs?null:Ge.getPrimaries(C.colorSpace),Z=C.colorSpace===cs||J===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let Y=C.isCompressedTexture||C.image[0].isCompressedTexture,Q=C.image[0]&&C.image[0].isDataTexture,he=[];for(let me=0;me<6;me++)he[me]=Y||Q?Q?C.image[me].image:C.image[me]:x(C.image[me],!0,n.maxCubemapSize),he[me]=fe(C,he[me]);let le=he[0],xe=s.convert(C.format,C.colorSpace),Re=s.convert(C.type),Xe=y(C.internalFormat,xe,Re,C.colorSpace),Oe=C.isVideoTexture!==!0,ye=F.__version===void 0||M===!0,qe=I.dataReady,Qe,at=S(C,le);if(B(r.TEXTURE_CUBE_MAP,C),Y){Oe&&ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,at,Xe,le.width,le.height);for(let me=0;me<6;me++){Qe=he[me].mipmaps;for(let Be=0;Be<Qe.length;Be++){let Je=Qe[Be];C.format!==_i?xe!==null?Oe?qe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,0,0,Je.width,Je.height,xe,Je.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,Xe,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,0,0,Je.width,Je.height,xe,Re,Je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,Xe,Je.width,Je.height,0,xe,Re,Je.data)}}}else{if(Qe=C.mipmaps,Oe&&ye){Qe.length>0&&at++;let me=oe(he[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,at,Xe,me.width,me.height)}for(let me=0;me<6;me++)if(Q){Oe?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,he[me].width,he[me].height,xe,Re,he[me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Xe,he[me].width,he[me].height,0,xe,Re,he[me].data);for(let Be=0;Be<Qe.length;Be++){let Je=Qe[Be].image[me].image;Oe?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,0,0,Je.width,Je.height,xe,Re,Je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,Xe,Je.width,Je.height,0,xe,Re,Je.data)}}else{Oe?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,xe,Re,he[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Xe,xe,Re,he[me]);for(let Be=0;Be<Qe.length;Be++){let Je=Qe[Be];Oe?qe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,0,0,xe,Re,Je.image[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,Xe,xe,Re,Je.image[me])}}}v(C)&&p(r.TEXTURE_CUBE_MAP),F.__version=I.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version})(O,A,T):t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+T)},this.rebindTextures=function(A,T,O){let z=i.get(A);T!==void 0&&ie(z.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&ge(A)},this.setupRenderTarget=function(A){let T=A.texture,O=i.get(A),z=i.get(T);A.addEventListener("dispose",R);let C=A.textures,U=A.isWebGLCubeRenderTarget===!0,M=C.length>1;if(M||(z.__webglTexture===void 0&&(z.__webglTexture=r.createTexture()),z.__version=T.version,a.memory.textures++),U){O.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer[I]=[];for(let F=0;F<T.mipmaps.length;F++)O.__webglFramebuffer[I][F]=r.createFramebuffer()}else O.__webglFramebuffer[I]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)O.__webglFramebuffer[I]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(M)for(let I=0,F=C.length;I<F;I++){let J=i.get(C[I]);J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&de(A)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let I=0;I<C.length;I++){let F=C[I];O.__webglColorRenderbuffer[I]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[I]);let J=s.convert(F.format,F.colorSpace),k=s.convert(F.type),Z=y(F.internalFormat,J,k,F.colorSpace,A.isXRRenderTarget===!0),Y=re(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,Z,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+I,r.RENDERBUFFER,O.__webglColorRenderbuffer[I])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),te(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(U){t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture),B(r.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0)for(let F=0;F<T.mipmaps.length;F++)ie(O.__webglFramebuffer[I][F],A,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,F);else ie(O.__webglFramebuffer[I],A,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);v(T)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(M){for(let I=0,F=C.length;I<F;I++){let J=C[I],k=i.get(J);t.bindTexture(r.TEXTURE_2D,k.__webglTexture),B(r.TEXTURE_2D,J),ie(O.__webglFramebuffer,A,J,r.COLOR_ATTACHMENT0+I,r.TEXTURE_2D,0),v(J)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let I=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(I,z.__webglTexture),B(I,T),T.mipmaps&&T.mipmaps.length>0)for(let F=0;F<T.mipmaps.length;F++)ie(O.__webglFramebuffer[F],A,T,r.COLOR_ATTACHMENT0,I,F);else ie(O.__webglFramebuffer,A,T,r.COLOR_ATTACHMENT0,I,0);v(T)&&p(I),t.unbindTexture()}A.depthBuffer&&ge(A)},this.updateRenderTargetMipmap=function(A){let T=A.textures;for(let O=0,z=T.length;O<z;O++){let C=T[O];if(v(C)){let U=g(A),M=i.get(C).__webglTexture;t.bindTexture(U,M),p(U),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(de(A)===!1){let T=A.textures,O=A.width,z=A.height,C=r.COLOR_BUFFER_BIT,U=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,M=i.get(A),I=T.length>1;if(I)for(let F=0;F<T.length;F++)t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,M.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglFramebuffer);for(let F=0;F<T.length;F++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(C|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(C|=r.STENCIL_BUFFER_BIT)),I){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,M.__webglColorRenderbuffer[F]);let J=i.get(T[F]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,J,0)}r.blitFramebuffer(0,0,O,z,0,0,O,z,C,r.NEAREST),l===!0&&(be.length=0,ee.length=0,be.push(r.COLOR_ATTACHMENT0+F),A.depthBuffer&&A.resolveDepthBuffer===!1&&(be.push(U),ee.push(U),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ee)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),I)for(let F=0;F<T.length;F++){t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,M.__webglColorRenderbuffer[F]);let J=i.get(T[F]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.TEXTURE_2D,J,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let T=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=de}function mm(r,e){return{convert:function(t,i=""){let n,s=Ge.getTransfer(i);if(t===nn)return r.UNSIGNED_BYTE;if(t===zh)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Oh)return r.UNSIGNED_SHORT_5_5_5_1;if(t===$u)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Wu)return r.BYTE;if(t===Xu)return r.SHORT;if(t===Ks)return r.UNSIGNED_SHORT;if(t===Nh)return r.INT;if(t===Ln)return r.UNSIGNED_INT;if(t===yi)return r.FLOAT;if(t===mr)return r.HALF_FLOAT;if(t===ju)return r.ALPHA;if(t===qu)return r.RGB;if(t===_i)return r.RGBA;if(t===Yu)return r.LUMINANCE;if(t===Zu)return r.LUMINANCE_ALPHA;if(t===Js)return r.DEPTH_COMPONENT;if(t===xs)return r.DEPTH_STENCIL;if(t===kh)return r.RED;if(t===Bh)return r.RED_INTEGER;if(t===Ku)return r.RG;if(t===Fh)return r.RG_INTEGER;if(t===Hh)return r.RGBA_INTEGER;if(t===na||t===sa||t===ra||t===aa)if(s===Ze){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===na)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===sa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===ra)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===aa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===na)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===sa)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===ra)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===aa)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===ml||t===gl||t===vl||t===xl){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===ml)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===gl)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===vl)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===xl)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===yl||t===_l||t===bl){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===yl||t===_l)return s===Ze?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===bl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===Ml||t===Sl||t===wl||t===Tl||t===El||t===Al||t===Rl||t===Cl||t===Pl||t===Il||t===Ll||t===Ul||t===Dl||t===Nl){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===Ml)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Sl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===wl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Tl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===El)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Al)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Rl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Cl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Pl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Il)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Ll)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Ul)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Dl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Nl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===oa||t===zl||t===Ol){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===oa)return s===Ze?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===zl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ol)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Ju||t===kl||t===Bl||t===Fl){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===oa)return n.COMPRESSED_RED_RGTC1_EXT;if(t===kl)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Bl)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Fl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===vs?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var ih=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},It=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let x of e.hand.values()){let v=t.getJointPose(x,i),p=this._getHandJoint(h,x);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,m=.005;h.inputState.pinching&&u>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new Wt;e.properties.get(n).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends sn{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,m=null,x=new nh,v=t.getContextAttributes(),p=null,g=null,y=[],_=[],S=new ne,b=null,R=new Vt;R.viewport=new it;let P=new Vt;P.viewport=new it;let D=[R,P],G=new ih,N=null,L=null;function W(ee){let re=_.indexOf(ee.inputSource);if(re===-1)return;let de=y[re];de!==void 0&&(de.update(ee.inputSource,ee.frame,h||a),de.dispatchEvent({type:ee.type,data:ee.inputSource}))}function B(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",$);for(let ee=0;ee<y.length;ee++){let re=_[ee];re!==null&&(_[ee]=null,y[ee].disconnect(re))}N=null,L=null,x.reset(),e.setRenderTarget(p),f=null,u=null,d=null,n=null,g=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}function $(ee){for(let re=0;re<ee.removed.length;re++){let de=ee.removed[re],fe=_.indexOf(de);fe>=0&&(_[fe]=null,y[fe].disconnect(de))}for(let re=0;re<ee.added.length;re++){let de=ee.added[re],fe=_.indexOf(de);if(fe===-1){for(let A=0;A<y.length;A++){if(A>=_.length){_.push(de),fe=A;break}if(_[A]===null){_[A]=de,fe=A;break}}if(fe===-1)break}let oe=y[fe];oe&&oe.connect(de)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let re=y[ee];return re===void 0&&(re=new js,y[ee]=re),re.getTargetRaySpace()},this.getControllerGrip=function(ee){let re=y[ee];return re===void 0&&(re=new js,y[ee]=re),re.getGripSpace()},this.getHand=function(ee){let re=y[ee];return re===void 0&&(re=new js,y[ee]=re),re.getHandSpace()},this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ee){h=ee},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(ee){if(n=ee,n!==null){if(p=e.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",B),n.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(S),n.renderState.layers===void 0){let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,re),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new Fi(f.framebufferWidth,f.framebufferHeight,{format:_i,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let re=null,de=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=v.stencil?xs:Js,de=v.stencil?vs:Ln);let oe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(oe),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),g=new Fi(u.textureWidth,u.textureHeight,{format:_i,type:nn,depthTexture:new ya(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),be.setContext(n),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};let q=new E,ie=new E;function te(ee,re){re===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(re.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(n===null)return;let re=ee.near,de=ee.far;x.texture!==null&&(x.depthNear>0&&(re=x.depthNear),x.depthFar>0&&(de=x.depthFar)),G.near=P.near=R.near=re,G.far=P.far=R.far=de,N===G.near&&L===G.far||(n.updateRenderState({depthNear:G.near,depthFar:G.far}),N=G.near,L=G.far),R.layers.mask=2|ee.layers.mask,P.layers.mask=4|ee.layers.mask,G.layers.mask=R.layers.mask|P.layers.mask;let fe=ee.parent,oe=G.cameras;te(G,fe);for(let A=0;A<oe.length;A++)te(oe[A],fe);oe.length===2?(function(A,T,O){q.setFromMatrixPosition(T.matrixWorld),ie.setFromMatrixPosition(O.matrixWorld);let z=q.distanceTo(ie),C=T.projectionMatrix.elements,U=O.projectionMatrix.elements,M=C[14]/(C[10]-1),I=C[14]/(C[10]+1),F=(C[9]+1)/C[5],J=(C[9]-1)/C[5],k=(C[8]-1)/C[0],Z=(U[8]+1)/U[0],Y=M*k,Q=M*Z,he=z/(-k+Z),le=he*-k;if(T.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(le),A.translateZ(he),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),C[10]===-1)A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let xe=M+he,Re=I+he,Xe=Y-le,Oe=Q+(z-le),ye=F*I/Re*xe,qe=J*I/Re*xe;A.projectionMatrix.makePerspective(Xe,Oe,ye,qe,xe,Re),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(G,R,P):G.projectionMatrix.copy(R.projectionMatrix),(function(A,T,O){O===null?A.matrix.copy(T.matrixWorld):(A.matrix.copy(O.matrixWorld),A.matrix.invert(),A.matrix.multiply(T.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*Vl*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(ee,G,fe)},this.getCamera=function(){return G},this.getFoveation=function(){if(u!==null||f!==null)return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(G)};let ge=null,be=new nd;be.setAnimationLoop((function(ee,re){if(c=re.getViewerPose(h||a),m=re,c!==null){let de=c.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let fe=!1;de.length!==G.cameras.length&&(G.cameras.length=0,fe=!0);for(let A=0;A<de.length;A++){let T=de[A],O=null;if(f!==null)O=f.getViewport(T);else{let C=d.getViewSubImage(u,T);O=C.viewport,A===0&&(e.setRenderTargetTextures(g,C.colorTexture,u.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(g))}let z=D[A];z===void 0&&(z=new Vt,z.layers.enable(A),z.viewport=new it,D[A]=z),z.matrix.fromArray(T.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(T.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(O.x,O.y,O.width,O.height),A===0&&(G.matrix.copy(z.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),fe===!0&&G.cameras.push(z)}let oe=n.enabledFeatures;if(oe&&oe.includes("depth-sensing")){let A=d.getDepthInformation(de[0]);A&&A.isValid&&A.texture&&x.init(e,A,n.renderState)}}for(let de=0;de<y.length;de++){let fe=_[de],oe=y[de];fe!==null&&oe!==void 0&&oe.update(fe,re,h||a)}ge&&ge(ee,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),m=null})),this.setAnimationLoop=function(ee){ge=ee},this.dispose=function(){}}},An=new wt,vm=new _e;function xm(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===1&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===1&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(n.envMap.value=o,An.copy(l),An.x*=-1,An.y*=-1,An.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),n.envMapRotation.value.setFromMatrix4(vm.makeRotationFromEuler(An)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,id(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(h,c){c.gradientMap&&(h.gradientMap.value=c.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(h,c){h.specular.value.copy(c.specular),h.shininess.value=Math.max(c.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(h,c){h.metalness.value=c.metalness,c.metalnessMap&&(h.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,h.metalnessMapTransform)),h.roughness.value=c.roughness,c.roughnessMap&&(h.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,h.roughnessMapTransform)),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(h,c,d){h.ior.value=c.ior,c.sheen>0&&(h.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),h.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(h.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,h.sheenColorMapTransform)),c.sheenRoughnessMap&&(h.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,h.sheenRoughnessMapTransform))),c.clearcoat>0&&(h.clearcoat.value=c.clearcoat,h.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(h.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,h.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(h.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===1&&h.clearcoatNormalScale.value.negate())),c.dispersion>0&&(h.dispersion.value=c.dispersion),c.iridescence>0&&(h.iridescence.value=c.iridescence,h.iridescenceIOR.value=c.iridescenceIOR,h.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(h.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,h.iridescenceMapTransform)),c.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),c.transmission>0&&(h.transmission.value=c.transmission,h.transmissionSamplerMap.value=d.texture,h.transmissionSamplerSize.value.set(d.width,d.height),c.transmissionMap&&(h.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,h.transmissionMapTransform)),h.thickness.value=c.thickness,c.thicknessMap&&(h.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=c.attenuationDistance,h.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(h.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(h.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=c.specularIntensity,h.specularColor.value.copy(c.specularColor),c.specularColorMap&&(h.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,h.specularColorMapTransform)),c.specularIntensityMap&&(h.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,h.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(h,c){c.matcap&&(h.matcap.value=c.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(h,c){let d=e.get(c).light;h.referencePosition.value.setFromMatrixPosition(d.matrixWorld),h.nearDistance.value=d.shadow.camera.near,h.farDistance.value=d.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(h,c){h.dashSize.value=c.dashSize,h.totalSize.value=c.dashSize+c.gapSize,h.scale.value=c.scale})(n,s)):s.isPointsMaterial?(function(h,c,d,u){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.size.value=c.size*d,h.scale.value=.5*u,c.map&&(h.map.value=c.map,t(c.map,h.uvTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.rotation.value=c.rotation,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function ym(r,e,t,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,f,m){let x=d.value,v=u+"_"+f;if(m[v]===void 0)return m[v]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let p=m[v];if(typeof x=="number"||typeof x=="boolean"){if(p!==x)return m[v]=x,!0}else if(p.equals(x)===!1)return p.copy(x),!0}return!1}function h(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function c(d){let u=d.target;u.removeEventListener("dispose",c);let f=a.indexOf(u.__bindingPointIndex);a.splice(f,1),r.deleteBuffer(n[u.id]),delete n[u.id],delete s[u.id]}return{bind:function(d,u){let f=u.program;i.uniformBlockBinding(d,f)},update:function(d,u){let f=n[d.id];f===void 0&&((function(v){let p=v.uniforms,g=0,y=16;for(let S=0,b=p.length;S<b;S++){let R=Array.isArray(p[S])?p[S]:[p[S]];for(let P=0,D=R.length;P<D;P++){let G=R[P],N=Array.isArray(G.value)?G.value:[G.value];for(let L=0,W=N.length;L<W;L++){let B=h(N[L]),$=g%y,q=$%B.boundary,ie=$+q;g+=q,ie!==0&&y-ie<B.storage&&(g+=y-ie),G.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=g,g+=B.storage}}}let _=g%y;_>0&&(g+=y-_),v.__size=g,v.__cache={}})(d),f=(function(v){let p=(function(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=p;let g=r.createBuffer(),y=v.__size,_=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,y,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,p,g),g})(d),n[d.id]=f,d.addEventListener("dispose",c));let m=u.program;i.updateUBOMapping(d,m);let x=e.render.frame;s[d.id]!==x&&((function(v){let p=n[v.id],g=v.uniforms,y=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,p);for(let _=0,S=g.length;_<S;_++){let b=Array.isArray(g[_])?g[_]:[g[_]];for(let R=0,P=b.length;R<P;R++){let D=b[R];if(l(D,_,R,y)===!0){let G=D.__offset,N=Array.isArray(D.value)?D.value:[D.value],L=0;for(let W=0;W<N.length;W++){let B=N[W],$=h(B);typeof B=="number"||typeof B=="boolean"?(D.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,G+L,D.__data)):B.isMatrix3?(D.__data[0]=B.elements[0],D.__data[1]=B.elements[1],D.__data[2]=B.elements[2],D.__data[3]=0,D.__data[4]=B.elements[3],D.__data[5]=B.elements[4],D.__data[6]=B.elements[5],D.__data[7]=0,D.__data[8]=B.elements[6],D.__data[9]=B.elements[7],D.__data[10]=B.elements[8],D.__data[11]=0):(B.toArray(D.__data,L),L+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,G,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=x)},dispose:function(){for(let d in n)r.deleteBuffer(n[d]);a=[],n={},s={}}}}var _a=class{constructor(e={}){let{canvas:t=Rp(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,f;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),v=null,p=null,g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ri,this.toneMapping=0,this.toneMappingExposure=1;let _=this,S=!1,b=0,R=0,P=null,D=-1,G=null,N=new it,L=new it,W=null,B=new Ie(0),$=0,q=t.width,ie=t.height,te=1,ge=null,be=null,ee=new it(0,0,q,ie),re=new it(0,0,q,ie),de=!1,fe=new an,oe=!1,A=!1,T=new _e,O=new _e,z=new E,C=new it,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},M=!1;function I(){return P===null?te:1}let F,J,k,Z,Y,Q,he,le,xe,Re,Xe,Oe,ye,qe,Qe,at,me,Be,Je,qn,wr,di,Ti,xn,H=i;function Ns(w,V){return t.getContext(w,V)}try{let w={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",pc,!1),t.addEventListener("webglcontextrestored",fc,!1),t.addEventListener("webglcontextcreationerror",mc,!1),H===null){let V="webgl2";if(H=Ns(V,w),H===null)throw Ns(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function dc(){F=new Qp(H),F.init(),di=new mm(H,F),J=new Yp(H,F,e,di),k=new pm(H,F),J.reverseDepthBuffer&&u&&k.buffers.depth.setReversed(!0),Z=new nf(H),Y=new nm,Q=new fm(H,F,k,Y,J,di,Z),he=new Kp(_),le=new Jp(_),xe=new Wp(H),Ti=new jp(H,xe),Re=new ef(H,xe,Z,Ti),Xe=new rf(H,Re,xe,Z),Je=new sf(H,J,Q),at=new Zp(Y),Oe=new im(_,he,le,F,J,Ti,at),ye=new xm(_,Y),qe=new rm,Qe=new cm(F),Be=new $p(_,he,le,k,Xe,f,l),me=new um(_,Xe,J),xn=new ym(H,Z,J,k),qn=new qp(H,F,Z),wr=new tf(H,F,Z),Z.programs=Oe.programs,_.capabilities=J,_.extensions=F,_.properties=Y,_.renderLists=qe,_.shadowMap=me,_.state=k,_.info=Z}dc();let bt=new sh(_,H);function pc(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function fc(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let w=Z.autoReset,V=me.enabled,j=me.autoUpdate,K=me.needsUpdate,X=me.type;dc(),Z.autoReset=w,me.enabled=V,me.autoUpdate=j,me.needsUpdate=K,me.type=X}function mc(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function gc(w){let V=w.target;V.removeEventListener("dispose",gc),(function(j){(function(K){let X=Y.get(K).programs;X!==void 0&&(X.forEach((function(se){Oe.releaseProgram(se)})),K.isShaderMaterial&&Oe.releaseShaderCache(K))})(j),Y.remove(j)})(V)}function vc(w,V,j){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,Er(w,V,j),w.side=0,w.needsUpdate=!0,Er(w,V,j),w.side=2):Er(w,V,j)}this.xr=bt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=F.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=F.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(w){w!==void 0&&(te=w,this.setSize(q,ie,!1))},this.getSize=function(w){return w.set(q,ie)},this.setSize=function(w,V,j=!0){bt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(q=w,ie=V,t.width=Math.floor(w*te),t.height=Math.floor(V*te),j===!0&&(t.style.width=w+"px",t.style.height=V+"px"),this.setViewport(0,0,w,V))},this.getDrawingBufferSize=function(w){return w.set(q*te,ie*te).floor()},this.setDrawingBufferSize=function(w,V,j){q=w,ie=V,te=j,t.width=Math.floor(w*j),t.height=Math.floor(V*j),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(N)},this.getViewport=function(w){return w.copy(ee)},this.setViewport=function(w,V,j,K){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,V,j,K),k.viewport(N.copy(ee).multiplyScalar(te).round())},this.getScissor=function(w){return w.copy(re)},this.setScissor=function(w,V,j,K){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,V,j,K),k.scissor(L.copy(re).multiplyScalar(te).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(w){k.setScissorTest(de=w)},this.setOpaqueSort=function(w){ge=w},this.setTransparentSort=function(w){be=w},this.getClearColor=function(w){return w.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(w=!0,V=!0,j=!0){let K=0;if(w){let X=!1;if(P!==null){let se=P.texture.format;X=se===Hh||se===Fh||se===Bh}if(X){let se=P.texture.type,ce=se===nn||se===Ln||se===Ks||se===vs||se===zh||se===Oh,ve=Be.getClearColor(),we=Be.getClearAlpha(),Le=ve.r,Ue=ve.g,Te=ve.b;ce?(m[0]=Le,m[1]=Ue,m[2]=Te,m[3]=we,H.clearBufferuiv(H.COLOR,0,m)):(x[0]=Le,x[1]=Ue,x[2]=Te,x[3]=we,H.clearBufferiv(H.COLOR,0,x))}else K|=H.COLOR_BUFFER_BIT}V&&(K|=H.DEPTH_BUFFER_BIT),j&&(K|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pc,!1),t.removeEventListener("webglcontextrestored",fc,!1),t.removeEventListener("webglcontextcreationerror",mc,!1),qe.dispose(),Qe.dispose(),Y.dispose(),he.dispose(),le.dispose(),Xe.dispose(),Ti.dispose(),xn.dispose(),Oe.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",xc),bt.removeEventListener("sessionend",yc),yn.stop()},this.renderBufferDirect=function(w,V,j,K,X,se){V===null&&(V=U);let ce=X.isMesh&&X.matrixWorld.determinant()<0,ve=(function(He,Ft,Ct,ze,Ce){Ft.isScene!==!0&&(Ft=U),Q.resetTextureUnits();let pi=Ft.fog,_o=ze.isMeshStandardMaterial?Ft.environment:null,zs=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:cn,Yn=(ze.isMeshStandardMaterial?le:he).get(ze.envMap||_o),bo=ze.vertexColors===!0&&!!Ct.attributes.color&&Ct.attributes.color.itemSize===4,Mo=!!Ct.attributes.tangent&&(!!ze.normalMap||ze.anisotropy>0),So=!!Ct.morphAttributes.position,$i=!!Ct.morphAttributes.normal,Wd=!!Ct.morphAttributes.color,Tc=0;ze.toneMapped&&(P!==null&&P.isXRRenderTarget!==!0||(Tc=_.toneMapping));let Ec=Ct.morphAttributes.position||Ct.morphAttributes.normal||Ct.morphAttributes.color,Xd=Ec!==void 0?Ec.length:0,Fe=Y.get(ze),$d=p.state.lights;if(oe===!0&&(A===!0||He!==G)){let ni=He===G&&ze.id===D;at.setState(ze,He,ni)}let fi=!1;ze.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==$d.state.version||Fe.outputColorSpace!==zs||Ce.isBatchedMesh&&Fe.batching===!1?fi=!0:Ce.isBatchedMesh||Fe.batching!==!0?Ce.isBatchedMesh&&Fe.batchingColor===!0&&Ce.colorTexture===null||Ce.isBatchedMesh&&Fe.batchingColor===!1&&Ce.colorTexture!==null||Ce.isInstancedMesh&&Fe.instancing===!1?fi=!0:Ce.isInstancedMesh||Fe.instancing!==!0?Ce.isSkinnedMesh&&Fe.skinning===!1?fi=!0:Ce.isSkinnedMesh||Fe.skinning!==!0?Ce.isInstancedMesh&&Fe.instancingColor===!0&&Ce.instanceColor===null||Ce.isInstancedMesh&&Fe.instancingColor===!1&&Ce.instanceColor!==null||Ce.isInstancedMesh&&Fe.instancingMorph===!0&&Ce.morphTexture===null||Ce.isInstancedMesh&&Fe.instancingMorph===!1&&Ce.morphTexture!==null||Fe.envMap!==Yn||ze.fog===!0&&Fe.fog!==pi?fi=!0:Fe.numClippingPlanes===void 0||Fe.numClippingPlanes===at.numPlanes&&Fe.numIntersection===at.numIntersection?(Fe.vertexAlphas!==bo||Fe.vertexTangents!==Mo||Fe.morphTargets!==So||Fe.morphNormals!==$i||Fe.morphColors!==Wd||Fe.toneMapping!==Tc||Fe.morphTargetsCount!==Xd)&&(fi=!0):fi=!0:fi=!0:fi=!0:fi=!0:(fi=!0,Fe.__version=ze.version);let _n=Fe.currentProgram;fi===!0&&(_n=Er(ze,Ft,Ce));let Ac=!1,Os=!1,wo=!1,ct=_n.getUniforms(),ji=Fe.uniforms;if(k.useProgram(_n.program)&&(Ac=!0,Os=!0,wo=!0),ze.id!==D&&(D=ze.id,Os=!0),Ac||G!==He){k.buffers.depth.getReversed()?(T.copy(He.projectionMatrix),(function(bn){let st=bn.elements;st[2]=.5*st[2]+.5*st[3],st[6]=.5*st[6]+.5*st[7],st[10]=.5*st[10]+.5*st[11],st[14]=.5*st[14]+.5*st[15]})(T),(function(bn){let st=bn.elements;st[11]===-1?(st[10]=-st[10]-1,st[14]=-st[14]):(st[10]=-st[10],st[14]=1-st[14])})(T),ct.setValue(H,"projectionMatrix",T)):ct.setValue(H,"projectionMatrix",He.projectionMatrix),ct.setValue(H,"viewMatrix",He.matrixWorldInverse);let ni=ct.map.cameraPosition;ni!==void 0&&ni.setValue(H,z.setFromMatrixPosition(He.matrixWorld)),J.logarithmicDepthBuffer&&ct.setValue(H,"logDepthBufFC",2/(Math.log(He.far+1)/Math.LN2)),(ze.isMeshPhongMaterial||ze.isMeshToonMaterial||ze.isMeshLambertMaterial||ze.isMeshBasicMaterial||ze.isMeshStandardMaterial||ze.isShaderMaterial)&&ct.setValue(H,"isOrthographic",He.isOrthographicCamera===!0),G!==He&&(G=He,Os=!0,wo=!0)}if(Ce.isSkinnedMesh){ct.setOptional(H,Ce,"bindMatrix"),ct.setOptional(H,Ce,"bindMatrixInverse");let ni=Ce.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),ct.setValue(H,"boneTexture",ni.boneTexture,Q))}Ce.isBatchedMesh&&(ct.setOptional(H,Ce,"batchingTexture"),ct.setValue(H,"batchingTexture",Ce._matricesTexture,Q),ct.setOptional(H,Ce,"batchingIdTexture"),ct.setValue(H,"batchingIdTexture",Ce._indirectTexture,Q),ct.setOptional(H,Ce,"batchingColorTexture"),Ce._colorsTexture!==null&&ct.setValue(H,"batchingColorTexture",Ce._colorsTexture,Q));let To=Ct.morphAttributes;To.position===void 0&&To.normal===void 0&&To.color===void 0||Je.update(Ce,Ct,_n),(Os||Fe.receiveShadow!==Ce.receiveShadow)&&(Fe.receiveShadow=Ce.receiveShadow,ct.setValue(H,"receiveShadow",Ce.receiveShadow)),ze.isMeshGouraudMaterial&&ze.envMap!==null&&(ji.envMap.value=Yn,ji.flipEnvMap.value=Yn.isCubeTexture&&Yn.isRenderTargetTexture===!1?-1:1),ze.isMeshStandardMaterial&&ze.envMap===null&&Ft.environment!==null&&(ji.envMapIntensity.value=Ft.environmentIntensity),Os&&(ct.setValue(H,"toneMappingExposure",_.toneMappingExposure),Fe.needsLights&&(mi=wo,(Ei=ji).ambientLightColor.needsUpdate=mi,Ei.lightProbe.needsUpdate=mi,Ei.directionalLights.needsUpdate=mi,Ei.directionalLightShadows.needsUpdate=mi,Ei.pointLights.needsUpdate=mi,Ei.pointLightShadows.needsUpdate=mi,Ei.spotLights.needsUpdate=mi,Ei.spotLightShadows.needsUpdate=mi,Ei.rectAreaLights.needsUpdate=mi,Ei.hemisphereLights.needsUpdate=mi),pi&&ze.fog===!0&&ye.refreshFogUniforms(ji,pi),ye.refreshMaterialUniforms(ji,ze,te,ie,p.state.transmissionRenderTarget[He.id]),fs.upload(H,Sc(Fe),ji,Q));var Ei,mi;if(ze.isShaderMaterial&&ze.uniformsNeedUpdate===!0&&(fs.upload(H,Sc(Fe),ji,Q),ze.uniformsNeedUpdate=!1),ze.isSpriteMaterial&&ct.setValue(H,"center",Ce.center),ct.setValue(H,"modelViewMatrix",Ce.modelViewMatrix),ct.setValue(H,"normalMatrix",Ce.normalMatrix),ct.setValue(H,"modelMatrix",Ce.matrixWorld),ze.isShaderMaterial||ze.isRawShaderMaterial){let ni=ze.uniformsGroups;for(let bn=0,st=ni.length;bn<st;bn++){let Rc=ni[bn];xn.update(Rc,_n),xn.bind(Rc,_n)}}return _n})(w,V,j,K,X);k.setMaterial(K,ce);let we=j.index,Le=1;if(K.wireframe===!0){if(we=Re.getWireframeAttribute(j),we===void 0)return;Le=2}let Ue=j.drawRange,Te=j.attributes.position,ke=Ue.start*Le,lt=(Ue.start+Ue.count)*Le;se!==null&&(ke=Math.max(ke,se.start*Le),lt=Math.min(lt,(se.start+se.count)*Le)),we!==null?(ke=Math.max(ke,0),lt=Math.min(lt,we.count)):Te!=null&&(ke=Math.max(ke,0),lt=Math.min(lt,Te.count));let et=lt-ke;if(et<0||et===1/0)return;let ft;Ti.setup(X,K,ve,j,we);let tt=qn;if(we!==null&&(ft=xe.get(we),tt=wr,tt.setIndex(ft)),X.isMesh)K.wireframe===!0?(k.setLineWidth(K.wireframeLinewidth*I()),tt.setMode(H.LINES)):tt.setMode(H.TRIANGLES);else if(X.isLine){let He=K.linewidth;He===void 0&&(He=1),k.setLineWidth(He*I()),X.isLineSegments?tt.setMode(H.LINES):X.isLineLoop?tt.setMode(H.LINE_LOOP):tt.setMode(H.LINE_STRIP)}else X.isPoints?tt.setMode(H.POINTS):X.isSprite&&tt.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)tt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))tt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let He=X._multiDrawStarts,Ft=X._multiDrawCounts,Ct=X._multiDrawCount,ze=we?xe.get(we).bytesPerElement:1,Ce=Y.get(K).currentProgram.getUniforms();for(let pi=0;pi<Ct;pi++)Ce.setValue(H,"_gl_DrawID",pi),tt.render(He[pi]/ze,Ft[pi])}else if(X.isInstancedMesh)tt.renderInstances(ke,et,X.count);else if(j.isInstancedBufferGeometry){let He=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ft=Math.min(j.instanceCount,He);tt.renderInstances(ke,et,Ft)}else tt.render(ke,et)},this.compile=function(w,V,j=null){j===null&&(j=w),p=Qe.get(j),p.init(V),y.push(p),j.traverseVisible((function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))})),w!==j&&w.traverseVisible((function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))})),p.setupLights();let K=new Set;return w.traverse((function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let se=X.material;if(se)if(Array.isArray(se))for(let ce=0;ce<se.length;ce++){let ve=se[ce];vc(ve,j,X),K.add(ve)}else vc(se,j,X),K.add(se)})),y.pop(),p=null,K},this.compileAsync=function(w,V,j=null){let K=this.compile(w,V,j);return new Promise((X=>{function se(){K.forEach((function(ce){Y.get(ce).currentProgram.isReady()&&K.delete(ce)})),K.size!==0?setTimeout(se,10):X(w)}F.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)}))};let xo=null;function xc(){yn.stop()}function yc(){yn.start()}let yn=new nd;function yo(w,V,j,K){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||fe.intersectsSprite(w)){K&&C.setFromMatrixPosition(w.matrixWorld).applyMatrix4(O);let se=Xe.update(w),ce=w.material;ce.visible&&v.push(w,se,ce,j,C.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||fe.intersectsObject(w))){let se=Xe.update(w),ce=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),C.copy(w.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),C.copy(se.boundingSphere.center)),C.applyMatrix4(w.matrixWorld).applyMatrix4(O)),Array.isArray(ce)){let ve=se.groups;for(let we=0,Le=ve.length;we<Le;we++){let Ue=ve[we],Te=ce[Ue.materialIndex];Te&&Te.visible&&v.push(w,se,Te,j,C.z,Ue)}}else ce.visible&&v.push(w,se,ce,j,C.z,null)}}let X=w.children;for(let se=0,ce=X.length;se<ce;se++)yo(X[se],V,j,K)}function _c(w,V,j,K){let X=w.opaque,se=w.transmissive,ce=w.transparent;p.setupLightsView(j),oe===!0&&at.setGlobalState(_.clippingPlanes,j),K&&k.viewport(N.copy(K)),X.length>0&&Tr(X,V,j),se.length>0&&Tr(se,V,j),ce.length>0&&Tr(ce,V,j),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function bc(w,V,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Fi(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?mr:nn,minFilter:us,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));let X=p.state.transmissionRenderTarget[K.id],se=K.viewport||N;X.setSize(se.z,se.w);let ce=_.getRenderTarget();_.setRenderTarget(X),_.getClearColor(B),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),M&&Be.render(j);let ve=_.toneMapping;_.toneMapping=0;let we=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),oe===!0&&at.setGlobalState(_.clippingPlanes,K),Tr(w,j,K),Q.updateMultisampleRenderTarget(X),Q.updateRenderTargetMipmap(X),F.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Ue=0,Te=V.length;Ue<Te;Ue++){let ke=V[Ue],lt=ke.object,et=ke.geometry,ft=ke.material,tt=ke.group;if(ft.side===2&&lt.layers.test(K.layers)){let He=ft.side;ft.side=1,ft.needsUpdate=!0,Mc(lt,j,K,et,ft,tt),ft.side=He,ft.needsUpdate=!0,Le=!0}}Le===!0&&(Q.updateMultisampleRenderTarget(X),Q.updateRenderTargetMipmap(X))}_.setRenderTarget(ce),_.setClearColor(B,$),we!==void 0&&(K.viewport=we),_.toneMapping=ve}function Tr(w,V,j){let K=V.isScene===!0?V.overrideMaterial:null;for(let X=0,se=w.length;X<se;X++){let ce=w[X],ve=ce.object,we=ce.geometry,Le=K===null?ce.material:K,Ue=ce.group;ve.layers.test(j.layers)&&Mc(ve,V,j,we,Le,Ue)}}function Mc(w,V,j,K,X,se){w.onBeforeRender(_,V,j,K,X,se),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(_,V,j,K,w,se),X.transparent===!0&&X.side===2&&X.forceSinglePass===!1?(X.side=1,X.needsUpdate=!0,_.renderBufferDirect(j,V,K,X,w,se),X.side=0,X.needsUpdate=!0,_.renderBufferDirect(j,V,K,X,w,se),X.side=2):_.renderBufferDirect(j,V,K,X,w,se),w.onAfterRender(_,V,j,K,X,se)}function Er(w,V,j){V.isScene!==!0&&(V=U);let K=Y.get(w),X=p.state.lights,se=p.state.shadowsArray,ce=X.state.version,ve=Oe.getParameters(w,X.state,se,V,j),we=Oe.getProgramCacheKey(ve),Le=K.programs;K.environment=w.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(w.isMeshStandardMaterial?le:he).get(w.envMap||K.environment),K.envMapRotation=K.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,Le===void 0&&(w.addEventListener("dispose",gc),Le=new Map,K.programs=Le);let Ue=Le.get(we);if(Ue!==void 0){if(K.currentProgram===Ue&&K.lightsStateVersion===ce)return wc(w,ve),Ue}else ve.uniforms=Oe.getUniforms(w),w.onBeforeCompile(ve,_),Ue=Oe.acquireProgram(ve,we),Le.set(we,Ue),K.uniforms=ve.uniforms;let Te=K.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Te.clippingPlanes=at.uniform),wc(w,ve),K.needsLights=(function(ke){return ke.isMeshLambertMaterial||ke.isMeshToonMaterial||ke.isMeshPhongMaterial||ke.isMeshStandardMaterial||ke.isShadowMaterial||ke.isShaderMaterial&&ke.lights===!0})(w),K.lightsStateVersion=ce,K.needsLights&&(Te.ambientLightColor.value=X.state.ambient,Te.lightProbe.value=X.state.probe,Te.directionalLights.value=X.state.directional,Te.directionalLightShadows.value=X.state.directionalShadow,Te.spotLights.value=X.state.spot,Te.spotLightShadows.value=X.state.spotShadow,Te.rectAreaLights.value=X.state.rectArea,Te.ltc_1.value=X.state.rectAreaLTC1,Te.ltc_2.value=X.state.rectAreaLTC2,Te.pointLights.value=X.state.point,Te.pointLightShadows.value=X.state.pointShadow,Te.hemisphereLights.value=X.state.hemi,Te.directionalShadowMap.value=X.state.directionalShadowMap,Te.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Te.spotShadowMap.value=X.state.spotShadowMap,Te.spotLightMatrix.value=X.state.spotLightMatrix,Te.spotLightMap.value=X.state.spotLightMap,Te.pointShadowMap.value=X.state.pointShadowMap,Te.pointShadowMatrix.value=X.state.pointShadowMatrix),K.currentProgram=Ue,K.uniformsList=null,Ue}function Sc(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=fs.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function wc(w,V){let j=Y.get(w);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}yn.setAnimationLoop((function(w){xo&&xo(w)})),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(w){xo=w,bt.setAnimationLoop(w),w===null?yn.stop():yn.start()},bt.addEventListener("sessionstart",xc),bt.addEventListener("sessionend",yc),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(S===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(V),V=bt.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,V,P),p=Qe.get(w,y.length),p.init(V),y.push(p),O.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),fe.setFromProjectionMatrix(O),A=this.localClippingEnabled,oe=at.init(this.clippingPlanes,A),v=qe.get(w,g.length),v.init(),g.push(v),bt.enabled===!0&&bt.isPresenting===!0){let se=_.xr.getDepthSensingMesh();se!==null&&yo(se,V,-1/0,_.sortObjects)}yo(w,V,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(ge,be),M=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,M&&Be.addToRenderList(v,w),this.info.render.frame++,oe===!0&&at.beginShadows();let j=p.state.shadowsArray;me.render(j,w,V),oe===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=v.opaque,X=v.transmissive;if(p.setupLights(),V.isArrayCamera){let se=V.cameras;if(X.length>0)for(let ce=0,ve=se.length;ce<ve;ce++)bc(K,X,w,se[ce]);M&&Be.render(w);for(let ce=0,ve=se.length;ce<ve;ce++){let we=se[ce];_c(v,w,we,we.viewport)}}else X.length>0&&bc(K,X,w,V),M&&Be.render(w),_c(v,w,V);P!==null&&(Q.updateMultisampleRenderTarget(P),Q.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,V),Ti.resetDefaultState(),D=-1,G=null,y.pop(),y.length>0?(p=y[y.length-1],oe===!0&&at.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,g.pop(),v=g.length>0?g[g.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,V,j){Y.get(w.texture).__webglTexture=V,Y.get(w.depthTexture).__webglTexture=j;let K=Y.get(w);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||F.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,V){let j=Y.get(w);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(w,V=0,j=0){P=w,b=V,R=j;let K=!0,X=null,se=!1,ce=!1;if(w){let ve=Y.get(w);if(ve.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(H.FRAMEBUFFER,null),K=!1;else if(ve.__webglFramebuffer===void 0)Q.setupRenderTarget(w);else if(ve.__hasExternalTextures)Q.rebindTextures(w,Y.get(w.texture).__webglTexture,Y.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ue=w.depthTexture;if(ve.__boundDepthTexture!==Ue){if(Ue!==null&&Y.has(Ue)&&(w.width!==Ue.image.width||w.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(w)}}let we=w.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ce=!0);let Le=Y.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(X=Array.isArray(Le[V])?Le[V][j]:Le[V],se=!0):X=w.samples>0&&Q.useMultisampledRTT(w)===!1?Y.get(w).__webglMultisampledFramebuffer:Array.isArray(Le)?Le[j]:Le,N.copy(w.viewport),L.copy(w.scissor),W=w.scissorTest}else N.copy(ee).multiplyScalar(te).floor(),L.copy(re).multiplyScalar(te).floor(),W=de;if(k.bindFramebuffer(H.FRAMEBUFFER,X)&&K&&k.drawBuffers(w,X),k.viewport(N),k.scissor(L),k.setScissorTest(W),se){let ve=Y.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,ve.__webglTexture,j)}else if(ce){let ve=Y.get(w.texture),we=V||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,ve.__webglTexture,j||0,we)}D=-1},this.readRenderTargetPixels=function(w,V,j,K,X,se,ce){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ce!==void 0&&(ve=ve[ce]),ve){k.bindFramebuffer(H.FRAMEBUFFER,ve);try{let we=w.texture,Le=we.format,Ue=we.type;if(!J.textureFormatReadable(Le))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ue))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");V>=0&&V<=w.width-K&&j>=0&&j<=w.height-X&&H.readPixels(V,j,K,X,di.convert(Le),di.convert(Ue),se)}finally{let we=P!==null?Y.get(P).__webglFramebuffer:null;k.bindFramebuffer(H.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(w,V,j,K,X,se,ce){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ce!==void 0&&(ve=ve[ce]),ve){let we=w.texture,Le=we.format,Ue=we.type;if(!J.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=w.width-K&&j>=0&&j<=w.height-X){k.bindFramebuffer(H.FRAMEBUFFER,ve);let Te=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Te),H.bufferData(H.PIXEL_PACK_BUFFER,se.byteLength,H.STREAM_READ),H.readPixels(V,j,K,X,di.convert(Le),di.convert(Ue),0);let ke=P!==null?Y.get(P).__webglFramebuffer:null;k.bindFramebuffer(H.FRAMEBUFFER,ke);let lt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await(function(et,ft,tt){return new Promise((function(He,Ft){setTimeout((function Ct(){switch(et.clientWaitSync(ft,et.SYNC_FLUSH_COMMANDS_BIT,0)){case et.WAIT_FAILED:Ft();break;case et.TIMEOUT_EXPIRED:setTimeout(Ct,tt);break;default:He()}}),tt)}))})(H,lt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Te),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,se),H.deleteBuffer(Te),H.deleteSync(lt),se}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,V=null,j=0){w.isTexture!==!0&&($s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1]);let K=Math.pow(2,-j),X=Math.floor(w.image.width*K),se=Math.floor(w.image.height*K),ce=V!==null?V.x:0,ve=V!==null?V.y:0;Q.setTexture2D(w,0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,ce,ve,X,se),k.unbindTexture()},this.copyTextureToTexture=function(w,V,j=null,K=null,X=0){let se,ce,ve,we,Le,Ue,Te,ke,lt;w.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,w=arguments[1],V=arguments[2],X=arguments[3]||0,j=null);let et=w.isCompressedTexture?w.mipmaps[X]:w.image;j!==null?(se=j.max.x-j.min.x,ce=j.max.y-j.min.y,ve=j.isBox3?j.max.z-j.min.z:1,we=j.min.x,Le=j.min.y,Ue=j.isBox3?j.min.z:0):(se=et.width,ce=et.height,ve=et.depth||1,we=0,Le=0,Ue=0),K!==null?(Te=K.x,ke=K.y,lt=K.z):(Te=0,ke=0,lt=0);let ft=di.convert(V.format),tt=di.convert(V.type),He;V.isData3DTexture?(Q.setTexture3D(V,0),He=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Q.setTexture2DArray(V,0),He=H.TEXTURE_2D_ARRAY):(Q.setTexture2D(V,0),He=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let Ft=H.getParameter(H.UNPACK_ROW_LENGTH),Ct=H.getParameter(H.UNPACK_IMAGE_HEIGHT),ze=H.getParameter(H.UNPACK_SKIP_PIXELS),Ce=H.getParameter(H.UNPACK_SKIP_ROWS),pi=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,et.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,et.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,we),H.pixelStorei(H.UNPACK_SKIP_ROWS,Le),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ue);let _o=w.isDataArrayTexture||w.isData3DTexture,zs=V.isDataArrayTexture||V.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Yn=Y.get(w),bo=Y.get(V),Mo=Y.get(Yn.__renderTarget),So=Y.get(bo.__renderTarget);k.bindFramebuffer(H.READ_FRAMEBUFFER,Mo.__webglFramebuffer),k.bindFramebuffer(H.DRAW_FRAMEBUFFER,So.__webglFramebuffer);for(let $i=0;$i<ve;$i++)_o&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Y.get(w).__webglTexture,X,Ue+$i),w.isDepthTexture?(zs&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Y.get(V).__webglTexture,X,lt+$i),H.blitFramebuffer(we,Le,se,ce,Te,ke,se,ce,H.DEPTH_BUFFER_BIT,H.NEAREST)):zs?H.copyTexSubImage3D(He,X,Te,ke,lt+$i,we,Le,se,ce):H.copyTexSubImage2D(He,X,Te,ke,lt+$i,we,Le,se,ce);k.bindFramebuffer(H.READ_FRAMEBUFFER,null),k.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else zs?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(He,X,Te,ke,lt,se,ce,ve,ft,tt,et.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(He,X,Te,ke,lt,se,ce,ve,ft,et.data):H.texSubImage3D(He,X,Te,ke,lt,se,ce,ve,ft,tt,et):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,X,Te,ke,se,ce,ft,tt,et.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,X,Te,ke,et.width,et.height,ft,et.data):H.texSubImage2D(H.TEXTURE_2D,X,Te,ke,se,ce,ft,tt,et);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ft),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ct),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ze),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ce),H.pixelStorei(H.UNPACK_SKIP_IMAGES,pi),X===0&&V.generateMipmaps&&H.generateMipmap(He),k.unbindTexture()},this.copyTextureToTexture3D=function(w,V,j=null,K=null,X=0){return w.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,K=arguments[1]||null,w=arguments[2],V=arguments[3],X=arguments[4]||0),$s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,V,j,K,X)},this.initRenderTarget=function(w){Y.get(w).__webglFramebuffer===void 0&&Q.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Q.setTextureCube(w,0):w.isData3DTexture?Q.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Q.setTexture2DArray(w,0):Q.setTexture2D(w,0),k.unbindTexture()},this.resetState=function(){b=0,R=0,P=null,k.reset(),Ti.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}};var ba=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wt,this.environmentIntensity=1,this.environmentRotation=new wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gl,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ht=new E,Ms=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ke(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ri(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array),n=Ke(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new Ve(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var pg=new E,fg=new E,mg=new E,gg=new ne,vg=new ne,xg=new _e,yg=new E,_g=new E,bg=new E,Mg=new ne,Sg=new ne,wg=new ne;var Tg=new E,Eg=new E;var wu=new E,Tu=new it,Eu=new it,_m=new E,Au=new _e,qr=new E,tl=new St,Ru=new _e,il=new _s,Ma=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cc,this.bindMatrix=new _e,this.bindMatrixInverse=new _e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,qr),this.boundingBox.expandByPoint(qr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new St),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,qr),this.boundingSphere.expandByPoint(qr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(n),e.ray.intersectsSphere(tl)!==!1&&(Ru.copy(n).invert(),il.copy(e.ray).applyMatrix4(Ru),this.boundingBox!==null&&il.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,il)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;Tu.fromBufferAttribute(n.attributes.skinIndex,e),Eu.fromBufferAttribute(n.attributes.skinWeight,e),wu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Eu.getComponent(s);if(a!==0){let o=Tu.getComponent(s);Au.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(_m.copy(wu).applyMatrix4(Au),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},nr=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sa=class extends Wt{constructor(e=null,t=1,i=1,n,s,a,o,l,h=1003,c=1003,d,u){super(null,a,o,l,h,c,n,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cu=new _e,bm=new _e,wa=class r{constructor(e=[],t=[]){this.uuid=Ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new _e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new _e;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:bm;Cu.multiplyMatrices(o,t[s]),Cu.toArray(i,16*s)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Sa(t,e,e,_i,yi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let s=e.bones[i],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new nr),this.bones.push(a),this.boneInverses.push(new _e().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},ei=class extends Ve{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new _e,Pu=new _e,Yr=[],Iu=new qt,Mm=new _e,Ws=new Ye,Xs=new St,on=class extends Ye{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Mm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hs),Iu.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(Iu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new St),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hs),Xs.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(i),e.ray.intersectsSphere(Xs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,hs),Pu.multiplyMatrices(i,hs),Ws.matrixWorld=Pu,Ws.raycast(e,Yr);for(let a=0,o=Yr.length;a<o;a++){let l=Yr[a];l.instanceId=s,l.object=this,t.push(l)}Yr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sa(new Float32Array(n*this.count),n,this.count,kh,yi));let s=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var rh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},Ag=new _e,Rg=new Ie(1,1,1),Cg=new an,Pg=new qt,Ig=new St,Lg=new E,Ug=new E,Dg=new E,Ng=new rh,zg=new Ye;var Og=new E,kg=new E,Bg=new _e,Fg=new _s,Hg=new St,Gg=new E,Vg=new E;var Wg=new E,Xg=new E;var $g=new _e,jg=new _s,qg=new St,Yg=new E;var Dn=class extends Wt{constructor(e,t,i,n,s,a,o,l,h){super(e,t,i,n,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,h=s-1;for(;l<=h;)if(n=Math.floor(l+(h-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){h=n;break}h=n-1}if(n=h,i[n]===a)return n/(s-1);let c=i[n];return(n+(a-c)/(i[n+1]-c))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new ne:new E);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new E,n=[],s=[],a=[],o=new E,l=new _e;for(let f=0;f<=e;f++){let m=f/e;n[f]=this.getTangentAt(m,new E)}s[0]=new E,a[0]=new E;let h=Number.MAX_VALUE,c=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Pt(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(n[f],s[f])}if(t===!0){let f=Math.acos(Pt(s[0].dot(s[e]),-1,1));f/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sr=class extends oi{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let i=t,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=h-this.aY;l=u*c-f*d+this.aX,h=u*d+f*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ah=class extends sr{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vh(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){n(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,c,d){let u=(a-s)/h-(o-s)/(h+c)+(o-a)/c,f=(o-a)/c-(l-a)/(c+d)+(l-o)/d;u*=c,f*=c,n(a,o,u,f)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var Zr=new E,nl=new Vh,sl=new Vh,rl=new Vh,rr=class extends oi{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new E){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,h=Math.floor(a),c=a-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/s)+1)*s:c===0&&h===s-1&&(h=s-2,c=1),this.closed||h>0?o=n[(h-1)%s]:(Zr.subVectors(n[0],n[1]).add(n[0]),o=Zr);let d=n[h%s],u=n[(h+1)%s];if(this.closed||h+2<s?l=n[(h+2)%s]:(Zr.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(l),f);x<1e-4&&(x=1),m<1e-4&&(m=x),v<1e-4&&(v=x),nl.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,m,x,v),sl.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,m,x,v),rl.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,m,x,v)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),sl.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),rl.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return i.set(nl.calc(c),sl.calc(c),rl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new E().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lu(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function qs(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function Ys(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var Ta=class extends oi{constructor(e=new ne,t=new ne,i=new ne,n=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ne){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ys(e,n.x,s.x,a.x,o.x),Ys(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oh=class extends oi{constructor(e=new E,t=new E,i=new E,n=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new E){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ys(e,n.x,s.x,a.x,o.x),Ys(e,n.y,s.y,a.y,o.y),Ys(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends oi{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lh=class extends oi{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends oi{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(qs(e,n.x,s.x,a.x),qs(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends oi{constructor(e=new E,t=new E,i=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new E){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(qs(e,n.x,s.x,a.x),qs(e,n.y,s.y,a.y),qs(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],h=n[a],c=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(Lu(o,l.x,h.x,c.x,d.x),Lu(o,l.y,h.y,c.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ne().fromArray(n))}return this}},Pa=Object.freeze({__proto__:null,ArcCurve:ah,CatmullRomCurve3:rr,CubicBezierCurve:Ta,CubicBezierCurve3:oh,EllipseCurve:sr,LineCurve:Ea,LineCurve3:lh,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:Ra,SplineCurve:Ca}),hh=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Pa[n.type]().fromJSON(n))}return this}},ar=class extends hh{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ea(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new Aa(this.currentPoint.clone(),new ne(e,t),new ne(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new Ta(this.currentPoint.clone(),new ne(e,t),new ne(i,n),new ne(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ca(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let h=new sr(e,t,i,n,s,a,o,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ia=class r extends je{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Pt(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],h=[],c=1/t,d=new E,u=new ne,f=new E,m=new E,x=new E,v=0,p=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,f.x=1*p,f.y=-v,f.z=0*p,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:v=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,f.x=1*p,f.y=-v,f.z=0*p,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let g=0;g<=t;g++){let y=i+g*c*n,_=Math.sin(y),S=Math.cos(y);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*_,d.y=e[b].y,d.z=e[b].x*S,a.push(d.x,d.y,d.z),u.x=g/t,u.y=b/(e.length-1),o.push(u.x,u.y);let R=l[3*b+0]*_,P=l[3*b+1],D=l[3*b+0]*S;h.push(R,P,D)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){let _=y+g*e.length,S=_,b=_+e.length,R=_+e.length+1,P=_+1;s.push(S,b,P),s.push(R,P,b)}this.setIndex(s),this.setAttribute("position",new Ee(a,3)),this.setAttribute("uv",new Ee(o,2)),this.setAttribute("normal",new Ee(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ch=class r extends Ia{constructor(e=1,t=1,i=4,n=8){let s=new ar;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},or=class r extends je{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],h=new E,c=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*n;h.x=e*Math.cos(f),h.y=e*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[u]/e+1)/2,c.y=(a[u+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(o,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ln=class r extends je{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),s=Math.floor(s);let c=[],d=[],u=[],f=[],m=0,x=[],v=i/2,p=0;function g(y){let _=m,S=new ne,b=new E,R=0,P=y===!0?e:t,D=y===!0?1:-1;for(let N=1;N<=n;N++)d.push(0,v*D,0),u.push(0,D,0),f.push(.5,.5),m++;let G=m;for(let N=0;N<=n;N++){let L=N/n*l+o,W=Math.cos(L),B=Math.sin(L);b.x=P*B,b.y=v*D,b.z=P*W,d.push(b.x,b.y,b.z),u.push(0,D,0),S.x=.5*W+.5,S.y=.5*B*D+.5,f.push(S.x,S.y),m++}for(let N=0;N<n;N++){let L=_+N,W=G+N;y===!0?c.push(W,W+1,L):c.push(W+1,W,L),R+=3}h.addGroup(p,R,y===!0?1:2),p+=R}(function(){let y=new E,_=new E,S=0,b=(t-e)/i;for(let R=0;R<=s;R++){let P=[],D=R/s,G=D*(t-e)+e;for(let N=0;N<=n;N++){let L=N/n,W=L*l+o,B=Math.sin(W),$=Math.cos(W);_.x=G*B,_.y=-D*i+v,_.z=G*$,d.push(_.x,_.y,_.z),y.set(B,b,$).normalize(),u.push(y.x,y.y,y.z),f.push(L,1-D),P.push(m++)}x.push(P)}for(let R=0;R<n;R++)for(let P=0;P<s;P++){let D=x[P][R],G=x[P+1][R],N=x[P+1][R+1],L=x[P][R+1];(e>0||P!==0)&&(c.push(D,G,L),S+=3),(t>0||P!==s-1)&&(c.push(G,N,L),S+=3)}h.addGroup(p,S,0),p+=S})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(c),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},lr=class r extends ln{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Nn=class r extends je{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(u,f,m,x){let v=x+1,p=[];for(let g=0;g<=v;g++){p[g]=[];let y=u.clone().lerp(m,g/v),_=f.clone().lerp(m,g/v),S=v-g;for(let b=0;b<=S;b++)p[g][b]=b===0&&g===v?y:y.clone().lerp(_,b/S)}for(let g=0;g<v;g++)for(let y=0;y<2*(v-g)-1;y++){let _=Math.floor(y/2);y%2==0?(l(p[g][_+1]),l(p[g+1][_]),l(p[g][_])):(l(p[g][_+1]),l(p[g+1][_+1]),l(p[g+1][_]))}}function l(u){s.push(u.x,u.y,u.z)}function h(u,f){let m=3*u;f.x=e[m+0],f.y=e[m+1],f.z=e[m+2]}function c(u,f,m,x){x<0&&u.x===1&&(a[f]=u.x-1),m.x===0&&m.z===0&&(a[f]=x/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let f=new E,m=new E,x=new E;for(let v=0;v<t.length;v+=3)h(t[v+0],f),h(t[v+1],m),h(t[v+2],x),o(f,m,x,u)})(n),(function(u){let f=new E;for(let m=0;m<s.length;m+=3)f.x=s[m+0],f.y=s[m+1],f.z=s[m+2],f.normalize().multiplyScalar(u),s[m+0]=f.x,s[m+1]=f.y,s[m+2]=f.z})(i),(function(){let u=new E;for(let m=0;m<s.length;m+=3){u.x=s[m+0],u.y=s[m+1],u.z=s[m+2];let x=d(u)/2/Math.PI+.5,v=(f=u,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);a.push(x,1-v)}var f;(function(){let m=new E,x=new E,v=new E,p=new E,g=new ne,y=new ne,_=new ne;for(let S=0,b=0;S<s.length;S+=9,b+=6){m.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),g.set(a[b+0],a[b+1]),y.set(a[b+2],a[b+3]),_.set(a[b+4],a[b+5]),p.copy(m).add(x).add(v).divideScalar(3);let R=d(p);c(g,b+0,m,R),c(y,b+2,x,R),c(_,b+4,v,R)}})(),(function(){for(let m=0;m<a.length;m+=6){let x=a[m+0],v=a[m+2],p=a[m+4],g=Math.max(x,v,p),y=Math.min(x,v,p);g>.9&&y<.1&&(x<.2&&(a[m+0]+=1),v<.2&&(a[m+2]+=1),p<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(s.slice(),3)),this.setAttribute("uv",new Ee(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},uh=class r extends Nn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Kr=new E,Jr=new E,al=new E,Qr=new en,dh=class extends je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(la*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],c=["a","b","c"],d=new Array(3),u={},f=[];for(let m=0;m<l;m+=3){a?(h[0]=a.getX(m),h[1]=a.getX(m+1),h[2]=a.getX(m+2)):(h[0]=m,h[1]=m+1,h[2]=m+2);let{a:x,b:v,c:p}=Qr;if(x.fromBufferAttribute(o,h[0]),v.fromBufferAttribute(o,h[1]),p.fromBufferAttribute(o,h[2]),Qr.getNormal(al),d[0]=`${Math.round(x.x*n)},${Math.round(x.y*n)},${Math.round(x.z*n)}`,d[1]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,d[2]=`${Math.round(p.x*n)},${Math.round(p.y*n)},${Math.round(p.z*n)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let y=(g+1)%3,_=d[g],S=d[y],b=Qr[c[g]],R=Qr[c[y]],P=`${_}_${S}`,D=`${S}_${_}`;D in u&&u[D]?(al.dot(u[D].normal)<=s&&(f.push(b.x,b.y,b.z),f.push(R.x,R.y,R.z)),u[D]=null):P in u||(u[P]={index0:h[g],index1:h[y],normal:al.clone()})}}for(let m in u)if(u[m]){let{index0:x,index1:v}=u[m];Kr.fromBufferAttribute(o,x),Jr.fromBufferAttribute(o,v),f.push(Kr.x,Kr.y,Kr.z),f.push(Jr.x,Jr.y,Jr.z)}this.setAttribute("position",new Ee(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},La=class extends ar{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new ar().fromJSON(n))}return this}},Sm=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Uu(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,h,c,d,u,f;if(i&&(s=(function(m,x,v,p){let g=[],y,_,S,b,R;for(y=0,_=x.length;y<_;y++)S=x[y]*p,b=y<_-1?x[y+1]*p:m.length,R=Uu(m,S,b,p,!1),R===R.next&&(R.steiner=!0),g.push(Im(R));for(g.sort(Rm),y=0;y<g.length;y++)v=Cm(g[y],v);return v})(r,e,s,t)),r.length>80*t){o=h=r[0],l=c=r[1];for(let m=t;m<n;m+=t)d=r[m],u=r[m+1],d<o&&(o=d),u<l&&(l=u),d>h&&(h=d),u>c&&(c=u);f=Math.max(h-o,c-l),f=f!==0?32767/f:0}return hr(s,a,t,o,l,f,0),a};function Uu(r,e,t,i,n){let s,a;if(n===(function(o,l,h,c){let d=0;for(let u=l,f=h-c;u<h;u+=c)d+=(o[f]-o[u])*(o[u+1]+o[f+1]),f=u;return d})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=Du(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=Du(s,r[s],r[s+1],a);return a&&Va(a,a.next)&&(ur(a),a=a.next),a}function zn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Va(i,i.next)&&ot(i.prev,i,i.next)!==0)i=i.next;else{if(ur(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function hr(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(c,d,u,f){let m=c;do m.z===0&&(m.z=ph(m.x,m.y,d,u,f)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==c);m.prevZ.nextZ=null,m.prevZ=null,(function(x){let v,p,g,y,_,S,b,R,P=1;do{for(p=x,x=null,_=null,S=0;p;){for(S++,g=p,b=0,v=0;v<P&&(b++,g=g.nextZ,g);v++);for(R=P;b>0||R>0&&g;)b!==0&&(R===0||!g||p.z<=g.z)?(y=p,p=p.nextZ,b--):(y=g,g=g.nextZ,R--),_?_.nextZ=y:x=y,y.prevZ=_,_=y;p=g}_.nextZ=null,P*=2}while(S>1)})(m)})(r,i,n,s);let o,l,h=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Tm(r,i,n,s):wm(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),ur(r),r=l.next,h=l.next;else if((r=l)===h){a?a===1?hr(r=Em(zn(r),e,t),e,t,i,n,s,2):a===2&&Am(r,e,t,i,n,s):hr(zn(r),e,t,i,n,s,1);break}}function wm(r){let e=r.prev,t=r,i=r.next;if(ot(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,h=i.y,c=n<s?n<a?n:a:s<a?s:a,d=o<l?o<h?o:h:l<h?l:h,u=n>s?n>a?n:a:s>a?s:a,f=o>l?o>h?o:h:l>h?l:h,m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=u&&m.y>=d&&m.y<=f&&ds(n,o,s,l,a,h,m.x,m.y)&&ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tm(r,e,t,i){let n=r.prev,s=r,a=r.next;if(ot(n,s,a)>=0)return!1;let o=n.x,l=s.x,h=a.x,c=n.y,d=s.y,u=a.y,f=o<l?o<h?o:h:l<h?l:h,m=c<d?c<u?c:u:d<u?d:u,x=o>l?o>h?o:h:l>h?l:h,v=c>d?c>u?c:u:d>u?d:u,p=ph(f,m,e,t,i),g=ph(x,v,e,t,i),y=r.prevZ,_=r.nextZ;for(;y&&y.z>=p&&_&&_.z<=g;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=v&&y!==n&&y!==a&&ds(o,c,l,d,h,u,y.x,y.y)&&ot(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=v&&_!==n&&_!==a&&ds(o,c,l,d,h,u,_.x,_.y)&&ot(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=v&&y!==n&&y!==a&&ds(o,c,l,d,h,u,y.x,y.y)&&ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=g;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=v&&_!==n&&_!==a&&ds(o,c,l,d,h,u,_.x,_.y)&&ot(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Em(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!Va(n,s)&&ld(n,i,i.next,s)&&cr(n,s)&&cr(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),ur(i),ur(i.next),i=r=s),i=i.next}while(i!==r);return zn(i)}function Am(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lm(a,o)){let l=hd(a,o);return a=zn(a,a.next),l=zn(l,l.next),hr(a,e,t,i,n,s,0),void hr(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function Rm(r,e){return r.x-e.x}function Cm(r,e){let t=(function(n,s){let a,o=s,l=-1/0,h=n.x,c=n.y;do{if(c<=o.y&&c>=o.next.y&&o.next.y!==o.y){let v=o.x+(c-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(v<=h&&v>l&&(l=v,a=o.x<o.next.x?o:o.next,v===h))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,f=a.y,m,x=1/0;o=a;do h>=o.x&&o.x>=u&&h!==o.x&&ds(c<f?h:l,c,u,f,c<f?l:h,c,o.x,o.y)&&(m=Math.abs(c-o.y)/(h-o.x),cr(o,n)&&(m<x||m===x&&(o.x>a.x||o.x===a.x&&Pm(a,o)))&&(a=o,x=m)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let i=hd(t,r);return zn(i,i.next),zn(t,t.next)}function Pm(r,e){return ot(r.prev,r,e.prev)<0&&ot(e.next,r,r.next)<0}function ph(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Im(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function ds(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function Lm(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&ld(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(cr(r,e)&&cr(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(ot(r.prev,r,e.prev)||ot(r,e.prev,e))||Va(r,e)&&ot(r.prev,r,r.next)>0&&ot(e.prev,e,e.next)>0)}function ot(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Va(r,e){return r.x===e.x&&r.y===e.y}function ld(r,e,t,i){let n=ta(ot(r,e,t)),s=ta(ot(r,e,i)),a=ta(ot(t,i,r)),o=ta(ot(t,i,e));return n!==s&&a!==o||!(n!==0||!ea(r,t,e))||!(s!==0||!ea(r,i,e))||!(a!==0||!ea(t,r,i))||!(o!==0||!ea(t,e,i))}function ea(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ta(r){return r>0?1:r<0?-1:0}function cr(r,e){return ot(r.prev,r,r.next)<0?ot(r,e,r.next)>=0&&ot(r,r.prev,e)>=0:ot(r,e,r.prev)<0||ot(r,r.next,e)<0}function hd(r,e){let t=new fh(r.i,r.x,r.y),i=new fh(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Du(r,e,t,i){let n=new fh(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ur(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function fh(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var tn=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];Nu(e),zu(i,e);let a=e.length;t.forEach(Nu);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,zu(i,t[l]);let o=Sm(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Nu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function zu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var mh=class r extends je{constructor(e=new La([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Um,y,_,S,b,R,P=!1;p&&(y=p.getSpacedPoints(c),P=!0,u=!1,_=p.computeFrenetFrames(c,!1),S=new E,b=new E,R=new E),u||(v=0,f=0,m=0,x=0);let D=o.extractPoints(h),G=D.shape,N=D.holes;if(!tn.isClockWise(G)){G=G.reverse();for(let z=0,C=N.length;z<C;z++){let U=N[z];tn.isClockWise(U)&&(N[z]=U.reverse())}}let L=tn.triangulateShape(G,N),W=G;for(let z=0,C=N.length;z<C;z++){let U=N[z];G=G.concat(U)}function B(z,C,U){return C||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(C,U)}let $=G.length,q=L.length;function ie(z,C,U){let M,I,F,J=z.x-C.x,k=z.y-C.y,Z=U.x-z.x,Y=U.y-z.y,Q=J*J+k*k,he=J*Y-k*Z;if(Math.abs(he)>Number.EPSILON){let le=Math.sqrt(Q),xe=Math.sqrt(Z*Z+Y*Y),Re=C.x-k/le,Xe=C.y+J/le,Oe=((U.x-Y/xe-Re)*Y-(U.y+Z/xe-Xe)*Z)/(J*Y-k*Z);M=Re+J*Oe-z.x,I=Xe+k*Oe-z.y;let ye=M*M+I*I;if(ye<=2)return new ne(M,I);F=Math.sqrt(ye/2)}else{let le=!1;J>Number.EPSILON?Z>Number.EPSILON&&(le=!0):J<-Number.EPSILON?Z<-Number.EPSILON&&(le=!0):Math.sign(k)===Math.sign(Y)&&(le=!0),le?(M=-k,I=J,F=Math.sqrt(Q)):(M=J,I=k,F=Math.sqrt(Q/2))}return new ne(M/F,I/F)}let te=[];for(let z=0,C=W.length,U=C-1,M=z+1;z<C;z++,U++,M++)U===C&&(U=0),M===C&&(M=0),te[z]=ie(W[z],W[U],W[M]);let ge=[],be,ee=te.concat();for(let z=0,C=N.length;z<C;z++){let U=N[z];be=[];for(let M=0,I=U.length,F=I-1,J=M+1;M<I;M++,F++,J++)F===I&&(F=0),J===I&&(J=0),be[M]=ie(U[M],U[F],U[J]);ge.push(be),ee=ee.concat(be)}for(let z=0;z<v;z++){let C=z/v,U=f*Math.cos(C*Math.PI/2),M=m*Math.sin(C*Math.PI/2)+x;for(let I=0,F=W.length;I<F;I++){let J=B(W[I],te[I],M);fe(J.x,J.y,-U)}for(let I=0,F=N.length;I<F;I++){let J=N[I];be=ge[I];for(let k=0,Z=J.length;k<Z;k++){let Y=B(J[k],be[k],M);fe(Y.x,Y.y,-U)}}}let re=m+x;for(let z=0;z<$;z++){let C=u?B(G[z],ee[z],re):G[z];P?(b.copy(_.normals[0]).multiplyScalar(C.x),S.copy(_.binormals[0]).multiplyScalar(C.y),R.copy(y[0]).add(b).add(S),fe(R.x,R.y,R.z)):fe(C.x,C.y,0)}for(let z=1;z<=c;z++)for(let C=0;C<$;C++){let U=u?B(G[C],ee[C],re):G[C];P?(b.copy(_.normals[z]).multiplyScalar(U.x),S.copy(_.binormals[z]).multiplyScalar(U.y),R.copy(y[z]).add(b).add(S),fe(R.x,R.y,R.z)):fe(U.x,U.y,d/c*z)}for(let z=v-1;z>=0;z--){let C=z/v,U=f*Math.cos(C*Math.PI/2),M=m*Math.sin(C*Math.PI/2)+x;for(let I=0,F=W.length;I<F;I++){let J=B(W[I],te[I],M);fe(J.x,J.y,d+U)}for(let I=0,F=N.length;I<F;I++){let J=N[I];be=ge[I];for(let k=0,Z=J.length;k<Z;k++){let Y=B(J[k],be[k],M);P?fe(Y.x,Y.y+y[c-1].y,y[c-1].x+U):fe(Y.x,Y.y,d+U)}}}function de(z,C){let U=z.length;for(;--U>=0;){let M=U,I=U-1;I<0&&(I=z.length-1);for(let F=0,J=c+2*v;F<J;F++){let k=$*F,Z=$*(F+1);A(C+M+k,C+I+k,C+I+Z,C+M+Z)}}}function fe(z,C,U){l.push(z),l.push(C),l.push(U)}function oe(z,C,U){T(z),T(C),T(U);let M=n.length/3,I=g.generateTopUV(i,n,M-3,M-2,M-1);O(I[0]),O(I[1]),O(I[2])}function A(z,C,U,M){T(z),T(C),T(M),T(C),T(U),T(M);let I=n.length/3,F=g.generateSideWallUV(i,n,I-6,I-3,I-2,I-1);O(F[0]),O(F[1]),O(F[3]),O(F[1]),O(F[2]),O(F[3])}function T(z){n.push(l[3*z+0]),n.push(l[3*z+1]),n.push(l[3*z+2])}function O(z){s.push(z.x),s.push(z.y)}(function(){let z=n.length/3;if(u){let C=0,U=$*C;for(let M=0;M<q;M++){let I=L[M];oe(I[2]+U,I[1]+U,I[0]+U)}C=c+2*v,U=$*C;for(let M=0;M<q;M++){let I=L[M];oe(I[0]+U,I[1]+U,I[2]+U)}}else{for(let C=0;C<q;C++){let U=L[C];oe(U[2],U[1],U[0])}for(let C=0;C<q;C++){let U=L[C];oe(U[0]+$*c,U[1]+$*c,U[2]+$*c)}}i.addGroup(z,n.length/3-z,0)})(),(function(){let z=n.length/3,C=0;de(W,C),C+=W.length;for(let U=0,M=N.length;U<M;U++){let I=N[U];de(I,C),C+=I.length}i.addGroup(z,n.length/3-z,1)})()}this.setAttribute("position",new Ee(n,3)),this.setAttribute("uv",new Ee(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Pa[n.type]().fromJSON(n)),new r(i,e.options)}},Um={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],h=e[3*n],c=e[3*n+1];return[new ne(s,a),new ne(o,l),new ne(h,c)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],h=e[3*i],c=e[3*i+1],d=e[3*i+2],u=e[3*n],f=e[3*n+1],m=e[3*n+2],x=e[3*s],v=e[3*s+1],p=e[3*s+2];return Math.abs(o-c)<Math.abs(a-h)?[new ne(a,1-l),new ne(h,1-d),new ne(u,1-m),new ne(x,1-p)]:[new ne(o,1-l),new ne(c,1-d),new ne(f,1-m),new ne(v,1-p)]}},gh=class r extends Nn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},vh=class r extends Nn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},dr=class r extends je{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],h=[],c=[],d=e,u=(t-e)/(n=Math.max(1,n)),f=new E,m=new ne;for(let x=0;x<=n;x++){for(let v=0;v<=i;v++){let p=s+v/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),h.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,c.push(m.x,m.y)}d+=u}for(let x=0;x<n;x++){let v=x*(i+1);for(let p=0;p<i;p++){let g=p+v,y=g,_=g+i+1,S=g+i+2,b=g+1;o.push(y,_,b),o.push(_,S,b)}}this.setIndex(o),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xh=class r extends je{constructor(e=new La([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(o,l,c),o+=l,l=0;function h(c){let d=n.length/3,u=c.extractPoints(t),f=u.shape,m=u.holes;tn.isClockWise(f)===!1&&(f=f.reverse());for(let v=0,p=m.length;v<p;v++){let g=m[v];tn.isClockWise(g)===!0&&(m[v]=g.reverse())}let x=tn.triangulateShape(f,m);for(let v=0,p=m.length;v<p;v++){let g=m[v];f=f.concat(g)}for(let v=0,p=f.length;v<p;v++){let g=f[v];n.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let v=0,p=x.length;v<p;v++){let g=x[v],y=g[0]+d,_=g[1]+d,S=g[2]+d;i.push(y,_,S),l+=3}}this.setIndex(i),this.setAttribute("position",new Ee(n,3)),this.setAttribute("normal",new Ee(s,3)),this.setAttribute("uv",new Ee(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},Hi=class r extends je{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],d=new E,u=new E,f=[],m=[],x=[],v=[];for(let p=0;p<=i;p++){let g=[],y=p/i,_=0;p===0&&a===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let b=S/t;d.x=-e*Math.cos(n+b*s)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(n+b*s)*Math.sin(a+y*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),v.push(b+_,1-y),g.push(h++)}c.push(g)}for(let p=0;p<i;p++)for(let g=0;g<t;g++){let y=c[p][g+1],_=c[p][g],S=c[p+1][g],b=c[p+1][g+1];(p!==0||a>0)&&f.push(y,_,b),(p!==i-1||l<Math.PI)&&f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(x,3)),this.setAttribute("uv",new Ee(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},yh=class r extends Nn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},pr=class r extends je{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],h=[],c=new E,d=new E,u=new E;for(let f=0;f<=i;f++)for(let m=0;m<=n;m++){let x=m/n*s,v=f/i*Math.PI*2;d.x=(e+t*Math.cos(v))*Math.cos(x),d.y=(e+t*Math.cos(v))*Math.sin(x),d.z=t*Math.sin(v),o.push(d.x,d.y,d.z),c.x=e*Math.cos(x),c.y=e*Math.sin(x),u.subVectors(d,c).normalize(),l.push(u.x,u.y,u.z),h.push(m/n),h.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=n;m++){let x=(n+1)*f+m-1,v=(n+1)*(f-1)+m-1,p=(n+1)*(f-1)+m,g=(n+1)*f+m;a.push(x,v,g),a.push(v,p,g)}this.setIndex(a),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},_h=class r extends je{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],h=[],c=[],d=new E,u=new E,f=new E,m=new E,x=new E,v=new E,p=new E;for(let y=0;y<=i;++y){let _=y/i*s*Math.PI*2;g(_,s,a,e,f),g(_+.01,s,a,e,m),v.subVectors(m,f),p.addVectors(m,f),x.crossVectors(v,p),p.crossVectors(x,v),x.normalize(),p.normalize();for(let S=0;S<=n;++S){let b=S/n*Math.PI*2,R=-t*Math.cos(b),P=t*Math.sin(b);d.x=f.x+(R*p.x+P*x.x),d.y=f.y+(R*p.y+P*x.y),d.z=f.z+(R*p.z+P*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),h.push(u.x,u.y,u.z),c.push(y/i),c.push(S/n)}}for(let y=1;y<=i;y++)for(let _=1;_<=n;_++){let S=(n+1)*(y-1)+(_-1),b=(n+1)*y+(_-1),R=(n+1)*y+_,P=(n+1)*(y-1)+_;o.push(S,b,P),o.push(b,R,P)}function g(y,_,S,b,R){let P=Math.cos(y),D=Math.sin(y),G=S/_*y,N=Math.cos(G);R.x=b*(2+N)*.5*P,R.y=b*(2+N)*D*.5,R.z=b*Math.sin(G)*.5}this.setIndex(o),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},bh=class r extends je{constructor(e=new Ra(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new E,l=new E,h=new ne,c=new E,d=[],u=[],f=[],m=[];function x(v){c=e.getPointAt(v/t,c);let p=a.normals[v],g=a.binormals[v];for(let y=0;y<=n;y++){let _=y/n*Math.PI*2,S=Math.sin(_),b=-Math.cos(_);l.x=b*p.x+S*g.x,l.y=b*p.y+S*g.y,l.z=b*p.z+S*g.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<t;v++)x(v);x(s===!1?t:0),(function(){for(let v=0;v<=t;v++)for(let p=0;p<=n;p++)h.x=v/t,h.y=p/n,f.push(h.x,h.y)})(),(function(){for(let v=1;v<=t;v++)for(let p=1;p<=n;p++){let g=(n+1)*(v-1)+(p-1),y=(n+1)*v+(p-1),_=(n+1)*v+p,S=(n+1)*(v-1)+p;m.push(g,y,S),m.push(y,_,S)}})()})(),this.setIndex(m),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Pa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Mh=class extends je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new E,s=new E;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,c=l.length;h<c;++h){let d=l[h],u=d.start;for(let f=u,m=u+d.count;f<m;f+=3)for(let x=0;x<3;x++){let v=o.getX(f+x),p=o.getX(f+(x+1)%3);n.fromBufferAttribute(a,v),s.fromBufferAttribute(a,p),Ou(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let h=0;h<3;h++){let c=3*o+h,d=3*o+(h+1)%3;n.fromBufferAttribute(a,c),s.fromBufferAttribute(a,d),Ou(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ee(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ou(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Zg=Object.freeze({__proto__:null,BoxGeometry:rn,CapsuleGeometry:ch,CircleGeometry:or,ConeGeometry:lr,CylinderGeometry:ln,DodecahedronGeometry:uh,EdgesGeometry:dh,ExtrudeGeometry:mh,IcosahedronGeometry:gh,LatheGeometry:Ia,OctahedronGeometry:vh,PlaneGeometry:ai,PolyhedronGeometry:Nn,RingGeometry:dr,ShapeGeometry:xh,SphereGeometry:Hi,TetrahedronGeometry:yh,TorusGeometry:pr,TorusKnotGeometry:_h,TubeGeometry:bh,WireframeGeometry:Mh});var On=class extends Un{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ia(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Dm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Ss=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sh=class extends Ss{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ic:s=e,o=2*t-i;break;case Lc:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ic:a=e,l=2*i-t;break;case Lc:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let h=.5*(i-t),c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-t)/(n-t),x=m*m,v=x*m,p=-u*v+2*u*x-u*m,g=(1+u)*v+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-f)*v+(1.5+f)*x+.5*m,_=f*v-f*x;for(let S=0;S!==o;++S)s[S]=p*a[c+S]+g*a[h+S]+y*a[l+S]+_*a[d+S];return s}},wh=class extends Ss{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-t)/(n-t),d=1-c;for(let u=0;u!==o;++u)s[u]=a[h+u]*d+a[l+u]*c;return s}},Th=class extends Ss{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Mi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ia(t,this.TimeBufferType),this.values=ia(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ia(e.times,Array),values:ia(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ha:t=this.InterpolantFactoryMethodDiscrete;break;case Hl:t=this.InterpolantFactoryMethodLinear;break;case Ao:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Dm(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ao,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=e[o];if(h!==e[o+1]&&(o!==1||h!==e[0]))if(n)l=!0;else{let c=o*i,d=c-i,u=c+i;for(let f=0;f!==i;++f){let m=t[c+f];if(m!==t[d+f]||m!==t[u+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[c+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Mi.prototype.TimeBufferType=Float32Array,Mi.prototype.ValueBufferType=Float32Array,Mi.prototype.DefaultInterpolation=Hl;var Pn=class extends Mi{constructor(e,t,i){super(e,t,i)}};Pn.prototype.ValueTypeName="bool",Pn.prototype.ValueBufferType=Array,Pn.prototype.DefaultInterpolation=ha,Pn.prototype.InterpolantFactoryMethodLinear=void 0,Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends Mi{};Eh.prototype.ValueTypeName="color";var Ah=class extends Mi{};Ah.prototype.ValueTypeName="number";var Rh=class extends Ss{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),h=e*o;for(let c=h+o;h!==c;h+=4)zt.slerpFlat(s,0,a,h-o,a,h,l);return s}},Ua=class extends Mi{InterpolantFactoryMethodLinear(e){return new Rh(this.times,this.values,this.getValueSize(),e)}};Ua.prototype.ValueTypeName="quaternion",Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var In=class extends Mi{constructor(e,t,i){super(e,t,i)}};In.prototype.ValueTypeName="string",In.prototype.ValueBufferType=Array,In.prototype.DefaultInterpolation=ha,In.prototype.InterpolantFactoryMethodLinear=void 0,In.prototype.InterpolantFactoryMethodSmooth=void 0;var Ch=class extends Mi{};Ch.prototype.ValueTypeName="vector";var ku={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Ph=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){l++,a===!1&&n.onStart!==void 0&&n.onStart(c,o,l),a=!0},this.itemEnd=function(c){o++,n.onProgress!==void 0&&n.onProgress(c,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return s?s(c):c},this.setURLModifier=function(c){return s=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],m=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null}}},Nm=new Ph,fr=class{constructor(e){this.manager=e!==void 0?e:Nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ih=class extends fr{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ku.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=Qs("img");function l(){c(),ku.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(d){c(),n&&n(d),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Da=class extends fr{constructor(e){super(e)}load(e,t,i,n){let s=new Wt,a=new Ih(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),i,n),s}},Na=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},za=class extends Na{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ol=new _e,Bu=new E,Fu=new E,Lh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new an,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),Fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fu),t.updateMatrixWorld(),ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ol),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Kg=new _e,Jg=new E,Qg=new E;var Uh=class extends Lh{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oa=class extends Na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ka=class extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var e0=new _e,t0=new _e,i0=new _e;var n0=new E,s0=new zt,r0=new E,a0=new E;var o0=new E,l0=new zt,h0=new E,c0=new E;var Wh="\\[\\]\\.:\\/",zm=new RegExp("["+Wh+"]","g"),ll="[^"+Wh+"]",Om="[^"+Wh.replace("\\.","")+"]",km=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ll)+/(WCOD+)?/.source.replace("WCOD",Om)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ll)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ll)+"$"),Bm=["material","materials","bones","map"],rt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(e){let t=km.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Bm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(h!==void 0){if(e[h]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[h]}}let a=e[n];if(a===void 0){let h=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=class{constructor(r,e,t){let i=t||rt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray],rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u0=new Float32Array(1);var d0=new _e;var p0=new ne;var f0=new E,m0=new E;var g0=new E;var v0=new E,x0=new _e,y0=new _e;var _0=new E,b0=new Ie,M0=new Ie;var S0=new E,w0=new E,T0=new E;var E0=new E,A0=new er;var R0=new qt;var C0=new E;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var vt=[{name:"Common",c:"#8f9bb0"},{name:"Uncommon",c:"#3fbf52"},{name:"Rare",c:"#2f8df5"},{name:"Epic",c:"#a04df0"},{name:"Legendary",c:"#f7a51b"},{name:"Mythic",c:"#f0476e"},{name:"Divine",c:"#ff7ad9"},{name:"Secret",c:"#3a2f63"}],We=[{id:"meadow",name:"Meadow",from:0},{id:"savannah",name:"Savannah",from:70},{id:"rainforest",name:"Rainforest",from:160},{id:"cove",name:"Coral Cove",from:300},{id:"peaks",name:"Frosty Peaks",from:500},{id:"crater",name:"Ember Crater",from:780},{id:"dino",name:"Dino Valley",from:1150}],Vi=1500,cd=[[["chick","Chick",0,1,1,.62,"hop"],["bunny","Bunny",0,1.5,2,.68,"hop"],["cat","Cat",0,2,2,.7],["pig","Pig",1,2.5,2,.8],["fox","Fox",1,4,2,.78],["puppy","Puppy",2,5.5,2,.78],["sheep","Sheep",2,7.5,3,.85],["cow","Cow",3,11,3,1.05],["pony","Pony",4,15,4,1.1],["stag","Stag",5,21,5,1.1]],[["meerkat","Meerkat",0,4,3,.8],["warthog","Warthog",0,5.5,4,.95],["zebra","Zebra",1,8,5,1.1],["ostrich","Ostrich",1,11,6,.95],["giraffe","Giraffe",2,15,6,1.25],["elephant","Elephant",2,22,7,1.5],["cheetah","Cheetah",3,30,8,1],["rhino","Rhino",4,42,9,1.35],["lion","Lion",5,59,9,1.2],["griffin","Griffin",6,83,10,1.2]],[["frog","Frog",0,16,9,.95,"hop"],["caterpillar","Caterpillar",1,22,11,.95],["monkey","Monkey",1,31,14,1.05,"hop"],["parrot","Parrot",2,44,16,1,"fly"],["sloth","Sloth",2,61,18,1.15],["toucan","Toucan",3,86,20,1.05,"fly"],["panda","Panda",3,120,23,1.3],["crocodile","Crocodile",4,170,25,1.45],["tiger","Tiger",5,240,27,1.4],["jade","Jade Dragon",6,330,29,1.5]],[["crab","Crab",1,64,27,1.15],["turtle","Turtle",1,90,34,1.3],["clownfish","Clownfish",2,130,41,1.25,"swim"],["flamingo","Flamingo",2,180,47,1.35],["seal","Seal",3,250,54,1.45,"hop"],["dolphin","Dolphin",3,340,61,1.6,"swim"],["octopus","Octopus",4,480,68,1.6],["shark","Shark",5,670,74,1.75,"swim"],["whale","Royal Whale",6,940,81,2.1,"swim"],["seadragon","Sea Dragon",7,1300,88,1.8,"swim"]],[["penguin","Penguin",1,260,81,1.5],["snowhare","Snow Hare",2,360,100,1.5,"hop"],["husky","Husky",2,500,120,1.6],["arcticfox","Arctic Fox",3,700,140,1.6],["walrus","Walrus",3,980,160,2,"hop"],["moose","Moose",4,1400,180,2.2],["polarbear","Polar Bear",5,1900,200,2.3],["snowleopard","Snow Leopard",6,2700,220,2],["yeti","Yeti",6,3800,240,2.4],["icephoenix","Ice Phoenix",7,5300,260,2.1,"fly"]],[["salamander","Salamander",2,1e3,240,2.1],["ashbat","Ash Bat",2,1400,300,2.2,"fly"],["lavahog","Lava Hog",3,2e3,360,2.4],["magmatortoise","Magma Tortoise",3,2800,430,2.6],["emberfox","Ember Fox",4,3900,490,2.4],["flamebull","Flame Bull",5,5500,550,2.8],["cinderwolf","Cinder Wolf",6,7700,610,2.7],["phoenix","Phoenix",7,11e3,670,2.7,"fly"],["golem","Lava Golem",7,15e3,730,3],["firedragon","Fire Dragon",7,21e3,790,3.1]],[["raptor","Raptor",2,4100,730,2.9],["pterodactyl","Pterodactyl",3,5700,910,3,"fly"],["parasaur","Parasaur",3,8e3,1100,3.4],["stegosaurus","Stegosaurus",4,11e3,1300,3.7],["triceratops","Triceratops",4,16e3,1500,3.8],["ankylosaurus","Ankylosaurus",5,22e3,1600,3.8],["spinosaurus","Spinosaurus",6,31e3,1800,4],["trex","T-Rex",7,43e3,2e3,4.3],["brachio","Brachiosaurus",7,6e4,2200,4],["crystalrex","Crystal Rex",7,85e3,2400,4.5]]],ud=[["unicorn","Unicorn",4,340,1,1.15],["moonrabbit","Moon Rabbit",5,480,2,1,"hop"],["stormowl","Storm Owl",6,670,2,1.2,"fly"],["cosmiccat","Cosmic Cat",7,940,2,1.2]],Fm={chick:.4,bunny:2,cat:4,pig:60,fox:7,puppy:9,sheep:55,cow:500,pony:280,stag:160,meerkat:.8,warthog:80,zebra:300,ostrich:110,giraffe:900,elephant:4e3,cheetah:50,rhino:1800,lion:190,griffin:320,frog:.3,caterpillar:.1,monkey:12,parrot:1,sloth:6,toucan:.6,panda:110,crocodile:400,tiger:220,jade:700,crab:3,turtle:130,clownfish:.2,flamingo:3,seal:90,dolphin:180,octopus:15,shark:900,whale:4e4,seadragon:2200,penguin:25,snowhare:4,husky:27,arcticfox:5,walrus:1100,moose:480,polarbear:450,snowleopard:50,yeti:600,icephoenix:60,salamander:9,ashbat:6,lavahog:210,magmatortoise:800,emberfox:14,flamebull:1300,cinderwolf:130,phoenix:70,golem:9e3,firedragon:7e3,raptor:70,pterodactyl:45,parasaur:2500,stegosaurus:3500,triceratops:6e3,ankylosaurus:5e3,spinosaurus:7400,trex:8e3,brachio:4e4,crystalrex:9999,unicorn:260,moonrabbit:3,stormowl:12,cosmiccat:7},pe={},Ot=cd.map((r,e)=>r.map(t=>t[0]));Ot.push(ud.map(r=>r[0]));[...cd,ud].forEach((r,e)=>r.forEach(([t,i,n,s,a,o,l],h)=>{pe[t]={id:t,name:i,r:n,inc:s,range:a,scale:o*1.22,move:l||"walk",zone:e,i:h,cash:Math.round(s*30),kg:Fm[t]||10}}));var Xh=Object.keys(pe).length,Wa=[40,26,15,8,4,2,.8,.25],ti=[{id:"dribbler",name:"Dribbler",price:0,mult:1,stars:"w",r:0,m:"k"},{id:"squeaky",name:"Squeaky Pop",price:30,mult:1.08,stars:"g",r:0,m:"c"},{id:"hayfoam",name:"Suds Barrel",price:150,mult:1.16,stars:"gw",r:0,m:"m"},{id:"barnbub",name:"Big Dipper",price:380,mult:1.2,stars:"gw",r:0,m:"h"},{id:"ranger",name:"Camp Foamer",price:800,mult:1.25,stars:"gg",r:1,m:"n"},{id:"scout",name:"Reed Whistler",price:4e3,mult:1.34,stars:"ggw",r:1,m:"d"},{id:"dune",name:"Sandpiper",price:1e4,mult:1.41,stars:"ggw",r:1,m:"g"},{id:"vine",name:"Leaf Frother",price:25e3,mult:1.46,stars:"ggg",r:2,m:"r"},{id:"tide",name:"Tide Popper",price:16e4,mult:1.55,stars:"gggw",r:2,m:"a"},{id:"coral",name:"Coral Cannon",price:45e4,mult:1.61,stars:"gggw",r:2,m:"q"},{id:"frost",name:"Frost Froth",price:12e5,mult:1.67,stars:"gggg",r:3,m:"j"},{id:"sky",name:"Sky Skimmer",price:35e5,mult:1.74,stars:"gggg",r:3,m:"o"},{id:"thunder",name:"Thunder Suds",price:1e7,mult:1.81,stars:"rgggg",r:3,m:"l"},{id:"ember",name:"Ember Fizz",price:9e7,mult:1.95,stars:"rggggg",r:4,m:"b"},{id:"lava",name:"Lava Lather",price:3e8,mult:2.05,stars:"rggggg",r:4,m:"i"},{id:"solar",name:"Solar Soaker",price:1e9,mult:2.15,stars:"rrggggg",r:5,m:"e"},{id:"void",name:"Moonbeam",price:12e9,mult:2.36,stars:"rrrggggg",r:5,m:"f"},{id:"nova",name:"Nova Bubbler",price:45e9,mult:2.48,stars:"rrrggggg",r:5,m:"p"},{id:"star",name:"Star Catcher",price:16e10,mult:2.6,stars:"rrrrrggg",r:6,m:"e"},{id:"galaxy",name:"Galaxy Gusher",price:2e12,mult:2.86,stars:"rrrrrrrg",r:7,m:"p"}],dd={w:[1,2,3,4,5,6],g:[2,3,4,5,6,6],r:[3,4,5,5,6,6]},Tt=[{name:"",x:1,n:1,s:1},{name:"Large",x:1.6,n:8,s:1.2},{name:"Huge",x:2.5,n:60,s:1.45},{name:"Giant",x:4,n:700,s:1.8}],$t=[{name:"",x:1,n:1},{name:"Silver",x:1.2,n:16,c:"#dfe7f5"},{name:"Golden",x:2,n:160,c:"#ffd23d"},{name:"Rainbow",x:4,n:4e3,c:"#ff7ad9"}],Yt=[{name:"",x:1,n:1},{name:"Sparkle",x:1.3,n:24,c:"#fff3a0"},{name:"Breeze",x:1.7,n:220,c:"#a8f5d8"},{name:"Flame",x:2.4,n:2500,c:"#ff9a3d"},{name:"Frost",x:3.2,n:3e4,c:"#9fe6ff"},{name:"Storm",x:4.5,n:4e5,c:"#b59cff"},{name:"Galaxy",x:7,n:8e6,c:"#ff8af0"}],kn=[{hit:1,price:0},{hit:2,price:50},{hit:3,price:1e3},{hit:5,price:15e3},{hit:8,price:2e5},{hit:13,price:3e6},{hit:22,price:5e7},{hit:38,price:8e8},{hit:65,price:12e9},{hit:110,price:2e11}],un=[{n:6,price:0},{n:7,price:1e3},{n:8,price:8e3},{n:9,price:6e4},{n:10,price:5e5},{n:11,price:4e6},{n:12,price:4e7},{n:14,price:6e8},{n:16,price:1e10}],dn=[{id:"none",name:"No trail",x:1,price:0,c:null},{id:"mist",name:"Mist",x:1.25,price:300,c:["#ffffff","#dfe9f5"]},{id:"leaf",name:"Leaf",x:1.5,price:6e3,c:["#d6ff9a","#4fcf5a"]},{id:"sky",name:"Sky",x:1.75,price:8e4,c:["#d5f3ff","#3aa7ff"]},{id:"berry",name:"Berry",x:2,price:1e6,c:["#f0c8ff","#a04df0"]},{id:"honey",name:"Honey",x:2.5,price:2e7,c:["#fff3a0","#ffb01f"]},{id:"coral",name:"Coral",x:3,price:5e8,c:["#ffd0c0","#ff5a5a"]},{id:"galaxy",name:"Galaxy",x:4,price:2e10,c:["#8ef0ff","#8c5bff","#ff4fb0"]},{id:"rainbow",name:"Rainbow",x:5,price:8e11,c:["#ff4d4d","#ffc93a","#4cd964","#3aa7ff","#b26bff"]}],Bn=[{id:"chick",name:"Pip",price:2e3,kind:"coins",x:1.1},{id:"frog",name:"Hopper",price:25e3,kind:"range",x:1.2},{id:"penguin",name:"Waddle",price:4e5,kind:"coins",x:1.25},{id:"fox",name:"Rusty",price:5e6,kind:"luck",x:1.5},{id:"parrot",name:"Captain",price:9e7,kind:"range",x:1.6},{id:"turtle",name:"Shelly",price:2e9,kind:"coins",x:1.6},{id:"cosmiccat",name:"Comet",price:6e10,kind:"luck",x:2.5},{id:"jade",name:"Jasper",price:1e12,kind:"coins",x:2.5}],Fn=[{id:"male-f",name:"Scout Sam",price:0,r:0},{id:"female-c",name:"Wren",price:1500,r:0},{id:"male-a",name:"Marlow",price:2500,r:0},{id:"female-b",name:"Clementine",price:4e3,r:0},{id:"male-b",name:"Big Red",price:6e3,r:0},{id:"female-a",name:"Zola",price:15e3,r:1},{id:"worker",name:"Digger",price:3e4,r:1},{id:"female-f",name:"Bramble",price:6e4,r:1},{id:"male-e",name:"Professor",price:1e5,r:1},{id:"raider",name:"Explorer",price:22e4,r:2},{id:"soldier",name:"Moss",price:45e4,r:2},{id:"female-d",name:"Captain Fern",price:1e6,r:2},{id:"male-c",name:"Warden",price:3e6,r:3},{id:"male-g",name:"Old Salt",price:6e6,r:3},{id:"female-e",name:"Doc",price:2e7,r:4},{id:"male-d",name:"Agent Paws",price:6e7,r:4},{id:"knight",name:"Sir Suds",price:25e7,r:5},{id:"robot",name:"Bubblebot",price:1e9,r:6},{id:"alien",name:"Visitor",price:3e9,r:7}],Wi=[{id:"range2",name:"x2 Range",text:"Every practice hit counts twice. Lasts 10 minutes",icon:"bolt",mins:10,wait:20},{id:"speed2",name:"x2 Speed",text:"Hits land twice as often. Lasts 10 minutes",icon:"watch",mins:10,wait:20},{id:"auto",name:"Auto Practice",text:"Practice carries on by itself while you roam. Lasts 10 minutes",icon:"cogs",mins:10,wait:25},{id:"pack",name:"Range Pack",text:"A quick top-up, worth a minute at the target",icon:"target",mins:0,wait:8},{id:"coins2",name:"x2 Coins",text:"The whole pen pays double. Lasts 10 minutes",icon:"coins",mins:10,wait:20},{id:"cash",name:"Coin Pack",text:"Two minutes of pen money in one go",icon:"gem",mins:0,wait:8},{id:"visitor",name:"Surprise Visitor",text:"A rare animal walks into your pen. It may be one of the Special four",icon:"gift",mins:0,wait:30},{id:"luck3",name:"x3 Luck",text:"Luckier stars on every bubble for 5 minutes",icon:"clover",mins:5,wait:15}],Hn=[{min:5,icon:"coins",text:"500 coins",coins:500},{min:10,icon:"bolt",text:"x2 Range, 5 min",boost:"range2",mins:5},{min:15,icon:"paw",text:"Rare animal",r:2},{min:20,icon:"coins",text:"3,000 coins",coins:3e3},{min:25,icon:"gem",text:"x2 Coins, 10 min",boost:"coins2",mins:10},{min:30,icon:"paw",text:"Legendary animal",r:4}],Xa=[{icon:"coins",text:"1,000 coins",coins:1e3},{icon:"bolt",text:"x2 Range, 15 min",boost:"range2",mins:15},{icon:"paw",text:"Epic animal",r:3},{icon:"coins",text:"15,000 coins",coins:15e3},{icon:"clover",text:"x3 Luck, 15 min",boost:"luck3",mins:15},{icon:"paw",text:"Mythic animal",r:5},{icon:"shirt",text:"Sir Suds outfit",outfit:"knight"}],$a=["Cub","Scout","Tracker","Ranger","Guide","Warden","Trailblazer","Guardian","Legend"],$h=["Stand on the ring to practise. More Range means further zones.","A gold 6 can turn your catch into a rarer animal.","Star animals turn up five times more often until the next round.","During a Rare Parade the best animals are eight times more likely.","The first catch of every kind pays coins and Range in the Guide.","Better blasters have more stars, and more stars mean more luck.","Zoom in with W or the wheel to pick out far animals."];var Ts={base:39.4,at:10,pow:.303,start:10},pd=(r,e)=>Ts.base*Math.pow(Math.max(1,r)/Ts.at,Ts.pow)*e,fd=(r,e)=>Math.ceil(Ts.at*Math.pow(r/(Ts.base*e),1/Ts.pow)),md={every:.7},Si={rush:180,rushFor:40,round:300,starX:5,rushX:8},pn={run:6.4,jump:7.4,gravity:21,accel:60,turn:14},kt={fov:58,dist:6.6,min:3.2,max:13,pitch:.36,height:1.5,sens:.0044},Et={fov:60,eye:[0,5.6,3.4],pitch:-.13,sens:.0026,keyTurn:.5,zoomSpeed:1.7,yawMax:.8,up:.42,down:-.62},jh={near:.85,per:.62,fall:14},qh={rarer:.3,pow:.6},Es={perZone:9,inReach:5,back:[4,9]},li={first:1e6,step:8,range:.5,coins:.25},ja=2.35;var Se=(r,e=!0)=>{if(r<1e3)return r<10&&r%1&&e?r.toFixed(1).replace(".0",""):String(Math.floor(r));let t=["K","M","B","T","Qa","Qi","Sx"],i=-1;for(;r>=1e3&&i<t.length-1;)r/=1e3,i++;return(r>=100?Math.floor(r):r>=10?Math.floor(r*10)/10:Math.floor(r*100)/100)+t[i]},jt=r=>(r=Math.max(0,Math.ceil(r)),`${Math.floor(r/60)}:${String(r%60).padStart(2,"0")}`),gr=(r,e)=>r.find(t=>t.id===e),vr=class{constructor(e,t=Math.random){this.s=e,this.rand=t,this.now=0}get blaster(){return gr(ti,this.s.blaster)}get trail(){return gr(dn,this.s.trail)||dn[0]}get buddy(){return gr(Bn,this.s.buddy)}buddyX(e){let t=this.buddy;return t&&t.kind===e?t.x:1}boosted(e){return(this.s.boost[e]||0)>0}maxRange(e=this.blaster){return pd(this.s.range,e.mult)}nextZone(){let e=this.maxRange();return We.find(t=>t.from>e)||null}needFor(e){return fd(e.from,this.blaster.mult)}perHit(){return kn[this.s.target].hit*this.trail.x*this.buddyX("range")*(1+li.range*this.s.promo)*(this.boosted("range2")?2:1)}every(){return md.every/(this.boosted("speed2")?2:1)}coinX(){return(1+li.coins*this.s.promo)*this.buddyX("coins")*(this.boosted("coins2")?2:1)}worth(e){return pe[e.id].inc*Tt[e.k].x*$t[e.c].x*Yt[e.a].x}penSize(){return un[this.s.pen].n}penned(){return this.s.bag.filter(e=>e.pen)}income(){let e=0;for(let t of this.s.bag)t.pen&&(e+=this.worth(t));return e*this.coinX()}luckX(){return this.buddyX("luck")*(this.boosted("luck3")?3:1)}rollStars(e=this.blaster){return[...e.stars].map(t=>({k:t,v:dd[t][Math.floor(this.rand()*6)]}))}tier(e,t){let i=Math.pow(e,qh.pow);for(let n=t.length-1;n>0;n--)if(this.rand()<1-Math.pow(1-1/t[n].n,i))return n;return 0}rarer(e){let t=pe[e],i=Ot[t.zone],n=i.map(o=>pe[o]).filter(o=>o.r>t.r);if(!n.length)return i[t.i+1]||e;let s=Math.min(...n.map(o=>o.r)),a=n.filter(o=>o.r===s);return a[Math.floor(this.rand()*a.length)].id}odds(e){let t=pe[e];return Ot[t.zone].reduce((n,s)=>n+Wa[pe[s].r],0)/Wa[t.r]}catch(e){let t=this.rollStars(),i=e,n=this.luckX();for(let c of t)if(n*=c.v,c.v===6&&this.rand()<qh.rarer){let d=this.rarer(e);d!==e&&(e=d,c.up=d)}let s=this.tier(n,Tt),a=this.tier(n,$t),o=this.tier(n,Yt),l=Math.round(this.odds(e)*Tt[s].n*$t[a].n*Yt[o].n),h=pe[e];return{first:i,id:e,stars:t,luck:Math.round(n),k:s,c:a,a:o,n:l,kg:+(h.kg*Tt[s].x*(.86+this.rand()*.3)).toPrecision(3),isNew:!this.s.guide[e]}}keep(e){let t=this.s,i={u:t.uid++,id:e.id,k:e.k,c:e.c,a:e.a,n:e.n,kg:e.kg,pen:this.penned().length<this.penSize()?1:0};if(t.bag.push(i),t.guide[e.id]||(t.guide[e.id]={n:0,got:0}),t.guide[e.id].n++,t.caught++,t.best=Math.max(t.best,e.n),t.bag.length>120){let n=t.bag.filter(s=>!s.pen).sort((s,a)=>this.worth(s)-this.worth(a))[0];n&&this.free(n.u)}return i}bestTeam(){let e=[...this.s.bag].sort((i,n)=>this.worth(n)-this.worth(i)),t=this.penSize();e.forEach((i,n)=>{i.pen=n<t?1:0})}freeValue(e){return Math.round(this.worth(e)*60*(1+li.coins*this.s.promo))}free(e){let t=this.s.bag.findIndex(n=>n.u===e);if(t<0)return 0;let i=this.freeValue(this.s.bag[t]);return this.s.bag.splice(t,1),this.gain(i),i}gain(e){this.s.coins+=e,this.s.earned+=e}claim(e){let t=this.s.guide[e];if(!t||t.got)return null;t.got=1;let i=pe[e],n=1+li.range*this.s.promo,s=Math.round(i.range*n);return this.s.range+=s,this.gain(i.cash),{range:s,coins:i.cash}}unclaimed(){return Object.keys(this.s.guide).filter(e=>!this.s.guide[e].got)}canBlaster(e){return e>0&&this.s.owned.includes(ti[e-1].id)&&!this.s.owned.includes(ti[e].id)}pay(e){return this.s.coins<e?!1:(this.s.coins-=e,!0)}buyBlaster(e){let t=ti.findIndex(i=>i.id===e);return!this.canBlaster(t)||!this.pay(ti[t].price)?!1:(this.s.owned.push(e),this.s.blaster=e,!0)}nextBlaster(){return ti.find(e=>!this.s.owned.includes(e.id))||null}buyTarget(){let e=kn[this.s.target+1];return!e||!this.pay(e.price)?!1:(this.s.target++,!0)}buyPen(){let e=un[this.s.pen+1];if(!e||!this.pay(e.price))return!1;this.s.pen++;for(let t of this.s.bag.filter(i=>!i.pen).sort((i,n)=>this.worth(n)-this.worth(i))){if(this.penned().length>=this.penSize())break;t.pen=1}return!0}buyFrom(e,t,i){let n=gr(e,i);return!n||this.s[t].includes(i)||!this.pay(n.price)?!1:(this.s[t].push(i),!0)}buyTrail(e){return this.buyFrom(dn,"trails",e)?(this.s.trail=e,!0):!1}buyBuddy(e){return this.buyFrom(Bn,"buddies",e)?(this.s.buddy=e,!0):!1}buyOutfit(e){return this.buyFrom(Fn,"outfits",e)?(this.s.outfit=e,!0):!1}promoteCost(){return li.first*Math.pow(li.step,this.s.promo)}rank(e=this.s.promo){return e<$a.length?$a[e]:`Legend ${e-$a.length+2}`}promote(){return this.s.coins<this.promoteCost()?!1:(this.s.promo++,this.s.coins=0,this.s.range=10,!0)}useBoost(e){let t=gr(Wi,e),i=this.s;if(!t||(i.wait[e]||0)>0)return null;if(i.wait[e]=t.wait*60,t.mins)return i.boost[e]=Math.max(i.boost[e]||0,t.mins*60),{on:t};if(e==="pack"){let n=Math.round(this.perHit()*60/this.every());return i.range+=n,{range:n}}if(e==="cash"){let n=Math.max(100,Math.round(this.income()*120));return this.gain(n),{coins:n}}return{animal:this.visitor()}}visitor(e=2,t=.25){let i;if(this.rand()<t)i=Ot[7][Math.min(3,Math.floor(Math.pow(this.rand(),1.8)*4))];else{let n=this.maxRange(),s=0;We.forEach((o,l)=>{o.from<n&&(s=l)});let a=Ot[s].filter(o=>pe[o].r>=e&&pe[o].r<=e+1);a.length||(a=Ot[s].slice(-3)),i=a[Math.floor(this.rand()*a.length)]}return this.catchPlain(i)}catchPlain(e){let t=pe[e],i=this.tier(8,Tt),n=this.tier(4,$t);return{first:e,id:e,stars:[],luck:1,k:i,c:n,a:0,n:Math.round(this.odds(e)*Tt[i].n*$t[n].n),kg:+(t.kg*Tt[i].x).toPrecision(3),isNew:!this.s.guide[e]}}playGift(){let e=this.s.play,t=Hn[e.got];return!t||e.t<t.min*60?null:(e.got++,e.got>=Hn.length&&(e.got=0,e.t=0),this.give(t))}dayKey(e=new Date){return`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`}dailyReady(){return this.s.daily.day!==this.dayKey()}daily(){if(!this.dailyReady())return null;let e=this.s.daily,t=Xa[e.n%7];return e.day=this.dayKey(),e.n++,this.give(t)}give(e){let t=this.s;if(e.coins){let i=Math.max(e.coins,Math.round(this.income()*60));return this.gain(i),{...e,coins:i}}return e.boost?(t.boost[e.boost]=Math.max(t.boost[e.boost]||0,e.mins*60),e):e.outfit?(t.outfits.includes(e.outfit)||t.outfits.push(e.outfit),t.outfit=e.outfit,e):{...e,animal:this.visitor(e.r,0)}}tick(e){let t=this.s,i=[];t.time+=e,t.play.t+=e,this.gain(this.income()*e);for(let a in t.boost)t.boost[a]>0&&(t.boost[a]-=e,t.boost[a]<=0&&(t.boost[a]=0,i.push("end:"+a)));for(let a in t.wait)t.wait[a]>0&&(t.wait[a]=Math.max(0,t.wait[a]-e));if(this.boosted("auto"))for(this.autoT=(this.autoT||0)+e;this.autoT>this.every();)this.autoT-=this.every(),t.range+=this.perHit();let n=t.rush;t.rush-=e,n>0&&t.rush<=0&&i.push("rush"),t.rush<=-Si.rushFor&&(t.rush=Si.rush,i.push("rushend"));let s=t.round;return t.round-=e,s>15&&t.round<=15&&i.push("soon"),t.round<=0&&(t.round=Si.round,i.push("round")),i}get rushing(){return this.s.rush<=0}newStars(){this.s.star=We.map((e,t)=>{let i=Ot[t].filter(n=>pe[n].r>=3);return i[Math.floor(this.rand()*i.length)]})}pickWild(e){let t=this.s,i=Ot[e],n=i.map(a=>{let o=pe[a].r;return Wa[o]*(t.star[e]===a?Si.starX:1)*(this.rushing&&o>=3?Si.rushX:1)}),s=this.rand()*n.reduce((a,o)=>a+o,0);for(let a=0;a<i.length;a++)if(s-=n[a],s<=0)return i[a];return i[0]}};var qa=r=>window.__ASSETS&&window.__ASSETS[r]||"assets/"+r,gd=r=>{let e=atob(r),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t};async function xr(r){let e=window.__ASSETS;return e&&e[r+".gz"]?await new Response(new Blob([gd(e[r+".gz"].split(",")[1])]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e&&e[r]?gd(e[r].split(",")[1]).buffer:(await fetch("assets/"+r)).arrayBuffer()}async function Ya(r){let[e,t]=await Promise.all([xr(r+".json"),xr(r+".bin")]);return{man:JSON.parse(new TextDecoder().decode(e)),bin:t}}Ge.enabled=!1;var $e=r=>[parseInt(r.slice(1,3),16)/255,parseInt(r.slice(3,5),16)/255,parseInt(r.slice(5,7),16)/255],Kh=r=>new Ie(...$e(r)),hi=(r,e,t)=>[r[0]+(e[0]-r[0])*t,r[1]+(e[1]-r[1])*t,r[2]+(e[2]-r[2])*t],yr=r=>()=>(r=r*1664525+1013904223>>>0,r/4294967296),bd=null,Vn=new Map,Md=r=>{bd=r,Vn.clear()};function _r(r,e){let t=r.man[e];if(!t)throw new Error("no model "+e);let i=new Uint16Array(r.bin,t.p,t.v*3),n=new Float32Array(t.v*3),s=new Int8Array(r.bin,t.n,t.v*3),a=new Float32Array(t.v*3),o=new Uint8Array(r.bin,t.c,t.v*3),l=new Float32Array(t.v*3);for(let h=0;h<n.length;h++)n[h]=t.lo[h%3]+i[h]/65535*t.s[h%3],a[h]=s[h]/127,l[h]=o[h]/255;return{p:n,n:a,c:l,c8:o,n8:s,idx:new Uint16Array(r.bin,t.x,t.i),v:t.v,i:t.i,lo:t.lo,hi:t.lo.map((h,c)=>h+t.s[c]),part:t.t!==void 0?new Uint8Array(r.bin,t.t,t.v):null,piv:t.pv!==void 0?new Int16Array(r.bin,t.pv,t.v*3):null,glow:t.g!==void 0?new Uint8Array(r.bin,t.g,t.v):null}}var As=r=>(Vn.has(r)||Vn.set(r,_r(bd,r)),Vn.get(r)),Gn=(r,e)=>{if(Vn.has(r))return Vn.get(r);let t=e().toNonIndexed(),i=t.attributes.position.array,n=t.attributes.normal.array,s=i.length/3;t.computeBoundingBox();let a={p:i,n,c:new Float32Array(s*3).fill(1),idx:Uint16Array.from({length:s},(o,l)=>l),v:s,i:s,lo:t.boundingBox.min.toArray(),hi:t.boundingBox.max.toArray()};return Vn.set(r,a),a},Me={box:(r,e,t)=>Gn(`b${r},${e},${t}`,()=>new rn(r,e,t).translate(0,e/2,0)),cyl:(r,e,t,i=10)=>Gn(`c${r},${e},${t},${i}`,()=>new ln(r,e,t,i,1).translate(0,t/2,0)),cone:(r,e,t=7)=>Gn(`k${r},${e},${t}`,()=>new lr(r,e,t,1).translate(0,e/2,0)),ball:(r,e=8,t=6)=>Gn(`s${r},${e},${t}`,()=>new Hi(r,e,t)),disc:(r,e=10)=>Gn(`d${r},${e}`,()=>new or(r,e).rotateX(-Math.PI/2)),ring:(r,e,t=28)=>Gn(`r${r},${e},${t}`,()=>new dr(r,e,t).rotateX(-Math.PI/2)),torus:(r,e,t=24,i=8)=>Gn(`t${r},${e},${t},${i}`,()=>new pr(r,e,i,t))},Za=new _e,Hm=new zt,Gm=new wt,Vm=new E,vd=new E,xd=new Pe,fn=new E,At=class{constructor(){this.P=[],this.N=[],this.C=[],this.G=[],this.I=[],this.n=0}add(e,t={}){typeof e=="string"&&(e=As(e));let i=t.s??1,n=this.n;Za.compose(Vm.set(t.x||0,t.y||0,t.z||0),Hm.setFromEuler(Gm.set(t.rx||0,t.ry||0,t.rz||0,"YXZ")),Array.isArray(i)?vd.set(...i):vd.set(i,i,i)),xd.getNormalMatrix(Za);let s=t.tint&&(typeof t.tint=="string"?$e(t.tint):t.tint),a=Math.max(1e-6,e.hi[1]-e.lo[1]),o=t.shade??.12;for(let h=0;h<e.v;h++){let c=h*3,d=e.c[c],u=e.c[c+1],f=e.c[c+2],m=(e.p[c+1]-e.lo[1])/a;if(t.map){let x=t.map(d,u,f,m);d=x[0],u=x[1],f=x[2]}if(s&&(d*=s[0],u*=s[1],f*=s[2]),o){let x=1-o*(1-m);d*=x,u*=x,f*=x}fn.set(e.p[c],e.p[c+1],e.p[c+2]).applyMatrix4(Za),this.P.push(fn.x,fn.y,fn.z),fn.set(e.n[c],e.n[c+1],e.n[c+2]).applyMatrix3(xd).normalize(),this.N.push(fn.x,fn.y,fn.z),this.C.push(d,u,f),this.G.push(t.glow??(e.glow?e.glow[h]/255:0))}let l=Za.determinant()<0;for(let h=0;h<e.i;h+=3)this.I.push(n+e.idx[h],n+e.idx[h+(l?2:1)],n+e.idx[h+(l?1:2)]);return this.n+=e.v,this}tri(e,t,i,n,s,a,o=0){let l=t[0]-e[0],h=t[1]-e[1],c=t[2]-e[2],d=i[0]-e[0],u=i[1]-e[1],f=i[2]-e[2],m=h*f-c*u,x=c*d-l*f,v=l*u-h*d,p=Math.hypot(m,x,v)||1;m/=p,x/=p,v/=p;let g=this.n;for(let[y,_]of[[e,n],[t,s||n],[i,a||n]])this.P.push(y[0],y[1],y[2]),this.N.push(m,x,v),this.C.push(_[0],_[1],_[2]),this.G.push(o);this.I.push(g,g+1,g+2),this.n+=3}quad(e,t,i,n,s,a){this.tri(e,t,i,s,s,s,a),this.tri(e,i,n,s,s,s,a)}build(e){let t=new je,i=this.n,n=new Uint8Array(i*4),s=new Int8Array(i*4);for(let o=0;o<i;o++){let l=o*3,h=this.G[o],c=this.C[l],d=this.C[l+1],u=this.C[l+2];if(e){let f=Wm(e,this.N[l],this.N[l+1],this.N[l+2]);c*=f[0]*(1-h)+h,d*=f[1]*(1-h)+h,u*=f[2]*(1-h)+h}n[o*4]=Math.min(255,c*255),n[o*4+1]=Math.min(255,d*255),n[o*4+2]=Math.min(255,u*255),n[o*4+3]=h*255,s[o*4]=this.N[l]*127,s[o*4+1]=this.N[l+1]*127,s[o*4+2]=this.N[l+2]*127}t.setAttribute("position",new Ve(new Float32Array(this.P),3)),e||t.setAttribute("normal",new Ms(new ir(s,4),3,0,!0));let a=new ir(n,4);return t.setAttribute("color",new Ms(a,3,0,!0)),e||t.setAttribute("glow",new Ms(a,1,3,!0)),t.setIndex(i>65535?new Ve(new Uint32Array(this.I),1):new Ve(new Uint16Array(this.I),1)),t.computeBoundingSphere(),t.computeBoundingBox(),this.P=this.N=this.C=this.G=this.I=null,t}},yd=[0,0,0],Wm=(r,e,t,i)=>{let n=Math.max(0,e*r.sun[0]+t*r.sun[1]+i*r.sun[2])*r.ks,s=t*.5+.5;for(let a=0;a<3;a++)yd[a]=(r.ground[a]*(1-s)+r.sky[a]*s)*r.kh+r.sunc[a]*n;return yd},wi={sun:new E(.42,.78,.47).normalize().toArray(),ks:.62,kh:.62,sky:$e("#f2f7ff"),ground:$e("#b7a6c9"),sunc:$e("#fff1d2")},Ka={color:{value:Kh("#c4e9ff")},near:{value:90},far:{value:2300},max:{value:.5}},Yh={hzC:Ka.color,hzN:Ka.near,hzF:Ka.far,hzM:Ka.max},Ja=`uniform vec3 hzC; uniform float hzN, hzF, hzM; float hazeAt(float d){ return hzM * smoothstep(hzN, hzF, d); }
`,Xm=`uniform float opacity;
#include <common>
#include <color_pars_fragment>
void main() { gl_FragColor = vec4(vColor.rgb, opacity); }`;function Rs(r,e={}){let t=r?new Xt({vertexColors:!0,...e}):new On({vertexColors:!0,...e});return t.onBeforeCompile=i=>{if(Object.assign(i.uniforms,Yh),r){i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 diffuse;
`+Ja).replace("#include <fog_vertex>","vColor.rgb = mix(vColor.rgb * diffuse, hzC, hazeAt(-mvPosition.z));"),i.fragmentShader=Xm;return}i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float glow; varying vec2 vGH;
`+Ja).replace("#include <fog_vertex>","vGH = vec2(glow, hazeAt(-mvPosition.z));"),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vGH; uniform vec3 hzC;`).replace("#include <opaque_fragment>",`outgoingLight = mix(outgoingLight, diffuseColor.rgb, vGH.x); outgoingLight = mix(outgoingLight, hzC, vGH.y);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>r?"bl":"bf",t}var Zh=`attribute vec4 part; attribute vec4 iA, iB; // part: pivot xyz, kind. iA: walk phase, stride, flap, time. iB: tint kind, flash, glow pulse, -
mat3 rx(float a){ float s = sin(a), c = cos(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); } mat3 ry(float a){ float s = sin(a), c = cos(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); } mat3 rz(float a){ float s = sin(a), c = cos(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }
mat3 swing(){ float k = part.w; if (k < .5) return mat3(1.); if (k < 1.5) return rx(sin(iA.x) * iA.y); if (k < 2.5) return rx(-sin(iA.x) * iA.y); if (k < 3.5) return ry(sin(iA.w * 5.) * .32) * rx(sin(iA.w * 2.3) * .08); if (k < 4.5) return rz(sin(iA.w * 11.) * iA.z); if (k < 5.5) return rz(-sin(iA.w * 11.) * iA.z); if (k < 6.5) return rx(sin(iA.w * 2.) * .06); return rx(.05 + sin(iA.w * 2.6) * .09); }
`,_d=`vec3 dye(vec3 c, vec3 p){ if (iB.x < .5) return c; float l = dot(c, vec3(.35, .5, .15)); if (iB.x < 1.5) return mix(vec3(.42,.47,.58), vec3(1.0,1.02,1.08), smoothstep(.05, .9, l)); if (iB.x < 2.5) return mix(vec3(.62,.3,.03), vec3(1.08,.88,.32), smoothstep(.05, .85, l)); vec3 r = .5 + .5 * cos(6.283 * (p.y * .42 + p.x * .16 + iA.w * .22 + vec3(0., .33, .67))); return mix(r * (.35 + l * .9), vec3(l), .12); }
`;function Sd(r){let e={uL:{value:new E(...wi.sun)}};if(r)return new pt({uniforms:{...Yh,...e},vertexColors:!0,vertexShader:Zh+Ja+_d+"uniform vec3 uL; attribute float glow; varying vec3 v; void main(){ mat3 w = swing(); vec3 p = w * (position - part.xyz) + part.xyz; vec3 n = normalize(mat3(instanceMatrix) * (w * normal)); vec4 m = viewMatrix * modelMatrix * (instanceMatrix * vec4(p, 1.)); vec3 lit = mix(vec3(.52,.47,.58), vec3(.68,.7,.74), n.y * .5 + .5) + vec3(.6,.565,.49) * max(dot(n, uL), 0.); vec3 c = dye(color, position); c = mix(c * lit, c, max(glow, iB.z)); v = mix(mix(c, vec3(1.), iB.y), hzC, hazeAt(-m.z)); gl_Position = projectionMatrix * m; }",fragmentShader:"varying vec3 v; void main(){ gl_FragColor = vec4(v, 1.); }"});let t=new On({vertexColors:!0});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,Yh),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+Zh+Ja+_d+"attribute float glow; varying vec3 vG; varying vec3 vNv;").replace("#include <beginnormal_vertex>","mat3 sw = swing(); vec3 objectNormal = sw * normal;").replace("#include <begin_vertex>","vec3 transformed = sw * (position - part.xyz) + part.xyz; vColor = dye(color, position);").replace("#include <color_vertex>","").replace("#include <fog_vertex>","vG = vec3(max(glow, iB.z), iB.y, hazeAt(-mvPosition.z)); vNv = normalize(transformedNormal);"),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG; varying vec3 vNv; uniform vec3 hzC;`).replace("#include <opaque_fragment>",`outgoingLight = max(outgoingLight, diffuseColor.rgb * .5) + diffuseColor.rgb * .16 * pow(1. - abs(normalize(vNv).z), 2.); outgoingLight = mix(outgoingLight, diffuseColor.rgb, vG.x); outgoingLight = mix(mix(outgoingLight, vec3(1.), vG.y), hzC, vG.z);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"cf",t}function wd(){let r=new tr({depthPacking:Qu});return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+Zh).replace("#include <begin_vertex>","mat3 sw = swing(); vec3 transformed = sw * (position - part.xyz) + part.xyz;")},r}var Qa=28,Qh=null,Td=r=>{Qh=r},ci=r=>{let e=Qh.man[r];return{h:e.lo[1]+e.s[1],w:e.s[0],d:e.s[2]}},Jh=new Map;function jm(r){if(Jh.has(r))return Jh.get(r);let e=_r(Qh,r),t=new je,i=new Float32Array(e.v*4);for(let n=0;n<e.v;n++){for(let s=0;s<3;s++)i[n*4+s]=e.piv[n*3+s]/4e3;i[n*4+3]=e.part[n]}return t.setAttribute("position",new Ve(e.p,3)),t.setAttribute("normal",new Ve(e.n8,3,!0)),t.setAttribute("color",new Ve(e.c8,3,!0)),t.setAttribute("glow",new Ve(e.glow,1,!0)),t.setAttribute("part",new Ve(i,4)),t.setIndex(new Ve(e.idx,1)),Jh.set(r,t),t}var eo=class{constructor(e,t){this.scene=e,this.kinds=new Map,this.setLight(t),this.count=0}setLight(e){this.light=e;let t=this.mat;this.mat=Sd(e),this.dep=e?null:wd();for(let i of this.kinds.values())i.mesh.material=this.mat,i.mesh.castShadow=!e,this.dep&&(i.mesh.customDepthMaterial=this.dep);t&&t.dispose()}kind(e){let t=this.kinds.get(e);if(t)return t;let i=jm(e),n=new je;for(let l in i.attributes)n.setAttribute(l,i.attributes[l]);n.setIndex(i.index);let s=new ei(new Float32Array(Qa*4),4),a=new ei(new Float32Array(Qa*4),4);s.setUsage(Ha),a.setUsage(Ha),n.setAttribute("iA",s),n.setAttribute("iB",a);let o=new on(n,this.mat,Qa);return o.instanceMatrix.setUsage(Ha),o.frustumCulled=!1,o.castShadow=!this.light,this.dep&&(o.customDepthMaterial=this.dep),o.count=0,o.matrixAutoUpdate=!1,this.scene.add(o),t={mesh:o,a:s,b:a,n:0},this.kinds.set(e,t),t}begin(){for(let e of this.kinds.values())e.n=0;this.count=0}draw(e,t,i=0,n=0,s=0,a=0,o=0,l=0,h=0){let c=this.kind(e);if(c.n>=Qa)return;let d=c.n++;c.mesh.instanceMatrix.array.set(t.elements,d*16);let u=c.a.array,f=c.b.array,m=d*4;u[m]=i,u[m+1]=n,u[m+2]=s,u[m+3]=a,f[m]=o,f[m+1]=l,f[m+2]=h,this.count++}end(){for(let e of this.kinds.values())if(e.mesh.count=e.n,e.mesh.visible=e.n>0,e.n){let t=(i,n)=>{i.clearUpdateRanges(),i.addUpdateRange(0,e.n*n),i.needsUpdate=!0};t(e.mesh.instanceMatrix,16),t(e.a,4),t(e.b,4)}}};var Rd=null,Cd=r=>{Rd=r},ec=[[0,0,0],[.0836,.1763,-.0288],[-.0836,.1763,-.0288],[0,.1763,-.0288],[.0999,.2878,-.0173],[-.0999,.2878,-.0173],[0,.3433,-.0024]],Ed=[-1,0,0,0,3,3,3],tc=new Map,qm=new wt,G0=new zt;function Ad(r){if(tc.has(r))return tc.get(r);let e=_r(Rd,r),t=new je,i=new Uint8Array(e.v*4),n=new Uint8Array(e.v*4);for(let s=0;s<e.v;s++)i[s*4]=e.part[s],n[s*4]=255;return t.setAttribute("position",new Ve(e.p,3)),t.setAttribute("normal",new Ve(e.n8,3,!0)),t.setAttribute("color",new Ve(e.c8,3,!0)),t.setAttribute("skinIndex",new Ve(i,4)),t.setAttribute("skinWeight",new Ve(n,4,!0)),t.setIndex(new Ve(e.idx,1)),t.boundingSphere=new St(new E(0,.4,0),1),tc.set(r,t),t}function Pd(r){if(!r){let t=new On({vertexColors:!0});return t.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = max(outgoingLight, diffuseColor.rgb * .62);
#include <opaque_fragment>`)},t}let e=new Xt({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.uL={value:new E(...wi.sun)},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uL;`).replace("#include <fog_vertex>","vec3 on = normal; mat4 bm = boneTexture_(skinIndex.x); on = mat3(bm) * on; vec3 wn = normalize(mat3(modelMatrix) * on); vColor.rgb *= mix(vec3(.56,.5,.62), vec3(.7,.71,.75), wn.y * .5 + .5) + vec3(.58,.54,.47) * max(dot(wn, uL), 0.);").replace("boneTexture_","getBoneMatrix"),t.vertexShader=t.vertexShader.replace("#include <skinnormal_vertex>","#include <skinnormal_vertex>")},e.customProgramCacheKey=()=>"pl",e}var Cs=class{constructor(e,t,i){this.root=new It,this.body=new It,this.root.add(this.body),this.body.scale.setScalar(i),this.scale=i,this.bones=ec.map((n,s)=>{let a=new nr,o=Ed[s];return a.position.set(...o<0?n:n.map((l,h)=>l-ec[o][h])),a}),Ed.forEach((n,s)=>(n<0?this.body:this.bones[n]).add(this.bones[s])),this.skel=new wa(this.bones,ec.map(n=>new _e().makeTranslation(-n[0],-n[1],-n[2]))),this.mesh=new Ma(Ad(e),t),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.body.add(this.mesh),this.mesh.bind(this.skel,new _e),this.id=e,this.hand=new It,this.hand.position.set(-.155,-.035,.03),this.bones[5].add(this.hand),this.pose=new Float32Array(21),this.out=new Float32Array(21),this.state="idle",this.t=0,this.time=Math.random()*9,this.phase=0,this.sq=0,this.sqv=0,this.kick=0,this.air=!1}wear(e){e!==this.id&&(this.id=e,this.mesh.geometry=Ad(e))}set(e){e!==this.state&&(this.state=e,this.t=0)}squash(e){this.sqv+=e}update(e,t=0){this.t+=e,this.time+=e;let i=this.pose,n=this.time,s=this.t;i.fill(0);let a=(x,v,p=0,g=0)=>{i[x*3]=v,i[x*3+1]=p,i[x*3+2]=g},o=0,l=16,h=this.carrying,c=this.armed&&!h,d=t>.4&&!this.air;d&&(this.phase+=e*(5.5+t*1.35));let u=Math.sin(this.phase),f=Math.cos(this.phase);if(this.air)a(1,-.7),a(2,.5),a(3,.08),a(4,0,0,.9),a(5,0,0,-.9),l=20;else if(d)a(1,u*.95),a(2,-u*.95),a(3,.16,u*.12,0),a(6,-.1,-u*.1,0),a(4,-u*.9,0,-.75),a(5,u*.9,0,.75),o=Math.abs(f)*.028,l=30;else{let x=Math.sin(n*2.1);a(3,0,0,x*.012),a(4,0,0,-.95+x*.05),a(5,0,0,.95-x*.05),a(6,x*.03,Math.sin(n*.7)*.22,0)}if(h?(a(4,-.35,0,1.25),a(5,-.35,0,-1.25),i[9]*=.4):c&&(a(5,0,1.12+(d?u*.05:0),-.12),this.state==="aim"&&(a(4,0,-1,-.1),a(3,0,-.2,0),a(6,0,.2,0),i[15]-=this.kick*.5,i[9]=-this.kick*.16)),this.state==="cheer"){let x=Math.sin(s*11);a(4,0,0,1.15+x*.22),a(5,0,0,-1.15-x*.22),o=Math.abs(Math.sin(s*7))*.1,a(6,-.15,0,0),s>1.5&&this.set("idle")}else this.state==="wave"&&a(5,0,0,-1+Math.sin(n*9)*.35);this.kick*=Math.exp(-e*11);let m=1-Math.exp(-l*e);for(let x=0;x<21;x++)this.out[x]+=(i[x]-this.out[x])*m;for(let x=0;x<7;x++)this.bones[x].quaternion.setFromEuler(qm.set(this.out[x*3],this.out[x*3+1],this.out[x*3+2]));this.bones[0].position.y=o;for(let x=Math.min(e,.1);x>1e-6;x-=1/120){let v=Math.min(x,.008333333333333333);this.sqv+=(-this.sq*420-this.sqv*22)*v,this.sq+=this.sqv*v}this.sq=Math.max(-.3,Math.min(.35,this.sq)),this.body.scale.set(this.scale*(1+this.sq*.5),this.scale*(1-this.sq),this.scale*(1+this.sq*.5))}};var to=Math.PI*2,Pi=(r,e,t)=>r+(e-r)*t,Ps=(r,e,t)=>Math.max(e,Math.min(t,r)),Id=(r,e,t)=>{let i=Ps((t-r)/(e-r),0,1);return i*i*(3-2*i)},ii={x:36,z:64},Bt=r=>17+.07*Math.max(0,r),ht=r=>{if(r>=0)return 0;let e=-r;return-1.5+7e-5*e*e},sc=r=>{let e=0;for(let t=0;t<We.length;t++)r>=We[t].from&&(e=t);return e},no=r=>r+1<We.length?We[r+1].from:Vi,mn=[1,1.12,1.3,1.6,2,2.6,3.3],Ld=[["#93d957","#7fca48","#c79a6b","#a97b52","#6cc04a"],["#f0cd72","#e3b957","#d08a50","#b06d3c","#dcb552"],["#58b953","#47a647","#8b8768","#6d6a52","#359247"],["#ffe7ae","#f8d890","#e7c79c","#cba877","#57c485"],["#f3f9ff","#dcebfb","#9db2d3","#7f95ba","#ffffff"],["#6b525c","#59434f","#4a3943","#382b35","#7d5550"],["#a9d455","#93c247","#c6765a","#a45b44","#84b742"]].map(r=>r.map($e)),Ym=$e("#3fc9de"),Zm=$e("#6fe0ea"),Ud=(r,e,t)=>{if(e>r&&t>r*.7){let i=.5+e*.62;return[.4*i,.8*i,.29*i]}if(r>e&&r>t&&e>t*.95&&r-t<.5){let i=.45+r*.62;return[.72*i,.47*i,.29*i]}return[r,e,t]},Km=new Set("fred fyel fpur fred2 fyel2 fpur2 mush musht mushtan".split(" ")),Jm=(r,e,t)=>e>r&&t>r*.7?Ud(r,e,t):[r,e,t],Qm=new Set("stallr stallg carth fountain lantern gift giftb hedge windmill tent tentc bucket barrel box signpost snowa snowb snowc snowpile snowman snowflat xrockm xrocks".split(" ")),ic=r=>Qm.has(r)?null:Km.has(r)?Jm:Ud,io=r=>r<=0?0:r<1.2?3.4*r/1.2:r<3.5?Pi(3.4,6.2,(r-1.2)/2.3):r<8?Pi(6.2,9.6,(r-3.5)/4.5):r<16?Pi(9.6,14,(r-8)/8):Pi(14,18,Math.min(1,(r-16)/18)),nc=class{constructor(){this.c=document.createElement("canvas"),this.c.width=2048,this.c.height=1024,this.x=this.c.getContext("2d"),this.px=0,this.py=0,this.rh=0,this.P=[],this.U=[],this.I=[]}cell(e,t,i){this.px+e>2048&&(this.px=0,this.py+=this.rh+4,this.rh=0);let n=this.px,s=this.py;this.px+=e+4,this.rh=Math.max(this.rh,t);let a=this.x;return a.save(),a.translate(n,s),a.beginPath(),a.rect(0,0,e,t),a.clip(),i(a,e,t),a.restore(),[n/2048,1-(s+t)/1024,(n+e)/2048,1-s/1024]}quad(e,t,i,n,s,a,o=0,l=0){let h=this.P.length/3,c=new _e().makeRotationFromEuler(new wt(l,o,0,"YXZ")).setPosition(t,i,n),d=new E;for(let[u,f]of[[-1,-1],[1,-1],[1,1],[-1,1]])d.set(u*s/2,f*a/2,0).applyMatrix4(c),this.P.push(d.x,d.y,d.z);this.U.push(e[0],e[1],e[2],e[1],e[2],e[3],e[0],e[3]),this.I.push(h,h+1,h+2,h,h+2,h+3)}mesh(){let e=new je;e.setAttribute("position",new Ee(this.P,3)),e.setAttribute("uv",new Ee(this.U,2)),e.setIndex(this.I);let t=new Dn(this.c);t.anisotropy=4;let i=new Ye(e,new Xt({map:t,transparent:!0,alphaTest:.4}));return i.matrixAutoUpdate=!1,i}},Wn=(r,e,t,i,n,s=18)=>{r.fillStyle=n,r.beginPath(),r.roundRect(0,0,e,t,s),r.fill(),r.fillStyle=i,r.beginPath(),r.roundRect(8,8,e-16,t-16,Math.max(0,s-6)),r.fill()},Lt=(r,e,t,i,n,s,a,o="center",l=700)=>{r.font=`${l} ${n}px Fredoka, sans-serif`,r.textAlign=o,r.textBaseline="middle",r.lineJoin="round",a&&(r.strokeStyle=a,r.lineWidth=n*.2,r.strokeText(e,t,i)),r.fillStyle=s,r.fillText(e,t,i)},Ae={spot:{x:0,z:3.4,r:2.1},ring:{x:4.4,z:20.5,r:1.2},target:{x:4.4,z:15.4},pen:{x0:9,x1:28,z0:21,z1:38,gate:[25.4,32.6]},upPen:{x:6.3,z:36.6,r:1.1},upTarget:{x:8.6,z:17.4,r:1.1},blasters:{x:-11.6,z:15.4,r:2},boosts:{x:-16.6,z:25,r:2},trails:{x:-16.6,z:35.5,r:2},free:{x:-10,z:45,r:2}},Is=[{x0:13,x1:29,z0:45,z1:57,gate:[49,53],name:"Ranger Poppy"},{x0:-6,x1:9,z0:49,z1:60,gate:null,name:"Ranger Moss"},{x0:-30,x1:-15,z0:47,z1:59,gate:[51,55],name:"Ranger Tess"}],so=class{constructor(e,t){this.group=new It,e.add(this.group),this.light=t,this.mat=Rs(t),this.bake=t?wi:null,this.solids=[],this.chunks=[],this.ground(),this.plants(),this.camp(),this.signs(),this.sky(),this.far(),this.lines()}split(e,t,i){let n=e.geometry,s=n.attributes.position.array,a=n.index?n.index.array:null,o=a?a.length:s.length/3,l=new Map,h=new It;for(let c=0;c<o;c+=3){let d=a?a[c]:c,u=a?a[c+1]:c+1,f=a?a[c+2]:c+2,m=(s[d*3]+s[u*3]+s[f*3])/3,x=(s[d*3+2]+s[u*3+2]+s[f*3+2])/3,v=Math.floor(m/t+.5)+","+Math.floor(x/i);l.has(v)||l.set(v,[]),l.get(v).push(d,u,f)}for(let c of l.values()){let d=new je;for(let x in n.attributes)d.setAttribute(x,n.attributes[x]);d.setIndex(c);let u=new qt,f=new E;for(let x of c)u.expandByPoint(f.set(s[x*3],s[x*3+1],s[x*3+2]));d.boundingBox=u,d.boundingSphere=u.getBoundingSphere(new St);let m=new Ye(d,e.material);m.matrixAutoUpdate=!1,m.castShadow=e.castShadow,m.receiveShadow=e.receiveShadow,h.add(m)}return this.group.remove(e),h.matrixAutoUpdate=!1,this.group.add(h),h}mesh(e,t={}){let i=new Ye(e.build(this.bake),t.mat||this.mat);return i.matrixAutoUpdate=!1,this.light||(i.castShadow=t.cast!==!1,i.receiveShadow=t.recv!==!1),this.group.add(i),i}ground(){let e=yr(7),t=[],i=(l,h,c,d,u,f)=>{let m=[0,1.2,3.5,8,16,34],x=[],v=l>ii.z?io((l-ii.z)*.9):u>Vi?io((u-Vi)/9)*6:0;for(let g of[-1,1]){let y=[];for(let _=0;_<m.length;_++){let S=_?.82+e()*.36:1;y.push([g*(h+m[_]*d*(_?.9+e()*.2:1)),c+Math.max(io(m[_])*d*S,v*(.85+e()*.3)),l+(_?(e()-.5)*3*d*(l===0||l===.02?0:1):0)])}x[g<0?"l":"r"]=y}let p=[-.76,-.54,-.3,-.1,.1,.3,.54,.76].map((g,y)=>[g*h+(y&&y<7&&u!==0?(e()-.5)*h*.09:0),c+v*(.85+e()*.3)+(u>12&&f!==3?(e()-.5)*.2*d:0)-(f===3&&Math.abs(g)>.7&&u>305&&u<495?.5:0),l]);t.push({p:[...x.l.slice().reverse(),...p,...x.r],z:l,d:u,zi:f})};for(let l=108;l>.5;l-=8)i(l,ii.x+(l>ii.z,0),0,1,0,-1);i(.02,ii.x,0,1,0,-1);let n=[];for(let l=0;l<Vi;l+=5+l*.018)n.push(l);for(let l of We)l.from&&n.push(l.from-.02,l.from+.02);n.sort((l,h)=>l-h);for(let l of n)i(-l,Bt(l),ht(-l),1+l/420,l,sc(l+.01));for(let l of[Vi,1530,1580,1660])i(-l,Bt(l),ht(-Vi),4.5,l,6);let s=new At,a=0,o=l=>{if(s.n){let h=this.mesh(s,{cast:l});h.renderOrder=5}s=new At,a=0};for(let l=0;l+1<t.length;l++){let h=t[l],c=t[l+1],d=c.zi<0?0:c.zi,u=Ld[d],f=c.zi<0,m=h.p.length;for(let x=0;x+1<m;x++){let v=x>=5&&x<m-6,p=x<5?4-x:x-(m-6),g=h.p[x],y=h.p[x+1],_=c.p[x],S=c.p[x+1],b=e(),R;v?(R=d===3&&!f&&(x===5||x===m-7)&&c.d>306&&h.d<494?hi(Ym,Zm,b*.7):hi(u[0],u[1],f?(Math.floor(h.z/8)+x&1?.12:.5)+b*.12:b),f&&h.z>ii.z&&(R=hi(u[4],u[1],b*.5)),h.zi<0&&c.zi>=0&&(R=u[3])):R=p<2?hi(u[2],u[3],b):p<3?hi(u[2],u[4],.45+b*.4):hi(u[4],u[1],b*.4);let P=hi(R,v?u[0]:[1,1,1],v?e()*.5:e()*.08);l+x&1?(s.tri(g,y,S,R),s.tri(g,S,_,P)):(s.tri(g,y,_,R),s.tri(y,S,_,P))}a++,c.zi!==(t[l+2]||{}).zi&&o(!1)}o(!1)}plants(){this.small=[],this.hills=[];let e=f=>{let m=$e(f);return(x,v,p)=>{let g=x*.3+v*.5+p*.2;return[m[0]*(.45+g),m[1]*(.45+g),m[2]*(.45+g)]}},t=(f,m=!0)=>{let x=$e(f);return(v,p,g)=>{if(m&&!(p>v&&p>g))return[v,p,g];let y=.55+p*.62;return[x[0]*y,x[1]*y,x[2]*y]}},i=(f,m,x,v)=>m>f||v>.55?[.9+v*.1,.95+v*.05,1]:[f,m,x],n=e("#6a5560"),s=t("#e8b84a"),a=t("#2fa64f"),o=e("#ff7d9c"),l=e("#ffb04d"),h=(f,m,x)=>m>f?[1,.45,.14]:[f*.45,m*.36,x*.42],c=t("#5fc23c"),d=[{e:[["oak",1],["tree",.95],["fat",1],["bushl",1],["rocka",.9],["simple",1],["logl",1.2],["bush",1.1]],m:[["fred",1],["fyel",1],["fpur",1],["grass",1],["grassl",.8],["rocks",1],["mush",.9],["fyel2",1]],h:[["oak",1.2],["talltree",1.1],["fat",1.2]]},{e:[["plateaufall",1.05],["rockb",1.1,e("#d99a5e")],["cactus",1.1],["tall1",.8,e("#cf8a50")],["grassl",1.4,s],["stumpo",1],["plateaufall",1.2],["rockc",1,e("#d99a5e")]],m:[["grass",1.2,s],["cactuss",.8],["rocks2",1,e("#d99a5e")],["grassl",1,s],["ferns",.9,s]],h:[["plateaufall",1.4],["tall2",1.2,e("#cf8a50")],["cactus",1.4]]},{e:[["palm",1.1],["thin",1,a],["talltree",1.1,a],["fern",1.5,a],["head",1],["palmb",1.1],["column",1],["fat",1.1,a],["fern",1.3,a]],m:[["ferns",1.2,a],["mush",1.2],["fpur",1.2],["leafs",1,a],["log",1.2],["fred",1.2]],h:[["talltree",1.6,a],["palmt",1.4],["fat",1.6,a]]},{e:[["palmb",1],["palm",1],["sandb",1.1],["canoe",1],["palms",1],["cactus",1,o],["sandc",1.2],["barrel",1],["cactus",1.1,l]],m:[["cactuss",.7,o],["sanda",.7],["cactuss",.6,l],["ferns",.8],["rocks",.9,e("#f0d3a0")]],h:[["palmt",1.2],["bushl",1.6],["palms",1.4]]},{e:[["snowb",1],["snowc",1],["tall2",.8,e("#b9cde8")],["snowa",1],["pinea",1,i],["snowpile",1.8],["tall3",.9,e("#a9c0e2")],["snowman",.9],["pinec",1.1,i]],m:[["snowpile",1],["rocks",1.1,e("#c3d4ec")],["xrockm",.7],["snowflat",1]],h:[["snowc",1.5],["pinea",1.4,i],["tall2",1.6,e("#a9c0e2")]]},{e:[["tall1",1,n],["stonec",1.1,n],["trunk",1.1,n],["rockb",1.3,n],["tall3",1,n],["cactus",1.1,h],["stoneb",1.2,n]],m:[["rocks",1.2,n],["rocks2",1.1,n],["cactuss",.7,h]],h:[["tall1",1.6,n],["stonec",1.8,n],["trunk",1.6,n]]},{e:[["palmt",1.1],["fern",2,c],["tall2",1.2,e("#c98062")],["plateau",1.2],["palm",1.1],["stonec",1.2,e("#c98062")],["mushtan",2],["fern",1.7,c]],m:[["ferns",1.6,c],["rocks",1.2,e("#c98062")],["leafs",1.2,c],["fred2",1.6]],h:[["palmt",1.5],["plateau",1.6],["tall3",1.8,e("#c98062")]]}];this.shades=new At;let u=this.shades;d.forEach((f,m)=>{let x=new At,v=new At,p=new At,g=yr(91+m*17),y=We[m].from,_=no(m),S=mn[m],b=_-y,R=(N,L,W,B,$)=>{let q=As(N[0]),ie=ht(-W),te=N[1]*B;return $.add(q,{x:L,y:ie-.05,z:-W,ry:g()*to,s:te,map:N[2]||ic(N[0]),shade:.22}),q},P=Math.round(Ps(b/(7.5*S),9,15));for(let N of[-1,1])for(let L=0;L<P;L++){let W=y+4*S+(L+.2+g()*.6)/P*(b-8*S),B=f.e[(L+(N>0?3:0))%f.e.length],$=N*(Bt(W)*(.86+g()*.1));m===0&&W<14||(R(B,$,W,S*(.88+g()*.3),x),this.shade(u,$,W,1.3*S*B[1],Ld[m][1]))}let D=[26,22,26,22,20,20,24][m];for(let N=0;N<D;N++){let L=y+3+(N+g())/D*(b-6),W=f.m[N%f.m.length],B=(g()*2-1)*Bt(L)*.76;R(W,B,L,S*(.8+g()*.3),v)}let G=9;for(let N of[-1,1])for(let L=0;L<G;L++){let W=y+(L+g())/G*b,B=1+W/420,$=8+g()*12,q=f.h[L%f.h.length];p.add(As(q[0]),{x:N*(Bt(W)+$*B),y:ht(-W)+io($)*B*.9-.6*S,z:-W,ry:g()*to,s:q[1]*S*(.9+g()*.4),map:q[2]||ic(q[0]),shade:.3})}if(m===5)for(let N=0;N<9;N++){let L=y+20+N*38,W=N%2?1:-1,B=W*Bt(L)*(.4+g()*.26),$=ht(-L),q=6+g()*5,ie=Math.atan(14e-5*L);x.add(Me.disc(q*1.25,9),{x:B,y:$+.12,z:-L,ry:g(),rx:ie,tint:"#33252d",s:[1,1,.7]}),x.add(Me.disc(q,9),{x:B,y:$+.2,z:-L,ry:g(),rx:ie,tint:"#ff7a24",glow:1,s:[1,1,.7],shade:0}),x.add(Me.disc(q*.6,8),{x:B,y:$+.28,z:-L,rx:ie,tint:"#ffc43d",glow:1,s:[1,1,.7],shade:0})}if(m===6)for(let N=0;N<6;N++){let L=y+30+N*52,W=N%2?1:-1,B=W*Bt(L)*.7,$=ht(-L);for(let q=0;q<3;q++)x.add(Me.ball(1,8,6),{x:B+(q-1)*3.4,y:$+1.6,z:-L+q%2*2,s:[1.6,2.2,1.6],tint:["#fff0cf","#cfeaff","#ffd6e2"][(N+q)%3],shade:.3});x.add(Me.ring(2.4,6.4,12),{x:B,y:$+.3,z:-L,tint:"#a9783f",s:[1.1,1,.8]})}this.chunks.push(this.mesh(x)),this.hills.push(this.mesh(p,{cast:!1})),this.small.push(this.mesh(v,{cast:!1}))}),u.n&&(this.shadeMesh=this.mesh(u,{cast:!1,recv:!1}))}shade(e,t,i,n,s){let a=typeof s=="string"?$e(s):s;e.add(Me.disc(1,9),{x:t-n*.35,y:ht(-i)+.07+n*.02,z:-i-n*.3,s:[n*1.15,1,n],rx:Math.atan(14e-5*i),tint:[a[0]*.74,a[1]*.74,a[2]*.8],shade:0})}solid(e,t,i){this.solids.push({x:e,z:t,r:i})}wall(e,t,i,n){this.solids.push({x0:e,z0:t,x1:i,z1:n})}camp(){let e=new At,t=yr(5),i=e.add.bind(e);e.add=(p,g={})=>i(p,typeof p=="string"&&!g.map?{...g,map:ic(p)}:g);let n="#c58a55",s="#a96f42",a=(p,g,y,_=.8)=>{e.add(Me.disc(1,12),{x:p-y*.25,y:.03+t()*.012,z:g-y*.3,s:[y,1,y],tint:this.light?[.36,.6,.23].map(S=>S*_+.06):"#7bbd46",shade:0})};for(let p=0;p<13;p++)e.add(Me.box(27,.16,.52),{x:0,y:0,z:.55+p*.52,tint:p%2?"#dba268":"#c98c52",shade:0});e.add(Me.box(27.6,1.7,.24),{x:0,y:-1.6,z:.2,tint:s});for(let p of[-1,1])for(let g=0;g<5;g++){let y=p*(4.2+g*2.25);e.add(Me.box(.26,1.1,.26),{x:y,y:.1,z:.42,tint:s}),g<4&&(e.add(Me.box(2.3,.14,.14),{x:y+p*1.12,y:.98,z:.42,tint:n}),e.add(Me.box(2.3,.1,.1),{x:y+p*1.12,y:.55,z:.42,tint:n}))}e.add(Me.ring(1.75,2.15),{x:0,y:.2,z:3.4,tint:"#ff8a2e",shade:0,glow:.5}),e.add(Me.disc(1.72,24),{x:0,y:.19,z:3.4,tint:"#ffd07a",shade:0});for(let p of[-1,1])e.add("lantern",{x:p*13.6,z:.9,s:1.1}),e.add("signpost",{x:p*14.6,z:8.4,ry:p*.4}),this.solid(p*13.6,.9,.4);this.deckMesh=this.mesh(e);let o=e;o.P=[],o.N=[],o.C=[],o.G=[],o.I=[],o.n=0;let l=(p,g=2.6)=>{let y=new rr(p.map(([R,P])=>new E(R,0,P))),_=Math.ceil(y.getLength()/1.3),S=[];for(let R=0;R<=_;R++){let P=y.getPointAt(R/_),D=y.getTangentAt(R/_),G=g/2*(.92+t()*.2),N=g/2*(.92+t()*.2);S.push([[P.x+D.z*G,P.z-D.x*G],[P.x-D.z*N,P.z+D.x*N]])}let b=(R,P,D,G)=>{let N=S.map(([L,W])=>{let B=(L[0]+W[0])/2,$=(L[1]+W[1])/2;return[[B+(L[0]-B)*R,P,$+(L[1]-$)*R],[B+(W[0]-B)*R,P,$+(W[1]-$)*R]]});for(let L=0;L<_;L++)e.quad(N[L][0],N[L][1],N[L+1][1],N[L+1][0],$e(L%2?D:G))};b(1.16,.035+this.pathN*.002,"#c9b06f","#c4aa69"),b(1,.06+this.pathN*.002,"#efd7a1","#e9cf97"),this.pathN++};this.pathN=0,l([[0,6.6],[-.4,14],[-1.4,23],[-2,34],[-4,45]],3),l([[-1.6,24],[3,28],[9.4,29]],2.6),l([[-1.4,23],[-8,25.4],[-15.6,25]],2.4),l([[-.4,14],[-6,15.6],[-11.6,15.4]],2.3),l([[-2,34],[-9,36],[-15.6,35.5]],2.3),l([[-4,45],[4,48],[13,51]],2.2),l([[-4,45],[-10,50],[-15.4,53]],2.2),l([[-.4,16],[2,19],[4.4,20.5]],1.8),e.add("fountain",{x:-5.6,z:29.6,s:.86}),this.solid(-5.6,29.6,2.3),a(-5.6,29.6,2.9);let h=(p,g,y,_,S)=>(a(g,y,2.6),e.add(p,{x:g,z:y,ry:_,s:1.15}),this.solid(g,y,1.75),[g,y]);h("stallr",-14.6,15.4,Math.PI/2),h("stallg",-19.6,25,Math.PI/2),h("stallr",-19.6,35.5,Math.PI/2),e.add("carth",{x:-20.4,z:29.6,ry:1.2}),this.solid(-20.4,29.6,1.3),e.add("barrel",{x:-15.6,z:11.6,s:.8}),e.add("box",{x:-17.4,z:12.2,s:.9,ry:.4}),e.add("gift",{x:-20.8,z:21.3,ry:.5}),e.add("giftb",{x:-19.6,z:20.7,s:.8}),this.solid(-16.4,11.9,1.2),this.solid(-20.2,21,1),e.add("gate",{x:-12.8,z:45,ry:Math.PI/2,s:1.3}),e.add("hedge",{x:-12.9,z:47.6,ry:Math.PI/2,s:1.3}),e.add("hedge",{x:-12.9,z:42.4,ry:Math.PI/2,s:1.3}),this.solid(-13,47.6,.9),this.solid(-13,42.4,.9),this.solid(-13.2,45,.9),[["#ff6b6b",-15.9,41.6,3.2],["#ffd23d",-15.5,41.3,3.7],["#5cb8ff",-16.3,41.2,4]].forEach(([p,g,y,_])=>{e.add(Me.ball(.42,9,7),{x:g,y:_,z:y,tint:p,s:[1,1.18,1],shade:.25}),e.add(Me.cyl(.015,.015,_-1.4,4),{x:Pi(g,-15.9,.5),y:1,z:41.4,tint:"#ffffff",rz:(g+15.9)*-.3})});let c=(p,g,y,_)=>{let S=Math.hypot(y-p,_-g),b=Math.max(1,Math.round(S/2)),R=Math.atan2(-(_-g),y-p);for(let P=0;P<b;P++){let D=(P+.5)/b;e.add("fence",{x:Pi(p,y,D),z:Pi(g,_,D),ry:R,s:[S/b/2,1.15,1.1]})}this.wall(Math.min(p,y)-.12,Math.min(g,_)-.12,Math.max(p,y)+.12,Math.max(g,_)+.12)},d=(p,g)=>{if(e.add(Me.box(p.x1-p.x0,.05,p.z1-p.z0),{x:(p.x0+p.x1)/2,y:.005,z:(p.z0+p.z1)/2,tint:g,shade:0}),c(p.x0,p.z0,p.x1,p.z0),c(p.x0,p.z1,p.x1,p.z1),c(p.x1,p.z0,p.x1,p.z1),p.gate){c(p.x0,p.z0,p.x0,p.gate[0]),c(p.x0,p.gate[1],p.x0,p.z1);for(let y of p.gate)e.add(Me.box(.34,5.2,.34),{x:p.x0,z:y,tint:s}),e.add(Me.ball(.26,7,5),{x:p.x0,y:5.3,z:y,tint:"#ffcf45"});e.add(Me.box(.24,.5,p.gate[1]-p.gate[0]+.5),{x:p.x0,y:4.55,z:(p.gate[0]+p.gate[1])/2,tint:n})}else c(p.x0,p.z0,p.x0,p.z1)},u=Ae.pen;d(u,"#a6e268"),Is.forEach(p=>d({...p,gate:p.gate},"#9bd95e")),e.add("stack",{x:25.4,z:23.2,s:.9}),e.add("oak",{x:25.6,z:35.6,s:.8}),a(25.6,35.6,1.8),e.add("bucket",{x:11,z:36,s:1}),e.add("bushl",{x:12,z:22.4});for(let p of Is)e.add("bushl",{x:p.x1-1.6,z:p.z1-1.6}),e.add("stump",{x:p.x0+2,z:p.z1-1.6});let f=Ae.target;a(f.x,f.z,1.5),e.add(Me.cyl(.55,.7,.3,10),{x:f.x,z:f.z,tint:s}),e.add(Me.cyl(.14,.16,1.6,8),{x:f.x,z:f.z,y:.2,tint:n}),this.solid(f.x,f.z,.9);let m=Ae.ring;e.add(Me.ring(.95,1.25),{x:m.x,y:.08,z:m.z,tint:"#2fb4ff",shade:0,glow:.6}),e.add(Me.disc(.94,20),{x:m.x,y:.07,z:m.z,tint:"#b6ecff",shade:0});for(let[p,g,y,_]of[[Ae.upPen,7.7,38.7,-.5],[Ae.upTarget,10.4,16,-.6]]){e.add(Me.ring(.78,1.05),{x:p.x,y:.08,z:p.z,tint:"#ffc62e",shade:0,glow:.6}),e.add(Me.disc(.77,18),{x:p.x,y:.07,z:p.z,tint:"#fff0b8",shade:0});for(let S of[-1,1])e.add(Me.box(.16,1.7,.16),{x:g+Math.cos(_)*S*1,z:y-Math.sin(_)*S*1,tint:s});this.solid(g,y,1)}let x=[["oak",-31,12,1.1],["fat",-27.5,7,1.2],["treed",-33,22,1],["simple",-32,34,1.1],["oak",-33,44,1],["treed",32,14,1.05],["fat",33,22,1.2],["oak",33.4,42,1],["simple",33,60,1.1],["treed",-11,61.6,1],["oak",-33,61,1.1],["fat",11,62,1],["small",18,17,1.2],["small",-26,38,1.2]];for(let[p,g,y,_]of x)a(g,y,2.1*_),e.add(p,{x:g,z:y,s:_,ry:t()*to,shade:.2}),this.solid(g,y,.6);e.add("tent",{x:-27.5,z:29.6,ry:1.75,s:1.35}),this.solid(-27.5,29.6,2.2),a(-27.5,29.6,2.8),e.add("fire",{x:-23.6,z:40,s:1.2}),e.add("log",{x:-25.6,z:41,ry:.5,s:1.3}),e.add("log",{x:-22,z:42,ry:2,s:1.3}),this.solid(-23.6,40,.8),e.add("tentc",{x:-28.4,z:20.4,ry:1.4,s:1.25}),this.solid(-28.4,20.4,2),a(-28.4,20.4,2.5),e.add("windmill",{x:31,z:30,s:.9,ry:-1.6}),this.solid(31,30,1.7);for(let p=0;p<64;p++){let g=(t()*2-1)*34,y=8+t()*54,_=S=>g>S.x0-1&&g<S.x1+1&&y>S.z0-1&&y<S.z1+1;[u,...Is].some(_)||Math.abs(g)<9&&y<50||e.add(["fred","fyel","fpur","grass","grass","grassl","fyel2","bushs"][p%8],{x:g,z:y,s:.8+t()*.4,ry:t()*6})}for(let[p,g]of[[-9,21],[2.4,26],[-9.4,39],[1,42]])e.add("lantern",{x:p,z:g,s:1}),this.solid(p,g,.35);this.campMesh=this.split(this.mesh(e),24,16);let v=new At;[["#ffffff",.78],["#ff5d5d",.64],["#ffffff",.46],["#ff5d5d",.28],["#ffd23d",.13]].forEach(([p,g],y)=>v.add(Me.cyl(g,g,.12+y*.02,22),{rx:Math.PI/2,tint:p,shade:0,z:-.02+y*.012})),this.target=this.mesh(v),this.target.position.set(f.x,2.15,f.z+.2),this.target.matrixAutoUpdate=!0}signs(){let e=this.words=new nc;We.forEach((s,a)=>{if(!a)return;let o=[0,"#e58a2e","#2f9e4e","#1fa7bd","#4b83d6","#d2472e","#7a9a2c"][a],l=e.cell(640,150,(v,p,g)=>{Wn(v,p,g,o,"#fff6df",34),Lt(v,s.name,p/2,62,74,"#ffffff","rgba(20,30,50,.55)"),Lt(v,`from ${s.from} m`,p/2,118,34,"#fff3b0","rgba(20,30,50,.45)")}),h=s.from,c=Bt(h),d=ht(-h),u=mn[a],f=c*1.36,m=f*150/640*.72,x=5.6+[0,.207,.172,.147,.129,.114,.1][a]*h+m/2;e.quad(l,0,x,-h+.3*u,f,m),this.gates=this.gates||new At;for(let v of[-1,1])this.gates.add(Me.cyl(.4*u,.5*u,x-d+m*.7,8),{x:v*f*.52,y:d-.4,z:-h,tint:"#b77a48"}),this.gates.add(Me.ball(.85*u,8,6),{x:v*f*.52,y:x+m*.7,z:-h,tint:"#ffcf45"});this.gates.add(Me.box(f*1.06,.5*u,.4*u),{x:0,y:x+m*.5,z:-h,tint:"#a5693c"})});for(let s of[25,50,100,130,200,250,350,400,450,600,700,900,1e3,1100,1250,1400]){let a=1+s/500,o=e.cell(150,84,(l,h,c)=>{Wn(l,h,c,"#2b5f56","#fff6df",20),Lt(l,s+" m",h/2,c/2+3,44,"#ffffff")});for(let l of[-1,1]){let h=l*Bt(s)*.985,c=ht(-s)+2.7*a;e.quad(o,h,c,-s,2.7*a,1.5*a,-l*.5),this.gates.add(Me.box(.2*a,3.2*a,.2*a),{x:h+l*.06,y:c-2.9*a,z:-s-.2*a,tint:"#a5693c"})}}let t=(s,a,o,l,h,c="#2b5f56",d=420,u=3.6)=>{let f=e.cell(d,96,(m,x,v)=>{Wn(m,x,v,c,"#fff6df",24),Lt(m,s,x/2,v/2+4,52,"#ffffff","rgba(20,30,50,.35)")});e.quad(f,a,o,l,u,u*96/d,h),e.quad(f,a-Math.sin(h)*.02,o,l-Math.cos(h)*.02,u,u*96/d,h+Math.PI)};for(let[s,a,o,l]of[[-12.75,3.2,15.4,1.75],[-17.75,3.2,25,1.75],[-17.75,3.2,35.5,2.25],[-12.2,2.9,45,1.55]])for(let h of[-1,1])this.gates.add(Me.box(.2,a+.55,.2),{x:s-.14,z:o+h*l,tint:"#7a4a2b"}),this.gates.add(Me.ball(.16,6,5),{x:s-.14,y:a+.6,z:o+h*l,tint:"#ffcf45"});t("Blasters",-12.6,3.2,15.4,Math.PI/2,"#e0533f"),t("Boosts",-17.6,3.2,25,Math.PI/2,"#2f9e4e"),t("Trails and Buddies",-17.6,3.2,35.5,Math.PI/2,"#7b4fd0",520,4.6),t("Set Free",-12.05,2.9,45,Math.PI/2,"#1f97c9",420,3.2),t("Your Pen",Ae.pen.x0-.16,4.85,29,-Math.PI/2,"#e58a2e",420,3.4),Is.forEach((s,a)=>t(s.name,s.gate?s.x0-.16:(s.x0+s.x1)/2,s.gate?4.85:2.4,s.gate?(s.gate[0]+s.gate[1])/2:s.z0-.2,s.gate?-Math.PI/2:Math.PI,["#c9549a","#5a8f3c","#3f7fd0"][a],440,3.4));let i=e.cell(900,300,(s,a,o)=>{Wn(s,a,o,"#ffd76a","#fff6df",60),Lt(s,"Bubble",a*.5,100,128,"#35b6f2","#ffffff"),Lt(s,"Ranger",a*.5,208,128,"#ff7a45","#ffffff")});e.quad(i,-26.5,9,1.9,13.5,4.5),this.gates.add(Me.box(14.2,5.1,.3),{x:-26.5,y:6.45,z:1.6,tint:"#a5693c"});for(let s of[-1,1])this.gates.add(Me.box(.6,11,.6),{x:-26.5+s*6.4,z:1.3,tint:"#8d5a34"});this.gates.add(Me.box(14.4,8.2,.3),{x:26.2,y:3.4,z:1.6,tint:"#a5693c"});for(let s of[-1,1])this.gates.add(Me.box(.6,11,.6),{x:26.2+s*6.4,z:1.3,tint:"#8d5a34"});this.gateMesh=this.mesh(this.gates),this.group.add(this.wordMesh=e.mesh());let n=(s,a,o,l,h,c,d,u)=>{let f=document.createElement("canvas");f.width=s,f.height=a;let m=new Dn(f);m.generateMipmaps=!1,m.minFilter=Qt;let x=new Ye(new ai(o,l),new Xt({map:m}));return x.position.set(h,c,d),x.rotation.y=u,x.updateMatrix(),x.matrixAutoUpdate=!1,this.group.add(x),{c:f,x:f.getContext("2d"),t:m,m:x}};this.clockBoard=n(704,400,13.4,7.6,26.2,7.5,1.9,0),this.penSign=n(256,176,2.3,1.58,7.7,2.1,38.8,Math.PI-.5+Math.PI),this.targetSign=n(256,176,2.6,1.8,10.4,2.4,16.1,Math.PI-.6+Math.PI)}sky(){let e=new Hi(1,20,24),t=e.attributes.position,i=new Float32Array(t.count*3),n=$e("#3fa4f0"),s=$e("#83cdfb"),a=$e("#d6f1ff"),o=new E(.5,.42,-.76).normalize(),l=new E;for(let c=0;c<t.count;c++){l.set(t.getX(c),t.getY(c),t.getZ(c));let d=l.y,u=d>0?hi(a,hi(s,n,Id(.18,.8,d)),Id(0,.28,d)):a,f=Math.pow(Math.max(0,l.dot(o)),14)*.3;u=[Math.min(1,u[0]+f),Math.min(1,u[1]+f*.9),Math.min(1,u[2]+f*.6)],i.set(u,c*3)}e.setAttribute("color",new Ve(i,3));let h=new Ye(e,new pt({depthWrite:!1,side:Dh,vertexShader:"attribute vec3 color; varying vec3 d; void main(){ d = color; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",fragmentShader:"varying vec3 d; void main(){ gl_FragColor = vec4(d, 1.0); }"}));h.frustumCulled=!1,h.renderOrder=9,this.group.add(h)}far(){let e=new At,t=yr(33),i=ht(-Vi),n=(a,o,l,h,c,d)=>{let f=[];for(let p=0;p<9;p++){let g=p/9*to;f.push([Math.cos(g),Math.sin(g),.85+t()*.3])}let m=(p,g,y)=>f.map(([_,S,b])=>[a+_*l*p*b,i-60+g*h*(.94+t()*y),o+S*l*p*b]),x=[m(1,0,0),m(.62,.42,.16),m(.34,.74,.14),m(d==="lava"?.17:.03,1,.04)],v=[c,hi(c,[1,1,1],.1),d==="lava"?$e("#4a3540"):$e("#f4faff")];for(let p=0;p<3;p++)for(let g=0;g<9;g++){let y=(g+1)%9,_=hi(v[p],[1,1,1],t()*.09);e.tri(x[p][g],x[p+1][g],x[p][y],_),e.tri(x[p][y],x[p+1][g],x[p+1][y],_)}if(d==="lava"){for(let p=0;p<9;p++)e.tri(x[3][p],[a,x[3][0][1]-8,o],x[3][(p+1)%9],$e("#ff9a3d"),null,null,1);for(let p of[0,1,3]){let g=(y,_)=>{let S=x[y][p],b=x[y][(p+1)%9];return[Pi(S[0],b[0],_),Pi(S[1],b[1],_)+3,Pi(S[2],b[2],_)+4]};e.quad(g(1,.42),g(1,.55),g(2,.62),g(2,.36),$e("#ff6a24"),1),e.quad(g(2,.36),g(2,.62),g(3,.8),g(3,.2),$e("#ffb03d"),1)}}};n(-330,-2050,330,470,$e("#6f5560"),"lava"),n(260,-2150,330,380,$e("#7f9cc4")),n(560,-2050,300,300,$e("#8fb0d4")),n(20,-2350,320,330,$e("#8aa9d0")),n(-760,-2e3,330,330,$e("#8fb0d4")),n(880,-1900,340,300,$e("#9cbcdc")),this.farMesh=this.mesh(e,{cast:!1,recv:!1}),this.farMesh.renderOrder=7;let s=new At;for(let a=0;a<12;a++){let o=-1.15+a/11*2.3,l=1300+t()*700,h=Math.sin(o)*l,c=-Math.cos(o)*l,d=420+t()*330,u=60+t()*50;for(let[f,m,x]of[[-.9,0,.7],[0,.25,1],[.95,.02,.75],[.4,-.05,.8]])s.add(Me.ball(1,8,6),{x:h+f*u*Math.cos(o),y:d+m*u,z:c+f*u*Math.sin(o),s:[u*x,u*x*.62,u*x],tint:"#ffffff",shade:.06,glow:.82})}this.cloudMesh=this.mesh(s,{cast:!1,recv:!1}),this.cloudMesh.renderOrder=8}lines(){let t=new je;t.setAttribute("position",new Ve(new Float32Array(150),3));let i=[];for(let n=0;n<24;n++)n%2===0&&i.push(n*2,n*2+2,n*2+1,n*2+1,n*2+2,n*2+3);t.setIndex(i),this.rangeLine=new Ye(t,new Xt({color:Kh("#ff4d5a"),transparent:!0,opacity:.85,side:hn})),this.rangeLine.frustumCulled=!1,this.rangeLine.visible=!1,this.group.add(this.rangeLine)}setRange(e){e=Math.min(e,Vi);let t=this.rangeLine.geometry.attributes.position,i=24,n=Bt(e),s=.4+e*.004;for(let a=0;a<=i;a++){let o=(a/i*2-1)*n;t.setXYZ(a*2,o,ht(-(e-s))+.16+e*6e-4,-(e-s)),t.setXYZ(a*2+1,o,ht(-(e+s))+.16+e*6e-4,-(e+s))}t.needsUpdate=!0}detail(e,t,i){let n=Math.max(0,-t);this.small.forEach((a,o)=>{let l=Math.max(0,We[o].from-n),h=n>no(o)+10;a.visible=!h&&l/(i*mn[o])<(this.light?40:60),this.hills[o].visible=!h&&(this.light&&i>1.8?l/(i*mn[o])<95:i>1.8||o<(e==="town"?3:5)),this.chunks[o].visible=!h});let s=e==="town";for(let a of[this.campMesh,this.target,this.penSign.m,this.targetSign.m])a.visible=s;this.clockBoard.m.visible=s}collide(e,t){for(let i=0;i<2;i++)for(let n of this.solids)if(n.r){let s=e.x-n.x,a=e.z-n.z,o=n.r+t,l=s*s+a*a;if(l<o*o&&l>1e-6){let h=Math.sqrt(l);e.x=n.x+s/h*o,e.z=n.z+a/h*o}}else{let s=Ps(e.x,n.x0,n.x1),a=Ps(e.z,n.z0,n.z1),o=e.x-s,l=e.z-a,h=o*o+l*l;if(h<t*t)if(h>1e-6){let c=Math.sqrt(h);e.x=s+o/c*t,e.z=a+l/c*t}else{let c=[[n.x0-t-e.x,0],[n.x1+t-e.x,0],[0,n.z0-t-e.z],[0,n.z1+t-e.z]].sort((d,u)=>Math.abs(d[0]+d[1])-Math.abs(u[0]+u[1]))[0];e.x+=c[0],e.z+=c[1]}}e.x=Ps(e.x,-ii.x+.8,ii.x-.8),e.z=Ps(e.z,1.05,ii.z-.8),e.z<7&&Math.abs(e.x)>13.1&&(e.z>5.6?e.z=Math.max(e.z,7):e.x=Math.sign(e.x)*13.1)}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose()}),this.group.removeFromParent()}};var ro=new E,ao=(r,e,t)=>Math.max(e,Math.min(t,r)),eg={walk:.9,hop:1.15,fly:1.5,swim:1.1},br=class{constructor(e){this.r=e,this.list=[],this.wait=[],this.uid=1,this.news=[]}bounds(e){let t=mn[e];return[Math.max(e?We[e].from+5*t:13,0),no(e)-5*t]}place(e){let[t,i]=this.bounds(e),n=this.list.filter(l=>l.zone===e),s=this.r.maxRange()-2;this.near=0,s>t+6&&s<i&&n.filter(l=>l.hi).length<Es.inReach&&(this.near=i=s);let a=null,o=-1;for(let l=0;l<9;l++){let h=t+Math.random()*(i-t),c=Bt(h)*(e===3?.56:.66),d=(Math.random()*2-1)*c,u=1e9;for(let f of n)u=Math.min(u,Math.hypot((f.x-d)*1.5,(f.d-h)*.6)/mn[e]);u>o&&(o=u,a=[d,h])}return a}spawn(e,t,i){i=i||this.r.pickWild(e);let n=pe[i],[s,a]=this.place(e),o={u:this.uid++,id:i,zone:e,x:s,d:a,a:Math.random()*6.28,hi:this.near,go:Math.random()<.6,t:Math.random()*4,phase:Math.random()*6,time:Math.random()*20,s:n.scale,r:n.r,move:n.move,star:this.r.s.star[e]===i,born:t?1:0,h:ci(i).h*n.scale,y:0};return o.want=o.a,o.rad=Math.max(ci(i).h,Math.min(ci(i).w,2))*.5*n.scale,this.list.push(o),!t&&n.r>=4&&this.news.push(o),o}fill(e){for(let t=0;t<We.length;t++)for(;this.list.filter(i=>i.zone===t).length<Es.perZone;)this.spawn(t,e)}newRound(){this.list=this.list.filter(e=>e.busy),this.wait=[],this.fill(!1)}take(e){this.list=this.list.filter(t=>t!==e),this.wait.push({z:e.zone,t:Es.back[0]+Math.random()*(Es.back[1]-Es.back[0])})}update(e,t){for(let i of this.wait)i.t-=e*(t?2:1),i.t<=0&&this.spawn(i.z);this.wait=this.wait.filter(i=>i.t>0);for(let i of this.list){if(i.busy)continue;i.time+=e,i.born=Math.min(1,i.born+e*2.2),i.t-=e;let[n,s]=this.bounds(i.zone),a=i.hi||s,o=Bt(i.d)*(i.zone===3?.6:.72);if(i.t<=0&&(i.go=!i.go||Math.random()<.3,i.t=i.go?2.5+Math.random()*4:1+Math.random()*2.6,i.go)){let l=(Math.random()*2-1)*o*.9,h=ao(i.d+(Math.random()*2-1)*16*mn[i.zone],n,a);i.want=Math.atan2(l-i.x,-(h-i.d))}if(i.go){let l=Math.atan2(Math.sin(i.want-i.a),Math.cos(i.want-i.a));i.a+=ao(l,-2.2*e,2.2*e);let h=eg[i.move]*(.5+i.s*.5),c=i.move==="hop"?Math.sin(i.phase)>0?1.7:.15:1;i.phase+=e*(i.move==="hop"?6.5:5.2+2.2/Math.sqrt(i.s)),i.x+=Math.sin(i.a)*h*c*e,i.d-=Math.cos(i.a)*h*c*e,Math.abs(i.x)>o&&(i.x=ao(i.x,-o,o),i.t=0),(i.d<n||i.d>a)&&(i.d=ao(i.d,n,a),i.t=0)}i.y=ht(-i.d)+(i.move==="hop"?i.go?Math.max(0,Math.sin(i.phase))*.42*i.s:0:i.move==="fly"?(.9+Math.sin(i.time*2)*.16)*i.s:i.move==="swim"?(.2+Math.sin(i.time*1.8)*.09)*i.s:0)}}mid(e,t=ro){return t.set(e.x,e.y+e.h*.48,-e.d)}aim(e,t,i){let n=null,s=1e9;for(let a of this.list){if(a.busy||a.born<.5)continue;this.mid(a),ro.sub(e.position);let o=ro.dot(t);if(o<4)continue;let l=Math.sqrt(Math.max(0,ro.lengthSq()-o*o)),h=a.rad*.98+i*o;if(l<h){let c=o+l*4;c<s&&(s=c,n=a)}}return n}};var tg={dribbler:["#ffb42e","#4cc3ff"],squeaky:["#ff7d9e","#fff0a8"],hayfoam:["#f5c842","#7ccf4f"],barnbub:["#e8604a","#fff3dc"],ranger:["#58b84c","#ffd23d"],scout:["#3f9a6d","#ff9a3d"],dune:["#e9b45a","#36b7c9"],vine:["#3fc263","#c6f25a"],tide:["#2f9bff","#a8ecff"],coral:["#ff6f61","#ffd9a8"],frost:["#a9dcff","#5a7dff"],sky:["#5cb8ff","#ffe066"],thunder:["#6a4fd6","#ffe23d"],ember:["#ff6a2e","#ffd23d"],lava:["#d8322a","#ffa63d"],solar:["#ffc21f","#ff7a45"],void:["#5b3fb0","#ff9af0"],nova:["#ff5fae","#7af0ff"],star:["#ffcf3a","#ff5fd0"],galaxy:["#3b2a8c","#6af0ff"]},rc=new Map;function ig(r){let e=ti.find(p=>p.id===r),t=As("bl_"+e.m),[i,n]=tg[r].map($e),s=new At,a=t.hi[2]-t.lo[2],o=-t.lo[2],l=-t.hi[2],h=t.hi[1],c=t.hi[1]*.72+t.lo[1]*.28,d=1,u=(p,g,y)=>{let _=Math.max(p,g,y),S=Math.min(p,g,y);if(_-S>.22){let R=.62+_*.45;return i.map(P=>P*R)}return _<.42?n.map(R=>R*(.55+_*.7)):[.55*_+.56,.54*_+.53,.5*_+.5]};s.add(t,{map:u,shade:.1,ry:Math.PI});let f=e.stars.length,m=.075+Math.min(f,9)*.006,x=l+a*.5;s.add(Me.cyl(m*.6,m*.75,.05,8),{y:h-.02,z:x,tint:n,shade:0}),s.add(Me.ball(m,9,7),{y:h+m*.9,z:x,tint:"#bfeeff",shade:.25,glow:.25}),s.add(Me.ball(m,9,7),{y:h+m*.74,z:x,tint:n,s:[1.03,1,1.03],shade:.2});for(let p of[-1,1])s.add(Me.ball(m*.22,6,5),{x:p*m*.62,y:h+m*1.5,z:x+m*.35,tint:"#ffffff",glow:1,shade:0});let v=.085+f*.006;if(s.add(Me.cyl(.03,.036,.07,8),{y:c,z:o-.01,rx:Math.PI/2,tint:n,shade:0}),s.add(Me.torus(v,.02,16,6),{y:c,z:o+.09,tint:n,shade:0}),f>=5&&s.add(Me.torus(v*.62,.014,14,5),{y:c,z:o+.16,tint:i,shade:0}),f>=8)for(let p of[-1,1])s.add(Me.torus(v*.5,.014,12,5),{x:p*v*1.35,y:c,z:o+.06,tint:i,shade:0});return s.add(Me.disc(v*.95,14),{y:c,z:o+.09,rx:Math.PI/2,tint:"#d9f6ff",glow:.6,shade:0}),s.muzzle=[0,c,o+.14],s.len=a,s}function Mr(r,e,t){let i=r+e;if(!rc.has(i)){let a=ig(r),o=a.muzzle;rc.set(i,{g:a.build(e?wi:null),z:o})}let n=rc.get(i),s=new Ye(n.g,t||Rs(e));return s.castShadow=!e,s.userData.muzzle=n.z,s}var oo=420,ng=0,Xn=1,Dd=2,sg=3,ac=4;var oc=7,lo=class{constructor(e){let t=new ka,i=new ai(1,1);t.index=i.index,t.setAttribute("position",i.attributes.position),t.setAttribute("uv",i.attributes.uv),this.a=new Float32Array(oo*4),this.b=new Float32Array(oo*4),this.c=new Float32Array(oo*3),t.setAttribute("ip",new ei(this.a,4)),t.setAttribute("id",new ei(this.b,4)),t.setAttribute("ic",new ei(this.c,3)),this.g=t,t.instanceCount=0;let n=new Da().load(qa("tex/fx.png"));n.generateMipmaps=!1,n.minFilter=Qt,this.m=new pt({transparent:!0,depthWrite:!1,side:hn,uniforms:{t:{value:n}},vertexShader:"attribute vec4 ip, id; attribute vec3 ic; varying vec2 u; varying vec4 k; void main(){ u = vec2((uv.x + id.y) * 0.125, uv.y); k = vec4(ic, id.z); vec2 p = position.xy * ip.w; if (id.x > 500.0) { gl_Position = projectionMatrix * viewMatrix * vec4(ip.x + p.x, ip.y, ip.z - p.y, 1.0); return; } float s = sin(id.x), c = cos(id.x); p.x *= id.w; p = vec2(p.x * c - p.y * s, p.x * s + p.y * c); gl_Position = projectionMatrix * (viewMatrix * vec4(ip.xyz, 1.0) + vec4(p, 0.0, 0.0)); }",fragmentShader:"uniform sampler2D t; varying vec2 u; varying vec4 k; void main(){ gl_FragColor = vec4(k.rgb, texture2D(t, u).a * k.a); if (gl_FragColor.a < 0.02) discard; }"}),this.mesh=new Ye(t,this.m),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20,e.add(this.mesh),this.list=[],this.pal=new Map}rgb(e){let t=this.pal.get(e);return t||this.pal.set(e,t=$e(e)),t}add(e){this.list.length>=oo&&this.list.shift(),this.list.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,drag:0,s0:.3,s1:0,life:.5,t:0,rot:0,spin:0,k:ng,a:1,flip:0,...e,c:this.rgb(e.c||"#ffffff")})}puffs(e,t,i,n,s,a=1.6,o=.34,l=.6,h=.45){for(let c=0;c<n;c++){let d=(c+Math.random())/n*Math.PI*2,u=a*(.6+Math.random()*.6);this.add({x:e,y:t+.06,z:i,vx:Math.sin(d)*u,vz:Math.cos(d)*u,vy:l*(.5+Math.random()),drag:4,s0:o*(.7+Math.random()*.6),s1:o*.2,life:h*(.7+Math.random()*.6),c:Array.isArray(s)?s[c%s.length]:s,a:.9})}}burst(e,t,i,n,s,a=5,o={}){for(let l=0;l<n;l++){let h=Math.random()*Math.PI*2,c=Math.random()*1.6-.35,d=a*(.45+Math.random()*.75);this.add({x:e,y:t,z:i,vx:Math.sin(h)*Math.cos(c)*d,vz:Math.cos(h)*Math.cos(c)*d,vy:Math.sin(c)*d+a*.35,g:11,drag:1.2,s0:.17+Math.random()*.13,s1:.09,life:.9+Math.random()*.5,c:s[l%s.length],k:sg,rot:Math.random()*6,spin:(Math.random()-.5)*16,flip:5+Math.random()*8,...o})}}ring(e,t,i,n,s=2.6,a=.45,o=!1){this.add({x:e,y:t,z:i,s0:.4,s1:s,life:a,c:n,k:Dd,a:.95,rot:o?999:0})}sparks(e,t,i,n,s,a=.6){for(let o=0;o<n;o++){let l=Math.random()*6.28;this.add({x:e+Math.sin(l)*a*Math.random(),y:t+(Math.random()-.3)*a,z:i+Math.cos(l)*a*Math.random(),vy:.9+Math.random(),vx:Math.sin(l)*1.2,vz:Math.cos(l)*1.2,drag:2,s0:.42+Math.random()*.25,s1:.05,life:.5+Math.random()*.35,c:s,k:Xn,rot:Math.random(),spin:2})}}update(e){let t=0,i=this.list;for(let n=0;n<i.length;n++){let s=i[n];if(s.t+=e,s.t>=s.life)continue;i[t]=s;let a=s.t/s.life,o=Math.exp(-s.drag*e);s.vx*=o,s.vz*=o,s.vy=s.vy*o-s.g*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.rot+=s.spin*e;let l=s.k===Dd?1-(1-a)**3:a;this.a.set([s.x,s.y,s.z,s.s0+(s.s1-s.s0)*l],t*4),this.b.set([s.rot,s.k,s.a*(a>.6?(1-a)/.4:1),s.flip?Math.cos(s.t*s.flip):1],t*4),this.c.set(s.c,t*3),t++}i.length=t,this.g.instanceCount=t;for(let n of["ip","id","ic"])this.g.attributes[n].needsUpdate=!0;this.mesh.visible=t>0}bubbles(e,t,i,n,s=.6,a=.3,o=1,l={}){let h=["#ffffff","#c9f3ff","#ffd9f2","#e2ffd9"];for(let c=0;c<n;c++){let d=Math.random()*6.28,u=Math.random()*s;this.add({x:e+Math.sin(d)*u,y:t+(Math.random()-.4)*s,z:i+Math.cos(d)*u,vy:o*(.6+Math.random()*.8),vx:Math.sin(d)*s*.8,vz:Math.cos(d)*s*.8,drag:1.4,s0:a*(.5+Math.random()*.8),s1:a*.9,life:.7+Math.random()*.8,c:h[c%4],k:ac,a:.95,...l})}}clear(){this.list.length=0}};var ho=class{constructor(e,t){this.el=e,this.set=t,this.keys=new Set,this.mode="off",this.look=[0,0],this.zoom=0,this.stick=[0,0],this.on={},this.touch=!1,this.tj=!1,this.tz=0,this.fired=0,this.lastLook=-9,this.lockBad=!e.requestPointerLock;let i=c=>c.target&&/INPUT|SELECT|TEXTAREA/.test(c.target.tagName);addEventListener("keydown",c=>{i(c)&&c.code!=="Escape"||(this.mode!=="off"&&/^(Arrow|Space|Tab)/.test(c.code)&&c.preventDefault(),!c.repeat&&(this.keys.add(c.code),this.mode==="aim"&&(c.code==="Space"||c.code==="Enter")&&this.fired++,this.on.key&&this.on.key(c.code,c)))}),addEventListener("keyup",c=>this.keys.delete(c.code)),addEventListener("blur",()=>{this.release(),this.on.blur&&this.on.blur()}),e.addEventListener("mousedown",c=>{if(!(this.touch||this.mode==="off")){if(this.on.press&&this.on.press(),this.mode==="walk"){this.drag=[c.clientX,c.clientY];return}c.button!==2&&(this.locked||this.lockBad?this.fired++:this.lock(!0))}}),addEventListener("mouseup",()=>{this.drag=null}),addEventListener("mousemove",c=>{this.mode==="aim"?(this.locked||this.lockBad)&&this.turn(c.movementX,c.movementY):this.mode==="walk"&&this.drag&&(this.turn(c.clientX-this.drag[0],c.clientY-this.drag[1]),this.drag=[c.clientX,c.clientY])}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===e,this.on.lock&&this.on.lock(this.locked)}),e.addEventListener("wheel",c=>{this.mode!=="off"&&(c.preventDefault(),this.zoom+=Math.sign(c.deltaY))},{passive:!1}),addEventListener("contextmenu",c=>c.preventDefault()),this.t=new Map;let n=document.getElementById("stick"),s=document.getElementById("knob"),a=c=>{if(this.setTouch(),this.on.press&&this.on.press(),this.mode!=="off"){for(let d of c.changedTouches)this.mode==="walk"&&d.clientX<innerWidth*.45&&![...this.t.values()].some(f=>f.k==="stick")?(this.t.set(d.identifier,{k:"stick",x:d.clientX,y:d.clientY}),n.style.left=d.clientX+"px",n.style.top=d.clientY+"px",n.classList.add("held")):this.t.set(d.identifier,{k:"look",x:d.clientX,y:d.clientY});c.preventDefault()}},o=c=>{for(let d of c.changedTouches){let u=this.t.get(d.identifier);if(u)if(u.k==="stick"){let f=d.clientX-u.x,m=d.clientY-u.y,x=46,v=Math.hypot(f,m);v>x&&(f*=x/v,m*=x/v),this.stick=[f/x,m/x],s.style.transform=`translate(calc(-50% + ${f}px), calc(-50% + ${m}px))`}else{let f=this.mode==="aim"?1.25:1.7;this.turn((d.clientX-u.x)*f,(d.clientY-u.y)*f),u.x=d.clientX,u.y=d.clientY}}c.preventDefault()},l=c=>{for(let d of c.changedTouches){let u=this.t.get(d.identifier);u&&u.k==="stick"&&this.dropStick(),this.t.delete(d.identifier)}};this.dropStick=()=>{this.stick=[0,0],n.classList.remove("held"),n.style.left=n.style.top="",s.style.transform="translate(-50%,-50%)"},e.addEventListener("touchstart",a,{passive:!1}),e.addEventListener("touchmove",o,{passive:!1}),e.addEventListener("touchend",l),e.addEventListener("touchcancel",l);let h=(c,d,u)=>{let f=document.getElementById(c);f.addEventListener("touchstart",m=>{this.setTouch(),d(),f.classList.add("held"),m.preventDefault()},{passive:!1});for(let m of["touchend","touchcancel"])f.addEventListener(m,()=>{u&&u(),f.classList.remove("held")});f.addEventListener("mousedown",m=>{d(),m.preventDefault(),m.stopPropagation()});for(let m of["mouseup","mouseleave"])f.addEventListener(m,()=>u&&u())};h("jumpb",()=>{this.tj=!0},()=>{this.tj=!1}),h("fireb",()=>{this.fired++}),h("zin",()=>{this.tz=1},()=>{this.tz=0}),h("zout",()=>{this.tz=-1},()=>{this.tz=0}),matchMedia("(pointer: coarse)").matches&&!matchMedia("(any-pointer: fine)").matches&&this.setTouch()}lock(e){if(!(this.touch||this.lockBad||this.locked))try{let t=this.el.requestPointerLock();t&&t.catch&&t.catch(()=>{e&&(this.lockBad=!0),this.on.lock&&this.on.lock(this.lockBad)})}catch{this.lockBad=!0}}setTouch(){this.touch||(this.touch=!0,document.body.classList.add("touch"),this.on.touch&&this.on.touch())}turn(e,t){Math.abs(e)>400||Math.abs(t)>400||(this.look[0]+=e*this.set.sens,this.look[1]+=t*this.set.sens,this.lastLook=performance.now())}release(){this.keys.clear(),this.tj=!1,this.tz=0,this.drag=null,this.t.clear(),this.dropStick&&this.dropStick()}setMode(e){e!==this.mode&&(this.mode=e,this.fired=0,this.look=[0,0],this.zoom=0,this.release(),e==="aim"?this.lock():document.pointerLockElement&&document.exitPointerLock())}read(e){let t=this.keys,i=(...l)=>l.some(h=>t.has(h)),n=(i("KeyD","ArrowRight")?1:0)-(i("KeyA","ArrowLeft")?1:0),s=(i("KeyW","ArrowUp")?1:0)-(i("KeyS","ArrowDown")?1:0),a=i("Space")||this.tj;Math.hypot(...this.stick)>.16&&(n=this.stick[0],s=-this.stick[1]),e.kx=(i("ArrowRight","KeyD")?1:0)-(i("ArrowLeft","KeyA")?1:0),e.ky=(i("ArrowUp")?1:0)-(i("ArrowDown")?1:0),e.zoom=(i("KeyW","Equal")?1:0)-(i("KeyS","Minus")?1:0)+this.tz,e.turn=(i("Period")?1:0)-(i("Comma")?1:0);for(let l of navigator.getGamepads?navigator.getGamepads():[])if(l&&l.connected){let h=m=>Math.abs(m||0)>.2?m:0;(h(l.axes[0])||h(l.axes[1]))&&(n=h(l.axes[0]),s=-h(l.axes[1]),e.kx=n,e.ky=s);let c=l.buttons[0]&&l.buttons[0].pressed,d=l.buttons[7]&&l.buttons[7].pressed;c&&(a=!0),(c||d)&&!this.pad&&this.mode==="aim"&&this.fired++,this.pad=c||d;let u=h(l.axes[2]),f=h(l.axes[3]);(u||f)&&this.turn(u*11,f*7);break}let o=Math.hypot(n,s);return o>1&&(n/=o,s/=o),e.x=n,e.y=s,e.jump=a,e}};var rg="blow bpop pop1 pop2 pop3 plop wrap tick star six rare reveal1 reveal2 reveal3 card coin coins buy unlock nope click open close toggle hit1 hit2 step1 step2 step3 wood1 wood2 jump land carry home fanfare rush soon round zoom splash far whoosh chirp promote gift l_fly v_chick v_dog v_cat v_cow v_pig v_sheep v_horse v_bird v_big v_growl v_roar v_squeak v_frog v_seal v_soft".split(" "),co=class{constructor(e){this.set=e,this.buf={},this.loops={},this.ctx=null,this.want=null,this.cur=null,this.played={}}unlock(){if(this.ctx){this.ctx.state==="suspended"&&!document.hidden&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.sfx=this.ctx.createGain(),this.mus=this.ctx.createGain();let t=this.ctx.createDynamicsCompressor();this.sfx.connect(t),this.mus.connect(t),t.connect(this.ctx.destination),this.volumes();for(let i of rg)xr("sounds/"+i+".mp3").then(n=>this.ctx.decodeAudioData(n)).then(n=>{this.buf[i]=n}).catch(()=>{});if(this.want){let i=this.want;this.want=null,this.music(i)}}volumes(){if(!this.ctx)return;let e=this.ctx.currentTime;this.sfx.gain.setTargetAtTime(this.set.sound*1.1,e,.03),this.mus.gain.setTargetAtTime(this.set.music*.42*(this.duck||1),e,.12)}play(e,t=1,i=1,n=0){this.played[e]=(this.played[e]||0)+1;let s=this.buf[e];if(!s||!this.set.sound||this.ctx.state!=="running")return;let a=this.ctx.createBufferSource(),o=this.ctx.createGain();if(a.buffer=s,a.playbackRate.value=i,o.gain.value=t,a.connect(o),n&&this.ctx.createStereoPanner){let l=this.ctx.createStereoPanner();l.pan.value=Math.max(-.8,Math.min(.8,n)),o.connect(l),l.connect(this.sfx)}else o.connect(this.sfx);a.start()}any(e,t,i=1,n=1){this.play(e+(1+Math.floor(Math.random()*t)),i,n*(.94+Math.random()*.12))}loop(e,t,i=1){let n=this.loops[e];if(!n){if(t<=0||!this.buf[e]||!this.ctx)return;let s=this.ctx.createBufferSource(),a=this.ctx.createGain();s.buffer=this.buf[e],s.loop=!0,a.gain.value=0,s.connect(a),a.connect(this.sfx),s.start(),n=this.loops[e]={s,g:a}}n.g.gain.setTargetAtTime(Math.max(0,t),this.ctx.currentTime,.08),n.s.playbackRate.value=i}async music(e){if(e===this.want||(this.want=e,!this.ctx))return;let t=this.cur;if(t&&(t.g.gain.setTargetAtTime(0,this.ctx.currentTime,.4),setTimeout(()=>{try{t.s.stop()}catch{}},1800),this.cur=null),!!e)try{this.mb=this.mb||{};let i=this.mb[e]||(this.mb[e]=await this.ctx.decodeAudioData(await xr("music/"+e+".mp3")));if(this.want!==e||this.cur)return;let n=this.ctx.createBufferSource(),s=this.ctx.createGain();n.buffer=i,n.loop=!0,s.gain.value=0,s.gain.setTargetAtTime(1,this.ctx.currentTime,.5),n.connect(s),s.connect(this.mus),n.start(),this.cur={s:n,g:s}}catch{}}pause(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}};var ui="#17324a",Ne=(r,e,t=4)=>`<path d="${r}" fill="${e}" stroke="${ui}" stroke-width="${t}" stroke-linejoin="round" stroke-linecap="round"/>`,xt=(r,e,t,i,n=4)=>`<circle cx="${r}" cy="${e}" r="${t}" fill="${i}" stroke="${n?ui:"none"}" stroke-width="${n}"/>`,yt=(r,e=4,t="#fff",i=.85)=>`<path d="${r}" fill="none" stroke="${t}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" opacity="${i}"/>`,Nd=(r,e,t,i)=>{let n="";for(let s=0;s<10;s++){let a=-Math.PI/2+s*Math.PI/5,o=s%2?i:t;n+=`${s?"L":"M"}${(r+Math.cos(a)*o).toFixed(1)} ${(e+Math.sin(a)*o).toFixed(1)}`}return n+"Z"},zd={star:Ne(Nd(32,33,27,12.5),"#ffd23d")+yt("M20 27l7-2",4),paw:xt(14,30,7,"#fff")+xt(25,17,7.5,"#fff")+xt(39,17,7.5,"#fff")+xt(50,30,7,"#fff")+Ne("M32 29c9 0 18 10 18 18 0 8-9 9-18 7-9 2-18 1-18-7 0-8 9-18 18-18z","#fff"),bolt:Ne("M37 4L12 36h15l-5 24 28-36H33z","#ffd23d")+yt("M33 13L22 28",4),watch:xt(32,36,23,"#ff9a3d")+xt(32,36,15.5,"#fff6e0")+Ne("M27 6h10v7H27z","#ff9a3d")+yt("M32 27v9l7 4",4.5,ui,1),cogs:Ne("M27 6h10l2 7 6 3 7-2 5 9-5 5v7l5 5-5 9-7-2-6 3-2 8H27l-2-8-6-3-7 2-5-9 5-5v-7l-5-5 5-9 7 2 6-3z","#a9bccd")+xt(32,32,9.5,"#fff6e0"),target:xt(32,32,26,"#ff5d5d")+xt(32,32,18,"#fff",0)+xt(32,32,11.5,"#ff5d5d",0)+xt(32,32,5,"#fff",0)+Ne("M34 30L52 12l-2-6 8 2 2 8-8 0L36 32z","#ffd23d",3.2),coins:`<ellipse cx="24" cy="46" rx="18" ry="10" fill="#f0a21a" stroke="${ui}" stroke-width="4"/><ellipse cx="24" cy="38" rx="18" ry="10" fill="#ffc62e" stroke="${ui}" stroke-width="4"/>`+xt(43,25,16,"#ffd23d")+'<circle cx="43" cy="25" r="9.5" fill="none" stroke="#f0a21a" stroke-width="3.4"/>'+yt("M33 20c1-3 4-6 7-6",3.6),gem:Ne("M16 12h32l10 14-26 30L6 26z","#ff6bd0")+Ne("M6 26h52M22 26l10 30 10-30M22 26l-6-14M42 26l6-14M22 26l10-14 10 14","none",3)+yt("M18 18l-4 6",4),gift:Ne("M8 26h48v32H8z","#4cc3ff")+Ne("M5 17h54v12H5z","#7ad5ff")+Ne("M27 17h10v41H27z","#ff5d7a")+Ne("M32 17C22 17 14 12 19 7s12 3 13 10c1-7 8-15 13-10s-3 10-13 10z","#ff5d7a"),clover:Ne("M32 34c-3 9-2 16 4 25","none",5)+Ne("M32 32C22 34 8 34 8 24c0-7 8-9 12-5-3-6 1-14 8-13 8 1 8 15 4 26z","#4fcf5a")+Ne("M32 32c10 2 24 2 24-8 0-7-8-9-12-5 3-6-1-14-8-13-8 1-8 15-4 26z","#63de6d")+Ne("M32 32c-9 2-17 10-11 17 5 6 11-1 11-17zM32 32c9 2 17 10 11 17-5 6-11-1-11-17z","#4fcf5a"),shirt:Ne("M22 8L6 18l6 13 7-3v28h26V28l7 3 6-13L42 8c-2 6-18 6-20 0z","#ff8a5c")+yt("M25 34v14",4),book:Ne("M8 12c8-4 16-3 24 2 8-5 16-6 24-2v40c-8-4-16-3-24 2-8-5-16-6-24-2z","#4cc3ff")+Ne("M12 15c7-3 13-2 20 2v33c-7-4-13-5-20-3zM52 15c-7-3-13-2-20 2v33c7-4 13-5 20-3z","#fff6e0",3)+yt("M18 24l8 2M18 32l8 2M38 26l8-2M38 34l8-2",3,ui,.55),badge:Ne("M20 38l-6 22 18-8 18 8-6-22z","#ff5d7a")+xt(32,25,20,"#ffd23d")+Ne(Nd(32,25,12,5.6),"#fff",3),trophy:Ne("M18 8h28v14c0 10-6 17-14 17s-14-7-14-17z","#ffd23d")+Ne("M18 13H8c0 11 4 16 11 16M46 13h10c0 11-4 16-11 16","none",5)+Ne("M28 39h8v8h-8zM20 47h24v9H20z","#f0a21a")+yt("M25 14v9",4),sound:Ne("M8 24h11l15-13v42L19 40H8z","#fff")+yt("M42 24c4 5 4 11 0 16M49 17c8 9 8 21 0 30",5,ui,1),mute:Ne("M8 24h11l15-13v42L19 40H8z","#fff")+yt("M43 25l14 14M57 25L43 39",5.5,"#ff5d5d",1),gear:Ne("M27 6h10l2 7 6 3 7-2 5 9-5 5v7l5 5-5 9-7-2-6 3-2 8H27l-2-8-6-3-7 2-5-9 5-5v-7l-5-5 5-9 7 2 6-3z","#fff")+xt(32,32,9.5,"#7f95a8"),pause:Ne("M15 10h12v44H15zM37 10h12v44H37z","#fff"),play:Ne("M16 8l38 24-38 24z","#fff"),close:yt("M14 14l36 36M50 14L14 50",11,ui,1)+yt("M14 14l36 36M50 14L14 50",6,"#fff",1),check:yt("M10 34l14 14 30-32",12,ui,1)+yt("M10 34l14 14 30-32",7,"#fff",1),lock:Ne("M20 28v-8c0-16 24-16 24 0v8","none",6)+Ne("M12 28h40v30H12z","#cdd8e2")+xt(32,42,5,ui,0),up:Ne("M32 8l24 26H42v22H22V34H8z","#fff"),full:yt("M10 24V10h14M54 24V10H40M10 40v14h14M54 40v14H40",10,ui,1)+yt("M10 24V10h14M54 24V10H40M10 40v14h14M54 40v14H40",5,"#fff",1),bubble:xt(32,32,25,"#8fe3ff")+yt("M17 27c2-7 7-11 13-12",5.5)+xt(43,43,4,"#fff",0),heart:Ne("M32 56C12 42 6 32 6 22c0-14 19-18 26-5 7-13 26-9 26 5 0 10-6 20-26 34z","#ff5d7a")+yt("M15 22c0-4 3-7 6-7",4.5),blaster:Ne("M6 20h34l6-5h6v18h-6l-6-3H30l-4 6-3 16H11l4-20H6z","#ff9a3d")+xt(20,14,8,"#8fe3ff")+`<circle cx="56" cy="24" r="5" fill="none" stroke="${ui}" stroke-width="4"/>`,home:Ne("M6 32L32 8l26 24h-8v24H14V32z","#ffd23d")+Ne("M26 38h12v18H26z","#a5693c"),barn:Ne("M8 28L32 10l24 18v28H8z","#ff6b5c")+Ne("M22 36h20v20H22zM22 36l20 20M42 36L22 56","#fff6e0",3.2),help:xt(32,32,26,"#4cc3ff")+yt("M23 25c0-13 19-12 18-1-1 7-9 6-9 14M32 48v.5",7,"#fff",1),sprout:Ne("M32 58V34","none",5)+Ne("M32 36C14 36 9 24 10 14c14 0 23 8 22 22zM32 30c0-13 9-21 22-20 1 13-8 21-22 20z","#63de6d")},ue=(r,e="")=>`<svg class="ico ${e}" viewBox="0 0 64 64" aria-hidden="true">${zd[r]||zd.star}</svg>`,Od=(r=document)=>r.querySelectorAll("i[data-i]").forEach(e=>{e.outerHTML=ue(e.dataset.i)});var nt=r=>document.getElementById(r),gn=(r,e,t="")=>`<img src="${qa(`ui/${r}_${e}.webp`)}" class="${t}" alt="" draggable="false">`,Xi=ue("coins"),Ls=r=>`style="--rc:${vt[r].c}"`,Us=r=>r===6?"r6":r===7?"r7":"",ag={w:["#ffffff","#d5e2ee"],g:["#ffe066","#ffb42a"],r:["url(#rb)","#b26bff"]},kd=r=>`<svg viewBox="0 0 64 64"><defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a8a"/><stop offset=".35" stop-color="#ffe066"/><stop offset=".65" stop-color="#7af0b0"/><stop offset="1" stop-color="#8f8bff"/></linearGradient></defs><path d="M32 4l8.6 17.6 19.4 2.7-14.1 13.6 3.4 19.3L32 48l-17.3 9.2 3.4-19.3L4 24.3l19.4-2.7z" fill="${ag[r][0]}" stroke="#17324a" stroke-width="4" stroke-linejoin="round"/></svg>`,og=["#7fca48","#e8b94f","#3fa648","#ffe09a","#e6f3ff","#6b4a52","#9ab23c"],$n=r=>[Yt[r.a].name,$t[r.c].name,Tt[r.k].name].filter(Boolean).join(" "),uo=class{constructor(e){this.g=e,this.el=nt("ui"),this.name="",this.sel={zone:0,tab:"animals"},this.last={},Od(),document.addEventListener("click",t=>{let i=t.target.closest("[data-act]");!i||i.disabled||e.act(i.dataset.act,i.dataset.v,i)}),document.addEventListener("input",t=>{t.target.dataset.set&&e.act("set",t.target.dataset.set,t.target)}),nt("r-bar").innerHTML=og.map(t=>`<i style="background:${t}"></i>`).join("")+"<em></em>"}get R(){return this.g.rules}get s(){return this.g.save}show(e,t){this.name=e,this.data=t,this.el.innerHTML=e?this["v_"+e](t):"",this.putNote(),e&&(nt("toast").innerHTML="",nt("big").innerHTML=""),document.activeElement&&document.activeElement.blur()}refresh(){if(!this.name)return;let e=this.el.querySelector(".body"),t=e?e.scrollTop:0;this.el.innerHTML=this["v_"+this.name](this.data),this.putNote();let i=this.el.querySelector(".body");i&&(i.scrollTop=t);let n=this.el.firstElementChild;n.style.animation="none",n.firstElementChild.style.animation="none"}text(e,t){this.last[e]!==t&&(this.last[e]=t,nt(e).textContent=t)}cls(e,t,i){let n=e+t;this.last[n]!==i&&(this.last[n]=i,nt(e).classList.toggle(t,i))}dot(e,t){let i="dot"+e;if(this.last[i]===t)return;this.last[i]=t;let n=nt(e),s=n.querySelector(".dot");t&&!s?n.insertAdjacentHTML("beforeend",'<span class="dot" style="display:block"></span>'):!t&&s&&s.remove()}hud(){let e=this.s,t=this.R,i=t.rushing,n=(u,f,m,x)=>{let v=nt(u),p=u+f+m+x;this.last[u]!==p&&(this.last[u]=p,v.querySelector("b").textContent=f,v.classList.toggle("low",m),v.classList.toggle("hot",x),u==="p-rush"&&(v.querySelector("span").textContent=x?"Rare Parade now!":"Rare Parade"))};n("p-rush",jt(i?e.rush+Si.rushFor:e.rush),!i&&e.rush<15,i),n("p-round",jt(e.round),e.round<16,!1),this.text("s-range",Se(e.range,!1)),this.text("s-coins",Se(e.coins,!1));let s=t.income();this.text("s-inc",s?`+${Se(s)} a second`:"");let a=t.nextZone();if(a){let u=t.needFor(a),f=[...We].reverse().find(x=>x.from<=t.maxRange()),m=f.from?t.needFor(f):0;this.text("s-next",`Next: ${a.name} ${Se(e.range)} / ${Se(u)}`),this.last.bar!==(e.range|0)&&(nt("s-bar").style.width=Math.max(4,Math.min(100,(e.range-m)/(u-m)*100))+"%"),this.last.bar=e.range|0}else this.text("s-next","Every zone reached"),nt("s-bar").style.width="100%";let o=Hn[e.play.got],l=o?o.min*60-e.play.t:0;this.text("giftt",l>0?jt(l):"Open!"),this.dot("b-gifts",l<=0),this.dot("b-daily",t.dailyReady()),this.dot("b-guide",t.unclaimed().length>0);let h=t.nextBlaster();this.dot("b-blasters",!!h&&e.coins>=h.price),this.dot("b-promote",e.coins>=t.promoteCost()),this.dot("b-boosts",Wi.some(u=>!(e.wait[u.id]>0)));let c=(this.g.state==="train"?["range2","speed2","auto","pack"]:["range2","coins2","visitor","luck3"]).map(u=>{let f=Wi.find(v=>v.id===u),m=e.boost[u]||0,x=e.wait[u]||0;return[f,m>0?"on":x>0?"wait":"",m>0?jt(m):x>0?jt(x):"Free"]}),d=c.map(u=>u[0].id+u[1]+u[2]).join();d!==this.last.quick&&(this.last.quick=d,nt("quick").innerHTML=c.map(([u,f,m])=>`<button class="q ${f}" data-act="boost" data-v="${u.id}" ${f?"disabled":""}>${ue(u.icon)}<span>${{visitor:"Visitor",auto:"Auto"}[u.id]||u.name}</span><em>${m}</em></button>`).join(""))}popStat(e){let t=document.querySelector(".st."+e);t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")}banner(e,t,i){let n=e+t+i;if(this.last.banner===n)return;this.last.banner=n;let s=nt("banner");s.children[0].textContent=e||"",s.children[1].textContent=t||"",s.children[2].textContent=i||"",s.classList.remove("in"),s.offsetWidth,s.classList.add("in")}putNote(){let e=this.el.querySelector(".panel .body"),t=this.note?this.note.t-performance.now():0;if(!e||t<=0)return;let i=e.parentElement.querySelector(".note");i&&i.remove();let n=document.createElement("div");n.className="note",n.innerHTML=this.note.h,e.after(n),clearTimeout(this.nt),this.nt=setTimeout(()=>{let s=this.el.querySelector(".note");s&&s.remove()},t)}toast(e){if(this.name&&this.name!=="title"){this.note={h:e,t:performance.now()+2200},this.putNote();return}nt("toast").innerHTML=`<div>${e}</div>`}big(e,t="",i=""){nt("news").innerHTML="",this.g.hudT=0,this.bigAt=performance.now(),nt("big").innerHTML=`<div class="${i}"><b>${e}</b>${t?`<span>${t}</span>`:""}</div>`}news(e,t,i){if(performance.now()-(this.bigAt||-9999)<2600||this.name&&this.name!=="title")return;let n=nt("news");n.children.length>2&&n.firstChild.remove();let s=document.createElement("div"),a=["#cfd8e6","#8cf08e","#8fcbff","#d6a8ff","#ffd23d","#ff9ab0","#ffb0ea","#c9b8ff"][pe[e].r];s.innerHTML=i||`${/^[AEIOU]/.test(vt[pe[e].r].name)?"An":"A"} <em style="color:${a}">${vt[pe[e].r].name} ${pe[e].name}</em> has wandered into ${We[t].name==="Coral Cove"||We[t].name==="Dino Valley"||We[t].name==="Ember Crater"?"":"the "}${We[t].name}`,n.append(s),setTimeout(()=>s.remove(),4e3)}prompt(e){this.cls("actb","off",!e),e&&this.last.act!==e&&(this.last.act=e,nt("actb").firstElementChild.innerHTML=e),e||(this.last.act="")}leave(e,t=""){this.cls("leaveb","off",!e),e&&(nt("leaveb").children[1].textContent=t)}scope(e){this.cls("scope","off",!e),document.body.classList.toggle("scoping",e)}aim(e){let t=e.w?e.far?"far":"hit":"";this.last.cross!==t&&(this.last.cross=t,nt("cross").className=t);let i=e.w?e.w.id+e.far+e.w.star:e.hint||"";if(i!==this.last.tag){this.last.tag=i;let s=e.w&&pe[e.w.id];nt("aimtag").innerHTML=s?`<small style="color:${["#dbe4ef","#a5f5a0","#a8d8ff","#deb8ff","#ffdc6a","#ffa8bb","#ffc0ef","#d5c8ff"][s.r]}">${e.w.star?"&#9733; ":""}${vt[s.r].name}</small>${s.name}${e.far?"<em>Out of range</em>":""}`:e.hint?`<small>${e.hint}</small>`:""}let n=Math.log(e.zoom)/Math.log(e.max);nt("zfill").style.height=nt("zknob").style.bottom=(n*100).toFixed(1)+"%",this.text("zval","x"+(e.zoom<10?e.zoom.toFixed(1):Math.round(e.zoom)))}reach(e,t){let i=0;We.forEach((a,o)=>{a.from<=e&&(i=o)});let n=i+1<We.length?We[i+1].from:1500,s=(i+Math.min(1,(e-We[i].from)/(n-We[i].from)))/7;this.text("r-txt",`Longest shot ${Math.floor(e)} m with the ${t}`),[...nt("r-bar").children].forEach((a,o)=>{o<7?a.classList.toggle("on",o<=i):a.style.left=(s*100).toFixed(1)+"%"})}luck(e,t,i){let n=nt("luck");if(!e){n.classList.remove("on");return}n.classList.add("on"),n.querySelector("em").textContent="x"+Se(t);let s=n.querySelector(".ls"),a=e.map(o=>o.k+(o.shown?o.v:"?")).join();this.last.ls!==a&&(this.last.ls=a,s.innerHTML=e.map((o,l)=>`<div class="${o.shown?o.v===6?"done best":"done":l===i?"spin":""}">${kd(o.k)}<b>${o.shown?o.v:""}</b><small>${o.shown?o.up?"Rarer!":"x"+o.v:"&nbsp;"}</small></div>`).join(""))}reveal(e){let t=nt("reveal");if(!e){t.classList.remove("on");for(let n of t.children)n.innerHTML="";this.last.rv={};return}t.classList.add("on"),this.last.rv=this.last.rv||{};let i=(n,s,a)=>{if(s===void 0||this.last.rv[n]===s)return;this.last.rv[n]=s;let o=t.querySelector("."+n);o.innerHTML=s,a&&(o.style.color=a),o.classList.remove("in"),o.offsetWidth,o.classList.add("in")};i("odds",e.odds,e.oddsC),i("name",e.name,e.nameC),i("traits",e.traits)}coins(){return`<span class="chip">${Xi}<b class="cc">${Se(this.s.coins)}</b></span>`}panel(e,t,i,n=this.coins(),s=""){return`<div class="scr" data-back="1"><div class="panel ${s}"><header><h2>${e}</h2>${n}<button class="x" data-act="close" aria-label="Close">${ue("close")}</button></header><div class="body">${t}</div>${i?`<footer>${i}</footer>`:""}</div></div>`}price(e,t,i,n=""){let s=this.s.coins>=e;return n||`<button class="btn small ${s?"green":"grey"}" data-act="${t}" data-v="${i}" ${s?"":"disabled"}>${Xi}${Se(e)}</button>`}v_title(){let e=this.s;return`<div class="scr" id="title"><div class="mid"><div class="logo"><span data-t="Bubble">Bubble</span><span data-t="Ranger">Ranger</span></div><div class="tag">Float them home. Fill your pen. Find all ${Xh}.</div><button class="btn green play" data-act="play">${ue("play")}${e.caught?"Carry on":"Play"}</button><div class="rowx"><button class="btn blue" data-act="open" data-v="settings">${ue("gear")}Settings</button><button class="btn violet" data-act="open" data-v="help">${ue("help")}How to play</button></div></div></div>`}v_boosts(){let e=this.s,t=this.R;return this.panel("Boosts",`<div class="grid g4">${Wi.map(i=>{let n=e.boost[i.id]||0,s=e.wait[i.id]||0;return`<div class="item ${i.id==="visitor"?"hot":""}">${ue(i.icon)}<b>${i.name}</b><p>${i.text}</p>${n>0?`<button class="btn small blue" disabled style="--a:#6fd0ff;--b:#2b96e6;--c:#155c9e">On ${jt(n)}</button>`:s>0?`<button class="btn small grey" disabled>${jt(s)}</button>`:`<button class="btn small green" data-act="boost" data-v="${i.id}">Free</button>`}</div>`}).join("")}</div>`,'<p>Help yourself. A boost needs a rest after you use it.</p><button class="btn small violet" data-act="open" data-v="trails">Trails</button>')}v_trails(){let e=this.s;return this.panel("Trails",`<div class="grid g4">${dn.map(t=>{let i=e.trails.includes(t.id),n=e.trail===t.id;return`<div class="item"><span class="sw" style="background:${t.c?`linear-gradient(90deg,${t.c.join(",")})`:"repeating-linear-gradient(45deg,#fff 0 8px,#eee 8px 16px)"}"></span><b>${t.name}</b><p>x${t.x} Range from practice</p>${this.price(t.price,"trail",t.id,n?'<button class="btn small blue" disabled style="--a:#6fd0ff;--b:#2b96e6;--c:#155c9e">Wearing</button>':i?`<button class="btn small green" data-act="trail" data-v="${t.id}">Wear</button>`:"")}</div>`}).join("")}</div>`,'<p>Wear a trail while you practise and every hit is worth more.</p><button class="btn small violet" data-act="open" data-v="buddies">Buddies</button>')}v_buddies(){let e=this.s,t={coins:"coins from your pen",range:"Range from practice",luck:"luck on every bubble"};return this.panel("Buddies",`<div class="grid g4">${Bn.map(i=>{let n=e.buddies.includes(i.id),s=e.buddy===i.id;return`<div class="item">${gn("a",i.id)}<b>${i.name}</b><p>x${i.x} ${t[i.kind]}</p>${this.price(i.price,"buddy",i.id,s?'<button class="btn small blue" disabled style="--a:#6fd0ff;--b:#2b96e6;--c:#155c9e">With you</button>':n?`<button class="btn small green" data-act="buddy" data-v="${i.id}">Call</button>`:"")}</div>`}).join("")}</div>`,'<p>Pick a friend to trot along behind you. The card shows what it helps with.</p><button class="btn small violet" data-act="open" data-v="trails">Trails</button>')}v_blasters(){let e=this.s,t=this.R;return this.panel("Bubble Blasters",`<div class="grid g4">${ti.map((i,n)=>{let s=e.owned.includes(i.id),a=e.blaster===i.id,o=t.canBlaster(n),l=[...i.stars].reduce((c,d)=>c*{w:3.5,g:4.2,r:4.8}[d],1),h=o&&e.coins>=i.price;return`<button class="card ${Us(i.r)} ${a?"sel":""}" ${Ls(i.r)} data-act="${s?"useblaster":"buyblaster"}" data-v="${i.id}" ${s||h?"":"disabled"}><div class="nm">${i.name}</div><div class="sub">${vt[i.r].name}</div>${gn("b",i.id)}<div class="starsrow">${[...i.stars].map(kd).join("")}</div><div class="sub" style="margin:4px 0 6px">${Math.floor(t.maxRange(i))} m &nbsp; about x${Se(l)} luck</div><div class="bt ${a?"on":s||h?"go":"no"}">${a?"In your hands":s?"Use":(o?"":ue("lock"))+Xi+Se(i.price)}</div></button>`}).join("")}</div>`,"<p>More stars mean more luck, and luck brings big, golden and glowing animals. Buy them in order.</p>")}v_outfits(){let e=this.s;return this.panel("Outfits",`<div class="grid g5">${Fn.map(t=>{let i=e.outfits.includes(t.id),n=e.outfit===t.id,s=e.coins>=t.price;return`<button class="card ${Us(t.r)} ${n?"sel":""}" ${Ls(t.r)} data-act="outfit" data-v="${t.id}" ${i||s?"":"disabled"}><div class="nm">${t.name}</div><div class="sub">${vt[t.r].name}</div>${gn("p",t.id)}<div class="bt ${n?"on":i||s?"go":"no"}">${n?"Wearing":i?"Wear":Xi+Se(t.price)}</div></button>`}).join("")}</div>`,`<p>${e.outfits.length} of ${Fn.length} outfits yours. They are just for looks.</p>`)}v_guide(){let e=this.s,t=this.sel.zone,i=Ot[t],n=o=>Ot[o].filter(l=>e.guide[l]).length,s=Object.keys(e.guide).length,a=this.R.unclaimed();return this.panel("Field Guide",`<div class="tabs">${[...We.map(o=>o.name),"Special"].map((o,l)=>`<button class="tab ${l===t?"on":""}" data-act="zone" data-v="${l}">${o}<small>${n(l)}/${Ot[l].length}</small>${Ot[l].some(h=>a.includes(h))?'<span class="dot"></span>':""}</button>`).join("")}</div><div class="grid g5">${i.map(o=>{let l=pe[o],h=e.guide[o],c=t<7&&e.star[t]===o;return`<button class="card ${Us(l.r)} ${h?"":"dark"}" ${Ls(l.r)} data-act="claim" data-v="${o}" ${h&&!h.got?"":"disabled"}><div class="nm">${h?l.name:"???"}</div><div class="sub">${vt[l.r].name}, ${Se(l.inc)} a second</div>${gn("a",o)}${c?'<div class="sub" style="color:#ffe066;font-weight:700">&#9733; Star animal</div>':""}<div class="bt ${h&&!h.got?"go":""}">${h&&h.got?ue("check")+"Claimed":`${h?'<span class="cw">Claim</span>':""}${ue("target")}+${Se(l.range)} ${Xi}${Se(l.cash)}`}</div></button>`}).join("")}</div>`,`<p>${t<7?`${We[t].name}, from ${We[t].from} m. Find a new kind to earn what its card shows.`:"The Special four only come as a Surprise Visitor."}</p>${a.length>1?'<button class="btn small green" data-act="claimall">Claim all</button>':""}`,`<span class="chip">${ue("book")}<b>${s}/${Xh}</b></span>`)}acard(e,t){let i=pe[e.id],n=$n(e);return`<button class="card ${Us(i.r)}" ${Ls(i.r)} data-act="${t}" data-v="${e.u}"><div class="nm">${i.name}</div><div class="sub">${n||vt[i.r].name}</div>${gn("a",e.id,"c"+e.c)}<div class="bt">${Xi}${Se(this.R.worth(e)*this.R.coinX())} a second</div></button>`}v_animals(){let e=this.s,t=this.R,i=l=>[...l].sort((h,c)=>t.worth(c)-t.worth(h)),n=i(t.penned()),s=i(e.bag.filter(l=>!l.pen)),a=this.g.carry,o=un[e.pen+1];return this.panel("Your Animals",`${a?`<p class="tip" style="margin:0 0 12px">In your arms: ${$n(a)} ${pe[a.id].name}. Walk into your pen to let it settle in.</p>`:""}<div class="tabs"><span class="chip lite">In your pen ${n.length}/${t.penSize()}</span><span class="chip lite">Earning ${Se(t.income())} a second</span></div>${n.length?`<div class="grid g5">${n.map(l=>this.acard(l,"swap")).join("")}</div>`:"<p>Your pen is empty. Catch an animal at the lookout and carry it home.</p>"}${s.length?`<div class="tabs" style="margin-top:18px"><span class="chip lite">Resting in the barn ${s.length}</span></div><div class="grid g5">${s.map(l=>this.acard(l,"swap")).join("")}</div>`:""}`,`<p>Tap to swap between pen and barn. Animals in the barn are resting and earn nothing.</p>${o?`<button class="btn small ${e.coins>=o.price?"green":"grey"}" data-act="buypen" ${e.coins>=o.price?"":"disabled"}>Bigger pen ${Xi}${Se(o.price)}</button>`:""}<button class="btn small blue" data-act="best" ${e.bag.length?"":"disabled"}>Best team</button>`,`<span class="chip">${ue("paw")}<b>${e.bag.length}</b></span>`)}v_free(){let e=this.s,t=this.R,i=[...e.bag].sort((n,s)=>n.pen-s.pen||t.worth(n)-t.worth(s));return this.panel("Set Free",i.length?`<div class="grid g5">${i.map(n=>{let s=pe[n.id];return`<button class="card ${Us(s.r)}" ${Ls(s.r)} data-act="setfree" data-v="${n.u}"><div class="nm">${s.name}</div><div class="sub">${$n(n)||vt[s.r].name}${n.pen?", in pen":""}</div>${gn("a",n.id,"c"+n.c)}<div class="bt go">${Xi}+${Se(t.freeValue(n))}</div></button>`}).join("")}</div>`:"<p>Nobody is waiting to go home yet.</p>",`<p>They run back to the wild and leave you a thank-you. You cannot undo it.</p>${e.bag.some(n=>!n.pen)?'<button class="btn small yellow" data-act="freeall">Free the whole barn</button>':""}`)}v_promote(){let e=this.s,t=this.R,i=t.promoteCost(),n=e.coins>=i,s=(a,o)=>(1+o*a).toFixed(2).replace(/0$/,"");return this.panel("Promotion",`<div class="rowx"><div class="stat">${ue("badge")}<div>Rank<b>${t.rank()} <em>to ${t.rank(e.promo+1)}</em></b></div></div><div class="stat">${ue("target")}<div>Range from practice<b>x${s(e.promo,li.range)} <em>to x${s(e.promo+1,li.range)}</em></b></div></div><div class="stat">${ue("coins")}<div>Coins earned<b>x${s(e.promo,li.coins)} <em>to x${s(e.promo+1,li.coins)}</em></b></div></div></div><div class="meter"><i style="width:${Math.min(100,e.coins/i*100)}%"></i><span>${Se(e.coins)} / ${Se(i)} coins</span></div><ul class="list"><li>${ue("check")}<b>Stays with you:</b> your animals, buddies, pen, target, blasters, trails, outfits and Guide</li><li>${ue("lock")}<b>Back to the start:</b> your Range and your coins</li></ul>`,`<p>${n?"Your new badge is ready.":`Save up ${Se(i)} coins to be promoted.`}</p><button class="btn ${n?"green":"grey"}" data-act="dopromote" ${n?"":"disabled"}>${ue("badge")}Promote me</button>`)}v_gifts(){let e=this.s,t=e.play,i=Hn[t.got],n=i.min*60-t.t;return this.panel("Playtime Gifts",`<div class="days six">${Hn.map((s,a)=>{let o=a<t.got,l=a===t.got&&n<=0;return`<div class="day ${o?"done":l?"now":""}"><small>${s.min} mins</small>${ue(s.icon)}<span>${s.text}</span>${o?"<b>Opened</b>":l?'<button class="btn small green" data-act="gift">Open</button>':`<b>${jt(s.min*60-t.t)}</b>`}</div>`}).join("")}</div><div class="meter"><i style="width:${Math.min(100,t.t/18)}%"></i><span>${n>0?"Next gift in "+jt(n):"A gift is ready!"}</span></div>`,"<p>One to open every five minutes. After the sixth they begin again.</p>","")}v_daily(){let e=this.s,t=e.daily,i=this.R.dailyReady(),n=t.n%7;return this.panel("Daily Gifts",`<div class="days">${Xa.map((s,a)=>{let o=i?a<n:a<(n||7)&&t.n>0,l=i&&a===n;return`<div class="day ${o?"done":l?"now":""}"><small>Day ${a+1}</small>${ue(s.icon)}<span>${s.text}</span>${o?"<b>Opened</b>":l?'<button class="btn small green" data-act="day">Open</button>':ue("lock").replace("ico",'ico" style="font-size:24px')}</div>`}).join("")}</div>`,"<p>One gift each day you visit. Missing a day never loses your place.</p>",`<span class="chip">${ue("gift")}<b>Day ${i?n+1:n||7}</b></span>`)}v_board(){let e=this.g.boards(),t=[["Most animals","paw","#f28a28"],["Most coins","coins","#3fae46"],["Luckiest catch","clover","#8a4fe0"]];return this.panel("Camp Board",`<div class="boards">${e.map((i,n)=>`<div class="bd"><h3 style="background:${t[n][2]}">${ue(t[n][1])}${t[n][0]}</h3>${i.map((s,a)=>`<div class="${s.me?"me":""}">${a+1}. ${s.name}<b>${s.t}</b></div>`).join("")}</div>`).join("")}</div>`,"<p>You against the camp. The other rangers are played by the computer.</p>","")}v_clock(){let e=this.s;return this.panel("Wildlife Clock",`<div class="rowx"><div class="stat">${ue("star")}<div>${this.R.rushing?"Rare Parade ends in":"Rare Parade in"}<b>${jt(this.R.rushing?e.rush+Si.rushFor:e.rush)}</b></div></div><div class="stat">${ue("paw")}<div>New animals in<b>${jt(e.round)}</b></div></div></div><p class="lead">Star animals now. Each one is five times more likely to turn up:</p><div class="grid g7">${e.star.map((t,i)=>`<div class="card ${Us(pe[t].r)}" ${Ls(pe[t].r)}>${gn("a",t)}<div class="nm" style="padding-bottom:4px">${pe[t].name}</div><div class="bt" style="font-size:12px">${We[i].name}</div></div>`).join("")}</div>`,"<p>In a Rare Parade the rarest animals are eight times more likely.</p>","")}v_settings(){let e=this.s.set,t=(n,s,a)=>`<div class="set">${ue(a)}<span>${s}</span><button class="sw1 ${e[n]?"on":""}" data-act="flip" data-v="${n}" aria-label="${s}"></button></div>`,i=(n,s,a,o,l)=>`<div class="set">${ue(a)}<span>${s}</span><input type="range" min="${o}" max="${l}" step="0.05" value="${e[n]}" data-set="${n}" aria-label="${s}"></div>`;return this.panel("Settings",`${i("sound","Sounds","sound",0,1)}${i("music","Music","heart",0,1)}${i("sens","Aiming speed","target",.3,2)}<div class="set">${ue("gem")}<span>Picture</span><div class="seg">${[["auto","Auto"],["light","Light"],["full","Full"]].map(([n,s])=>`<button class="${e.gfx===n?"on":""}" data-act="gfx" data-v="${n}">${s}</button>`).join("")}</div></div>${t("follow","View turns with you","watch")}${t("shake","Screen shake","bolt")}<div class="set">${ue("full")}<span>Full screen</span><button class="btn small blue" data-act="full">Switch</button></div><div class="set">${ue("close")}<span>${this.sure?"Really start from nothing?":"Start again from the beginning"}</span>${this.sure?'<button class="btn small grey" data-act="nowipe">No</button>':""}<button class="btn small red" data-act="${this.sure?"wipe":"askwipe"}">${this.sure?"Yes, clear it":"Clear"}</button></div>`,"","","slim")}v_help(){let e=this.g.input.touch,t=(i,n)=>`<div class="set"><b style="min-width:9em">${i}</b><span>${n}</span></div>`;return this.panel("How to play",(e?t("Left thumb","Walk")+t("Right thumb","Look round, or aim at the lookout")+t("Red button","Blow a bubble")+t("+ and -","Zoom the scope")+t("Yellow button","Jump"):t("W A S D or arrows","Walk. At the lookout, W and S zoom and the arrows aim")+t("Mouse","Drag to look round. At the lookout, move to aim")+t("Click or Space","Blow a bubble")+t("E","Use a stall, or leave the lookout")+t("G F I B O","Animals, Blasters, Guide, Boosts, Outfits")+t("P","Pause"))+`<p class="tip">${$h[Math.floor(Math.random()*$h.length)]}</p>`,"<p>Stand on the orange ring at the lookout, pop a bubble round an animal, then carry it home to your pen.</p>","","slim")}v_pause(){return`<div class="scr"><div class="panel slim"><header><h2>Paused</h2><button class="x" data-act="resume" aria-label="Carry on">${ue("close")}</button></header><div class="body"><div class="menu"><button class="btn green" data-act="resume">${ue("play")}Carry on</button><button class="btn blue" data-act="open" data-v="settings">${ue("gear")}Settings</button><button class="btn violet" data-act="open" data-v="help">${ue("help")}How to play</button><button class="btn red" data-act="totitle">${ue("home")}Title screen</button></div></div></div></div>`}v_catch(e){let t=pe[e.id],i=[Tt[e.k].name&&`${Tt[e.k].name} x${Tt[e.k].x}`,$t[e.c].name&&`${$t[e.c].name} x${$t[e.c].x}`,Yt[e.a].name&&`${Yt[e.a].name} x${Yt[e.a].x}`].filter(Boolean),n=e.kg>=1e3?(e.kg/1e3).toFixed(1)+" tonnes":e.kg+" kg";return`<div class="scr" id="catch"><div class="cbox"><small>${e.gift||"Safe in your bubble"}</small>${e.first!==e.id?`<div class="up">Rarer! The ${pe[e.first].name} turned into a ${t.name}</div>`:""}${gn("a",e.id,"c"+e.c)}${e.isNew?'<div class="new">New!</div>':""}<div class="rr" style="color:${["#dbe4ef","#a5f5a0","#a8d8ff","#deb8ff","#ffdc6a","#ffa8bb","#ffc0ef","#d5c8ff"][t.r]}">${$n(e)} ${vt[t.r].name}</div><h1>${t.name}</h1><div class="traitsrow"><span>${n}</span>${i.map(s=>`<span>${s}</span>`).join("")}<span>1 in ${Se(e.n)}</span></div><div class="inc">${Xi}+${Se(this.R.worth(e)*this.R.coinX())} a second</div><div class="rowx">${e.isNew?`<button class="btn violet" data-act="cardclaim">${ue("book")}Claim +${Se(t.range)} Range</button>`:""}<button class="btn green" data-act="cardok">${e.gift?"Lovely!":"Take it home"}</button></div></div></div>`}};var lg=[{skin:"female-b",gun:"coral",spot:[-5.4,3.4],home:[15.4,51],via:[6,47],team:["lion","panda","giraffe","tiger"],lv:2},{skin:"soldier",gun:"scout",spot:[5.6,3.4],home:[.5,47.6],via:[-2,40],team:["cow","elephant","frog"],lv:1},{skin:"female-e",gun:"frost",spot:[-9.6,3.4],home:[-17.4,53],via:[-8,47.6],team:["yeti","whale","phoenix","penguin"],lv:4}],Bd=r=>Math.atan2(Math.sin(r),Math.cos(r)),po=class{constructor(e){this.g=e,this.list=lg.map((t,i)=>{let n=new Cs(t.skin,e.pmat,ja),s=Mr(t.gun,e.light,e.bmat);s.scale.setScalar(.6);let a=new It;a.add(s),a.rotation.y=-1.12,a.position.set(0,0,0),n.hand.add(a),n.armed=!0,n.gun=s,e.scene.add(n.root);let o=Is[i];return{...t,i,p:n,name:o.name,R:o,x:t.spot[0]+2,z:16+i*6,a:0,st:"go",path:[[t.spot[0],9],t.spot],t:0,herd:t.team.map((l,h)=>({id:l,c:h===0&&i===2?2:h===1&&i===0?1:0,x:o.x0+3+Math.random()*(o.x1-o.x0-6),z:o.z0+3+Math.random()*(o.z1-o.z0-6),a:Math.random()*6,t:Math.random()*3,phase:0,time:Math.random()*9,born:1}))}})}scores(e){return[["Ranger Poppy",Math.floor(46+e*1.3),42e4+e*9e3,8600],["Ranger Moss",Math.floor(18+e*.9),21e3+e*900,740],["Ranger Tess",Math.floor(120+e*1.6),39e6+e*6e5,264e3]]}update(e){for(let t of this.list){t.t+=e;let i=0,n=t.p;if(t.path.length){let[o,l]=t.path[0],h=o-t.x,c=l-t.z,d=Math.hypot(h,c);d<.35?(t.path.shift(),t.t=0):(i=5.2,t.a+=Bd(Math.atan2(h,c)-t.a)*Math.min(1,e*9),t.x+=h/d*Math.min(d,i*e),t.z+=c/d*Math.min(d,i*e))}else if(t.st==="go")t.st="aim",t.t=0,t.n=1+Math.floor(Math.random()*2),t.wait=2.5+Math.random()*4,n.set("aim");else if(t.st==="aim")t.a+=Bd(Math.PI+Math.sin(t.t*.6)*.25-t.a)*Math.min(1,e*6),t.t>t.wait&&(t.t=0,t.n--,n.kick=1,this.g.fx.bubbles(t.x+Math.sin(t.a)*1.2,1.2,t.z+Math.cos(t.a)*1.2,7,.25,.24,.9,{vz:-5}),t.n<=0&&(t.st="got",t.wait=1.6));else if(t.st==="got"){if(t.t>t.wait){let o=Ot[t.lv];t.carry=o[Math.floor(Math.random()*o.length)],n.set("idle"),n.carrying=!0,t.st="home",t.path=[[t.spot[0],9],t.via,t.home],pe[t.carry].r>=5&&this.g.live()&&!this.g.shot&&this.g.ui.news(t.carry,0,`${t.name} brought home a <em style="color:#ffd23d">${pe[t.carry].name}</em>`)}}else if(t.st==="home"){let o=t.herd[Math.floor(Math.random()*t.herd.length)];o.id=t.carry,o.c=Math.random()<.15?1:0,o.born=0,t.carry=null,n.carrying=!1,n.set("cheer"),t.st="rest",t.t=0,t.wait=2+Math.random()*3}else t.st==="rest"&&t.t>t.wait&&(n.set("idle"),t.st="go",t.path=[t.via,[t.spot[0],9],t.spot]);n.gun.visible=!t.carry,n.root.position.set(t.x,0,t.z),n.root.rotation.y=t.a,t.sp=i,Math.hypot(t.x-this.g.me.x,t.z-this.g.me.z)>55||n.update(e,i);let a=new Map(t.herd.map((o,l)=>[l,o]));for(let o of t.herd)this.g.roam(o,t.R,pe[o.id],e,a)}}draw(e,t){for(let i of this.list){i.p.root.visible=!0,t(i.x,0,i.z,.6),i.carry&&e(i.carry,i.x,1.74,i.z,i.a,Math.min(1.1,.7+pe[i.carry].scale*.1),{time:i.t,phase:i.t*7,stride:.25,flap:.3});for(let n of i.herd){let s=pe[n.id],a=this.g.penScale(s)*n.born;n.sc=a,e(n.id,n.x,n.y||0,n.z,n.a,a,{phase:n.phase,stride:n.go?.6:0,flap:s.move==="fly"?.6:.1,time:n.time,tint:n.c}),t(n.x,0,n.z,a*.95)}}}tags(e){let t=this.g.me;for(let i of this.list)Math.hypot(i.x-t.x,i.z-t.z)<24&&e.push([i.x,i.carry?3.4:2.15,i.z,i.name,"#d9fff2"])}};var lc="bubble-ranger-stage1",Fd=()=>({v:1,coins:0,earned:0,range:10,blaster:"dribbler",owned:["dribbler"],target:0,pen:0,trail:"none",trails:["none"],buddy:"",buddies:[],outfit:"male-f",outfits:["male-f"],bag:[],uid:1,guide:{},promo:0,boost:{},wait:{},play:{t:0,got:0},daily:{day:"",n:0},tut:0,caught:0,best:0,shots:0,rush:170,round:290,star:[],seenPop:"",time:0,set:{sound:.8,music:.5,sens:1,shake:!0,follow:!1,gfx:"auto"}}),hc=null;function Hd(){let r=null;try{r=JSON.parse(localStorage.getItem(lc))}catch{r=hc}let e=Fd();return!r||typeof r!="object"||r.v!==1?e:{...e,...r,play:{...e.play,...r.play||{}},daily:{...e.daily,...r.daily||{}},set:{...e.set,...r.set||{}}}}function Gd(r){hc=r;try{return localStorage.setItem(lc,JSON.stringify(r)),!0}catch{return!1}}function Vd(){hc=null;try{localStorage.removeItem(lc)}catch{}return Fd()}var ut=r=>document.getElementById(r),Li=(r=0,e=0,t=0)=>new E(r,e,t),_t=(r,e,t)=>Math.max(e,Math.min(t,r)),fo=(r,e,t)=>r+(e-r)*t,mo=r=>r*r*(3-2*r),go=r=>Math.atan2(Math.sin(r),Math.cos(r)),Sr=["#ff5d7a","#ffc62e","#4fcf5a","#3aa7ff","#b26bff","#ffffff"];var Ii=new _e,vn=new zt,cc=new wt,Rt=Li(),vo=Li(),Zt=Li(),Ds=Li(),cg={chick:"v_chick",puppy:"v_dog",husky:"v_dog",fox:"v_dog",arcticfox:"v_dog",emberfox:"v_dog",cinderwolf:"v_growl",cat:"v_cat",cosmiccat:"v_cat",cow:"v_cow",flamebull:"v_cow",moose:"v_cow",rhino:"v_cow",pig:"v_pig",warthog:"v_pig",lavahog:"v_pig",sheep:"v_sheep",pony:"v_horse",zebra:"v_horse",unicorn:"v_horse",stag:"v_horse",parrot:"v_bird",toucan:"v_bird",flamingo:"v_bird",ostrich:"v_bird",stormowl:"v_bird",phoenix:"v_bird",icephoenix:"v_bird",griffin:"v_bird",pterodactyl:"v_bird",penguin:"v_seal",seal:"v_seal",walrus:"v_seal",dolphin:"v_squeak",monkey:"v_squeak",meerkat:"v_squeak",bunny:"v_squeak",snowhare:"v_squeak",moonrabbit:"v_squeak",ashbat:"v_squeak",frog:"v_frog",lion:"v_roar",tiger:"v_roar",cheetah:"v_growl",snowleopard:"v_growl",polarbear:"v_roar",yeti:"v_roar",panda:"v_growl",crocodile:"v_growl",trex:"v_roar",spinosaurus:"v_roar",crystalrex:"v_roar",firedragon:"v_roar",jade:"v_roar",seadragon:"v_roar",golem:"v_big",brachio:"v_big",triceratops:"v_big",ankylosaurus:"v_big",stegosaurus:"v_big",parasaur:"v_big",elephant:"v_big",whale:"v_big",raptor:"v_growl",shark:"v_growl"},uc=class{async boot(){let e=a=>{ut("lbar").style.width=a+"%"};this.save=Hd(),this.rules=new vr(this.save),this.save.star.length||this.rules.newStars(),this.input=new ho(ut("view"),this.save.set),this.ui=new uo(this),this.audio=new co(this.save.set),this.now=0,this.state="title",this.paused=!1,this.cmd={},e(15);let[t,i,n]=await Promise.all([Ya("data/kit"),Ya("data/critters"),Ya("data/people")]);Md(t),Td(i),Cd(n),e(50),await document.fonts.load("700 20px Fredoka").catch(()=>{}),this.pickGraphics(),this.camera=new Vt(kt.fov,innerWidth/innerHeight,.3,3400),this.newRenderer(),this.scene=new ba,this.build(),e(80),this.me={x:.6,y:0,z:22,vx:0,vz:0,vy:0,a:Math.PI,ground:!0,still:0},this.cam={yaw:Math.PI,pitch:kt.pitch,dist:kt.dist,d:kt.dist,shake:0,f:Li(.6,1.5,22)},this.sc={yaw:0,pitch:Et.pitch,zoom:1,want:1},this.carry=null,this.herd=new br(this.rules),this.herd.fill(!0),this.penned=new Map,this.trainT=0,this.shots=[];let s=this.input;s.on={key:a=>this.key(a),blur:()=>{this.live()&&!this.testing&&this.pause()},press:()=>this.audio.unlock(),lock:a=>{this.locked=a},touch:()=>{this.ui.last.keys=null}};for(let a of["pointerdown","keydown","touchend"])addEventListener(a,()=>this.audio.unlock(),{passive:!0});ut("ui").addEventListener("pointerdown",a=>{a.target.dataset&&a.target.dataset.back&&this.ui.name!=="title"&&this.act("close"),this.ui.name==="catch"&&(this.cardT=Math.max(this.cardT,.6))}),addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{document.hidden?(this.persist(),this.audio.pause(!0)):(this.audio.pause(!1),this.last=performance.now())}),addEventListener("pagehide",()=>this.persist()),this.signs(!0),this.toTitle(),e(100),this.resize(),this.last=performance.now(),this.perf={t:0,n:0,warm:0},this.frame=this.frame.bind(this),this.step(.016),requestAnimationFrame(this.frame),setTimeout(()=>{ut("load").classList.add("gone"),this.ready=!0},200)}pickGraphics(){let e=this.save.set.gfx,t="";try{let s=document.createElement("canvas").getContext("webgl"),a=s.getExtension("WEBGL_debug_renderer_info");t=a?s.getParameter(a.UNMASKED_RENDERER_WEBGL):"";let o=s.getExtension("WEBGL_lose_context");o&&o.loseContext()}catch{t="none"}let i=/swiftshader|llvmpipe|software|basic render|mali-4|adreno \(tm\) [345]|powervr/i.test(t),n=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=2;this.light=i||n||/CrOS/.test(navigator.userAgent),this.soft=/swiftshader|llvmpipe|software|basic render/i.test(t),e!=="auto"&&(this.light=e==="light")}newRenderer(){this.renderer&&(this.renderer.dispose(),this.renderer.domElement.remove());let e=this.renderer=new _a({antialias:!this.soft,powerPreference:"high-performance",stencil:!1});e.outputColorSpace=cn,e.shadowMap.enabled=!this.light,e.shadowMap.type=Hu,ut("view").append(e.domElement),this.res=this.light&&this.soft?.6:1}build(){this.world&&(this.world.dispose(),this.scene.clear());let e=this.light;if(this.world=new so(this.scene,e),this.critters=new eo(this.scene,e),this.fx=new lo(this.scene),this.pmat=Pd(e),this.bmat=Rs(e),!e){let t=wi;this.hemi=new za(new Ie(...t.sky),new Ie(...t.ground),Math.PI*t.kh);let i=this.sun=new Oa(new Ie(...t.sunc),Math.PI*t.ks*1.06);i.castShadow=!0,i.shadow.mapSize.set(2048,2048);let n=i.shadow.camera;n.left=n.bottom=-30,n.right=n.top=30,n.near=1,n.far=190,i.shadow.bias=-5e-4,i.shadow.normalBias=.05,i.shadow.radius=2.5,this.scene.add(this.hemi,i,i.target)}this.hero=new Cs(this.save.outfit,this.pmat,ja),this.hero.armed=!0,this.scene.add(this.hero.root),this.hold(),this.blobs=this.makeBlobs(),this.glows=this.makeGlows(),this.trail=this.makeTrail(),this.makeBubble(),this.bots=new po(this),["hayfoam","coral","thunder","tide"].forEach((t,i)=>{let n=Mr(t,e,this.bmat);n.scale.setScalar(.95),n.position.set(-13.15,1.42,14.35+i*.7),n.rotation.y=.12,this.scene.add(n)}),this.signKey=""}hold(){let e=this.hero.hand;e.clear();let t=Mr(this.save.blaster,this.light,this.bmat),i=new It;t.scale.setScalar(.6),t.position.set(0,.04,0),i.add(t),i.rotation.y=-1.12,e.add(i),this.gun=t}makeBlobs(){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),i=t.createRadialGradient(32,32,3,32,32,31);i.addColorStop(0,"rgba(24,40,40,.55)"),i.addColorStop(.6,"rgba(24,40,40,.34)"),i.addColorStop(1,"rgba(24,40,40,0)"),t.fillStyle=i,t.fillRect(0,0,64,64);let n=new on(new ai(1,1).rotateX(-Math.PI/2),new Xt({map:new Dn(e),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6}),160);return n.frustumCulled=!1,n.renderOrder=10,n.count=0,this.scene.add(n),n}makeGlows(){let e=new ln(1,1,1,14,1,!0).translate(0,.5,0),t=new on(e,new pt({transparent:!0,depthWrite:!1,side:hn,blending:Gu,vertexShader:"varying float h, e; varying vec3 c; void main(){ h = position.y; c = instanceColor; vec4 m = viewMatrix * instanceMatrix * vec4(position, 1.0); vec3 n = normalize(mat3(viewMatrix) * vec3(position.x, 0.0, position.z)); e = n.z; gl_Position = projectionMatrix * m; }",fragmentShader:"varying float h, e; varying vec3 c; void main(){ float k = max(e, 0.0); gl_FragColor = vec4(c, pow(1.0 - h, 1.4) * k * k * (0.24 + 0.3 * smoothstep(0.1, 0.45, h))); }"}),40);return t.instanceColor=new ei(new Float32Array(120),3),t.frustumCulled=!1,t.renderOrder=12,t.count=0,this.scene.add(t),t}makeTrail(){let e=new At,t=(n,s,a,o,l)=>e.add(Me.disc(1,9),{x:n,y:l,z:s,s:[a,1,a*1.1],tint:o,shade:0,glow:1});for(let[n,s,a]of[["#ffffff",1.34,0],["#ff7a2e",1,.012]]){t(0,.1,.2*s,n,a);for(let[o,l]of[[-.22,-.14],[-.08,-.27],[.08,-.27],[.22,-.14]])t(o,l,.085*s*(s>1?1.2:1),n,a)}let i=new on(e.build(wi),new Xt({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8}),60);return i.frustumCulled=!1,i.count=0,i.renderOrder=6,this.scene.add(i),i}makeBubble(){let e=new pt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},a:{value:1},k:{value:Li(1,1,1)}},vertexShader:"varying vec3 n, e; uniform float t; void main(){ vec3 p = position * (1.0 + .014 * sin(position.y * 5.0 + t * 5.0) + .012 * sin(position.x * 6.0 - t * 4.0)); vec4 m = modelViewMatrix * vec4(p, 1.0); n = normalize(normalMatrix * normal); e = normalize(-m.xyz); gl_Position = projectionMatrix * m; }",fragmentShader:"varying vec3 n, e; uniform float t, a; uniform vec3 k; void main(){ float f = 1.0 - max(dot(normalize(n), normalize(e)), 0.0); vec3 film = .62 + .38 * cos(6.283 * (f * 1.3 + n.y * .35 + t * .12 + vec3(0., .33, .67))); float h = smoothstep(.93, .97, dot(normalize(n), normalize(vec3(-.45, .62, .64)))) + smoothstep(.975, .99, dot(normalize(n), normalize(vec3(.5, -.5, .7)))) * .7; vec3 c = mix(film, vec3(1.), .25) * k + h; gl_FragColor = vec4(c, clamp(pow(f, 2.1) * .95 + .1 + h, 0., 1.) * a); }"});this.bubble=new Ye(new Hi(1,28,20),e),this.bubble.renderOrder=15,this.bubble.visible=!1,this.bubble.frustumCulled=!1,this.scene.add(this.bubble);let t=new Ye(new ai(1,1),new pt({transparent:!0,depthWrite:!1,side:hn,uniforms:{t:{value:0},a:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 u; uniform float t, a; void main(){ vec2 g = u * vec2(26., 12.); g.x += mod(floor(g.y), 2.) * .5; vec2 q = fract(g) - .5; float r = length(q), e = smoothstep(.5, .4, r) * smoothstep(.27, .44, r); gl_FragColor = vec4(1., .74 + .2 * sin(t * 4. + u.x * 9.), .97, (e * .85 + .13) * a * (1. - u.y * .75)); }"}));t.renderOrder=13,t.visible=!1,t.frustumCulled=!1,this.scene.add(t),this.wall=t}setGraphics(){let e=this.light;this.pickGraphics(),this.res=this.light&&this.soft?.6:1,e!==this.light&&(this.newRenderer(),this.build(),this.signs(!0)),this.resize(),this.perf.warm=0}resize(){let e=innerWidth,t=innerHeight,i=Math.min(devicePixelRatio,this.light?1.25:1.6);this.renderer.setPixelRatio(i*this.res),this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.ready&&this.render()}watch(e){let t=this.perf;if(document.hidden||e>.4||this.testing||(t.warm+=e,t.warm<1.5)||(t.t+=e,t.n++,t.t<2))return;let i=t.n/t.t;t.t=t.n=0,this.fps=i,this.light?i<43&&this.res>.51?(this.res=Math.max(.5,this.res-.05),this.resize(),t.warm=.5,this.cap=this.res):i>57&&this.res<(this.cap||(this.soft?.6:1))-.01&&(this.res=Math.min(1,this.res+.1),this.resize()):i<44&&this.save.set.gfx==="auto"&&(this.res>.75?(this.res=.72,this.resize()):(this.light=!0,this.newRenderer(),this.build(),this.signs(!0),this.resize()),t.warm=0)}persist(){Gd(this.save)}live(){return this.state!=="title"&&!this.paused}toTitle(){this.state="title",this.paused=!1,this.input.setMode("off"),document.body.classList.remove("walking","busy"),ut("hud").classList.add("off"),this.ui.scope(!1),this.ui.leave(!1),this.ui.prompt(""),this.ui.banner(),this.ui.luck(),this.ui.reveal(),ut("keys").innerHTML="",ut("tags").innerHTML="",this.tagPool=[],ut("lines").classList.remove("on"),this.bubble.visible=!1,this.shot&&this.shot.w&&(this.shot.w.busy=!1),this.shot=null,this.audio.music("camp"),this.ui.show("title"),this.persist()}play(){this.state="town",this.ui.show(""),ut("hud").classList.remove("off"),this.audio.play("open"),this.toTown(),this.cam.yaw=Math.PI,this.cam.f.set(this.me.x,kt.height,this.me.z),this.save.caught||this.ui.big("Welcome, Ranger!","Follow the paw prints to the lookout")}toTown(e){this.state="town",this.input.setMode("walk"),document.body.classList.add("walking"),document.body.classList.remove("busy"),this.ui.scope(!1),this.ui.leave(!1),this.hero.set("idle"),this.world.rangeLine.visible=!1,this.camera.near=.3,e&&(this.leftSpot=!0,this.cam.yaw=Math.PI,this.cam.pitch=kt.pitch,this.cam.f.set(this.me.x,kt.height,this.me.z)),this.audio.music(this.rules.rushing?"rush":"camp")}toScope(){let e=this.sc;this.state="scope",this.input.setMode("aim"),document.body.classList.remove("walking","busy"),this.me.x=Ae.spot.x,this.me.z=Ae.spot.z,e.yaw=0,e.pitch=Et.pitch,e.zoom=e.want=1,e.cool=.25,this.ui.scope(!0),ut("big").innerHTML="",this.ui.leave(!0),this.ui.prompt(""),this.hint();let t=this.rules.maxRange();this.ui.reach(t,this.rules.blaster.name),this.world.setRange(t),this.world.rangeLine.visible=!0,this.audio.play("zoom",.7),this.audio.music(this.rules.rushing?"rush":"lookout"),this.save.tut===0&&this.tut(1)}maxZoom(){return _t(this.rules.maxRange()/13,3.5,60)}toTrain(){this.state="train";let e=Ae.ring,t=Ae.target;this.me.x=e.x,this.me.z=e.z,this.me.a=Math.PI,this.trainT=.35,this.hero.set("aim"),this.ui.leave(!0,`+${Se(this.rules.perHit())} Range a hit`),this.ui.prompt(""),this.hint(),document.body.classList.remove("walking"),this.taps=[],this.audio.play("zoom",.5)}leave(){this.state==="scope"?(this.me.z=Ae.spot.z+2.9,this.toTown(!0),this.audio.play("close")):this.state==="train"&&(this.me.z+=1.7,this.leftRing=!0,this.toTown(),this.audio.play("close"),this.save.tut===5&&this.save.range>=20&&this.tut(6))}pause(){this.live()&&(this.paused=!0,this.before=this.input.mode,this.input.setMode("off"),this.audio.duck=.45,this.audio.volumes(),this.audio.play("open"),this.ui.show("pause"))}resume(){this.paused=!1,this.audio.duck=1,this.audio.volumes(),this.ui.show(""),this.input.setMode(this.state==="scope"?"aim":this.state==="town"||this.state==="train"?"walk":"off"),this.last=performance.now()}open(e){if(e==="title")return;let t=!!this.ui.name;if(this.from=this.ui.name==="title"||this.from==="title"&&t?"title":this.paused?"pause":"",this.ui.sure=!1,e==="guide"&&!t){let i=this.rules.unclaimed();i.length?this.ui.sel.zone=pe[i[0]].zone:this.ui.sel.zone=sc(Math.min(1499,this.rules.maxRange()))}this.input.setMode("off"),this.ui.show(e),this.audio.play("open",.8)}close(){if(this.audio.play("close",.8),this.from==="title"){this.from="",this.ui.show("title");return}if(this.paused){this.ui.show("pause");return}this.ui.show(""),this.input.setMode(this.state==="scope"?"aim":"walk"),this.ui.hud()}tut(e){e<=this.save.tut||(this.save.tut=e,this.persist(),this.ui.last.banner=null)}goal(){let e=this.save,t=this.rules,i=e.tut,n=l=>`First steps ${l} of 7`;if(this.state==="scope")return{small:i<3?n(2):"",big:"Pop a bubble round an animal",sub:this.input.touch?"Drag to aim, then press the red button":"Move the mouse to aim, click to blow, W and S to zoom"};if(this.state==="train")return{small:i===5?n(6):"",big:"Target practice",sub:this.input.touch?"Tap for extra shots":"Click or press Space for extra shots, E to stop"};if(this.carry)return{small:i<4?n(4):"",big:`Take the ${pe[this.carry.id].name} to your pen`,sub:"Follow the paw prints",to:[Ae.pen.x0+3,29],tag:"Your pen"};if(i<3)return{small:n(1),big:"Head up to the lookout",sub:"Wait on the orange ring",to:[0,Ae.spot.z],tag:"Lookout"};if(i===4)return{small:n(5),big:"A new page in your Guide",sub:this.input.touch?"Open it on the left for Range and coins":"Open it for Range and coins, or press I"};if(i===5)return{small:n(6),big:"Practise on the target",sub:"Wait on the blue ring. More Range, longer shots",to:[Ae.ring.x,Ae.ring.z],tag:"Target practice"};let s=t.nextBlaster();if(i===6&&s)return{small:n(7),big:"Get a new blaster",sub:`The ${s.name} costs ${Se(s.price)} coins`,to:[Ae.blasters.x,Ae.blasters.z],tag:"Blasters"};if(e.bag.length&&t.unclaimed().length>0)return{big:"A reward is waiting",sub:"Open the Guide to claim it"};if(s&&e.coins>=s.price)return{big:`You can afford the ${s.name}`,sub:"Visit the Blasters stall, or press F"};let a=kn[e.target+1];if(a&&e.coins>=a.price*1.5&&e.coins<1e9)return{big:"Upgrade your target",sub:`Every hit would give ${a.hit} Range`,to:[Ae.upTarget.x,Ae.upTarget.z],tag:"Better target"};let o=t.nextZone();return o?{big:`Reach ${/Coral|Ember|Dino/.test(o.name)?"":"the "}${o.name}`,sub:`${o.from} m away: practise, or get a better blaster`}:{big:"Fill the Field Guide",sub:`${Object.keys(e.guide).length} of 74 animals found`}}hint(){let e=this.input.touch,t=this.state,i=e||this.save.time>420?"":t==="town"?"<span><em>W A S D</em> walk</span><span><em>Drag</em> look</span><span><em>E</em> use</span><span><em>P</em> pause</span>":"";this.ui.last.keys!==i&&(this.ui.last.keys=i,ut("keys").innerHTML=i)}dir(e=Ds){let t=this.sc;return e.set(Math.sin(t.yaw)*Math.cos(t.pitch),Math.sin(t.pitch),-Math.cos(t.yaw)*Math.cos(t.pitch))}fire(){let e=this.sc;if(e.cool>0||this.shot)return;this.save.shots++;let t=this.rules.maxRange(),i=this.target;if(this.audio.play("blow",.9,.95+Math.random()*.1),this.cam.shake=Math.max(this.cam.shake,.12),e.kick=1,i&&i.d<=t){i.busy=!0;let c=Li(.5,1.4,1.6),d=this.herd.mid(i,Li());this.result=this.rules.catch(i.id),this.shot={w:i,from:c,to:d,t:0,T:jh.near+jh.per*Math.log(1+i.d/15),cam0:this.camera.position.clone(),q0:this.camera.quaternion.clone(),fov0:this.camera.fov,r:this.result},this.state="flight",this.input.setMode("off"),document.body.classList.add("busy"),this.ui.scope(!1),document.body.classList.add("scoping"),this.ui.leave(!1),ut("keys").innerHTML="",this.ui.last.keys=null,ut("lines").classList.add("on"),this.ui.banner("","Off it floats!",`${pe[i.id].name} at ${Math.round(i.d)} m`),this.tut(2);return}e.cool=.55;let s=this.dir(Li()),a=this.camera.position,o=5;for(;o<1700&&!(a.y+s.y*o<ht(a.z+s.z*o)+.2);o+=1.5+o*.02);let l=i?i.d>t:!1,h=a.clone().addScaledVector(s,Math.min(o,1700));if(-h.z>t+2){l=!0;let c=(t+a.z)/-s.z;h=a.clone().addScaledVector(s,c)}this.shots.push({a:Li(.5,1.4,1.6),b:h,t:0,T:.35+Math.min(.75,h.distanceTo(a)/260),far:l,max:t})}missed(e){let t=1+e.b.distanceTo(this.camera.position)/40;if(this.fx.bubbles(e.b.x,e.b.y,e.b.z,8,.5*t,.3*t,1*t),this.fx.ring(e.b.x,e.b.y,e.b.z,"#ffffff",2.4*t,.4),e.far){this.audio.play("far"),this.ui.big("Out of reach!","Practise more, or try a stronger blaster","far"),this.hudT=0;let i=this.wall,n=Bt(e.max)*2.4,s=9+e.max*.09;i.position.set(0,ht(-e.max)+s/2-1,-e.max),i.scale.set(n,s,1),this.wallT=1.8}else this.audio.any("pop",3,.8),Math.random()<.6&&this.ui.toast(["So close!","Pop! Try again","Just missed"][Math.floor(Math.random()*3)])}sequence(e){let t=this.shot,i=t.r,n=this.ui,s=t.w,a=this.audio,o=this.input.keys.has("Space")||this.hurry;e*=o?2.6:1,t.t+=e;let l=this.bubble;if(l.visible=!0,l.material.uniforms.t.value+=e,l.material.uniforms.a.value=1,this.state==="flight"){let p=_t(t.t/t.T,0,1),g=p*p*(2-p)*.55+p*.45;this.herd.mid(s,t.to),l.position.lerpVectors(t.from,t.to,g),l.position.y+=Math.sin(g*Math.PI)*Math.min(6,s.d*.035);let y=fo(.24,.34+s.s*.16,g)*(1+.1*Math.sin(t.t*20));l.scale.setScalar(y),t.dot=(t.dot||0)+e,t.dot>.035&&(t.dot=0,this.fx.bubbles(l.position.x,l.position.y,l.position.z,1,.14*s.s,.16+.05*s.s,.4)),Zt.subVectors(t.to,t.from).normalize();let _=fo(3.4,3.2+s.rad*2.1,g),S=fo(.9,.7+s.h*.34,g),b=this.camera,R=.5+s.rad*.3;Rt.set(l.position.x-Zt.x*_+R,l.position.y-Zt.y*_+S,l.position.z-Zt.z*_),Rt.y=Math.max(Rt.y,ht(Rt.z)+.7);let P=mo(_t(t.t/.4,0,1));if(b.position.lerpVectors(t.cam0,Rt,P),Ds.lerpVectors(l.position,t.to,.5+.3*g),Ii.lookAt(b.position,Ds,b.up),vn.setFromRotationMatrix(Ii),b.quaternion.slerpQuaternions(t.q0,vn,P),b.fov=fo(t.fov0,58,P),b.near=.3,b.updateProjectionMatrix(),a.loop("l_fly",.4,.9+g*.4),p>=1){this.state="stars",t.t=0,t.i=0,t.st=.8,t.total=1,t.c0=b.position.clone(),t.cq=b.quaternion.clone(),t.id=i.first,t.y0=ht(-s.d),t.a0=s.a,t.pop=1,ut("lines").classList.remove("on"),a.loop("l_fly",0),a.play("wrap"),this.cam.shake=.3;let D=s.rad*1.9;this.fx.bubbles(s.x,t.to.y,-s.d,26,D,.22+s.s*.2,1.4),this.fx.ring(s.x,t.to.y,-s.d,"#ffffff",D*3.4,.5),this.fx.ring(s.x,t.y0+.2,-s.d,"#d9f6ff",D*4,.7,!0),this.voice(i.first),n.reveal({name:`${vt[pe[i.first].r].name}<small>${pe[i.first].name}</small>`,nameC:vt[pe[i.first].r].c}),n.banner("","Lucky stars","A 6 can make it rarer")}return}let h=t.id,c=pe[h].scale*Tt[t.k||0].s,d=ci(h).h*c,u=this.camera,f=mo(_t((this.state==="stars"?t.t:9)/.7,0,1));s.id=h,s.a+=go(0-s.a)*(1-Math.exp(-e*4)),s.y=t.y0+.45*c*f+Math.sin(this.now*2.2)*.07*c,s.time+=e,t.pop*=Math.exp(-e*6),t.flash=(t.flash||0)*Math.exp(-e*5),s.drawS=(s.drawS||c)+(c-(s.drawS||c))*(1-Math.exp(-e*9));let m=Math.max(ci(h).h,Math.min(2.4,ci(h).w))*.66*s.drawS;if(l.position.set(s.x,s.y+ci(h).h*s.drawS*.5,-s.d),l.scale.setScalar(m*(1+t.pop*.25*Math.sin(this.now*24))),Rt.set(s.x+.25*m,t.y0+d*.72+.7*c,-s.d+m*4.1+1.6),innerWidth<innerHeight&&(Rt.z+=m*2.6),u.position.lerpVectors(t.c0,Rt,f),Ds.set(s.x,t.y0+.45*c+d*.5+m*.75,-s.d),Ii.lookAt(u.position,Ds,u.up),vn.setFromRotationMatrix(Ii),u.quaternion.slerpQuaternions(t.cq,vn,f),u.fov=54,u.near=.3,u.updateProjectionMatrix(),this.state==="stars"){let p=i.stars.length,g=p>5?.26:.42;if(t.t>.35&&n.luck(i.stars,t.total,t.i),t.t>t.st+.25&&t.i<p){t.st=t.t-.25+g;let y=i.stars[t.i++];if(y.shown=!0,t.total*=y.v,n.luck(i.stars,t.total,t.i),a.play(y.v===6?"six":"star",.9,.9+t.i*.07),y.up){t.id=y.up,t.flash=1,t.pop=1;let _=pe[y.up];a.play("rare"),this.voice(y.up),this.cam.shake=.35,n.reveal({name:`<span style="color:#ffe066">Rarer!</span> ${vt[_.r].name}<small>${_.name}</small>`,nameC:vt[_.r].c}),this.fx.puffs(s.x,s.y+d*.4,-s.d,16,"#ffffff",2.4*c,.9*c,1.4),this.fx.ring(s.x,t.y0+.2,-s.d,"#ffe066",m*5,.7,!0),this.fx.sparks(s.x,s.y+d*.5,-s.d,14,"#ffe066",m)}}if(t.i>=p&&t.t>t.st+.7){for(let y of i.stars)delete y.shown;n.luck(),this.state="reveal",t.t=0,t.step=0,t.L=[],t.n=this.rules.odds(i.id),n.banner("",`It is a ${pe[i.id].name}!`.replace(/a ([AEIOU])/,"an $1"),`${vt[pe[i.id].r].name}, ${We[s.zone]?We[s.zone].name:""}`)}return}let x=[];i.k&&x.push(["k",Tt[i.k].name,Tt[i.k].n,"#8cf08e"]),i.c&&x.push(["c",$t[i.c].name,$t[i.c].n,$t[i.c].c]),i.a&&x.push(["a",Yt[i.a].name,Yt[i.a].n,Yt[i.a].c]);let v=.15+t.step*.5;if(t.t>v&&t.step<=x.length){if(t.step>0){let g=x[t.step-1];t[g[0]]=i[g[0]],t.n*=g[2],t.L.unshift(`<span style="color:${g[3]}">${g[1]}</span>`),t.flash=.8,t.pop=.8,this.fx.sparks(s.x,s.y+d*.5,-s.d,12,g[3],m*1.2),this.fx.ring(s.x,s.y+d*.5,-s.d,g[3],m*3.4,.5),this.cam.shake=.16}a.play("reveal"+Math.min(3,t.step+1));let p=t.n>1e5?"#ff9af0":t.n>1e4?"#ffb0c0":t.n>1500?"#ffe066":t.n>250?"#d6a8ff":"#ffffff";n.reveal({odds:`1 in ${Se(t.n,!1)}`,oddsC:p,name:"",traits:t.L.join(" ")}),t.step++}t.t>1.55+x.length*.5&&this.card(i,s)}voice(e){let t=pe[e].scale;this.audio.play(cg[e]||"v_soft",.85,_t(1.25-t*.13,.62,1.2))}card(e,t){this.state="card",this.cardT=0,this.ui.reveal(),this.ui.luck(),this.bubble.visible=!1,t&&this.herd.take(t),this.shot=null,this.hurry=!1,this.audio.play("card"),e.n>300&&this.audio.play("fanfare",.8),this.ui.banner(),this.ui.show("catch",e),this.input.setMode("off"),this.pending=e}cardDone(e){if(this.state!=="card"||this.cardT<.25)return;let t=this.pending;if(this.pending=null,document.body.classList.remove("scoping"),this.save.guide[t.id]||(this.save.guide[t.id]={n:0,got:0}),e&&this.claim(t.id,!0),t.gift){let i=this.rules.keep(t);this.ui.show(""),this.toTown(),this.ui.toast(`${ue("paw")}${pe[t.id].name} is ${i.pen?"in your pen":"resting in the barn"}`),this.persist();return}this.ui.show(""),this.carry=t,this.me.x=Ae.spot.x,this.me.z=Ae.spot.z+1.2,this.me.a=0,this.toTown(!0),this.cam.yaw=.62,this.me.a=.62,this.hero.carrying=!0,this.hero.squash(4),this.tut(3),this.save.caught===0&&this.ui.big("First animal!","Now carry it home to your pen"),this.fx.burst(this.me.x,2.4,this.me.z,34,Sr,5),this.audio.play("carry")}deliver(){let e=this.carry,t=this.save.caught===0,i=this.rules.keep(e);this.carry=null,this.hero.carrying=!1,this.hero.set("cheer"),this.audio.play("home"),this.voice(e.id);let n=Se(this.rules.worth(i)*this.rules.coinX());this.drop={u:i.u,t:0,x:this.me.x,z:this.me.z},this.fx.burst(this.me.x,1.8,this.me.z,30,Sr,5),this.fx.ring(this.me.x,.1,this.me.z,"#ffe066",7,.7,!0),t?this.ui.big("All settled in!","Everyone in the pen brings in coins"):this.ui.toast(i.pen?`${ue("coins")}${pe[e.id].name} is home: +${n} a second`:`${ue("barn")}Pen full. The ${pe[e.id].name} is resting in the barn`),this.tut(4),!this.rules.unclaimed().length&&this.save.tut===4&&this.tut(5),this.persist(),this.ui.hud()}claim(e,t){let i=this.rules.claim(e);i&&(this.audio.play("coins"),this.ui.popStat("r"),this.ui.popStat("c"),t||this.ui.toast(`${ue("target")}+${Se(i.range)} Range ${ue("coins")}+${Se(i.coins)}`),this.save.tut===4&&this.tut(5),this.persist())}hit(e){let t=this.rules,i=t.perHit(),n=Ae.target;this.save.range+=i,this.hero.kick=1,this.hitT=1,this.audio.play("hit"+(1+(this.hits=(this.hits||0)+1)%2),.75,.94+Math.random()*.14),this.audio.play("bpop",.35,1.2+Math.random()*.3),this.fx.bubbles(n.x,2.2,n.z+.4,5,.5,.26,1.2),this.float(`+${Se(i)}`,n.x+(Math.random()-.5)*.8,3.3,n.z,"#8fe3ff"),this.ui.popStat("r")}float(e,t,i,n,s){this.floats=this.floats||[],this.floats.length>14&&this.floats.shift(),this.floats.push({t:e,x:t,y:i,z:n,c:s,k:0})}frame(e){requestAnimationFrame(this.frame);let t=Math.min(.1,(e-this.last)/1e3);this.last=e,!this.hold_&&this.tick(t)}tick(e){e>0||(e=.001),this.step(e),this.render(),this.watch(e)}step(e){if(this.now+=e,!this.paused&&this.state!=="title"){for(let i of this.rules.tick(e))this.event(i);this.saveT=(this.saveT||0)+e,this.saveT>8&&(this.saveT=0,this.persist())}let t=this.paused;if(!t){let i=this.state==="flight"?.35:1;for(this.herd.update(e*i,this.rules.rushing),this.bots.update(e);this.herd.news.length;){let n=this.herd.news.shift();this.state!=="title"&&n.r>=4&&!this.shot&&this.ui.news(n.id,n.zone)}}if(this.state==="title"){let i=this.now*.05;this.camera.position.set(Math.sin(i)*9-2,7.5+Math.sin(i*1.7)*1.2,41+Math.cos(i)*6),this.camera.lookAt(Math.sin(i*.8)*7,3.2,-10),this.camera.fov=56,this.camera.near=.3,this.camera.updateProjectionMatrix()}else t||(this.state==="town"?this.walk(e):this.state==="train"?this.train(e):this.state==="scope"?this.aimStep(e):this.shot&&this.sequence(e),this.state==="card"&&(this.cardT+=e));if(!t){this.fx.update(e),this.hero.update(e,this.speed||0),this.wallT>0?(this.wallT-=e,this.wall.material.uniforms.t.value=this.now,this.wall.material.uniforms.a.value=Math.min(1,this.wallT*1.5)*.9,this.wall.visible=!0):this.wall.visible=!1;for(let i of this.shots)i.t+=e,i.t>=i.T&&(i.done=!0,this.missed(i));if(this.shots=this.shots.filter(i=>!i.done),!this.shot&&this.state==="scope"){let i=this.shots[0];if(i){let n=i.t/i.T;this.bubble.visible=!0,this.bubble.position.lerpVectors(i.a,i.b,n),this.bubble.scale.setScalar(.2+this.bubble.position.distanceTo(this.camera.position)*.012)}else this.bubble.visible=!1}else this.shot||(this.bubble.visible=!1)}if(this.hudT=(this.hudT||0)-e,this.hudT<=0&&this.state!=="title"){if(this.hudT=.25,this.ui.hud(),this.boxes=["banner","clocks","tops","left","right","stats","quick","keys","leaveb","actb","zoomer","reach","big","news","toast"].map(s=>{let a=ut(s).getBoundingClientRect(),o=s==="big"?14:0;return{left:a.left,right:a.right,top:a.top-o,bottom:a.bottom+o,width:a.width,height:a.height}}).filter(s=>s.width>0&&s.height>0),this.state==="scope"){let s=ut("cross").getBoundingClientRect().width/64/(this.target?1.3:1)||1,a=innerWidth/2,o=innerHeight/2;this.boxes.push({left:a-105*s,right:a+105*s,top:o-118*s,bottom:o+46*s})}this.bb=ut("banner").getBoundingClientRect().bottom,this.signs(),{gifts:1,boosts:1,clock:1}[this.ui.name]&&(this.liveT=(this.liveT||0)+1)%4===0&&this.ui.refresh();let n=document.querySelector(".panel .cc");n&&(n.textContent=Se(this.save.coins))}if(["town","scope","train"].includes(this.state)&&!this.ui.name){let i=this.goal();this.goalNow=i,this.ui.banner(i.small,i.big,i.sub)}}event(e){let t=this.rules,i=this.ui;if(e==="rush"){this.audio.play("rush"),!this.shot&&this.state!=="card"&&(i.big("Rare Parade!","For 40 seconds, eight times more rare animals"),this.state!=="title"&&this.audio.music("rush")),this.herd.wait.forEach(n=>{n.t=Math.min(n.t,1)});for(let n=0;n<7;n++){let s=this.herd.list.filter(a=>a.zone===n&&!a.busy&&a.r<2);for(let a of s.slice(0,3))this.herd.list.splice(this.herd.list.indexOf(a),1),this.herd.spawn(n)}}else if(e==="rushend")["town","train"].includes(this.state)?this.audio.music("camp"):this.state==="scope"&&this.audio.music("lookout");else if(e==="soon")this.audio.play("soon",.7),!this.shot&&this.state!=="card"&&i.toast(`${ue("paw")}New animals in 15 seconds`);else if(e==="round")t.newStars(),this.herd.newRound(),this.signKey="",this.audio.play("round"),!this.shot&&this.state!=="card"&&i.toast(`${ue("star")}New animals, and a new star in every zone`);else if(e.startsWith("end:")){let n=Wi.find(s=>s.id===e.slice(4));i.toast(`${ue(n.icon)}${n.name} has worn off`)}}walk(e){let t=this.input.read(this.cmd),i=this.me,n=this.cam,s=this.input.look,a=!!this.ui.name;a&&(t.x=t.y=0,t.jump=!1,s[0]=s[1]=0),n.yaw-=s[0]*kt.sens,n.pitch=_t(n.pitch+s[1]*kt.sens,.02,1.15),s[0]=s[1]=0,n.yaw-=t.turn*2.2*e,n.dist=_t(n.dist*Math.pow(1.12,this.input.zoom),kt.min,kt.max),this.input.zoom=0;let o=Math.sin(n.yaw),l=Math.cos(n.yaw),h=o,c=l,d=-l,u=o,f=(h*t.y+d*t.x)*pn.run,m=(c*t.y+u*t.x)*pn.run,x=Math.min(1,e*pn.accel/pn.run);i.vx+=(f-i.vx)*x,i.vz+=(m-i.vz)*x,i.x+=i.vx*e,i.z+=i.vz*e;let v={x:i.x,z:i.z};if(this.world.collide(i,.42),this.speed=Math.hypot(i.vx,i.vz),this.speed>.3&&(i.a+=go(Math.atan2(i.vx,i.vz)-i.a)*(1-Math.exp(-pn.turn*e)),this.save.set.follow&&performance.now()-this.input.lastLook>900&&(n.yaw+=Math.sin(Math.atan2(i.vx,i.vz)-n.yaw)*e*1.5)),t.jump&&i.ground&&(i.vy=pn.jump,i.ground=!1,this.audio.play("jump",.5),this.hero.squash(-5)),i.ground||(i.vy-=pn.gravity*e,i.y+=i.vy*e,i.y<=0&&(i.y=0,i.vy=0,i.ground=!0,this.audio.play("land",.4),this.hero.squash(4),this.fx.puffs(i.x,0,i.z,5,"#ffffff",1.2,.22))),this.hero.air=!i.ground,this.speed>1&&i.ground){this.stepT=(this.stepT||0)+e*this.speed,this.stepT>1.75&&(this.stepT=0,i.z<7?this.audio.any("wood",2,.35):this.audio.any("step",3,.3),!this.rules.trail.c&&Math.random()<.5&&this.fx.puffs(i.x,0,i.z,1,"#f3ffe0",.5,.16));let N=this.rules.trail;N.c&&(this.trT=(this.trT||0)+e,this.trT>.022&&(this.trT=0,this.fx.add({x:i.x+(Math.random()-.5)*.3,y:.3+Math.random()*1,z:i.z+(Math.random()-.5)*.3,s0:.85,s1:.1,life:.95,c:N.c[Math.floor(this.now*9)%N.c.length],k:oc,a:.8})))}let p=(N,L)=>Math.hypot(i.x-N.x,i.z-N.z)<(L||N.r),g=this.speed<.6&&i.ground&&!a,y=null;if(p(Ae.spot,2.5)||(this.leftSpot=!1),p(Ae.ring,1.5)||(this.leftRing=!1),p(Ae.spot)&&!this.leftSpot)if(this.carry)g&&!this.told&&(this.told=!0,this.ui.toast(`${ue("paw")}Take this one to your pen first`));else if(g){if(i.still+=e,i.still>.22){i.still=0,this.toScope();return}}else i.still=0;else if(p(Ae.ring)&&!this.leftRing&&!this.carry)if(g){if(i.still+=e,i.still>.2){i.still=0,this.toTrain();return}}else i.still=0;else i.still=0,p(Ae.spot,3)||(this.told=!1);if(this.carry&&i.x>Ae.pen.x0+.9&&i.x<Ae.pen.x1&&i.z>Ae.pen.z0&&i.z<Ae.pen.z1&&this.deliver(),p(Ae.spot)&&this.leftSpot&&!this.carry)y=["Aim",()=>{this.toScope()}];else if(p(Ae.blasters))y=["Blasters",()=>this.open("blasters")];else if(p(Ae.boosts))y=["Boosts",()=>this.open("boosts")];else if(p(Ae.trails))y=["Trails and Buddies",()=>this.open("trails")];else if(p(Ae.free))y=["Set animals free",()=>this.open("free")];else if(p(Ae.upPen)){let N=un[this.save.pen+1];N&&(y=[`Bigger pen ${Se(N.price)}`,()=>this.act("buypen")])}else if(p(Ae.upTarget)){let N=kn[this.save.target+1];N&&(y=[`Better target ${Se(N.price)}`,()=>this.act("buytarget")])}this.use=a?null:y&&y[1],this.ui.prompt(a||!y?"":y[0]);let _=n.f,S=1-Math.exp(-e*20);_.x+=(i.x-_.x)*S,_.z+=(i.z-_.z)*S,_.y+=(i.y+kt.height+(this.carry?.5:0)-_.y)*(1-Math.exp(-e*9));let b=n.dist+(this.carry?1.2:0)+(innerWidth<innerHeight?1.6:0),R=Math.cos(n.pitch),P=-Math.sin(n.yaw)*R,D=-Math.cos(n.yaw)*R,G=(N,L,W,B)=>L>1e-4?(B-N)/L:L<-1e-4?(W-N)/L:99;b=Math.max(1.6,Math.min(b,G(_.x,P,-ii.x-.6,ii.x+.6),G(_.z,D,Math.abs(_.x+P*b)<15?-14:1.2,ii.z+.4))),n.d+=(b-n.d)*(1-Math.exp(-e*(b<n.d?18:6))),this.look(_.x+P*n.d,_.y+Math.max(Math.sin(n.pitch)*n.d,Math.sqrt(Math.max(0,16-n.d*n.d))*_t(4-n.d,0,1)),_.z+D*n.d,_.x,_.y+.1,_.z,kt.fov,e),this.hint()}look(e,t,i,n,s,a,o,l){let h=this.camera;h.position.set(e,Math.max(.4,t),i),Zt.set(n,s,a),h.up.set(0,1,0),h.lookAt(Zt),h.near=.3,Math.abs(h.fov-o)>.01&&(h.fov+=(o-h.fov)*(1-Math.exp(-l*12))),this.shake(l),h.updateProjectionMatrix()}shake(e){let t=this.cam;if(t.shake>.004&&this.save.set.shake){let i=t.shake*.05,n=this.camera;n.rotateZ((Math.random()-.5)*i),n.rotateX((Math.random()-.5)*i)}t.shake*=Math.exp(-e*7)}train(e){let t=this.input.read(this.cmd),i=this.me,n=this.rules,s=!!this.ui.name;this.speed=0,i.a=Math.PI,this.trainT-=e,this.trainT<=0&&!s&&(this.trainT+=n.every(),this.hit());let a=this.input.fired+(this.tapped||0);if(this.input.fired=0,this.tapped=0,a&&!s&&this.now-(this.lastTap||0)>.22&&(this.lastTap=this.now,this.hit(!0)),!s&&Math.hypot(t.x,t.y)>.5?this.moveT=(this.moveT||0)+e:this.moveT=0,this.moveT>.15){this.leave();return}this.ui.leave(!0,`+${Se(n.perHit())} Range a hit`);let o=this.input.look;this.trYaw=_t((this.trYaw||0)-o[0]*kt.sens,-.9,.9),o[0]=o[1]=0;let l=innerWidth<innerHeight,h=this.trYaw,c=Math.cos(h),d=Math.sin(h),u=(g,y,_)=>{_.x=i.x+g*c+y*d,_.z=i.z-g*d+y*c};u(l?.7:1.5,l?6.4:4.7,Zt);let f=1-Math.exp(-e*7),m=this.camera.position,x=m.x+(Zt.x-m.x)*f,v=m.y+((l?3.6:3)-m.y)*f,p=m.z+(Zt.z-m.z)*f;u(l?.2:.95,-3,Zt),this.look(x,v,p,Zt.x,1.55,Zt.z,54,e),this.cam.f.set(i.x,kt.height,i.z)}aimStep(e){let t=this.input.read(this.cmd),i=this.sc,n=this.input.look,s=!!this.ui.name,a=this.maxZoom(),o=1/i.zoom,l=this.target?.72:1;s&&(n[0]=n[1]=0,t.kx=t.ky=t.zoom=0,this.input.fired=0),i.cool-=e,i.kick=(i.kick||0)*Math.exp(-e*9),i.yaw=_t(i.yaw+n[0]*Et.sens*o*l,-Et.yawMax,Et.yawMax),i.pitch=_t(i.pitch-n[1]*Et.sens*o*l,Et.down,Et.up),n[0]=n[1]=0;let h=t.kx||t.ky?i.hold=Math.min(1,(i.hold||.25)+e*1.3):i.hold=.25;i.yaw=_t(i.yaw+t.kx*Et.keyTurn*h*o*l*e*1.6,-Et.yawMax,Et.yawMax),i.pitch=_t(i.pitch+t.ky*Et.keyTurn*h*o*l*e*1.3,Et.down,Et.up),i.want=_t(i.want*Math.exp(t.zoom*Et.zoomSpeed*e)*Math.pow(.84,this.input.zoom),1,a),this.input.zoom=0,i.zoom+=(i.want-i.zoom)*(1-Math.exp(-e*14));let c=this.camera;c.position.set(...Et.eye),c.position.z+=i.kick*.12,c.up.set(0,1,0),this.dir(Zt).add(c.position),c.lookAt(Zt);let d=innerWidth<innerHeight?1.12:1;c.fov=2*Math.atan(Math.tan(Et.fov*d*Math.PI/360)/i.zoom)*180/Math.PI,c.near=_t(i.zoom*1.2,.8,18),i.zoom<1.3&&(c.near=.5),this.shake(e),c.updateProjectionMatrix(),c.updateMatrixWorld();let u=this.herd.aim(c,this.dir(Ds),.011*o),f=this.rules.maxRange();u!==this.target&&u&&this.audio.play("tick",.25,1.4),this.target=u;let m=!this.input.touch&&!this.locked&&!this.input.lockBad;this.ui.aim({w:u,far:u&&u.d>f,zoom:i.zoom,max:a,hint:m?"Click to aim":""}),this.input.fired&&!s&&(this.input.fired=0,this.fire())}signs(e){let t=this.save,i=this.world,n=this.rules,s=`${Math.ceil(t.rush)}|${Math.ceil(t.round)}|${t.star.join()}`;if(e||s!==this.signKey&&this.state!=="scope"){this.signKey=s;let h=i.clockBoard,c=h.x,d=704;Wn(c,d,400,"#1c8a8a","#fff6df",0),Lt(c,"Wildlife Clock",d/2,44,50,"#ffe066","#12666d");let u=(f,m,x,v,p)=>{c.fillStyle="#12555c",c.beginPath(),c.roundRect(f,78,312,128,20),c.fill(),Lt(c,m,f+156,104,26,"#ffffff"),Lt(c,x,f+156,150,62,v),Lt(c,p,f+156,190,18,"#bfeee6")};u(30,n.rushing?"Rare Parade now":"Rare Parade in",jt(n.rushing?t.rush+Si.rushFor:t.rush),"#ffd23d","rarest animals x8"),u(362,"New animals in",jt(t.round),"#9df58e","a new star in every zone"),Lt(c,"Star animals: five times more likely",d/2,232,24,"#ffffff"),t.star.forEach((f,m)=>{let x=26+m*94;c.fillStyle=vt[pe[f].r].c,c.beginPath(),c.roundRect(x,254,86,92,14),c.fill();let v=this.thumb(f);v&&c.drawImage(v,x+5,256,76,76),Lt(c,pe[f].name.split(" ").pop(),x+43,338,15,"#ffffff","rgba(20,40,60,.6)"),Lt(c,We[m].name.split(" ").pop(),x+43,366,14,"#bfeee6")}),h.t.needsUpdate=!0}let a=un[t.pen+1],o=kn[t.target+1],l=`${t.pen}${t.target}${a&&t.coins>=a.price}${o&&t.coins>=o.price}`;if(e||l!==this.upKey){this.upKey=l;let h=(c,d,u,f)=>{let m=c.x;Wn(m,256,176,"#2b5f56","#fff6df",0),Lt(m,d,128,38,36,"#ffffff"),Lt(m,u,128,74,23,"#a6f5b0"),m.fillStyle=f?t.coins>=f.price?"#4fc04a":"#ea5a50":"#7f95a8",m.beginPath(),m.roundRect(44,98,168,56,18),m.fill(),Lt(m,f?Se(f.price):"Best",128,128,40,"#ffffff"),c.t.needsUpdate=!0};h(i.penSign,"Bigger Pen",a?`room for ${a.n}`:"as big as it gets",a),h(i.targetSign,"Better Target",o?`+${o.hit} Range a hit`:"the very best",o)}}critterIds(){return Object.keys(pe)}thumb(e){this.th=this.th||{};let t=this.th[e];return t||(t=this.th[e]=new Image,t.onload=()=>{t.ok=!0,clearTimeout(this.sgT),this.sgT=setTimeout(()=>this.signs(!0),60)},t.src=window.__ASSETS&&window.__ASSETS[`ui/a_${e}.webp`]||`assets/ui/a_${e}.webp`),t.ok?t:null}render(){let e=this.camera,t=this.world,i=this.critters,n=this.now,s=["town","train","title"].includes(this.state)||this.state==="card"&&!this.pendingValley,a=!s;e.updateMatrixWorld(),t.detail(s?"town":"scope",e.position.z,this.state==="scope"?this.sc.zoom:a?6:1),t.gateMesh.visible=t.wordMesh.visible=!["stars","reveal"].includes(this.state)&&!(this.state==="card"&&a);let o=this.fr||(this.fr=new an);o.setFromProjectionMatrix(Ii.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let l=this.sp||(this.sp=new St),h=Math.tan(e.fov*Math.PI/360),c=this.blobs,d=this.glows,u=0,f=0;i.begin();let m=(p,g,y,_,S=0)=>{u>=160||c.setMatrixAt(u++,Ii.compose(Rt.set(p,g+.05+_*.03,y),vn.setFromEuler(cc.set(S,0,0)),vo.set(_*2,1,_*2)))},x=(p,g,y,_,S,b)=>{if(f>=40)return;d.setMatrixAt(f,Ii.compose(Rt.set(p,g,y),vn.identity(),vo.set(_,S,_)));let R=$e(b);d.instanceColor.setXYZ(f++,R[0],R[1],R[2])},v=(p,g,y,_,S,b,R={})=>{if(l.center.set(g,y+b,_),l.radius=b*3,!o.intersectsSphere(l))return!1;let P=e.position.distanceTo(l.center),D=P*h/b;return D>95?!1:(Ii.compose(Rt.set(g,y,_),vn.setFromEuler(cc.set(R.rx||0,S,R.rz||0)),vo.set(b*(R.sx||1),b*(R.sy||1),b*(R.sx||1))),i.draw(D>21?p+"~":p,Ii,R.phase||0,R.stride||0,R.flap??.12,R.time||0,R.tint||0,R.flash||0,R.pulse||0),!0)};this.put1=v;for(let p of this.herd.list){let g=this.shot&&this.shot.w===p?this.shot:null,y=(g&&this.state!=="flight"&&p.drawS||p.s)*(p.born<1?mo(p.born)*(1.2-.2*p.born):1),_=p.move==="hop"&&p.go,S=_?Math.max(0,Math.sin(p.phase)):0;if(v(p.id,p.x,p.y,-p.d,p.a,y,{phase:p.phase,stride:p.go&&p.move!=="swim"&&p.move!=="fly"?_?.35:.62:.02,flap:p.move==="fly"?.62:p.move==="swim"?.28:.1,time:p.time,tint:g&&g.c||0,flash:g&&g.flash||0,sy:_?.94+S*.12:1+(p.go?Math.abs(Math.sin(p.phase))*.045:Math.sin(p.time*2.4)*.012),sx:_?1.04-S*.07:1,rx:p.move==="swim"?Math.sin(p.time*1.8)*.06:0})){let R=ht(-p.d);m(p.x,R,-p.d,p.rad*1.25,Math.atan(14e-5*p.d)),!g&&(p.star||p.r>=4)&&p.born>.5&&x(p.x,R,-p.d,p.rad*1.5,p.rad*(p.star?8:4.5),p.star?"#ffe066":["","","","","#ffb52e","#ff5d7a","#ff9af0","#8f7aff"][p.r])}}if(s?this.renderCamp(v,m,x):(this.hero.root.visible=!1,this.trail.count=0),i.end(),c.count=u,c.instanceMatrix.needsUpdate=!0,d.count=f,d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0,this.sun){let p=this.sun.target.position;s?p.set(this.me.x*.7,0,this.me.z*.8-2):this.shot&&this.state!=="flight"?p.set(this.shot.w.x,ht(-this.shot.w.d),-this.shot.w.d):p.set(0,0,-34),this.sun.position.set(...wi.sun).multiplyScalar(90).add(p),p.y||(p.y=0),this.sun.target.updateMatrixWorld()}this.renderer.render(this.scene,e),this.tagsUpdate()}renderCamp(e,t,i){let n=this.me,s=this.save,a=this.now,o=this.hero,l=this.state==="title",h=this.world;for(let p of[h.penSign.m,h.targetSign.m])p.visible=p.position.distanceTo(this.camera.position)>3.6;if(o.root.visible=!l,o.root.position.set(n.x,n.y,n.z),o.root.rotation.y=n.a,l||t(n.x,0,n.z,.62),o.carrying!==!!this.carry&&(o.carrying=!!this.carry),this.gun.visible=!this.carry,this.carry){let p=this.carry,g=Math.min(1.15,.7+pe[p.id].scale*.12)*(1+p.k*.12);e(p.id,n.x,n.y+1.62+Math.abs(Math.sin(a*9))*(this.speed>1?.09:.01),n.z,n.a,g,{time:a,phase:a*7,stride:.25,flap:.4,tint:p.c}),p.a&&this.aura(p.a,n.x,n.y+2.4,n.z,.9)}let c=Ae.pen,d=this.rules.penned(),u=new Set;for(let p of d){u.add(p.u);let g=this.penned.get(p.u);g||(g={x:c.x0+3+Math.random()*(c.x1-c.x0-6),z:c.z0+3+Math.random()*(c.z1-c.z0-6),a:Math.random()*6,t:Math.random()*2,go:!1,phase:Math.random()*6,time:Math.random()*9,born:0},this.drop&&this.drop.u===p.u&&(g.x=this.drop.x+1.3,g.z=this.drop.z,this.drop=null),this.penned.set(p.u,g)),this.roam(g,c,pe[p.id],this.dtR||.016,this.penned);let y=pe[p.id],_=this.penScale(y)*Tt[p.k].s*mo(Math.min(1,g.born));e(p.id,g.x,g.y,g.z,g.a,_,{phase:g.phase,stride:g.go?.6:.02,flap:y.move==="fly"?.6:.12,time:g.time,tint:p.c}),t(g.x,0,g.z,_*.95),p.a&&this.aura(p.a,g.x,.9*_,g.z,_),g.cash=(g.cash||Math.random()*3)-(this.dtR||0),g.cash<0&&(g.cash=3,this.state!=="title"&&Math.hypot(g.x-n.x,g.z-n.z)<22&&this.float(`+${Se(this.rules.worth(p)*this.rules.coinX()*3)}`,g.x,1.6*_+.5,g.z,"#ffe066")),g.sc=_}for(let p of this.penned.keys())u.has(p)||this.penned.delete(p);let f=this.rules.buddy;if(f&&!l){let p=this.bud||(this.bud={x:n.x+1,z:n.z+1,a:0,phase:0}),g=n.x-Math.sin(n.a)*1.5+Math.cos(n.a)*.9-p.x,y=n.z-Math.cos(n.a)*1.5-Math.sin(n.a)*.9-p.z,_=Math.hypot(g,y),S=this.dtR||.016;if(_>12&&(p.x+=g,p.z+=y),_>.15){let b=Math.min(_*4,8)*S;p.x+=g/_*b,p.z+=y/_*b,p.phase+=S*12,p.a+=go(Math.atan2(g,y)-p.a)*Math.min(1,S*9)}p.mv=_>.4,e(f.id,p.x,p.mv?Math.abs(Math.sin(p.phase))*.16:0,p.z,p.a,.5,{phase:p.phase,stride:p.mv?.6:0,flap:.5,time:a}),t(p.x,0,p.z,.45)}this.bots.draw(e,t),this.hitT=(this.hitT||0)*Math.exp(-(this.dtR||.016)*7),h.target.rotation.x=-this.hitT*.5,h.target.position.z=Ae.target.z+.2-this.hitT*.12;let m=!l&&this.state==="town"&&!this.ui.name&&this.goalNow&&this.goalNow.to,x=this.trail,v=0;if(m){let p=m[0]-n.x,g=m[1]-n.z,y=Math.hypot(p,g),_=Math.atan2(p,g),S=a*1.6%1.5;for(let b=1.6+S;b<y-.8&&v<40;b+=1.5){let R=Math.min(1,(b-1.4)*1.5,(y-b)*.8),P=Math.floor((b-S)/1.5+Math.floor(a*1.6/1.5))%2?.24:-.24;x.setMatrixAt(v++,Ii.compose(Rt.set(n.x+p/y*b+Math.cos(_)*P,.13,n.z+g/y*b-Math.sin(_)*P),vn.setFromEuler(cc.set(0,_+Math.PI,0)),vo.set(R*1.15,1,R*1.15)))}i(m[0],0,m[1],1.1,5.5,"#ffb52e")}x.count=v,x.instanceMatrix.needsUpdate=!0}penScale(e){return Math.min(e.scale,.62+e.scale*.3)}roam(e,t,i,n,s){e.wide=Math.max(ci(i.id).w,ci(i.id).d)*.46,e.born=Math.min(1,(e.born||0)+n*2),e.time+=n,e.t-=n;let a=i.move==="fly",o=i.move==="hop";if(e.t<=0&&(e.go=!e.go,e.t=e.go?1.5+Math.random()*2.5:1.5+Math.random()*4,e.go&&(e.tx=t.x0+2.2+Math.random()*(t.x1-t.x0-4.4),e.tz=t.z0+2.2+Math.random()*(t.z1-t.z0-4.4))),e.go){let l=e.tx-e.x,h=e.tz-e.z;Math.hypot(l,h)<.4&&(e.t=0),e.a+=_t(go(Math.atan2(l,h)-e.a),-3*n,3*n),e.x+=Math.sin(e.a)*1.25*n,e.z+=Math.cos(e.a)*1.25*n,e.phase+=n*8}for(let l of s.values())if(l!==e){let h=e.x-l.x,c=e.z-l.z,d=Math.hypot(h,c),u=(e.sc||1)*(e.wide||1)+(l.sc||1)*(l.wide||1);d<u&&d>.01&&(e.x+=h/d*(u-d)*.06,e.z+=c/d*(u-d)*.06)}e.x=_t(e.x,t.x0+1.4,t.x1-1.4),e.z=_t(e.z,t.z0+1.4,t.z1-1.4),e.y=o&&e.go?Math.abs(Math.sin(e.phase*.7))*.3:a?.5+Math.sin(e.time*2)*.12:i.move==="swim"?.12:0}aura(e,t,i,n,s){let a=Yt[e];if(Math.random()>.16+e*.03)return;let o=Math.random()*6.28;this.fx.add({x:t+Math.sin(o)*s*1.05,y:i+(Math.random()-.5)*s,z:n+Math.cos(o)*s*1.05,vy:.6,s0:.34*s,s1:.04,life:.9,c:e===6&&Math.random()<.5?"#7affea":a.c,k:[Xn,Xn,ac,oc,Xn,Xn,Xn][e],spin:2,a:.95})}tagsUpdate(){let e=ut("tags"),t=[];if(!this.ui.name||this.ui.name==="title"){if(this.state==="scope"){let l=this.sc.zoom,h=this.rules.maxRange(),c=[];for(let d of this.herd.list){if(d.r<2||d.busy||d===this.target||d.born<.6||d.d>h*1.5+25)continue;let u=d.rad*l/d.d;u<.02||c.push([d.r*10+u,d])}c.sort((d,u)=>u[0]-d[0]);for(let[,d]of c.slice(0,7))t.push([d.x,d.y+d.h+.12*d.s,-d.d,`${d.star?"&#9733; ":""}${vt[d.r].name}`,["","","#a8d8ff","#deb8ff","#ffdc6a","#ffa8bb","#ffc0ef","#d5c8ff"][d.r]]);t.push([Bt(h)*0,ht(-h)+.2,-h,`${ue("target")} Your longest shot`,"#ff9a8f","",1])}else if(this.state==="town"||this.state==="train"){let l=this.goalNow;l&&l.to&&this.state==="town"&&t.push([l.to[0],3.1+Math.sin(this.now*4)*.15,l.to[1],`${l.tag}<br>&#9660;`,"#ffe066","goal"]),this.bots.tags(t);let h=this.me;if(Math.abs(h.x-18)<16&&Math.abs(h.z-29)<14)for(let c of this.rules.penned()){let d=this.penned.get(c.u);d&&Math.hypot(d.x-h.x,d.z-h.z)<7&&t.push([d.x,d.y+ci(c.id).h*d.sc+.2,d.z,`${$n(c)?$n(c)+" ":""}${pe[c.id].name}<small style="color:#ffe066">+${Se(this.rules.worth(c)*this.rules.coinX())} a second</small>`,"#ffffff"])}}}if(this.floats){for(let l of this.floats)l.k+=(this.dtR||.016)*1.1,(this.state==="town"||this.state==="train")&&t.push([l.x,l.y+l.k*1.1,l.z,l.t,l.c,"",0,l.k>.6?1-(l.k-.6)/.4:1,1]);this.floats=this.floats.filter(l=>l.k<1)}let i=this.tagPool=this.tagPool||[];for(;i.length<t.length;){let l=document.createElement("div");e.append(l),i.push({d:l})}let n=innerWidth,s=innerHeight,a=(this.boxes||[]).slice(),o=(l,h,c,d)=>a.some(u=>l<u.right&&c>u.left&&h<u.bottom&&d>u.top);for(let l=0;l<i.length;l++){let h=i[l],c=t[l],d=!1;if(c&&(Rt.set(c[0],c[1],c[2]).project(this.camera),Rt.z<1&&Math.abs(Rt.x)<1.05&&Math.abs(Rt.y)<1.05)){d=!0,(h.h!==c[3]||h.k!==(c[5]||""))&&(h.h=c[3],h.k=c[5]||"",h.d.className=h.k,h.d.innerHTML=c[3],h.d.style.display="",h.w=h.d.offsetWidth,h.t=h.d.offsetHeight,h.on=!0),h.c!==c[4]&&(h.c=c[4],h.d.style.color=c[4]);let u=c[7]??1;h.o!==u&&(h.o=u,h.d.style.opacity=u);let f=(Rt.x+1)*n/2,m=(1-Rt.y)*s/2;h.k==="goal"&&(m=Math.max(m,(this.bb||0)+h.t+4),f=_t(f,h.w/2+110,n-h.w/2-110));let x=f-h.w/2,v=f+h.w/2;c[8]?o(x,m-h.t,v,m)&&(d=!1):x<2||v>n-2||m-h.t<2||o(x+1,m-h.t,v-1,m)?d=!1:a.push({left:x,right:v,top:m-h.t,bottom:m}),d&&(h.d.style.transform=`translate(${f.toFixed(1)}px,${m.toFixed(1)}px) translate(-50%,-100%)`)}h.on!==d&&(h.on=d,h.d.style.display=d?"":"none")}}key(e){let t=this.ui;if(e==="KeyM")return this.act("mute");if(t.name==="catch"){["Enter","Space","KeyE"].includes(e)&&this.act("cardok");return}if(t.name==="pause"){(e==="Escape"||e==="KeyP")&&this.act("resume");return}if(t.name==="title"){(e==="Enter"||e==="Space")&&this.act("play");return}let i={KeyG:"animals",KeyF:"blasters",KeyI:"guide",KeyB:"boosts",KeyO:"outfits",KeyL:"board"};if(t.name){e==="Escape"||e==="KeyP"||i[e]===t.name||e==="KeyE"?this.act("close"):i[e]&&this.state!=="title"&&this.open(i[e]);return}this.shot||(e==="KeyP"||e==="Escape"?this.pause():e==="KeyE"?this.state==="scope"||this.state==="train"?this.leave():this.use&&this.act("use"):i[e]&&this.state!=="card"&&this.open(i[e]))}bought(e,t="buy"){this.audio.play(t),this.ui.toast(e),this.persist(),this.ui.hud(),this.signs(!0),this.ui.refresh()}act(e,t,i){let n=this.save,s=this.rules,a=this.ui,o=this.audio;["set","mute","flip","close","open","cardok","cardclaim","pause","resume","play"].includes(e)||o.play("click",.7);let l=()=>{o.play("nope",.8),a.toast("Not enough coins yet")};switch(e){case"play":this.play();break;case"pause":this.pause();break;case"resume":o.play("close"),this.resume();break;case"totitle":this.paused=!1,o.duck=1,o.volumes(),this.toTitle();break;case"open":if(this.shot||this.state==="card")return;this.open(t);break;case"close":this.close();break;case"leave":this.leave();break;case"use":if(this.use){let h=this.use;h()}break;case"cardok":this.cardDone(!1);break;case"cardclaim":this.cardDone(!0);break;case"zone":a.sel.zone=+t,a.refresh();break;case"claim":this.claim(t),a.refresh();break;case"claimall":{let h=0,c=0;for(let d of s.unclaimed()){let u=s.claim(d);h+=u.range,c+=u.coins}o.play("coins"),a.toast(`${ue("target")}+${Se(h)} Range ${ue("coins")}+${Se(c)}`),this.tut(5),this.persist(),a.refresh();break}case"boost":{let h=s.useBoost(t),c=Wi.find(d=>d.id===t);if(!h)break;if(h.animal){this.gift(h.animal,"A surprise visitor");break}o.play("gift"),a.toast(h.range?`${ue("target")}+${Se(h.range)} Range`:h.coins?`${ue("coins")}+${Se(h.coins)} coins`:`${ue(c.icon)}${c.name} for ${c.mins} minutes`),a.last.quick="",a.hud(),a.refresh(),this.persist();break}case"gift":case"day":{let h=e==="gift"?s.playGift():s.daily();if(!h)break;if(h.animal){this.gift(h.animal,"A present for you");break}o.play("gift"),h.outfit&&this.hero.wear(n.outfit),this.bought(`${ue(h.icon)}${h.coins?`+${Se(h.coins)} coins`:h.text}`,"fanfare");break}case"buyblaster":if(s.buyBlaster(t)){this.hold();let h=s.blaster;n.tut===6&&(this.tut(7),a.big("Ranger ready!","The whole valley is waiting")),this.bought(`${ue("blaster")}${h.name}! ${h.stars.length} lucky star${h.stars.length>1?"s":""}`,"unlock"),this.state==="scope"&&this.toScope()}else l();break;case"useblaster":n.blaster=t,this.hold(),this.persist(),a.refresh(),this.state==="scope"&&this.toScopeQuiet();break;case"outfit":if(n.outfits.includes(t))n.outfit=t;else if(s.buyOutfit(t))o.play("unlock");else{l();break}this.hero.wear(n.outfit),this.persist(),a.refresh();break;case"trail":n.trails.includes(t)?(n.trail=t,this.persist(),a.refresh()):s.buyTrail(t)?this.bought(`${ue("star")}${s.trail.name} trail`,"unlock"):l();break;case"buddy":n.buddies.includes(t)?(n.buddy=t,this.bud=null,this.persist(),a.refresh()):s.buyBuddy(t)?(this.bud=null,this.voice(t),this.bought(`${ue("heart")}${s.buddy.name} will follow you anywhere`,"unlock")):l();break;case"buypen":s.buyPen()?(this.bought(`${ue("home")}Room for ${s.penSize()} animals`,"unlock"),this.fx.burst(Ae.upPen.x,1.5,Ae.upPen.z,26,Sr,5)):l();break;case"buytarget":s.buyTarget()?(this.bought(`${ue("target")}+${Se(s.perHit())} Range a hit`,"unlock"),this.fx.burst(Ae.target.x,2.2,Ae.target.z,26,Sr,5)):l();break;case"best":s.bestTeam(),o.play("home",.7),this.persist(),a.refresh();break;case"swap":{let h=n.bag.find(c=>c.u===+t);if(!h)break;if(h.pen)h.pen=0;else if(s.penned().length<s.penSize())h.pen=1;else{let c=s.penned().sort((d,u)=>s.worth(d)-s.worth(u))[0];c.pen=0,h.pen=1}this.persist(),a.refresh();break}case"setfree":{let h=n.bag.find(u=>u.u===+t);if(!h)break;let c=pe[h.id].name,d=s.free(+t);this.voice(h.id),this.bought(`${ue("heart")}Goodbye, ${c}! +${Se(d)} coins`,"coins");break}case"freeall":{let h=0,c=0;for(let d of n.bag.filter(u=>!u.pen))h+=s.free(d.u),c++;this.bought(`${ue("heart")}${c} friends set free. +${Se(h)} coins`,"coins");break}case"dopromote":s.promote()?(o.play("promote"),a.show(""),this.input.setMode("walk"),this.state==="scope"&&this.leave(),a.big("Promoted!",`You are now a ${s.rank()}`),this.hero.set("cheer"),this.fx.burst(this.me.x,2,this.me.z,60,Sr,7),this.persist(),a.hud(),this.signs(!0)):l();break;case"set":n.set[t]=+i.value,o.volumes(),t==="sound"&&this.now-(this.lt||0)>.12&&(this.lt=this.now,o.play("coin",.6)),this.persist();break;case"flip":n.set[t]=!n.set[t],o.play("toggle"),this.persist(),a.refresh();break;case"gfx":n.set.gfx=t,this.persist(),this.cap=0,this.setGraphics(),a.refresh();break;case"mute":{let h=n.set.sound||n.set.music;h?(this.old=[n.set.sound,n.set.music],n.set.sound=n.set.music=0):[n.set.sound,n.set.music]=this.old||[.8,.5],o.volumes(),ut("b-mute").firstElementChild.outerHTML=ue(h?"mute":"sound"),this.persist(),a.name&&a.refresh();break}case"full":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{});break;case"askwipe":a.sure=!0,a.refresh();break;case"nowipe":a.sure=!1,a.refresh();break;case"wipe":{let h=n.set;this.save=Vd(),this.save.set=h,this.rules=new vr(this.save),this.rules.newStars(),this.herd=new br(this.rules),this.herd.fill(!0),this.carry=null,this.penned.clear(),this.bud=null,this.paused=!1,o.duck=1,o.volumes(),a.sure=!1,this.input.set=h,o.set=h,this.hero.wear(this.save.outfit),this.hold(),this.me.x=.6,this.me.z=22,this.from="",this.toTitle();break}case"cheat":n.coins+=5e12,n.range=Math.max(n.range,6e4),n.owned=ti.map(h=>h.id),n.outfits=Fn.map(h=>h.id),n.trails=dn.map(h=>h.id),n.buddies=Bn.map(h=>h.id),n.tut=9;for(let h in pe)n.guide[h]||(n.guide[h]={n:1,got:1});n.blaster="galaxy",this.hold(),this.bought("Everything is open","unlock");break}}toScopeQuiet(){let e=this.rules.maxRange();this.ui.reach(e,this.rules.blaster.name),this.world.setRange(e)}gift(e,t){e.gift=t,this.backTo=this.state,(this.state==="scope"||this.state==="train")&&this.leave(),this.paused=!1,this.from="",this.audio.play("gift"),this.voice(e.id),this.card(e),this.pendingValley=!1}boards(){let e=this.save,t=e.time/60,i=this.bots.scores(t),n=["You",e.caught,e.earned,e.best],s=(a,o)=>[...i.map(l=>({name:l[0],v:l[a]})),{name:n[0],v:n[a],me:1}].sort((l,h)=>h.v-l.v).map(l=>({...l,t:o(l.v)}));return[s(1,Se),s(2,Se),s(3,a=>a?"1 in "+Se(a):"None yet")]}},jn=new uc,ug=jn.tick.bind(jn);jn.tick=r=>{jn.dtR=jn.paused?0:r,ug(r)};window.__br=jn;jn.boot().catch(r=>{console.error(r),ut("load").innerHTML='<div class="logo" style="font-size:40px"><span>Sorry</span></div><p style="max-width:30em;text-align:center;color:#17324a">This game needs WebGL. Please try an up to date Chrome, Edge, Firefox or Safari.</p>'});
