var Vp=Object.defineProperty;var mu=(r,e)=>{for(var t in e)Vp(r,t,{get:e[t],enumerable:!0})};var Gp=0,Wp=1,Hi=2;var yd=2;var xh=5,Un=100,jp=101,Xp=102;var qp=200,ro=201,Yp=202,_h=203,Wl=204,ps=205,Zp=206,Kp=207,Jp=208,$p=209,Qp=210,ef=211,tf=212,nf=213,rf=214,sf=0,af=1,of=2,lf=3,cf=4,hf=5,uf=6,df=7;var Md=300,gr=301,vr=302,jl=303,Xl=304,so=306,xr=1e3,fs=1001,ql=1002,ui=1003,yh=1004;var Qs=1005;var Nt=1006,Ri=1007;var Bi=1008;var on=1009,bd=1010,Sd=1011,ms=1012,Mh=1013,On=1014,Ei=1015,As=1016,bh=1017,Sh=1018,_r=1020,wd=35902,Td=1021,Ed=1022,Ai=1023,Ad=1024,Rd=1025,gs=1026,yr=1027,wh=1028,Th=1029,ao=1030,Eh=1031;var Ah=1033,Ra=33776,Ca=33777,Pa=33778,Ia=33779,Yl=35840,Zl=35841,Kl=35842,Jl=35843,$l=36196,Ql=37492,ec=37496,tc=37808,ic=37809,nc=37810,rc=37811,sc=37812,ac=37813,oc=37814,lc=37815,cc=37816,hc=37817,uc=37818,dc=37819,pc=37820,fc=37821,La=36492,mc=36494,gc=36495,Cd=36283,vc=36284,xc=36285,_c=36286;var Da=2300,yc=2301,ul=2302,gu=2400,vu=2401,xu=2402;var ei="",Qt="srgb",hn="srgb-linear",oo="linear",Je="srgb";var Qn=7680;var pf=512,ff=513,mf=514,gf=515,vf=516,xf=517,_f=518,yf=519,_u=35044,Pd=35048;var yu="300 es",Mr=2e3,Na=2001,ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ua=Math.PI/180,Mc=180/Math.PI;function Ar(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Ct[255&r]+Ct[r>>8&255]+Ct[r>>16&255]+Ct[r>>24&255]+"-"+Ct[255&e]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[63&t|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[255&i]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]).toLowerCase()}function wt(r,e,t){return Math.max(e,Math.min(t,r))}function Mf(r,e){return(r%e+e)%e}function dl(r,e,t){return(1-t)*r+t*e}function es(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function zt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var re=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class r{constructor(e,t,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],g=n[0],f=n[3],v=n[6],x=n[1],_=n[4],y=n[7],A=n[2],E=n[5],P=n[8];return s[0]=a*g+o*x+l*A,s[3]=a*f+o*_+l*E,s[6]=a*v+o*y+l*P,s[1]=c*g+h*x+u*A,s[4]=c*f+h*_+u*E,s[7]=c*v+h*y+u*P,s[2]=d*g+p*x+m*A,s[5]=d*f+p*_+m*E,s[8]=d*v+p*y+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,m=t*u+i*d+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(n*c-h*i)*g,e[2]=(o*i-n*a)*g,e[3]=d*g,e[4]=(h*t-n*l)*g,e[5]=(n*s-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pl.makeScale(e,t)),this}rotate(e){return this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pl=new Ce;function Id(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function vs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function bf(){let r=vs("canvas");return r.style.display="block",r}var Mu={};function cs(r){r in Mu||(Mu[r]=!0,console.warn(r))}var Ve={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Je&&(r.r=ki(r.r),r.g=ki(r.g),r.b=ki(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Je&&(r.r=fr(r.r),r.g=fr(r.g),r.b=fr(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ei?oo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ki(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function fr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var bu=[.64,.33,.3,.6,.15,.06],Su=[.2126,.7152,.0722],wu=[.3127,.329],Tu=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),er;Ve.define({[hn]:{primaries:bu,whitePoint:wu,transfer:oo,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:Su,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:bu,whitePoint:wu,transfer:Je,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:Su,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}});var bc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{er===void 0&&(er=vs("canvas")),er.width=e.width,er.height=e.height;let i=er.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=er}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*ki(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ki(t[i]/255)):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sf=0,Oa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(fl(n[a].image)):s.push(fl(n[a]))}else s=fl(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function fl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?bc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wf=0,Ot=class r extends ln{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Ar(),this.name="",this.source=new Oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xr:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case xr:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null,Ot.DEFAULT_MAPPING=Md,Ot.DEFAULT_ANISOTROPY=1;var it=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],g=l[2],f=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(p+1)/2,A=(v+1)/2,E=(h+d)/4,P=(u+g)/4,R=(m+f)/4;return _>y&&_>A?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=E/i,s=P/i):y>A?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=E/n,s=R/n):A<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(A),i=P/s,n=R/s),this.set(i,n,s,t),this}let x=Math.sqrt((f-m)*(f-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-m)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sc=class extends ln{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Ot(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Oa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Sc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fa=class extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ui,this.minFilter=ui,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wc=class extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ui,this.minFilter=ui,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],m=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==m){let f=1-o,v=l*d+c*p+h*m+u*g,x=v>=0?1:-1,_=1-v*v;if(_>Number.EPSILON){let A=Math.sqrt(_),E=Math.atan2(A,v*x);f=Math.sin(f*E)/A,o=Math.sin(o*E)/A}let y=o*x;if(l=l*f+d*y,c=c*f+p*y,h=h*f+m*y,u=u*f+g*y,f===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),p=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Au.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ml.copy(this).projectOnVector(e),this.sub(ml)}reflect(e){return this.sub(ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new T,Au=new ti,mi=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(s,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ea.copy(i.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ts),ta.subVectors(this.max,ts),tr.subVectors(e.a,ts),ir.subVectors(e.b,ts),nr.subVectors(e.c,ts),$i.subVectors(ir,tr),Qi.subVectors(nr,ir),En.subVectors(tr,nr);let t=[0,-$i.z,$i.y,0,-Qi.z,Qi.y,0,-En.z,En.y,$i.z,0,-$i.x,Qi.z,0,-Qi.x,En.z,0,-En.x,-$i.y,$i.x,0,-Qi.y,Qi.x,0,-En.y,En.x,0];return!!gl(t,tr,ir,nr,ta)&&(t=[1,0,0,0,1,0,0,0,1],!!gl(t,tr,ir,nr,ta)&&(ia.crossVectors($i,Qi),t=[ia.x,ia.y,ia.z],gl(t,tr,ir,nr,ta)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(li).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Li=[new T,new T,new T,new T,new T,new T,new T,new T],li=new T,ea=new mi,tr=new T,ir=new T,nr=new T,$i=new T,Qi=new T,En=new T,ts=new T,ta=new T,ia=new T,An=new T;function gl(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){An.fromArray(r,s);let o=n.x*Math.abs(An.x)+n.y*Math.abs(An.y)+n.z*Math.abs(An.z),l=e.dot(An),c=t.dot(An),h=i.dot(An);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Tf=new mi,is=new T,vl=new T,Tt=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Tf.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;is.subVectors(e,this.center);let t=is.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(is,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(is.copy(e.center).add(vl)),this.expandByPoint(is.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ui=new T,xl=new T,na=new T,en=new T,_l=new T,ra=new T,yl=new T,br=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){xl.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),en.copy(this.origin).sub(xl);let s=.5*e.distanceTo(t),a=-this.direction.dot(na),o=en.dot(this.direction),l=-en.dot(na),c=en.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=s*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(xl).addScaledVector(na,d),p}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let i=Ui.dot(this.direction),n=Ui.dot(Ui)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,n,s){_l.subVectors(t,e),ra.subVectors(i,e),yl.crossVectors(_l,ra);let a,o=this.direction.dot(yl);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}en.subVectors(this.origin,e);let l=a*this.direction.dot(ra.crossVectors(en,ra));if(l<0)return null;let c=a*this.direction.dot(_l.cross(en));if(c<0||l+c>o)return null;let h=-a*en.dot(yl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class r{constructor(e,t,i,n,s,a,o,l,c,h,u,d,p,m,g,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,u,d,p,m,g,f)}set(e,t,i,n,s,a,o,l,c,h,u,d,p,m,g,f){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=n,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=m,v[11]=g,v[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/rr.setFromMatrixColumn(e,0).length(),s=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,g=c*u;t[0]=d+g*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ef,e,Af)}lookAt(e,t,i){let n=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),tn.crossVectors(i,qt),tn.lengthSq()===0&&(Math.abs(i.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),tn.crossVectors(i,qt)),tn.normalize(),sa.crossVectors(qt,tn),n[0]=tn.x,n[4]=sa.x,n[8]=qt.x,n[1]=tn.y,n[5]=sa.y,n[9]=qt.y,n[2]=tn.z,n[6]=sa.z,n[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],g=i[6],f=i[10],v=i[14],x=i[3],_=i[7],y=i[11],A=i[15],E=n[0],P=n[4],R=n[8],L=n[12],O=n[1],z=n[5],H=n[9],j=n[13],F=n[2],X=n[6],Y=n[10],te=n[14],ee=n[3],fe=n[7],ge=n[11],J=n[15];return s[0]=a*E+o*O+l*F+c*ee,s[4]=a*P+o*z+l*X+c*fe,s[8]=a*R+o*H+l*Y+c*ge,s[12]=a*L+o*j+l*te+c*J,s[1]=h*E+u*O+d*F+p*ee,s[5]=h*P+u*z+d*X+p*fe,s[9]=h*R+u*H+d*Y+p*ge,s[13]=h*L+u*j+d*te+p*J,s[2]=m*E+g*O+f*F+v*ee,s[6]=m*P+g*z+f*X+v*fe,s[10]=m*R+g*H+f*Y+v*ge,s[14]=m*L+g*j+f*te+v*J,s[3]=x*E+_*O+y*F+A*ee,s[7]=x*P+_*z+y*X+A*fe,s[11]=x*R+_*H+y*Y+A*ge,s[15]=x*L+_*j+y*te+A*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-n*c*u-s*o*d+i*c*d+n*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-n*a*p+n*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+i*a*p+s*o*h-i*c*h)+e[15]*(-n*o*h-t*l*u+t*o*d+n*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],g=e[13],f=e[14],v=e[15],x=u*f*c-g*d*c+g*l*p-o*f*p-u*l*v+o*d*v,_=m*d*c-h*f*c-m*l*p+a*f*p+h*l*v-a*d*v,y=h*g*c-m*u*c+m*o*p-a*g*p-h*o*v+a*u*v,A=m*u*l-h*g*l-m*o*d+a*g*d+h*o*f-a*u*f,E=t*x+i*_+n*y+s*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return e[0]=x*P,e[1]=(g*d*s-u*f*s-g*n*p+i*f*p+u*n*v-i*d*v)*P,e[2]=(o*f*s-g*l*s+g*n*c-i*f*c-o*n*v+i*l*v)*P,e[3]=(u*l*s-o*d*s-u*n*c+i*d*c+o*n*p-i*l*p)*P,e[4]=_*P,e[5]=(h*f*s-m*d*s+m*n*p-t*f*p-h*n*v+t*d*v)*P,e[6]=(m*l*s-a*f*s-m*n*c+t*f*c+a*n*v-t*l*v)*P,e[7]=(a*d*s-h*l*s+h*n*c-t*d*c-a*n*p+t*l*p)*P,e[8]=y*P,e[9]=(m*u*s-h*g*s-m*i*p+t*g*p+h*i*v-t*u*v)*P,e[10]=(a*g*s-m*o*s+m*i*c-t*g*c-a*i*v+t*o*v)*P,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*p-t*o*p)*P,e[12]=A*P,e[13]=(h*g*n-m*u*n+m*i*d-t*g*d-h*i*f+t*u*f)*P,e[14]=(m*o*n-a*g*n-m*i*l+t*g*l+a*i*f-t*o*f)*P,e[15]=(a*u*n-h*o*n+h*i*l-t*u*l-a*i*d+t*o*d)*P,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,m=s*u,g=a*h,f=a*u,v=o*u,x=l*c,_=l*h,y=l*u,A=i.x,E=i.y,P=i.z;return n[0]=(1-(g+v))*A,n[1]=(p+y)*A,n[2]=(m-_)*A,n[3]=0,n[4]=(p-y)*E,n[5]=(1-(d+v))*E,n[6]=(f+x)*E,n[7]=0,n[8]=(m+_)*P,n[9]=(f-x)*P,n[10]=(1-(d+g))*P,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=rr.set(n[0],n[1],n[2]).length(),a=rr.set(n[4],n[5],n[6]).length(),o=rr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],ci.copy(this);let l=1/s,c=1/a,h=1/o;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=c,ci.elements[5]*=c,ci.elements[6]*=c,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n),p,m;if(o===Mr)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==Na)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),m=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(a-s),d=(t+e)*c,p=(i+n)*h,m,g;if(o===Mr)m=(a+s)*u,g=-2*u;else{if(o!==Na)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=s*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},rr=new T,ci=new we,Ef=new T(0,0,0),Af=new T(1,1,1),tn=new T,sa=new T,qt=new T,Ru=new we,Cu=new ti,gi=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ru,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Rf=0,Pu=new T,sr=new ti,Di=new we,aa=new T,ns=new T,Cf=new T,Pf=new ti,Iu=new T(1,0,0),Lu=new T(0,1,0),Uu=new T(0,0,1),Du={type:"added"},If={type:"removed"},ar={type:"childadded",child:null},Ml={type:"childremoved",child:null},di=class r extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new T,t=new gi,i=new ti,n=new T(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new we},normalMatrix:{value:new Ce}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Lu,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,t){return Pu.copy(e).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Lu,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?aa.copy(e):aa.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(ns,aa,this.up):Di.lookAt(aa,ns,this.up),this.quaternion.setFromRotationMatrix(Di),n&&(Di.extractRotation(n.matrixWorld),sr.setFromRotationMatrix(Di),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),ar.child=e,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(If),Ml.child=e,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,Cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};di.DEFAULT_UP=new T(0,1,0),di.DEFAULT_MATRIX_AUTO_UPDATE=!0,di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new T,Ni=new T,bl=new T,Oi=new T,or=new T,lr=new T,Nu=new T,Sl=new T,wl=new T,Tl=new T,El=new it,Al=new it,Rl=new it,sn=class r{constructor(e=new T,t=new T,i=new T){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),hi.subVectors(e,t),n.cross(hi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){hi.subVectors(n,t),Ni.subVectors(i,t),bl.subVectors(e,t);let a=hi.dot(hi),o=hi.dot(Ni),l=hi.dot(bl),c=Ni.dot(Ni),h=Ni.dot(bl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Oi)!==null&&Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return El.setScalar(0),Al.setScalar(0),Rl.setScalar(0),El.fromBufferAttribute(e,t),Al.fromBufferAttribute(e,i),Rl.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(El,s.x),a.addScaledVector(Al,s.y),a.addScaledVector(Rl,s.z),a}static isFrontFacing(e,t,i,n){return hi.subVectors(i,t),Ni.subVectors(e,t),hi.cross(Ni).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),.5*hi.cross(Ni).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;or.subVectors(n,i),lr.subVectors(s,i),Sl.subVectors(e,i);let l=or.dot(Sl),c=lr.dot(Sl);if(l<=0&&c<=0)return t.copy(i);wl.subVectors(e,n);let h=or.dot(wl),u=lr.dot(wl);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(or,a);Tl.subVectors(e,s);let p=or.dot(Tl),m=lr.dot(Tl);if(m>=0&&p<=m)return t.copy(s);let g=p*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(lr,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Nu.subVectors(s,n),o=(u-h)/(u-h+(p-m)),t.copy(n).addScaledVector(Nu,o);let v=1/(f+g+d);return a=g*v,o=d*v,t.copy(i).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nn={h:0,s:0,l:0},oa={h:0,s:0,l:0};function Cl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ve.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ve.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Ve.workingColorSpace){if(e=Mf(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Cl(a,s,e+1/3),this.g=Cl(a,s,e),this.b=Cl(a,s,e-1/3)}return Ve.toWorkingColorSpace(this,n),this}setStyle(e,t=Qt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=Ld[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return Ve.fromWorkingColorSpace(Pt.copy(this),e),65536*Math.round(wt(255*Pt.r,0,255))+256*Math.round(wt(255*Pt.g,0,255))+Math.round(wt(255*Pt.b,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.fromWorkingColorSpace(Pt.copy(this),t);let i=Pt.r,n=Pt.g,s=Pt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Qt){Ve.fromWorkingColorSpace(Pt.copy(this),e);let t=Pt.r,i=Pt.g,n=Pt.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(nn),this.setHSL(nn.h+e,nn.s+t,nn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(nn),e.getHSL(oa);let i=dl(nn.h,oa.h,t),n=dl(nn.s,oa.s,t),s=dl(nn.l,oa.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new ze;ze.NAMES=Ld;var Lf=0,Sr=class extends ln{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Ar(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=ps,this.blendEquation=Un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qn,this.stencilZFail=Qn,this.stencilZPass=Qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wl&&(i.blendSrc=this.blendSrc),this.blendDst!==ps&&(i.blendDst=this.blendDst),this.blendEquation!==Un&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ka=class extends Sr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},a0=Uf();function Uf(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var pt=new T,la=new re,je=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_u,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)la.fromBufferAttribute(this,t),la.applyMatrix3(e),this.setXY(t,la.x,la.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=es(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=es(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=es(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=es(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=es(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),n=zt(n,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_u&&(e.usage=this.usage),e}};var za=class extends je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ha=class extends je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pe=class extends je{constructor(e,t,i){super(new Float32Array(e),t,i)}},Df=0,$t=new we,Pl=new di,cr=new T,Yt=new mi,rs=new mi,bt=new T,Be=class r extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Id(e)?Ha:za)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ce().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,i){return $t.makeTranslation(e,t,i),this.applyMatrix4($t),this}scale(e,t,i){return $t.makeScale(e,t,i),this.applyMatrix4($t),this}lookAt(e){return Pl.lookAt(e),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(i,3))}else{for(let i=0,n=t.count;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Yt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new T,1/0);if(e){let i=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];rs.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(Yt.min,rs.min),Yt.expandByPoint(bt),bt.addVectors(Yt.max,rs.max),Yt.expandByPoint(bt)):(Yt.expandByPoint(rs.min),Yt.expandByPoint(rs.max))}Yt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)bt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(bt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bt.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(e,c),bt.add(cr)),n=Math.max(n,i.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new T,l[R]=new T;let c=new T,h=new T,u=new T,d=new re,p=new re,m=new re,g=new T,f=new T;function v(R,L,O){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,O),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,L),m.fromBufferAttribute(s,O),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let z=1/(p.x*m.y-m.x*p.y);isFinite(z)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(z),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(z),o[R].add(g),o[L].add(g),o[O].add(g),l[R].add(f),l[L].add(f),l[O].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,L=x.length;R<L;++R){let O=x[R],z=O.start;for(let H=z,j=z+O.count;H<j;H+=3)v(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let _=new T,y=new T,A=new T,E=new T;function P(R){A.fromBufferAttribute(n,R),E.copy(A);let L=o[R];_.copy(L),_.sub(A.multiplyScalar(A.dot(L))).normalize(),y.crossVectors(E,L);let O=y.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,O)}for(let R=0,L=x.length;R<L;++R){let O=x[R],z=O.start;for(let H=z,j=z+O.count;H<j;H+=3)P(e.getX(H+0)),P(e.getX(H+1)),P(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new je(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new T,s=new T,a=new T,o=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),g=e.getX(d+1),f=e.getX(d+2);n.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let g=0,f=l.length;g<f;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let v=0;v<h;v++)d[m++]=c[p++]}return new je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ou=new we,Rn=new br,ca=new Tt,Fu=new T,ha=new T,ua=new T,da=new T,Il=new T,pa=new T,Bu=new T,fa=new T,Ae=class extends di{constructor(e=new Be,t=new ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){pa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Il.fromBufferAttribute(u,e),a?pa.addScaledVector(Il,h):pa.addScaledVector(Il.sub(t),h))}t.add(pa)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),Rn.copy(e.ray).recast(e.near),ca.containsPoint(Rn.origin)===!1&&(Rn.intersectSphere(ca,Fu)===null||Rn.origin.distanceToSquared(Fu)>(e.far-e.near)**2))return;Ou.copy(s).invert(),Rn.copy(e.ray).applyMatrix4(Ou),i.boundingBox!==null&&Rn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Rn)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let f=d[m],v=a[f.materialIndex];for(let x=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));x<_;x+=3)n=ma(this,v,e,i,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);m<g;m+=3)n=ma(this,a,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),n&&(n.faceIndex=Math.floor(m/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let f=d[m],v=a[f.materialIndex];for(let x=Math.max(f.start,p.start),_=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));x<_;x+=3)n=ma(this,v,e,i,c,h,u,x,x+1,x+2),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);m<g;m+=3)n=ma(this,a,e,i,c,h,u,m,m+1,m+2),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}};function ma(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,ha),r.getVertexPosition(l,ua),r.getVertexPosition(c,da);let h=(function(u,d,p,m,g,f,v,x){let _;if(_=d.side===1?m.intersectTriangle(v,f,g,!0,x):m.intersectTriangle(g,f,v,d.side===0,x),_===null)return null;fa.copy(x),fa.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(fa);return y<p.near||y>p.far?null:{distance:y,point:fa.clone(),object:u}})(r,e,t,i,ha,ua,da,Bu);if(h){let u=new T;sn.getBarycoord(Bu,ha,ua,da,u),n&&(h.uv=sn.getInterpolatedAttribute(n,o,l,c,u,new re)),s&&(h.uv1=sn.getInterpolatedAttribute(s,o,l,c,u,new re)),a&&(h.normal=sn.getInterpolatedAttribute(a,o,l,c,u,new T),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new T,materialIndex:0};sn.getNormal(ha,ua,da,d.normal),h.face=d,h.barycoord=u}return h}var wr=class r extends Be{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function m(g,f,v,x,_,y,A,E,P,R,L){let O=y/P,z=A/R,H=y/2,j=A/2,F=E/2,X=P+1,Y=R+1,te=0,ee=0,fe=new T;for(let ge=0;ge<Y;ge++){let J=ge*z-j;for(let ne=0;ne<X;ne++){let ce=ne*O-H;fe[g]=ce*x,fe[f]=J*_,fe[v]=F,c.push(fe.x,fe.y,fe.z),fe[g]=0,fe[f]=0,fe[v]=E>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(ne/P),u.push(1-ge/R),te+=1}}for(let ge=0;ge<R;ge++)for(let J=0;J<P;J++){let ne=d+J+X*ge,ce=d+J+X*(ge+1),he=d+(J+1)+X*(ge+1),le=d+(J+1)+X*ge;l.push(ne,ce,le),l.push(ce,he,le),ee+=6}o.addGroup(p,ee,L),p+=ee,d+=te}m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,s,4),m("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Tr(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Dt(r){let e={};for(let t=0;t<r.length;t++){let i=Tr(r[t]);for(let n in i)e[n]=i[n]}return e}function Ud(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var Nf={clone:Tr,merge:Dt},Ze=class extends Sr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},cn=class extends di{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Mr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rn=new T,ku=new re,zu=new re,gt=class extends cn{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Mc*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ua*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Mc*Math.atan(Math.tan(.5*Ua*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rn.x,rn.y).multiplyScalar(-e/rn.z),rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rn.x,rn.y).multiplyScalar(-e/rn.z)}getViewSize(e,t){return this.getViewBounds(e,ku,zu),t.subVectors(zu,ku)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ua*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hr=-90,Tc=class extends di{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new gt(hr,1,e,t);n.layers=this.layers,this.add(n);let s=new gt(hr,1,e,t);s.layers=this.layers,this.add(s);let a=new gt(hr,1,e,t);a.layers=this.layers,this.add(a);let o=new gt(hr,1,e,t);o.layers=this.layers,this.add(o);let l=new gt(hr,1,e,t);l.layers=this.layers,this.add(l);let c=new gt(hr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Mr)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Na)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Va=class extends Ot{constructor(e,t,i,n,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:gr,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ec=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Va(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new wr(5,5,5),s=new Ze({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Ae(n,s),o=t.minFilter;return t.minFilter===Bi&&(t.minFilter=Nt),new Tc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},Ll=new T,Of=new T,Ff=new Ce,Fi=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Ll.subVectors(i,t).cross(Of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ll),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ff.getNormalMatrix(e),n=this.coplanarPoint(Ll).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cn=new Tt,ga=new T,xs=class{constructor(e=new Fi,t=new Fi,i=new Fi,n=new Fi,s=new Fi,a=new Fi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],p=n[8],m=n[9],g=n[10],f=n[11],v=n[12],x=n[13],_=n[14],y=n[15];if(i[0].setComponents(l-s,d-c,f-p,y-v).normalize(),i[1].setComponents(l+s,d+c,f+p,y+v).normalize(),i[2].setComponents(l+a,d+h,f+m,y+x).normalize(),i[3].setComponents(l-a,d-h,f-m,y-x).normalize(),i[4].setComponents(l-o,d-u,f-g,y-_).normalize(),t===Mr)i[5].setComponents(l+o,d+u,f+g,y+_).normalize();else{if(t!==Na)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,g,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cn)}intersectsSprite(e){return Cn.center.set(0,0,0),Cn.radius=.7071067811865476,Cn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(ga.x=n.normal.x>0?e.max.x:e.min.x,ga.y=n.normal.y>0?e.max.y:e.min.y,ga.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Dd(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Bf(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var ii=class r extends Be{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],g=[],f=[];for(let v=0;v<h;v++){let x=v*d-a;for(let _=0;_<c;_++){let y=_*u-s;m.push(y,-x,0),g.push(0,0,1),f.push(_/o),f.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<o;x++){let _=x+c*v,y=x+c*(v+1),A=x+1+c*(v+1),E=x+1+c*v;p.push(_,y,E),p.push(y,A,E)}this.setIndex(p),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(g,3)),this.setAttribute("uv",new pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ie={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},oe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},Ti={basic:{uniforms:Dt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Dt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Dt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Dt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Dt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Dt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Dt([oe.points,oe.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Dt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Dt([oe.common,oe.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Dt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Dt([oe.sprite,oe.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:Dt([oe.common,oe.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:Dt([oe.lights,oe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Ti.physical={uniforms:Dt([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var va={r:0,b:0,g:0},Pn=new gi,kf=new we;function zf(r,e,t,i,n,s,a){let o=new ze(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function m(f){let v=f.isScene===!0?f.background:null;return v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v}function g(f,v){f.getRGB(va,Ud(r)),i.buffers.color.setClear(va.r,va.g,va.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(f,v=1){o.set(f),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,g(o,h)},render:function(f){let v=!1,x=m(f);x===null?g(o,h):x&&x.isColor&&(g(x,1),v=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,v){let x=m(v);x&&(x.isCubeTexture||x.mapping===so)?(c===void 0&&(c=new Ae(new wr(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Tr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Pn.copy(v.backgroundRotation),Pn.x*=-1,Pn.y*=-1,Pn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Pn.y*=-1,Pn.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kf.makeRotationFromEuler(Pn)),c.material.toneMapped=Ve.getTransfer(x.colorSpace)!==Je,u===x&&d===x.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ae(new ii(2,2),new Ze({name:"BackgroundMaterial",uniforms:Tr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(x.colorSpace)!==Je,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}}}function Hf(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=c(null),s=n,a=!1;function o(v){return r.bindVertexArray(v)}function l(v){return r.deleteVertexArray(v)}function c(v){let x=[],_=[],y=[];for(let A=0;A<t;A++)x[A]=0,_[A]=0,y[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:y,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let x=0,_=v.length;x<_;x++)v[x]=0}function u(v){d(v,0)}function d(v,x){let _=s.newAttributes,y=s.enabledAttributes,A=s.attributeDivisors;_[v]=1,y[v]===0&&(r.enableVertexAttribArray(v),y[v]=1),A[v]!==x&&(r.vertexAttribDivisor(v,x),A[v]=x)}function p(){let v=s.newAttributes,x=s.enabledAttributes;for(let _=0,y=x.length;_<y;_++)x[_]!==v[_]&&(r.disableVertexAttribArray(_),x[_]=0)}function m(v,x,_,y,A,E,P){P===!0?r.vertexAttribIPointer(v,x,_,A,E):r.vertexAttribPointer(v,x,_,y,A,E)}function g(){f(),a=!0,s!==n&&(s=n,o(s.object))}function f(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(v,x,_,y,A){let E=!1,P=(function(R,L,O){let z=O.wireframe===!0,H=i[R.id];H===void 0&&(H={},i[R.id]=H);let j=H[L.id];j===void 0&&(j={},H[L.id]=j);let F=j[z];return F===void 0&&(F=c(r.createVertexArray()),j[z]=F),F})(y,_,x);s!==P&&(s=P,o(s.object)),E=(function(R,L,O,z){let H=s.attributes,j=L.attributes,F=0,X=O.getAttributes();for(let Y in X)if(X[Y].location>=0){let te=H[Y],ee=j[Y];if(ee===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor)),te===void 0||te.attribute!==ee||ee&&te.data!==ee.data)return!0;F++}return s.attributesNum!==F||s.index!==z})(v,y,_,A),E&&(function(R,L,O,z){let H={},j=L.attributes,F=0,X=O.getAttributes();for(let Y in X)if(X[Y].location>=0){let te=j[Y];te===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(te=R.instanceColor));let ee={};ee.attribute=te,te&&te.data&&(ee.data=te.data),H[Y]=ee,F++}s.attributes=H,s.attributesNum=F,s.index=z})(v,y,_,A),A!==null&&e.update(A,r.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,(function(R,L,O,z){h();let H=z.attributes,j=O.getAttributes(),F=L.defaultAttributeValues;for(let X in j){let Y=j[X];if(Y.location>=0){let te=H[X];if(te===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(te=R.instanceColor)),te!==void 0){let ee=te.normalized,fe=te.itemSize,ge=e.get(te);if(ge===void 0)continue;let J=ge.buffer,ne=ge.type,ce=ge.bytesPerElement,he=ne===r.INT||ne===r.UNSIGNED_INT||te.gpuType===Mh;if(te.isInterleavedBufferAttribute){let le=te.data,w=le.stride,S=te.offset;if(le.isInstancedInterleavedBuffer){for(let D=0;D<Y.locationSize;D++)d(Y.location+D,le.meshPerAttribute);R.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let D=0;D<Y.locationSize;D++)u(Y.location+D);r.bindBuffer(r.ARRAY_BUFFER,J);for(let D=0;D<Y.locationSize;D++)m(Y.location+D,fe/Y.locationSize,ne,ee,w*ce,(S+fe/Y.locationSize*D)*ce,he)}else{if(te.isInstancedBufferAttribute){for(let le=0;le<Y.locationSize;le++)d(Y.location+le,te.meshPerAttribute);R.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let le=0;le<Y.locationSize;le++)u(Y.location+le);r.bindBuffer(r.ARRAY_BUFFER,J);for(let le=0;le<Y.locationSize;le++)m(Y.location+le,fe/Y.locationSize,ne,ee,fe*ce,fe/Y.locationSize*le*ce,he)}}else if(F!==void 0){let ee=F[X];if(ee!==void 0)switch(ee.length){case 2:r.vertexAttrib2fv(Y.location,ee);break;case 3:r.vertexAttrib3fv(Y.location,ee);break;case 4:r.vertexAttrib4fv(Y.location,ee);break;default:r.vertexAttrib1fv(Y.location,ee)}}}}p()})(v,x,_,y),A!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))},reset:g,resetDefaultState:f,dispose:function(){g();for(let v in i){let x=i[v];for(let _ in x){let y=x[_];for(let A in y)l(y[A].object),delete y[A];delete x[_]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let x=i[v.id];for(let _ in x){let y=x[_];for(let A in y)l(y[A].object),delete y[A];delete x[_]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let x in i){let _=i[x];if(_[v.id]===void 0)continue;let y=_[v.id];for(let A in y)l(y[A].object),delete y[A];delete _[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Vf(r,e,t){let i;function n(s,a,o){o!==0&&(r.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){r.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)n(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,i,1)}}}function Gf(r,e,t,i){let n;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(d){return d===Ai||i.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===As&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==on&&i.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Ei&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Wf(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Fi,o=new Ce,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let f=d+4*m,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let x=0,_=d;x!==m;++x,_+=4)a.copy(h[x]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,f=r.get(h);if(!n||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=s?0:i,x=4*v,_=f.clippingState||null;l.value=_,_=c(p,u,x,d);for(let y=0;y!==x;++y)_[y]=t[y];f.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}}}function jf(r){let e=new WeakMap;function t(n,s){return s===jl?n.mapping=gr:s===Xl&&(n.mapping=vr),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===jl||s===Xl){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new Ec(a.height);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var Ac=class extends cn{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hu=[.125,.215,.35,.446,.526,.582],ss=20,Ul=new Ac,Vu=new ze,Dl=null,Nl=0,Ol=0,Fl=!1,Ln=(1+Math.sqrt(5))/2,ur=1/Ln,Gu=[new T(-Ln,ur,0),new T(Ln,ur,0),new T(-ur,0,Ln),new T(ur,0,Ln),new T(0,Ln,-ur),new T(0,Ln,ur),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Nl,Ol),this._renderer.xr.enabled=Fl,e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gr||e.mapping===vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:As,format:Ai,colorSpace:hn,depthBuffer:!1},n=Wu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wu(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Hu.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>a-4?m=Hu[d-a+4-1]:d===0&&(m=0),c.push(m);let g=1/(p-2),f=-g,v=1+g,x=[f,f,v,f,v,v,f,f,v,v,f,v],_=6,y=6,A=3,E=2,P=1,R=new Float32Array(A*y*_),L=new Float32Array(E*y*_),O=new Float32Array(P*y*_);for(let H=0;H<_;H++){let j=H%3*2/3-1,F=H>2?0:-1,X=[j,F,0,j+2/3,F,0,j+2/3,F+1,0,j,F,0,j+2/3,F+1,0,j,F+1,0];R.set(X,A*y*H),L.set(x,E*y*H);let Y=[H,H,H,H,H,H];O.set(Y,P*y*H)}let z=new Be;z.setAttribute("position",new je(R,A)),z.setAttribute("uv",new je(L,E)),z.setAttribute("faceIndex",new je(O,P)),o.push(z),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ss),h=new T(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,Ul)}_sceneToCubeUV(e,t,i,n){let s=new gt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Vu),l.toneMapping=0,l.autoClear=!1;let u=new ka({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Ae(new wr,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(Vu),p=!0);for(let g=0;g<6;g++){let f=g%3;f===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):f===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let v=this._cubeSize;xa(n,f*v,g>2?v:0,v,v),l.setRenderTarget(n),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===gr||e.mapping===vr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ju());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;xa(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Ul)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Gu[(n-s-1)%Gu.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ae(this._lodPlanes[n],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,g=isFinite(s)?1+Math.floor(3*m):ss;g>ss&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let f=[],v=0;for(let y=0;y<ss;++y){let A=y/m,E=Math.exp(-A*A/2);f.push(E),y===0?v+=E:y<g&&(v+=2*E)}for(let y=0;y<f.length;y++)f[y]=f[y]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-i;let _=this._sizeLods[n];xa(t,3*_*(n>x-4?n-x+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,Ul)}};function Wu(r,e,t){let i=new fi(r,e,t);return i.texture.mapping=so,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xa(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function ju(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xu(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function Xf(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===jl||s===Xl,o=s===gr||s===vr;if(a||o){let l=e.get(n),c=l!==void 0?l.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==c)return t===null&&(t=new Ga(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),l.texture;if(l!==void 0)return l.texture;{let h=n.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Ga(r)),l=a?t.fromEquirectangular(n):t.fromCubemap(n),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),n.addEventListener("dispose",i),l.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function qf(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&cs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Yf(r,e,t,i){let n={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,m=d.length;p<m;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let f=0,v=g.length;f<v;f+=3){let x=g[f+0],_=g[f+1],y=g[f+2];c.push(x,_,_,y,y,x)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let f=0,v=g.length/3-1;f<v;f+=3){let x=f+0,_=f+1,y=f+2;c.push(x,_,_,y,y,x)}}}let p=new(Id(c)?Ha:za)(c,1);p.version=d;let m=s.get(l);m&&e.remove(m),s.set(l,p)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,m=d.length;p<m;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Zf(r,e,t){let i,n,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(i,l,n,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(i,l,n,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,n,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function Kf(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Jf(r,e,t){let i=new WeakMap,n=new it;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==h){let R=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),m===!0&&(x=3);let _=a.attributes.position.count*x,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*y*4*h),E=new Fa(A,_,y,h);E.type=Ei,E.needsUpdate=!0;let P=4*x;for(let L=0;L<h;L++){let O=g[L],z=f[L],H=v[L],j=_*y*4*L;for(let F=0;F<O.count;F++){let X=F*P;d===!0&&(n.fromBufferAttribute(O,F),A[j+X+0]=n.x,A[j+X+1]=n.y,A[j+X+2]=n.z,A[j+X+3]=0),p===!0&&(n.fromBufferAttribute(z,F),A[j+X+4]=n.x,A[j+X+5]=n.y,A[j+X+6]=n.z,A[j+X+7]=0),m===!0&&(n.fromBufferAttribute(H,F),A[j+X+8]=n.x,A[j+X+9]=n.y,A[j+X+10]=n.z,A[j+X+11]=H.itemSize===4?n.w:1)}}u={count:h,texture:E,size:new re(_,y)},i.set(a,u),a.addEventListener("dispose",R)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function $f(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var Wa=class extends Ot{constructor(e,t,i,n,s,a,o,l,c,h=1026){if(h!==gs&&h!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===gs&&(i=On),i===void 0&&h===yr&&(i=_r),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ui,this.minFilter=l!==void 0?l:ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Nd=new Ot,qu=new Wa(1,1),Od=new Fa,Fd=new wc,Bd=new Va,Yu=[],Zu=[],Ku=new Float32Array(16),Ju=new Float32Array(9),$u=new Float32Array(4);function Rr(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Yu[n];if(s===void 0&&(s=new Float32Array(n),Yu[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function vt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function xt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function lo(r,e){let t=Zu[e];t===void 0&&(t=new Int32Array(e),Zu[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Qf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function em(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;r.uniform2fv(this.addr,e),xt(t,e)}}function tm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;r.uniform3fv(this.addr,e),xt(t,e)}}function im(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;r.uniform4fv(this.addr,e),xt(t,e)}}function nm(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(vt(t,i))return;$u.set(i),r.uniformMatrix2fv(this.addr,!1,$u),xt(t,i)}}function rm(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(vt(t,i))return;Ju.set(i),r.uniformMatrix3fv(this.addr,!1,Ju),xt(t,i)}}function sm(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(vt(t,i))return;Ku.set(i),r.uniformMatrix4fv(this.addr,!1,Ku),xt(t,i)}}function am(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function om(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;r.uniform2iv(this.addr,e),xt(t,e)}}function lm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;r.uniform3iv(this.addr,e),xt(t,e)}}function cm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;r.uniform4iv(this.addr,e),xt(t,e)}}function hm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function um(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;r.uniform2uiv(this.addr,e),xt(t,e)}}function dm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;r.uniform3uiv(this.addr,e),xt(t,e)}}function pm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;r.uniform4uiv(this.addr,e),xt(t,e)}}function fm(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(qu.compareFunction=515,s=qu):s=Nd,t.setTexture2D(e||s,n)}function mm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Fd,n)}function gm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Bd,n)}function vm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Od,n)}function xm(r,e){r.uniform1fv(this.addr,e)}function _m(r,e){let t=Rr(e,this.size,2);r.uniform2fv(this.addr,t)}function ym(r,e){let t=Rr(e,this.size,3);r.uniform3fv(this.addr,t)}function Mm(r,e){let t=Rr(e,this.size,4);r.uniform4fv(this.addr,t)}function bm(r,e){let t=Rr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Sm(r,e){let t=Rr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function wm(r,e){let t=Rr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Tm(r,e){r.uniform1iv(this.addr,e)}function Em(r,e){r.uniform2iv(this.addr,e)}function Am(r,e){r.uniform3iv(this.addr,e)}function Rm(r,e){r.uniform4iv(this.addr,e)}function Cm(r,e){r.uniform1uiv(this.addr,e)}function Pm(r,e){r.uniform2uiv(this.addr,e)}function Im(r,e){r.uniform3uiv(this.addr,e)}function Lm(r,e){r.uniform4uiv(this.addr,e)}function Um(r,e,t){let i=this.cache,n=e.length,s=lo(t,n);vt(i,s)||(r.uniform1iv(this.addr,s),xt(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Nd,s[a])}function Dm(r,e,t){let i=this.cache,n=e.length,s=lo(t,n);vt(i,s)||(r.uniform1iv(this.addr,s),xt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Fd,s[a])}function Nm(r,e,t){let i=this.cache,n=e.length,s=lo(t,n);vt(i,s)||(r.uniform1iv(this.addr,s),xt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Bd,s[a])}function Om(r,e,t){let i=this.cache,n=e.length,s=lo(t,n);vt(i,s)||(r.uniform1iv(this.addr,s),xt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Od,s[a])}var Rc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Qf;case 35664:return em;case 35665:return tm;case 35666:return im;case 35674:return nm;case 35675:return rm;case 35676:return sm;case 5124:case 35670:return am;case 35667:case 35671:return om;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return dm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return vm}})(t.type)}},Cc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return xm;case 35664:return _m;case 35665:return ym;case 35666:return Mm;case 35674:return bm;case 35675:return Sm;case 35676:return wm;case 5124:case 35670:return Tm;case 35667:case 35671:return Em;case 35668:case 35672:return Am;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Pm;case 36295:return Im;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Om}})(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function Qu(r,e){r.seq.push(e),r.map[e.id]=e}function Fm(r,e,t){let i=r.name,n=i.length;for(Bl.lastIndex=0;;){let s=Bl.exec(i),a=Bl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){Qu(t,c===void 0?new Rc(o,r,e):new Cc(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Pc(o),Qu(t,h)),t=h}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Fm(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function ed(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Bm=0,td=new Ce;function id(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function km(r,e){let t=(function(i){Ve._getMatrix(td,Ve.workingColorSpace,i);let n=`mat3( ${td.elements.map((s=>s.toFixed(4)))} )`;switch(Ve.getTransfer(i)){case oo:return[n,"LinearTransferOETF"];case Je:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zm(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _a=new T;function Hm(){return Ve.getLuminanceCoefficients(_a),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${_a.x.toFixed(4)}, ${_a.y.toFixed(4)}, ${_a.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function as(r){return r!==""}function nd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(r){return r.replace(Vm,Wm)}var Gm=new Map;function Wm(r,e){let t=Ie[e];if(t===void 0){let i=Gm.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Ic(t)}var jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(r){return r.replace(jm,Xm)}function Xm(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function ad(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function qm(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(z){let H="SHADOWMAP_TYPE_BASIC";return z.shadowMapType===1?H="SHADOWMAP_TYPE_PCF":z.shadowMapType===2?H="SHADOWMAP_TYPE_PCF_SOFT":z.shadowMapType===3&&(H="SHADOWMAP_TYPE_VSM"),H})(t),c=(function(z){let H="ENVMAP_TYPE_CUBE";if(z.envMap)switch(z.envMapMode){case gr:case vr:H="ENVMAP_TYPE_CUBE";break;case so:H="ENVMAP_TYPE_CUBE_UV"}return H})(t),h=(function(z){let H="ENVMAP_MODE_REFLECTION";return z.envMap&&z.envMapMode===vr&&(H="ENVMAP_MODE_REFRACTION"),H})(t),u=(function(z){let H="ENVMAP_BLENDING_NONE";if(z.envMap)switch(z.combine){case 0:H="ENVMAP_BLENDING_MULTIPLY";break;case 1:H="ENVMAP_BLENDING_MIX";break;case 2:H="ENVMAP_BLENDING_ADD"}return H})(t),d=(function(z){let H=z.envMapCubeUVHeight;if(H===null)return null;let j=Math.log2(H)-2,F=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,j),112)),texelHeight:F,maxMip:j}})(t),p=(function(z){return[z.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",z.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)})(t),m=(function(z){let H=[];for(let j in z){let F=z[j];F!==!1&&H.push("#define "+j+" "+F)}return H.join(`
`)})(s),g=n.createProgram(),f,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(as).join(`
`),f.length>0&&(f+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(as).join(`
`),v.length>0&&(v+=`
`)):(f=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),v=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ie.tonemapping_pars_fragment:"",t.toneMapping!==0?zm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,km("linearToOutputTexel",t.outputColorSpace),Hm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(as).join(`
`)),a=Ic(a),a=nd(a,t),a=rd(a,t),o=Ic(o),o=nd(o,t),o=rd(o,t),a=sd(a),o=sd(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=x+f+a,y=x+v+o,A=ed(n,n.VERTEX_SHADER,_),E=ed(n,n.FRAGMENT_SHADER,y);function P(z){if(r.debug.checkShaderErrors){let H=n.getProgramInfoLog(g).trim(),j=n.getShaderInfoLog(A).trim(),F=n.getShaderInfoLog(E).trim(),X=!0,Y=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,A,E);else{let te=id(n,A,"vertex"),ee=id(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+H+`
`+te+`
`+ee)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):j!==""&&F!==""||(Y=!1);Y&&(z.diagnostics={runnable:X,programLog:H,vertexShader:{log:j,prefix:f},fragmentShader:{log:F,prefix:v}})}n.deleteShader(A),n.deleteShader(E),R=new mr(n,g),L=(function(H,j){let F={},X=H.getProgramParameter(j,H.ACTIVE_ATTRIBUTES);for(let Y=0;Y<X;Y++){let te=H.getActiveAttrib(j,Y),ee=te.name,fe=1;te.type===H.FLOAT_MAT2&&(fe=2),te.type===H.FLOAT_MAT3&&(fe=3),te.type===H.FLOAT_MAT4&&(fe=4),F[ee]={type:te.type,location:H.getAttribLocation(j,ee),locationSize:fe}}return F})(n,g)}let R,L;n.attachShader(g,A),n.attachShader(g,E),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g),this.getUniforms=function(){return R===void 0&&P(this),R},this.getAttributes=function(){return L===void 0&&P(this),L};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=n.getProgramParameter(g,37297)),O},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=E,this}var Ym=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Uc(e),t.set(e,i)),i}},Uc=class{constructor(e){this.id=Ym++,this.code=e,this.usedTimes=0}};function Zm(r,e,t,i,n,s,a){let o=new Ba,l=new Lc,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,v,x,_,y){let A=_.fog,E=y.geometry,P=f.isMeshStandardMaterial?_.environment:null,R=(f.isMeshStandardMaterial?t:e).get(f.envMap||P),L=R&&R.mapping===so?R.image.height:null,O=m[f.type];f.precision!==null&&(p=n.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let z=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,H=z!==void 0?z.length:0,j,F,X,Y,te=0;if(E.morphAttributes.position!==void 0&&(te=1),E.morphAttributes.normal!==void 0&&(te=2),E.morphAttributes.color!==void 0&&(te=3),O){let Jr=Ti[O];j=Jr.vertexShader,F=Jr.fragmentShader}else j=f.vertexShader,F=f.fragmentShader,l.update(f),X=l.getVertexShaderID(f),Y=l.getFragmentShaderID(f);let ee=r.getRenderTarget(),fe=r.state.buffers.depth.getReversed(),ge=y.isInstancedMesh===!0,J=y.isBatchedMesh===!0,ne=!!f.map,ce=!!f.matcap,he=!!R,le=!!f.aoMap,w=!!f.lightMap,S=!!f.bumpMap,D=!!f.normalMap,N=!!f.displacementMap,C=!!f.emissiveMap,U=!!f.metalnessMap,M=!!f.roughnessMap,I=f.anisotropy>0,k=f.clearcoat>0,Q=f.dispersion>0,B=f.iridescence>0,K=f.sheen>0,Z=f.transmission>0,ie=I&&!!f.anisotropyMap,de=k&&!!f.clearcoatMap,ue=k&&!!f.clearcoatNormalMap,_e=k&&!!f.clearcoatRoughnessMap,Te=B&&!!f.iridescenceMap,He=B&&!!f.iridescenceThicknessMap,De=K&&!!f.sheenColorMap,ye=K&&!!f.sheenRoughnessMap,We=!!f.specularMap,Qe=!!f.specularColorMap,at=!!f.specularIntensityMap,ve=Z&&!!f.transmissionMap,Oe=Z&&!!f.thicknessMap,$e=!!f.gradientMap,Jn=!!f.alphaMap,Ks=f.alphaTest>0,ri=!!f.alphaHash,Si=!!f.extensions,bn=0;f.toneMapped&&(ee!==null&&ee.isXRRenderTarget!==!0||(bn=r.toneMapping));let V={shaderID:O,shaderType:f.type,shaderName:f.name,vertexShader:j,fragmentShader:F,defines:f.defines,customVertexShaderID:X,customFragmentShaderID:Y,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:J,batchingColor:J&&y._colorsTexture!==null,instancing:ge,instancingColor:ge&&y.instanceColor!==null,instancingMorph:ge&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?r.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:hn,alphaToCoverage:!!f.alphaToCoverage,map:ne,matcap:ce,envMap:he,envMapMode:he&&R.mapping,envMapCubeUVHeight:L,aoMap:le,lightMap:w,bumpMap:S,normalMap:D,displacementMap:d&&N,emissiveMap:C,normalMapObjectSpace:D&&f.normalMapType===1,normalMapTangentSpace:D&&f.normalMapType===0,metalnessMap:U,roughnessMap:M,anisotropy:I,anisotropyMap:ie,clearcoat:k,clearcoatMap:de,clearcoatNormalMap:ue,clearcoatRoughnessMap:_e,dispersion:Q,iridescence:B,iridescenceMap:Te,iridescenceThicknessMap:He,sheen:K,sheenColorMap:De,sheenRoughnessMap:ye,specularMap:We,specularColorMap:Qe,specularIntensityMap:at,transmission:Z,transmissionMap:ve,thicknessMap:Oe,gradientMap:$e,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:Jn,alphaTest:Ks,alphaHash:ri,combine:f.combine,mapUv:ne&&g(f.map.channel),aoMapUv:le&&g(f.aoMap.channel),lightMapUv:w&&g(f.lightMap.channel),bumpMapUv:S&&g(f.bumpMap.channel),normalMapUv:D&&g(f.normalMap.channel),displacementMapUv:N&&g(f.displacementMap.channel),emissiveMapUv:C&&g(f.emissiveMap.channel),metalnessMapUv:U&&g(f.metalnessMap.channel),roughnessMapUv:M&&g(f.roughnessMap.channel),anisotropyMapUv:ie&&g(f.anisotropyMap.channel),clearcoatMapUv:de&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:ue&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:He&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:De&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:ye&&g(f.sheenRoughnessMap.channel),specularMapUv:We&&g(f.specularMap.channel),specularColorMapUv:Qe&&g(f.specularColorMap.channel),specularIntensityMapUv:at&&g(f.specularIntensityMap.channel),transmissionMapUv:ve&&g(f.transmissionMap.channel),thicknessMapUv:Oe&&g(f.thicknessMap.channel),alphaMapUv:Jn&&g(f.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(D||I),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!E.attributes.uv&&(ne||Jn),fog:!!A,useFog:f.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:fe,skinning:y.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:te,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&x.length>0,shadowMapType:r.shadowMap.type,toneMapping:bn,decodeVideoTexture:ne&&f.map.isVideoTexture===!0&&Ve.getTransfer(f.map.colorSpace)===Je,decodeVideoTextureEmissive:C&&f.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(f.emissiveMap.colorSpace)===Je,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Si&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Si&&f.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V},getProgramCacheKey:function(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let x in f.defines)v.push(x),v.push(f.defines[x]);return f.isRawShaderMaterial===!1&&((function(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)})(v,f),(function(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)})(v,f),v.push(r.outputColorSpace)),v.push(f.customProgramCacheKey),v.join()},getUniforms:function(f){let v=m[f.type],x;if(v){let _=Ti[v];x=Nf.clone(_.uniforms)}else x=f.uniforms;return x},acquireProgram:function(f,v){let x;for(let _=0,y=h.length;_<y;_++){let A=h[_];if(A.cacheKey===v){x=A,++x.usedTimes;break}}return x===void 0&&(x=new qm(r,v,f,s),h.push(x)),x},releaseProgram:function(f){if(--f.usedTimes==0){let v=h.indexOf(f);h[v]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function Km(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function Jm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function od(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ld(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Jm),i.length>1&&i.sort(o||od),n.length>1&&n.sort(o||od)}}}function $m(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new ld,r.set(e,[n])):t>=i.length?(n=new ld,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function Qm(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new ze};break;case"SpotLight":t={position:new T,direction:new T,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new T,halfWidth:new T,halfHeight:new T}}return r[e.id]=t,t}}}var eg=0;function tg(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function ig(r){let e=new Qm,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new T);let n=new T,s=new we,a=new we;return{setup:function(o){let l=0,c=0,h=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let u=0,d=0,p=0,m=0,g=0,f=0,v=0,x=0,_=0,y=0,A=0;o.sort(tg);for(let P=0,R=o.length;P<R;P++){let L=o[P],O=L.color,z=L.intensity,H=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)l+=O.r*z,c+=O.g*z,h+=O.b*z;else if(L.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(L.sh.coefficients[F],z);A++}else if(L.isDirectionalLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,Y=t.get(L);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.directionalShadow[u]=Y,i.directionalShadowMap[u]=j,i.directionalShadowMatrix[u]=L.shadow.matrix,f++}i.directional[u]=F,u++}else if(L.isSpotLight){let F=e.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(O).multiplyScalar(z),F.distance=H,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,i.spot[p]=F;let X=L.shadow;if(L.map&&(i.spotLightMap[_]=L.map,_++,X.updateMatrices(L),L.castShadow&&y++),i.spotLightMatrix[p]=X.matrix,L.castShadow){let Y=t.get(L);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=j,x++}p++}else if(L.isRectAreaLight){let F=e.get(L);F.color.copy(O).multiplyScalar(z),F.halfWidth.set(.5*L.width,0,0),F.halfHeight.set(0,.5*L.height,0),i.rectArea[m]=F,m++}else if(L.isPointLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let X=L.shadow,Y=t.get(L);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,Y.shadowCameraNear=X.camera.near,Y.shadowCameraFar=X.camera.far,i.pointShadow[d]=Y,i.pointShadowMap[d]=j,i.pointShadowMatrix[d]=L.shadow.matrix,v++}i.point[d]=F,d++}else if(L.isHemisphereLight){let F=e.get(L);F.skyColor.copy(L.color).multiplyScalar(z),F.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[g]=F,g++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let E=i.hash;E.directionalLength===u&&E.pointLength===d&&E.spotLength===p&&E.rectAreaLength===m&&E.hemiLength===g&&E.numDirectionalShadows===f&&E.numPointShadows===v&&E.numSpotShadows===x&&E.numSpotMaps===_&&E.numLightProbes===A||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=g,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=A,E.directionalLength=u,E.pointLength=d,E.spotLength=p,E.rectAreaLength=m,E.hemiLength=g,E.numDirectionalShadows=f,E.numPointShadows=v,E.numSpotShadows=x,E.numSpotMaps=_,E.numLightProbes=A,i.version=eg++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let v=o[g];if(v.isDirectionalLight){let x=i.directional[c];x.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),c++}else if(v.isSpotLight){let x=i.spot[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let x=i.rectArea[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(.5*v.width,0,0),x.halfHeight.set(0,.5*v.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(v.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let x=i.hemi[p];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),p++}}},state:i}}function cd(r){let e=new ig(r),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function ng(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),s;return n===void 0?(s=new cd(r),e.set(t,[s])):i>=n.length?(s=new cd(r),n.push(s)):s=n[i],s},dispose:function(){e=new WeakMap}}}var Dc=class extends Sr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends Sr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rg(r,e,t){let i=new xs,n=new re,s=new re,a=new it,o=new Dc({depthPacking:3201}),l=new Nc,c={},h=t.maxTextureSize,u={[Gp]:1,[Wp]:0,[Hi]:2},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ae(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function x(E,P){let R=e.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new fi(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(P,null,R,d,g,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(P,null,R,p,g,null)}function _(E,P,R,L){let O=null,z=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(z!==void 0)O=z;else if(O=R.isPointLight===!0?l:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let H=O.uuid,j=P.uuid,F=c[H];F===void 0&&(F={},c[H]=F);let X=F[j];X===void 0&&(X=O.clone(),F[j]=X,P.addEventListener("dispose",A)),O=X}return O.visible=P.visible,O.wireframe=P.wireframe,O.side=L===3?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],O.alphaMap=P.alphaMap,O.alphaTest=P.alphaTest,O.map=P.map,O.clipShadows=P.clipShadows,O.clippingPlanes=P.clippingPlanes,O.clipIntersection=P.clipIntersection,O.displacementMap=P.displacementMap,O.displacementScale=P.displacementScale,O.displacementBias=P.displacementBias,O.wireframeLinewidth=P.wireframeLinewidth,O.linewidth=P.linewidth,R.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(r.properties.get(O).light=R),O}function y(E,P,R,L,O){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===3)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let H=e.update(E),j=E.material;if(Array.isArray(j)){let F=H.groups;for(let X=0,Y=F.length;X<Y;X++){let te=F[X],ee=j[te.materialIndex];if(ee&&ee.visible){let fe=_(E,ee,L,O);E.onBeforeShadow(r,E,P,R,H,fe,te),r.renderBufferDirect(R,null,H,fe,E,te),E.onAfterShadow(r,E,P,R,H,fe,te)}}}else if(j.visible){let F=_(E,j,L,O);E.onBeforeShadow(r,E,P,R,H,F,null),r.renderBufferDirect(R,null,H,F,E,null),E.onAfterShadow(r,E,P,R,H,F,null)}}let z=E.children;for(let H=0,j=z.length;H<j;H++)y(z[H],P,R,L,O)}function A(E){E.target.removeEventListener("dispose",A);for(let P in c){let R=c[P],L=E.target.uuid;L in R&&(R[L].dispose(),delete R[L])}}this.render=function(E,P,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;let L=r.getRenderTarget(),O=r.getActiveCubeFace(),z=r.getActiveMipmapLevel(),H=r.state;H.setBlending(0),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let j=v!==3&&this.type===3,F=v===3&&this.type!==3;for(let X=0,Y=E.length;X<Y;X++){let te=E[X],ee=te.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;n.copy(ee.mapSize);let fe=ee.getFrameExtents();if(n.multiply(fe),s.copy(ee.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/fe.x),n.x=s.x*fe.x,ee.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/fe.y),n.y=s.y*fe.y,ee.mapSize.y=s.y)),ee.map===null||j===!0||F===!0){let J=this.type!==3?{minFilter:ui,magFilter:ui}:{};ee.map!==null&&ee.map.dispose(),ee.map=new fi(n.x,n.y,J),ee.map.texture.name=te.name+".shadowMap",ee.camera.updateProjectionMatrix()}r.setRenderTarget(ee.map),r.clear();let ge=ee.getViewportCount();for(let J=0;J<ge;J++){let ne=ee.getViewport(J);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),H.viewport(a),ee.updateMatrices(te,J),i=ee.getFrustum(),y(P,R,ee.camera,te,this.type)}ee.isPointLightShadow!==!0&&this.type===3&&x(ee,R),ee.needsUpdate=!1}v=this.type,f.needsUpdate=!1,r.setRenderTarget(L,O,z)}}var sg={[sf]:1,[of]:6,[cf]:7,[lf]:5,[af]:0,[uf]:2,[df]:4,[hf]:3};function ag(r,e){let t=new function(){let M=!1,I=new it,k=null,Q=new it(0,0,0,0);return{setMask:function(B){k===B||M||(r.colorMask(B,B,B,B),k=B)},setLocked:function(B){M=B},setClear:function(B,K,Z,ie,de){de===!0&&(B*=ie,K*=ie,Z*=ie),I.set(B,K,Z,ie),Q.equals(I)===!1&&(r.clearColor(B,K,Z,ie),Q.copy(I))},reset:function(){M=!1,k=null,Q.set(-1,0,0,0)}}},i=new function(){let M=!1,I=!1,k=null,Q=null,B=null;return{setReversed:function(K){if(I!==K){let Z=e.get("EXT_clip_control");I?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT);let ie=B;B=null,this.setClear(ie)}I=K},getReversed:function(){return I},setTest:function(K){K?he(r.DEPTH_TEST):le(r.DEPTH_TEST)},setMask:function(K){k===K||M||(r.depthMask(K),k=K)},setFunc:function(K){if(I&&(K=sg[K]),Q!==K){switch(K){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}Q=K}},setLocked:function(K){M=K},setClear:function(K){B!==K&&(I&&(K=1-K),r.clearDepth(K),B=K)},reset:function(){M=!1,k=null,Q=null,B=null,I=!1}}},n=new function(){let M=!1,I=null,k=null,Q=null,B=null,K=null,Z=null,ie=null,de=null;return{setTest:function(ue){M||(ue?he(r.STENCIL_TEST):le(r.STENCIL_TEST))},setMask:function(ue){I===ue||M||(r.stencilMask(ue),I=ue)},setFunc:function(ue,_e,Te){k===ue&&Q===_e&&B===Te||(r.stencilFunc(ue,_e,Te),k=ue,Q=_e,B=Te)},setOp:function(ue,_e,Te){K===ue&&Z===_e&&ie===Te||(r.stencilOp(ue,_e,Te),K=ue,Z=_e,ie=Te)},setLocked:function(ue){M=ue},setClear:function(ue){de!==ue&&(r.clearStencil(ue),de=ue)},reset:function(){M=!1,I=null,k=null,Q=null,B=null,K=null,Z=null,ie=null,de=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,g=null,f=null,v=null,x=null,_=null,y=new ze(0,0,0),A=0,E=!1,P=null,R=null,L=null,O=null,z=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,F=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(X)[1]),j=F>=1):X.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),j=F>=2);let Y=null,te={},ee=r.getParameter(r.SCISSOR_BOX),fe=r.getParameter(r.VIEWPORT),ge=new it().fromArray(ee),J=new it().fromArray(fe);function ne(M,I,k,Q){let B=new Uint8Array(4),K=r.createTexture();r.bindTexture(M,K),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Z=0;Z<k;Z++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(I,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,B):r.texImage2D(I+Z,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,B);return K}let ce={};function he(M){o[M]!==!0&&(r.enable(M),o[M]=!0)}function le(M){o[M]!==!1&&(r.disable(M),o[M]=!1)}ce[r.TEXTURE_2D]=ne(r.TEXTURE_2D,r.TEXTURE_2D,1),ce[r.TEXTURE_CUBE_MAP]=ne(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[r.TEXTURE_2D_ARRAY]=ne(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ce[r.TEXTURE_3D]=ne(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),he(r.DEPTH_TEST),i.setFunc(3),N(!1),C(1),he(r.CULL_FACE),D(0);let w={[Un]:r.FUNC_ADD,[jp]:r.FUNC_SUBTRACT,[Xp]:r.FUNC_REVERSE_SUBTRACT};w[103]=r.MIN,w[104]=r.MAX;let S={[qp]:r.ZERO,[ro]:r.ONE,[Yp]:r.SRC_COLOR,[Wl]:r.SRC_ALPHA,[Qp]:r.SRC_ALPHA_SATURATE,[Jp]:r.DST_COLOR,[Zp]:r.DST_ALPHA,[_h]:r.ONE_MINUS_SRC_COLOR,[ps]:r.ONE_MINUS_SRC_ALPHA,[$p]:r.ONE_MINUS_DST_COLOR,[Kp]:r.ONE_MINUS_DST_ALPHA,[ef]:r.CONSTANT_COLOR,[tf]:r.ONE_MINUS_CONSTANT_COLOR,[nf]:r.CONSTANT_ALPHA,[rf]:r.ONE_MINUS_CONSTANT_ALPHA};function D(M,I,k,Q,B,K,Z,ie,de,ue){if(M!==0){if(d===!1&&(he(r.BLEND),d=!0),M===5)B=B||I,K=K||k,Z=Z||Q,I===m&&B===v||(r.blendEquationSeparate(w[I],w[B]),m=I,v=B),k===g&&Q===f&&K===x&&Z===_||(r.blendFuncSeparate(S[k],S[Q],S[K],S[Z]),g=k,f=Q,x=K,_=Z),ie.equals(y)!==!1&&de===A||(r.blendColor(ie.r,ie.g,ie.b,de),y.copy(ie),A=de),p=M,E=!1;else if(M!==p||ue!==E){if(m===Un&&v===Un||(r.blendEquation(r.FUNC_ADD),m=Un,v=Un),ue)switch(M){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}g=null,f=null,x=null,_=null,y.set(0,0,0),A=0,p=M,E=ue}}else d===!0&&(le(r.BLEND),d=!1)}function N(M){P!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),P=M)}function C(M){M!==0?(he(r.CULL_FACE),M!==R&&(M===1?r.cullFace(r.BACK):M===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):le(r.CULL_FACE),R=M}function U(M,I,k){M?(he(r.POLYGON_OFFSET_FILL),O===I&&z===k||(r.polygonOffset(I,k),O=I,z=k)):le(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:he,disable:le,bindFramebuffer:function(M,I){return l[M]!==I&&(r.bindFramebuffer(M,I),l[M]=I,M===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=I),M===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(M,I){let k=h,Q=!1;if(M){k=c.get(I),k===void 0&&(k=[],c.set(I,k));let B=M.textures;if(k.length!==B.length||k[0]!==r.COLOR_ATTACHMENT0){for(let K=0,Z=B.length;K<Z;K++)k[K]=r.COLOR_ATTACHMENT0+K;k.length=B.length,Q=!0}}else k[0]!==r.BACK&&(k[0]=r.BACK,Q=!0);Q&&r.drawBuffers(k)},useProgram:function(M){return u!==M&&(r.useProgram(M),u=M,!0)},setBlending:D,setMaterial:function(M,I){M.side===2?le(r.CULL_FACE):he(r.CULL_FACE);let k=M.side===1;I&&(k=!k),N(k),M.blending===1&&M.transparent===!1?D(0):D(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),i.setFunc(M.depthFunc),i.setTest(M.depthTest),i.setMask(M.depthWrite),t.setMask(M.colorWrite);let Q=M.stencilWrite;n.setTest(Q),Q&&(n.setMask(M.stencilWriteMask),n.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),n.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),U(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?he(r.SAMPLE_ALPHA_TO_COVERAGE):le(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:N,setCullFace:C,setLineWidth:function(M){M!==L&&(j&&r.lineWidth(M),L=M)},setPolygonOffset:U,setScissorTest:function(M){M?he(r.SCISSOR_TEST):le(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+H-1),Y!==M&&(r.activeTexture(M),Y=M)},bindTexture:function(M,I,k){k===void 0&&(k=Y===null?r.TEXTURE0+H-1:Y);let Q=te[k];Q===void 0&&(Q={type:void 0,texture:void 0},te[k]=Q),Q.type===M&&Q.texture===I||(Y!==k&&(r.activeTexture(k),Y=k),r.bindTexture(M,I||ce[M]),Q.type=M,Q.texture=I)},unbindTexture:function(){let M=te[Y];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,I){let k=a.get(I);k===void 0&&(k=new WeakMap,a.set(I,k));let Q=k.get(M);Q===void 0&&(Q=r.getUniformBlockIndex(I,M.name),k.set(M,Q))},uniformBlockBinding:function(M,I){let k=a.get(I).get(M);s.get(I)!==k&&(r.uniformBlockBinding(I,k,M.__bindingPointIndex),s.set(I,k))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){ge.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),ge.copy(M))},viewport:function(M){J.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),J.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},Y=null,te={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,g=null,f=null,v=null,x=null,_=null,y=new ze(0,0,0),A=0,E=!1,P=null,R=null,L=null,O=null,z=null,ge.set(0,0,r.canvas.width,r.canvas.height),J.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function hd(r,e,t,i){let n=(function(s){switch(s){case on:case bd:return{byteLength:1,components:1};case ms:case Sd:case As:return{byteLength:2,components:1};case bh:case Sh:return{byteLength:2,components:4};case On:case Mh:case Ei:return{byteLength:4,components:1};case wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case Td:case Ad:return r*e;case Rd:return r*e*2;case wh:case Th:return r*e/n.components*n.byteLength;case ao:case Eh:return r*e*2/n.components*n.byteLength;case Ed:return r*e*3/n.components*n.byteLength;case Ai:case Ah:return r*e*4/n.components*n.byteLength;case Ra:case Ca:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Pa:case Ia:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Jl:return Math.max(r,16)*Math.max(e,8)/4;case Yl:case Kl:return Math.max(r,8)*Math.max(e,8)/2;case $l:case Ql:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ec:case tc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case La:case mc:case gc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Cd:case vc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case xc:case _c:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function og(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,S){return p?new OffscreenCanvas(w,S):vs("canvas")}function g(w,S,D){let N=1,C=le(w);if((C.width>D||C.height>D)&&(N=D/Math.max(C.width,C.height)),N<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let U=Math.floor(N*C.width),M=Math.floor(N*C.height);u===void 0&&(u=m(U,M));let I=S?m(U,M):u;return I.width=U,I.height=M,I.getContext("2d").drawImage(w,0,0,U,M),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+U+"x"+M+")."),I}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),w}return w}function f(w){return w.generateMipmaps}function v(w){r.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(w,S,D,N,C=!1){if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let U=S;if(S===r.RED&&(D===r.FLOAT&&(U=r.R32F),D===r.HALF_FLOAT&&(U=r.R16F),D===r.UNSIGNED_BYTE&&(U=r.R8)),S===r.RED_INTEGER&&(D===r.UNSIGNED_BYTE&&(U=r.R8UI),D===r.UNSIGNED_SHORT&&(U=r.R16UI),D===r.UNSIGNED_INT&&(U=r.R32UI),D===r.BYTE&&(U=r.R8I),D===r.SHORT&&(U=r.R16I),D===r.INT&&(U=r.R32I)),S===r.RG&&(D===r.FLOAT&&(U=r.RG32F),D===r.HALF_FLOAT&&(U=r.RG16F),D===r.UNSIGNED_BYTE&&(U=r.RG8)),S===r.RG_INTEGER&&(D===r.UNSIGNED_BYTE&&(U=r.RG8UI),D===r.UNSIGNED_SHORT&&(U=r.RG16UI),D===r.UNSIGNED_INT&&(U=r.RG32UI),D===r.BYTE&&(U=r.RG8I),D===r.SHORT&&(U=r.RG16I),D===r.INT&&(U=r.RG32I)),S===r.RGB_INTEGER&&(D===r.UNSIGNED_BYTE&&(U=r.RGB8UI),D===r.UNSIGNED_SHORT&&(U=r.RGB16UI),D===r.UNSIGNED_INT&&(U=r.RGB32UI),D===r.BYTE&&(U=r.RGB8I),D===r.SHORT&&(U=r.RGB16I),D===r.INT&&(U=r.RGB32I)),S===r.RGBA_INTEGER&&(D===r.UNSIGNED_BYTE&&(U=r.RGBA8UI),D===r.UNSIGNED_SHORT&&(U=r.RGBA16UI),D===r.UNSIGNED_INT&&(U=r.RGBA32UI),D===r.BYTE&&(U=r.RGBA8I),D===r.SHORT&&(U=r.RGBA16I),D===r.INT&&(U=r.RGBA32I)),S===r.RGB&&D===r.UNSIGNED_INT_5_9_9_9_REV&&(U=r.RGB9_E5),S===r.RGBA){let M=C?oo:Ve.getTransfer(N);D===r.FLOAT&&(U=r.RGBA32F),D===r.HALF_FLOAT&&(U=r.RGBA16F),D===r.UNSIGNED_BYTE&&(U=M===Je?r.SRGB8_ALPHA8:r.RGBA8),D===r.UNSIGNED_SHORT_4_4_4_4&&(U=r.RGBA4),D===r.UNSIGNED_SHORT_5_5_5_1&&(U=r.RGB5_A1)}return U!==r.R16F&&U!==r.R32F&&U!==r.RG16F&&U!==r.RG32F&&U!==r.RGBA16F&&U!==r.RGBA32F||e.get("EXT_color_buffer_float"),U}function y(w,S){let D;return w?S===null||S===On||S===_r?D=r.DEPTH24_STENCIL8:S===Ei?D=r.DEPTH32F_STENCIL8:S===ms&&(D=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===On||S===_r?D=r.DEPTH_COMPONENT24:S===Ei?D=r.DEPTH_COMPONENT32F:S===ms&&(D=r.DEPTH_COMPONENT16),D}function A(w,S){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==ui&&w.minFilter!==Nt?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function E(w){let S=w.target;S.removeEventListener("dispose",E),(function(D){let N=i.get(D);if(N.__webglInit===void 0)return;let C=D.source,U=d.get(C);if(U){let M=U[N.__cacheKey];M.usedTimes--,M.usedTimes===0&&R(D),Object.keys(U).length===0&&d.delete(C)}i.remove(D)})(S),S.isVideoTexture&&h.delete(S)}function P(w){let S=w.target;S.removeEventListener("dispose",P),(function(D){let N=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(N.__webglFramebuffer[U]))for(let M=0;M<N.__webglFramebuffer[U].length;M++)r.deleteFramebuffer(N.__webglFramebuffer[U][M]);else r.deleteFramebuffer(N.__webglFramebuffer[U]);N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer[U])}else{if(Array.isArray(N.__webglFramebuffer))for(let U=0;U<N.__webglFramebuffer.length;U++)r.deleteFramebuffer(N.__webglFramebuffer[U]);else r.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&r.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let U=0;U<N.__webglColorRenderbuffer.length;U++)N.__webglColorRenderbuffer[U]&&r.deleteRenderbuffer(N.__webglColorRenderbuffer[U]);N.__webglDepthRenderbuffer&&r.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let C=D.textures;for(let U=0,M=C.length;U<M;U++){let I=i.get(C[U]);I.__webglTexture&&(r.deleteTexture(I.__webglTexture),a.memory.textures--),i.remove(C[U])}i.remove(D)})(S)}function R(w){let S=i.get(w);r.deleteTexture(S.__webglTexture);let D=w.source;delete d.get(D)[S.__cacheKey],a.memory.textures--}let L=0;function O(w,S){let D=i.get(w);if(w.isVideoTexture&&(function(N){let C=a.render.frame;h.get(N)!==C&&(h.set(N,C),N.update())})(w),w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){let N=w.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void Y(D,w,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,D.__webglTexture,r.TEXTURE0+S)}let z={[xr]:r.REPEAT,[fs]:r.CLAMP_TO_EDGE,[ql]:r.MIRRORED_REPEAT},H={[ui]:r.NEAREST,[yh]:r.NEAREST_MIPMAP_NEAREST,[Qs]:r.NEAREST_MIPMAP_LINEAR,[Nt]:r.LINEAR,[Ri]:r.LINEAR_MIPMAP_NEAREST,[Bi]:r.LINEAR_MIPMAP_LINEAR},j={[pf]:r.NEVER,[yf]:r.ALWAYS,[ff]:r.LESS,[gf]:r.LEQUAL,[mf]:r.EQUAL,[_f]:r.GEQUAL,[vf]:r.GREATER,[xf]:r.NOTEQUAL};function F(w,S){if(S.type!==Ei||e.has("OES_texture_float_linear")!==!1||S.magFilter!==Nt&&S.magFilter!==Ri&&S.magFilter!==Qs&&S.magFilter!==Bi&&S.minFilter!==Nt&&S.minFilter!==Ri&&S.minFilter!==Qs&&S.minFilter!==Bi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(w,r.TEXTURE_WRAP_S,z[S.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,z[S.wrapT]),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,z[S.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,H[S.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,H[S.minFilter]),S.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,j[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ui||S.minFilter!==Qs&&S.minFilter!==Bi||S.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");r.texParameterf(w,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function X(w,S){let D=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",E));let N=S.source,C=d.get(N);C===void 0&&(C={},d.set(N,C));let U=(function(M){let I=[];return I.push(M.wrapS),I.push(M.wrapT),I.push(M.wrapR||0),I.push(M.magFilter),I.push(M.minFilter),I.push(M.anisotropy),I.push(M.internalFormat),I.push(M.format),I.push(M.type),I.push(M.generateMipmaps),I.push(M.premultiplyAlpha),I.push(M.flipY),I.push(M.unpackAlignment),I.push(M.colorSpace),I.join()})(S);if(U!==w.__cacheKey){C[U]===void 0&&(C[U]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,D=!0),C[U].usedTimes++;let M=C[w.__cacheKey];M!==void 0&&(C[w.__cacheKey].usedTimes--,M.usedTimes===0&&R(S)),w.__cacheKey=U,w.__webglTexture=C[U].texture}return D}function Y(w,S,D){let N=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(N=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(N=r.TEXTURE_3D);let C=X(w,S),U=S.source;t.bindTexture(N,w.__webglTexture,r.TEXTURE0+D);let M=i.get(U);if(U.version!==M.__version||C===!0){t.activeTexture(r.TEXTURE0+D);let I=Ve.getPrimaries(Ve.workingColorSpace),k=S.colorSpace===ei?null:Ve.getPrimaries(S.colorSpace),Q=S.colorSpace===ei||I===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let B=g(S.image,!1,n.maxTextureSize);B=he(S,B);let K=s.convert(S.format,S.colorSpace),Z=s.convert(S.type),ie,de=_(S.internalFormat,K,Z,S.colorSpace,S.isVideoTexture);F(N,S);let ue=S.mipmaps,_e=S.isVideoTexture!==!0,Te=M.__version===void 0||C===!0,He=U.dataReady,De=A(S,B);if(S.isDepthTexture)de=y(S.format===yr,S.type),Te&&(_e?t.texStorage2D(r.TEXTURE_2D,1,de,B.width,B.height):t.texImage2D(r.TEXTURE_2D,0,de,B.width,B.height,0,K,Z,null));else if(S.isDataTexture)if(ue.length>0){_e&&Te&&t.texStorage2D(r.TEXTURE_2D,De,de,ue[0].width,ue[0].height);for(let ye=0,We=ue.length;ye<We;ye++)ie=ue[ye],_e?He&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,ie.width,ie.height,K,Z,ie.data):t.texImage2D(r.TEXTURE_2D,ye,de,ie.width,ie.height,0,K,Z,ie.data);S.generateMipmaps=!1}else _e?(Te&&t.texStorage2D(r.TEXTURE_2D,De,de,B.width,B.height),He&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,B.width,B.height,K,Z,B.data)):t.texImage2D(r.TEXTURE_2D,0,de,B.width,B.height,0,K,Z,B.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_e&&Te&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,de,ue[0].width,ue[0].height,B.depth);for(let ye=0,We=ue.length;ye<We;ye++)if(ie=ue[ye],S.format!==Ai)if(K!==null)if(_e){if(He)if(S.layerUpdates.size>0){let Qe=hd(ie.width,ie.height,S.format,S.type);for(let at of S.layerUpdates){let ve=ie.data.subarray(at*Qe/ie.data.BYTES_PER_ELEMENT,(at+1)*Qe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,at,ie.width,ie.height,1,K,ve)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,ie.width,ie.height,B.depth,K,ie.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,de,ie.width,ie.height,B.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?He&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,ie.width,ie.height,B.depth,K,Z,ie.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,de,ie.width,ie.height,B.depth,0,K,Z,ie.data)}else{_e&&Te&&t.texStorage2D(r.TEXTURE_2D,De,de,ue[0].width,ue[0].height);for(let ye=0,We=ue.length;ye<We;ye++)ie=ue[ye],S.format!==Ai?K!==null?_e?He&&t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,ie.width,ie.height,K,ie.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,de,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?He&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,ie.width,ie.height,K,Z,ie.data):t.texImage2D(r.TEXTURE_2D,ye,de,ie.width,ie.height,0,K,Z,ie.data)}else if(S.isDataArrayTexture)if(_e){if(Te&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,de,B.width,B.height,B.depth),He)if(S.layerUpdates.size>0){let ye=hd(B.width,B.height,S.format,S.type);for(let We of S.layerUpdates){let Qe=B.data.subarray(We*ye/B.data.BYTES_PER_ELEMENT,(We+1)*ye/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,We,B.width,B.height,1,K,Z,Qe)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,K,Z,B.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,de,B.width,B.height,B.depth,0,K,Z,B.data);else if(S.isData3DTexture)_e?(Te&&t.texStorage3D(r.TEXTURE_3D,De,de,B.width,B.height,B.depth),He&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,K,Z,B.data)):t.texImage3D(r.TEXTURE_3D,0,de,B.width,B.height,B.depth,0,K,Z,B.data);else if(S.isFramebufferTexture){if(Te)if(_e)t.texStorage2D(r.TEXTURE_2D,De,de,B.width,B.height);else{let ye=B.width,We=B.height;for(let Qe=0;Qe<De;Qe++)t.texImage2D(r.TEXTURE_2D,Qe,de,ye,We,0,K,Z,null),ye>>=1,We>>=1}}else if(ue.length>0){if(_e&&Te){let ye=le(ue[0]);t.texStorage2D(r.TEXTURE_2D,De,de,ye.width,ye.height)}for(let ye=0,We=ue.length;ye<We;ye++)ie=ue[ye],_e?He&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,K,Z,ie):t.texImage2D(r.TEXTURE_2D,ye,de,K,Z,ie);S.generateMipmaps=!1}else if(_e){if(Te){let ye=le(B);t.texStorage2D(r.TEXTURE_2D,De,de,ye.width,ye.height)}He&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,K,Z,B)}else t.texImage2D(r.TEXTURE_2D,0,de,K,Z,B);f(S)&&v(N),M.__version=U.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function te(w,S,D,N,C,U){let M=s.convert(D.format,D.colorSpace),I=s.convert(D.type),k=_(D.internalFormat,M,I,D.colorSpace),Q=i.get(S),B=i.get(D);if(B.__renderTarget=S,!Q.__hasExternalTextures){let K=Math.max(1,S.width>>U),Z=Math.max(1,S.height>>U);C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY?t.texImage3D(C,U,k,K,Z,S.depth,0,M,I,null):t.texImage2D(C,U,k,K,Z,0,M,I,null)}t.bindFramebuffer(r.FRAMEBUFFER,w),ce(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,N,C,B.__webglTexture,0,ne(S)):(C===r.TEXTURE_2D||C>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&C<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,N,C,B.__webglTexture,U),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ee(w,S,D){if(r.bindRenderbuffer(r.RENDERBUFFER,w),S.depthBuffer){let N=S.depthTexture,C=N&&N.isDepthTexture?N.type:null,U=y(S.stencilBuffer,C),M=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,I=ne(S);ce(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,I,U,S.width,S.height):D?r.renderbufferStorageMultisample(r.RENDERBUFFER,I,U,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,U,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,w)}else{let N=S.textures;for(let C=0;C<N.length;C++){let U=N[C],M=s.convert(U.format,U.colorSpace),I=s.convert(U.type),k=_(U.internalFormat,M,I,U.colorSpace),Q=ne(S);D&&ce(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,k,S.width,S.height):ce(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,k,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,k,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function fe(w){let S=i.get(w),D=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let N=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),N){let C=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,N.removeEventListener("dispose",C)};N.addEventListener("dispose",C),S.__depthDisposeCallback=C}S.__boundDepthTexture=N}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");(function(N,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,N),!C.depthTexture||!C.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=i.get(C.depthTexture);U.__renderTarget=C,U.__webglTexture&&C.depthTexture.image.width===C.width&&C.depthTexture.image.height===C.height||(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),O(C.depthTexture,0);let M=U.__webglTexture,I=ne(C);if(C.depthTexture.format===gs)ce(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0);else{if(C.depthTexture.format!==yr)throw new Error("Unknown depthTexture format");ce(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0)}})(S.__webglFramebuffer,w)}else if(D){S.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[N]),S.__webglDepthbuffer[N]===void 0)S.__webglDepthbuffer[N]=r.createRenderbuffer(),ee(S.__webglDepthbuffer[N],w,!1);else{let C=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=S.__webglDepthbuffer[N];r.bindRenderbuffer(r.RENDERBUFFER,U),r.framebufferRenderbuffer(r.FRAMEBUFFER,C,r.RENDERBUFFER,U)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),ee(S.__webglDepthbuffer,w,!1);else{let N=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,N,r.RENDERBUFFER,C)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let ge=[],J=[];function ne(w){return Math.min(n.maxSamples,w.samples)}function ce(w){let S=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function he(w,S){let D=w.colorSpace,N=w.format,C=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||D!==hn&&D!==ei&&(Ve.getTransfer(D)===Je?N===Ai&&C===on||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),S}function le(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=L;return w>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+n.maxTextures),L+=1,w},this.resetTextureUnits=function(){L=0},this.setTexture2D=O,this.setTexture2DArray=function(w,S){let D=i.get(w);w.version>0&&D.__version!==w.version?Y(D,w,S):t.bindTexture(r.TEXTURE_2D_ARRAY,D.__webglTexture,r.TEXTURE0+S)},this.setTexture3D=function(w,S){let D=i.get(w);w.version>0&&D.__version!==w.version?Y(D,w,S):t.bindTexture(r.TEXTURE_3D,D.__webglTexture,r.TEXTURE0+S)},this.setTextureCube=function(w,S){let D=i.get(w);w.version>0&&D.__version!==w.version?(function(N,C,U){if(C.image.length!==6)return;let M=X(N,C),I=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+U);let k=i.get(I);if(I.version!==k.__version||M===!0){t.activeTexture(r.TEXTURE0+U);let Q=Ve.getPrimaries(Ve.workingColorSpace),B=C.colorSpace===ei?null:Ve.getPrimaries(C.colorSpace),K=C.colorSpace===ei||Q===B?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let Z=C.isCompressedTexture||C.image[0].isCompressedTexture,ie=C.image[0]&&C.image[0].isDataTexture,de=[];for(let ve=0;ve<6;ve++)de[ve]=Z||ie?ie?C.image[ve].image:C.image[ve]:g(C.image[ve],!0,n.maxCubemapSize),de[ve]=he(C,de[ve]);let ue=de[0],_e=s.convert(C.format,C.colorSpace),Te=s.convert(C.type),He=_(C.internalFormat,_e,Te,C.colorSpace),De=C.isVideoTexture!==!0,ye=k.__version===void 0||M===!0,We=I.dataReady,Qe,at=A(C,ue);if(F(r.TEXTURE_CUBE_MAP,C),Z){De&&ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,at,He,ue.width,ue.height);for(let ve=0;ve<6;ve++){Qe=de[ve].mipmaps;for(let Oe=0;Oe<Qe.length;Oe++){let $e=Qe[Oe];C.format!==Ai?_e!==null?De?We&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,0,0,$e.width,$e.height,_e,$e.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,He,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?We&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,0,0,$e.width,$e.height,_e,Te,$e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,He,$e.width,$e.height,0,_e,Te,$e.data)}}}else{if(Qe=C.mipmaps,De&&ye){Qe.length>0&&at++;let ve=le(de[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,at,He,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(ie){De?We&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,de[ve].width,de[ve].height,_e,Te,de[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,He,de[ve].width,de[ve].height,0,_e,Te,de[ve].data);for(let Oe=0;Oe<Qe.length;Oe++){let $e=Qe[Oe].image[ve].image;De?We&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,0,0,$e.width,$e.height,_e,Te,$e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,He,$e.width,$e.height,0,_e,Te,$e.data)}}else{De?We&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,_e,Te,de[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,He,_e,Te,de[ve]);for(let Oe=0;Oe<Qe.length;Oe++){let $e=Qe[Oe];De?We&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,0,0,_e,Te,$e.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,He,_e,Te,$e.image[ve])}}}f(C)&&v(r.TEXTURE_CUBE_MAP),k.__version=I.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version})(D,w,S):t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+S)},this.rebindTextures=function(w,S,D){let N=i.get(w);S!==void 0&&te(N.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),D!==void 0&&fe(w)},this.setupRenderTarget=function(w){let S=w.texture,D=i.get(w),N=i.get(S);w.addEventListener("dispose",P);let C=w.textures,U=w.isWebGLCubeRenderTarget===!0,M=C.length>1;if(M||(N.__webglTexture===void 0&&(N.__webglTexture=r.createTexture()),N.__version=S.version,a.memory.textures++),U){D.__webglFramebuffer=[];for(let I=0;I<6;I++)if(S.mipmaps&&S.mipmaps.length>0){D.__webglFramebuffer[I]=[];for(let k=0;k<S.mipmaps.length;k++)D.__webglFramebuffer[I][k]=r.createFramebuffer()}else D.__webglFramebuffer[I]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){D.__webglFramebuffer=[];for(let I=0;I<S.mipmaps.length;I++)D.__webglFramebuffer[I]=r.createFramebuffer()}else D.__webglFramebuffer=r.createFramebuffer();if(M)for(let I=0,k=C.length;I<k;I++){let Q=i.get(C[I]);Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture(),a.memory.textures++)}if(w.samples>0&&ce(w)===!1){D.__webglMultisampledFramebuffer=r.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let I=0;I<C.length;I++){let k=C[I];D.__webglColorRenderbuffer[I]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,D.__webglColorRenderbuffer[I]);let Q=s.convert(k.format,k.colorSpace),B=s.convert(k.type),K=_(k.internalFormat,Q,B,k.colorSpace,w.isXRRenderTarget===!0),Z=ne(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,K,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+I,r.RENDERBUFFER,D.__webglColorRenderbuffer[I])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(D.__webglDepthRenderbuffer=r.createRenderbuffer(),ee(D.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(U){t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture),F(r.TEXTURE_CUBE_MAP,S);for(let I=0;I<6;I++)if(S.mipmaps&&S.mipmaps.length>0)for(let k=0;k<S.mipmaps.length;k++)te(D.__webglFramebuffer[I][k],w,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,k);else te(D.__webglFramebuffer[I],w,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);f(S)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(M){for(let I=0,k=C.length;I<k;I++){let Q=C[I],B=i.get(Q);t.bindTexture(r.TEXTURE_2D,B.__webglTexture),F(r.TEXTURE_2D,Q),te(D.__webglFramebuffer,w,Q,r.COLOR_ATTACHMENT0+I,r.TEXTURE_2D,0),f(Q)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let I=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(I=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(I,N.__webglTexture),F(I,S),S.mipmaps&&S.mipmaps.length>0)for(let k=0;k<S.mipmaps.length;k++)te(D.__webglFramebuffer[k],w,S,r.COLOR_ATTACHMENT0,I,k);else te(D.__webglFramebuffer,w,S,r.COLOR_ATTACHMENT0,I,0);f(S)&&v(I),t.unbindTexture()}w.depthBuffer&&fe(w)},this.updateRenderTargetMipmap=function(w){let S=w.textures;for(let D=0,N=S.length;D<N;D++){let C=S[D];if(f(C)){let U=x(w),M=i.get(C).__webglTexture;t.bindTexture(U,M),v(U),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(ce(w)===!1){let S=w.textures,D=w.width,N=w.height,C=r.COLOR_BUFFER_BIT,U=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,M=i.get(w),I=S.length>1;if(I)for(let k=0;k<S.length;k++)t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,M.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglFramebuffer);for(let k=0;k<S.length;k++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(C|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(C|=r.STENCIL_BUFFER_BIT)),I){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,M.__webglColorRenderbuffer[k]);let Q=i.get(S[k]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Q,0)}r.blitFramebuffer(0,0,D,N,0,0,D,N,C,r.NEAREST),l===!0&&(ge.length=0,J.length=0,ge.push(r.COLOR_ATTACHMENT0+k),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ge.push(U),J.push(U),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,J)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),I)for(let k=0;k<S.length;k++){t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,M.__webglColorRenderbuffer[k]);let Q=i.get(S[k]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,Q,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let S=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ce}function lg(r,e){return{convert:function(t,i=""){let n,s=Ve.getTransfer(i);if(t===on)return r.UNSIGNED_BYTE;if(t===bh)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Sh)return r.UNSIGNED_SHORT_5_5_5_1;if(t===wd)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===bd)return r.BYTE;if(t===Sd)return r.SHORT;if(t===ms)return r.UNSIGNED_SHORT;if(t===Mh)return r.INT;if(t===On)return r.UNSIGNED_INT;if(t===Ei)return r.FLOAT;if(t===As)return r.HALF_FLOAT;if(t===Td)return r.ALPHA;if(t===Ed)return r.RGB;if(t===Ai)return r.RGBA;if(t===Ad)return r.LUMINANCE;if(t===Rd)return r.LUMINANCE_ALPHA;if(t===gs)return r.DEPTH_COMPONENT;if(t===yr)return r.DEPTH_STENCIL;if(t===wh)return r.RED;if(t===Th)return r.RED_INTEGER;if(t===ao)return r.RG;if(t===Eh)return r.RG_INTEGER;if(t===Ah)return r.RGBA_INTEGER;if(t===Ra||t===Ca||t===Pa||t===Ia)if(s===Je){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===Ra)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Ca)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Pa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ia)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===Ra)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Ca)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Pa)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ia)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Yl||t===Zl||t===Kl||t===Jl){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===Yl)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Zl)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Kl)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Jl)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===$l||t===Ql||t===ec){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===$l||t===Ql)return s===Je?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===ec)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===tc||t===ic||t===nc||t===rc||t===sc||t===ac||t===oc||t===lc||t===cc||t===hc||t===uc||t===dc||t===pc||t===fc){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===tc)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===ic)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===nc)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===rc)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===sc)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===ac)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===oc)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===lc)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===cc)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===hc)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===uc)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===dc)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===pc)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===fc)return s===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===La||t===mc||t===gc){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===La)return s===Je?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===mc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===gc)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Cd||t===vc||t===xc||t===_c){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===La)return n.COMPRESSED_RED_RGTC1_EXT;if(t===vc)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===xc)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===_c)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===_r?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Oc=class extends gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ht=class extends di{constructor(){super(),this.isGroup=!0,this.type="Group"}},cg={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,i),v=this._getHandJoint(c,g);f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=f.radius),v.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new Ot;e.properties.get(n).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ze({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends ln{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,g=new Fc,f=t.getContextAttributes(),v=null,x=null,_=[],y=[],A=new re,E=null,P=new gt;P.viewport=new it;let R=new gt;R.viewport=new it;let L=[P,R],O=new Oc,z=null,H=null;function j(J){let ne=y.indexOf(J.inputSource);if(ne===-1)return;let ce=_[ne];ce!==void 0&&(ce.update(J.inputSource,J.frame,c||a),ce.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){n.removeEventListener("select",j),n.removeEventListener("selectstart",j),n.removeEventListener("selectend",j),n.removeEventListener("squeeze",j),n.removeEventListener("squeezestart",j),n.removeEventListener("squeezeend",j),n.removeEventListener("end",F),n.removeEventListener("inputsourceschange",X);for(let J=0;J<_.length;J++){let ne=y[J];ne!==null&&(y[J]=null,_[J].disconnect(ne))}z=null,H=null,g.reset(),e.setRenderTarget(v),p=null,d=null,u=null,n=null,x=null,ge.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}function X(J){for(let ne=0;ne<J.removed.length;ne++){let ce=J.removed[ne],he=y.indexOf(ce);he>=0&&(y[he]=null,_[he].disconnect(ce))}for(let ne=0;ne<J.added.length;ne++){let ce=J.added[ne],he=y.indexOf(ce);if(he===-1){for(let w=0;w<_.length;w++){if(w>=y.length){y.push(ce),he=w;break}if(y[w]===null){y[w]=ce,he=w;break}}if(he===-1)break}let le=_[he];le&&le.connect(ce)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=_[J];return ne===void 0&&(ne=new hs,_[J]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=_[J];return ne===void 0&&(ne=new hs,_[J]=ne),ne.getGripSpace()},this.getHand=function(J){let ne=_[J];return ne===void 0&&(ne=new hs,_[J]=ne),ne.getHandSpace()},this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(v=e.getRenderTarget(),n.addEventListener("select",j),n.addEventListener("selectstart",j),n.addEventListener("selectend",j),n.addEventListener("squeeze",j),n.addEventListener("squeezestart",j),n.addEventListener("squeezeend",j),n.addEventListener("end",F),n.addEventListener("inputsourceschange",X),f.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),n.renderState.layers===void 0){let ne={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,ne),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new fi(p.framebufferWidth,p.framebufferHeight,{format:Ai,type:on,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let ne=null,ce=null,he=null;f.depth&&(he=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=f.stencil?yr:gs,ce=f.stencil?_r:On);let le={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(le),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new fi(d.textureWidth,d.textureHeight,{format:Ai,type:on,depthTexture:new Wa(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ge.setContext(n),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let Y=new T,te=new T;function ee(J,ne){ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let ne=J.near,ce=J.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),O.near=R.near=P.near=ne,O.far=R.far=P.far=ce,z===O.near&&H===O.far||(n.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,H=O.far),P.layers.mask=2|J.layers.mask,R.layers.mask=4|J.layers.mask,O.layers.mask=P.layers.mask|R.layers.mask;let he=J.parent,le=O.cameras;ee(O,he);for(let w=0;w<le.length;w++)ee(le[w],he);le.length===2?(function(w,S,D){Y.setFromMatrixPosition(S.matrixWorld),te.setFromMatrixPosition(D.matrixWorld);let N=Y.distanceTo(te),C=S.projectionMatrix.elements,U=D.projectionMatrix.elements,M=C[14]/(C[10]-1),I=C[14]/(C[10]+1),k=(C[9]+1)/C[5],Q=(C[9]-1)/C[5],B=(C[8]-1)/C[0],K=(U[8]+1)/U[0],Z=M*B,ie=M*K,de=N/(-B+K),ue=de*-B;if(S.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(ue),w.translateZ(de),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),C[10]===-1)w.projectionMatrix.copy(S.projectionMatrix),w.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let _e=M+de,Te=I+de,He=Z-ue,De=ie+(N-ue),ye=k*I/Te*_e,We=Q*I/Te*_e;w.projectionMatrix.makePerspective(He,De,ye,We,_e,Te),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(O,P,R):O.projectionMatrix.copy(P.projectionMatrix),(function(w,S,D){D===null?w.matrix.copy(S.matrixWorld):(w.matrix.copy(D.matrixWorld),w.matrix.invert(),w.matrix.multiply(S.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(S.projectionMatrix),w.projectionMatrixInverse.copy(S.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Mc*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(J,O,he)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)};let fe=null,ge=new Dd;ge.setAnimationLoop((function(J,ne){if(h=ne.getViewerPose(c||a),m=ne,h!==null){let ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let he=!1;ce.length!==O.cameras.length&&(O.cameras.length=0,he=!0);for(let w=0;w<ce.length;w++){let S=ce[w],D=null;if(p!==null)D=p.getViewport(S);else{let C=u.getViewSubImage(d,S);D=C.viewport,w===0&&(e.setRenderTargetTextures(x,C.colorTexture,d.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(x))}let N=L[w];N===void 0&&(N=new gt,N.layers.enable(w),N.viewport=new it,L[w]=N),N.matrix.fromArray(S.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(S.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(D.x,D.y,D.width,D.height),w===0&&(O.matrix.copy(N.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),he===!0&&O.cameras.push(N)}let le=n.enabledFeatures;if(le&&le.includes("depth-sensing")){let w=u.getDepthInformation(ce[0]);w&&w.isValid&&w.texture&&g.init(e,w,n.renderState)}}for(let ce=0;ce<_.length;ce++){let he=y[ce],le=_[ce];he!==null&&le!==void 0&&le.update(he,ne,c||a)}fe&&fe(J,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null})),this.setAnimationLoop=function(J){fe=J},this.dispose=function(){}}},In=new gi,hg=new we;function ug(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===1&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===1&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(n.envMap.value=o,In.copy(l),In.x*=-1,In.y*=-1,In.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(In.y*=-1,In.z*=-1),n.envMapRotation.value.setFromMatrix4(hg.makeRotationFromEuler(In)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,Ud(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function dg(r,e,t,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let g=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=m[f];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return m[f]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[d.id]),delete n[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(f){let v=f.uniforms,x=0,_=16;for(let A=0,E=v.length;A<E;A++){let P=Array.isArray(v[A])?v[A]:[v[A]];for(let R=0,L=P.length;R<L;R++){let O=P[R],z=Array.isArray(O.value)?O.value:[O.value];for(let H=0,j=z.length;H<j;H++){let F=c(z[H]),X=x%_,Y=X%F.boundary,te=X+Y;x+=Y,te!==0&&_-te<F.storage&&(x+=_-te),O.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=F.storage}}}let y=x%_;y>0&&(x+=_-y),f.__size=x,f.__cache={}})(u),p=(function(f){let v=(function(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=v;let x=r.createBuffer(),_=f.__size,y=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,_,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x})(u),n[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let g=e.render.frame;s[u.id]!==g&&((function(f){let v=n[f.id],x=f.uniforms,_=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let y=0,A=x.length;y<A;y++){let E=Array.isArray(x[y])?x[y]:[x[y]];for(let P=0,R=E.length;P<R;P++){let L=E[P];if(l(L,y,P,_)===!0){let O=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],H=0;for(let j=0;j<z.length;j++){let F=z[j],X=c(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,r.bufferSubData(r.UNIFORM_BUFFER,O+H,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,H),H+=X.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);a=[],n={},s={}}}}var ja=class{constructor(e={}){let{canvas:t=bf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),g=new Int32Array(4),f=null,v=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,A=!1,E=0,P=0,R=null,L=-1,O=null,z=new it,H=new it,j=null,F=new ze(0),X=0,Y=t.width,te=t.height,ee=1,fe=null,ge=null,J=new it(0,0,Y,te),ne=new it(0,0,Y,te),ce=!1,he=new xs,le=!1,w=!1,S=new we,D=new we,N=new T,C=new it,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},M=!1;function I(){return R===null?ee:1}let k,Q,B,K,Z,ie,de,ue,_e,Te,He,De,ye,We,Qe,at,ve,Oe,$e,Jn,Ks,ri,Si,bn,V=i;function Jr(b,G){return t.getContext(b,G)}try{let b={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Qh,!1),t.addEventListener("webglcontextrestored",eu,!1),t.addEventListener("webglcontextcreationerror",tu,!1),V===null){let G="webgl2";if(V=Jr(G,b),V===null)throw Jr(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}function $h(){k=new qf(V),k.init(),ri=new lg(V,k),Q=new Gf(V,k,e,ri),B=new ag(V,k),Q.reverseDepthBuffer&&d&&B.buffers.depth.setReversed(!0),K=new Kf(V),Z=new Km,ie=new og(V,k,B,Z,Q,ri,K),de=new jf(y),ue=new Xf(y),_e=new Bf(V),Si=new Hf(V,_e),Te=new Yf(V,_e,K,Si),He=new $f(V,Te,_e,K),$e=new Jf(V,Q,ie),at=new Wf(Z),De=new Zm(y,de,ue,k,Q,Si,at),ye=new ug(y,Z),We=new $m,Qe=new ng(k),Oe=new zf(y,de,ue,B,He,p,l),ve=new rg(y,He,Q),bn=new dg(V,K,Q,B),Jn=new Vf(V,k,K),Ks=new Zf(V,k,K),K.programs=De.programs,y.capabilities=Q,y.extensions=k,y.properties=Z,y.renderLists=We,y.shadowMap=ve,y.state=B,y.info=K}$h();let Mt=new Bc(y,V);function Qh(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function eu(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let b=K.autoReset,G=ve.enabled,q=ve.autoUpdate,$=ve.needsUpdate,W=ve.type;$h(),K.autoReset=b,ve.enabled=G,ve.autoUpdate=q,ve.needsUpdate=$,ve.type=W}function tu(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function iu(b){let G=b.target;G.removeEventListener("dispose",iu),(function(q){(function($){let W=Z.get($).programs;W!==void 0&&(W.forEach((function(se){De.releaseProgram(se)})),$.isShaderMaterial&&De.releaseShaderCache($))})(q),Z.remove(q)})(G)}function nu(b,G,q){b.transparent===!0&&b.side===2&&b.forceSinglePass===!1?(b.side=1,b.needsUpdate=!0,$s(b,G,q),b.side=0,b.needsUpdate=!0,$s(b,G,q),b.side=2):$s(b,G,q)}this.xr=Mt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let b=k.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=k.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(b){b!==void 0&&(ee=b,this.setSize(Y,te,!1))},this.getSize=function(b){return b.set(Y,te)},this.setSize=function(b,G,q=!0){Mt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Y=b,te=G,t.width=Math.floor(b*ee),t.height=Math.floor(G*ee),q===!0&&(t.style.width=b+"px",t.style.height=G+"px"),this.setViewport(0,0,b,G))},this.getDrawingBufferSize=function(b){return b.set(Y*ee,te*ee).floor()},this.setDrawingBufferSize=function(b,G,q){Y=b,te=G,ee=q,t.width=Math.floor(b*q),t.height=Math.floor(G*q),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(z)},this.getViewport=function(b){return b.copy(J)},this.setViewport=function(b,G,q,$){b.isVector4?J.set(b.x,b.y,b.z,b.w):J.set(b,G,q,$),B.viewport(z.copy(J).multiplyScalar(ee).round())},this.getScissor=function(b){return b.copy(ne)},this.setScissor=function(b,G,q,$){b.isVector4?ne.set(b.x,b.y,b.z,b.w):ne.set(b,G,q,$),B.scissor(H.copy(ne).multiplyScalar(ee).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(b){B.setScissorTest(ce=b)},this.setOpaqueSort=function(b){fe=b},this.setTransparentSort=function(b){ge=b},this.getClearColor=function(b){return b.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(b=!0,G=!0,q=!0){let $=0;if(b){let W=!1;if(R!==null){let se=R.texture.format;W=se===Ah||se===Eh||se===Th}if(W){let se=R.texture.type,me=se===on||se===On||se===ms||se===_r||se===bh||se===Sh,xe=Oe.getClearColor(),be=Oe.getClearAlpha(),Re=xe.r,Pe=xe.g,Se=xe.b;me?(m[0]=Re,m[1]=Pe,m[2]=Se,m[3]=be,V.clearBufferuiv(V.COLOR,0,m)):(g[0]=Re,g[1]=Pe,g[2]=Se,g[3]=be,V.clearBufferiv(V.COLOR,0,g))}else $|=V.COLOR_BUFFER_BIT}G&&($|=V.DEPTH_BUFFER_BIT),q&&($|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Qh,!1),t.removeEventListener("webglcontextrestored",eu,!1),t.removeEventListener("webglcontextcreationerror",tu,!1),We.dispose(),Qe.dispose(),Z.dispose(),de.dispose(),ue.dispose(),He.dispose(),Si.dispose(),bn.dispose(),De.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",ru),Mt.removeEventListener("sessionend",su),Sn.stop()},this.renderBufferDirect=function(b,G,q,$,W,se){G===null&&(G=U);let me=W.isMesh&&W.matrixWorld.determinant()<0,xe=(function(ke,Ut,St,Le,Ee){Ut.isScene!==!0&&(Ut=U),ie.resetTextureUnits();let si=Ut.fog,sl=Le.isMeshStandardMaterial?Ut.environment:null,$r=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:hn,$n=(Le.isMeshStandardMaterial?ue:de).get(Le.envMap||sl),al=Le.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,ol=!!St.attributes.tangent&&(!!Le.normalMap||Le.anisotropy>0),ll=!!St.morphAttributes.position,Ki=!!St.morphAttributes.normal,kp=!!St.morphAttributes.color,uu=0;Le.toneMapped&&(R!==null&&R.isXRRenderTarget!==!0||(uu=y.toneMapping));let du=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,zp=du!==void 0?du.length:0,Fe=Z.get(Le),Hp=v.state.lights;if(le===!0&&(w===!0||ke!==O)){let Jt=ke===O&&Le.id===L;at.setState(Le,ke,Jt)}let ai=!1;Le.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Hp.state.version||Fe.outputColorSpace!==$r||Ee.isBatchedMesh&&Fe.batching===!1?ai=!0:Ee.isBatchedMesh||Fe.batching!==!0?Ee.isBatchedMesh&&Fe.batchingColor===!0&&Ee.colorTexture===null||Ee.isBatchedMesh&&Fe.batchingColor===!1&&Ee.colorTexture!==null||Ee.isInstancedMesh&&Fe.instancing===!1?ai=!0:Ee.isInstancedMesh||Fe.instancing!==!0?Ee.isSkinnedMesh&&Fe.skinning===!1?ai=!0:Ee.isSkinnedMesh||Fe.skinning!==!0?Ee.isInstancedMesh&&Fe.instancingColor===!0&&Ee.instanceColor===null||Ee.isInstancedMesh&&Fe.instancingColor===!1&&Ee.instanceColor!==null||Ee.isInstancedMesh&&Fe.instancingMorph===!0&&Ee.morphTexture===null||Ee.isInstancedMesh&&Fe.instancingMorph===!1&&Ee.morphTexture!==null||Fe.envMap!==$n||Le.fog===!0&&Fe.fog!==si?ai=!0:Fe.numClippingPlanes===void 0||Fe.numClippingPlanes===at.numPlanes&&Fe.numIntersection===at.numIntersection?(Fe.vertexAlphas!==al||Fe.vertexTangents!==ol||Fe.morphTargets!==ll||Fe.morphNormals!==Ki||Fe.morphColors!==kp||Fe.toneMapping!==uu||Fe.morphTargetsCount!==zp)&&(ai=!0):ai=!0:ai=!0:ai=!0:ai=!0:(ai=!0,Fe.__version=Le.version);let wn=Fe.currentProgram;ai===!0&&(wn=$s(Le,Ut,Ee));let pu=!1,Qr=!1,cl=!1,ht=wn.getUniforms(),Ji=Fe.uniforms;if(B.useProgram(wn.program)&&(pu=!0,Qr=!0,cl=!0),Le.id!==L&&(L=Le.id,Qr=!0),pu||O!==ke){B.buffers.depth.getReversed()?(S.copy(ke.projectionMatrix),(function(Tn){let nt=Tn.elements;nt[2]=.5*nt[2]+.5*nt[3],nt[6]=.5*nt[6]+.5*nt[7],nt[10]=.5*nt[10]+.5*nt[11],nt[14]=.5*nt[14]+.5*nt[15]})(S),(function(Tn){let nt=Tn.elements;nt[11]===-1?(nt[10]=-nt[10]-1,nt[14]=-nt[14]):(nt[10]=-nt[10],nt[14]=1-nt[14])})(S),ht.setValue(V,"projectionMatrix",S)):ht.setValue(V,"projectionMatrix",ke.projectionMatrix),ht.setValue(V,"viewMatrix",ke.matrixWorldInverse);let Jt=ht.map.cameraPosition;Jt!==void 0&&Jt.setValue(V,N.setFromMatrixPosition(ke.matrixWorld)),Q.logarithmicDepthBuffer&&ht.setValue(V,"logDepthBufFC",2/(Math.log(ke.far+1)/Math.LN2)),(Le.isMeshPhongMaterial||Le.isMeshToonMaterial||Le.isMeshLambertMaterial||Le.isMeshBasicMaterial||Le.isMeshStandardMaterial||Le.isShaderMaterial)&&ht.setValue(V,"isOrthographic",ke.isOrthographicCamera===!0),O!==ke&&(O=ke,Qr=!0,cl=!0)}if(Ee.isSkinnedMesh){ht.setOptional(V,Ee,"bindMatrix"),ht.setOptional(V,Ee,"bindMatrixInverse");let Jt=Ee.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),ht.setValue(V,"boneTexture",Jt.boneTexture,ie))}Ee.isBatchedMesh&&(ht.setOptional(V,Ee,"batchingTexture"),ht.setValue(V,"batchingTexture",Ee._matricesTexture,ie),ht.setOptional(V,Ee,"batchingIdTexture"),ht.setValue(V,"batchingIdTexture",Ee._indirectTexture,ie),ht.setOptional(V,Ee,"batchingColorTexture"),Ee._colorsTexture!==null&&ht.setValue(V,"batchingColorTexture",Ee._colorsTexture,ie));let hl=St.morphAttributes;hl.position===void 0&&hl.normal===void 0&&hl.color===void 0||$e.update(Ee,St,wn),(Qr||Fe.receiveShadow!==Ee.receiveShadow)&&(Fe.receiveShadow=Ee.receiveShadow,ht.setValue(V,"receiveShadow",Ee.receiveShadow)),Le.isMeshGouraudMaterial&&Le.envMap!==null&&(Ji.envMap.value=$n,Ji.flipEnvMap.value=$n.isCubeTexture&&$n.isRenderTargetTexture===!1?-1:1),Le.isMeshStandardMaterial&&Le.envMap===null&&Ut.environment!==null&&(Ji.envMapIntensity.value=Ut.environmentIntensity),Qr&&(ht.setValue(V,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&(oi=cl,(wi=Ji).ambientLightColor.needsUpdate=oi,wi.lightProbe.needsUpdate=oi,wi.directionalLights.needsUpdate=oi,wi.directionalLightShadows.needsUpdate=oi,wi.pointLights.needsUpdate=oi,wi.pointLightShadows.needsUpdate=oi,wi.spotLights.needsUpdate=oi,wi.spotLightShadows.needsUpdate=oi,wi.rectAreaLights.needsUpdate=oi,wi.hemisphereLights.needsUpdate=oi),si&&Le.fog===!0&&ye.refreshFogUniforms(Ji,si),ye.refreshMaterialUniforms(Ji,Le,ee,te,v.state.transmissionRenderTarget[ke.id]),mr.upload(V,cu(Fe),Ji,ie));var wi,oi;if(Le.isShaderMaterial&&Le.uniformsNeedUpdate===!0&&(mr.upload(V,cu(Fe),Ji,ie),Le.uniformsNeedUpdate=!1),Le.isSpriteMaterial&&ht.setValue(V,"center",Ee.center),ht.setValue(V,"modelViewMatrix",Ee.modelViewMatrix),ht.setValue(V,"normalMatrix",Ee.normalMatrix),ht.setValue(V,"modelMatrix",Ee.matrixWorld),Le.isShaderMaterial||Le.isRawShaderMaterial){let Jt=Le.uniformsGroups;for(let Tn=0,nt=Jt.length;Tn<nt;Tn++){let fu=Jt[Tn];bn.update(fu,wn),bn.bind(fu,wn)}}return wn})(b,G,q,$,W);B.setMaterial($,me);let be=q.index,Re=1;if($.wireframe===!0){if(be=Te.getWireframeAttribute(q),be===void 0)return;Re=2}let Pe=q.drawRange,Se=q.attributes.position,Ne=Pe.start*Re,lt=(Pe.start+Pe.count)*Re;se!==null&&(Ne=Math.max(Ne,se.start*Re),lt=Math.min(lt,(se.start+se.count)*Re)),be!==null?(Ne=Math.max(Ne,0),lt=Math.min(lt,be.count)):Se!=null&&(Ne=Math.max(Ne,0),lt=Math.min(lt,Se.count));let et=lt-Ne;if(et<0||et===1/0)return;let mt;Si.setup(W,$,xe,q,be);let tt=Jn;if(be!==null&&(mt=_e.get(be),tt=Ks,tt.setIndex(mt)),W.isMesh)$.wireframe===!0?(B.setLineWidth($.wireframeLinewidth*I()),tt.setMode(V.LINES)):tt.setMode(V.TRIANGLES);else if(W.isLine){let ke=$.linewidth;ke===void 0&&(ke=1),B.setLineWidth(ke*I()),W.isLineSegments?tt.setMode(V.LINES):W.isLineLoop?tt.setMode(V.LINE_LOOP):tt.setMode(V.LINE_STRIP)}else W.isPoints?tt.setMode(V.POINTS):W.isSprite&&tt.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)tt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))tt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ke=W._multiDrawStarts,Ut=W._multiDrawCounts,St=W._multiDrawCount,Le=be?_e.get(be).bytesPerElement:1,Ee=Z.get($).currentProgram.getUniforms();for(let si=0;si<St;si++)Ee.setValue(V,"_gl_DrawID",si),tt.render(ke[si]/Le,Ut[si])}else if(W.isInstancedMesh)tt.renderInstances(Ne,et,W.count);else if(q.isInstancedBufferGeometry){let ke=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ut=Math.min(q.instanceCount,ke);tt.renderInstances(Ne,et,Ut)}else tt.render(Ne,et)},this.compile=function(b,G,q=null){q===null&&(q=b),v=Qe.get(q),v.init(G),_.push(v),q.traverseVisible((function(W){W.isLight&&W.layers.test(G.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))})),b!==q&&b.traverseVisible((function(W){W.isLight&&W.layers.test(G.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))})),v.setupLights();let $=new Set;return b.traverse((function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let se=W.material;if(se)if(Array.isArray(se))for(let me=0;me<se.length;me++){let xe=se[me];nu(xe,q,W),$.add(xe)}else nu(se,q,W),$.add(se)})),_.pop(),v=null,$},this.compileAsync=function(b,G,q=null){let $=this.compile(b,G,q);return new Promise((W=>{function se(){$.forEach((function(me){Z.get(me).currentProgram.isReady()&&$.delete(me)})),$.size!==0?setTimeout(se,10):W(b)}k.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)}))};let nl=null;function ru(){Sn.stop()}function su(){Sn.start()}let Sn=new Dd;function rl(b,G,q,$){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||he.intersectsSprite(b)){$&&C.setFromMatrixPosition(b.matrixWorld).applyMatrix4(D);let se=He.update(b),me=b.material;me.visible&&f.push(b,se,me,q,C.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||he.intersectsObject(b))){let se=He.update(b),me=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),C.copy(b.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),C.copy(se.boundingSphere.center)),C.applyMatrix4(b.matrixWorld).applyMatrix4(D)),Array.isArray(me)){let xe=se.groups;for(let be=0,Re=xe.length;be<Re;be++){let Pe=xe[be],Se=me[Pe.materialIndex];Se&&Se.visible&&f.push(b,se,Se,q,C.z,Pe)}}else me.visible&&f.push(b,se,me,q,C.z,null)}}let W=b.children;for(let se=0,me=W.length;se<me;se++)rl(W[se],G,q,$)}function au(b,G,q,$){let W=b.opaque,se=b.transmissive,me=b.transparent;v.setupLightsView(q),le===!0&&at.setGlobalState(y.clippingPlanes,q),$&&B.viewport(z.copy($)),W.length>0&&Js(W,G,q),se.length>0&&Js(se,G,q),me.length>0&&Js(me,G,q),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function ou(b,G,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[$.id]===void 0&&(v.state.transmissionRenderTarget[$.id]=new fi(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?As:on,minFilter:Bi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));let W=v.state.transmissionRenderTarget[$.id],se=$.viewport||z;W.setSize(se.z,se.w);let me=y.getRenderTarget();y.setRenderTarget(W),y.getClearColor(F),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),M&&Oe.render(q);let xe=y.toneMapping;y.toneMapping=0;let be=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),v.setupLightsView($),le===!0&&at.setGlobalState(y.clippingPlanes,$),Js(b,q,$),ie.updateMultisampleRenderTarget(W),ie.updateRenderTargetMipmap(W),k.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Pe=0,Se=G.length;Pe<Se;Pe++){let Ne=G[Pe],lt=Ne.object,et=Ne.geometry,mt=Ne.material,tt=Ne.group;if(mt.side===2&&lt.layers.test($.layers)){let ke=mt.side;mt.side=1,mt.needsUpdate=!0,lu(lt,q,$,et,mt,tt),mt.side=ke,mt.needsUpdate=!0,Re=!0}}Re===!0&&(ie.updateMultisampleRenderTarget(W),ie.updateRenderTargetMipmap(W))}y.setRenderTarget(me),y.setClearColor(F,X),be!==void 0&&($.viewport=be),y.toneMapping=xe}function Js(b,G,q){let $=G.isScene===!0?G.overrideMaterial:null;for(let W=0,se=b.length;W<se;W++){let me=b[W],xe=me.object,be=me.geometry,Re=$===null?me.material:$,Pe=me.group;xe.layers.test(q.layers)&&lu(xe,G,q,be,Re,Pe)}}function lu(b,G,q,$,W,se){b.onBeforeRender(y,G,q,$,W,se),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(y,G,q,$,b,se),W.transparent===!0&&W.side===2&&W.forceSinglePass===!1?(W.side=1,W.needsUpdate=!0,y.renderBufferDirect(q,G,$,W,b,se),W.side=0,W.needsUpdate=!0,y.renderBufferDirect(q,G,$,W,b,se),W.side=2):y.renderBufferDirect(q,G,$,W,b,se),b.onAfterRender(y,G,q,$,W,se)}function $s(b,G,q){G.isScene!==!0&&(G=U);let $=Z.get(b),W=v.state.lights,se=v.state.shadowsArray,me=W.state.version,xe=De.getParameters(b,W.state,se,G,q),be=De.getProgramCacheKey(xe),Re=$.programs;$.environment=b.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(b.isMeshStandardMaterial?ue:de).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Re===void 0&&(b.addEventListener("dispose",iu),Re=new Map,$.programs=Re);let Pe=Re.get(be);if(Pe!==void 0){if($.currentProgram===Pe&&$.lightsStateVersion===me)return hu(b,xe),Pe}else xe.uniforms=De.getUniforms(b),b.onBeforeCompile(xe,y),Pe=De.acquireProgram(xe,be),Re.set(be,Pe),$.uniforms=xe.uniforms;let Se=$.uniforms;return(b.isShaderMaterial||b.isRawShaderMaterial)&&b.clipping!==!0||(Se.clippingPlanes=at.uniform),hu(b,xe),$.needsLights=(function(Ne){return Ne.isMeshLambertMaterial||Ne.isMeshToonMaterial||Ne.isMeshPhongMaterial||Ne.isMeshStandardMaterial||Ne.isShadowMaterial||Ne.isShaderMaterial&&Ne.lights===!0})(b),$.lightsStateVersion=me,$.needsLights&&(Se.ambientLightColor.value=W.state.ambient,Se.lightProbe.value=W.state.probe,Se.directionalLights.value=W.state.directional,Se.directionalLightShadows.value=W.state.directionalShadow,Se.spotLights.value=W.state.spot,Se.spotLightShadows.value=W.state.spotShadow,Se.rectAreaLights.value=W.state.rectArea,Se.ltc_1.value=W.state.rectAreaLTC1,Se.ltc_2.value=W.state.rectAreaLTC2,Se.pointLights.value=W.state.point,Se.pointLightShadows.value=W.state.pointShadow,Se.hemisphereLights.value=W.state.hemi,Se.directionalShadowMap.value=W.state.directionalShadowMap,Se.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Se.spotShadowMap.value=W.state.spotShadowMap,Se.spotLightMatrix.value=W.state.spotLightMatrix,Se.spotLightMap.value=W.state.spotLightMap,Se.pointShadowMap.value=W.state.pointShadowMap,Se.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=Pe,$.uniformsList=null,Pe}function cu(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=mr.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function hu(b,G){let q=Z.get(b);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}Sn.setAnimationLoop((function(b){nl&&nl(b)})),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(b){nl=b,Mt.setAnimationLoop(b),b===null?Sn.stop():Sn.start()},Mt.addEventListener("sessionstart",ru),Mt.addEventListener("sessionend",su),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(G),G=Mt.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,G,R),v=Qe.get(b,_.length),v.init(G),_.push(v),D.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),he.setFromProjectionMatrix(D),w=this.localClippingEnabled,le=at.init(this.clippingPlanes,w),f=We.get(b,x.length),f.init(),x.push(f),Mt.enabled===!0&&Mt.isPresenting===!0){let se=y.xr.getDepthSensingMesh();se!==null&&rl(se,G,-1/0,y.sortObjects)}rl(b,G,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(fe,ge),M=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,M&&Oe.addToRenderList(f,b),this.info.render.frame++,le===!0&&at.beginShadows();let q=v.state.shadowsArray;ve.render(q,b,G),le===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=f.opaque,W=f.transmissive;if(v.setupLights(),G.isArrayCamera){let se=G.cameras;if(W.length>0)for(let me=0,xe=se.length;me<xe;me++)ou($,W,b,se[me]);M&&Oe.render(b);for(let me=0,xe=se.length;me<xe;me++){let be=se[me];au(f,b,be,be.viewport)}}else W.length>0&&ou($,W,b,G),M&&Oe.render(b),au(f,b,G);R!==null&&(ie.updateMultisampleRenderTarget(R),ie.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(y,b,G),Si.resetDefaultState(),L=-1,O=null,_.pop(),_.length>0?(v=_[_.length-1],le===!0&&at.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,x.pop(),f=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,G,q){Z.get(b.texture).__webglTexture=G,Z.get(b.depthTexture).__webglTexture=q;let $=Z.get(b);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,G){let q=Z.get(b);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,q=0){R=b,E=G,P=q;let $=!0,W=null,se=!1,me=!1;if(b){let xe=Z.get(b);if(xe.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(V.FRAMEBUFFER,null),$=!1;else if(xe.__webglFramebuffer===void 0)ie.setupRenderTarget(b);else if(xe.__hasExternalTextures)ie.rebindTextures(b,Z.get(b.texture).__webglTexture,Z.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Pe=b.depthTexture;if(xe.__boundDepthTexture!==Pe){if(Pe!==null&&Z.has(Pe)&&(b.width!==Pe.image.width||b.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(b)}}let be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let Re=Z.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(W=Array.isArray(Re[G])?Re[G][q]:Re[G],se=!0):W=b.samples>0&&ie.useMultisampledRTT(b)===!1?Z.get(b).__webglMultisampledFramebuffer:Array.isArray(Re)?Re[q]:Re,z.copy(b.viewport),H.copy(b.scissor),j=b.scissorTest}else z.copy(J).multiplyScalar(ee).floor(),H.copy(ne).multiplyScalar(ee).floor(),j=ce;if(B.bindFramebuffer(V.FRAMEBUFFER,W)&&$&&B.drawBuffers(b,W),B.viewport(z),B.scissor(H),B.setScissorTest(j),se){let xe=Z.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,xe.__webglTexture,q)}else if(me){let xe=Z.get(b.texture),be=G||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,xe.__webglTexture,q||0,be)}L=-1},this.readRenderTargetPixels=function(b,G,q,$,W,se,me){if(!b||!b.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Z.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(xe=xe[me]),xe){B.bindFramebuffer(V.FRAMEBUFFER,xe);try{let be=b.texture,Re=be.format,Pe=be.type;if(!Q.textureFormatReadable(Re))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Pe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");G>=0&&G<=b.width-$&&q>=0&&q<=b.height-W&&V.readPixels(G,q,$,W,ri.convert(Re),ri.convert(Pe),se)}finally{let be=R!==null?Z.get(R).__webglFramebuffer:null;B.bindFramebuffer(V.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(b,G,q,$,W,se,me){if(!b||!b.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Z.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(xe=xe[me]),xe){let be=b.texture,Re=be.format,Pe=be.type;if(!Q.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=b.width-$&&q>=0&&q<=b.height-W){B.bindFramebuffer(V.FRAMEBUFFER,xe);let Se=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Se),V.bufferData(V.PIXEL_PACK_BUFFER,se.byteLength,V.STREAM_READ),V.readPixels(G,q,$,W,ri.convert(Re),ri.convert(Pe),0);let Ne=R!==null?Z.get(R).__webglFramebuffer:null;B.bindFramebuffer(V.FRAMEBUFFER,Ne);let lt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await(function(et,mt,tt){return new Promise((function(ke,Ut){setTimeout((function St(){switch(et.clientWaitSync(mt,et.SYNC_FLUSH_COMMANDS_BIT,0)){case et.WAIT_FAILED:Ut();break;case et.TIMEOUT_EXPIRED:setTimeout(St,tt);break;default:ke()}}),tt)}))})(V,lt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Se),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,se),V.deleteBuffer(Se),V.deleteSync(lt),se}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,G=null,q=0){b.isTexture!==!0&&(cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1]);let $=Math.pow(2,-q),W=Math.floor(b.image.width*$),se=Math.floor(b.image.height*$),me=G!==null?G.x:0,xe=G!==null?G.y:0;ie.setTexture2D(b,0),V.copyTexSubImage2D(V.TEXTURE_2D,q,0,0,me,xe,W,se),B.unbindTexture()},this.copyTextureToTexture=function(b,G,q=null,$=null,W=0){let se,me,xe,be,Re,Pe,Se,Ne,lt;b.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,b=arguments[1],G=arguments[2],W=arguments[3]||0,q=null);let et=b.isCompressedTexture?b.mipmaps[W]:b.image;q!==null?(se=q.max.x-q.min.x,me=q.max.y-q.min.y,xe=q.isBox3?q.max.z-q.min.z:1,be=q.min.x,Re=q.min.y,Pe=q.isBox3?q.min.z:0):(se=et.width,me=et.height,xe=et.depth||1,be=0,Re=0,Pe=0),$!==null?(Se=$.x,Ne=$.y,lt=$.z):(Se=0,Ne=0,lt=0);let mt=ri.convert(G.format),tt=ri.convert(G.type),ke;G.isData3DTexture?(ie.setTexture3D(G,0),ke=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ie.setTexture2DArray(G,0),ke=V.TEXTURE_2D_ARRAY):(ie.setTexture2D(G,0),ke=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let Ut=V.getParameter(V.UNPACK_ROW_LENGTH),St=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Le=V.getParameter(V.UNPACK_SKIP_PIXELS),Ee=V.getParameter(V.UNPACK_SKIP_ROWS),si=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,et.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,et.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,be),V.pixelStorei(V.UNPACK_SKIP_ROWS,Re),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Pe);let sl=b.isDataArrayTexture||b.isData3DTexture,$r=G.isDataArrayTexture||G.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let $n=Z.get(b),al=Z.get(G),ol=Z.get($n.__renderTarget),ll=Z.get(al.__renderTarget);B.bindFramebuffer(V.READ_FRAMEBUFFER,ol.__webglFramebuffer),B.bindFramebuffer(V.DRAW_FRAMEBUFFER,ll.__webglFramebuffer);for(let Ki=0;Ki<xe;Ki++)sl&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Z.get(b).__webglTexture,W,Pe+Ki),b.isDepthTexture?($r&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Z.get(G).__webglTexture,W,lt+Ki),V.blitFramebuffer(be,Re,se,me,Se,Ne,se,me,V.DEPTH_BUFFER_BIT,V.NEAREST)):$r?V.copyTexSubImage3D(ke,W,Se,Ne,lt+Ki,be,Re,se,me):V.copyTexSubImage2D(ke,W,Se,Ne,lt+Ki,be,Re,se,me);B.bindFramebuffer(V.READ_FRAMEBUFFER,null),B.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else $r?b.isDataTexture||b.isData3DTexture?V.texSubImage3D(ke,W,Se,Ne,lt,se,me,xe,mt,tt,et.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(ke,W,Se,Ne,lt,se,me,xe,mt,et.data):V.texSubImage3D(ke,W,Se,Ne,lt,se,me,xe,mt,tt,et):b.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,W,Se,Ne,se,me,mt,tt,et.data):b.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,W,Se,Ne,et.width,et.height,mt,et.data):V.texSubImage2D(V.TEXTURE_2D,W,Se,Ne,se,me,mt,tt,et);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ut),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,St),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Le),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ee),V.pixelStorei(V.UNPACK_SKIP_IMAGES,si),W===0&&G.generateMipmaps&&V.generateMipmap(ke),B.unbindTexture()},this.copyTextureToTexture3D=function(b,G,q=null,$=null,W=0){return b.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,b=arguments[2],G=arguments[3],W=arguments[4]||0),cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,G,q,$,W)},this.initRenderTarget=function(b){Z.get(b).__webglFramebuffer===void 0&&ie.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ie.setTextureCube(b,0):b.isData3DTexture?ie.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ie.setTexture2DArray(b,0):ie.setTexture2D(b,0),B.unbindTexture()},this.resetState=function(){E=0,P=0,R=null,B.reset(),Si.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}};var Ci=class extends di{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var o0=new T;var l0=new T,c0=new T,h0=new T,u0=new re,d0=new re,p0=new we,f0=new T,m0=new T,g0=new T,v0=new re,x0=new re,_0=new re;var y0=new T,M0=new T;var b0=new T,S0=new it,w0=new it,T0=new T,E0=new we,A0=new T,R0=new Tt,C0=new we,P0=new br;var _s=class extends Ot{constructor(e=null,t=1,i=1,n,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},I0=new we,L0=new we;var It=class extends je{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new we,ud=new we,ya=[],dd=new mi,pg=new we,os=new Ae,ls=new Tt,ys=class extends Ae{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new It(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,pg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),dd.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(dd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),ls.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(i),e.ray.intersectsSphere(ls)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,dr),ud.multiplyMatrices(i,dr),os.matrixWorld=ud,os.raycast(e,ya);for(let a=0,o=ya.length;a<o;a++){let l=ya[a];l.instanceId=s,l.object=this,t.push(l)}ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new It(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(n*this.count),n,this.count,wh,Ei));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var kc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},U0=new we,D0=new ze(1,1,1),N0=new xs,O0=new mi,F0=new Tt,B0=new T,k0=new T,z0=new T,H0=new kc,V0=new Ae;var G0=new T,W0=new T,j0=new we,X0=new br,q0=new Tt,Y0=new T,Z0=new T;var K0=new T,J0=new T;var $0=new we,Q0=new br,ev=new Tt,tv=new T;var Xa=class extends Ot{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new re:new T);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new T,n=[],s=[],a=[],o=new T,l=new we;for(let p=0;p<=e;p++){let m=p/e;n[p]=this.getTangentAt(m,new T)}s[0]=new T,a[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(wt(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(wt(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],p*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ms=class extends ni{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let i=t,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zc=class extends Ms{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var Ma=new T,kl=new Ch,zl=new Ch,Hl=new Ch,Hc=class extends ni{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new T){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(Ma.subVectors(n[0],n[1]).add(n[0]),o=Ma);let u=n[c%s],d=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(Ma.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),kl.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,g,f),zl.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,g,f),Hl.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,g,f)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),zl.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Hl.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(kl.calc(h),zl.calc(h),Hl.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new T().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pd(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function us(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function ds(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var qa=class extends ni{constructor(e=new re,t=new re,i=new re,n=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new re){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ds(e,n.x,s.x,a.x,o.x),ds(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vc=class extends ni{constructor(e=new T,t=new T,i=new T,n=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new T){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ds(e,n.x,s.x,a.x,o.x),ds(e,n.y,s.y,a.y,o.y),ds(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends ni{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends ni{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends ni{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(us(e,n.x,s.x,a.x),us(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends ni{constructor(e=new T,t=new T,i=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new T){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(us(e,n.x,s.x,a.x),us(e,n.y,s.y,a.y),us(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(pd(o,l.x,c.x,h.x,u.x),pd(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new re().fromArray(n))}return this}},$a=Object.freeze({__proto__:null,ArcCurve:zc,CatmullRomCurve3:Hc,CubicBezierCurve:qa,CubicBezierCurve3:Vc,EllipseCurve:Ms,LineCurve:Ya,LineCurve3:Gc,QuadraticBezierCurve:Za,QuadraticBezierCurve3:Ka,SplineCurve:Ja}),Wc=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $a[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new $a[n.type]().fromJSON(n))}return this}},bs=class extends Wc{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ya(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new Za(this.currentPoint.clone(),new re(e,t),new re(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new qa(this.currentPoint.clone(),new re(e,t),new re(i,n),new re(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ja(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new Ms(e,t,i,n,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qa=class r extends Be{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=wt(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new T,d=new re,p=new T,m=new T,g=new T,f=0,v=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=1*v,p.y=-f,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:f=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=1*v,p.y=-f,p.z=0*v,m.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(m)}for(let x=0;x<=t;x++){let _=i+x*h*n,y=Math.sin(_),A=Math.cos(_);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*y,u.y=e[E].y,u.z=e[E].x*A,a.push(u.x,u.y,u.z),d.x=x/t,d.y=E/(e.length-1),o.push(d.x,d.y);let P=l[3*E+0]*y,R=l[3*E+1],L=l[3*E+0]*A;c.push(P,R,L)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,A=y,E=y+e.length,P=y+e.length+1,R=y+1;s.push(A,E,R),s.push(P,R,E)}this.setIndex(s),this.setAttribute("position",new pe(a,3)),this.setAttribute("uv",new pe(o,2)),this.setAttribute("normal",new pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},jc=class r extends Qa{constructor(e=1,t=1,i=4,n=8){let s=new bs;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Xc=class r extends Be{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new T,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},eo=class r extends Be{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=0,g=[],f=i/2,v=0;function x(_){let y=m,A=new re,E=new T,P=0,R=_===!0?e:t,L=_===!0?1:-1;for(let z=1;z<=n;z++)u.push(0,f*L,0),d.push(0,L,0),p.push(.5,.5),m++;let O=m;for(let z=0;z<=n;z++){let H=z/n*l+o,j=Math.cos(H),F=Math.sin(H);E.x=R*F,E.y=f*L,E.z=R*j,u.push(E.x,E.y,E.z),d.push(0,L,0),A.x=.5*j+.5,A.y=.5*F*L+.5,p.push(A.x,A.y),m++}for(let z=0;z<n;z++){let H=y+z,j=O+z;_===!0?h.push(j,j+1,H):h.push(j+1,j,H),P+=3}c.addGroup(v,P,_===!0?1:2),v+=P}(function(){let _=new T,y=new T,A=0,E=(t-e)/i;for(let P=0;P<=s;P++){let R=[],L=P/s,O=L*(t-e)+e;for(let z=0;z<=n;z++){let H=z/n,j=H*l+o,F=Math.sin(j),X=Math.cos(j);y.x=O*F,y.y=-L*i+f,y.z=O*X,u.push(y.x,y.y,y.z),_.set(F,E,X).normalize(),d.push(_.x,_.y,_.z),p.push(H,1-L),R.push(m++)}g.push(R)}for(let P=0;P<n;P++)for(let R=0;R<s;R++){let L=g[R][P],O=g[R+1][P],z=g[R+1][P+1],H=g[R][P+1];(e>0||R!==0)&&(h.push(L,O,H),A+=3),(t>0||R!==s-1)&&(h.push(O,z,H),A+=3)}c.addGroup(v,A,0),v+=A})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qc=class r extends eo{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fn=class r extends Be{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(d,p,m,g){let f=g+1,v=[];for(let x=0;x<=f;x++){v[x]=[];let _=d.clone().lerp(m,x/f),y=p.clone().lerp(m,x/f),A=f-x;for(let E=0;E<=A;E++)v[x][E]=E===0&&x===f?_:_.clone().lerp(y,E/A)}for(let x=0;x<f;x++)for(let _=0;_<2*(f-x)-1;_++){let y=Math.floor(_/2);_%2==0?(l(v[x][y+1]),l(v[x+1][y]),l(v[x][y])):(l(v[x][y+1]),l(v[x+1][y+1]),l(v[x+1][y]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,g){g<0&&d.x===1&&(a[p]=d.x-1),m.x===0&&m.z===0&&(a[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new T,m=new T,g=new T;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],g),o(p,m,g,d)})(n),(function(d){let p=new T;for(let m=0;m<s.length;m+=3)p.x=s[m+0],p.y=s[m+1],p.z=s[m+2],p.normalize().multiplyScalar(d),s[m+0]=p.x,s[m+1]=p.y,s[m+2]=p.z})(i),(function(){let d=new T;for(let m=0;m<s.length;m+=3){d.x=s[m+0],d.y=s[m+1],d.z=s[m+2];let g=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-f)}var p;(function(){let m=new T,g=new T,f=new T,v=new T,x=new re,_=new re,y=new re;for(let A=0,E=0;A<s.length;A+=9,E+=6){m.set(s[A+0],s[A+1],s[A+2]),g.set(s[A+3],s[A+4],s[A+5]),f.set(s[A+6],s[A+7],s[A+8]),x.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),y.set(a[E+4],a[E+5]),v.copy(m).add(g).add(f).divideScalar(3);let P=u(v);h(x,E+0,m,P),h(_,E+2,g,P),h(y,E+4,f,P)}})(),(function(){for(let m=0;m<a.length;m+=6){let g=a[m+0],f=a[m+2],v=a[m+4],x=Math.max(g,f,v),_=Math.min(g,f,v);x>.9&&_<.1&&(g<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),v<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new pe(s,3)),this.setAttribute("normal",new pe(s.slice(),3)),this.setAttribute("uv",new pe(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Yc=class r extends Fn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ba=new T,Sa=new T,Vl=new T,wa=new sn,Zc=class extends Be{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Ua*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:g,b:f,c:v}=wa;if(g.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),wa.getNormal(Vl),u[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[1]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,u[2]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let _=(x+1)%3,y=u[x],A=u[_],E=wa[h[x]],P=wa[h[_]],R=`${y}_${A}`,L=`${A}_${y}`;L in d&&d[L]?(Vl.dot(d[L].normal)<=s&&(p.push(E.x,E.y,E.z),p.push(P.x,P.y,P.z)),d[L]=null):R in d||(d[R]={index0:c[x],index1:c[_],normal:Vl.clone()})}}for(let m in d)if(d[m]){let{index0:g,index1:f}=d[m];ba.fromBufferAttribute(o,g),Sa.fromBufferAttribute(o,f),p.push(ba.x,ba.y,ba.z),p.push(Sa.x,Sa.y,Sa.z)}this.setAttribute("position",new pe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},to=class extends bs{constructor(e){super(e),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new bs().fromJSON(n))}return this}},fg=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=fd(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(i&&(s=(function(m,g,f,v){let x=[],_,y,A,E,P;for(_=0,y=g.length;_<y;_++)A=g[_]*v,E=_<y-1?g[_+1]*v:m.length,P=fd(m,A,E,v,!1),P===P.next&&(P.steiner=!0),x.push(bg(P));for(x.sort(_g),_=0;_<x.length;_++)f=yg(x[_],f);return f})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let m=t;m<n;m+=t)u=r[m],d=r[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ss(s,a,t,o,l,p,0),a};function fd(r,e,t,i,n){let s,a;if(n===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=md(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=md(s,r[s],r[s+1],a);return a&&co(a,a.next)&&(Ts(a),a=a.next),a}function Bn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!co(i,i.next)&&ot(i.prev,i,i.next)!==0)i=i.next;else{if(Ts(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Ss(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=Kc(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(g){let f,v,x,_,y,A,E,P,R=1;do{for(v=g,g=null,y=null,A=0;v;){for(A++,x=v,E=0,f=0;f<R&&(E++,x=x.nextZ,x);f++);for(P=R;E>0||P>0&&x;)E!==0&&(P===0||!x||v.z<=x.z)?(_=v,v=v.nextZ,E--):(_=x,x=x.nextZ,P--),y?y.nextZ=_:g=_,_.prevZ=y,y=_;v=x}y.nextZ=null,R*=2}while(A>1)})(m)})(r,i,n,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?gg(r,i,n,s):mg(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Ts(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Ss(r=vg(Bn(r),e,t),e,t,i,n,s,2):a===2&&xg(r,e,t,i,n,s):Ss(Bn(r),e,t,i,n,s,1);break}}function mg(r){let e=r.prev,t=r,i=r.next;if(ot(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=n>s?n>a?n:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&pr(n,o,s,l,a,c,m.x,m.y)&&ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gg(r,e,t,i){let n=r.prev,s=r,a=r.next;if(ot(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,v=Kc(p,m,e,t,i),x=Kc(g,f,e,t,i),_=r.prevZ,y=r.nextZ;for(;_&&_.z>=v&&y&&y.z<=x;){if(_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==n&&_!==a&&pr(o,h,l,u,c,d,_.x,_.y)&&ot(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=g&&y.y>=m&&y.y<=f&&y!==n&&y!==a&&pr(o,h,l,u,c,d,y.x,y.y)&&ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=v;){if(_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==n&&_!==a&&pr(o,h,l,u,c,d,_.x,_.y)&&ot(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=g&&y.y>=m&&y.y<=f&&y!==n&&y!==a&&pr(o,h,l,u,c,d,y.x,y.y)&&ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vg(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!co(n,s)&&kd(n,i,i.next,s)&&ws(n,s)&&ws(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Ts(i),Ts(i.next),i=r=s),i=i.next}while(i!==r);return Bn(i)}function xg(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sg(a,o)){let l=zd(a,o);return a=Bn(a,a.next),l=Bn(l,l.next),Ss(a,e,t,i,n,s,0),void Ss(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function _g(r,e){return r.x-e.x}function yg(r,e){let t=(function(n,s){let a,o=s,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,a=o.x<o.next.x?o:o.next,f===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,m,g=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&pr(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),ws(o,n)&&(m<g||m===g&&(o.x>a.x||o.x===a.x&&Mg(a,o)))&&(a=o,g=m)),o=o.next;while(o!==u);return a})(r,e);if(!t)return e;let i=zd(t,r);return Bn(i,i.next),Bn(t,t.next)}function Mg(r,e){return ot(r.prev,r,e.prev)<0&&ot(e.next,r,r.next)<0}function Kc(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function bg(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function pr(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function Sg(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&kd(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(ws(r,e)&&ws(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(ot(r.prev,r,e.prev)||ot(r,e.prev,e))||co(r,e)&&ot(r.prev,r,r.next)>0&&ot(e.prev,e,e.next)>0)}function ot(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function co(r,e){return r.x===e.x&&r.y===e.y}function kd(r,e,t,i){let n=Ea(ot(r,e,t)),s=Ea(ot(r,e,i)),a=Ea(ot(t,i,r)),o=Ea(ot(t,i,e));return n!==s&&a!==o||!(n!==0||!Ta(r,t,e))||!(s!==0||!Ta(r,i,e))||!(a!==0||!Ta(t,r,i))||!(o!==0||!Ta(t,e,i))}function Ta(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ea(r){return r>0?1:r<0?-1:0}function ws(r,e){return ot(r.prev,r,r.next)<0?ot(r,e,r.next)>=0&&ot(r,r.prev,e)>=0:ot(r,e,r.prev)<0||ot(r,r.next,e)<0}function zd(r,e){let t=new Jc(r.i,r.x,r.y),i=new Jc(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function md(r,e,t,i){let n=new Jc(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ts(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Jc(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var an=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];gd(e),vd(i,e);let a=e.length;t.forEach(gd);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,vd(i,t[l]);let o=fg(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function gd(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function vd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var $c=class r extends Be{constructor(e=new to([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:wg,_,y,A,E,P,R=!1;v&&(_=v.getSpacedPoints(h),R=!0,d=!1,y=v.computeFrenetFrames(h,!1),A=new T,E=new T,P=new T),d||(f=0,p=0,m=0,g=0);let L=o.extractPoints(c),O=L.shape,z=L.holes;if(!an.isClockWise(O)){O=O.reverse();for(let N=0,C=z.length;N<C;N++){let U=z[N];an.isClockWise(U)&&(z[N]=U.reverse())}}let H=an.triangulateShape(O,z),j=O;for(let N=0,C=z.length;N<C;N++){let U=z[N];O=O.concat(U)}function F(N,C,U){return C||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(C,U)}let X=O.length,Y=H.length;function te(N,C,U){let M,I,k,Q=N.x-C.x,B=N.y-C.y,K=U.x-N.x,Z=U.y-N.y,ie=Q*Q+B*B,de=Q*Z-B*K;if(Math.abs(de)>Number.EPSILON){let ue=Math.sqrt(ie),_e=Math.sqrt(K*K+Z*Z),Te=C.x-B/ue,He=C.y+Q/ue,De=((U.x-Z/_e-Te)*Z-(U.y+K/_e-He)*K)/(Q*Z-B*K);M=Te+Q*De-N.x,I=He+B*De-N.y;let ye=M*M+I*I;if(ye<=2)return new re(M,I);k=Math.sqrt(ye/2)}else{let ue=!1;Q>Number.EPSILON?K>Number.EPSILON&&(ue=!0):Q<-Number.EPSILON?K<-Number.EPSILON&&(ue=!0):Math.sign(B)===Math.sign(Z)&&(ue=!0),ue?(M=-B,I=Q,k=Math.sqrt(ie)):(M=Q,I=B,k=Math.sqrt(ie/2))}return new re(M/k,I/k)}let ee=[];for(let N=0,C=j.length,U=C-1,M=N+1;N<C;N++,U++,M++)U===C&&(U=0),M===C&&(M=0),ee[N]=te(j[N],j[U],j[M]);let fe=[],ge,J=ee.concat();for(let N=0,C=z.length;N<C;N++){let U=z[N];ge=[];for(let M=0,I=U.length,k=I-1,Q=M+1;M<I;M++,k++,Q++)k===I&&(k=0),Q===I&&(Q=0),ge[M]=te(U[M],U[k],U[Q]);fe.push(ge),J=J.concat(ge)}for(let N=0;N<f;N++){let C=N/f,U=p*Math.cos(C*Math.PI/2),M=m*Math.sin(C*Math.PI/2)+g;for(let I=0,k=j.length;I<k;I++){let Q=F(j[I],ee[I],M);he(Q.x,Q.y,-U)}for(let I=0,k=z.length;I<k;I++){let Q=z[I];ge=fe[I];for(let B=0,K=Q.length;B<K;B++){let Z=F(Q[B],ge[B],M);he(Z.x,Z.y,-U)}}}let ne=m+g;for(let N=0;N<X;N++){let C=d?F(O[N],J[N],ne):O[N];R?(E.copy(y.normals[0]).multiplyScalar(C.x),A.copy(y.binormals[0]).multiplyScalar(C.y),P.copy(_[0]).add(E).add(A),he(P.x,P.y,P.z)):he(C.x,C.y,0)}for(let N=1;N<=h;N++)for(let C=0;C<X;C++){let U=d?F(O[C],J[C],ne):O[C];R?(E.copy(y.normals[N]).multiplyScalar(U.x),A.copy(y.binormals[N]).multiplyScalar(U.y),P.copy(_[N]).add(E).add(A),he(P.x,P.y,P.z)):he(U.x,U.y,u/h*N)}for(let N=f-1;N>=0;N--){let C=N/f,U=p*Math.cos(C*Math.PI/2),M=m*Math.sin(C*Math.PI/2)+g;for(let I=0,k=j.length;I<k;I++){let Q=F(j[I],ee[I],M);he(Q.x,Q.y,u+U)}for(let I=0,k=z.length;I<k;I++){let Q=z[I];ge=fe[I];for(let B=0,K=Q.length;B<K;B++){let Z=F(Q[B],ge[B],M);R?he(Z.x,Z.y+_[h-1].y,_[h-1].x+U):he(Z.x,Z.y,u+U)}}}function ce(N,C){let U=N.length;for(;--U>=0;){let M=U,I=U-1;I<0&&(I=N.length-1);for(let k=0,Q=h+2*f;k<Q;k++){let B=X*k,K=X*(k+1);w(C+M+B,C+I+B,C+I+K,C+M+K)}}}function he(N,C,U){l.push(N),l.push(C),l.push(U)}function le(N,C,U){S(N),S(C),S(U);let M=n.length/3,I=x.generateTopUV(i,n,M-3,M-2,M-1);D(I[0]),D(I[1]),D(I[2])}function w(N,C,U,M){S(N),S(C),S(M),S(C),S(U),S(M);let I=n.length/3,k=x.generateSideWallUV(i,n,I-6,I-3,I-2,I-1);D(k[0]),D(k[1]),D(k[3]),D(k[1]),D(k[2]),D(k[3])}function S(N){n.push(l[3*N+0]),n.push(l[3*N+1]),n.push(l[3*N+2])}function D(N){s.push(N.x),s.push(N.y)}(function(){let N=n.length/3;if(d){let C=0,U=X*C;for(let M=0;M<Y;M++){let I=H[M];le(I[2]+U,I[1]+U,I[0]+U)}C=h+2*f,U=X*C;for(let M=0;M<Y;M++){let I=H[M];le(I[0]+U,I[1]+U,I[2]+U)}}else{for(let C=0;C<Y;C++){let U=H[C];le(U[2],U[1],U[0])}for(let C=0;C<Y;C++){let U=H[C];le(U[0]+X*h,U[1]+X*h,U[2]+X*h)}}i.addGroup(N,n.length/3-N,0)})(),(function(){let N=n.length/3,C=0;ce(j,C),C+=j.length;for(let U=0,M=z.length;U<M;U++){let I=z[U];ce(I,C),C+=I.length}i.addGroup(N,n.length/3-N,1)})()}this.setAttribute("position",new pe(n,3)),this.setAttribute("uv",new pe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new $a[n.type]().fromJSON(n)),new r(i,e.options)}},wg={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new re(s,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*n],p=e[3*n+1],m=e[3*n+2],g=e[3*s],f=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-u),new re(d,1-m),new re(g,1-v)]:[new re(o,1-l),new re(h,1-u),new re(p,1-m),new re(f,1-v)]}},Qc=class r extends Fn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},eh=class r extends Fn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},th=class r extends Be{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(n=Math.max(1,n)),p=new T,m=new re;for(let g=0;g<=n;g++){for(let f=0;f<=i;f++){let v=s+f/i*a;p.x=u*Math.cos(v),p.y=u*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<n;g++){let f=g*(i+1);for(let v=0;v<i;v++){let x=v+f,_=x,y=x+i+1,A=x+i+2,E=x+1;o.push(_,y,E),o.push(y,A,E)}}this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ih=class r extends Be{constructor(e=new to([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=n.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;an.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,v=m.length;f<v;f++){let x=m[f];an.isClockWise(x)===!0&&(m[f]=x.reverse())}let g=an.triangulateShape(p,m);for(let f=0,v=m.length;f<v;f++){let x=m[f];p=p.concat(x)}for(let f=0,v=p.length;f<v;f++){let x=p[f];n.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let f=0,v=g.length;f<v;f++){let x=g[f],_=x[0]+u,y=x[1]+u,A=x[2]+u;i.push(_,y,A),l+=3}}this.setIndex(i),this.setAttribute("position",new pe(n,3)),this.setAttribute("normal",new pe(s,3)),this.setAttribute("uv",new pe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},nh=class r extends Be{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new T,d=new T,p=[],m=[],g=[],f=[];for(let v=0;v<=i;v++){let x=[],_=v/i,y=0;v===0&&a===0?y=.5/t:v===i&&l===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let E=A/t;u.x=-e*Math.cos(n+E*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(n+E*s)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),f.push(E+y,1-_),x.push(c++)}h.push(x)}for(let v=0;v<i;v++)for(let x=0;x<t;x++){let _=h[v][x+1],y=h[v][x],A=h[v+1][x],E=h[v+1][x+1];(v!==0||a>0)&&p.push(_,y,E),(v!==i-1||l<Math.PI)&&p.push(y,A,E)}this.setIndex(p),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(g,3)),this.setAttribute("uv",new pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},rh=class r extends Fn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},sh=class r extends Be{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new T,u=new T,d=new T;for(let p=0;p<=i;p++)for(let m=0;m<=n;m++){let g=m/n*s,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(g),u.y=(e+t*Math.cos(f))*Math.sin(g),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=n;m++){let g=(n+1)*p+m-1,f=(n+1)*(p-1)+m-1,v=(n+1)*(p-1)+m,x=(n+1)*p+m;a.push(g,f,x),a.push(f,v,x)}this.setIndex(a),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ah=class r extends Be{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],u=new T,d=new T,p=new T,m=new T,g=new T,f=new T,v=new T;for(let _=0;_<=i;++_){let y=_/i*s*Math.PI*2;x(y,s,a,e,p),x(y+.01,s,a,e,m),f.subVectors(m,p),v.addVectors(m,p),g.crossVectors(f,v),v.crossVectors(g,f),g.normalize(),v.normalize();for(let A=0;A<=n;++A){let E=A/n*Math.PI*2,P=-t*Math.cos(E),R=t*Math.sin(E);u.x=p.x+(P*v.x+R*g.x),u.y=p.y+(P*v.y+R*g.y),u.z=p.z+(P*v.z+R*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(_/i),h.push(A/n)}}for(let _=1;_<=i;_++)for(let y=1;y<=n;y++){let A=(n+1)*(_-1)+(y-1),E=(n+1)*_+(y-1),P=(n+1)*_+y,R=(n+1)*(_-1)+y;o.push(A,E,R),o.push(E,P,R)}function x(_,y,A,E,P){let R=Math.cos(_),L=Math.sin(_),O=A/y*_,z=Math.cos(O);P.x=E*(2+z)*.5*R,P.y=E*(2+z)*L*.5,P.z=E*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},oh=class r extends Be{constructor(e=new Ka(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new T,l=new T,c=new re,h=new T,u=[],d=[],p=[],m=[];function g(f){h=e.getPointAt(f/t,h);let v=a.normals[f],x=a.binormals[f];for(let _=0;_<=n;_++){let y=_/n*Math.PI*2,A=Math.sin(y),E=-Math.cos(y);l.x=E*v.x+A*x.x,l.y=E*v.y+A*x.y,l.z=E*v.z+A*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let v=0;v<=n;v++)c.x=f/t,c.y=v/n,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let v=1;v<=n;v++){let x=(n+1)*(f-1)+(v-1),_=(n+1)*f+(v-1),y=(n+1)*f+v,A=(n+1)*(f-1)+v;m.push(x,_,A),m.push(_,y,A)}})()})(),this.setIndex(m),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new $a[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},lh=class extends Be{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new T,s=new T;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let g=0;g<3;g++){let f=o.getX(p+g),v=o.getX(p+(g+1)%3);n.fromBufferAttribute(a,f),s.fromBufferAttribute(a,v),xd(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),xd(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function xd(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var iv=Object.freeze({__proto__:null,BoxGeometry:wr,CapsuleGeometry:jc,CircleGeometry:Xc,ConeGeometry:qc,CylinderGeometry:eo,DodecahedronGeometry:Yc,EdgesGeometry:Zc,ExtrudeGeometry:$c,IcosahedronGeometry:Qc,LatheGeometry:Qa,OctahedronGeometry:eh,PlaneGeometry:ii,PolyhedronGeometry:Fn,RingGeometry:th,ShapeGeometry:ih,SphereGeometry:nh,TetrahedronGeometry:rh,TorusGeometry:sh,TorusKnotGeometry:ah,TubeGeometry:oh,WireframeGeometry:lh});function Aa(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Tg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Er=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ch=class extends Er{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case vu:s=e,o=2*t-i;break;case xu:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vu:a=e,l=2*i-t;break;case xu:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(n-t),g=m*m,f=g*m,v=-d*f+2*d*g-d*m,x=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*m+1,_=(-1-p)*f+(1.5+p)*g+.5*m,y=p*f-p*g;for(let A=0;A!==o;++A)s[A]=v*a[h+A]+x*a[c+A]+_*a[l+A]+y*a[u+A];return s}},hh=class extends Er{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},uh=class extends Er{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ch(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case yc:t=this.InterpolantFactoryMethodLinear;break;case ul:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Tg(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ul,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};pi.prototype.TimeBufferType=Float32Array,pi.prototype.ValueBufferType=Float32Array,pi.prototype.DefaultInterpolation=yc;var Dn=class extends pi{constructor(e,t,i){super(e,t,i)}};Dn.prototype.ValueTypeName="bool",Dn.prototype.ValueBufferType=Array,Dn.prototype.DefaultInterpolation=Da,Dn.prototype.InterpolantFactoryMethodLinear=void 0,Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends pi{};dh.prototype.ValueTypeName="color";var ph=class extends pi{};ph.prototype.ValueTypeName="number";var fh=class extends Er{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)ti.slerpFlat(s,0,a,c-o,a,c,l);return s}},io=class extends pi{InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion",io.prototype.InterpolantFactoryMethodSmooth=void 0;var Nn=class extends pi{constructor(e,t,i){super(e,t,i)}};Nn.prototype.ValueTypeName="string",Nn.prototype.ValueBufferType=Array,Nn.prototype.DefaultInterpolation=Da,Nn.prototype.InterpolantFactoryMethodLinear=void 0,Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends pi{};mh.prototype.ValueTypeName="vector";var _d={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},gh=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Eg=new gh,Es=class{constructor(e){this.manager=e!==void 0?e:Eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Es.DEFAULT_MATERIAL_NAME="__DEFAULT";var vh=class extends Es{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=_d.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=vs("img");function l(){h(),_d.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),n&&n(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var no=class extends Es{constructor(e){super(e)}load(e,t,i,n){let s=new Ot,a=new vh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),i,n),s}};var nv=new we,rv=new T,sv=new T;var av=new we,ov=new T,lv=new T;var zi=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var cv=new we,hv=new we,uv=new we;var dv=new T,pv=new ti,fv=new T,mv=new T;var gv=new T,vv=new ti,xv=new T,_v=new T;var Ph="\\[\\]\\.:\\/",Ag=new RegExp("["+Ph+"]","g"),Gl="[^"+Ph+"]",Rg="[^"+Ph.replace("\\.","")+"]",Cg=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Gl)+/(WCOD+)?/.source.replace("WCOD",Rg)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl)+"$"),Pg=["material","materials","bones","map"],rt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ag,"")}static parseTrackName(e){let t=Cg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Pg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=class{constructor(r,e,t){let i=t||rt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray],rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yv=new Float32Array(1);var Mv=new we;var bv=new re;var Sv=new T,wv=new T;var Tv=new T;var Ev=new T,Av=new we,Rv=new we;var Cv=new T,Pv=new ze,Iv=new ze;var Lv=new T,Uv=new T,Dv=new T;var Nv=new T,Ov=new cn;var Fv=new mi;var Bv=new T;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var _t={G:9.6,JUMP:6.2,TURN:1,TURN_RAMP:9,AIR_TURN:.8,MAX_YAW:1.3,SCRUB:.1,HUG:13,HUG_H:.4,LATE:.5,STEP:.55,LEN:.62,R:.34},Zt={normal:{label:"Normal",v0:7,vmax:21,k:95,dens:0,sub:"Learn the hill"},hard:{label:"Hard",v0:8.2,vmax:24,k:80,dens:.28,sub:"Faster and busier"},insane:{label:"Insane",v0:9.4,vmax:28,k:65,dens:.55,sub:"No time to think"}},Hd=2.6,Rs=(r,e)=>{let t=Zt[r],i=Math.min(1,e/Hd);return t.v0*(.55+.45*i)+(t.vmax-t.v0)*(1-Math.exp(-Math.max(0,e-Hd)/t.k))},Vd=12,Pi=42,Vi={h:1.08,back:1.32,fov:60,pitch:.066,slope:.35},vi=[.52,.76,.34],Ih=[230,300],Et=[{id:"oldtimer",name:"Old Timer",price:0,note:"Three planks and a prayer"},{id:"steel",name:"Steel Runner",price:75,note:"Blue steel, golden slats"},{id:"racer",name:"Night Racer",price:115,note:"Carbon shell with neon rails"},{id:"plastic",name:"Splash Tub",price:75,note:"Moulded, bouncy and bright"},{id:"royale",name:"Sleigh Royale",price:300,note:"Velvet seat, gold trim"},{id:"donut",name:"Sugar Ring",price:115,note:"Do not lick the runners"},{id:"candy",name:"Candy Cruiser",price:115,note:"Gingerbread deck on candy canes"},{id:"canoe",name:"Lost Canoe",price:75,note:"There used to be a river here"},{id:"heritage",name:"Heritage",price:75,note:"Grandad approved"},{id:"tube",name:"Snow Tube",price:75,note:"Holds air, spills hot chocolate"},{id:"couch",name:"Comfy Couch",price:150,note:"The best seat on the hill"},{id:"bath",name:"Bubble Bath",price:180,note:"Rubber duck included"},{id:"presents",name:"Gift Hauler",price:285,note:"Special delivery, no brakes"},{id:"express",name:"North Express",price:375,note:"All aboard the powder line"},{id:"bigball",name:"Big Snowball",price:450,note:"If you cannot beat them"},{id:"prism",name:"Prism",price:150,note:"Changes colour as you ride"}],Ig=[[25,5,"First Tracks"],[50,10,"Fresh Powder"],[75,15,"Cold Snap"],[100,20,"Snow Dash"],[150,25,"Ice Breaker"],[200,30,"Glacier Glide"],[250,35,"Frost Fighter"],[300,40,"Blizzard Rider"],[350,45,"Whiteout"],[400,50,"Avalanche"],[450,55,"Storm Chaser"],[500,60,"Peak Form"],[550,65,"Thin Air"],[600,70,"Hill Legend"],[650,75,"Snow Master"]],Lg=[[30,10,"Half a Minute"],[60,20,"Warmed Up"],[90,30,"Steady Hands"],[120,40,"Long Haul"],[180,50,"Marathon"]],Ug=[["prism","Colour Burst"],["royale","Royal Ride"],["bath","Squeaky Clean"],["express","Full Steam"],["bigball","Snowballing"]],ho=[{id:"c5",name:"Bumpy Start",desc:"Crash 5 times",stat:"crashes",goal:5,reward:5,icon:"crash"},{id:"c15",name:"Getting Up Again",desc:"Crash 15 times",stat:"crashes",goal:15,reward:10,icon:"crash"},{id:"c50",name:"Made of Rubber",desc:"Crash 50 times",stat:"crashes",goal:50,reward:25,icon:"crash"},...Ig.map(([r,e,t])=>({id:"s"+r,name:t,desc:`Reach ${r} points in one run`,stat:"maxScore",goal:r,reward:e,icon:"star"})),...Lg.map(([r,e,t])=>({id:"t"+r,name:t,desc:`Ride for ${r<60?r+" seconds":r===60?"1 minute":r===90?"1 minute 30":r/60+" minutes"} in one run`,stat:"maxTime",goal:r,reward:e,icon:"time"})),{id:"g25",name:"Gift Grabber",desc:"Collect 25 gifts in total",stat:"giftsTotal",goal:25,reward:10,icon:"gift"},{id:"g100",name:"Sack Full",desc:"Collect 100 gifts in total",stat:"giftsTotal",goal:100,reward:25,icon:"gift"},{id:"n20",name:"Close Shave",desc:"Pass 20 obstacles by a whisker",stat:"near",goal:20,reward:10,icon:"near"},{id:"j50",name:"Air Time",desc:"Jump 50 times",stat:"jumps",goal:50,reward:10,icon:"jump"},{id:"p2",name:"Better Together",desc:"Play a 2 player race",stat:"twoP",goal:1,reward:10,icon:"two"},...Ug.map(([r,e])=>({id:"o"+r,name:e,desc:`Unlock the ${Et.find(t=>t.id===r).name} sled`,stat:"owns:"+r,goal:1,reward:20,icon:"sled",sled:r}))];var Ue=(r,e=0,t=1)=>r<e?e:r>t?t:r,Ke=(r,e,t)=>r+(e-r)*t,Lt=r=>(r=Ue(r),r*r*(3-2*r));function Cs(r){let e=r>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return t.range=(i,n)=>i+(n-i)*t(),t.int=(i,n)=>Math.floor(t.range(i,n+1)),t.pick=i=>i[Math.floor(t()*i.length)],t.sign=()=>t()<.5?-1:1,t}var Gd=new Float32Array(4096);{let r=Cs(77);for(let e=0;e<4096;e++)Gd[e]=r()*2-1}var uo=(r,e)=>Gd[(r*73^e*157^r*e<<1)&4095];function ct(r,e){let t=Math.floor(r),i=Math.floor(e),n=r-t,s=e-i;n=n*n*(3-2*n),s=s*s*(3-2*s);let a=uo(t,i),o=uo(t+1,i),l=uo(t,i+1),c=uo(t+1,i+1);return a+(o-a)*n+(l-a)*s+(a-o-l+c)*n*s}var Wd=(r,e)=>ct(r,e)*.55+ct(r*2.1+7,e*2.1)*.3+ct(r*4.3,e*4.3+3)*.15;var kn=r=>window.__ASSETS&&window.__ASSETS[r]||"assets/"+r;async function Ps(r){let e=kn(r);if(e.startsWith("data:")){let i=atob(e.slice(e.indexOf(",")+1)),n=new Uint8Array(i.length);for(let s=0;s<i.length;s++)n[s]=i.charCodeAt(s);return n.buffer}let t=await fetch(e);if(!t.ok)throw new Error("missing "+r);return t.arrayBuffer()}var po=async r=>JSON.parse(new TextDecoder().decode(await Ps(r)));var Vt={};function Dg(r,e,t){let i=new Int32Array(e).fill(-1),n=new Uint16Array(r.length),s=0;for(let a=0;a<r.length;a++)i[r[a]]<0&&(i[r[a]]=s++),n[a]=i[r[a]];return[n,...t.map(a=>{let o=new a.constructor(s*4);for(let l=0;l<e;l++)if(i[l]>=0)for(let c=0;c<4;c++)o[i[l]*4+c]=a[l*4+c];return o})]}function jd(r,e,t){let i=[0,e[0],e[0]+e[1],e[0]+e[1]+e[2]],n=new Be,[s,a,o,l]=Dg(new Uint16Array(r.slice(i[3]+t.i*2,i[3]+(t.i+t.t)*2)),t.n,[new Int16Array(r,i[0]+t.v*8,t.n*4),new Int8Array(r,i[1]+t.v*4,t.n*4),new Uint8Array(r,i[2]+t.v*4,t.n*4)]);return n.setAttribute("position",new je(a,4,!0)),n.setAttribute("normal",new je(o,4,!0)),n.setAttribute("color",new je(l,4,!0)),n.setIndex(new je(s,1)),n.boundingSphere=new Tt(new T,1.8),n}async function Xd(r,e){for(let t of r){let i=await po(`models/${t}.json`),n=await Ps(`models/${t}.bin`);for(let s in i.m){let a=i.m[s];Vt[s]={geo:jd(n,i.head,a),s:a.s,b:a.b,parts:a.parts,lo:a.lod&&a.lod.t?{geo:jd(n,i.head,a.lod),s:a.lod.s}:null}}e()}}var Lh={meadow:{name:"Snowman Meadow",W:10.5,H:2.4,rock:0,flat:.5,top:[38,104,196],mid:[112,180,236],fog:[206,230,248],sun:[255,238,206],sunK:.98,sky:[122,168,232],gnd:[150,170,214],skyK:.46,stars:0,aurora:0,glow:.75,haze:.0062,mount:[122,150,198],cloud:.8},forest:{name:"Pine Forest",W:9.5,H:3.8,rock:.35,flat:.4,top:[30,100,158],mid:[128,196,214],fog:[214,236,236],sun:[255,234,198],sunK:1.04,sky:[96,154,206],gnd:[128,156,190],skyK:.44,stars:0,aurora:0,glow:.8,haze:.0076,mount:[104,142,176],cloud:.55},crooked:{name:"Crooked Wood",W:9.5,H:4.2,rock:.5,flat:.4,top:[92,112,170],mid:[236,188,142],fog:[255,222,160],sun:[255,204,126],sunK:1.04,sky:[132,138,200],gnd:[176,146,150],skyK:.46,stars:0,aurora:0,glow:1,haze:.0108,mount:[168,142,150],cloud:.9},canyon:{name:"Frost Canyon",W:8,H:12.5,rock:1,flat:.15,top:[22,84,140],mid:[88,176,204],fog:[184,226,232],sun:[255,244,222],sunK:1,sky:[98,166,206],gnd:[96,134,176],skyK:.55,stars:0,aurora:0,glow:.8,haze:.0074,mount:[96,146,184],cloud:.4},village:{name:"Alpine Village",W:10.5,H:1.7,rock:0,flat:.8,top:[38,38,104],mid:[170,84,140],fog:[252,150,112],sun:[255,158,104],sunK:.72,sky:[112,112,196],gnd:[116,98,164],skyK:.5,stars:.45,aurora:0,glow:1.7,haze:.0078,mount:[112,88,148],cloud:.8},festive:{name:"Festive Lane",W:9.5,H:2.4,rock:0,flat:.6,top:[10,14,52],mid:[40,46,120],fog:[92,84,158],sun:[186,200,255],sunK:.34,sky:[78,98,184],gnd:[118,90,136],skyK:.46,stars:1,aurora:0,glow:2.3,haze:.008,mount:[58,64,132],cloud:.2},aurora:{name:"Northern Lights",W:9,H:6.5,rock:.8,flat:.2,top:[4,14,40],mid:[14,62,92],fog:[52,128,138],sun:[160,232,232],sunK:.36,sky:[58,132,172],gnd:[52,86,138],skyK:.47,stars:1,aurora:1,glow:2.1,haze:.008,mount:[30,74,104],cloud:0},shop:{name:"Workshop",W:40,H:0,rock:0,flat:1,top:[44,78,158],mid:[136,164,218],fog:[246,214,196],sun:[255,230,200],sunK:.98,sky:[126,150,214],gnd:[170,150,170],skyK:.5,stars:.1,aurora:0,glow:1.6,haze:.0065,mount:[128,126,176],cloud:.8}},fo=["meadow","forest","crooked","canyon","village","festive","aurora"],Uh=["meadow","forest","village","meadow","crooked"];for(let r in Lh)Lh[r].id=r;var zn=Lh;var mo=class{constructor(e=1){this.seed=e%997,this.features=[],this.zones=[],this.ramps=[]}zone(e){let t=this.zones,i=t.length-1;for(;i>0&&t[i].s>e;)i--;return i}shape(e){let t=this.zones,i=this.zone(e),n=t[i].st,s=n.W,a=n.H,o=n.rock,l=n.flat,c,h=t[i+1];return h&&(c=Lt((e-h.s+36)/36))>0&&(s=Ke(s,h.st.W,c),a=Ke(a,h.st.H,c),o=Ke(o,h.st.rock,c),l=Ke(l,h.st.flat,c)),{W:s+ct(e*.031+this.seed,3.3)*.7,H:a,R:o,F:l}}wave(e){let t=e<0?e*.2:e,i=this.seed;return 1.25*Math.sin(t*.078+i)*Lt(t/60)+.55*Math.sin(t*.141+i*2.1)*Lt(t/60)+2.5*Math.exp(-(((e-13)/11)**2))}drift(e,t){return ct(e*.16+9,t*.13+this.seed)*.13+ct(e*.45,t*.3)*.035}steps(e,t=0){let i=0;for(let n of this.features){let s=e-n.s-this.edge(t,n.s);n.type==="drop"?s>0&&s<70&&(i-=n.h*(1-Lt((s-8)/62))):s>0&&s<n.len&&(i-=7)}return i}edge(e,t){return ct(e*.42,t)*.55}floor(e,t){return this.wave(t)+this.drift(e,t)+(this.features.length?this.steps(t,e):0)}at(e,t){let i=this.height(e,t);for(let n of this.ramps){let s=t-n.s,a=Math.abs(e-n.x);s>0&&s<4.2&&a<1.5&&(i=Math.max(i,n.y+s/4.2*1.25))}return i}height(e,t,i){let n=this.shape(t),s=Math.abs(e),a=this.wave(t)+this.drift(e,t),o=e<0?11.3:0,l=a+(i||!this.features.length?0:this.steps(t,e));if(s<=n.W)return l;let c=s-n.W,h=Math.min(1,c/(2.2+n.H*.16)),u=ct(t*.11+o,5.1)*.35+ct(t*.37+o,8.8)*.16,d=n.H*(1+u)*(n.R>.3?Lt(h)*(1+.1*Math.sin(h*9+t*.5)*n.R):Lt(h*.8)/Lt(.8));return Ke(l,a,h)+d+Math.max(0,c-2)*Ke(.22,.02,n.F)+Wd(e*.13+o,t*.13)*Math.min(1.6,c*.25)}normal(e,t,i=.35){let n=this.at(e-i,t),s=this.at(e+i,t),a=this.at(e,t-i),o=this.at(e,t+i),l=(n-s)/(2*i),c=(o-a)/(2*i),h=Math.hypot(l,1,c);return[l/h,1/h,c/h]}shadow(e,t,i,n,s,a){let o=1;for(let l=1;l<9;l++){let c=l*1.25,h=this.height(e+n/s*c,t-a/s*c,!0)-(i+c);h>0&&(o=Math.min(o,1-Ue(h/.7)))}return o}};var st=40,qd={pine1:{r:1.2,h:9,v:2.4},pine2:{r:1.1,h:9,v:2.3},pine3:{r:1.2,h:9,v:2.6},pine4:{r:.42,h:9,v:1.5},pine5:{r:.5,h:9,v:1.7},dead1:{r:.4,h:9,v:1.6},dead2:{r:.4,h:9,v:1.6},dead3:{r:.35,h:9,v:1.2},dead4:{r:.42,h:9,v:1.3},dead5:{r:.4,h:9,v:1.6},birch1:{r:.32,h:9,v:1},birch2:{r:.32,h:9,v:1},rock1:{r:.62,h:2.2,v:.7},rock2:{r:.75,h:1.6,v:.9},rock3:{r:.9,h:1.25,v:1},rock4:{r:1.05,h:1.75,v:1.2},rock5:{r:.85,h:1.3,v:1},rock6:{r:1.1,h:1.6,v:1.2},rock7:{r:1.1,h:1.7,v:1.2},rocks:{r:1.4,h:1.8,v:1.8},log:{r:.36,h:.66,b:1.62,v:1.7,jump:1},stump:{r:.62,h:.68,v:.8,jump:1},bush:{r:.62,h:1.1,v:.8},logstack:{r:.85,h:1.05,v:1},snowpile:{r:0,h:0,v:1.6},snowheap:{r:0,h:0,v:1},bench:{r:.42,h:.98,b:.8,v:.9},tent:{r:1.2,h:1.9,v:1.5},snowman1:{r:.72,h:2.1,v:1.1},snowman2:{r:.68,h:2.4,v:1},xtree1:{r:.95,h:5,v:1.5},xtree2:{r:.9,h:5,v:1.4},xtree3:{r:1.1,h:5,v:1.8},nutcracker:{r:.5,h:2.6,v:.7},ginger:{r:.4,h:1.9,b:.62,v:.9},cane1:{r:.32,h:2.4,v:.8},cane2:{r:.32,h:2.4,v:.8},reindeer:{r:.62,h:1.9,v:.9},lantern:{r:.26,h:3.3,v:.5},giftobs:{r:.6,h:.98,v:.6,jump:1},fence:{r:.18,h:.84,b:1.36,v:1.4,jump:1},pole:{r:.2,h:5,v:.4},lights:{r:0,h:0,v:3},cabin1:{r:2.35,h:7,v:2.4},cabin2:{r:3.7,h:7,v:3.8},cabin3:{r:2.2,h:4.4,v:2.4},gate:{r:0,h:0,v:9},flag:{r:0,h:0,v:.5},ramp:{r:0,h:0,v:2},oldsled:{r:.6,h:.5,v:.9,jump:1}},Is=["pine1","pine2","pine3","pine4","pine5"],Dh=["rock2","rock3","rock4","rock5","rock6","rock7"],Yd=["dead1","dead2","dead3","dead4","dead5"],Nh=["birch1","birch2"],Ls={meadow:{set:[["snowman",8],["pines",1.6],["rock",1],["bush",1.4],["stump",.8]],jump:["fence","log","drop","fence"],side:["pines","pines","cabin3","snowmanBig","bush"],balls:.5,gap:1},forest:{set:[["pines",9],["stump",2],["logstack",.6],["rock",.8],["snowman",.4]],jump:["log","stumps","log","drop"],side:["pines","pines","pines","pines","rock"],balls:.12,gap:.92},crooked:{set:[["dead",8],["birch",3],["stump",1.8],["rock",1],["tent",.35]],jump:["log","stumps","crack","log"],side:["dead","dead","birch","pines","rock"],balls:.1,gap:.84},canyon:{set:[["rock",8],["spire",3],["dead",.6]],jump:["crack","drop","crack","ramp"],side:["pines","rockBig","pines"],balls:.75,gap:1.05},village:{set:[["cabin",1.5],["snowman",1.6],["bench",1.4],["lantern",2],["pines",1.3],["fences",2],["logstack",.8],["oldsled",.8]],jump:["fence","fence","ramp","fence"],side:["cabinSide","cabinSide","pines","cabinSide"],balls:0,gap:1.05},festive:{set:[["xtree",4],["cane",3],["nutcracker",2],["ginger",1.6],["reindeer",1.2],["giftobs",1.6],["snowman",.7]],jump:["giftrow","fence","giftrow","ramp"],side:["xtree","pines","cabinSide","xtree"],balls:0,gap:.95},aurora:{set:[["pines",5],["birch",3],["spire",1.5],["rock",2],["snowman",.8]],jump:["crack","log","ramp","drop"],side:["pines","pines","birch","rockBig"],balls:.35,gap:.95}},Us=class{constructor(e,t="normal",i){this.seed=e,this.mode=t,this.r=Cs(e),this.t=new mo(e),this.chunks=new Map,this.next=-1,this.vis=0;let n=i||Uh[this.r.int(0,Uh.length-1)];this.oi=fo.indexOf(n),this.t.zones.push({s:-999,st:zn[n]}),this.zEnd=Pi+this.r.range(...Ih)*.8,this.names=[{s:0,st:zn[n]}],this.path=[{s:-60,x:0},{s:Pi+6,x:0}],this.rowS=Pi,this.jumpS=Pi+45+this.r.range(0,20),this.giftS=Pi+14,this.ballS=Pi+70,this.sideS=-34,this.lastJump=-99,this.speedTab=[0];let s=0,a=0;for(;s<26e3;)for(a+=.5,s+=Rs(t,a)*.5;this.speedTab.length*50<s;)this.speedTab.push(Rs(t,a));this.balls=[];for(let o=-1;o<1;o++)this.ensure(o*st)}v(e){return this.speedTab[Ue(Math.floor(e/50)+1,1,this.speedTab.length-1)]}hard(e){return Ue(Zt[this.mode].dens+Math.max(0,e-60)/5200,0,1)}px(e){let t=this.path,i=t.length-1;for(;i>0&&t[i].s>e;)i--;let n=t[i],s=t[i+1];return s?Ke(n.x,s.x,Lt((e-n.s)/(s.s-n.s))):n.x}near(e,t,i){let n=99;for(let s=t;s<=i+.01;s+=.8)n=Math.min(n,Math.abs(this.px(s)-e));return n}ensure(e){for(;this.next*st<e+st;)this.build(this.next++)}drop(e){for(let[t,i]of this.chunks)(t+1)*st<e&&(this.chunks.delete(t),this.vis++);for(this.t.features=this.t.features.filter(t=>t.s+90>e),this.t.ramps=this.t.ramps.filter(t=>t.s+20>e);this.path.length>3&&this.path[1].s<e-60;)this.path.shift();for(;this.t.zones.length>2&&this.t.zones[1].s<e-90;)this.t.zones.shift();this.balls=this.balls.filter(t=>t.s1+30>e)}put(e,t,i,n={}){let s=qd[e],a=this.cur||(this.cur=null),o=Math.floor(i/st),l=this.chunks.get(o);l||(l={i:o,obj:[],gifts:[]},this.chunks.set(o,l));let c=n.sc||1,h={t:e,x:t,s:i,y:this.t.height(t,i)+(n.dy||0),rot:n.rot??0,sc:c,r:n.solid===!1?0:s.r*c,h:s.h*c,b:(s.b||0)*c,v:s.v*c,jump:s.jump,tint:n.tint||1,sq:n.sq||1};return l.obj.push(h),h}gift(e,t,i=.55,n=!1){let s=Math.floor(t/st);(this.chunks.get(s)||(this.chunks.set(s,{i:s,obj:[],gifts:[]}),this.chunks.get(s))).gifts.push({x:e,s:t,y:this.t.floor(e,t)+i,got:0,fly:n})}grow(e){let t=this.r,i=this.path[this.path.length-1];for(;i.s<e;){let n=this.v(i.s),s=this.hard(i.s),a=Math.max(13,n*t.range(.95,1.35)),o=this.t.shape(i.s+a).W-2.3,l=Math.min(a*Ke(.22,.3,s),.15*a*a/n),c=i.x+t.range(.35,1)*l*(i.x>o*.6?-1:i.x<-o*.6?1:t.sign());t()<.18&&(c=i.x),c=Ue(c,-o,o),i={s:i.s+a,x:c},this.path.push(i)}}build(e){let t=e*st,i=t+st,n=this.r,s=this.t;for(this.chunks.has(e)||this.chunks.set(e,{i:e,obj:[],gifts:[]});this.zEnd<i+150;){this.oi=(this.oi+1)%fo.length;let a=zn[fo[this.oi]];s.zones.push({s:this.zEnd,st:a}),this.names.push({s:this.zEnd,st:a}),this.gates=this.gates||[],this.gates.push(this.zEnd),this.zEnd+=n.range(...Ih)}if(this.grow(i+90),e===-1&&this.lobby(),this.gates)for(;this.gates.length&&this.gates[0]<i;){let a=this.gates.shift();this.put("gate",0,a,{dy:0});for(let o of[-7.4,7.4]){let l=this.put("pole",o,a,{solid:!0});l.hide=1,l.r=.5}}for(;this.jumpS<i-2;){let a=this.jumpS;a>=t&&this.jumper(a),this.jumpS=a+this.v(a)*Ke(5.2,3.2,this.hard(a))*n.range(.8,1.3)+12}for(;this.ballS<i;){let a=this.ballS;a>=t&&this.rolling(a),this.ballS=a+n.range(30,60)}for(;this.rowS<i;){this.row(this.rowS);let a=this.hard(this.rowS);this.rowS+=Ke(9.2,6.6,a)*n.range(.8,1.2)*Ls[this.st(this.rowS)].gap+this.v(this.rowS)*.08}for(;this.giftS<i;){let a=this.giftS;a>=t&&this.gifts(a),this.giftS=a+n.range(26,52)}for(;this.sideS<i;){for(let a of[-1,1])this.side(this.sideS,a);this.sideS+=n.range(3.2,5.6)}this.vis++}st(e){return this.t.zones[this.t.zone(e)].st.id}gateAt(e){return this.t.zones.some(t=>t.s>0&&Math.abs(t.s-e)<7)}lobby(){let e=(t,i,n,s)=>this.put(t,i,n,{solid:!1,...s});e("pine3",-8.2,-14,{rot:1}),e("pine1",-11.5,-4,{rot:2}),e("pine2",9.6,6,{rot:.4}),e("pine5",7.6,14,{rot:2}),e("rock4",7.2,3.2,{rot:.7}),e("rock3",-9,9,{rot:2})}jumper(e){let t=this.r,i=this.st(e),n=this.px(e),s=this.t,a=this.v(e);if(this.gateAt(e)||this.gateAt(e+12))return;let o=t.pick(Ls[i].jump),l=s.shape(e);if(e<140&&(o==="crack"||o==="ramp")&&(o="log"),this.lastJump=e,this.jumps=(this.jumps||[]).filter(c=>c.s1>e-60),this.jumps.push({s0:e-Math.max(6,a*.5),s1:e+a*1.75+4}),o==="crack"){let c={type:"crack",s:e,len:t.range(2.3,Ke(2.9,4.4,this.hard(e)))};s.features.push(c),this.lift(e,e+5);for(let h of[-1,1])this.put("flag",h*(l.W-.5),e-1.3,{rot:h*1.35,sc:1.25});if(t()<.7)for(let h=0;h<3;h++)this.gift(n,e+a*(.35+h*.14),1.7+(h===1?.25:0),!0)}else if(o==="drop")s.features.push({type:"drop",s:e,h:t.range(1,2)}),this.lift(e,e+74),t()<.5&&this.gift(n,e+5+a*.35,1.2,!0);else if(o==="ramp"){let c=Math.min(s.floor(n-1,e),s.floor(n+1,e))-.03;s.ramps.push({x:n,s:e,y:c});let h=this.put("ramp",n,e+2.1);h.y=c,h.ramp=1;for(let u=0;u<4;u++)this.gift(n,e+4.2+a*(.28+u*.16),2+.5*Math.sin((u+.5)/4*Math.PI),!0)}else if(o==="fence"){let c=t.int(1,3);for(let h=-c;h<=c;h++)Math.abs(n+h*2.72)<l.W-1&&this.put("fence",n+h*2.72,e,{rot:t.range(-.05,.05)})}else if(o==="giftrow")for(let c=-2;c<=2;c++)Math.abs(n+c*1.45)<l.W-1&&this.put("giftobs",n+c*1.45,e+t.range(-.3,.3),{rot:t.range(-.4,.4),tint:1});else if(o==="stumps")for(let c=-1;c<=1;c++)this.put("stump",n+c*1.9,e+t.range(-.5,.5),{rot:t.range(0,6)});else{this.put("log",n+t.range(-.4,.4),e,{rot:t.range(-.12,.12)});let c=n+3.6*t.sign();t()<.5&&Math.abs(c)<l.W-2&&this.put("log",c,e+t.range(-.5,.5),{rot:t.range(-.2,.2)})}}lift(e,t){for(let i of this.chunks.values())for(let n of i.obj)!n.ramp&&n.s>e-1&&n.s<t&&(n.y=this.t.height(n.x,n.s))}rolling(e){let t=this.r,i=this.st(e);if(t()>Ls[i].balls+this.hard(e)*.15)return;let n=46,s=this.t.shape(e).W-1.6;for(let a=0;a<8;a++){let o=t.range(-s,s),l=t.range(.85,1.35);if(this.near(o,e-2,e+n+4)>l+2.4&&!this.balls.some(c=>Math.abs(c.x-o)<l+c.R+.6&&Math.abs(c.s0-e)<60)){this.balls.push({x:o,s0:e,s1:e+n,R:l,s:e,a:0,on:0,v:t.range(.42,.55),id:this.balls.length+e});return}}}row(e){let t=this.r,i=this.st(e),n=Ls[i].set,s=this.hard(e),a=this.t.shape(e).W;if(this.gateAt(e))return;let o=(this.jumps||[]).some(u=>e>u.s0&&e<u.s1),l=Ke(4.3,3.4,s),c=Ke(1.95,1.3,s)+(o?.7:0),h=-a+t.range(.6,2.4);if(!(this.t.features.some(u=>u.type==="crack"&&e>u.s-3&&e<u.s+u.len+2.5)||this.t.features.some(u=>u.type==="drop"&&Math.abs(e-u.s)<2.5)))for(;h<a-.6;){let u=t()*n.reduce((p,m)=>p+m[1],0),d=n[0][0];for(let[p,m]of n)if((u-=m)<=0){d=p;break}this.group(d,h,e+t.range(-1.6,1.6),c,a),h+=l*t.range(.72,1.35)}}ok(e,t,i,n,s=1){let a=qd[e],o=(a.b||a.r)*s;if(this.near(t,i-a.r-1,i+a.r+1)<o+n)return!1;for(let l of this.balls)if(Math.abs(l.x-t)<l.R+o+.3&&i>l.s0-3&&i<l.s1+4)return!1;for(let l of this.t.ramps)if(Math.abs(l.x-t)<1.6+o&&i>l.s-5&&i<l.s+6)return!1;for(let l of this.t.features)if(l.type==="crack"?i>l.s-1.6&&i<l.s+l.len+1.6:Math.abs(i-l.s)<1.6)return!1;for(let l of[this.chunks.get(Math.floor(i/st)),this.chunks.get(Math.floor(i/st)-1),this.chunks.get(Math.floor(i/st)+1)])if(l){for(let c of l.obj)if(c.r&&(c.x-t)**2+(c.s-i)**2<((c.b||c.r)+o+.5)**2)return!1}return!0}group(e,t,i,n,s){let a=this.r,o=(l,c=0,h=0,u={})=>{let d=u.sc||a.range(.88,1.12);return Math.abs(t+c)>s-.2||!this.ok(l,t+c,i+h,n,d)?null:this.put(l,t+c,i+h,{rot:a.range(0,6.28),tint:a.range(.9,1.06),...u,sc:d})};switch(e){case"snowman":{let l=a.pick(["snowman1","snowman2"]);o(l,0,0,{rot:a.range(-.6,.6),sc:a.range(.85,1.25)})&&a()<.45&&o(a.pick(["snowman1","snowman2"]),a.sign()*a.range(1.6,2.2),a.range(-.8,.8),{rot:a.range(-.6,.6),sc:a.range(.55,.75)});break}case"pines":{let l=a.pick(Is);o(l,0,0,{sc:a.range(.75,1.15)})&&a()<.35&&o(a.pick(["pine4","pine5"]),a.sign()*2.3,a.range(-1,1),{sc:a.range(.55,.8)});break}case"dead":o(a.pick(Yd),0,0,{sc:a.range(.85,1.2)}),a()<.25&&o("stump",a.sign()*1.7,a.range(-1,1));break;case"birch":o(a.pick(Nh)),a()<.5&&o(a.pick(Nh),a.sign()*1.4,a.range(-1.2,1.2));break;case"rock":o(a.pick(Dh),0,0,{sc:a.range(.8,1.25)});break;case"spire":o("rock1",0,0,{sc:a.range(1.1,2.1)});break;case"cabin":Math.abs(t)>s*.35&&o(a.pick(["cabin1","cabin3"]),0,0,{rot:(t>0?-1:1)*a.range(.2,.9),sc:1});break;case"cane":{let l=a.pick(["cane1","cane2"]);o(l,0,0,{rot:a.range(-.5,.5),sc:a.range(.9,1.2)}),a()<.5&&o(l,1.6,0,{rot:Math.PI+a.range(-.3,.3)});break}case"xtree":o(a.pick(["xtree1","xtree2","xtree1"]),0,0,{sc:a.range(.8,1.15)});break;case"fences":for(let l of[0,2.72])o("fence",l,0,{rot:a.range(-.06,.06),sc:1});break;case"nutcracker":case"ginger":case"reindeer":case"bench":case"giftobs":o(e,0,0,{rot:a.range(-.6,.6)});break;case"lantern":o("lantern",0,0,{sc:1});break;default:o(e)}}gifts(e){let t=this.r,i=this.px(e),n=t.int(1,3);if(!(this.t.features.some(s=>e>s.s-6&&e<s.s+10)||this.t.ramps.some(s=>e>s.s-4&&e<s.s+22)))for(let s=0;s<n;s++){let a=e+s*2.6;this.gift(this.px(a)+(n===1?t.range(-.7,.7):0),a)}}side(e,t){let i=this.r,n=this.st(e),s=this.t.shape(e),a=Ls[n].side,o=i.pick(a),l=s.W+2.6+s.H*.18;if(e<8&&t<0&&e>-28)return;let c={solid:!1,rot:i.range(0,6.28),tint:i.range(.86,1.04)},h=t*(l+i.range(0,5));if(!(this.gateAt(e)&&Math.abs(h)<12)){if(o==="cabinSide")if(e-(this.lastCab?.[t]??-99)<11)this.put(i.pick(Is),t*(l+i.range(4,11)),e,{...c,sc:i.range(.8,1.2)});else{this.lastCab=this.lastCab||{},this.lastCab[t]=e;let u=i.pick(["cabin1","cabin2","cabin2","cabin3"]);this.put(u,t*(s.W+4.8+i.range(0,2)),e,{...c,rot:-t*i.range(1,1.55),dy:-.25}),(n==="festive"||i()<.5)&&this.put("lantern",t*(s.W+1.3),e+5,c)}else if(o==="cabin3")i()<.3?this.put("cabin3",t*(l+5),e,{...c,rot:-t*1.2,dy:-.2}):this.put(i.pick(Is),h,e,{...c,sc:i.range(.8,1.3)});else if(o==="snowmanBig")this.put(i.pick(["snowman1","snowman2"]),t*(l+.5),e,{...c,rot:-t*.7,sc:i.range(1.1,1.6)});else if(o==="rockBig")this.put(i.pick(Dh),h,e,{...c,sc:i.range(1.6,2.6),dy:-.4});else if(o==="rock")this.put(i.pick(Dh),h,e,{...c,sc:i.range(1,1.7),dy:-.2});else{let u={pines:Is,dead:Yd,birch:Nh,xtree:["xtree1","xtree2","xtree3"],bush:["bush"]}[o]||Is;this.put(i.pick(u),h,e,{...c,sc:i.range(.8,1.35)}),i()<.6&&this.put(i.pick(u),t*(l+i.range(5,14)),e+i.range(-1.5,1.5),{...c,sc:i.range(.9,1.5)})}if(i()<.35&&this.put(i.pick(["snowpile","snowheap"]),t*(s.W+i.range(-.4,.8)),e+i.range(-2,2),{...c,sc:i.range(.7,1.2),dy:-.06}),n==="festive"&&Math.floor(e/6)!==Math.floor((this.lastL?.[t]??-99)/6)){this.lastL=this.lastL||{},this.lastL[t]=e;let u=Math.floor(e/6)*6+3;if(u>e-6&&!this.gateAt(u)){this.put("pole",t*(s.W+.5),u-3,{solid:!1});let d=this.put("lights",t*(s.W+.5),u,{solid:!1,rot:Math.PI/2});d.y=Math.max(this.t.height(t*(s.W+.5),u-3),0+d.y)+4.5}}}}},Zd=r=>Math.max(0,Math.floor((r-Pi-6)/Vd)+1);var Ii=()=>({value:new T(1,1,1)}),xi=r=>({value:r}),Me={uSun:{value:new T(...vi).normalize()},uSunC:Ii(),uSky:Ii(),uGnd:Ii(),uFog:Ii(),uHaze:xi(.007),uGlow:xi(1),uTime:xi(0),uSnow:{value:null},uRock:{value:null},uNoise:{value:null},uShadow:{value:null},uTop:Ii(),uMid:Ii(),uMount:Ii(),uStars:xi(0),uAurora:xi(0),uCloud:xi(0),uSunK:xi(1),uUp:Ii(),uDark:Ii(),uDarkG:Ii(),uDet:{value:null},uDetHi:{value:null},uRockLo:{value:null}},Pr=(...r)=>Object.fromEntries(r.map(e=>[e,Me[e]])),go="float fogOf(float d){ float q=d*uHaze; return 1.-exp(-q*q*1.6); }",fn="vec3 tone(vec3 c){ c=max(c,0.); c=c*(1.+c*.12)/(1.+c*.28); return pow(c,vec3(1./2.2)); }";function Gi(r={}){let e={...Pr("uSun","uSunC","uSky","uGnd","uFog","uHaze","uGlow","uTime"),uTint:{value:new T(1,1,1)},uHue:xi(0)};return r.far&&(e.uBox={value:new it},e.uRot=xi(0)),new Ze({uniforms:e,defines:{...r.far?{FAR:1}:{},...r.hue?{HUE:1}:{}},vertexShader:`attribute vec4 color; uniform vec3 uSun,uSunC,uSky,uGnd,uFog,uTint; uniform float uHaze,uGlow,uTime,uHue; uniform vec4 uBox; uniform float uRot; varying vec3 vC; ${go} ${fn}
      vec3 hue(vec3 c,float a){ vec3 k=vec3(.57735); float s=sin(a),q=cos(a); return c*q+cross(k,c)*s+k*dot(k,c)*(1.-q); }
      void main(){ vec3 tint=uTint;
      #ifdef FAR
        float cr=cos(uRot),sr=sin(uRot); mat3 T=mat3(cr,0.,-sr,0.,1.,0.,sr,0.,cr); vec4 w=vec4(T*position*uBox.x,1.); vec3 n=T*normal,v=vec3(0.,0.,1.);
      #else
        mat4 M=modelMatrix;
        #ifdef USE_INSTANCING
          M=M*instanceMatrix;
        #endif
        #ifdef USE_INSTANCING_COLOR
          tint*=instanceColor;
        #endif
        vec4 w=M*vec4(position,1.); vec3 n=normalize(mat3(M)*normal); vec3 v=cameraPosition-w.xyz; float dc=length(v); v/=dc;
      #endif
      vec3 c=color.rgb;
      #ifdef HUE
        if(uHue!=0.) c=clamp(hue(c,uHue+position.z*2.),0.,1.);
      #endif
      c=pow(c,vec3(2.2))*tint;
      float d=dot(n,uSun),k=max(0.,(d+.22)/1.22); vec3 amb=mix(uGnd,uSky,n.y*.5+.5); float r=1.-max(dot(n,v),0.); r*=r*r;
      vec3 l=c*(amb+uSunC*k*k*(1.6-.6*k))+uSky*r*.10*(.4+c); if(color.a<.99){ float tw=.82+.18*sin(uTime*3.+w.x*2.1+w.z*1.3); l=mix(l,c*(uGlow*tw+.35),1.-color.a); }
      #ifdef FAR
        vC=tone(l); gl_Position=vec4(w.x/uBox.y,w.y/uBox.z*2.-1.,-w.z*.05,1.);
      #else
        vC=tone(mix(l,uFog,fogOf(dc))); gl_Position=projectionMatrix*viewMatrix*w;
      #endif
      }`,fragmentShader:"precision mediump float; varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.); }"})}function vo({hi:r,kind:e="snow",own:t}){let i={[e.toUpperCase()]:1};return r&&(i.HI=1),t&&(i.MAP=1),new Ze({defines:i,uniforms:{...Pr("uSun","uSunC","uSky","uGnd","uFog","uHaze","uNoise","uDarkG"),uDet:r?Me.uDetHi:Me.uDet,uRock:r?Me.uRock:Me.uRockLo,...t||{}},vertexShader:`attribute vec4 color; varying vec4 vT; uniform float uHaze,uS0; uniform vec3 uSun,uSunC,uSky,uGnd,uFog;
      #ifdef ICE
        varying vec4 vK; varying vec3 vN,vP; varying vec3 vF;
      #else
        varying vec4 vC,vS;
      #endif
      #ifdef ROCK
        varying vec3 vR0,vR1,vRs; varying vec4 vQ;
      #endif
      ${go} ${fn} void main(){ vec4 w=modelMatrix*vec4(position,1.); float d=distance(cameraPosition,w.xyz),F=fogOf(d),near=1.-smoothstep(12.,60.,d); vT=vec4(w.xz*.115,w.x*.025+.5,(-w.z-uS0)*.025);
      #ifdef ICE
        vP=w.xyz; vN=normal; vK=color; vF=vec3(F,(.9*near+.25)*.25,(1.-F)*(1.-F));
      #else
        vec3 alb=vec3(.80,.865,.95); float g=color.g*(.55+.45*color.b),kv=dot(normal,uSun)*1.12-.06,k=max(0.,kv)*g; vec3 L=mix(uGnd,uSky,normal.y*.5+.5)*color.b+uSunC*k+uSky*(1.-color.b)*.10; vec3 c=tone(mix(alb*L,uFog,F)); vC=vec4(c,(1.-F)*(1.-F)); vS=vec4((tone(mix(alb*(L+uSunC*g*.1344),uFog,F))-c)/.12,(.9*near+.25)*.25);
      #endif
      #ifdef ROCK
        vec3 r0=vec3(.085,.10,.15),r1=vec3(.30,.335,.43),rm=vec3(.20,.225,.30); vR0=tone(mix(r0*L,uFog,F)); vR1=tone(mix(r1*L,uFog,F)); vRs=(tone(mix(rm*(L+uSunC*g*.3),uFog,F))-tone(mix(rm*L,uFog,F)))/.3; vQ=vec4(w.z*.09+w.x*.05,w.y*.11+w.x*.03,clamp((1.-smoothstep(.62,.80,normal.y+.03))*color.r*1.5,0.,1.),kv);  vS.a=normal.y;
      #endif
      gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`precision highp float; varying vec4 vT; uniform vec3 uSun,uSunC,uSky,uGnd,uFog,uDarkG; uniform sampler2D uDet,uRock,uNoise,uLm;
      #ifdef ICE
        varying vec4 vK; varying vec3 vN,vP; varying vec3 vF;
      #else
        varying vec4 vC,vS;
      #endif
      #ifdef ROCK
        varying vec3 vR0,vR1,vRs; varying vec4 vQ;
      #endif
      ${fn}
      void main(){
      #ifdef MAP
        vec2 lm=texture2D(uLm,vT.zw).rg; float broad=(lm.g-.502)*.25;
      #else
        vec2 lm=vec2(0.); float broad=0.;
      #endif
      #ifdef ICE
        vec3 n=normalize(vN),p=vP,alb=vec3(.80,.865,.95),s=texture2D(uDet,vT.xy).rgb; broad+=(s.r-.502)*vF.y;
        float steep=1.-smoothstep(.62,.80,vN.y+(s.z-.5)*.25),rk=clamp(steep*vK.r*1.5,0.,1.);
        if(rk>.01){ vec2 q=vec2(p.z*.09+p.x*.05,p.y*.11+p.x*.03); vec3 r=texture2D(uRock,q).rgb; float ledge=smoothstep(.50,.72,r.z+vN.y*.55-.12+(s.z-.5)*.2); rk*=1.-ledge*.9; vec3 rc=mix(vec3(.085,.10,.15),vec3(.30,.335,.43),r.z); alb=mix(alb,rc,rk); n=normalize(n+vec3(0.,(r.y-.5),(r.x-.5))*1.5*rk); broad*=1.-rk; }
        float dep=smoothstep(.0,.025,vK.a),k=max(0.,(dot(n,uSun)+broad)*1.12-.06)*vK.g; vec3 amb=mix(uGnd,uSky,n.y*.5+.5); vec3 c=alb*(amb*vK.b+uSunC*k*(.55+.45*vK.b)+uSky*(1.-vK.b)*.10);
        if(dep>0.){ vec3 ice=mix(vec3(.02,.24,.52),vec3(.004,.02,.07),smoothstep(.02,.34,vK.a+(s.z-.5)*.05)); c=mix(c,ice*(uSky*1.3+uSunC*.35)+ice*.12,dep); }
        c=tone(mix(c,uFog,vF.x)); float dk=vF.z;
      #else
        float dk=vC.a;
        #ifdef ROCK
          vec3 c=vC.rgb+vS.rgb*broad; if(vQ.z>.01){ vec3 r=texture2D(uRock,vQ.xy).rgb; float ledge=smoothstep(.50,.72,r.z+vS.a*.55-.096),bump=max(-max(vQ.w,0.),((r.y-.5)*uSun.y+(r.x-.5)*uSun.z)*1.68+min(vQ.w,0.)); c=mix(c,mix(vR0,vR1,r.z)+vRs*bump,vQ.z*(1.-ledge*.9)); }
        #else
          #if defined(MAP) && !defined(HI)
            vec3 c=vC.rgb+vS.rgb*broad;
          #else
            vec3 c=vC.rgb+vS.rgb*(broad+(texture2D(uDet,vT.xy).r-.502)*vS.a);
          #endif
          #ifdef HI
            float near=vS.a*4.44-.278; if(near>.04){ vec2 q=vT.xy; float sp=texture2D(uNoise,q*5.30).r; if(sp>.86) c+=vS.rgb*smoothstep(.86,.93,sp*texture2D(uNoise,q*4.09+cameraPosition.xz*.021+.13).r)*near*1.3; }
          #endif
        #endif
      #endif
        gl_FragColor=vec4(mix(c,uDarkG,lm.r*dk),1.); }`})}function Ir(r,e){return new Ze({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{...Pr("uFog","uHaze","uDark"),uMap:{value:r},uK:xi(e==="track"?.5:.72)},vertexShader:`attribute float aK; varying vec2 vU; varying float vF,vA; uniform float uHaze; ${go} void main(){ vec4 w=modelMatrix*vec4(position,1.); vU=uv; vA=aK; vF=fogOf(distance(cameraPosition,w.xyz)); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:"precision mediump float; varying vec2 vU; varying float vF,vA; uniform sampler2D uMap; uniform vec3 uDark; uniform float uK; void main(){ float a=texture2D(uMap,vU).r*uK*vA*(1.-vF)*(1.-vF); if(a<.01) discard; gl_FragColor=vec4(pow(uDark,vec3(1./2.2)),a); }"})}var Lr=2.27,Cr=-.25,dn=.72,pn=.82,Ng=`vec2 wrap(vec3 w){ float e=atan(w.y,length(w.xz)); return vec2(atan(w.x,-w.z)/${(Lr*2).toFixed(3)}+.5, e<${dn}?(e-(${Cr}))/${(dn-Cr).toFixed(3)}*${pn}:${pn}+(e-${dn})/${(Math.PI/2-dn).toFixed(4)}*${(1-pn).toFixed(3)}); }`,Kd="uniform vec2 uTile; vec4 place(vec2 q,float z){ return vec4((q.x-uTile.x)/uTile.y*2.-1.,q.y*2.-1.,z,1.); }";function Jd(r){return new Ze({side:Hi,depthWrite:!1,depthTest:!1,uniforms:{uTile:r,...Pr("uTop","uMid","uFog","uSunC","uTime","uStars","uAurora","uCloud","uNoise","uUp","uSunK")},vertexShader:`varying vec3 vD; ${Kd} void main(){ vD=position; gl_Position=place(uv,0.); }`,fragmentShader:`precision highp float; varying vec3 vD; uniform vec3 uTop,uMid,uFog,uSunC,uUp; uniform float uTime,uStars,uAurora,uCloud,uSunK; uniform sampler2D uNoise; ${fn}
      float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec2 o=(i+f+.5)/256.; return texture2D(uNoise,o).r; } float fb(vec2 p){ return ns(p)*.5+ns(p*2.1+3.)*.28+ns(p*4.3+9.)*.15+ns(p*8.7)*.07; }
      void main(){ vec3 d=normalize(vD); float h=dot(d,uUp); vec3 c=mix(uFog,uMid,smoothstep(-.02,.20,h)); c=mix(c,uTop,smoothstep(.12,.72,h)); vec3 sd=normalize(vec3(.42,.22,-.88)); float s=max(dot(d,sd),0.); c+=uSunC*(pow(s,9.)*.22+pow(s,90.)*.45)*(1.-uStars*.75); 
      vec2 p=d.xz/(max(h,.0)+.22); if(uCloud>.01){ float q=fb(p*2.6+vec2(uTime*.012,0.)); float a=smoothstep(.50,.78,q)*smoothstep(.02,.22,h)*uCloud; float e=smoothstep(.5,.95,fb(p*2.6+vec2(uTime*.012,0.)+sd.xz*.14)); c=mix(c,mix(uMid*.72+.22,uSunC*.55+.52,1.-e),a*.75); }
      if(uStars>.01){ vec2 g=d.xz/(abs(h)+.35)*46.; vec2 i=floor(g),f=fract(g)-.5; float r=texture2D(uNoise,(i+.5)/256.).r,r2=texture2D(uNoise,(i+97.5)/256.).r; float tw=.6+.4*sin(uTime*2.+r*60.); c+=vec3(.9,.95,1.)*smoothstep(.16,.0,length(f-(vec2(r2,r)-.5)*.6))*step(.80,r)*tw*uStars*smoothstep(.03,.3,h)*(.4+r2); 
        vec3 md=normalize(vec3(.34,.34,-.88)); float m=dot(d,md); c=mix(c,vec3(1.,.98,.9),smoothstep(.9983,.9988,m)*step(.9,uStars)*step(uAurora,.5)); c+=vec3(.35,.42,.6)*pow(max(m,0.),160.)*smoothstep(.6,1.,uStars)*(1.-uAurora)*.6; }
      if(uAurora>.01&&h>.0){ vec3 a=vec3(0.); for(int i=0;i<3;i++){ float fi=float(i); vec2 q=d.xz/(h+.30); float w=q.x*1.3+fi*.9+ns(vec2(q.x*2.2+uTime*.05*(1.+fi*.4),fi*7.))*1.5; float band=abs(q.y+1.25+fi*.42+sin(w*2.)*.20+ns(vec2(q.x*5.+uTime*.10,fi*3.))*.35); float ray=.55+.45*ns(vec2(q.x*26.+uTime*.35,fi*11.)); a+=mix(vec3(.10,1.,.55),vec3(.50,.28,.98),smoothstep(.0,.42,band+h*.35))*exp(-band*7.)*ray*(.85-fi*.18); } c+=a*uAurora*smoothstep(.0,.16,h)*1.15; }
      gl_FragColor=vec4(tone(c),1.); }`})}function $d(r){return new Ze({side:Hi,uniforms:{uTile:r,...Pr("uSunC","uSky","uFog","uMount","uSun","uMid")},vertexShader:`attribute vec4 color; varying vec4 vK; varying vec3 vN; ${Kd} ${Ng} void main(){ vK=color; vN=normalize(mat3(modelMatrix)*normal); vec3 w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=place(wrap(w),length(w)*.002-1.); }`,fragmentShader:`precision mediump float; varying vec4 vK; varying vec3 vN; uniform vec3 uSunC,uSky,uFog,uMount,uSun,uMid; ${fn}
      void main(){ vec3 sd=normalize(vec3(.75,.55,.25)); float k=max(0.,dot(normalize(vN),sd)*.72+.16); vec3 a=mix(uMount*uMount*.8,vec3(.86,.91,1.),vK.r); vec3 c=a*(uSky*1.05+uSunC*k*1.05); c=mix(c,mix(uFog,uMid,.35),vK.g); c=mix(c,uFog,clamp(vK.b*1.15,0.,1.)); gl_FragColor=vec4(tone(c),1.); }`})}function Qd(){return new Ze({side:Hi,depthWrite:!1,uniforms:{uA:{value:null},uB:{value:null},uMix:xi(0)},vertexShader:"varying vec2 vU; void main(){ vU=uv; vec4 p=projectionMatrix*viewMatrix*vec4(position*400.+cameraPosition,1.); p.z=p.w*.99999; gl_Position=p; }",fragmentShader:"precision highp float; varying vec2 vU; uniform sampler2D uA,uB; uniform float uMix; void main(){ vec3 c=texture2D(uA,vU).rgb; if(uMix>.002) c=mix(c,texture2D(uB,vU).rgb,uMix); gl_FragColor=vec4(c,1.); }"})}function ep(r){return new Ze({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:xh,blendSrc:ro,blendDst:ps,uniforms:{...Pr("uFog","uHaze"),uMap:{value:r}},vertexShader:`attribute vec4 aP,aR; uniform vec3 uFog; uniform float uHaze; varying vec2 vU; varying vec4 vC; ${go} ${fn} void main(){ vec3 r=aP.xyz-cameraPosition; float d=length(r); vec2 q=normalize(vec2(-r.z,r.x)); vec3 w=aP.xyz+vec3(q.x,0.,q.y)*position.x*aP.w*aR.z+vec3(0.,position.y*aP.w,0.); vU=aR.xy+uv*vec2(${(1/12).toFixed(6)},${(1/6).toFixed(6)}); float F=fogOf(d); vec3 g=tone(uFog); vC=vec4(g*g*F,(1.-F)*aR.w); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:"precision mediump float; varying vec2 vU; varying vec4 vC; uniform sampler2D uMap; void main(){ vec4 c=texture2D(uMap,vU); if(c.a<.02) discard; gl_FragColor=vec4(sqrt(c.rgb*c.rgb*vC.a+vC.rgb*c.a*c.a),c.a); }"})}function tp(){return new Ze({depthTest:!1,depthWrite:!1,uniforms:{uMap:{value:null}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"precision highp float; varying vec2 vU; uniform sampler2D uMap; void main(){ gl_FragColor=vec4(texture2D(uMap,vU).rgb,1.); }"})}function ip(){return new Ze({depthTest:!1,depthWrite:!1,uniforms:{uMap:{value:null},uPx:{value:new re}},vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; uniform sampler2D uMap; uniform vec2 uPx; float lu(ivec2 p){ return dot(texelFetch(uMap,p,0).rgb,vec3(.30,.59,.11)); }
    void main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec3 m=texelFetch(uMap,p,0).rgb; float M=dot(m,vec3(.30,.59,.11)),a=lu(p+ivec2(-1,1)),b=lu(p+ivec2(1,1)),c=lu(p+ivec2(-1,-1)),d=lu(p+ivec2(1,-1)); float lo=min(M,min(min(a,b),min(c,d))),hi=max(M,max(max(a,b),max(c,d)));
      if(hi-lo>max(.05,hi*.10)){ vec2 e=vec2((c+d)-(a+b),(a+c)-(b+d)); float k=1./(min(abs(e.x),abs(e.y))+max((a+b+c+d)*.03125,.0078)); e=clamp(e*k,-8.,8.)*uPx; vec2 q=gl_FragCoord.xy*uPx; vec3 A=.5*(texture2D(uMap,q-e/6.).rgb+texture2D(uMap,q+e/6.).rgb),B=A*.5+.25*(texture2D(uMap,q-e*.5).rgb+texture2D(uMap,q+e*.5).rgb); float l=dot(B,vec3(.30,.59,.11)); m=l<lo||l>hi?A:B; }
      gl_FragColor=vec4(m,1.); }`})}function np(r,e,t,i){return new Ze({depthTest:!1,depthWrite:!1,uniforms:{uSnow:{value:r},uS0:e,uDet:Me.uDet,uGrain:{value:0}},vertexShader:"varying vec2 vP; uniform float uS0; void main(){ vP=vec2(position.x*20.,-(uS0+(position.y+1.)*20.)); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 vP; uniform sampler2D uSnow,uDet; uniform float uGrain; void main(){ vec2 s=texture2D(uSnow,vP.yx*.031+.37).rg-.5; float e=smoothstep(20.,18.,abs(vP.x)),g=(texture2D(uDet,vP*.115).r-.502)*.25*uGrain; gl_FragColor=vec4(0.,.502+((s.x*${t.toFixed(4)}-s.y*${i.toFixed(4)})*1.1+g)*4.*e,0.,1.); }`})}function Oh(r,e,t){return new Ze({side:Hi,depthTest:!1,depthWrite:!1,transparent:!0,blending:xh,blendSrc:ro,blendDst:_h,uniforms:{uMap:{value:r},uK:{value:e},uS0:t},vertexShader:"attribute float aK; varying vec2 vU; varying float vA; uniform float uS0; void main(){ vU=uv; vA=aK; gl_Position=vec4(position.x*.05,(position.y-uS0)*.05-1.,0.,1.); }",fragmentShader:"precision mediump float; varying vec2 vU; varying float vA; uniform sampler2D uMap; uniform float uK; void main(){ gl_FragColor=vec4(texture2D(uMap,vU).r*uK*vA,0.,0.,0.); }"})}var bo=new ii(2,2),Dr=new cn,[Fh,rp,Bh]=vi,Ds=(r,e,t={})=>new fi(r,e,{depthBuffer:!1,colorSpace:ei,generateMipmaps:!1,minFilter:Nt,magFilter:Nt,...t}),Ns=r=>{let e=new Ci;return r.frustumCulled=!1,e.add(r),e};function xo(r,e,t){let i=r.autoClear,n=r.getRenderTarget();r.autoClear=!1,r.setRenderTarget(e),t(),r.setRenderTarget(n),r.autoClear=i}var sp=(r,e)=>{let t=(r-.5)*2*Lr,i=e<pn?Cr+e/pn*(dn-Cr):dn+(e-pn)/(1-pn)*(Math.PI/2-dn),n=Math.cos(i);return[Math.sin(t)*n,Math.sin(i),-Math.cos(t)*n]};function ap(r){let e=[],t=[],i=[],n=[],s=[];for(let u=0;u<=44;u++)n.push(u/44);for(let u=0;u<=14;u++)s.push(u/14);let l=r?(Math.PI-Lr)/(2*Lr):0;r&&(n.unshift(-l,-l/2),n.push(1+l/2,1+l),s.unshift(-1.2,-.4));for(let u of s)for(let d of n){let p=u<0?sp(d,0):sp(d,u);if(u<0){let m=Cr+u,g=Math.cos(m),f=(d-.5)*2*Lr;p[0]=Math.sin(f)*g,p[1]=Math.sin(m),p[2]=-Math.cos(f)*g}e.push(...p),t.push(d<0?-d:d>1?2-d:d,Math.max(0,u))}let c=n.length;for(let u=0;u<s.length-1;u++)for(let d=0;d<c-1;d++){let p=u*c+d;i.push(p,p+1,p+c,p+1,p+c+1,p+c)}let h=new Be;return h.setAttribute("position",new pe(e,3)),h.setAttribute("uv",new pe(t,2)),h.setIndex(i),h}function Og(r){let e=r.attributes.position,t=r.attributes.color,i=r.attributes.normal,n=[],s=[],a=[];for(let l=0;l<e.count;l+=3){let c=(e.getX(l)+e.getX(l+1)+e.getX(l+2))/3,h=(e.getZ(l)+e.getZ(l+1)+e.getZ(l+2))/3;if(!(Math.abs(Math.atan2(c,-h))>2.6))for(let u=l;u<l+3;u++)n.push(e.getX(u),e.getY(u),e.getZ(u)),a.push(i.getX(u),i.getY(u),i.getZ(u)),s.push(t.array[u*4],t.array[u*4+1],t.array[u*4+2],255)}let o=new Be;return o.setAttribute("position",new pe(n,3)),o.setAttribute("normal",new pe(a,3)),o.setAttribute("color",new je(new Uint8Array(s),4,!0)),o}var mn=128,Nr=class{constructor(e,t){this.R=e,this.tile={value:new re(0,1)},this.w=0;let i=this.scene=new Ci,n=new Ae(ap(!1),Jd(this.tile));n.frustumCulled=!1,n.renderOrder=-1,i.add(n),this.back=new Ht;let s=$d(this.tile);t.forEach((a,o)=>{let l=new Ae(Og(a),s);l.renderOrder=o,l.frustumCulled=!1,this.back.add(l)}),i.add(this.back),this.blit=tp(),this.copy=Ns(new Ae(bo,this.blit)),this.mat=Qd(),this.mesh=new Ae(ap(!0),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.n=-1,this.fade=0,this.sig=null}size(e,t){if(e!==this.w){this.w=e,this.h=t;for(let i of this.rt||[])i.dispose();this.small?.dispose(),this.rt=[0,1,2].map(()=>Ds(e,t)),this.small=Ds(mn,t,{depthBuffer:!0,samples:4}),this.tiles=Math.ceil(e/mn),this.sig=null}}paint(e,t){this.tile.value.set(e*mn/this.w,mn/this.w);let i=this.R;xo(i,this.small,()=>{i.clear(),i.render(this.scene,Dr)}),this.blit.uniforms.uMap.value=this.small.texture,t.viewport.set(e*mn,0,mn,this.h),t.scissor.set(e*mn,0,mn,this.h),t.scissorTest=!0,xo(i,t,()=>i.render(this.copy,Dr))}now(){let e=Me.uTime.value;for(let i=0;i<this.tiles;i++)this.paint(i,this.rt[0]);Me.uTime.value=e;let t=this.mat.uniforms;t.uA.value=t.uB.value=this.rt[0].texture,t.uMix.value=0,this.n=-1,this.fade=0,this.fast=!1}step(e,t,i,n,s){let a=this.mat.uniforms,o=Me.uTime.value;if(this.sig===null){this.sig=n(t),this.now();return}let l=n(t+i*2.6)!==this.sig,c=l||this.fast?1.2:6;if(this.fade>0&&(this.fade=Math.max(0,this.fade-e/this.fadeT),a.uMix.value=1-this.fade,this.fade||(a.uA.value=a.uB.value,a.uMix.value=0)),this.n<0){if(this.fast=l,!l&&!s)return;this.n=0,this.acc=0,this.to=this.rt.find(h=>h.texture!==a.uA.value&&h.texture!==a.uB.value),this.from=t+(l?i*2.4:0),this.bt=o+c*2}if(this.n<this.tiles){this.acc=Math.min(3,this.acc+e/c*this.tiles);let h=Math.floor(this.acc);if(!h)return;this.acc-=h;let u=n(this.from);for(Me.uTime.value=this.bt;h--&&this.n<this.tiles;)this.paint(this.n++,this.to);Me.uTime.value=o,this.n===this.tiles&&(this.next=u)}this.n>=this.tiles&&!this.fade&&(a.uB.value=this.to.texture,this.fade=1,this.fadeT=c,a.uMix.value=0,this.sig=this.next,this.n=-1)}},_o=class{constructor(e,t,i){this.R=e,this.soft=i,this.free=[];let n={value:0};this.s0=n;let s=this.mat=np(t.snow,n,Fh/Math.hypot(Fh,rp,Bh),Bh/Math.hypot(Fh,rp,Bh));this.base=Ns(new Ae(bo,s)),this.shade=Oh(t.shadows,.72,n),this.track=Oh(t.track,.5,n)}take(e){let t=this.free.findIndex(n=>n.px===e);if(t>=0)return this.free.splice(t,1)[0];for(;this.free.length;)this.free.pop().rt.dispose();let i=Ds(e,e,{format:ao,generateMipmaps:!0,minFilter:this.soft||e<1e3?Ri:Bi,anisotropy:this.soft||e<1e3?1:4});return{px:e,rt:i,own:{uLm:{value:i.texture},uS0:{value:0}}}}give(e){this.free.push(e)}draw(e,t,i){this.mat.uniforms.uGrain.value=e.px<1e3?1:0,this.s0.value=e.own.uS0.value=t;let n=new Ci,s=[];for(let[a,o]of i)if(a.I.length){let l=new Be;l.setAttribute("position",new pe(a.P,2)),l.setAttribute("uv",new pe(a.V,2)),l.setAttribute("aK",new pe(a.A,1)),l.setIndex(a.I),l.boundingSphere=new Tt;let c=new Ae(l,o);c.frustumCulled=!1,n.add(c),s.push(l)}xo(this.R,e.rt,()=>{let a=this.R;e.rt.texture.generateMipmaps=!s.length,a.render(this.base,Dr),e.rt.texture.generateMipmaps=!0,s.length&&a.render(n,Dr)});for(let a of s)a.dispose()}},Ur=12,op=6,Fg={cabin:[-1.42,-1.12,-.75,-.35,.35,.75,1.12,1.42],pine:[.3,2.4],dead:[.2,1.9],birch:[.4,2.2],xtree:[0],snowman:[-1,-.5,0,.5,1],nutcracker:[0],reindeer:[0,.6],ginger:[0],cane:[0],pole:[0],lantern:[0],fence:[0],bush:[0],giftobs:[0]},yo=class{constructor(e,t,i=700){this.R=e,this.cells={},this.all=[];for(let a in Vt){let o=Fg[a.replace(/\d$/,"")];o&&(this.cells[a]=o.map(l=>{let c=this.all.length,h=Vt[a],u=Math.max(-h.b[0][0],h.b[1][0],-h.b[0][2],h.b[1][2])*1.06,d=h.b[1][1]*1.02,p={n:a,a:l,i:c,w:u,h:d,stamp:-1,use:0};return this.all.push(p),p}))}this.mat=Gi({far:!0}),this.scene=Ns(this.mesh=new Ae(bo,this.mat)),this.cam=new cn,this.stamp=0,this.px=0;let n=new zi;n.setAttribute("position",new pe([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setAttribute("uv",new pe([0,0,1,0,1,1,0,1],2)),n.setIndex([0,1,2,0,2,3]),this.aP=new It(new Float32Array(i*4),4),this.aR=new It(new Float32Array(i*4),4),n.setAttribute("aP",this.aP),n.setAttribute("aR",this.aR),n.instanceCount=0,this.g=n,this.cap=i,this.show=ep(null);let s=new Ae(n,this.show);s.frustumCulled=!1,s.renderOrder=1,t.add(s),this.L=[]}size(e){if(e===this.px)return;this.px=e,this.rt?.dispose();let t=Math.floor(e*2/3);this.cw=t,this.rt=Ds(t*Ur,e*op,{depthBuffer:!0,generateMipmaps:!0,minFilter:e>200?Bi:Ri}),this.show.uniforms.uMap.value=this.rt.texture;for(let i of this.all)i.stamp=-1;this.fresh=!0}spin(e,t){let i=this.cells[e];if(!i)return null;if(i.length===1)return i[0];let n=i[0],s=9;for(let a of i){let o=Math.abs(Math.atan2(Math.sin(t-a.a),Math.cos(t-a.a)));o<s&&(s=o,n=a)}return n}start(){this.L.length=0;for(let e of this.all)e.use=0}add(e,t,i,n,s,a){e.use++,this.L.push([e,t,i,n,s,a])}done(){let e=this.L;e.sort((i,n)=>i[3]-n[3]);let t=Math.min(e.length,this.cap);for(let i=0;i<t;i++){let[n,s,a,o,l,c]=e[e.length-t+i];this.aP.setXYZW(i,s,a,o,n.h*l),this.aR.setXYZW(i,n.i%Ur/Ur,Math.floor(n.i/Ur)/op,n.w/n.h,c)}this.g.instanceCount=t,this.aP.needsUpdate=this.aR.needsUpdate=!0}paint(e){let t=this.R,i=t.getClearColor(new ze),n=t.getClearAlpha();t.setClearColor(0,0),e.forEach((s,a)=>{let o=Vt[s.n],l=s.i%Ur*this.cw,c=Math.floor(s.i/Ur)*this.px,h=this.rt;this.mesh.geometry=o.geo;let u=this.mat.uniforms;u.uBox.value.set(o.s,s.w,s.h,0),u.uRot.value=s.a,h.viewport.set(l,c,this.cw,this.px),h.scissor.set(l,c,this.cw,this.px),h.scissorTest=!0,h.texture.generateMipmaps=a===e.length-1,xo(t,h,()=>{t.clear(),t.render(this.scene,Dr)}),s.stamp=this.stamp}),t.setClearColor(i,n)}step(e,t){e!==this.mark&&(this.mark=e,this.stamp++);let i=this.all.filter(s=>s.use&&s.stamp<0);if(i.length)return this.paint(t?this.all.filter(s=>s.use):i);let n=this.all.filter(s=>s.use&&s.stamp<this.stamp);if(n.length){if(t)return this.paint(n);n.sort((s,a)=>s.stamp-a.stamp),(this.beat=(this.beat||0)+1)%3===0&&this.paint(n.slice(0,2))}}},Mo=class{constructor(e,t){this.R=e,this.soft=t,t&&(this.scene=Ns(new Ae(bo,this.mat=ip())))}late(e){this.soft&&(this.fall=e,this.after=Ns(new Ae(e.geometry,e.material)))}draw(e,t,i,n,s,a){let o=this.R,l=o.domElement,c=this.rt;(!c||c.width!==l.width||c.height!==l.height)&&(c?.dispose(),c=this.rt=Ds(l.width,l.height,{depthBuffer:!0,samples:this.soft?0:4,resolveDepthBuffer:!1}),this.soft||(o.initRenderTarget(c),o.properties.get(c).__webglFramebuffer=null)),c.viewport.set(e,t,i,n),c.scissor.set(e,t,i,n),c.scissorTest=i<l.width||n<l.height,o.setRenderTarget(c);let h=this.fall&&this.fall.parent===s;if(h&&(this.fall.visible=!1),o.render(s,a),h&&(this.fall.visible=!0),o.setRenderTarget(null),this.soft){let u=o.autoClear;o.autoClear=!1,this.mat.uniforms.uMap.value=c.texture,this.mat.uniforms.uPx.value.set(1/l.width,1/l.height),o.render(this.scene,Dr),h&&o.render(this.after,a),o.autoClear=u}}free(){this.rt?.dispose(),this.rt=null}};var kh=.15,lp=r=>r.map(e=>Math.pow(e/255,2.2)),[To,So,Eo]=vi,Or=[.02,.45,1,1.7,2.5,3.5,4.8,6.6,9.4,13.5,20,32],wo=14,ut=Or.length*2+wo+1,cp=null,At={};async function hp(r){cp=await po("models/shadows.json");let e=new no;await Promise.all(["snow.jpg","rock.jpg","noise.png","shadows.png","track.png","halo.png"].map(i=>e.loadAsync(kn("textures/"+i)).then(n=>{n.colorSpace=ei,i!=="shadows.png"&&i!=="halo.png"&&(n.wrapS=n.wrapT=xr),n.anisotropy=4,i==="noise.png"&&(n.minFilter=Nt,n.generateMipmaps=!1),At[i.split(".")[0]]=n,r()}))),Me.uSnow.value=At.snow,Me.uRock.value=At.rock,Me.uNoise.value=At.noise,Me.uDet.value=up(At.snow.image,1);let t=At.rock.clone();t.anisotropy=1,t.minFilter=Ri,t.needsUpdate=!0,Me.uRockLo.value=t}function up(r,e){let i=document.createElement("canvas");i.width=i.height=512;let n=i.getContext("2d",{willReadFrequently:!0});n.drawImage(r,0,0,512,512);let s=n.getImageData(0,0,512,512).data,a=Math.hypot(To,So,Eo),o=new Uint8Array(512*512*4);for(let c=0;c<512*512;c++){let h=(511-Math.floor(c/512))*512+c%512,u=((s[h*4]/255-.5)*To-(s[h*4+1]/255-.5)*Eo)/a;o[c*4]=Math.max(0,Math.min(255,128+u*4*255)),o[c*4+1]=128,o[c*4+2]=s[h*4+2],o[c*4+3]=255}let l=new _s(o,512,512);return l.wrapS=l.wrapT=xr,l.magFilter=Nt,l.minFilter=e>1?Ri:yh,l.generateMipmaps=!0,l.anisotropy=e,l.needsUpdate=!0,l}function zh(r,e,t){let i=l=>{let c=lp(r[l]),h=lp(e[l]);return[0,1,2].map(u=>Ke(c[u],h[u],t))},n=l=>Ke(r[l],e[l],t),s=(l,c,h=1)=>l.value.set(c[0]*h,c[1]*h,c[2]*h);s(Me.uTop,i("top")),s(Me.uMid,i("mid")),s(Me.uFog,i("fog")),s(Me.uSunC,i("sun"),n("sunK")*1.12),s(Me.uSky,i("sky"),n("skyK")*1.5),s(Me.uGnd,i("gnd"),n("skyK")*.95),s(Me.uMount,i("mount"));let a=i("sky"),o=i("gnd");Me.uDark.value.set(Ke(a[0],o[0],.3)*.62*n("skyK")*2,Ke(a[1],o[1],.3)*.62*n("skyK")*2,Ke(a[2],o[2],.3)*.7*n("skyK")*2);{let l=Me.uDark.value;Me.uDarkG.value.set(l.x**(1/2.2),l.y**(1/2.2),l.z**(1/2.2))}Me.uHaze.value=n("haze"),Me.uGlow.value=n("glow"),Me.uStars.value=n("stars"),Me.uAurora.value=n("aurora"),Me.uCloud.value=n("cloud"),Me.uUp.value.set(0,Math.cos(kh),Math.sin(kh))}function Hh(r,e){let t=r.zones,i=r.zone(e+14),n=t[i].st,s=t[i+1],a=s?Lt((e+14-s.s+60)/60):0;zh(n,s?s.st:n,a);let o=Me.uFog.value,l=Me.uTop.value;return`${o.x.toFixed(3)} ${o.y.toFixed(3)} ${o.z.toFixed(3)} ${l.x.toFixed(3)} ${l.z.toFixed(3)} ${Me.uAurora.value.toFixed(2)}`}function Bg(r,e,t,i,n,s){let l=[],c=[],h=[],u=(m,g)=>{let f=0,v=1,x=0;for(let _=0;_<5;_++){let y=1-Math.abs(ct(m*g+n*3.1+_*17,n+_*5.3));f+=y*y*v,x+=v,v*=.52,g*=2.03}return f/x};for(let m=0;m<=200;m++){let g=m/200*Math.PI*2,f=g*3.2,v=m===200?0:1,x=e*(.25+1.05*Math.pow(u(v?f:0,1),1.7));for(let _=0;_<=7;_++){let y=_/7,A=ct(f*5+_*1.7,n+y*6)*(1-y)*y*4,E=s+(x-s)*Math.pow(y,1.25)+A*e*.035,P=r-(1-y)*t*(1+.18*ct(f*4,n+20))+A*t*.16,R=g+ct(f*7+3,y*5+n)*.018*(1-y);l.push(Math.sin(R)*P,E,-Math.cos(R)*P);let L=Ue((y*1.25+ct(f*14,y*7)*.42-.18)*1.6);c.push(L*255,i*255,Ue(1.25-y*1.7)*255,255)}}for(let m=0;m<200;m++)for(let g=0;g<7;g++){let f=m*8+g,v=f+7+1;h.push(f,v,f+1,v,v+1,f+1)}let d=new Be;d.setAttribute("position",new pe(l,3)),d.setAttribute("color",new je(new Uint8Array(c),4,!0)),d.setIndex(h);let p=d.toNonIndexed();return p.computeVertexNormals(),p}var Os=class{constructor(e,t,i,n){let s=Vt[e];this.k=s,this.hi=new ys(s.geo,i,n),this.lo=s.lo?new ys(s.lo.geo,i,n):null;for(let o of[this.hi,this.lo])o&&(o.frustumCulled=!1,o.count=0,o.instanceColor=new It(new Float32Array(n*3),3),o.instanceMatrix.setUsage(Pd),t.add(o));this.cap=n;let a=s.geo.index.count/3;this.near=a<900?2.7:/^(cabin|snowman)/.test(e)?9:1,this.far=/^(snow|nut|rein|ging|cane)/.test(e)?.52:e.startsWith("cabin")?.9:1}reset(){this.hi.count=0,this.lo&&(this.lo.count=0)}add(e,t,i,n,s,a,o,l=1){let c=!o&&this.lo,h=c?this.lo:this.hi;if(h.count>=this.cap)return;let u=s*(c?this.k.lo.s:this.k.s),d=Math.cos(n)*u,p=Math.sin(n)*u,m=h.instanceMatrix.array,g=h.count*16;m[g]=d,m[g+1]=0,m[g+2]=-p,m[g+3]=0,m[g+4]=0,m[g+5]=u*l,m[g+6]=0,m[g+7]=0,m[g+8]=p,m[g+9]=0,m[g+10]=d,m[g+11]=0,m[g+12]=e,m[g+13]=t,m[g+14]=i,m[g+15]=1;let f=h.instanceColor.array,v=h.count*3;f[v]=a,f[v+1]=a,f[v+2]=a*1.02,h.count++}done(){for(let e of[this.hi,this.lo])e&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0,e.visible=e.count>0)}},Ao=class{constructor(e,t,i){this.soft=i,this.r=e,this.scene=new Ci,this.pm=Gi(),this.tm=Ir(At.track,"track"),this.pools={},this.chunks=new Map,this.lastS=-999,this.lastV=-1,this.rings=[[560,128,190,.52,1,-70],[450,58,150,.34,2,-64],[350,22,120,.22,3,-50]].map(n=>Bg(...n)),this.pano=new Nr(e,this.rings),this.pano.back.rotation.x=kh,this.scene.add(this.pano.mesh),Me.uDetHi.value=up(At.snow.image,i?1.01:4),i&&(At.rock.anisotropy=2,At.rock.minFilter=Ri,At.rock.needsUpdate=!0),this.maps=new _o(e,At,i),this.cards=new yo(e,this.scene),this.balls=new Os("ball",this.scene,this.pm,24),this.gifts=new Os("gift",this.scene,this.pm,60),this.halo=this.halos(420),this.gh=this.halos(70),this.setQuality(t)}setQuality(e){if(e!==this.hi){this.hi=e,this.range=e?200:150,this.lod=e?this.soft?20:30:8,this.flat=e?this.soft?46:64:30,this.px=e?1024:768;for(let t of this.chunks.values())t.g.material=this.ground(t.o);this.cards.size(e?256:192),this.lastV=-1}}ground(e){let t=this.hi?"hi":"lo";return e[t]=e[t]||["snow","rock","ice"].map(i=>vo({hi:this.hi,kind:i,own:e.own}))}sky(e,t,i,n,s){let a=l=>Hh(s,l),o=this.hi?n>1500?4096:3072:2048;this.pano.size(o,o/4),this.pano.step(e,t,i,a,this.hi&&!this.soft||Me.uAurora.value>.5),this.cards.step(a(t),e>9)}halos(e,t=this.scene){let i=new zi;i.setAttribute("position",new pe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("aP",new It(new Float32Array(e*4),4)),i.setAttribute("aC",new It(new Float32Array(e*4),4)),i.instanceCount=0;let n=new Ae(i,new Ze({transparent:!0,depthWrite:!1,blending:yd,uniforms:{uMap:{value:At.halo},uGlow:Me.uGlow,uHaze:Me.uHaze,uTime:Me.uTime},vertexShader:"attribute vec4 aP,aC; uniform float uGlow,uHaze,uTime; varying vec2 vU; varying vec4 vC; void main(){ vec4 v=viewMatrix*vec4(aP.xyz,1.); float d=length(v.xyz); float f=exp(-d*d*uHaze*uHaze*1.6); v.xy+=position.xy*aP.w; vU=position.xy*.5+.5; float n=aC.a>0.?clamp(uGlow-.95,0.,1.3)*aC.a:-aC.a; vC=vec4(aC.rgb,n*f*(.88+.12*sin(uTime*2.7+aP.x*3.+aP.z))); gl_Position=projectionMatrix*v; }",fragmentShader:"precision mediump float; uniform sampler2D uMap; varying vec2 vU; varying vec4 vC; void main(){ float a=texture2D(uMap,vU).r*vC.a; if(a<.004) discard; gl_FragColor=vec4(vC.rgb*a,1.); }"}));return n.frustumCulled=!1,n.renderOrder=6,t.add(n),n.cap=e,n}glow(e,t,i,n,s,a,o){let l=e.geometry,c=l.instanceCount;c>=e.cap||(l.attributes.aP.setXYZW(c,t,i,n,s),l.attributes.aC.setXYZW(c,a[0],a[1],a[2],o),l.instanceCount=c+1)}clear(){for(let e of this.chunks.values())this.kill(e);this.chunks.clear(),this.lastV=-1,this.lastS=-999,this.pano.sig=null}kill(e){this.scene.remove(e.g),e.g.geometry.dispose(),this.maps.give(e.o)}chunk(e,t){let i=e.t,n=t*st,s=[],a=32;for(let R=0;R<=a;R++)s.push({s:n+R/a*st,e:null});for(let R of i.features){let L=R.type==="crack"?[R.s,R.s+R.len]:[R.s];for(let O of L)if(!(O<n-1||O>n+st+1)){for(let z=s.length-1;z>=0;z--)!s[z].f&&Math.abs(s[z].s-O)<.95&&z>0&&z<s.length-1&&s.splice(z,1);s.push({s:O-.03,f:R},{s:O+.03,f:R})}}s.sort((R,L)=>R.s-L.s);let o=s.length,l=new Float32Array(o*ut*3),c=new Float32Array(o*ut*3),h=new Uint8Array(o*ut*4),u=To/So,d=Eo/So;for(let R=0;R<o;R++){let L=s[R],O=i.shape(L.s),z=Ue(O.R*1.15),H=0,j=[];for(let F=Or.length-1;F>=0;F--)j.push(-O.W-Or[F]*(F>0?.72+O.H*.035:1));for(let F=0;F<=wo;F++)j.push(-O.W+F/wo*O.W*2);for(let F=0;F<Or.length;F++)j.push(O.W+Or[F]*(F>0?.72+O.H*.035:1));for(let F=0;F<ut;F++){let X=j[F],Y=F===0||F===ut-1?0:1,te=L.f?L.s+i.edge(X,L.f.s):L.s,ee=i.height(X,te),fe=(R*ut+F)*3;l[fe]=X,l[fe+1]=ee,l[fe+2]=-te;let ge=1;if(O.H>1.2&&X<O.W+6)for(let le of[.9,2,3.4,5.5,9]){let w=O.W+le*(.72+O.H*.035);if(w<=X)continue;let S=(w-X)/u,D=i.height(w,te-S*d,!0)-(ee+S);D>-.6&&(ge=Math.min(ge,1-Ue((D+.6)/1.5)))}let J=Math.abs(X)-O.W,ne=J<0?Lt((J+3)/3)*.22*Ue(O.H/4,.35,1):.22*Ue(1-J/5)*Ue(O.H/4,.35,1),ce=i.features.length?Ue((-i.steps(te,X)-2.4)/4.6):0,he=(R*ut+F)*4;h[he]=z*255,h[he+1]=ge*255*Y+(1-Y)*255,h[he+2]=(1-ne)*255,h[he+3]=ce*255}}for(let R=0;R<o;R++)for(let L=0;L<ut;L++){let O=Math.max(0,R-1),z=Math.min(o-1,R+1),H=Math.max(0,L-1),j=Math.min(ut-1,L+1),F=(R*ut+H)*3,X=(R*ut+j)*3,Y=(O*ut+L)*3,te=(z*ut+L)*3,ee=l[X]-l[F],fe=l[X+1]-l[F+1],ge=l[X+2]-l[F+2],J=l[te]-l[Y],ne=l[te+1]-l[Y+1],ce=l[te+2]-l[Y+2];(s[R].f||s[O].f||s[z].f)&&(J=0,ne=0,ce=-1);let he=fe*ce-ge*ne,le=ge*J-ee*ce,w=ee*ne-fe*J,S=Math.hypot(he,le,w)||1,D=(R*ut+L)*3;c[D]=he/S,c[D+1]=le/S,c[D+2]=w/S}for(let R of[0,o-1])for(let L=1;L<ut-1;L++){let O=(R*ut+L)*3,z=.8,H=-l[O+2],j=l[O],F=(i.height(j,H+z,!0)-i.height(j,H-z,!0))/(2*z),X=(R*ut+L-1)*3,Y=(R*ut+L+1)*3,te=(l[Y+1]-l[X+1])/(l[Y]-l[X]),ee=Math.hypot(te,1,F);c[O]=-te/ee,c[O+1]=1/ee,c[O+2]=F/ee}let p=[[],[],[],[],[]],m=Or.length,g=(R,L)=>{for(let O=0;O<o-1;O+=R)for(let z=0;z<ut-1;z++){let H=O*ut+z,j=H+1,F=H+ut*R,X=F+1,Y=(z<m||z>m+wo-1)&&(h[H*4]||h[F*4]),te=s[O].f||s[O+R].f||h[H*4+3]||h[j*4+3]||h[F*4+3]||h[X*4+3];p[L+(te?2:Y?1:0)].push(H,j,F,j,X,F)}};g(1,0);let f=o===a+1&&!p[2].length;f&&g(2,3);let v=[],x=0;p.forEach((R,L)=>{v.push({start:x,count:R.length,materialIndex:L%3}),x+=R.length});let _=v.slice(0,3).filter(R=>R.count),y=f?v.slice(3).filter(R=>R.count):_,A=new Be;A.setAttribute("position",new je(l,3)),A.setAttribute("normal",new je(c,3)),A.setAttribute("color",new je(h,4,!0)),A.setIndex(p.flat()),A.groups=_,A.computeBoundingSphere();let E=this.maps.take(this.px),P=new Ae(A,this.ground(E));return P.renderOrder=1+t%1e3*.001,this.maps.draw(E,n,[[this.shadows(e,t),this.maps.shade],[this.oldTracks(e,t),this.maps.track]]),this.scene.add(P),{i:t,g:P,o:E,near:_,far:y}}shadows(e,t){let i=[],n=[],s=[],a=[],o=e.t,l=t*st,c=l+st;for(let h of[e.chunks.get(t-1),e.chunks.get(t),e.chunks.get(t+1)])if(h)for(let u of h.obj){let d=cp[u.t];if(u.lit===void 0&&(u.lit=o.shape(u.s).H>1.2?o.shadow(u.x,u.s,u.y+.8,To,So,Eo):1),!d||u.hide||u.t==="lights"||u.lit<.15||Math.abs(u.x)>o.shape(u.s).W+9)continue;let p=u.sc,m=u.s-d[1]*p,g=u.s-d[3]*p;if(Math.max(m,g)<l||Math.min(m,g)>c)continue;let f=d[4]/8,v=1-d[5]/8,x=i.length/2,_=u.x+d[0]*p,y=u.x+d[2]*p;i.push(_,m,y,m,_,g,y,g),n.push(f+.002,v-.002,f+.123,v-.002,f+.002,v-.123,f+.123,v-.123),s.push(u.lit,u.lit,u.lit,u.lit),a.push(x,x+2,x+1,x+1,x+2,x+3)}for(let h of o.features)if(h.type==="crack")for(let[u,d]of[[h.s,-1],[h.s+h.len,1]]){if(u<l-3||u>c+3)continue;let p=o.shape(u).W+1,m=40,g=i.length/2;for(let f=0;f<=m;f++){let v=Ke(-p,p,f/m),x=u+o.edge(v,h.s)+d*.05,_=.5+.75*Math.abs(ct(v*2.3,u))+(ct(v*5.1,u+4)>.45?1.5:0);for(let[y,A]of[[0,1.2],[_,0]])i.push(v,x+d*y),n.push(6.5/8,1-1.5/8),s.push(A);f<m&&a.push(g+f*2,g+f*2+1,g+f*2+2,g+f*2+1,g+f*2+3,g+f*2+2)}}return{P:i,V:n,A:s,I:a}}oldTracks(e,t){let i=[],n=[],s=[],a=[],o=e.t,l=t*st;for(let c=0;c<3;c++){if(ct(t*.37+c*9,o.seed)<-.15&&t>0)continue;let h=d=>{let p=o.shape(d).W-2;return Ue(ct(d*.021+c*31,o.seed+c*7)*p*1.5,-p,p)},u=26;for(let d=0;d<=u;d++){let p=l+d/u*st,m=h(p),g=h(p+.5)-h(p-.5),f=Math.hypot(g,1),v=i.length/2;for(let x of[-1,1]){let _=m+x*.44/f,y=p-x*.44*g/f,A=o.features.length&&o.steps(y,_)<-3?0:1;i.push(_,y),n.push(x*.5+.5,p*.45),s.push(.8*A)}d<u&&a.push(v,v+1,v+2,v+1,v+3,v+2)}}return{P:i,V:n,A:s,I:a}}update(e,t,i,n,s=1){let a=Math.floor((t-34)/st),o=Math.floor((i+this.range)/st),l=0;for(let[c,h]of this.chunks)c<a&&(this.kill(h),this.chunks.delete(c),this.lastV=-1);for(let c=a;c<=o&&l<s;c++)!this.chunks.has(c)&&e.chunks.has(c)&&e.next>c+1&&(this.chunks.set(c,this.chunk(e,c)),l++,this.lastV=-1);(this.lastV!==e.vis||Math.abs(t-this.lastS)>5)&&(this.lastV=e.vis,this.lastS=t,this.place(e,t,i)),this.balls.reset();for(let c of e.balls)c.s>t-20&&c.s<i+this.range&&this.ball(c);this.balls.done(),this.gift(e,t,i,n)}ball(e){let t=this.balls,i=t.k,n=1,s=t.hi,a=s.count;if(a>=t.cap)return;let o=this._m||(this._m=new we),l=this._e||(this._e=new gi);l.set(-e.a,e.s0%6,0),o.makeRotationFromEuler(l),o.scale(this._v||(this._v=new T)).identity();let c=e.R*i.s;o.makeRotationX(-e.a);let h=o.elements;for(let u=0;u<12;u++)u%4!==3&&(h[u]*=c);h[12]=e.x,h[13]=e.y+e.R*.92,h[14]=-e.s,s.setMatrixAt(a,o),s.instanceColor.setXYZ(a,1,1,1),s.count++}place(e,t,i){for(let o in this.pools)this.pools[o].reset();this.cards.start();let n=this.halo;n.geometry.instanceCount=0;let s=[1,.62,.24],a=this.flat*(this.two&&!this.hi?.8:1);for(let o of this.chunks.values())o.g.geometry.groups=o.i*st>i+(this.hi?80:30)?o.far:o.near;for(let o of e.chunks.values())if(this.chunks.has(o.i))for(let l of o.obj){if(l.hide||l.s<t-9||l.s>i+this.range)continue;let c=l.t==="oldsled"?"heritage":l.t,h=this.pools[c]||(this.pools[c]=new Os(c,this.scene,this.pm,c.startsWith("pine")?200:110)),u=l.s<t-2.5?25:Math.min(Math.abs(l.s-t),Math.abs(l.s-i)),d=l.tint*Ke(.62,1,l.lit??1),p=this.cards.spin(c,l.rot),m=p&&/^(pine|dead|birch)/.test(c)?p.a:l.rot;if(l.t==="lights"&&u>a*1.7||(p&&u>a*h.far?this.cards.add(p,l.x,l.y-.04,-l.s,l.sc,d):h.add(l.x,l.y-.04,-l.s,m,l.sc,d,u<h.near*this.lod)),l.t==="lantern")this.glow(n,l.x,l.y+2.75,-l.s,2.6,s,.55),this.hi&&this.glow(n,l.x,l.y+.1,-l.s,3.4,s,.2);else if(l.t==="gate")for(let g of[-5.2,-2.6,2.6,5.2])this.glow(n,g,l.y+3.6,-l.s+.1,2.2,s,.5);else if(l.t.startsWith("cabin"))this.glow(n,l.x-Math.sign(l.x)*2.2,l.y+1.4,-l.s,4.2,s,.3);else if(this.hi&&l.t.startsWith("xtree")&&l.t!=="xtree3")this.glow(n,l.x,l.y+2.6*l.sc,-l.s,3.2*l.sc,[1,.72,.42],.18);else if(l.t==="lights")for(let g=-2;g<=2;g++)this.glow(n,l.x,l.y-1+Math.abs(g)*.28,-l.s+g*1.2,1,[[1,.3,.25],[.3,1,.4],[1,.8,.3],[.35,.6,1]][(g+8)%4],.42)}for(let o in this.pools)this.pools[o].done();this.cards.done(),n.geometry.attributes.aP.needsUpdate=n.geometry.attributes.aC.needsUpdate=!0}gift(e,t,i,n){let s=this.gifts,a=this.gh;s.reset(),a.geometry.instanceCount=0;for(let o of e.chunks.values())for(let l of o.gifts){if(l.s<t-6||l.s>i+110||!(l.got?0:1))continue;let h=l.y+Math.sin(n*2.6+l.s)*.1;s.add(l.x,h-.25,-l.s,n*1.7+l.s,1,1.12,l.s-t<40),this.glow(a,l.x,h+.25,-l.s,1.35,[1,.7,.25],-.42)}s.done(),a.geometry.attributes.aP.needsUpdate=a.geometry.attributes.aC.needsUpdate=!0}};var Fr=class{constructor(e,t=0){this.w=e,this.x=t,this.s=-4,this.y=e.t.at(t,this.s),this.vy=0,this.yaw=0,this.turn=0,this.t=0,this.v=0,this.air=!1,this.airT=0,this.dead=null,this.gifts=0,this.near=0,this.jumps=0,this.score=0,this.ev=[],this.k=1,this.lastNear=null,this.buf=0,this.jumped=!1}canJump(){return!this.air||!this.jumped&&this.airT<.4&&this.y-this.w.t.at(this.x,this.s)<_t.LATE}step(e,t,i){let n=this.w,s=n.t;if(this.dead)return;this.t+=e;let a=t*_t.TURN*(this.air?_t.AIR_TURN:1);this.turn+=(a-this.turn)*Math.min(1,_t.TURN_RAMP*e),this.yaw=Ue(this.yaw+this.turn*e,-_t.MAX_YAW,_t.MAX_YAW);let o=1-_t.SCRUB*Math.min(1,Math.abs(this.yaw));this.k+=(o-this.k)*Math.min(1,3*e),this.v=Rs(n.mode,this.t)*this.k;let l=this.x,c=this.s,h=s.at(l,c);this.x+=Math.sin(this.yaw)*this.v*e,this.s+=Math.cos(this.yaw)*this.v*e;let u=s.at(this.x,this.s),d=(u-h)/e;if(i?this.buf=.14:this.buf-=e,this.air){if(this.airT+=e,!this.jumped&&this.buf>0&&this.canJump()&&this.leap(e),this.vy-=(_t.G+(!this.jumped&&this.y-u<_t.HUG_H?_t.HUG:0))*e,this.y+=this.vy*e,this.y<=u){if(u-this.y>_t.STEP+Math.max(0,-this.vy)*e)return this.crash("wall");let f=d-this.vy;this.air=!1,this.y=u,this.ev.push(["land",f,this.airT]),this.vy=Ue(d,-9,7),this.rate=this.vy}}else{if(u-this.y>(this.gm?.3:_t.STEP))return this.crash("wall");if(this.buf>0)this.leap(e);else{this.vy-=_t.G*e;let f=this.y+this.vy*e;f>u+.03&&d<this.vy-.4?(this.air=!0,this.airT=0,this.jumped=!1,this.y=f):(this.y=u,this.vy=Ue(d,-9,7),this.rate=this.vy)}}let p=s.shape(this.s),m=s.wave(this.s);if(Math.abs(this.x)>p.W+.75&&this.y<s.at(this.x,this.s)+.7)return this.crash("wall");if(this.y<m-2.6&&s.steps(this.s,this.x)<-5)return this.crash("crack");this.hits(e);let g=Zd(this.s);g>this.score&&(this.score=g,this.ev.push(["point",g]))}leap(e){this.buf=0,this.air=!0,this.jumped=!0,this.airT=0,this.vy=_t.JUMP+Ue(this.rate||0,-2.5,4.5),this.y+=this.vy*e,this.jumps++,this.ev.push(["jump"])}hits(){this.tight=0;let e=this.w,t=Math.sin(this.yaw),i=Math.cos(this.yaw),n=Math.floor(this.s/st);for(let s=n-1;s<=n+1;s++){let a=e.chunks.get(s);if(a){for(let o of a.obj){if(!o.r)continue;let l=o.s-this.s;if(l>5||l<-5)continue;let c=this.y-o.y,h=this.dist(o,t,i),u=o.r+_t.R+(this.gm||0);if(h<u){if(c<o.h-(this.gm?0:.12))return this.crash(o.t,o)}else this.ghost&&h<u+.25&&c<o.h?this.tight=(this.tight||0)+.2:!this.ghost&&h<u+.55&&l<0&&!o.near&&c<o.h&&(o.near=1,(e.now===void 0||this.t-(this.nearT||-9)>.7)&&(this.nearT=this.t,this.near++,this.ev.push(["near",Math.sign((o.x-this.x)*i-l*t)])))}if(!this.ghost)for(let o of a.gifts)!o.got&&Math.abs(o.s-this.s)<1.25&&Math.abs(o.x-this.x)<1.05&&Math.abs(o.y-.3-this.y)<1.25&&(o.got=this.t+.001,this.gifts++,this.ev.push(["gift",o]))}}for(let s of e.balls){let a=this.ghost?Math.min(s.s1,s.s+(s.vs||0)*(this.t-this.ghostT)):s.s;if(Math.abs(a-this.s)>4)continue;if(this.dist({x:s.x,s:a,b:0,rot:0},t,i)<s.R*.86+_t.R+(this.gm?.2:0)&&this.y-s.y<s.R*1.7)return this.crash("ball",s)}}dist(e,t,i){let n=99,s=Math.cos(e.rot||0),a=Math.sin(e.rot||0);for(let o of[-_t.LEN,0,_t.LEN]){let l=this.x+t*o-e.x,c=this.s+i*o-e.s,h;if(e.b){let u=Ue(l*s+c*a,-e.b,e.b);h=Math.hypot(l-u*s,c-u*a)}else h=Math.hypot(l,c);h<n&&(n=h)}return n}crash(e,t){this.dead={by:e,o:t,t:this.t},this.ev.push(["crash",e])}};function dp(r,e,t){for(let i of r.balls){if(!i.on&&i.s0-e<52&&(i.on=1),i.on&&i.s<i.s1){let n=r.v(i.s0)*i.v*Math.min(1,(i.s1-i.s)/6+.12)*Math.min(1,(i.s-i.s0)/8+.2);i.s+=n*t,i.a+=n*t/i.R,i.vs=n}else i.vs=0;i.y=r.t.at(i.x,i.s)}}var kg=["x","s","y","vy","yaw","turn","t","v","air","airT","k","buf","rate","score","jumped"],pp=(r,e)=>{for(let t of kg)e[t]=r[t];return e.dead=null,e},Ro=class{constructor(e={}){this.width=e.width||24,this.depth=e.depth||2.8,this.dt=1/60,this.hold=9,this.every=0,this.wait=0,this.now={steer:0,jump:!1},this.pool=[],this.line=!!e.line}get(e){let t=this.pool.pop()||new Fr(e);return t.w=e,t.ghost=1,t.ev.length=0,t}plan(e,t=1){let i=e.w,n=[{s:pp(e,this.get(i)),c:0}],s=n,a=Math.round((this.depth+(t>1?.7:0))/(this.dt*this.hold));for(let l=0;l<a;l++){let c=[];for(let d of n)for(let p of[0,-1,1])for(let m of d.s.canJump()?[!1,!0]:[!1]){let g=pp(d.s,this.get(i));g.ghostT=e.t,g.gm=l>1?.14:l?.05:0;let f=0;for(let _=0;_<this.hold&&!g.dead;_++)g.step(this.dt,p,m&&_===0),f+=g.tight||0;let v=i.t.shape(g.s).W;if(g.dead||Math.abs(g.x)>v-.1){this.pool.push(g);continue}let x=d.c+(p?.05:0)+(m?.35:0)+Math.abs(g.yaw)*.22+Math.max(0,Math.abs(g.x)-v*.55)*.05+f*.45+(this.line?Math.abs(g.x-i.px(g.s))*.55:0);c.push({s:g,up:d,act:{steer:p,jump:m},c:x})}if(!c.length){this.lost=1,this.left=l;break}for(let d of n)this.pool.push(d.s);this.lost=0,c.sort((d,p)=>d.c-p.c);let h=[],u=new Set;for(let d of c){let p=`${Math.round(d.s.x*(t>1?3:1.6))},${Math.round(d.s.yaw*(t>1?9:5))},${d.s.air?1:0}`;u.has(p)||h.length>=this.width*t?this.pool.push(d.s):(u.add(p),h.push(d))}n=h,s=n}for(let l of s)this.pool.length<600&&this.pool.push(l.s);let o=[];for(let l=s[0];l.up;l=l.up)o.unshift(l.act);return o}drive(e,t){if(this.wait-=t,this.wait>0)return{steer:this.now.steer,jump:!1};this.wait+=this.dt*this.hold;let i=this.plan(e);if(this.lost){let n=this.plan(e,7);n.length>i.length&&(i=n)}return(!this.lost||!this.seq||!this.seq.length||i.length>this.seq.length)&&(this.seq=i),this.now=this.seq.shift()||{steer:0,jump:!1},this.now}};var Br=class{constructor(e,t){this.scene=e,this.mat=Gi({hue:!0}),this.g=new Ht,this.lean=new Ht,this.g.add(this.lean),e.add(this.g),this.set(t),this.bits=null;let i=new ii(1,1,1,1);i.rotateX(-Math.PI/2),i.setAttribute("aK",new pe([1,1,1,1],1)),this.sh=new Ae(i,Ir(At.halo)),this.sh.renderOrder=3,e.add(this.sh)}set(e){this.id=e,this.m&&this.lean.remove(this.m);let t=Vt[e];this.k=t,this.m=new Ae(t.geo,this.mat),this.m.scale.setScalar(t.s),this.m.position.set(0,0,0),this.roll=0,this.lean.add(this.m),this.m.frustumCulled=!1}place(e,t,i,n,s,a,o,l){if(this.g.position.set(e,t,i),this.g.rotation.set(0,-n,0),this.lean.rotation.set(s,0,a),this.g.visible=!0,this.mat.uniforms.uHue.value=this.id==="prism"?l*1.1:0,this.id==="bigball"){let u=-(this.roll||0),d=Math.cos(u),p=Math.sin(u),m=.46,g=-.3;this.m.rotation.x=u,this.m.position.set(0,m-(m*d-g*p),g-(m*p+g*d)+.3)}let c=Math.max(0,o),h=this.sh;h.position.set(e-vi[0]/vi[1]*(c+.12),t-c-.02,i-vi[2]/vi[1]*(c+.12)),h.rotation.set(0,-n,0),c<.1&&(h.rotateX(s),h.rotateZ(a)),h.scale.set(1.9+c*.5,1,3.1+c*.5),h.material.uniforms.uK.value=1.15/(1+c*.8),h.visible=!0}show(e){this.g.visible=e,this.sh.visible=e}shatter(e,t,i){this.clear(),this.g.updateMatrixWorld(!0);let n=this.m.matrixWorld,s=this.k,a=[];for(let[o,l,c,h,u]of s.parts){let d=new Be;for(let v of["position","normal","color"])d.setAttribute(v,s.geo.attributes[v]);d.setIndex(s.geo.index),d.setDrawRange(o,l),d.boundingSphere=new Tt(new T,9);let p=new Ae(d,this.mat),m=new Ht;p.scale.setScalar(s.s),p.position.set(-c,-h,-u),m.add(p),m.position.set(c,h,u).applyMatrix4(this.lean.matrixWorld),m.quaternion.setFromRotationMatrix(new we().extractRotation(this.lean.matrixWorld)),this.scene.add(m);let g=Math.random()*6.28,f=1.4+Math.random()*2.6;a.push({h:m,vx:Math.sin(t)*e*.22+Math.cos(g)*f,vy:2.6+Math.random()*3.4,vz:-Math.cos(t)*e*.22+Math.sin(g)*f,r:[Math.random()-.5,Math.random()-.5,Math.random()-.5].map(v=>v*15)})}this.bits=a,this.show(!1)}step(e,t){if(this.bits)for(let i of this.bits){let n=i.h.position;i.vy-=9.6*e,n.x+=i.vx*e,n.y+=i.vy*e,n.z+=i.vz*e,i.h.rotation.x+=i.r[0]*e,i.h.rotation.y+=i.r[1]*e,i.h.rotation.z+=i.r[2]*e;let s=t(n.x,-n.z)+.1;if(n.y<s){n.y=s,i.vy<-1.2?i.vy*=-.32:i.vy=0;let a=Math.exp(-5*e);i.vx*=a,i.vz*=a,i.r=i.r.map(o=>o*Math.exp(-6*e))}}}clear(){if(this.bits)for(let e of this.bits)this.scene.remove(e.h);this.bits=null}};var Co=class{constructor(e,t){let i=Cs(9),n=new Float32Array(t*4);for(let a=0;a<t*4;a++)n[a]=i();let s=new zi;s.setAttribute("position",new pe([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("aR",new It(n,4)),this.max=t,s.instanceCount=t,this.u={uTime:Me.uTime,uVel:{value:new T},uBox:{value:new T(11,7,17)},uOff:{value:new T},uStr:{value:.02},uCol:{value:new T(1,1,1)},uAsp:{value:1.7}},this.m=new Ae(s,new Ze({transparent:!0,depthWrite:!1,side:Hi,uniforms:this.u,vertexShader:"attribute vec4 aR; uniform vec3 uVel,uBox,uOff; uniform float uStr,uTime,uAsp; varying vec2 vU; varying float vA; void main(){ vec3 q=(aR.xyz-.5)*uBox*2.; q.x+=sin(uTime*.9+aR.w*40.)*.35; q=mod(q-uOff+uBox,uBox*2.)-uBox; q.z-=uBox.z*.72; vec3 w=cameraPosition+q; vec4 a=viewMatrix*vec4(w,1.),b=viewMatrix*vec4(w-uVel*uStr,1.); a.z=min(a.z,-.25); b.z=min(b.z,-.25); float s=.016+.030*aR.w; vec4 A=projectionMatrix*a,B=projectionMatrix*b; vec2 d=(B.xy/B.w-A.xy/A.w)*vec2(uAsp,1.); float L=length(d); vec2 t=L>1e-4?d/L:vec2(0.,1.); vec2 n=vec2(-t.y,t.x); float wd=s*projectionMatrix[1][1]/A.w; vec4 c=position.y<.5?A:B; vec2 o=n*position.x*wd+t*(position.y*2.-1.)*wd; c.xy+=o/vec2(uAsp,1.)*c.w; gl_Position=c; vU=vec2(position.x,position.y*2.-1.); float ds=length(q); vA=smoothstep(uBox.z*1.75,uBox.z*.7,ds)*smoothstep(.5,2.2,-a.z)*(.6+.4*aR.w)/(1.+L*1.6); }",fragmentShader:"precision mediump float; uniform vec3 uCol; varying vec2 vU; varying float vA; void main(){ float a=(1.-smoothstep(.35,1.,length(vU)))*vA; if(a<.01) discard; gl_FragColor=vec4(uCol,a); }"})),this.m.frustumCulled=!1,this.m.renderOrder=8,e.add(this.m),this.off=new T}step(e,t,i,n){this.off.x+=(t*0+.5)*e,this.off.y+=1.7*e,this.vel=[t,i,n]}view(e,t,i){let n=this.u;n.uOff.value.set(e.position.x-this.off.x*.6,e.position.y+this.off.y,e.position.z),n.uVel.value.set(t[0],t[1]+1.7,t[2]),n.uStr.value=.004+Ue((Math.hypot(...t)-9)/20)*.034,n.uAsp.value=i}},Po=class{constructor(e,t=520){this.cap=t,this.P=[];let i=new zi;i.setAttribute("position",new pe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.aP=new It(new Float32Array(t*4),4),this.aC=new It(new Float32Array(t*4),4),this.aS=new It(new Float32Array(t*3),3),i.setAttribute("aP",this.aP),i.setAttribute("aC",this.aC),i.setAttribute("aS",this.aS),i.instanceCount=0,this.g=i,this.m=new Ae(i,new Ze({transparent:!0,depthWrite:!1,side:Hi,uniforms:{uHaze:Me.uHaze,uSky:Me.uSky,uSunC:Me.uSunC,uGnd:Me.uGnd},vertexShader:"attribute vec4 aP,aC; attribute vec3 aS; uniform vec3 uSky,uSunC,uGnd; varying vec2 vU; varying vec4 vC; varying float vK; void main(){ vec4 v=viewMatrix*vec4(aP.xyz,1.); vec2 p=position.xy; float c=cos(aS.x),s=sin(aS.x); p=mat2(c,s,-s,c)*(p*vec2(1.,aS.y)); v.xy+=p*aP.w; vU=position.xy; vK=aS.z; vec3 l=aS.z>1.5?vec3(1.):(uSky*1.05+uSunC*.95); vC=vec4(aC.rgb*l,aC.a); gl_Position=projectionMatrix*v; }",fragmentShader:`precision mediump float; varying vec2 vU; varying vec4 vC; varying float vK; ${fn} void main(){ float d=length(vU); float a=vK<.5?(1.-smoothstep(.15,1.,d)):vK<1.5?(1.-smoothstep(.75,1.,d)):vK<2.5?1.:pow(max(0.,1.-d),2.)*1.4+max(0.,1.-abs(vU.x*vU.y)*22.)*(1.-smoothstep(.2,1.,d)); a*=vC.a; if(a<.01) discard; gl_FragColor=vec4(tone(vC.rgb),a); }`})),this.m.frustumCulled=!1,this.m.renderOrder=7,e.add(this.m),this.r=Math.random}add(e,t,i,n,s,a,o={}){this.P.length>=this.cap&&this.P.shift(),this.P.push({x:e,y:t,z:i,vx:n,vy:s,vz:a,t:0,life:o.life||.8,size:o.size||.1,grow:o.grow||0,g:o.g??6,drag:o.drag??.6,c:o.c||[.86,.92,1],a:o.a??.8,k:o.k||0,rot:this.r()*6,spin:o.spin||0,fl:o.fl||0})}step(e){let t=this.P;for(let n=t.length-1;n>=0;n--){let s=t[n];if(s.t+=e,s.t>s.life){t.splice(n,1);continue}let a=Math.exp(-s.drag*e);s.vx*=a,s.vz*=a,s.vy=s.vy*a-s.g*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.rot+=s.spin*e,s.size+=s.grow*e}let i=0;for(let n of t){let s=n.t/n.life;this.aP.setXYZW(i,n.x,n.y,n.z,n.size),this.aC.setXYZW(i,n.c[0],n.c[1],n.c[2],n.a*(n.k===2?Ue((1-s)*6):(1-s)*(n.k===0?1:Ue((1-s)*3)))),this.aS.setXYZ(i,n.rot,n.fl?Math.abs(Math.cos(n.t*n.fl))*.9+.1:1,n.k),i++}this.g.instanceCount=i,this.aP.needsUpdate=this.aC.needsUpdate=this.aS.needsUpdate=!0}spray(e,t,i){if(e.air||e.dead)return;let n=Math.sin(e.yaw),s=-Math.cos(e.yaw),a=e.v,o=e.turn;for(this.acc=(this.acc||0)+t*(14+a*2.6+Math.abs(o)*80);this.acc>1;){this.acc--;let l=Math.abs(o)>.25&&this.r()<.72?-Math.sign(o):this.r()<.5?-1:1,c=this.r()*1.1-.1,h=Math.cos(e.yaw),u=Math.sin(e.yaw),d=this.r()<.45;this.few&&!d&&this.r()<.5||this.add(e.x+n*c+h*l*.46,i+.05,-e.s+s*c+u*l*.46,n*a*.62+h*l*(.7+this.r()*1.4+Math.abs(o)*1.6),.7+this.r()*1.5+Math.abs(o)*1.3,s*a*.62+u*l*(.7+this.r()*1.4),d?{k:1,size:.022+this.r()*.045,life:.7,g:7,a:.95,c:this.r()<.55?[.52,.7,.92]:[.9,.96,1]}:{size:.1,grow:.7,life:.6,g:1.2,a:.34,c:[.72,.84,.98]})}}burst(e,t,i,n,s,a=[0,0],o={}){for(let l=0;l<n;l++){let c=this.r()*6.283,h=s*(.35+this.r()),u=this.r()<.6?1:0;this.add(e+Math.cos(c)*.4,t+.05,i+Math.sin(c)*.4,Math.cos(c)*h+a[0],(.5+this.r())*s*.8,Math.sin(c)*h+a[1],u?{k:1,size:.025+this.r()*.05,life:.7+this.r()*.4,g:9,a:1,c:this.r()<.5?[.56,.73,.93]:[.93,.97,1],...o}:{size:.16,grow:.8,life:.7,g:1.2,a:.34,...o})}}sparkle(e,t,i,n,s=14,a=[1,.78,.3]){for(let o=0;o<s;o++){let l=this.r()*6.283;this.add(e,t,i,Math.cos(l)*2.6,1+this.r()*3,n*.85+Math.sin(l)*2.4,{k:3,size:.06+this.r()*.13,life:.55+this.r()*.35,g:4,a:1,c:a,spin:4})}}confetti(e,t,i,n,s=5){let a=[[.95,.16,.2],[.98,.72,.12],[.12,.66,.36],[.14,.46,.95],[.92,.32,.75],[.35,.85,.95]];for(let o=0;o<n;o++){let l=this.r()*6.283;this.add(e+(this.r()-.5)*s,t-this.r()*1.6,i+(this.r()-.5)*s*.7,Math.cos(l)*2.4,1.5+this.r()*2.6,Math.sin(l)*2.4,{k:2,size:.03+this.r()*.03,life:2.6+this.r()*2,g:1.5,drag:1.7,a:1,c:a[o%6],spin:3*(this.r()-.5),fl:5+this.r()*7})}}splinters(e,t,i,n,s,a){for(let o=0;o<n;o++){let l=this.r()*6.283,c=1.2+this.r()*3.4;this.add(e,t+.3,i,Math.cos(l)*c+s[0],2+this.r()*4,Math.sin(l)*c+s[1],{k:2,size:.02+this.r()*.05,life:1.6+this.r()*.9,g:9.6,drag:.5,a:1,c:a[o%a.length],spin:12*(this.r()-.5),fl:3+this.r()*8})}}clear(){this.P.length=0}},Io=class{constructor(e,t,i=260){this.n=i;let n=new Be;this.p=new je(new Float32Array(i*6),3),this.u=new je(new Float32Array(i*4),2),this.k=new je(new Float32Array(i*2),1),n.setAttribute("position",this.p),n.setAttribute("uv",this.u),n.setAttribute("aK",this.k);let s=[];for(let a=0;a<i-1;a++){let o=a*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}n.setIndex(s),this.m=new Ae(n,t),this.m.frustumCulled=!1,this.m.renderOrder=2,e.add(this.m),this.reset()}reset(){this.c=0,this.last=null,this.p.array.fill(0),this.k.array.fill(0),this.p.needsUpdate=this.k.needsUpdate=!0}step(e,t){if(this.last!==null&&Math.hypot(e.x-this.lx,e.s-this.last)<.5)return;this.last=e.s,this.lx=e.x;let i=this.c%this.n,n=Math.cos(e.yaw)*.44,s=Math.sin(e.yaw)*.44,a=e.air?0:1,o=e.x-Math.sin(e.yaw)*.72,l=e.s-Math.cos(e.yaw)*.72;for(let h of[0,1]){let u=o+(h?n:-n),d=-l+(h?s:-s);this.p.setXYZ(i*2+h,u,t.at(u,-d)+.045,d),this.u.setXY(i*2+h,h,this.c*.25),this.k.setX(i*2+h,a*1.25)}i===this.n-1&&(this.k.setX(0,0),this.k.setX(1,0)),this.c++;let c=(i+1)%this.n;this.k.setX(c*2,0),this.k.setX(c*2+1,0),this.p.needsUpdate=this.u.needsUpdate=this.k.needsUpdate=!0,this.c<=this.n?this.m.geometry.setDrawRange(0,Math.max(0,(this.c-1)*6)):this.m.geometry.setDrawRange(0,1/0)}};var Lo=class{constructor(e){this.g=new Ht;let t=Vt.sign,i=new Ae(t.geo,Gi());i.scale.setScalar(t.s),this.g.add(i),this.c=document.createElement("canvas"),this.c.width=1024,this.c.height=560,this.t=new Xa(this.c),this.t.colorSpace=ei,this.t.anisotropy=4;let n=new Ae(new ii(3.3,1.8),new Ze({transparent:!0,depthWrite:!1,uniforms:{uMap:{value:this.t},uSky:Me.uSky,uSunC:Me.uSunC},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"precision mediump float; varying vec2 v; uniform sampler2D uMap; void main(){ vec4 c=texture2D(uMap,v); if(c.a<.02) discard; gl_FragColor=vec4(c.rgb/max(c.a,.01),c.a); }"}));n.position.set(0,1.84,.07),n.renderOrder=4,this.g.add(n),e.add(this.g)}text(e,t){let i=this.c.getContext("2d"),n="'Lilita One', 'Arial Black', sans-serif";i.clearRect(0,0,1024,560),i.textAlign="center",i.lineJoin="round";let s=(a,o,l,c,h,u)=>{i.font=`${c}px ${n}`;let d=i.measureText(a).width;d>u&&(i.font=`${c*u/d}px ${n}`),i.lineWidth=h,i.strokeStyle="#2a160d",i.strokeText(a,o,l+5),i.fillStyle="#fff",i.fillText(a,o,l)};s(e,512,110,66,16,940),t.length===1?s(t[0],512,370,190,28,920):t.forEach(([a,o],l)=>{let c=l?752:272;s(String(a),c,350,210,30,400),s(o,c,478,88,20,400)}),this.t.needsUpdate=!0}},Uo=class{constructor(e){this.scene=new Ci;let t=this.scene;this.view=e,this.pano=new Nr(e.r,e.rings),this.pano.back.rotation.y=.9,this.pano.back.position.y=-8,t.add(this.pano.mesh);let i=(m,g)=>{let f=Math.hypot(m,g);return ct(m*.16+3,g*.16)*.5*Math.min(1,Math.max(0,f-3)/5)+Math.max(0,f-11)*.07+Math.exp(-(((m+6.5)**2+(g+8)**2)/26))*1.2},n=72,s=46,a=[],o=[],l=[],c=[];for(let m=0;m<=n;m++)for(let g=0;g<=n;g++){let f=P=>{let R=P/n*2-1;return Math.sign(R)*Math.abs(R)**1.6*s},v=f(g),x=f(m),_=.4,y=(i(v+_,x)-i(v-_,x))/(2*_),A=(i(v,x+_)-i(v,x-_))/(2*_),E=Math.hypot(y,1,A);if(a.push(v,i(v,x),x),o.push(-y/E,1/E,-A/E),l.push(0,255,255,0),g<n&&m<n){let P=m*(n+1)+g,R=P+n+1;c.push(P,R,P+1,P+1,R,R+1)}}let h=new Be;h.setAttribute("position",new pe(a,3)),h.setAttribute("normal",new pe(o,3)),h.setAttribute("color",new je(new Uint8Array(l),4,!0)),h.setIndex(c),this.ground=new Ae(h),this.ground.renderOrder=1,t.add(this.ground),this.far=[];let u=Gi(),d=Ir(At.halo),p=(m,g,f,v=0,x=1,_=0)=>{let y=Vt[m],A=new Ae(y.geo,u);A.scale.setScalar(y.s*x),A.position.set(g,i(g,f)+_,f),A.rotation.y=v,A.frustumCulled=!1,t.add(A),y.lo&&Math.hypot(g,f)>9&&!m.startsWith("cabin")&&this.far.push([A,y,x]);let E=Math.max(y.b[1][0]-y.b[0][0],y.b[1][2]-y.b[0][2])*x,P=new ii(E*1.7,E*1.7);P.rotateX(-Math.PI/2),P.setAttribute("aK",new pe([1,1,1,1],1));let R=new Ae(P,d);return R.position.set(g-E*.18,i(g,f)+.06,f-E*.12),R.renderOrder=1,t.add(R),A};p("cabin2",4.6,-8.2,-.5),p("cabin1",-9.5,-11,.7);for(let[m,g,f,v]of[["pine3",-5.4,-6.4,.95],["pine1",-8.6,-5.2,1.1],["pine2",-2.6,-12,1.15],["pine5",10.6,-7.6,1.1],["pine3",13.5,-11,1.3],["pine1",1.2,-14.5,1.2],["pine2",-14,-9,1.3],["pine4",8.6,-13.5,1.3],["pine2",18,-9,1.3],["pine3",-18,-14,1.4],["pine1",6,-19,1.3],["pine3",-6,-20,1.3]])p(m,g,f,g*3,v);p("lantern",-2.9,-3.4,.4),p("lantern",3.5,-4.2,-.4),p("snowman2",-4.4,-2.2,.7,.95),p("logstack",7.4,-3.6,.5,1.1),p("fence",-7,-2.4,.5),p("fence",8.9,-2.4,-.35),p("snowpile",5.6,-5,.4),p("stump",5.4,-2.4,1),p("bench",1,-6.1,.05),this.table=p("table",0,0,0,1,.02),this.halo=e.halos(8,t);for(let[m,g]of[[-2.9,-3.4],[3.5,-4.2]])e.glow(this.halo,m,i(m,g)+2.75,g,2.6,[1,.62,.24],.6);e.glow(this.halo,3.1,1.7,-5.6,4.4,[1,.62,.24],.32),this.sled=new Br(t,"oldtimer"),this.a=.6,this.pop=0,this.cam=new gt(38,1.7,.1,900)}setQuality(e){if(e!==this.hi){this.hi=e,this.ground.material=vo({hi:e});for(let[t,i,n]of this.far){let s=e?i:i.lo;t.geometry=s.geo,t.scale.setScalar(s.s*n)}this.pano.size(e?3072:2048,e?768:512)}}show(e){this.sled.set(e),this.pop=1}frame(e,t,i){zh(zn.shop,zn.shop,0),Me.uUp.value.set(0,1,0),this.pano.sig===null&&(this.pano.sig="shop",this.pano.now()),this.a+=e*.55,this.pop=Math.max(0,this.pop-e*3.2);let n=this.pop,s=.19+n*n*.9;this.table.rotation.y=this.a,this.sled.place(0,s,0,-this.a,0,0,0,t),this.sled.lean.scale.setScalar(1.36*(1+Math.sin(n*Math.PI)*.14)),this.sled.sh.visible=!1;let a=this.cam;a.aspect=i;let o=i<1?1/Math.max(.45,i):1;return a.fov=Math.min(74,37*(i<1?1+(o-1)*.8:1)),a.position.set(0,2.75,7.3),a.lookAt(0,i<1?.55:.82,0),a.updateProjectionMatrix(),a.updateMatrixWorld(),a}};var fp={ArrowLeft:[0,"l"],ArrowRight:[0,"r"],ArrowUp:[0,"j"],KeyA:[1,"l"],KeyD:[1,"r"],KeyW:[1,"j"],Space:[2,"j"]},Ft={p:[{l:0,r:0,j:0},{l:0,r:0,j:0}],two:!1,any:null,key:null},Do=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;addEventListener("keydown",r=>{if(Ft.key&&Ft.key(r)){r.preventDefault();return}let e=fp[r.code];if(!e)return;r.preventDefault();let t=Ft.p[Ft.two?e[0]===0?1:e[0]===1?0:1:0];e[1]==="j"?r.repeat||(t.j=1):t[e[1]]=1});addEventListener("keyup",r=>{let e=fp[r.code];!e||e[1]==="j"||(Ft.p[Ft.two&&e[0]===0?1:0][e[1]]=0)});addEventListener("blur",()=>Fs());function Fs(){for(let r of Ft.p)r.l=r.r=r.j=0}function mp(r){let e=Ft.p[r],t=e.j;return e.j=0,{steer:e.r-e.l,jump:!!t}}function gp(r){r.querySelectorAll("[data-pad]").forEach(n=>{let s=+n.dataset.pad[0],a=n.dataset.pad[1],o=c=>{c.preventDefault(),c.stopPropagation(),Ft.p[s][a]=1,n.classList.add("on");try{n.setPointerCapture(c.pointerId)}catch{}},l=c=>{c.preventDefault(),a!=="j"&&(Ft.p[s][a]=0),n.classList.remove("on")};n.addEventListener("pointerdown",o),n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l),n.addEventListener("lostpointercapture",l)});let e={},t=()=>innerHeight>innerWidth*1.05;r=document.getElementById("app"),r.addEventListener("pointerdown",n=>{e[n.pointerId]={y:n.clientY,x:n.clientX,d:0}}),r.addEventListener("pointermove",n=>{let s=e[n.pointerId];s&&!s.d&&s.y-n.clientY>34&&(s.d=1,Ft.p[Ft.two&&(t()?s.y>innerHeight/2:s.x>innerWidth/2)?1:0].j=1)});let i=n=>delete e[n.pointerId];r.addEventListener("pointerup",i),r.addEventListener("pointercancel",i)}var Zo={};mu(Zo,{$:()=>qe,$$:()=>ji,claim:()=>Yo,difficulty:()=>Xo,fit:()=>Wo,goals:()=>qo,hud:()=>Vg,icons:()=>Hs,lobby:()=>jr,modal:()=>qi,money:()=>Wr,now:()=>Wt,openModal:()=>jo,persist:()=>Gt,results:()=>jh,save:()=>ae,screen:()=>Bt,setIcon:()=>Gr,shop:()=>qr,sound:()=>Xr,toast:()=>Vn,wipe:()=>No});var vp="sledrush_v2",Vh=()=>({gifts:0,owned:["oldtimer"],sled:"oldtimer",sled2:"oldtimer",mode:"normal",twoP:!1,best:{normal:0,hard:0,insane:0},plays:0,guide:!1,settings:{sound:!0,music:!0,gfx:"auto"},stats:{crashes:0,jumps:0,giftsTotal:0,maxScore:0,maxTime:0,near:0,twoP:0},claimed:[]}),xp=(r,e)=>{for(let t in e)e[t]&&typeof e[t]=="object"&&!Array.isArray(e[t])&&r[t]&&typeof r[t]=="object"?xp(r[t],e[t]):e[t]!==void 0&&t in r&&(r[t]=e[t]);return r};function zg(){try{let r=localStorage.getItem(vp);if(r)return xp(Vh(),JSON.parse(r))}catch{}return Vh()}var ae=zg();function Gt(){try{localStorage.setItem(vp,JSON.stringify(ae))}catch{}}function No(){let r=ae.settings;for(let e of Object.keys(ae))delete ae[e];Object.assign(ae,Vh(),{settings:r}),Gt()}var Hg=r=>r.startsWith("owns:")?+ae.owned.includes(r.slice(5)):ae.stats[r]||0;function Oo(r){let e=Hg(r.stat);return{v:Math.min(e,r.goal),done:e>=r.goal,claimed:ae.claimed.includes(r.id)}}var kr=()=>ho.filter(r=>{let e=Oo(r);return e.done&&!e.claimed});var Go={};mu(Go,{dip:()=>zo,hush:()=>Wh,loop:()=>Vr,music:()=>Hn,play:()=>Xe,quiet:()=>ks,setMusic:()=>Vo,setSound:()=>Ho,stats:()=>Bo,unlock:()=>ko});var yp=["click","open","close","toggle","nope","buy","claim","go","jump","land","landbig","gift1","gift2","gift3","near","point","crash1","crash2","snowhit","best","results","gate","win","lose","fall"],Mp=["slide","carve","wind","roll"],bp=["m_lobby","m_ride"],Ge=null,gn,Hr,Bs,Gh=!0,Sp=!0,wp=null,zr=null,Wi={},_p={},Fo={},Bo={played:{},loaded:0,total:yp.length+Mp.length+bp.length};function ko(){if(Ge){Ge.state==="suspended"&&Ge.resume();return}let r=window.AudioContext||window.webkitAudioContext;if(!r)return;Ge=new r;let e=Ge.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=8,e.connect(Ge.destination),gn=Ge.createGain(),gn.gain.value=Gh?.9:0,gn.connect(e),Hr=Ge.createGain(),Hr.gain.value=Sp?.34:0,Bs=Ge.createGain(),Hr.connect(Bs),Bs.connect(e);let t=async(i,n)=>{try{Wi[i]=await Ge.decodeAudioData(await Ps(n)),Bo.loaded++}catch(s){console.error("sound",i,s.message)}};yp.concat(Mp).forEach(i=>t(i,`sounds/${i}.mp3`)),bp.forEach(i=>t(i,`music/${i}.mp3`).then(()=>{wp===i&&Hn(i)}))}function Xe(r,e={}){if(!Ge||!Wi[r]||!Gh)return;let t=Ge.currentTime;if(t-(_p[r]||-9)<(e.gap??.05))return;_p[r]=t,Bo.played[r]=(Bo.played[r]||0)+1;let i=Ge.createBufferSource(),n=Ge.createGain();if(i.buffer=Wi[r],i.playbackRate.value=(e.rate||1)*(1+(Math.random()-.5)*(e.vary??.08)),n.gain.value=e.vol??1,e.pan&&Ge.createStereoPanner){let s=Ge.createStereoPanner();s.pan.value=e.pan,n.connect(s),s.connect(gn)}else n.connect(gn);i.connect(n),i.start()}function Vr(r,e,t=1){let i=Fo[r];if(!i){if(!Ge||!Wi[r]||e<.004)return;let n=Ge.createBufferSource(),s=Ge.createGain();n.buffer=Wi[r],n.loop=!0,n.loopStart=.06,n.loopEnd=Wi[r].duration-.06,s.gain.value=0,n.connect(s),s.connect(gn),n.start(0,.06),i=Fo[r]={s:n,g:s}}i.g.gain.setTargetAtTime(e,Ge.currentTime,.06),i.s.playbackRate.setTargetAtTime(t,Ge.currentTime,.1)}function ks(){for(let r in Fo)Fo[r].g.gain.setTargetAtTime(0,Ge.currentTime,.08)}function Hn(r){if(wp=r,!Ge||zr&&zr.n===r)return;if(zr){let i=zr;i.g.gain.setTargetAtTime(0,Ge.currentTime,.3),setTimeout(()=>{try{i.s.stop()}catch{}},1600),zr=null}if(!r||!Wi[r])return;let e=Ge.createBufferSource(),t=Ge.createGain();e.buffer=Wi[r],e.loop=!0,e.loopStart=.026,e.loopEnd=Wi[r].duration-.026,t.gain.value=0,t.gain.setTargetAtTime(1,Ge.currentTime,.4),e.connect(t),t.connect(Hr),e.start(0,.026),zr={n:r,s:e,g:t}}function zo(r){Bs&&Bs.gain.setTargetAtTime(r?.4:1,Ge.currentTime,.15)}function Ho(r){Gh=r,gn&&gn.gain.setTargetAtTime(r?.9:0,Ge.currentTime,.02)}function Vo(r){Sp=r,Hr&&Hr.gain.setTargetAtTime(r?.34:0,Ge.currentTime,.05)}function Wh(r){Ge&&(r?Ge.suspend():Ge.resume())}var qe=r=>document.querySelector(r),ji=r=>[...document.querySelectorAll(r)],Xi=qe("#app");function Hs(r=document){r.querySelectorAll("[data-ic]").forEach(e=>Gr(e,e.dataset.ic))}var Gr=(r,e)=>{r.dataset.ic=e;let t=`url("${kn(`icons/${e}.png`)}") center / contain no-repeat`;r.style.webkitMask=t,r.style.mask=t};function Bt(r){Xi.dataset.screen=r}var Wt=()=>Xi.dataset.screen;function Wo(){let r=innerWidth,e=innerHeight,t=e>r*1.05;Xi.classList.toggle("tall",t),document.body.style.setProperty("--u",(t?Math.min(r/600,e/1e3):Xi.classList.contains("touch")&&e<560?Math.min(r/1130,e/630):Math.min(r/1280,e/720)).toFixed(4)+"px")}function Wr(r){ji("[data-gifts]").forEach(t=>t.textContent=ae.gifts);let e=kr().length;qe("#badge").textContent=qe("#badge2").textContent=e||"",qe("#shopbadge").textContent=Et.some(t=>!ae.owned.includes(t.id)&&t.price<=ae.gifts)?"!":"",r&&ji(".purse").forEach(t=>{t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")})}function jr(){Xi.classList.toggle("two",ae.twoP),Gr(qe("#twopic"),ae.twoP?"singleplayer":"multiplayer"),qe("#twoplab").textContent=ae.twoP?"1 player":"2 players",Wr(),Xr()}function Xr(){let r=ae.settings;Gr(qe("#sndic"),r.sound||r.music?"audioOn":"audioOff"),ji("[data-st=sound]").forEach(e=>{Gr(e,r.sound?"audioOn":"audioOff")}),ji("[data-st=music]").forEach(e=>Gr(e,r.music?"musicOn":"musicOff"));for(let e of ji(".rows [data-set]")){let t=e.dataset.set;if(t==="wipe"){e.textContent="Reset",e.dataset.sure="";continue}let i=r[t];e.textContent=t==="gfx"?{high:"High",low:"Light"}[i]||"Automatic":i?"On":"Off",e.className="pill "+(t==="gfx"?"blue":i?"green":"grey")}}var Tp;function Vn(r){let e=qe("#toast");e.textContent=r,e.classList.add("on"),clearTimeout(Tp),Tp=setTimeout(()=>e.classList.remove("on"),2400)}function qi(r){ji(".modal").forEach(e=>e.classList.toggle("on",e.id==="m-"+r)),Xi.classList.toggle("modal-on",!!r)}var jo=()=>qe(".modal.on")?.id.slice(2);function Xo(){let r=qe("#modes");r.innerHTML="";for(let e in Zt){let t=document.createElement("button");t.className=`${e}${ae.mode===e?" on":""}`,t.innerHTML=`<img alt="" src="${kn(`thumb/${e}.webp`)}"><b>${Zt[e].label}</b><small>${Zt[e].sub}</small>`,t.onclick=()=>{Xe("toggle"),ae.mode=e,Gt(),Xo(),Xi.dispatchEvent(new Event("mode"))},r.append(t)}qe("#modefoot").textContent=ae.best[ae.mode]?`Your best on ${Zt[ae.mode].label}: ${ae.best[ae.mode]}`:`No best score on ${Zt[ae.mode].label} yet`}function qo(){let r=qe("#goals"),e=r.scrollTop,t=ho.map(s=>({a:s,s:Oo(s)})),i=s=>s.s.claimed?2:s.s.done?0:1;t.sort((s,a)=>i(s)-i(a)),r.innerHTML="";for(let{a:s,s:a}of t){let o=document.createElement("div");o.className="goal"+(a.claimed?" got":a.done?" done":"");let l={star:'<i class="star"></i>',gift:'<i class="gift"></i>',time:'<i class="ic" data-ic="fastForward"></i>',near:'<i class="ic" data-ic="target"></i>',jump:'<i class="ic" data-ic="arrowUp"></i>',two:'<i class="ic" data-ic="multiplayer"></i>',crash:'<i class="ic" data-ic="warning"></i>',sled:""}[s.icon];o.innerHTML=`<div class="pic ${s.icon}"${s.sled?` style="background-image:url('${kn(`thumb/s_${s.sled}.webp`)}')"`:""}>${l}</div><h4>${s.name}</h4><div class="g"><div class="d">${s.desc}</div><div class="meter"><i style="width:${Math.max(4,a.v/s.goal*100)}%"></i><span>${Math.floor(a.v)} / ${s.goal}</span></div></div><div class="act"></div><div class="rw"><i class="gift"></i>+${s.reward}</div>`;let c=document.createElement("button");c.className="pill "+(a.claimed?"grey":a.done?"green":"grey"),c.textContent=a.claimed?"Done":a.done?"Claim":"Locked",c.disabled=!a.done||a.claimed,c.onclick=()=>Yo([s]),o.querySelector(".act").append(c),r.append(o)}Hs(r),r.scrollTop=e;let n=kr().length;qe("#claimall").hidden=!n,qe("#claimall").textContent=`Claim all (${n})`,Wr()}function Yo(r){let e=0;for(let t of r)Oo(t).done&&!ae.claimed.includes(t.id)&&(ae.claimed.push(t.id),e+=t.reward);e&&(ae.gifts+=e,Gt(),Xe("claim"),qo(),Wr(!0),Vn(`+${e} gifts`))}function qr(r,e){let t=Et[r],i=ae.owned.includes(t.id),n=e?"sled2":"sled";qe("#sname").textContent=t.name,qe("#snote").textContent=t.note,ji("#ptabs button").forEach(a=>a.classList.toggle("on",+a.dataset.pick===e));let s=qe("#buy");i&&ae[n]===t.id?s.innerHTML='<span class="sel">Selected</span>':i?s.innerHTML='<button class="pill blue" data-go="pick">Select</button>':s.innerHTML=`<button class="pill ${ae.gifts>=t.price?"green":"grey"}" data-go="buy">Buy <i class="gift"></i>${t.price}</button>`,qe("#dots").innerHTML=Et.map((a,o)=>`<i class="${ae.owned.includes(a.id)?"own":""}${o===r?" on":""}"></i>`).join(""),Wr()}var zs=[qe("#h0"),qe("#h1")],Vg={reset(r){Xi.classList.toggle("duo",r);for(let e of zs)e.querySelector(".g").textContent="0",e.querySelector(".pts").className="pts",e.querySelector(".pop").innerHTML="";ji(".card").forEach(e=>e.className="card"),qe("#duel .slide").classList.add("hide"),qe("#place").className="",qe("#hint").textContent=""},gift(r,e){let t=zs[r].querySelector(".purse");t.querySelector(".g").textContent=e,t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")},points(r,e){let t=zs[r].querySelector(".pts");t.querySelector("span").textContent=e,t.classList.add("on"),t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit")},pop(r,e,t){let i=zs[r].querySelector(".pop"),n=document.createElement("span");for(n.textContent=e,n.className=t;i.children.length>1;)i.firstChild.remove();i.append(n),setTimeout(()=>n.remove(),950)},place(r){let e=qe("#place");e.innerHTML=Xi.classList.contains("duo")?`<span>${r}</span><span>${r}</span>`:`<span>${r}</span>`,e.classList.remove("on"),e.offsetWidth,e.classList.add("on")},card(r,e,t,i){let n=qe("#c"+r);n.innerHTML=`<h2>${e}</h2><p><i class="star"></i>Score<b>${i.score}</b></p><p><i class="gift"></i>Gifts<b>${i.gifts}</b></p><p><i class="ic" data-ic="fastForward"></i>Time<b>${Gg(i.time)}</b></p>`,Hs(n),n.className=`card on ${t}`,zs[r].querySelector(".pts").classList.remove("on")}},Gg=r=>`${Math.floor(r/60)}:${(r%60).toFixed(1).padStart(4,"0")}`;function jh(r,e,t){qe("#rs").textContent=r,qe("#rb").textContent=ae.best[ae.mode],qe("#rg").textContent="+"+e,qe("#rmode").textContent=`${Zt[ae.mode].label} mode`,Wr()}var{$:Rt,$$:Ap,hud:xn}=Zo,Ys=new URLSearchParams(location.search),Rp=Ys.has("bot"),Zs=Rt("#app"),Yi=1/60,qn=(r,e,t)=>new T(r,e,t),Kh=[];addEventListener("error",r=>Kh.push(r.message));addEventListener("unhandledrejection",r=>Kh.push(String(r.reason)));Zs.classList.toggle("touch",Do);Wo();Hs();Do&&Ap(".slide span").forEach(r=>r.textContent=r.textContent.replace("Click","Tap"));Rt("#loadtip").textContent=["Letting go of the keys does not straighten the sled. Steer back!","Logs, fences and cracks can be jumped. Trees cannot.","Snowballs keep to their own lane. So should you.","Gifts float in line with a safe way down."][Math.floor(Math.random()*4)];var dt,yt,Zr,jt,Kt,Zi,Ye,ft=[],bi=0,Vs=null,Xt=0,yn=0,Yh="lobby",Mi=2,yi=70,Gn=0,_i=!1,Yn=0;var Wg=Ys.has("seed")?+Ys.get("seed"):0,Cp=qn(0,Math.cos(Vi.slope),Math.sin(Vi.slope)),Ep=new we,Qo=class{constructor(e){this.i=e,this.cam=new gt(Vi.fov,1.7,.05,900),this.mesh=new Br(yt.scene,"oldtimer"),this.trail=new Io(yt.scene,yt.tm),this.bot=new Ro({line:!0})}reset(e,t,i){this.sled=new Fr(e,t),this.mesh.clear(),this.mesh.set(i),this.trail.reset(),this.p={x:this.sled.x,s:this.sled.s,y:this.sled.y,yaw:0},this.pitch=0,this.roll=0,this.cy=this.sled.y,this.cp=0,this.dip=0,this.dv=0,this.shake=0,this.intro=0,this.crashT=0,this.gi=0,this.gt=-9,this.bot.seq=null,this.bot.wait=0,this.out=!1,this.vis(!0)}vis(e){this.mesh.show(e),this.trail.m.visible=e}step(e){let t=this.sled,i=Rp||this.auto?this.bot.drive(t,e):mp(this.i);this.p={x:t.x,s:t.s,y:t.y,yaw:t.yaw},t.step(e,i.steer,i.jump)}place(e,t){let i=this.sled,n=this.p,s=Ye.t,a=Ke(n.x,i.x,e),o=Ke(n.s,i.s,e),l=Ke(n.y,i.y,e),c=Ke(n.yaw,i.yaw,e);this.at={x:a,s:o,y:l,yaw:c};let h=Math.sin(c),u=Math.cos(c),d=.75,p=s.at(a,o),m=Math.atan((s.at(a+h*d,o+u*d)-s.at(a-h*d,o-u*d))/(2*d)),g=Math.atan(s.at(a+u*.5,o-h*.5)-s.at(a-u*.5,o+h*.5)),f=i.air?Math.atan2(i.vy,Math.max(6,i.v))*.55+.05:Ue(m,-.6,.6);this.pitch+=(f-this.pitch)*(1-Math.exp(-(i.air?5:16)*t)),this.roll+=((i.air?0:Ue(g,-.4,.4))-i.turn*.17-this.roll)*(1-Math.exp(-9*t)),this.mesh.roll+=i.v*t/.46,i.dead||this.mesh.place(a,l+.05,-o,c,this.pitch,this.roll,l-p,bi),this.cy+=(l-this.cy)*(1-Math.exp(-(l>this.cy?15:22)*t)),this.cp+=(this.pitch-this.cp)*(1-Math.exp(-7*t));for(let v=Math.min(t,.12);v>1e-5;v-=1/90){let x=Math.min(v,.011111111111111112);this.dv+=(-this.dip*190-this.dv*17)*x,this.dip=Ue(this.dip+this.dv*x,-.4,.25)}this.shake*=Math.exp(-5*t)}chase(e,t){let i=this.at,n=this.sled,s=Math.sin(i.yaw),a=-Math.cos(i.yaw),o=this.shake;e.fov=(t<.7?74:t<1?66:Vi.fov)+Ue((n.v-9)*.45,0,8)+(n.air?1.5:0),e.aspect=t,e.up.copy(Cp),e.position.set(i.x-s*Vi.back+(Math.random()-.5)*o,this.cy+Vi.h+this.dip+(Math.random()-.5)*o,-i.s-a*Vi.back);let l=Vi.pitch-this.cp*.6-this.dip*.1;e.lookAt(e.position.x+s,e.position.y-Math.tan(l),e.position.z+a)}camera(e,t){let i=this.cam,n=this.sled;if(this.chase(i,e),this.intro<1&&Vs){this.intro=Math.min(1,this.intro+t/1.25);let s=Lt(this.intro),a=i.position.clone(),o=i.quaternion.clone();i.position.lerpVectors(Vs.pos,a,s),i.quaternion.slerpQuaternions(Vs.q,o,s),i.fov=Ke(Vs.fov,i.fov,s)}if(n.dead){this.crashT+=t;let s=Lt(this.crashT/.75),a=i.position.clone(),o=i.quaternion.clone(),l=this.over||this.overhead(),c=this.crashT*.05,h=qn(l.x-Math.sin(c)*.6,l.y,l.z);Ep.lookAt(h,qn(l.x,l.y-5,l.z-1.5),qn(Math.sin(.25+c),0,-Math.cos(.25+c))),i.position.lerpVectors(a,h,s),i.quaternion.slerpQuaternions(o,new ti().setFromRotationMatrix(Ep),s)}return i.updateProjectionMatrix(),i.updateMatrixWorld(),i}overhead(){let e=this.sled,t=Ye.t,i=null,n=-1e9;for(let s of[.6,1.8,3,4.2])for(let a of[0,-1.4,1.4]){let o=e.x+a,l=e.s-s,c=9;for(let u of Ye.chunks.values())for(let d of u.obj)Math.abs(d.s-l)<7&&d.t!=="gate"&&(c=Math.min(c,Math.hypot(d.x-o,d.s-l)-(d.v||1)));let h=Math.min(c,1.4)*2-s*.35-Math.abs(a)*.3;h>n&&(n=h,i=qn(o,Math.max(t.at(o,l),e.y)+4.4,-l))}return this.over=i}};function Kn(){let r=Wg||Math.random()*1e9|0;Ye=new Us(r,ae.mode,Ys.get("first")||void 0),yt.clear(),jt.clear(),Ye.ensure(260),yt.update(Ye,0,0,bi,99),Yn=0,Gn=0;let e=ae.twoP;ft[0].reset(Ye,e?-1.5:0,ae.sled),ft[0].over=null,e?(ft[1].reset(Ye,1.5,ae.sled2),ft[1].over=null):(ft[1].mesh.clear(),ft[1].vis(!1)),xn.reset(e),Ft.two=yt.two=e,Fs(),jg();for(let t of Mn())t.place(1,.016)}var Mn=()=>ae.twoP?ft:ft.slice(0,1);function jg(){Kt.text(`${Zt[ae.mode].label} mode`,ae.twoP?["2 players"]:[[ae.best[ae.mode],"Best"],[ae.plays,"Plays"]]);let r=ae.twoP?-3.7:-2.9,e=-.5;Kt.g.position.set(r,Ye.t.at(r,e)-.05,-e),Kt.g.rotation.y=.42}function Xg(){Bt("title"),Kt.g.visible=!1;for(let r of ft)r.vis(!1);Hn("m_lobby")}function Wn(r){el(()=>{typeof r=="function"&&r(),Kn(),Kt.g.visible=!0,jr(),Bt("lobby"),ks(),Hn("m_lobby")})}var js=0;function el(r){let e=Rt("#fade");js||(js=1,e.classList.add("on"),setTimeout(()=>{r(),requestAnimationFrame(()=>requestAnimationFrame(()=>{e.classList.remove("on"),js=0}))},170))}function qg(){if(Xe("go"),Hn("m_ride"),!ae.guide&&!Rp){ae.guide=!0,Gt(),Ip(!0);return}tl()}var Pp=!1;function Ip(r){Pp=r,Kt.g.visible=!1,Rt("#names").style.opacity=0,Zs.classList.toggle("duo",ae.twoP),Bt("guide")}function tl(){Fs(),Kt.g.visible=!0;for(let e of Mn())e.intro=0;let r=Op(innerWidth/innerHeight);Vs={pos:r.position.clone(),q:r.quaternion.clone(),fov:r.fov},Bt("run"),_i=!1,ae.plays++,Gt(),Yg()}var Yg=()=>{Rt("#names").style.opacity=0};function _n(r){r&&Wt()!=="run"||(_i=r,qi(r?"pause":null),zo(r),r&&(ks(),Fs(),Xr()))}var Xh={};function Zg(r){if(Xh[r])return Xh[r];let e=Vt[r].geo.attributes.color,t=[];for(let i=0;i<6;i++){let n=Math.floor((i+.5)/6*e.count)*4,s=e.array;t.push([0,1,2].map(a=>Math.pow(s[n+a]/255,1.8)+.03))}return Xh[r]=t}function Kg(r){let e=r.sled,t=r.at,i=e.dead.by==="crack";r.mesh.shatter(i?e.v:-e.v*.45,t.yaw),r.shake=.45,jt.burst(t.x,t.y+.2,-t.s,46,4.2,[Math.sin(t.yaw)*e.v*.15,-Math.cos(t.yaw)*e.v*.15]),jt.splinters(t.x,t.y,-t.s,34,[0,0],Zg(r.mesh.id)),Xe(i?"fall":Math.random()<.5?"crash1":"crash2",{vol:1}),Xe("snowhit",{vol:.8}),ks(),r.over=null;let n=ae.stats;if(n.crashes++,n.giftsTotal+=e.gifts,n.near+=e.near,n.jumps+=e.jumps,ae.gifts+=e.gifts,ae.twoP||(n.maxScore=Math.max(n.maxScore,e.score),n.maxTime=Math.max(n.maxTime,e.t)),r.out=!0,ae.twoP){if(!ft[1-r.i].out){Gt(),xn.card(r.i,"Down!","",{score:e.score,gifts:e.gifts,time:e.t});return}n.twoP++,Gt(),Bt("crash");let l=ft.map(h=>({score:h.sled.score,gifts:h.sled.gifts,time:h.sled.t})),c=l[0].score-l[1].score||l[0].time-l[1].time;setTimeout(()=>{if(Wt()!=="crash")return;Bt("duel"),l.forEach((u,d)=>{let p=Math.abs(c)<.02?0:d?-c:c;xn.card(d,p>0?"You win!":p<0?"You lose!":"A draw!",p>0?"win":"lose",u)}),Xe("win");let h=ft[c>0?0:1];jt.confetti(h.over.x,h.over.y-2,h.over.z,160,4),setTimeout(()=>Rt("#duel .slide").classList.remove("hide"),500)},900);return}let s=e.score>ae.best[ae.mode];s&&(ae.best[ae.mode]=e.score),Gt(),Bt("crash"),jh(e.score,e.gifts),setTimeout(()=>{if(Wt()==="crash")if(s){Rt("#nbscore").textContent=e.score,Rt("#nbmode").textContent=`${Zt[ae.mode].label} mode`,Bt("best"),Xe("best");let a=r.over;jt.confetti(a.x,a.y-2.2,a.z,230,6);let o=0,l=setInterval(()=>{if(Wt()!=="best"||++o>5)return clearInterval(l);jt.confetti(a.x,a.y-1.5,a.z,60,7)},650)}else Lp()},950)}function Lp(){Bt("results");for(let e of ft)e.mesh.clear();Xe("results");let r=kr().length;r&&setTimeout(()=>Wt()==="results"&&Vn(r===1?"1 goal ready to claim":`${r} goals ready to claim`),1300)}function Jg(){Yh=Wt(),el(()=>{yn=0,Xt=Math.max(0,Et.findIndex(r=>r.id===ae.sled)),Zi.show(Et[Xt].id),Zs.classList.toggle("two",ae.twoP),Zs.classList.remove("duo"),qr(Xt,yn),Bt("shop")})}function Kr(r){Xt=(Xt+r+Et.length)%Et.length,Zi.show(Et[Xt].id),qr(Xt,yn),Xe("toggle",{rate:r>0?1.06:.94})}function Zh(r){let e=Et[Xt],t=yn?"sled2":"sled";if(r&&!ae.owned.includes(e.id)){if(ae.gifts<e.price){Xe("nope");let i=Rt("#buy");i.classList.remove("shake"),i.offsetWidth,i.classList.add("shake"),Vn(`${e.price-ae.gifts} more gifts needed`);return}ae.gifts-=e.price,ae.owned.push(e.id),Xe("buy"),Zi.pop=1}else Xe("toggle");ae[t]=e.id,Gt(),qr(Xt,yn)}var jn={start:()=>Wn(),slide:qg,guideok:()=>{Pp?tl():(Kt.g.visible=!0,Bt("lobby"))},guide:()=>Ip(!1),difficulty:()=>{Xo(),qi("difficulty"),Xe("open")},goals:()=>{qo(),Rt("#goals").scrollTop=0,qi("goals"),Xe("open")},settings:()=>{Xr(),qi("settings"),Xe("open")},close:()=>{qi(null),Xe("close")},claimall:()=>Yo(kr()),twop:()=>{Wn(()=>{ae.twoP=!ae.twoP,Gt()})},sound:()=>{let r=ae.settings,e=!(r.sound||r.music);r.sound=r.music=e,Up()},full:()=>{let r=document;r.fullscreenElement?r.exitFullscreen():(r.documentElement.requestFullscreen||r.documentElement.webkitRequestFullscreen)?.call(r.documentElement)?.catch?.(()=>Vn("Full screen is not available here"))},shop:Jg,shopback:()=>el(()=>{Yh==="lobby"||Yh==="title"?(Kn(),Kt.g.visible=!0,jr(),Bt("lobby")):(Kn(),Kt.g.visible=!0,jr(),Bt("lobby"),Hn("m_lobby"))}),prev:()=>Kr(-1),next:()=>Kr(1),buy:()=>Zh(!0),pick:()=>Zh(!1),bestok:Lp,restart:()=>Wn(),lobby:()=>Wn(),duelok:()=>Wn(),pause:()=>_n(!0),resume:()=>_n(!1),again:()=>{_n(!1),el(()=>{Kn(),Kt.g.visible=!0,tl()})},quit:()=>{_n(!1),zo(!1),Wn()}},$g=new Set(["difficulty","goals","settings","close","slide","prev","next","buy","pick","claimall"]);function Up(){Gt(),Ho(ae.settings.sound),Vo(ae.settings.music),Xr()}document.addEventListener("click",r=>{ko();let e=r.target.closest("[data-go],[data-set],[data-pick]");if(!e||e.disabled)return;if(r.detail&&document.activeElement?.blur?.(),e.dataset.pick){yn=+e.dataset.pick,Xt=Math.max(0,Et.findIndex(i=>i.id===(yn?ae.sled2:ae.sled))),Zi.show(Et[Xt].id),qr(Xt,yn),Xe("toggle");return}if(e.dataset.set){let i=e.dataset.set,n=ae.settings;if(i==="wipe"){if(!e.dataset.sure){e.dataset.sure="1",e.textContent="Sure?",Xe("nope");return}No(),Xe("crash2"),qi(null),Wn(),Vn("Progress cleared");return}i==="gfx"?(n.gfx={auto:"high",high:"low",low:"auto"}[n.gfx]||"auto",Zn(n.gfx==="low"?1:n.gfx==="high"?3:Dp())):n[i]=!n[i],Up(),Xe("toggle");return}let t=e.dataset.go;$g.has(t)||Xe("click"),jn[t]?.()});Zs.addEventListener("mode",()=>{Wt()==="lobby"&&Kn(),jr()});Rt("#veil").addEventListener("click",()=>{jo()==="pause"?_n(!1):qi(null)});Ft.key=r=>{let e=jo(),t=Wt(),i=r.code,n=(i==="Enter"||i==="Space"||i==="NumpadEnter")&&!r.repeat;if(r.repeat&&t!=="run")return i==="Space";if(["Enter","Space"].includes(i)&&document.activeElement?.matches("button")&&(e||document.activeElement.closest("section, .modal"))&&document.activeElement.offsetParent&&document.activeElement.matches(":focus-visible"))return!1;if(ko(),i==="KeyM")return jn.sound(),!0;if(e)return i==="Escape"||e==="pause"&&(i==="KeyP"||n)?(e==="pause"?_n(!1):jn.close(),!0):!1;if(t==="run")return i==="Escape"||i==="KeyP"?(_n(!0),!0):!1;if(t==="shop"){if(i==="ArrowLeft"||i==="KeyA")Kr(-1);else if(i==="ArrowRight"||i==="KeyD")Kr(1);else if(n){let a=ae.owned.includes(Et[Xt].id);Zh(!a)}else if(i==="Escape")jn.shopback();else return!1;return!0}let s={title:"start",lobby:"slide",guide:"guideok",best:"bestok",results:"restart",duel:"duelok"}[t];return n&&s?(t==="duel"&&Rt("#duel .slide").classList.contains("hide")||js||(Xe("click"),jn[s]()),!0):i==="Escape"&&(t==="guide"||t==="results")?(jn.lobby(),!0):i.startsWith("Arrow")||i==="Space"};addEventListener("resize",qs);document.addEventListener("visibilitychange",()=>{Wh(document.hidden),document.hidden&&Wt()==="run"&&_n(!0)});document.addEventListener("contextmenu",r=>r.preventDefault());var Jh=[{hi:!1,pr:1,sn:220},{hi:!1,pr:1,sn:340},{hi:!0,pr:1,sn:700},{hi:!0,pr:1.5,sn:900}],il=[1,.86,.74,.64,.55,.47],Xn=!1,kt=0,Xs,Yr=[],Ko=0,Gs=0,Jo=0,Ws=0;function Zn(r){Mi=Ue(r,0,3);let e=Jh[Mi];if(yt.setQuality(e.hi),Zi.setQuality(e.hi),Zr.m.geometry.instanceCount=e.sn,jt.few=!e.hi,e.hi)kt=0;else for(kt=0;kt<3&&innerWidth*innerHeight*il[kt]**2>(Xn?45e4:9e5);)kt++;Ws=0,e.hi||Xs.free(),qs()}var Dp=()=>Xn?1:devicePixelRatio>1.4&&!Do?3:2;function qs(){Wo(),dt&&(dt.setPixelRatio(Math.min(Jh[Mi].pr,Math.max(1,devicePixelRatio))*il[kt]),dt.setSize(innerWidth,innerHeight,!1),Yr.length=0,Ko=Gs=Jo=0)}function Qg(r){let e=ae.settings.gfx;if(e!=="auto"&&(e!=="low"||Mi>1)||document.hidden||js||Wt()==="loading"||r>400||(Yr.push(r),Ko+=r,Ko<500||Yr.length<4))return;let t=Yr.sort((s,a)=>s-a)[Yr.length>>1];Yr.length=0,Ko=0,Gs=t>(Mi>1?23.5:25)?Gs+(t>45?2:1):0,Jo=t<(kt>3?24:20.5)?Jo+1:0;let n=t>31?innerWidth*il[4]>900||t>45?5:4:3;if(Gs>=2){if(Gs=0,Mi>1)return Zn(Mi===3&&t<32?2:1);if(kt<n)kt=Math.min(kt+(t>40?2:1),n),Ws++,qs();else if(Mi&&t>31){let s=kt,a=Ws;Zn(0),kt=s,Ws=a,qs()}}else Jo>=8*2**Math.min(Ws,5)&&Mi<2&&kt>0&&(kt--,qs())}var Np=new gt(46,1.7,.05,900);function Op(r){let e=Np,t=r<1,i=ae.twoP;e.aspect=r,e.fov=t?66:47;let n=Ye.t.at(0,-4);return e.up.copy(Cp).lerp(qn(0,1,0),.4).normalize(),t?(e.position.set(1.2,n+2.9,4+6.4),e.lookAt(-.9,n+.35,.6)):(e.position.set(i?.1:-.85,n+2.25+Math.sin(bi*.5)*.03,4+(i?5.6:4.6)),e.lookAt((i?-.35:-1.45)+Math.sin(bi*.35)*.04,n+(i?.62:.34),.4)),e.updateProjectionMatrix(),e.updateMatrixWorld(),e}var e0=new gt(50,1.7,.1,900);function t0(r){let e=e0;e.aspect=r,e.fov=r<1?68:50;let t=Ye.t.wave(yi);return e.up.set(0,1,0),e.position.set(-6+Math.sin(bi*.13)*2,t+11.5,-yi+9),e.lookAt(1.5,t-1,-yi-9),e.updateProjectionMatrix(),e.updateMatrixWorld(),e}var vn={n:0,js:0,max:0,draw:0};window.__cost=vn;function qh(r,e,t,i=0,n=0,s=innerWidth,a=innerHeight){Hh(Ye.t,e),Zr.view(r,t,r.aspect);let o=performance.now();Fp(yt.scene,r,i,n,s,a),vn.draw+=performance.now()-o}function Fp(r,e,t,i,n,s){let a=n<innerWidth||s<innerHeight,o=dt.getPixelRatio();dt.setViewport(t,i,n,s),dt.setScissor(t,i,n,s),dt.setScissorTest(a),Jh[Mi].hi?Xs.draw(Math.round(t*o),Math.round(i*o),Math.round(n*o),Math.round(s*o),r,e):dt.render(r,e)}function i0(){if(!ae.twoP)return;let r=Ap("#names b");Rt("#names").style.opacity=1,ft.forEach((e,t)=>{let i=qn(e.at.x,e.at.y+1.05,-e.at.s).project(Np);r[t].style.left=(i.x*.5+.5)*100+"%",r[t].style.top=(.5-i.y*.5)*100+"%"})}function n0(r){let e=r.sled,t=r.at,i=r.i,n=ae.twoP?i?.35:-.35:0;for(let[s,a,o]of e.ev)if(s==="jump")Xe("jump",{pan:n}),jt.burst(e.x,e.y,-e.s,14,1.9,[Math.sin(e.yaw)*e.v*.5,-Math.cos(e.yaw)*e.v*.5]),r.dv-=.9;else if(s==="land"){let l=Ue(a/9);(a>1.6||o>.35)&&(Xe(l>.55?"landbig":"land",{vol:.45+l*.6,pan:n}),jt.burst(e.x,e.y,-e.s,10+l*34,1.6+l*2.4,[Math.sin(e.yaw)*e.v*.6,-Math.cos(e.yaw)*e.v*.6]),r.dv-=.8+l*2.6,r.shake=Math.max(r.shake,l*.05))}else s==="gift"?(r.gi=e.t-r.gt<1.6?Math.min(2,r.gi+1):0,r.gt=e.t,Xe("gift"+(r.gi+1),{pan:n,vary:0,gap:.02}),jt.sparkle(a.x,a.y+.2,-a.s,-e.v),xn.gift(i,e.gifts),xn.pop(i,"+1","gf")):s==="near"?(Xe("near",{pan:a*.8,vol:.9}),xn.pop(i,["Close!","Phew!","So close!"][e.near%3],"near")):s==="point"?(xn.points(i,a),Xe("point",{vol:.35,vary:0,pan:n})):s==="crash"&&Kg(r);e.ev.length=0}function r0(){let r=Mn().filter(a=>!a.sled.dead),e=0,t=0,i=0,n=0,s=0;for(let a of r){let o=a.sled;n=Math.max(n,o.v),o.air||(e=Math.max(e,.16+Ue(o.v/26)*.34),t=Math.max(t,Math.abs(o.turn)*.42*Ue(o.v/14,.4,1))),i=Math.max(i,Ue((o.v-5)/22)*.42+(o.air?.12:0));for(let l of Ye.balls)l.vs>.5&&(s=Math.max(s,Ue(1-Math.hypot(l.x-o.x,l.s-o.s)/34)*.8))}Vr("slide",e,.86+n*.016),Vr("carve",t,.9+n*.012),Vr("wind",i,.8+n*.02),Vr("roll",s,.9+n*.01)}function Bp(r){Yn=Math.min(Yn+r,.12);let e=Mn();for(;Yn>=Yi;){Yn-=Yi;let t=e.filter(i=>!i.sled.dead);if(t.length){let i=Math.max(...t.map(n=>n.sled.s));Ye.ensure(i+290),dp(Ye,i,Yi);for(let n of t)n.step(Yi),n.at={x:n.sled.x,s:n.sled.s,y:n.sled.y,yaw:n.sled.yaw},n.sled.dead||(n.trail.step(n.sled,Ye.t),jt.spray(n.sled,Yi,n.sled.y)),n0(n);Ye.drop(Math.min(...e.map(n=>n.sled.s))-45)}for(let i of e)i.mesh.step(Yi,(n,s)=>Ye.t.at(n,s));jt.step(Yi)}}function $o(r){requestAnimationFrame($o);let e=Math.min(200,r-($o.l||r-16));$o.l=r,Qg(e);let t=Math.min(.1,e/1e3)*(window.__sr?.speed||1),i=Wt(),n=innerWidth/innerHeight;if(i==="loading")return;if(vn.calls=dt.info.render.calls,vn.tris=dt.info.render.triangles,dt.info.reset(),_i||(bi+=t,Me.uTime.value=bi),i==="shop"){let g=Zi.frame(t,bi,n);Fp(Zi.scene,g,0,0,innerWidth,innerHeight);return}if(i==="title"){yi+=t*1.7,Ye.ensure(yi+220),Ye.drop(yi-50),Zr.step(t,0,0,-2),yt.update(Ye,yi-14,yi,bi,1),yt.sky(t,yi,1.7,dt.domElement.width,Ye.t),qh(t0(n),yi,[0,0,-2]);return}let s=performance.now(),a=i==="run"||i==="crash"||i==="best"||i==="results"||i==="duel",o=Mn();a&&!_i&&Bp(t);let l=a?Yn/Yi:1;for(let g of o)g.place(l,_i?1e-4:t);let c=Math.min(...o.map(g=>g.at.s)),h=Math.max(...o.map(g=>g.at.s)),u=o.filter(g=>!g.sled.dead);_i||Zr.step(t,0,0,0),yt.update(Ye,c,h,bi,1),yt.sky(_i?0:t,a?h:0,a&&!_i?Math.max(0,...o.map(g=>g.sled.dead?0:g.sled.v)):0,dt.domElement.width,Ye.t);let d=performance.now()-s;if(vn.n++,vn.js+=d,vn.max=Math.max(vn.max,d),a){i==="run"&&!_i&&r0(),Kt.g.visible=c<40;let g=h;for(;Ye.names[Gn]&&g>(Gn?Ye.names[Gn].s:Pi-26);)xn.place(Ye.names[Gn].st.name),Gn&&Xe("gate",{vol:.7,vary:0}),Gn++}if(!a){let g=Op(n);i0(),qh(g,0,[0,0,0]);return}let p=o.length>1,m=p&&n<.95;o.forEach((g,f)=>{let v=innerWidth/(p&&!m?2:1),x=innerHeight/(m?2:1),_=m?0:f*v,y=m?(1-f)*x:0,A=v/x,E=g.camera(A,_i?0:t),P=g.sled,R=P.dead?0:P.v;qh(E,g.at.s,[Math.sin(P.yaw)*R,P.air?P.vy:0,-Math.cos(P.yaw)*R],_,y,v,x)})}(async()=>{try{dt=new ja({canvas:Rt("#gl"),antialias:!1,powerPreference:"high-performance"})}catch{Rt("#loadtip").textContent="Sled Rush needs 3D graphics, and this browser has them switched off.";return}dt.outputColorSpace=hn,dt.autoClear=!0,dt.info.autoReset=!1;try{let n=dt.getContext(),s=n.getExtension("WEBGL_debug_renderer_info");Xn=!Ys.has("gpu")&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n.getParameter(s?s.UNMASKED_RENDERER_WEBGL:n.RENDERER))}catch{}Xs=new Mo(dt,Xn);let r=8,e=0,t=()=>{Rt("#loadbar").style.width=6+ ++e/r*94+"%"};await document.fonts.load("40px 'Lilita One'").catch(()=>{}),await Xd(["kit_props","kit_sleds"],t),await hp(t),yt=new Ao(dt,!0,Xn),Zr=new Co(yt.scene,900),Xs.late(Zr.m),jt=new Po(yt.scene),Kt=new Lo(yt.scene),Zi=new Uo(yt),ft=[new Qo(0),new Qo(1)],gp(Rt("#hud")),ae.settings.gfx==="low"?Zn(1):ae.settings.gfx==="high"?Zn(3):Zn(Dp()),Ho(ae.settings.sound),Vo(ae.settings.music),Et.some(n=>n.id===ae.sled)||(ae.sled="oldtimer"),Kn(),Xg();let i=(n,s=60)=>{let a=0;for(let o of Mn())o.auto=!0;for(;a++<s*60&&!Mn().every(o=>o.sled.dead)&&(Yn=0,Bp(Yi+1e-6),!(n&&n(ft[0].sled,Ye))););for(let o of Mn())o.auto=!1,o.at=null,o.place(1,.2),o.cy=o.sled.y,o.cp=o.pitch;return yt.update(Ye,ft[0].sled.s,ft[0].sled.s,bi,99),ft[0].sled.s};Object.defineProperties(window.__sr=window.__sr||{},Object.getOwnPropertyDescriptors({save:ae,players:ft,act:jn,ui:Zo,snd:Go,errs:Kh,SLEDS:Et,view:yt,R:dt,shop:Zi,bits:jt,smoothing:Xs,get world(){return Ye},World:Us,get level(){return Mi},get res(){return il[kt]},get soft(){return Xn},set soft(n){Xn=n},setLevel:Zn,skip:i,newHill:Kn,go:tl,turn:Kr,setShop:n=>{Xt=n,Kr(0)},titleAt:n=>{yi=n},get state(){return Wt()},get paused(){return _i}})),requestAnimationFrame($o)})();
