var Ru=0,Cu=1,hi=2;var Al=1,Rl=2;var nn=100,Pu=101,Iu=102;var Lu=200,Uu=201,Du=202,Nu=203,Ja=204,Ka=205,zu=206,Ou=207,ku=208,Fu=209,Bu=210,Hu=211,Vu=212,Gu=213,Wu=214,Xu=0,ju=1,qu=2,$u=3,Yu=4,Zu=5,Ju=6,Ku=7;var Mc=300,Fn=301,Bn=302,Qa=303,eo=304,Xr=306,ps=1e3,fs=1001,to=1002,jt=1003,Qu=1004;var Fs=1005;var Ut=1006,hs=1007;var Xt=1008;var Oi=1009,bc=1010,Sc=1011,ms=1012,Cl=1013,an=1014,_i=1015,As=1016,Pl=1017,Il=1018,Hn=1020,wc=35902,Tc=1021,Ec=1022,si=1023,Ac=1024,Rc=1025,gs=1026,Vn=1027,Cc=1028,Ll=1029,Pc=1030,Ul=1031;var Dl=1033,mr=33776,gr=33777,vr=33778,xr=33779,io=35840,no=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,ho=37808,co=37809,uo=37810,po=37811,fo=37812,mo=37813,go=37814,vo=37815,xo=37816,_o=37817,yo=37818,Mo=37819,bo=37820,So=37821,_r=36492,wo=36494,To=36495,Ic=36283,Eo=36284,Ao=36285,Ro=36286;var Mr=2300,Co=2301,xa=2302,_h=2400,yh=2401,Mh=2402;var Ui="",Lt="srgb",Fi="srgb-linear",jr="linear",Ge="srgb";var Sn=7680;var Nl=7682;var zl=514;var ed=512,td=513,id=514,nd=515,sd=516,rd=517,ad=518,od=519,bh=35044,Ol=35048;var ri="300 es",Gn=2e3,br=2001,ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,r=i.length;n<r;n++)i[n].call(this,e);e.target=null}}},xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yr=Math.PI/180,Po=180/Math.PI;function $n(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(xt[255&s]+xt[s>>8&255]+xt[s>>16&255]+xt[s>>24&255]+"-"+xt[255&e]+xt[e>>8&255]+"-"+xt[e>>16&15|64]+xt[e>>24&255]+"-"+xt[63&t|128]+xt[t>>8&255]+"-"+xt[t>>16&255]+xt[t>>24&255]+xt[255&i]+xt[i>>8&255]+xt[i>>16&255]+xt[i>>24&255]).toLowerCase()}function vt(s,e,t){return Math.max(e,Math.min(t,s))}function ld(s,e){return(s%e+e)%e}function _a(s,e,t){return(1-t)*s+t*e}function ts(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function St(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var ne=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ae=class s{constructor(e,t,i,n,r,a,o,l,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,h)}set(e,t,i,n,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=n,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=n[0],m=n[3],g=n[6],x=n[1],_=n[4],y=n[7],M=n[2],b=n[5],A=n[8];return r[0]=a*v+o*x+l*M,r[3]=a*m+o*_+l*b,r[6]=a*g+o*y+l*A,r[1]=h*v+c*x+u*M,r[4]=h*m+c*_+u*b,r[7]=h*g+c*y+u*A,r[2]=d*v+f*x+p*M,r[5]=d*m+f*_+p*b,r[8]=d*g+f*y+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*r*c+i*o*l+n*r*h-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*a-o*h,d=o*l-c*r,f=h*r-a*l,p=t*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(n*h-c*i)*v,e[2]=(o*i-n*a)*v,e[3]=d*v,e[4]=(c*t-n*l)*v,e[5]=(n*r-o*t)*v,e[6]=f*v,e[7]=(i*l-h*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-n*h,n*l,-n*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ya.makeScale(e,t)),this}rotate(e){return this.premultiply(ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ya=new Ae;function Lc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hd(){let s=Sr("canvas");return s.style.display="block",s}var Sh={};function ls(s){s in Sh||(Sh[s]=!0,console.warn(s))}var ke={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(s,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Ge&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ge&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?jr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function yi(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function On(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var wh=[.64,.33,.3,.6,.15,.06],Th=[.2126,.7152,.0722],Eh=[.3127,.329],Ah=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),wn;ke.define({[Fi]:{primaries:wh,whitePoint:Eh,transfer:jr,toXYZ:Ah,fromXYZ:Rh,luminanceCoefficients:Th,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:wh,whitePoint:Eh,transfer:Ge,toXYZ:Ah,fromXYZ:Rh,luminanceCoefficients:Th,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}});var Io=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wn===void 0&&(wn=Sr("canvas")),wn.width=e.width,wn.height=e.height;let i=wn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=wn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=255*yi(r[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*yi(t[i]/255)):t[i]=yi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cd=0,wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ma(n[a].image)):r.push(Ma(n[a]))}else r=Ma(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ma(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Io.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ud=0,wt=class s extends ki{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=1001,n=1001,r=1006,a=1008,o=1023,l=1009,h=s.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=$n(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ps:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ps:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wt.DEFAULT_IMAGE=null,wt.DEFAULT_MAPPING=Mc,wt.DEFAULT_ANISOTROPY=1;var Be=class s{constructor(e=0,t=0,i=0,n=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(h+1)/2,y=(f+1)/2,M=(g+1)/2,b=(c+d)/4,A=(u+v)/4,P=(p+m)/4;return _>y&&_>M?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=b/i,r=A/i):y>M?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=b/n,r=P/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=A/r,n=P/r),this.set(i,n,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-v)/x,this.z=(d-c)/x,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lo=class extends ki{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Be(0,0,e,t),this.scissorTest=!1,this.viewport=new Be(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new wt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new wr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends Lo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Tr=class extends wt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=jt,this.minFilter=jt,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends wt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=jt,this.minFilter=jt,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=h,e[t+2]=c,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=p,void(e[t+3]=v);if(u!==v||l!==d||h!==f||c!==p){let m=1-o,g=l*d+h*f+c*p+u*v,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let M=Math.sqrt(_),b=Math.atan2(M,g*x);m=Math.sin(m*b)/M,o=Math.sin(o*b)/M}let y=o*x;if(l=l*m+d*y,h=h*m+f*y,c=c*m+p*y,u=u*m+v*y,m===1-o){let M=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=M,h*=M,c*=M,u*=M}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+c*u+l*f-h*d,e[t+1]=l*p+c*d+h*u-o*f,e[t+2]=h*p+c*f+o*d-l*u,e[t+3]=c*p-o*u-l*d-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+h)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-h)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+n*h-r*l,this._y=n*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-t)*c)/h,d=Math.sin(t*c)/h;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*n-o*i),c=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=n+l*u+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ba.copy(this).projectOnVector(e),this.sub(ba)}reflect(e){return this.sub(ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ba=new R,Ch=new ai,oi=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vt):Vt.fromBufferAttribute(r,a),Vt.applyMatrix4(e.matrixWorld),this.expandByPoint(Vt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bs.copy(i.boundingBox)),Bs.applyMatrix4(e.matrixWorld),this.union(Bs)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vt),Vt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(is),Hs.subVectors(this.max,is),Tn.subVectors(e.a,is),En.subVectors(e.b,is),An.subVectors(e.c,is),Ai.subVectors(En,Tn),Ri.subVectors(An,En),Yi.subVectors(Tn,An);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Yi.z,Yi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Yi.z,0,-Yi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Yi.y,Yi.x,0];return!!Sa(t,Tn,En,An,Hs)&&(t=[1,0,0,0,1,0,0,0,1],!!Sa(t,Tn,En,An,Hs)&&(Vs.crossVectors(Ai,Ri),t=[Vs.x,Vs.y,Vs.z],Sa(t,Tn,En,An,Hs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Vt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pi=[new R,new R,new R,new R,new R,new R,new R,new R],Vt=new R,Bs=new oi,Tn=new R,En=new R,An=new R,Ai=new R,Ri=new R,Yi=new R,is=new R,Hs=new R,Vs=new R,Zi=new R;function Sa(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Zi.fromArray(s,r);let o=n.x*Math.abs(Zi.x)+n.y*Math.abs(Zi.y)+n.z*Math.abs(Zi.z),l=e.dot(Zi),h=t.dot(Zi),c=i.dot(Zi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var dd=new oi,ns=new R,wa=new R,At=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):dd.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ns.subVectors(e,this.center);let t=ns.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(ns,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ns.copy(e.center).add(wa)),this.expandByPoint(ns.copy(e.center).sub(wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new R,Ta=new R,Gs=new R,Ci=new R,Ea=new R,Ws=new R,Aa=new R,Wn=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ta.copy(e).add(t).multiplyScalar(.5),Gs.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(Ta);let r=.5*e.distanceTo(t),a=-this.direction.dot(Gs),o=Ci.dot(this.direction),l=-Ci.dot(Gs),h=Ci.lengthSq(),c=Math.abs(1-a*a),u,d,f,p;if(c>0)if(u=a*l-o,d=a*o-l,p=r*c,u>=0)if(d>=-p)if(d<=p){let v=1/c;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ta).addScaledVector(Gs,d),f}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let i=fi.dot(this.direction),n=fi.dot(fi)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,n=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,n=(e.min.x-d.x)*h),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),i>a||r>n?null:((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,i,n,r){Ea.subVectors(t,e),Ws.subVectors(i,e),Aa.crossVectors(Ea,Ws);let a,o=this.direction.dot(Aa);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ci.subVectors(this.origin,e);let l=a*this.direction.dot(Ws.crossVectors(Ci,Ws));if(l<0)return null;let h=a*this.direction.dot(Ea.cross(Ci));if(h<0||l+h>o)return null;let c=-a*Ci.dot(Aa);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class s{constructor(e,t,i,n,r,a,o,l,h,c,u,d,f,p,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,h,c,u,d,f,p,v,m)}set(e,t,i,n,r,a,o,l,h,c,u,d,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Rn.setFromMatrixColumn(e,0).length(),r=1/Rn.setFromMatrixColumn(e,1).length(),a=1/Rn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*c,f=a*u,p=o*c,v=o*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=f+p*h,t[5]=d-v*h,t[9]=-o*l,t[2]=v-d*h,t[6]=p+f*h,t[10]=a*l}else if(e.order==="YXZ"){let d=l*c,f=l*u,p=h*c,v=h*u;t[0]=d+v*o,t[4]=p*o-f,t[8]=a*h,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=f*o-p,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*c,f=l*u,p=h*c,v=h*u;t[0]=d-v*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*c,t[9]=v-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*c,f=a*u,p=o*c,v=o*u;t[0]=l*c,t[4]=p*h-f,t[8]=d*h+v,t[1]=l*u,t[5]=v*h+d,t[9]=f*h-p,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*h,p=o*l,v=o*h;t[0]=l*c,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*h,p=o*l,v=o*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=d*u+v,t[5]=a*c,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*c,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pd,e,fd)}lookAt(e,t,i){let n=this.elements;return Tt.subVectors(e,t),Tt.lengthSq()===0&&(Tt.z=1),Tt.normalize(),Pi.crossVectors(i,Tt),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Tt.x+=1e-4:Tt.z+=1e-4,Tt.normalize(),Pi.crossVectors(i,Tt)),Pi.normalize(),Xs.crossVectors(Tt,Pi),n[0]=Pi.x,n[4]=Xs.x,n[8]=Tt.x,n[1]=Pi.y,n[5]=Xs.y,n[9]=Tt.y,n[2]=Pi.z,n[6]=Xs.z,n[10]=Tt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],x=i[3],_=i[7],y=i[11],M=i[15],b=n[0],A=n[4],P=n[8],N=n[12],z=n[1],H=n[5],B=n[9],X=n[13],O=n[2],j=n[6],$=n[10],te=n[14],ee=n[3],he=n[7],ge=n[11],Q=n[15];return r[0]=a*b+o*z+l*O+h*ee,r[4]=a*A+o*H+l*j+h*he,r[8]=a*P+o*B+l*$+h*ge,r[12]=a*N+o*X+l*te+h*Q,r[1]=c*b+u*z+d*O+f*ee,r[5]=c*A+u*H+d*j+f*he,r[9]=c*P+u*B+d*$+f*ge,r[13]=c*N+u*X+d*te+f*Q,r[2]=p*b+v*z+m*O+g*ee,r[6]=p*A+v*H+m*j+g*he,r[10]=p*P+v*B+m*$+g*ge,r[14]=p*N+v*X+m*te+g*Q,r[3]=x*b+_*z+y*O+M*ee,r[7]=x*A+_*H+y*j+M*he,r[11]=x*P+_*B+y*$+M*ge,r[15]=x*N+_*X+y*te+M*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+r*l*u-n*h*u-r*o*d+i*h*d+n*o*f-i*l*f)+e[7]*(+t*l*f-t*h*d+r*a*d-n*a*f+n*h*c-r*l*c)+e[11]*(+t*h*u-t*o*f-r*a*u+i*a*f+r*o*c-i*h*c)+e[15]*(-n*o*c-t*l*u+t*o*d+n*a*u-i*a*d+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],x=u*m*h-v*d*h+v*l*f-o*m*f-u*l*g+o*d*g,_=p*d*h-c*m*h-p*l*f+a*m*f+c*l*g-a*d*g,y=c*v*h-p*u*h+p*o*f-a*v*f-c*o*g+a*u*g,M=p*u*l-c*v*l-p*o*d+a*v*d+c*o*m-a*u*m,b=t*x+i*_+n*y+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return e[0]=x*A,e[1]=(v*d*r-u*m*r-v*n*f+i*m*f+u*n*g-i*d*g)*A,e[2]=(o*m*r-v*l*r+v*n*h-i*m*h-o*n*g+i*l*g)*A,e[3]=(u*l*r-o*d*r-u*n*h+i*d*h+o*n*f-i*l*f)*A,e[4]=_*A,e[5]=(c*m*r-p*d*r+p*n*f-t*m*f-c*n*g+t*d*g)*A,e[6]=(p*l*r-a*m*r-p*n*h+t*m*h+a*n*g-t*l*g)*A,e[7]=(a*d*r-c*l*r+c*n*h-t*d*h-a*n*f+t*l*f)*A,e[8]=y*A,e[9]=(p*u*r-c*v*r-p*i*f+t*v*f+c*i*g-t*u*g)*A,e[10]=(a*v*r-p*o*r+p*i*h-t*v*h-a*i*g+t*o*g)*A,e[11]=(c*o*r-a*u*r-c*i*h+t*u*h+a*i*f-t*o*f)*A,e[12]=M*A,e[13]=(c*v*n-p*u*n+p*i*d-t*v*d-c*i*m+t*u*m)*A,e[14]=(p*o*n-a*v*n-p*i*l+t*v*l+a*i*m-t*o*m)*A,e[15]=(a*u*n-c*o*n+c*i*l-t*u*l-a*i*d+t*o*d)*A,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,u=o+o,d=r*h,f=r*c,p=r*u,v=a*c,m=a*u,g=o*u,x=l*h,_=l*c,y=l*u,M=i.x,b=i.y,A=i.z;return n[0]=(1-(v+g))*M,n[1]=(f+y)*M,n[2]=(p-_)*M,n[3]=0,n[4]=(f-y)*b,n[5]=(1-(d+g))*b,n[6]=(m+x)*b,n[7]=0,n[8]=(p+_)*A,n[9]=(m-x)*A,n[10]=(1-(d+v))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,r=Rn.set(n[0],n[1],n[2]).length(),a=Rn.set(n[4],n[5],n[6]).length(),o=Rn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],Gt.copy(this);let l=1/r,h=1/a,c=1/o;return Gt.elements[0]*=l,Gt.elements[1]*=l,Gt.elements[2]*=l,Gt.elements[4]*=h,Gt.elements[5]*=h,Gt.elements[6]*=h,Gt.elements[8]*=c,Gt.elements[9]*=c,Gt.elements[10]*=c,t.setFromRotationMatrix(Gt),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=2e3){let l=this.elements,h=2*r/(t-e),c=2*r/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n),f,p;if(o===Gn)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else{if(o!==br)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-r),p=-a*r/(a-r)}return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=2e3){let l=this.elements,h=1/(t-e),c=1/(i-n),u=1/(a-r),d=(t+e)*h,f=(i+n)*c,p,v;if(o===Gn)p=(a+r)*u,v=-2*u;else{if(o!==br)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=r*u,v=-1*u}return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rn=new R,Gt=new Ie,pd=new R(0,0,0),fd=new R(1,1,1),Pi=new R,Xs=new R,Tt=new R,Ph=new Ie,Ih=new ai,Mi=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ph,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},md=0,Lh=new R,Cn=new ai,mi=new Ie,js=new R,ss=new R,gd=new R,vd=new ai,Uh=new R(1,0,0),Dh=new R(0,1,0),Nh=new R(0,0,1),zh={type:"added"},xd={type:"removed"},Pn={type:"childadded",child:null},Ra={type:"childremoved",child:null},Dt=class s extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new R,t=new Mi,i=new ai,n=new R(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Ae}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cn.setFromAxisAngle(e,t),this.quaternion.multiply(Cn),this}rotateOnWorldAxis(e,t){return Cn.setFromAxisAngle(e,t),this.quaternion.premultiply(Cn),this}rotateX(e){return this.rotateOnAxis(Uh,e)}rotateY(e){return this.rotateOnAxis(Dh,e)}rotateZ(e){return this.rotateOnAxis(Nh,e)}translateOnAxis(e,t){return Lh.copy(e).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uh,e)}translateY(e){return this.translateOnAxis(Dh,e)}translateZ(e){return this.translateOnAxis(Nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?js.copy(e):js.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(ss,js,this.up):mi.lookAt(js,ss,this.up),this.quaternion.setFromRotationMatrix(mi),n&&(mi.extractRotation(n.matrixWorld),Cn.setFromRotationMatrix(mi),this.quaternion.premultiply(Cn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zh),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xd),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zh),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,gd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,vd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Dt.DEFAULT_UP=new R(0,1,0),Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wt=new R,gi=new R,Ca=new R,vi=new R,In=new R,Ln=new R,Oh=new R,Pa=new R,Ia=new R,La=new R,Ua=new Be,Da=new Be,Na=new Be,Di=class s{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Wt.subVectors(e,t),n.cross(Wt);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Wt.subVectors(n,t),gi.subVectors(i,t),Ca.subVectors(e,t);let a=Wt.dot(Wt),o=Wt.dot(gi),l=Wt.dot(Ca),h=gi.dot(gi),c=gi.dot(Ca),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-o*c)*d,p=(a*c-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,vi)!==null&&vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return Ua.setScalar(0),Da.setScalar(0),Na.setScalar(0),Ua.fromBufferAttribute(e,t),Da.fromBufferAttribute(e,i),Na.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Ua,r.x),a.addScaledVector(Da,r.y),a.addScaledVector(Na,r.z),a}static isFrontFacing(e,t,i,n){return Wt.subVectors(i,t),gi.subVectors(e,t),Wt.cross(gi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wt.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),.5*Wt.cross(gi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;In.subVectors(n,i),Ln.subVectors(r,i),Pa.subVectors(e,i);let l=In.dot(Pa),h=Ln.dot(Pa);if(l<=0&&h<=0)return t.copy(i);Ia.subVectors(e,n);let c=In.dot(Ia),u=Ln.dot(Ia);if(c>=0&&u<=c)return t.copy(n);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector(In,a);La.subVectors(e,r);let f=In.dot(La),p=Ln.dot(La);if(p>=0&&f<=p)return t.copy(r);let v=f*h-l*p;if(v<=0&&h>=0&&p<=0)return o=h/(h-p),t.copy(i).addScaledVector(Ln,o);let m=c*p-f*u;if(m<=0&&u-c>=0&&f-p>=0)return Oh.subVectors(r,n),o=(u-c)/(u-c+(f-p)),t.copy(n).addScaledVector(Oh,o);let g=1/(m+v+d);return a=v*g,o=d*g,t.copy(i).addScaledVector(In,a).addScaledVector(Ln,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},qs={h:0,s:0,l:0};function za(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ke.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,ke.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=ke.workingColorSpace){if(e=ld(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=za(a,r,e+1/3),this.g=za(a,r,e),this.b=za(a,r,e-1/3)}return ke.toWorkingColorSpace(this,n),this}setStyle(e,t=Lt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let i=Uc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return ke.fromWorkingColorSpace(_t.copy(this),e),65536*Math.round(vt(255*_t.r,0,255))+256*Math.round(vt(255*_t.g,0,255))+Math.round(vt(255*_t.b,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ke.workingColorSpace){ke.fromWorkingColorSpace(_t.copy(this),t);let i=_t.r,n=_t.g,r=_t.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=ke.workingColorSpace){return ke.fromWorkingColorSpace(_t.copy(this),t),e.r=_t.r,e.g=_t.g,e.b=_t.b,e}getStyle(e=Lt){ke.fromWorkingColorSpace(_t.copy(this),e);let t=_t.r,i=_t.g,n=_t.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(qs);let i=_a(Ii.h,qs.h,t),n=_a(Ii.s,qs.s,t),r=_a(Ii.l,qs.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_t=new Te;Te.NAMES=Uc;var _d=0,on=class extends ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=$n(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=Ka,this.blendEquation=nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sn,this.stencilZFail=Sn,this.stencilZPass=Sn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ja&&(i.blendSrc=this.blendSrc),this.blendDst!==Ka&&(i.blendDst=this.blendDst),this.blendEquation!==nn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Sn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Sn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ar=class extends on{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Of=yd();function yd(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):h<-14?(i[l]=1024>>-h-14,i[256|l]=1024>>-h-14|32768,n[l]=-h-1,n[256|l]=-h-1):h<=15?(i[l]=h+15<<10,i[256|l]=h+15<<10|32768,n[l]=13,n[256|l]=13):h<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;!(8388608&h);)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[l]=h|c}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}var at=new R,$s=new ne,it=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bh,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$s.fromBufferAttribute(this,t),$s.applyMatrix3(e),this.setXY(t,$s.x,$s.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)at.fromBufferAttribute(this,t),at.applyMatrix3(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)at.fromBufferAttribute(this,t),at.applyMatrix4(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)at.fromBufferAttribute(this,t),at.applyNormalMatrix(e),this.setXYZ(t,at.x,at.y,at.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)at.fromBufferAttribute(this,t),at.transformDirection(e),this.setXYZ(t,at.x,at.y,at.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ts(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=St(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ts(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ts(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ts(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ts(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),i=St(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),i=St(i,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),i=St(i,this.array),n=St(n,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bh&&(e.usage=this.usage),e}};var Rr=class extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Cr=class extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var _e=class extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}},Md=0,It=new Ie,Oa=new Dt,Un=new R,Et=new oi,rs=new oi,dt=new R,Ve=class s extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lc(e)?Cr:Rr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ae().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return It.makeRotationFromQuaternion(e),this.applyMatrix4(It),this}rotateX(e){return It.makeRotationX(e),this.applyMatrix4(It),this}rotateY(e){return It.makeRotationY(e),this.applyMatrix4(It),this}rotateZ(e){return It.makeRotationZ(e),this.applyMatrix4(It),this}translate(e,t,i){return It.makeTranslation(e,t,i),this.applyMatrix4(It),this}scale(e,t,i){return It.makeScale(e,t,i),this.applyMatrix4(It),this}lookAt(e){return Oa.lookAt(e),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Un).negate(),this.translate(Un.x,Un.y,Un.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(i,3))}else{for(let i=0,n=t.count;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Et.setFromBufferAttribute(r),this.morphTargetsRelative?(dt.addVectors(this.boundingBox.min,Et.min),this.boundingBox.expandByPoint(dt),dt.addVectors(this.boundingBox.max,Et.max),this.boundingBox.expandByPoint(dt)):(this.boundingBox.expandByPoint(Et.min),this.boundingBox.expandByPoint(Et.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new At);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let i=this.boundingSphere.center;if(Et.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];rs.setFromBufferAttribute(o),this.morphTargetsRelative?(dt.addVectors(Et.min,rs.min),Et.expandByPoint(dt),dt.addVectors(Et.max,rs.max),Et.expandByPoint(dt)):(Et.expandByPoint(rs.min),Et.expandByPoint(rs.max))}Et.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)dt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(dt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)dt.fromBufferAttribute(o,h),l&&(Un.fromBufferAttribute(e,h),dt.add(Un)),n=Math.max(n,i.distanceToSquared(dt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new R,l[P]=new R;let h=new R,c=new R,u=new R,d=new ne,f=new ne,p=new ne,v=new R,m=new R;function g(P,N,z){h.fromBufferAttribute(i,P),c.fromBufferAttribute(i,N),u.fromBufferAttribute(i,z),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,z),c.sub(h),u.sub(h),f.sub(d),p.sub(d);let H=1/(f.x*p.y-p.x*f.y);isFinite(H)&&(v.copy(c).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(H),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-p.x).multiplyScalar(H),o[P].add(v),o[N].add(v),o[z].add(v),l[P].add(m),l[N].add(m),l[z].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,N=x.length;P<N;++P){let z=x[P],H=z.start;for(let B=H,X=H+z.count;B<X;B+=3)g(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let _=new R,y=new R,M=new R,b=new R;function A(P){M.fromBufferAttribute(n,P),b.copy(M);let N=o[P];_.copy(N),_.sub(M.multiplyScalar(M.dot(N))).normalize(),y.crossVectors(b,N);let z=y.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,z)}for(let P=0,N=x.length;P<N;++P){let z=x[P],H=z.start;for(let B=H,X=H+z.count;B<X;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new it(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new R,r=new R,a=new R,o=new R,l=new R,h=new R,c=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dt.fromBufferAttribute(e,t),dt.normalize(),e.setXYZ(t,dt.x,dt.y,dt.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),f=0,p=0;for(let v=0,m=l.length;v<m;v++){f=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*c;for(let g=0;g<c;g++)d[p++]=h[f++]}return new it(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let d=e(h[c],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(e.data))}c.length>0&&(n[l]=c,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kh=new Ie,Ji=new Wn,Ys=new At,Fh=new R,Zs=new R,Js=new R,Ks=new R,ka=new R,Qs=new R,Bh=new R,er=new R,We=class extends Dt{constructor(e=new Ve,t=new Ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Qs.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(ka.fromBufferAttribute(u,e),a?Qs.addScaledVector(ka,c):Qs.addScaledVector(ka.sub(t),c))}t.add(Qs)}return t}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere),Ys.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),Ys.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Ys,Fh)===null||Ji.origin.distanceToSquared(Fh)>(e.far-e.near)**2))return;kh.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(kh),i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Ji)}}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex];for(let x=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));x<_;x+=3)n=tr(this,g,e,i,h,c,u,o.getX(x),o.getX(x+1),o.getX(x+2)),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);p<v;p+=3)n=tr(this,a,e,i,h,c,u,o.getX(p),o.getX(p+1),o.getX(p+2)),n&&(n.faceIndex=Math.floor(p/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex];for(let x=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));x<_;x+=3)n=tr(this,g,e,i,h,c,u,x,x+1,x+2),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);p<v;p+=3)n=tr(this,a,e,i,h,c,u,p,p+1,p+2),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}};function tr(s,e,t,i,n,r,a,o,l,h){s.getVertexPosition(o,Zs),s.getVertexPosition(l,Js),s.getVertexPosition(h,Ks);let c=(function(u,d,f,p,v,m,g,x){let _;if(_=d.side===1?p.intersectTriangle(g,m,v,!0,x):p.intersectTriangle(v,m,g,d.side===0,x),_===null)return null;er.copy(x),er.applyMatrix4(u.matrixWorld);let y=f.ray.origin.distanceTo(er);return y<f.near||y>f.far?null:{distance:y,point:er.clone(),object:u}})(s,e,t,i,Zs,Js,Ks,Bh);if(c){let u=new R;Di.getBarycoord(Bh,Zs,Js,Ks,u),n&&(c.uv=Di.getInterpolatedAttribute(n,o,l,h,u,new ne)),r&&(c.uv1=Di.getInterpolatedAttribute(r,o,l,h,u,new ne)),a&&(c.normal=Di.getInterpolatedAttribute(a,o,l,h,u,new R),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new R,materialIndex:0};Di.getNormal(Zs,Js,Ks,d.normal),c.face=d,c.barycoord=u}return c}var Xn=class s extends Ve{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,f=0;function p(v,m,g,x,_,y,M,b,A,P,N){let z=y/A,H=M/P,B=y/2,X=M/2,O=b/2,j=A+1,$=P+1,te=0,ee=0,he=new R;for(let ge=0;ge<$;ge++){let Q=ge*H-X;for(let se=0;se<j;se++){let de=se*z-B;he[v]=de*x,he[m]=Q*_,he[g]=O,h.push(he.x,he.y,he.z),he[v]=0,he[m]=0,he[g]=b>0?1:-1,c.push(he.x,he.y,he.z),u.push(se/A),u.push(1-ge/P),te+=1}}for(let ge=0;ge<P;ge++)for(let Q=0;Q<A;Q++){let se=d+Q+j*ge,de=d+Q+j*(ge+1),oe=d+(Q+1)+j*(ge+1),ae=d+(Q+1)+j*ge;l.push(se,de,ae),l.push(de,oe,ae),ee+=6}o.addGroup(f,ee,N),f+=ee,d+=te}p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,r,4),p("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function jn(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Mt(s){let e={};for(let t=0;t<s.length;t++){let i=jn(s[t]);for(let n in i)e[n]=i[n]}return e}function Dc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ke.workingColorSpace}var bd={clone:jn,merge:Mt},pt=class extends on{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jn(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ln=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Gn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new R,Hh=new ne,Vh=new ne,bt=class extends ln{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Po*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*yr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Po*Math.atan(Math.tan(.5*yr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Hh,Vh),t.subVectors(Vh,Hh)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*yr*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dn=-90,Do=class extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new bt(Dn,1,e,t);n.layers=this.layers,this.add(n);let r=new bt(Dn,1,e,t);r.layers=this.layers,this.add(r);let a=new bt(Dn,1,e,t);a.layers=this.layers,this.add(a);let o=new bt(Dn,1,e,t);o.layers=this.layers,this.add(o);let l=new bt(Dn,1,e,t);l.layers=this.layers,this.add(l);let h=new bt(Dn,1,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==br)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,c),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Pr=class extends wt{constructor(e,t,i,n,r,a,o,l,h,c){super(e=e!==void 0?e:[],t=t!==void 0?t:Fn,i,n,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},No=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Pr(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ut}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Xn(5,5,5),r=new pt({name:"CubemapFromEquirect",uniforms:jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new We(n,r),o=t.minFilter;return t.minFilter===Xt&&(t.minFilter=Ut),new Do(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},Fa=new R,Sd=new R,wd=new Ae,xi=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Fa.subVectors(i,t).cross(Sd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wd.getNormalMatrix(e),n=this.coplanarPoint(Fa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new At,ir=new R,vs=class{constructor(e=new xi,t=new xi,i=new xi,n=new xi,r=new xi,a=new xi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,r=n[0],a=n[1],o=n[2],l=n[3],h=n[4],c=n[5],u=n[6],d=n[7],f=n[8],p=n[9],v=n[10],m=n[11],g=n[12],x=n[13],_=n[14],y=n[15];if(i[0].setComponents(l-r,d-h,m-f,y-g).normalize(),i[1].setComponents(l+r,d+h,m+f,y+g).normalize(),i[2].setComponents(l+a,d+c,m+p,y+x).normalize(),i[3].setComponents(l-a,d-c,m-p,y-x).normalize(),i[4].setComponents(l-o,d-u,m-v,y-_).normalize(),t===Gn)i[5].setComponents(l+o,d+u,m+v,y+_).normalize();else{if(t!==br)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(ir.x=n.normal.x>0?e.max.x:e.min.x,ir.y=n.normal.y>0?e.max.y:e.min.y,ir.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Nc(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Td(s){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(s.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(r,a){let o=r.array,l=r.usage,h=o.byteLength,c=s.createBuffer(),u;if(s.bindBuffer(a,c),s.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)u=s.FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?s.HALF_FLOAT:s.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=s.SHORT;else if(o instanceof Uint32Array)u=s.UNSIGNED_INT;else if(o instanceof Int32Array)u=s.INT;else if(o instanceof Int8Array)u=s.BYTE;else if(o instanceof Uint8Array)u=s.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=s.UNSIGNED_BYTE}return{buffer:c,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:h}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,h=a.updateRanges;if(s.bindBuffer(o,r),h.length===0)s.bufferSubData(o,0,l);else{h.sort(((u,d)=>u.start-d.start));let c=0;for(let u=1;u<h.length;u++){let d=h[c],f=h[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++c,h[c]=f)}h.length=c+1;for(let u=0,d=h.length;u<d;u++){let f=h[u];s.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var li=class s extends Ve{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=e/o,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<c;g++){let x=g*d-a;for(let _=0;_<h;_++){let y=_*u-r;p.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let _=x+h*g,y=x+h*(g+1),M=x+1+h*(g+1),b=x+1+h*g;f.push(_,y,b),f.push(y,M,b)}this.setIndex(f),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ce={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},le={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},ni={basic:{uniforms:Mt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:Mt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:Mt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:Mt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:Mt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:Mt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:Mt([le.points,le.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:Mt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:Mt([le.common,le.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:Mt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:Mt([le.sprite,le.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distanceRGBA:{uniforms:Mt([le.common,le.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distanceRGBA_vert,fragmentShader:Ce.distanceRGBA_frag},shadow:{uniforms:Mt([le.lights,le.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};ni.physical={uniforms:Mt([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var nr={r:0,b:0,g:0},Qi=new Mi,Ed=new Ie;function Ad(s,e,t,i,n,r,a){let o=new Te(0),l,h,c=r===!0?0:1,u=null,d=0,f=null;function p(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(nr,Dc(s)),i.buffers.color.setClear(nr.r,nr.g,nr.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),c=g,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,v(o,c)},render:function(m){let g=!1,x=p(m);x===null?v(o,c):x&&x.isColor&&(v(x,1),g=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))},addToRenderList:function(m,g){let x=p(g);x&&(x.isCubeTexture||x.mapping===Xr)?(h===void 0&&(h=new We(new Xn(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:jn(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Qi.copy(g.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ed.makeRotationFromEuler(Qi)),h.material.toneMapped=ke.getTransfer(x.colorSpace)!==Ge,u===x&&d===x.version&&f===s.toneMapping||(h.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new We(new li(2,2),new pt({name:"BackgroundMaterial",uniforms:jn(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=ke.getTransfer(x.colorSpace)!==Ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&f===s.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Rd(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=h(null),r=n,a=!1;function o(g){return s.bindVertexArray(g)}function l(g){return s.deleteVertexArray(g)}function h(g){let x=[],_=[],y=[];for(let M=0;M<t;M++)x[M]=0,_[M]=0,y[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:y,object:g,attributes:{},index:null}}function c(){let g=r.newAttributes;for(let x=0,_=g.length;x<_;x++)g[x]=0}function u(g){d(g,0)}function d(g,x){let _=r.newAttributes,y=r.enabledAttributes,M=r.attributeDivisors;_[g]=1,y[g]===0&&(s.enableVertexAttribArray(g),y[g]=1),M[g]!==x&&(s.vertexAttribDivisor(g,x),M[g]=x)}function f(){let g=r.newAttributes,x=r.enabledAttributes;for(let _=0,y=x.length;_<y;_++)x[_]!==g[_]&&(s.disableVertexAttribArray(_),x[_]=0)}function p(g,x,_,y,M,b,A){A===!0?s.vertexAttribIPointer(g,x,_,M,b):s.vertexAttribPointer(g,x,_,y,M,b)}function v(){m(),a=!0,r!==n&&(r=n,o(r.object))}function m(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(g,x,_,y,M){let b=!1,A=(function(P,N,z){let H=z.wireframe===!0,B=i[P.id];B===void 0&&(B={},i[P.id]=B);let X=B[N.id];X===void 0&&(X={},B[N.id]=X);let O=X[H];return O===void 0&&(O=h(s.createVertexArray()),X[H]=O),O})(y,_,x);r!==A&&(r=A,o(r.object)),b=(function(P,N,z,H){let B=r.attributes,X=N.attributes,O=0,j=z.getAttributes();for(let $ in j)if(j[$].location>=0){let te=B[$],ee=X[$];if(ee===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),te===void 0||te.attribute!==ee||ee&&te.data!==ee.data)return!0;O++}return r.attributesNum!==O||r.index!==H})(g,y,_,M),b&&(function(P,N,z,H){let B={},X=N.attributes,O=0,j=z.getAttributes();for(let $ in j)if(j[$].location>=0){let te=X[$];te===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(te=P.instanceColor));let ee={};ee.attribute=te,te&&te.data&&(ee.data=te.data),B[$]=ee,O++}r.attributes=B,r.attributesNum=O,r.index=H})(g,y,_,M),M!==null&&e.update(M,s.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(P,N,z,H){c();let B=H.attributes,X=z.getAttributes(),O=N.defaultAttributeValues;for(let j in X){let $=X[j];if($.location>=0){let te=B[j];if(te===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),te!==void 0){let ee=te.normalized,he=te.itemSize,ge=e.get(te);if(ge===void 0)continue;let Q=ge.buffer,se=ge.type,de=ge.bytesPerElement,oe=se===s.INT||se===s.UNSIGNED_INT||te.gpuType===Cl;if(te.isInterleavedBufferAttribute){let ae=te.data,E=ae.stride,T=te.offset;if(ae.isInstancedInterleavedBuffer){for(let D=0;D<$.locationSize;D++)d($.location+D,ae.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let D=0;D<$.locationSize;D++)u($.location+D);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let D=0;D<$.locationSize;D++)p($.location+D,he/$.locationSize,se,ee,E*de,(T+he/$.locationSize*D)*de,oe)}else{if(te.isInstancedBufferAttribute){for(let ae=0;ae<$.locationSize;ae++)d($.location+ae,te.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ae=0;ae<$.locationSize;ae++)u($.location+ae);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let ae=0;ae<$.locationSize;ae++)p($.location+ae,he/$.locationSize,se,ee,he*de,he/$.locationSize*ae*de,oe)}}else if(O!==void 0){let ee=O[j];if(ee!==void 0)switch(ee.length){case 2:s.vertexAttrib2fv($.location,ee);break;case 3:s.vertexAttrib3fv($.location,ee);break;case 4:s.vertexAttrib4fv($.location,ee);break;default:s.vertexAttrib1fv($.location,ee)}}}}f()})(g,x,_,y),M!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in i){let x=i[g];for(let _ in x){let y=x[_];for(let M in y)l(y[M].object),delete y[M];delete x[_]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let x=i[g.id];for(let _ in x){let y=x[_];for(let M in y)l(y[M].object),delete y[M];delete x[_]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let x in i){let _=i[x];if(_[g.id]===void 0)continue;let y=_[g.id];for(let M in y)l(y[M].object),delete y[M];delete _[g.id]}},initAttributes:c,enableAttribute:u,disableUnusedAttributes:f}}function Cd(s,e,t){let i;function n(r,a,o){o!==0&&(s.drawArraysInstanced(i,r,a,o),t.update(a,i,o))}this.setMode=function(r){i=r},this.render=function(r,a){s.drawArrays(i,r,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(r,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,a,0,o);let l=0;for(let h=0;h<o;h++)l+=a[h];t.update(l,i,1)},this.renderMultiDrawInstances=function(r,a,o,l){if(o===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let c=0;c<r.length;c++)n(r[c],a[c],l[c]);else{h.multiDrawArraysInstancedWEBGL(i,r,0,a,0,l,0,o);let c=0;for(let u=0;u<o;u++)c+=a[u]*l[u];t.update(c,i,1)}}}function Pd(s,e,t,i){let n;function r(d){if(d==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),c=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:r,textureFormatReadable:function(d){return d===si||i.convert(d)===s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let f=d===As&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Oi&&i.convert(d)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==_i&&!f)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:h,maxTextures:c,maxVertexTextures:u,maxTextureSize:s.getParameter(s.MAX_TEXTURE_SIZE),maxCubemapSize:s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:s.getParameter(s.MAX_VERTEX_ATTRIBS),maxVertexUniforms:s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:s.getParameter(s.MAX_VARYING_VECTORS),maxFragmentUniforms:s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:s.getParameter(s.MAX_SAMPLES)}}function Id(s){let e=this,t=null,i=0,n=!1,r=!1,a=new xi,o=new Ae,l={value:null,needsUpdate:!1};function h(c,u,d,f){let p=c!==null?c.length:0,v=null;if(p!==0){if(v=l.value,f!==!0||v===null){let m=d+4*p,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,_=d;x!==p;++x,_+=4)a.copy(c[x]).applyMatrix4(g,o),a.normal.toArray(v,_),v[_+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let d=c.length!==0||u||i!==0||n;return n=u,i=c.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,u){t=h(c,u,0)},this.setState=function(c,u,d){let f=c.clippingPlanes,p=c.clipIntersection,v=c.clipShadows,m=s.get(c);if(!n||f===null||f.length===0||r&&!v)r?h(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=r?0:i,x=4*g,_=m.clippingState||null;l.value=_,_=h(f,u,x,d);for(let y=0;y!==x;++y)_[y]=t[y];m.clippingState=_,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=g}}}function Ld(s){let e=new WeakMap;function t(n,r){return r===Qa?n.mapping=Fn:r===eo&&(n.mapping=Bn),n}function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping;if(r===Qa||r===eo){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new No(a.height);return o.fromEquirectangularTexture(s,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var xs=class extends ln{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gh=[.125,.215,.35,.446,.526,.582],as=20,Ba=new xs,Wh=new Te,Ha=null,Va=0,Ga=0,Wa=!1,tn=(1+Math.sqrt(5))/2,Nn=1/tn,Xh=[new R(-tn,Nn,0),new R(tn,Nn,0),new R(-Nn,0,tn),new R(Nn,0,tn),new R(0,tn,-Nn),new R(0,tn,Nn),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ha,Va,Ga),this._renderer.xr.enabled=Wa,e.scissorTest=!1,sr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fn||e.mapping===Bn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:As,format:si,colorSpace:Fi,depthBuffer:!1},n=jh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],h=[],c=a,u=a-4+1+Gh.length;for(let d=0;d<u;d++){let f=Math.pow(2,c);l.push(f);let p=1/f;d>a-4?p=Gh[d-a+4-1]:d===0&&(p=0),h.push(p);let v=1/(f-2),m=-v,g=1+v,x=[m,m,g,m,g,g,m,m,g,g,m,g],_=6,y=6,M=3,b=2,A=1,P=new Float32Array(M*y*_),N=new Float32Array(b*y*_),z=new Float32Array(A*y*_);for(let B=0;B<_;B++){let X=B%3*2/3-1,O=B>2?0:-1,j=[X,O,0,X+2/3,O,0,X+2/3,O+1,0,X,O,0,X+2/3,O+1,0,X,O+1,0];P.set(j,M*y*B),N.set(x,b*y*B);let $=[B,B,B,B,B,B];z.set($,A*y*B)}let H=new Ve;H.setAttribute("position",new it(P,M)),H.setAttribute("uv",new it(N,b)),H.setAttribute("faceIndex",new it(z,A)),o.push(H),c>4&&c--}return{lodPlanes:o,sizeLods:l,sigmas:h}})(r)),this._blurMaterial=(function(a,o,l){let h=new Float32Array(as),c=new R(0,1,0);return new pt({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:h},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:kl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return n}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,Ba)}_sceneToCubeUV(e,t,i,n){let r=new bt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,c=l.toneMapping;l.getClearColor(Wh),l.toneMapping=0,l.autoClear=!1;let u=new Ar({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new We(new Xn,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(Wh),f=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(r.up.set(0,a[v],0),r.lookAt(o[v],0,0)):m===1?(r.up.set(0,0,a[v]),r.lookAt(0,o[v],0)):(r.up.set(0,a[v],0),r.lookAt(0,0,o[v]));let g=this._cubeSize;sr(n,m*g,v>2?g:0,g,g),l.setRenderTarget(n),f&&l.render(d,r),l.render(e,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=c,l.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Fn||e.mapping===Bn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new We(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;sr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Ba)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Xh[(n-r-1)%Xh.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new We(this._lodPlanes[n],h),u=h.uniforms,d=this._sizeLods[i]-1,f=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,p=r/f,v=isFinite(r)?1+Math.floor(3*p):as;v>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let y=0;y<as;++y){let M=y/p,b=Math.exp(-M*M/2);m.push(b),y===0?g+=b:y<v&&(g+=2*b)}for(let y=0;y<m.length;y++)m[y]=m[y]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=f,u.mipInt.value=x-i;let _=this._sizeLods[n];sr(t,3*_*(n>x-4?n-x+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(c,Ba)}};function jh(s,e,t){let i=new $t(s,e,t);return i.texture.mapping=Xr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sr(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function qh(){return new pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function $h(){return new pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function Ud(s){let e=new WeakMap,t=null;function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping,a=r===Qa||r===eo,o=r===Fn||r===Bn;if(a||o){let l=e.get(n),h=l!==void 0?l.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==h)return t===null&&(t=new Ir(s)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),l.texture;if(l!==void 0)return l.texture;{let c=n.image;return a&&c&&c.height>0||o&&c&&(function(u){let d=0,f=6;for(let p=0;p<f;p++)u[p]!==void 0&&d++;return d===f})(c)?(t===null&&(t=new Ir(s)),l=a?t.fromEquirectangular(n):t.fromCubemap(n),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),n.addEventListener("dispose",i),l.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Dd(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&ls("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Nd(s,e,t,i){let n={},r=new WeakMap;function a(l){let h=l.target;h.index!==null&&e.remove(h.index);for(let u in h.attributes)e.remove(h.attributes[u]);for(let u in h.morphAttributes){let d=h.morphAttributes[u];for(let f=0,p=d.length;f<p;f++)e.remove(d[f])}h.removeEventListener("dispose",a),delete n[h.id];let c=r.get(h);c&&(e.remove(c),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(l){let h=[],c=l.index,u=l.attributes.position,d=0;if(c!==null){let v=c.array;d=c.version;for(let m=0,g=v.length;m<g;m+=3){let x=v[m+0],_=v[m+1],y=v[m+2];h.push(x,_,_,y,y,x)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let x=m+0,_=m+1,y=m+2;h.push(x,_,_,y,y,x)}}}let f=new(Lc(h)?Cr:Rr)(h,1);f.version=d;let p=r.get(l);p&&e.remove(p),r.set(l,f)}return{get:function(l,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,t.memory.geometries++),h},update:function(l){let h=l.attributes;for(let u in h)e.update(h[u],s.ARRAY_BUFFER);let c=l.morphAttributes;for(let u in c){let d=c[u];for(let f=0,p=d.length;f<p;f++)e.update(d[f],s.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let h=r.get(l);if(h){let c=l.index;c!==null&&h.version<c.version&&o(l)}else o(l);return r.get(l)}}}function zd(s,e,t){let i,n,r;function a(o,l,h){h!==0&&(s.drawElementsInstanced(i,l,n,o*r,h),t.update(l,i,h))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,r=o.bytesPerElement},this.render=function(o,l){s.drawElements(i,l,n,o*r),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,o,0,h);let c=0;for(let u=0;u<h;u++)c+=l[u];t.update(c,i,1)},this.renderMultiDrawInstances=function(o,l,h,c){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/r,l[d],c[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,n,o,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f]*c[f];t.update(d,i,1)}}}function Od(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case s.TRIANGLES:e.triangles+=n*(t/3);break;case s.LINES:e.lines+=n*(t/2);break;case s.LINE_STRIP:e.lines+=n*(t-1);break;case s.LINE_LOOP:e.lines+=n*t;break;case s.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function kd(s,e,t){let i=new WeakMap,n=new Be;return{update:function(r,a,o){let l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==c){let P=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],x=0;d===!0&&(x=1),f===!0&&(x=2),p===!0&&(x=3);let _=a.attributes.position.count*x,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*y*4*c),b=new Tr(M,_,y,c);b.type=_i,b.needsUpdate=!0;let A=4*x;for(let N=0;N<c;N++){let z=v[N],H=m[N],B=g[N],X=_*y*4*N;for(let O=0;O<z.count;O++){let j=O*A;d===!0&&(n.fromBufferAttribute(z,O),M[X+j+0]=n.x,M[X+j+1]=n.y,M[X+j+2]=n.z,M[X+j+3]=0),f===!0&&(n.fromBufferAttribute(H,O),M[X+j+4]=n.x,M[X+j+5]=n.y,M[X+j+6]=n.z,M[X+j+7]=0),p===!0&&(n.fromBufferAttribute(B,O),M[X+j+8]=n.x,M[X+j+9]=n.y,M[X+j+10]=n.z,M[X+j+11]=B.itemSize===4?n.w:1)}}u={count:c,texture:b,size:new ne(_,y)},i.set(a,u),a.addEventListener("dispose",P)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let d=0;for(let p=0;p<l.length;p++)d+=l[p];let f=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(s,"morphTargetBaseInfluence",f),o.getUniforms().setValue(s,"morphTargetInfluences",l)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}}}function Fd(s,e,t,i){let n=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,h=e.get(a,l);if(n.get(h)!==o&&(e.update(h),n.set(h,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),n.get(a)!==o&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let c=a.skeleton;n.get(c)!==o&&(c.update(),n.set(c,o))}return h},dispose:function(){n=new WeakMap}}}var Lr=class extends wt{constructor(e,t,i,n,r,a,o,l,h,c=1026){if(c!==gs&&c!==Vn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===gs&&(i=an),i===void 0&&c===Vn&&(i=Hn),super(null,n,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=l!==void 0?l:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zc=new wt,Yh=new Lr(1,1),Oc=new Tr,kc=new Uo,Fc=new Pr,Zh=[],Jh=[],Kh=new Float32Array(16),Qh=new Float32Array(9),ec=new Float32Array(4);function Yn(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=Zh[n];if(r===void 0&&(r=new Float32Array(n),Zh[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function ht(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function ct(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function qr(s,e){let t=Jh[e];t===void 0&&(t=new Int32Array(e),Jh[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Bd(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Hd(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;s.uniform2fv(this.addr,e),ct(t,e)}}function Vd(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ht(t,e))return;s.uniform3fv(this.addr,e),ct(t,e)}}function Gd(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;s.uniform4fv(this.addr,e),ct(t,e)}}function Wd(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(ht(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ct(t,e)}else{if(ht(t,i))return;ec.set(i),s.uniformMatrix2fv(this.addr,!1,ec),ct(t,i)}}function Xd(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(ht(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ct(t,e)}else{if(ht(t,i))return;Qh.set(i),s.uniformMatrix3fv(this.addr,!1,Qh),ct(t,i)}}function jd(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(ht(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ct(t,e)}else{if(ht(t,i))return;Kh.set(i),s.uniformMatrix4fv(this.addr,!1,Kh),ct(t,i)}}function qd(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $d(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;s.uniform2iv(this.addr,e),ct(t,e)}}function Yd(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;s.uniform3iv(this.addr,e),ct(t,e)}}function Zd(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;s.uniform4iv(this.addr,e),ct(t,e)}}function Jd(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Kd(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;s.uniform2uiv(this.addr,e),ct(t,e)}}function Qd(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;s.uniform3uiv(this.addr,e),ct(t,e)}}function ep(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;s.uniform4uiv(this.addr,e),ct(t,e)}}function tp(s,e,t){let i=this.cache,n=t.allocateTextureUnit(),r;i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),this.type===s.SAMPLER_2D_SHADOW?(Yh.compareFunction=515,r=Yh):r=zc,t.setTexture2D(e||r,n)}function ip(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||kc,n)}function np(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Fc,n)}function sp(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Oc,n)}function rp(s,e){s.uniform1fv(this.addr,e)}function ap(s,e){let t=Yn(e,this.size,2);s.uniform2fv(this.addr,t)}function op(s,e){let t=Yn(e,this.size,3);s.uniform3fv(this.addr,t)}function lp(s,e){let t=Yn(e,this.size,4);s.uniform4fv(this.addr,t)}function hp(s,e){let t=Yn(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function cp(s,e){let t=Yn(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function up(s,e){let t=Yn(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function dp(s,e){s.uniform1iv(this.addr,e)}function pp(s,e){s.uniform2iv(this.addr,e)}function fp(s,e){s.uniform3iv(this.addr,e)}function mp(s,e){s.uniform4iv(this.addr,e)}function gp(s,e){s.uniform1uiv(this.addr,e)}function vp(s,e){s.uniform2uiv(this.addr,e)}function xp(s,e){s.uniform3uiv(this.addr,e)}function _p(s,e){s.uniform4uiv(this.addr,e)}function yp(s,e,t){let i=this.cache,n=e.length,r=qr(t,n);ht(i,r)||(s.uniform1iv(this.addr,r),ct(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||zc,r[a])}function Mp(s,e,t){let i=this.cache,n=e.length,r=qr(t,n);ht(i,r)||(s.uniform1iv(this.addr,r),ct(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||kc,r[a])}function bp(s,e,t){let i=this.cache,n=e.length,r=qr(t,n);ht(i,r)||(s.uniform1iv(this.addr,r),ct(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Fc,r[a])}function Sp(s,e,t){let i=this.cache,n=e.length,r=qr(t,n);ht(i,r)||(s.uniform1iv(this.addr,r),ct(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Oc,r[a])}var zo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Bd;case 35664:return Hd;case 35665:return Vd;case 35666:return Gd;case 35674:return Wd;case 35675:return Xd;case 35676:return jd;case 5124:case 35670:return qd;case 35667:case 35671:return $d;case 35668:case 35672:return Yd;case 35669:case 35673:return Zd;case 5125:return Jd;case 36294:return Kd;case 36295:return Qd;case 36296:return ep;case 35678:case 36198:case 36298:case 36306:case 35682:return tp;case 35679:case 36299:case 36307:return ip;case 35680:case 36300:case 36308:case 36293:return np;case 36289:case 36303:case 36311:case 36292:return sp}})(t.type)}},Oo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return rp;case 35664:return ap;case 35665:return op;case 35666:return lp;case 35674:return hp;case 35675:return cp;case 35676:return up;case 5124:case 35670:return dp;case 35667:case 35671:return pp;case 35668:case 35672:return fp;case 35669:case 35673:return mp;case 5125:return gp;case 36294:return vp;case 36295:return xp;case 36296:return _p;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return Mp;case 35680:case 36300:case 36308:case 36293:return bp;case 36289:case 36303:case 36311:case 36292:return Sp}})(t.type)}},ko=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},Xa=/(\w+)(\])?(\[|\.)?/g;function tc(s,e){s.seq.push(e),s.map[e.id]=e}function wp(s,e,t){let i=s.name,n=i.length;for(Xa.lastIndex=0;;){let r=Xa.exec(i),a=Xa.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o|=0),h===void 0||h==="["&&a+2===n){tc(t,h===void 0?new zo(o,s,e):new Oo(o,s,e));break}{let c=t.map[o];c===void 0&&(c=new ko(o),tc(t,c)),t=c}}}var kn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=e.getActiveUniform(t,n);wp(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function ic(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var Tp=0,nc=new Ae;function sc(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),n=s.getShaderInfoLog(e).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let h=o.split(`
`),c=[],u=Math.max(l-6,0),d=Math.min(l+6,h.length);for(let f=u;f<d;f++){let p=f+1;c.push(`${p===l?">":" "} ${p}: ${h[f]}`)}return c.join(`
`)})(s.getShaderSource(e),a)}return n}function Ep(s,e){let t=(function(i){ke._getMatrix(nc,ke.workingColorSpace,i);let n=`mat3( ${nc.elements.map((r=>r.toFixed(4)))} )`;switch(ke.getTransfer(i)){case jr:return[n,"LinearTransferOETF"];case Ge:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ap(s,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rr=new R;function Rp(){return ke.getLuminanceCoefficients(rr),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${rr.x.toFixed(4)}, ${rr.y.toFixed(4)}, ${rr.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function os(s){return s!==""}function rc(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ac(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fo(s){return s.replace(Cp,Ip)}var Pp=new Map;function Ip(s,e){let t=Ce[e];if(t===void 0){let i=Pp.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Fo(t)}var Lp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oc(s){return s.replace(Lp,Up)}function Up(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function lc(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Dp(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(H){let B="SHADOWMAP_TYPE_BASIC";return H.shadowMapType===1?B="SHADOWMAP_TYPE_PCF":H.shadowMapType===2?B="SHADOWMAP_TYPE_PCF_SOFT":H.shadowMapType===3&&(B="SHADOWMAP_TYPE_VSM"),B})(t),h=(function(H){let B="ENVMAP_TYPE_CUBE";if(H.envMap)switch(H.envMapMode){case Fn:case Bn:B="ENVMAP_TYPE_CUBE";break;case Xr:B="ENVMAP_TYPE_CUBE_UV"}return B})(t),c=(function(H){let B="ENVMAP_MODE_REFLECTION";return H.envMap&&H.envMapMode===Bn&&(B="ENVMAP_MODE_REFRACTION"),B})(t),u=(function(H){let B="ENVMAP_BLENDING_NONE";if(H.envMap)switch(H.combine){case 0:B="ENVMAP_BLENDING_MULTIPLY";break;case 1:B="ENVMAP_BLENDING_MIX";break;case 2:B="ENVMAP_BLENDING_ADD"}return B})(t),d=(function(H){let B=H.envMapCubeUVHeight;if(B===null)return null;let X=Math.log2(B)-2,O=1/B;return{texelWidth:1/(3*Math.max(Math.pow(2,X),112)),texelHeight:O,maxMip:X}})(t),f=(function(H){return[H.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",H.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)})(t),p=(function(H){let B=[];for(let X in H){let O=H[X];O!==!1&&B.push("#define "+X+" "+O)}return B.join(`
`)})(r),v=n.createProgram(),m,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(os).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(os).join(`
`),g.length>0&&(g+=`
`)):(m=[lc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),g=[lc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ce.tonemapping_pars_fragment:"",t.toneMapping!==0?Ap("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,Ep("linearToOutputTexel",t.outputColorSpace),Rp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),a=Fo(a),a=rc(a,t),a=ac(a,t),o=Fo(o),o=rc(o,t),o=ac(o,t),a=oc(a),o=oc(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===ri?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ri?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+m+a,y=x+g+o,M=ic(n,n.VERTEX_SHADER,_),b=ic(n,n.FRAGMENT_SHADER,y);function A(H){if(s.debug.checkShaderErrors){let B=n.getProgramInfoLog(v).trim(),X=n.getShaderInfoLog(M).trim(),O=n.getShaderInfoLog(b).trim(),j=!0,$=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,M,b);else{let te=sc(n,M,"vertex"),ee=sc(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+B+`
`+te+`
`+ee)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):X!==""&&O!==""||($=!1);$&&(H.diagnostics={runnable:j,programLog:B,vertexShader:{log:X,prefix:m},fragmentShader:{log:O,prefix:g}})}n.deleteShader(M),n.deleteShader(b),P=new kn(n,v),N=(function(B,X){let O={},j=B.getProgramParameter(X,B.ACTIVE_ATTRIBUTES);for(let $=0;$<j;$++){let te=B.getActiveAttrib(X,$),ee=te.name,he=1;te.type===B.FLOAT_MAT2&&(he=2),te.type===B.FLOAT_MAT3&&(he=3),te.type===B.FLOAT_MAT4&&(he=4),O[ee]={type:te.type,location:B.getAttribLocation(X,ee),locationSize:he}}return O})(n,v)}let P,N;n.attachShader(v,M),n.attachShader(v,b),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v),this.getUniforms=function(){return P===void 0&&A(this),P},this.getAttributes=function(){return N===void 0&&A(this),N};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=n.getProgramParameter(v,37297)),z},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tp++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=b,this}var Np=0,Bo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ho(e),t.set(e,i)),i}},Ho=class{constructor(e){this.id=Np++,this.code=e,this.usedTimes=0}};function zp(s,e,t,i,n,r,a){let o=new Er,l=new Bo,h=new Set,c=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return h.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,x,_,y){let M=_.fog,b=y.geometry,A=m.isMeshStandardMaterial?_.environment:null,P=(m.isMeshStandardMaterial?t:e).get(m.envMap||A),N=P&&P.mapping===Xr?P.image.height:null,z=p[m.type];m.precision!==null&&(f=n.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let H=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,B=H!==void 0?H.length:0,X,O,j,$,te=0;if(b.morphAttributes.position!==void 0&&(te=1),b.morphAttributes.normal!==void 0&&(te=2),b.morphAttributes.color!==void 0&&(te=3),z){let Kn=ni[z];X=Kn.vertexShader,O=Kn.fragmentShader}else X=m.vertexShader,O=m.fragmentShader,l.update(m),j=l.getVertexShaderID(m),$=l.getFragmentShaderID(m);let ee=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),ge=y.isInstancedMesh===!0,Q=y.isBatchedMesh===!0,se=!!m.map,de=!!m.matcap,oe=!!P,ae=!!m.aoMap,E=!!m.lightMap,T=!!m.bumpMap,D=!!m.normalMap,U=!!m.displacementMap,C=!!m.emissiveMap,L=!!m.metalnessMap,S=!!m.roughnessMap,I=m.anisotropy>0,F=m.clearcoat>0,K=m.dispersion>0,k=m.iridescence>0,Z=m.sheen>0,Y=m.transmission>0,ie=I&&!!m.anisotropyMap,ue=F&&!!m.clearcoatMap,ce=F&&!!m.clearcoatNormalMap,ve=F&&!!m.clearcoatRoughnessMap,Se=k&&!!m.iridescenceMap,Fe=k&&!!m.iridescenceThicknessMap,Le=Z&&!!m.sheenColorMap,xe=Z&&!!m.sheenRoughnessMap,He=!!m.specularMap,qe=!!m.specularColorMap,et=!!m.specularIntensityMap,fe=Y&&!!m.transmissionMap,De=Y&&!!m.thicknessMap,Xe=!!m.gradientMap,Mn=!!m.alphaMap,zs=m.alphaTest>0,kt=!!m.alphaHash,ti=!!m.extensions,Xi=0;m.toneMapped&&(ee!==null&&ee.isXRRenderTarget!==!0||(Xi=s.toneMapping));let V={shaderID:z,shaderType:m.type,shaderName:m.name,vertexShader:X,fragmentShader:O,defines:m.defines,customVertexShaderID:j,customFragmentShaderID:$,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:Q,batchingColor:Q&&y._colorsTexture!==null,instancing:ge,instancingColor:ge&&y.instanceColor!==null,instancingMorph:ge&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?s.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Fi,alphaToCoverage:!!m.alphaToCoverage,map:se,matcap:de,envMap:oe,envMapMode:oe&&P.mapping,envMapCubeUVHeight:N,aoMap:ae,lightMap:E,bumpMap:T,normalMap:D,displacementMap:d&&U,emissiveMap:C,normalMapObjectSpace:D&&m.normalMapType===1,normalMapTangentSpace:D&&m.normalMapType===0,metalnessMap:L,roughnessMap:S,anisotropy:I,anisotropyMap:ie,clearcoat:F,clearcoatMap:ue,clearcoatNormalMap:ce,clearcoatRoughnessMap:ve,dispersion:K,iridescence:k,iridescenceMap:Se,iridescenceThicknessMap:Fe,sheen:Z,sheenColorMap:Le,sheenRoughnessMap:xe,specularMap:He,specularColorMap:qe,specularIntensityMap:et,transmission:Y,transmissionMap:fe,thicknessMap:De,gradientMap:Xe,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Mn,alphaTest:zs,alphaHash:kt,combine:m.combine,mapUv:se&&v(m.map.channel),aoMapUv:ae&&v(m.aoMap.channel),lightMapUv:E&&v(m.lightMap.channel),bumpMapUv:T&&v(m.bumpMap.channel),normalMapUv:D&&v(m.normalMap.channel),displacementMapUv:U&&v(m.displacementMap.channel),emissiveMapUv:C&&v(m.emissiveMap.channel),metalnessMapUv:L&&v(m.metalnessMap.channel),roughnessMapUv:S&&v(m.roughnessMap.channel),anisotropyMapUv:ie&&v(m.anisotropyMap.channel),clearcoatMapUv:ue&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(m.sheenRoughnessMap.channel),specularMapUv:He&&v(m.specularMap.channel),specularColorMapUv:qe&&v(m.specularColorMap.channel),specularIntensityMapUv:et&&v(m.specularIntensityMap.channel),transmissionMapUv:fe&&v(m.transmissionMap.channel),thicknessMapUv:De&&v(m.thicknessMap.channel),alphaMapUv:Mn&&v(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(D||I),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!b.attributes.uv&&(se||Mn),fog:!!M,useFog:m.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:he,skinning:y.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:te,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&x.length>0,shadowMapType:s.shadowMap.type,toneMapping:Xi,decodeVideoTexture:se&&m.map.isVideoTexture===!0&&ke.getTransfer(m.map.colorSpace)===Ge,decodeVideoTextureEmissive:C&&m.emissiveMap.isVideoTexture===!0&&ke.getTransfer(m.emissiveMap.colorSpace)===Ge,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ti&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ti&&m.extensions.multiDraw===!0||Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return V.vertexUv1s=h.has(1),V.vertexUv2s=h.has(2),V.vertexUv3s=h.has(3),h.clear(),V},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)g.push(x),g.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)})(g,m),(function(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,m),g.push(s.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=p[m.type],x;if(g){let _=ni[g];x=bd.clone(_.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,g){let x;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.cacheKey===g){x=M,++x.usedTimes;break}}return x===void 0&&(x=new Dp(s,g,m,r),c.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let g=c.indexOf(m);c[g]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function Op(){let s=new WeakMap;return{has:function(e){return s.has(e)},get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,i){s.get(e)[t]=i},dispose:function(){s=new WeakMap}}}function kp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function hc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function cc(){let s=[],e=0,t=[],i=[],n=[];function r(a,o,l,h,c,u){let d=s[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:h,renderOrder:a.renderOrder,z:c,group:u},s[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=h,d.renderOrder=a.renderOrder,d.z=c,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,h,c,u){let d=r(a,o,l,h,c,u);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,l,h,c,u){let d=r(a,o,l,h,c,u);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=s.length;a<o;a++){let l=s[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||kp),i.length>1&&i.sort(o||hc),n.length>1&&n.sort(o||hc)}}}function Fp(){let s=new WeakMap;return{get:function(e,t){let i=s.get(e),n;return i===void 0?(n=new cc,s.set(e,[n])):t>=i.length?(n=new cc,i.push(n)):n=i[t],n},dispose:function(){s=new WeakMap}}}function Bp(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Te};break;case"SpotLight":t={position:new R,direction:new R,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new R,halfWidth:new R,halfHeight:new R}}return s[e.id]=t,t}}}var Hp=0;function Vp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Gp(s){let e=new Bp,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new R);let n=new R,r=new Ie,a=new Ie;return{setup:function(o){let l=0,h=0,c=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let u=0,d=0,f=0,p=0,v=0,m=0,g=0,x=0,_=0,y=0,M=0;o.sort(Vp);for(let A=0,P=o.length;A<P;A++){let N=o[A],z=N.color,H=N.intensity,B=N.distance,X=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)l+=z.r*H,h+=z.g*H,c+=z.b*H;else if(N.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(N.sh.coefficients[O],H);M++}else if(N.isDirectionalLight){let O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let j=N.shadow,$=t.get(N);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,i.directionalShadow[u]=$,i.directionalShadowMap[u]=X,i.directionalShadowMatrix[u]=N.shadow.matrix,m++}i.directional[u]=O,u++}else if(N.isSpotLight){let O=e.get(N);O.position.setFromMatrixPosition(N.matrixWorld),O.color.copy(z).multiplyScalar(H),O.distance=B,O.coneCos=Math.cos(N.angle),O.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),O.decay=N.decay,i.spot[f]=O;let j=N.shadow;if(N.map&&(i.spotLightMap[_]=N.map,_++,j.updateMatrices(N),N.castShadow&&y++),i.spotLightMatrix[f]=j.matrix,N.castShadow){let $=t.get(N);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,i.spotShadow[f]=$,i.spotShadowMap[f]=X,x++}f++}else if(N.isRectAreaLight){let O=e.get(N);O.color.copy(z).multiplyScalar(H),O.halfWidth.set(.5*N.width,0,0),O.halfHeight.set(0,.5*N.height,0),i.rectArea[p]=O,p++}else if(N.isPointLight){let O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),O.distance=N.distance,O.decay=N.decay,N.castShadow){let j=N.shadow,$=t.get(N);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,$.shadowCameraNear=j.camera.near,$.shadowCameraFar=j.camera.far,i.pointShadow[d]=$,i.pointShadowMap[d]=X,i.pointShadowMatrix[d]=N.shadow.matrix,g++}i.point[d]=O,d++}else if(N.isHemisphereLight){let O=e.get(N);O.skyColor.copy(N.color).multiplyScalar(H),O.groundColor.copy(N.groundColor).multiplyScalar(H),i.hemi[v]=O,v++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=c;let b=i.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===f&&b.rectAreaLength===p&&b.hemiLength===v&&b.numDirectionalShadows===m&&b.numPointShadows===g&&b.numSpotShadows===x&&b.numSpotMaps===_&&b.numLightProbes===M||(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=x+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=M,b.directionalLength=u,b.pointLength=d,b.spotLength=f,b.rectAreaLength=p,b.hemiLength=v,b.numDirectionalShadows=m,b.numPointShadows=g,b.numSpotShadows=x,b.numSpotMaps=_,b.numLightProbes=M,i.version=Hp++)},setupView:function(o,l){let h=0,c=0,u=0,d=0,f=0,p=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(p),h++}else if(g.isSpotLight){let x=i.spot[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(p),u++}else if(g.isRectAreaLight){let x=i.rectArea[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(g.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let x=i.point[c];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(p),c++}else if(g.isHemisphereLight){let x=i.hemi[f];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(p),f++}}},state:i}}function uc(s){let e=new Gp(s),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){n.camera=r,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){i.push(r)}}}function Wp(s){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),r;return n===void 0?(r=new uc(s),e.set(t,[r])):i>=n.length?(r=new uc(s),n.push(r)):r=n[i],r},dispose:function(){e=new WeakMap}}}var Vo=class extends on{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Go=class extends on{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xp(s,e,t){let i=new vs,n=new ne,r=new ne,a=new Be,o=new Vo({depthPacking:3201}),l=new Go,h={},c=t.maxTextureSize,u={[Ru]:1,[Cu]:0,[hi]:2},d=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ve;p.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new We(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function x(b,A){let P=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new $t(n.x,n.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(A,null,P,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(A,null,P,f,v,null)}function _(b,A,P,N){let z=null,H=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(H!==void 0)z=H;else if(z=P.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=z.uuid,X=A.uuid,O=h[B];O===void 0&&(O={},h[B]=O);let j=O[X];j===void 0&&(j=z.clone(),O[X]=j,A.addEventListener("dispose",M)),z=j}return z.visible=A.visible,z.wireframe=A.wireframe,z.side=N===3?A.shadowSide!==null?A.shadowSide:A.side:A.shadowSide!==null?A.shadowSide:u[A.side],z.alphaMap=A.alphaMap,z.alphaTest=A.alphaTest,z.map=A.map,z.clipShadows=A.clipShadows,z.clippingPlanes=A.clippingPlanes,z.clipIntersection=A.clipIntersection,z.displacementMap=A.displacementMap,z.displacementScale=A.displacementScale,z.displacementBias=A.displacementBias,z.wireframeLinewidth=A.wireframeLinewidth,z.linewidth=A.linewidth,P.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(s.properties.get(z).light=P),z}function y(b,A,P,N,z){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&z===3)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);let B=e.update(b),X=b.material;if(Array.isArray(X)){let O=B.groups;for(let j=0,$=O.length;j<$;j++){let te=O[j],ee=X[te.materialIndex];if(ee&&ee.visible){let he=_(b,ee,N,z);b.onBeforeShadow(s,b,A,P,B,he,te),s.renderBufferDirect(P,null,B,he,b,te),b.onAfterShadow(s,b,A,P,B,he,te)}}}else if(X.visible){let O=_(b,X,N,z);b.onBeforeShadow(s,b,A,P,B,O,null),s.renderBufferDirect(P,null,B,O,b,null),b.onAfterShadow(s,b,A,P,B,O,null)}}let H=b.children;for(let B=0,X=H.length;B<X;B++)y(H[B],A,P,N,z)}function M(b){b.target.removeEventListener("dispose",M);for(let A in h){let P=h[A],N=b.target.uuid;N in P&&(P[N].dispose(),delete P[N])}}this.render=function(b,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let N=s.getRenderTarget(),z=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),B=s.state;B.setBlending(0),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let X=g!==3&&this.type===3,O=g===3&&this.type!==3;for(let j=0,$=b.length;j<$;j++){let te=b[j],ee=te.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;n.copy(ee.mapSize);let he=ee.getFrameExtents();if(n.multiply(he),r.copy(ee.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/he.x),n.x=r.x*he.x,ee.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/he.y),n.y=r.y*he.y,ee.mapSize.y=r.y)),ee.map===null||X===!0||O===!0){let Q=this.type!==3?{minFilter:jt,magFilter:jt}:{};ee.map!==null&&ee.map.dispose(),ee.map=new $t(n.x,n.y,Q),ee.map.texture.name=te.name+".shadowMap",ee.camera.updateProjectionMatrix()}s.setRenderTarget(ee.map),s.clear();let ge=ee.getViewportCount();for(let Q=0;Q<ge;Q++){let se=ee.getViewport(Q);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),B.viewport(a),ee.updateMatrices(te,Q),i=ee.getFrustum(),y(A,P,ee.camera,te,this.type)}ee.isPointLightShadow!==!0&&this.type===3&&x(ee,P),ee.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(N,z,H)}}var jp={[Xu]:1,[qu]:6,[Yu]:7,[$u]:5,[ju]:0,[Ju]:2,[Ku]:4,[Zu]:3};function qp(s,e){let t=new function(){let S=!1,I=new Be,F=null,K=new Be(0,0,0,0);return{setMask:function(k){F===k||S||(s.colorMask(k,k,k,k),F=k)},setLocked:function(k){S=k},setClear:function(k,Z,Y,ie,ue){ue===!0&&(k*=ie,Z*=ie,Y*=ie),I.set(k,Z,Y,ie),K.equals(I)===!1&&(s.clearColor(k,Z,Y,ie),K.copy(I))},reset:function(){S=!1,F=null,K.set(-1,0,0,0)}}},i=new function(){let S=!1,I=!1,F=null,K=null,k=null;return{setReversed:function(Z){if(I!==Z){let Y=e.get("EXT_clip_control");I?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT);let ie=k;k=null,this.setClear(ie)}I=Z},getReversed:function(){return I},setTest:function(Z){Z?oe(s.DEPTH_TEST):ae(s.DEPTH_TEST)},setMask:function(Z){F===Z||S||(s.depthMask(Z),F=Z)},setFunc:function(Z){if(I&&(Z=jp[Z]),K!==Z){switch(Z){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}K=Z}},setLocked:function(Z){S=Z},setClear:function(Z){k!==Z&&(I&&(Z=1-Z),s.clearDepth(Z),k=Z)},reset:function(){S=!1,F=null,K=null,k=null,I=!1}}},n=new function(){let S=!1,I=null,F=null,K=null,k=null,Z=null,Y=null,ie=null,ue=null;return{setTest:function(ce){S||(ce?oe(s.STENCIL_TEST):ae(s.STENCIL_TEST))},setMask:function(ce){I===ce||S||(s.stencilMask(ce),I=ce)},setFunc:function(ce,ve,Se){F===ce&&K===ve&&k===Se||(s.stencilFunc(ce,ve,Se),F=ce,K=ve,k=Se)},setOp:function(ce,ve,Se){Z===ce&&Y===ve&&ie===Se||(s.stencilOp(ce,ve,Se),Z=ce,Y=ve,ie=Se)},setLocked:function(ce){S=ce},setClear:function(ce){ue!==ce&&(s.clearStencil(ce),ue=ce)},reset:function(){S=!1,I=null,F=null,K=null,k=null,Z=null,Y=null,ie=null,ue=null}}},r=new WeakMap,a=new WeakMap,o={},l={},h=new WeakMap,c=[],u=null,d=!1,f=null,p=null,v=null,m=null,g=null,x=null,_=null,y=new Te(0,0,0),M=0,b=!1,A=null,P=null,N=null,z=null,H=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,O=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=O>=1):j.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=O>=2);let $=null,te={},ee=s.getParameter(s.SCISSOR_BOX),he=s.getParameter(s.VIEWPORT),ge=new Be().fromArray(ee),Q=new Be().fromArray(he);function se(S,I,F,K){let k=new Uint8Array(4),Z=s.createTexture();s.bindTexture(S,Z),s.texParameteri(S,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(S,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Y=0;Y<F;Y++)S===s.TEXTURE_3D||S===s.TEXTURE_2D_ARRAY?s.texImage3D(I,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,k):s.texImage2D(I+Y,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,k);return Z}let de={};function oe(S){o[S]!==!0&&(s.enable(S),o[S]=!0)}function ae(S){o[S]!==!1&&(s.disable(S),o[S]=!1)}de[s.TEXTURE_2D]=se(s.TEXTURE_2D,s.TEXTURE_2D,1),de[s.TEXTURE_CUBE_MAP]=se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[s.TEXTURE_2D_ARRAY]=se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),de[s.TEXTURE_3D]=se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),oe(s.DEPTH_TEST),i.setFunc(3),U(!1),C(1),oe(s.CULL_FACE),D(0);let E={[nn]:s.FUNC_ADD,[Pu]:s.FUNC_SUBTRACT,[Iu]:s.FUNC_REVERSE_SUBTRACT};E[103]=s.MIN,E[104]=s.MAX;let T={[Lu]:s.ZERO,[Uu]:s.ONE,[Du]:s.SRC_COLOR,[Ja]:s.SRC_ALPHA,[Bu]:s.SRC_ALPHA_SATURATE,[ku]:s.DST_COLOR,[zu]:s.DST_ALPHA,[Nu]:s.ONE_MINUS_SRC_COLOR,[Ka]:s.ONE_MINUS_SRC_ALPHA,[Fu]:s.ONE_MINUS_DST_COLOR,[Ou]:s.ONE_MINUS_DST_ALPHA,[Hu]:s.CONSTANT_COLOR,[Vu]:s.ONE_MINUS_CONSTANT_COLOR,[Gu]:s.CONSTANT_ALPHA,[Wu]:s.ONE_MINUS_CONSTANT_ALPHA};function D(S,I,F,K,k,Z,Y,ie,ue,ce){if(S!==0){if(d===!1&&(oe(s.BLEND),d=!0),S===5)k=k||I,Z=Z||F,Y=Y||K,I===p&&k===g||(s.blendEquationSeparate(E[I],E[k]),p=I,g=k),F===v&&K===m&&Z===x&&Y===_||(s.blendFuncSeparate(T[F],T[K],T[Z],T[Y]),v=F,m=K,x=Z,_=Y),ie.equals(y)!==!1&&ue===M||(s.blendColor(ie.r,ie.g,ie.b,ue),y.copy(ie),M=ue),f=S,b=!1;else if(S!==f||ce!==b){if(p===nn&&g===nn||(s.blendEquation(s.FUNC_ADD),p=nn,g=nn),ce)switch(S){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}v=null,m=null,x=null,_=null,y.set(0,0,0),M=0,f=S,b=ce}}else d===!0&&(ae(s.BLEND),d=!1)}function U(S){A!==S&&(S?s.frontFace(s.CW):s.frontFace(s.CCW),A=S)}function C(S){S!==0?(oe(s.CULL_FACE),S!==P&&(S===1?s.cullFace(s.BACK):S===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ae(s.CULL_FACE),P=S}function L(S,I,F){S?(oe(s.POLYGON_OFFSET_FILL),z===I&&H===F||(s.polygonOffset(I,F),z=I,H=F)):ae(s.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:oe,disable:ae,bindFramebuffer:function(S,I){return l[S]!==I&&(s.bindFramebuffer(S,I),l[S]=I,S===s.DRAW_FRAMEBUFFER&&(l[s.FRAMEBUFFER]=I),S===s.FRAMEBUFFER&&(l[s.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(S,I){let F=c,K=!1;if(S){F=h.get(I),F===void 0&&(F=[],h.set(I,F));let k=S.textures;if(F.length!==k.length||F[0]!==s.COLOR_ATTACHMENT0){for(let Z=0,Y=k.length;Z<Y;Z++)F[Z]=s.COLOR_ATTACHMENT0+Z;F.length=k.length,K=!0}}else F[0]!==s.BACK&&(F[0]=s.BACK,K=!0);K&&s.drawBuffers(F)},useProgram:function(S){return u!==S&&(s.useProgram(S),u=S,!0)},setBlending:D,setMaterial:function(S,I){S.side===2?ae(s.CULL_FACE):oe(s.CULL_FACE);let F=S.side===1;I&&(F=!F),U(F),S.blending===1&&S.transparent===!1?D(0):D(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),i.setFunc(S.depthFunc),i.setTest(S.depthTest),i.setMask(S.depthWrite),t.setMask(S.colorWrite);let K=S.stencilWrite;n.setTest(K),K&&(n.setMask(S.stencilWriteMask),n.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),n.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),L(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):ae(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:U,setCullFace:C,setLineWidth:function(S){S!==N&&(X&&s.lineWidth(S),N=S)},setPolygonOffset:L,setScissorTest:function(S){S?oe(s.SCISSOR_TEST):ae(s.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=s.TEXTURE0+B-1),$!==S&&(s.activeTexture(S),$=S)},bindTexture:function(S,I,F){F===void 0&&(F=$===null?s.TEXTURE0+B-1:$);let K=te[F];K===void 0&&(K={type:void 0,texture:void 0},te[F]=K),K.type===S&&K.texture===I||($!==F&&(s.activeTexture(F),$=F),s.bindTexture(S,I||de[S]),K.type=S,K.texture=I)},unbindTexture:function(){let S=te[$];S!==void 0&&S.type!==void 0&&(s.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,I){let F=a.get(I);F===void 0&&(F=new WeakMap,a.set(I,F));let K=F.get(S);K===void 0&&(K=s.getUniformBlockIndex(I,S.name),F.set(S,K))},uniformBlockBinding:function(S,I){let F=a.get(I).get(S);r.get(I)!==F&&(s.uniformBlockBinding(I,F,S.__bindingPointIndex),r.set(I,F))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){ge.equals(S)===!1&&(s.scissor(S.x,S.y,S.z,S.w),ge.copy(S))},viewport:function(S){Q.equals(S)===!1&&(s.viewport(S.x,S.y,S.z,S.w),Q.copy(S))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),i.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),o={},$=null,te={},l={},h=new WeakMap,c=[],u=null,d=!1,f=null,p=null,v=null,m=null,g=null,x=null,_=null,y=new Te(0,0,0),M=0,b=!1,A=null,P=null,N=null,z=null,H=null,ge.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),t.reset(),i.reset(),n.reset()}}}function dc(s,e,t,i){let n=(function(r){switch(r){case Oi:case bc:return{byteLength:1,components:1};case ms:case Sc:case As:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case an:case Cl:case _i:return{byteLength:4,components:1};case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)})(i);switch(t){case Tc:case Ac:return s*e;case Rc:return s*e*2;case Cc:case Ll:return s*e/n.components*n.byteLength;case Pc:case Ul:return s*e*2/n.components*n.byteLength;case Ec:return s*e*3/n.components*n.byteLength;case si:case Dl:return s*e*4/n.components*n.byteLength;case mr:case gr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case vr:case xr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case no:case ro:return Math.max(s,16)*Math.max(e,8)/4;case io:case so:return Math.max(s,8)*Math.max(e,8)/2;case ao:case oo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case lo:case ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case po:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case fo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case mo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case go:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case vo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case _o:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case yo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case bo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case _r:case wo:case To:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ic:case Eo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ao:case Ro:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $p(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new ne,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,T){return f?new OffscreenCanvas(E,T):Sr("canvas")}function v(E,T,D){let U=1,C=ae(E);if((C.width>D||C.height>D)&&(U=D/Math.max(C.width,C.height)),U<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let L=Math.floor(U*C.width),S=Math.floor(U*C.height);u===void 0&&(u=p(L,S));let I=T?p(L,S):u;return I.width=L,I.height=S,I.getContext("2d").drawImage(E,0,0,L,S),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+L+"x"+S+")."),I}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),E}return E}function m(E){return E.generateMipmaps}function g(E){s.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(E,T,D,U,C=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let L=T;if(T===s.RED&&(D===s.FLOAT&&(L=s.R32F),D===s.HALF_FLOAT&&(L=s.R16F),D===s.UNSIGNED_BYTE&&(L=s.R8)),T===s.RED_INTEGER&&(D===s.UNSIGNED_BYTE&&(L=s.R8UI),D===s.UNSIGNED_SHORT&&(L=s.R16UI),D===s.UNSIGNED_INT&&(L=s.R32UI),D===s.BYTE&&(L=s.R8I),D===s.SHORT&&(L=s.R16I),D===s.INT&&(L=s.R32I)),T===s.RG&&(D===s.FLOAT&&(L=s.RG32F),D===s.HALF_FLOAT&&(L=s.RG16F),D===s.UNSIGNED_BYTE&&(L=s.RG8)),T===s.RG_INTEGER&&(D===s.UNSIGNED_BYTE&&(L=s.RG8UI),D===s.UNSIGNED_SHORT&&(L=s.RG16UI),D===s.UNSIGNED_INT&&(L=s.RG32UI),D===s.BYTE&&(L=s.RG8I),D===s.SHORT&&(L=s.RG16I),D===s.INT&&(L=s.RG32I)),T===s.RGB_INTEGER&&(D===s.UNSIGNED_BYTE&&(L=s.RGB8UI),D===s.UNSIGNED_SHORT&&(L=s.RGB16UI),D===s.UNSIGNED_INT&&(L=s.RGB32UI),D===s.BYTE&&(L=s.RGB8I),D===s.SHORT&&(L=s.RGB16I),D===s.INT&&(L=s.RGB32I)),T===s.RGBA_INTEGER&&(D===s.UNSIGNED_BYTE&&(L=s.RGBA8UI),D===s.UNSIGNED_SHORT&&(L=s.RGBA16UI),D===s.UNSIGNED_INT&&(L=s.RGBA32UI),D===s.BYTE&&(L=s.RGBA8I),D===s.SHORT&&(L=s.RGBA16I),D===s.INT&&(L=s.RGBA32I)),T===s.RGB&&D===s.UNSIGNED_INT_5_9_9_9_REV&&(L=s.RGB9_E5),T===s.RGBA){let S=C?jr:ke.getTransfer(U);D===s.FLOAT&&(L=s.RGBA32F),D===s.HALF_FLOAT&&(L=s.RGBA16F),D===s.UNSIGNED_BYTE&&(L=S===Ge?s.SRGB8_ALPHA8:s.RGBA8),D===s.UNSIGNED_SHORT_4_4_4_4&&(L=s.RGBA4),D===s.UNSIGNED_SHORT_5_5_5_1&&(L=s.RGB5_A1)}return L!==s.R16F&&L!==s.R32F&&L!==s.RG16F&&L!==s.RG32F&&L!==s.RGBA16F&&L!==s.RGBA32F||e.get("EXT_color_buffer_float"),L}function y(E,T){let D;return E?T===null||T===an||T===Hn?D=s.DEPTH24_STENCIL8:T===_i?D=s.DEPTH32F_STENCIL8:T===ms&&(D=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===an||T===Hn?D=s.DEPTH_COMPONENT24:T===_i?D=s.DEPTH_COMPONENT32F:T===ms&&(D=s.DEPTH_COMPONENT16),D}function M(E,T){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==jt&&E.minFilter!==Ut?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function b(E){let T=E.target;T.removeEventListener("dispose",b),(function(D){let U=i.get(D);if(U.__webglInit===void 0)return;let C=D.source,L=d.get(C);if(L){let S=L[U.__cacheKey];S.usedTimes--,S.usedTimes===0&&P(D),Object.keys(L).length===0&&d.delete(C)}i.remove(D)})(T),T.isVideoTexture&&c.delete(T)}function A(E){let T=E.target;T.removeEventListener("dispose",A),(function(D){let U=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(U.__webglFramebuffer[L]))for(let S=0;S<U.__webglFramebuffer[L].length;S++)s.deleteFramebuffer(U.__webglFramebuffer[L][S]);else s.deleteFramebuffer(U.__webglFramebuffer[L]);U.__webglDepthbuffer&&s.deleteRenderbuffer(U.__webglDepthbuffer[L])}else{if(Array.isArray(U.__webglFramebuffer))for(let L=0;L<U.__webglFramebuffer.length;L++)s.deleteFramebuffer(U.__webglFramebuffer[L]);else s.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&s.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&s.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let L=0;L<U.__webglColorRenderbuffer.length;L++)U.__webglColorRenderbuffer[L]&&s.deleteRenderbuffer(U.__webglColorRenderbuffer[L]);U.__webglDepthRenderbuffer&&s.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let C=D.textures;for(let L=0,S=C.length;L<S;L++){let I=i.get(C[L]);I.__webglTexture&&(s.deleteTexture(I.__webglTexture),a.memory.textures--),i.remove(C[L])}i.remove(D)})(T)}function P(E){let T=i.get(E);s.deleteTexture(T.__webglTexture);let D=E.source;delete d.get(D)[T.__cacheKey],a.memory.textures--}let N=0;function z(E,T){let D=i.get(E);if(E.isVideoTexture&&(function(U){let C=a.render.frame;c.get(U)!==C&&(c.set(U,C),U.update())})(E),E.isRenderTargetTexture===!1&&E.version>0&&D.__version!==E.version){let U=E.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(U.complete!==!1)return void $(D,E,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,D.__webglTexture,s.TEXTURE0+T)}let H={[ps]:s.REPEAT,[fs]:s.CLAMP_TO_EDGE,[to]:s.MIRRORED_REPEAT},B={[jt]:s.NEAREST,[Qu]:s.NEAREST_MIPMAP_NEAREST,[Fs]:s.NEAREST_MIPMAP_LINEAR,[Ut]:s.LINEAR,[hs]:s.LINEAR_MIPMAP_NEAREST,[Xt]:s.LINEAR_MIPMAP_LINEAR},X={[ed]:s.NEVER,[od]:s.ALWAYS,[td]:s.LESS,[nd]:s.LEQUAL,[id]:s.EQUAL,[ad]:s.GEQUAL,[sd]:s.GREATER,[rd]:s.NOTEQUAL};function O(E,T){if(T.type!==_i||e.has("OES_texture_float_linear")!==!1||T.magFilter!==Ut&&T.magFilter!==hs&&T.magFilter!==Fs&&T.magFilter!==Xt&&T.minFilter!==Ut&&T.minFilter!==hs&&T.minFilter!==Fs&&T.minFilter!==Xt||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,H[T.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,H[T.wrapT]),E!==s.TEXTURE_3D&&E!==s.TEXTURE_2D_ARRAY||s.texParameteri(E,s.TEXTURE_WRAP_R,H[T.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,B[T.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,B[T.minFilter]),T.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,X[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jt||T.minFilter!==Fs&&T.minFilter!==Xt||T.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function j(E,T){let D=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",b));let U=T.source,C=d.get(U);C===void 0&&(C={},d.set(U,C));let L=(function(S){let I=[];return I.push(S.wrapS),I.push(S.wrapT),I.push(S.wrapR||0),I.push(S.magFilter),I.push(S.minFilter),I.push(S.anisotropy),I.push(S.internalFormat),I.push(S.format),I.push(S.type),I.push(S.generateMipmaps),I.push(S.premultiplyAlpha),I.push(S.flipY),I.push(S.unpackAlignment),I.push(S.colorSpace),I.join()})(T);if(L!==E.__cacheKey){C[L]===void 0&&(C[L]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,D=!0),C[L].usedTimes++;let S=C[E.__cacheKey];S!==void 0&&(C[E.__cacheKey].usedTimes--,S.usedTimes===0&&P(T)),E.__cacheKey=L,E.__webglTexture=C[L].texture}return D}function $(E,T,D){let U=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(U=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(U=s.TEXTURE_3D);let C=j(E,T),L=T.source;t.bindTexture(U,E.__webglTexture,s.TEXTURE0+D);let S=i.get(L);if(L.version!==S.__version||C===!0){t.activeTexture(s.TEXTURE0+D);let I=ke.getPrimaries(ke.workingColorSpace),F=T.colorSpace===Ui?null:ke.getPrimaries(T.colorSpace),K=T.colorSpace===Ui||I===F?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let k=v(T.image,!1,n.maxTextureSize);k=oe(T,k);let Z=r.convert(T.format,T.colorSpace),Y=r.convert(T.type),ie,ue=_(T.internalFormat,Z,Y,T.colorSpace,T.isVideoTexture);O(U,T);let ce=T.mipmaps,ve=T.isVideoTexture!==!0,Se=S.__version===void 0||C===!0,Fe=L.dataReady,Le=M(T,k);if(T.isDepthTexture)ue=y(T.format===Vn,T.type),Se&&(ve?t.texStorage2D(s.TEXTURE_2D,1,ue,k.width,k.height):t.texImage2D(s.TEXTURE_2D,0,ue,k.width,k.height,0,Z,Y,null));else if(T.isDataTexture)if(ce.length>0){ve&&Se&&t.texStorage2D(s.TEXTURE_2D,Le,ue,ce[0].width,ce[0].height);for(let xe=0,He=ce.length;xe<He;xe++)ie=ce[xe],ve?Fe&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,ie.width,ie.height,Z,Y,ie.data):t.texImage2D(s.TEXTURE_2D,xe,ue,ie.width,ie.height,0,Z,Y,ie.data);T.generateMipmaps=!1}else ve?(Se&&t.texStorage2D(s.TEXTURE_2D,Le,ue,k.width,k.height),Fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,k.width,k.height,Z,Y,k.data)):t.texImage2D(s.TEXTURE_2D,0,ue,k.width,k.height,0,Z,Y,k.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,ue,ce[0].width,ce[0].height,k.depth);for(let xe=0,He=ce.length;xe<He;xe++)if(ie=ce[xe],T.format!==si)if(Z!==null)if(ve){if(Fe)if(T.layerUpdates.size>0){let qe=dc(ie.width,ie.height,T.format,T.type);for(let et of T.layerUpdates){let fe=ie.data.subarray(et*qe/ie.data.BYTES_PER_ELEMENT,(et+1)*qe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,et,ie.width,ie.height,1,Z,fe)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,ie.width,ie.height,k.depth,Z,ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xe,ue,ie.width,ie.height,k.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,ie.width,ie.height,k.depth,Z,Y,ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,xe,ue,ie.width,ie.height,k.depth,0,Z,Y,ie.data)}else{ve&&Se&&t.texStorage2D(s.TEXTURE_2D,Le,ue,ce[0].width,ce[0].height);for(let xe=0,He=ce.length;xe<He;xe++)ie=ce[xe],T.format!==si?Z!==null?ve?Fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,xe,0,0,ie.width,ie.height,Z,ie.data):t.compressedTexImage2D(s.TEXTURE_2D,xe,ue,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Fe&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,ie.width,ie.height,Z,Y,ie.data):t.texImage2D(s.TEXTURE_2D,xe,ue,ie.width,ie.height,0,Z,Y,ie.data)}else if(T.isDataArrayTexture)if(ve){if(Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,ue,k.width,k.height,k.depth),Fe)if(T.layerUpdates.size>0){let xe=dc(k.width,k.height,T.format,T.type);for(let He of T.layerUpdates){let qe=k.data.subarray(He*xe/k.data.BYTES_PER_ELEMENT,(He+1)*xe/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,He,k.width,k.height,1,Z,Y,qe)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,Z,Y,k.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ue,k.width,k.height,k.depth,0,Z,Y,k.data);else if(T.isData3DTexture)ve?(Se&&t.texStorage3D(s.TEXTURE_3D,Le,ue,k.width,k.height,k.depth),Fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,Z,Y,k.data)):t.texImage3D(s.TEXTURE_3D,0,ue,k.width,k.height,k.depth,0,Z,Y,k.data);else if(T.isFramebufferTexture){if(Se)if(ve)t.texStorage2D(s.TEXTURE_2D,Le,ue,k.width,k.height);else{let xe=k.width,He=k.height;for(let qe=0;qe<Le;qe++)t.texImage2D(s.TEXTURE_2D,qe,ue,xe,He,0,Z,Y,null),xe>>=1,He>>=1}}else if(ce.length>0){if(ve&&Se){let xe=ae(ce[0]);t.texStorage2D(s.TEXTURE_2D,Le,ue,xe.width,xe.height)}for(let xe=0,He=ce.length;xe<He;xe++)ie=ce[xe],ve?Fe&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,Z,Y,ie):t.texImage2D(s.TEXTURE_2D,xe,ue,Z,Y,ie);T.generateMipmaps=!1}else if(ve){if(Se){let xe=ae(k);t.texStorage2D(s.TEXTURE_2D,Le,ue,xe.width,xe.height)}Fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Z,Y,k)}else t.texImage2D(s.TEXTURE_2D,0,ue,Z,Y,k);m(T)&&g(U),S.__version=L.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function te(E,T,D,U,C,L){let S=r.convert(D.format,D.colorSpace),I=r.convert(D.type),F=_(D.internalFormat,S,I,D.colorSpace),K=i.get(T),k=i.get(D);if(k.__renderTarget=T,!K.__hasExternalTextures){let Z=Math.max(1,T.width>>L),Y=Math.max(1,T.height>>L);C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY?t.texImage3D(C,L,F,Z,Y,T.depth,0,S,I,null):t.texImage2D(C,L,F,Z,Y,0,S,I,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),de(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,U,C,k.__webglTexture,0,se(T)):(C===s.TEXTURE_2D||C>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&C<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,U,C,k.__webglTexture,L),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(E,T,D){if(s.bindRenderbuffer(s.RENDERBUFFER,E),T.depthBuffer){let U=T.depthTexture,C=U&&U.isDepthTexture?U.type:null,L=y(T.stencilBuffer,C),S=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,I=se(T);de(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,I,L,T.width,T.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,I,L,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,L,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,S,s.RENDERBUFFER,E)}else{let U=T.textures;for(let C=0;C<U.length;C++){let L=U[C],S=r.convert(L.format,L.colorSpace),I=r.convert(L.type),F=_(L.internalFormat,S,I,L.colorSpace),K=se(T);D&&de(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,K,F,T.width,T.height):de(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,K,F,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,F,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function he(E){let T=i.get(E),D=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let U=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),U){let C=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,U.removeEventListener("dispose",C)};U.addEventListener("dispose",C),T.__depthDisposeCallback=C}T.__boundDepthTexture=U}if(E.depthTexture&&!T.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");(function(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!C.depthTexture||!C.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=i.get(C.depthTexture);L.__renderTarget=C,L.__webglTexture&&C.depthTexture.image.width===C.width&&C.depthTexture.image.height===C.height||(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),z(C.depthTexture,0);let S=L.__webglTexture,I=se(C);if(C.depthTexture.format===gs)de(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,S,0,I):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,S,0);else{if(C.depthTexture.format!==Vn)throw new Error("Unknown depthTexture format");de(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,S,0,I):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,S,0)}})(T.__webglFramebuffer,E)}else if(D){T.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[U]),T.__webglDepthbuffer[U]===void 0)T.__webglDepthbuffer[U]=s.createRenderbuffer(),ee(T.__webglDepthbuffer[U],E,!1);else{let C=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,L=T.__webglDepthbuffer[U];s.bindRenderbuffer(s.RENDERBUFFER,L),s.framebufferRenderbuffer(s.FRAMEBUFFER,C,s.RENDERBUFFER,L)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ee(T.__webglDepthbuffer,E,!1);else{let U=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,C=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,C),s.framebufferRenderbuffer(s.FRAMEBUFFER,U,s.RENDERBUFFER,C)}t.bindFramebuffer(s.FRAMEBUFFER,null)}let ge=[],Q=[];function se(E){return Math.min(n.maxSamples,E.samples)}function de(E){let T=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function oe(E,T){let D=E.colorSpace,U=E.format,C=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||D!==Fi&&D!==Ui&&(ke.getTransfer(D)===Ge?U===si&&C===Oi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),T}function ae(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=function(){let E=N;return E>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+n.maxTextures),N+=1,E},this.resetTextureUnits=function(){N=0},this.setTexture2D=z,this.setTexture2DArray=function(E,T){let D=i.get(E);E.version>0&&D.__version!==E.version?$(D,E,T):t.bindTexture(s.TEXTURE_2D_ARRAY,D.__webglTexture,s.TEXTURE0+T)},this.setTexture3D=function(E,T){let D=i.get(E);E.version>0&&D.__version!==E.version?$(D,E,T):t.bindTexture(s.TEXTURE_3D,D.__webglTexture,s.TEXTURE0+T)},this.setTextureCube=function(E,T){let D=i.get(E);E.version>0&&D.__version!==E.version?(function(U,C,L){if(C.image.length!==6)return;let S=j(U,C),I=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+L);let F=i.get(I);if(I.version!==F.__version||S===!0){t.activeTexture(s.TEXTURE0+L);let K=ke.getPrimaries(ke.workingColorSpace),k=C.colorSpace===Ui?null:ke.getPrimaries(C.colorSpace),Z=C.colorSpace===Ui||K===k?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let Y=C.isCompressedTexture||C.image[0].isCompressedTexture,ie=C.image[0]&&C.image[0].isDataTexture,ue=[];for(let fe=0;fe<6;fe++)ue[fe]=Y||ie?ie?C.image[fe].image:C.image[fe]:v(C.image[fe],!0,n.maxCubemapSize),ue[fe]=oe(C,ue[fe]);let ce=ue[0],ve=r.convert(C.format,C.colorSpace),Se=r.convert(C.type),Fe=_(C.internalFormat,ve,Se,C.colorSpace),Le=C.isVideoTexture!==!0,xe=F.__version===void 0||S===!0,He=I.dataReady,qe,et=M(C,ce);if(O(s.TEXTURE_CUBE_MAP,C),Y){Le&&xe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,et,Fe,ce.width,ce.height);for(let fe=0;fe<6;fe++){qe=ue[fe].mipmaps;for(let De=0;De<qe.length;De++){let Xe=qe[De];C.format!==si?ve!==null?Le?He&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,Xe.width,Xe.height,ve,Xe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,Fe,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?He&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,Xe.width,Xe.height,ve,Se,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,Fe,Xe.width,Xe.height,0,ve,Se,Xe.data)}}}else{if(qe=C.mipmaps,Le&&xe){qe.length>0&&et++;let fe=ae(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,et,Fe,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ie){Le?He&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ue[fe].width,ue[fe].height,ve,Se,ue[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Fe,ue[fe].width,ue[fe].height,0,ve,Se,ue[fe].data);for(let De=0;De<qe.length;De++){let Xe=qe[De].image[fe].image;Le?He&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,Xe.width,Xe.height,ve,Se,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,Fe,Xe.width,Xe.height,0,ve,Se,Xe.data)}}else{Le?He&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ve,Se,ue[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Fe,ve,Se,ue[fe]);for(let De=0;De<qe.length;De++){let Xe=qe[De];Le?He&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,ve,Se,Xe.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,Fe,ve,Se,Xe.image[fe])}}}m(C)&&g(s.TEXTURE_CUBE_MAP),F.__version=I.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version})(D,E,T):t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+T)},this.rebindTextures=function(E,T,D){let U=i.get(E);T!==void 0&&te(U.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),D!==void 0&&he(E)},this.setupRenderTarget=function(E){let T=E.texture,D=i.get(E),U=i.get(T);E.addEventListener("dispose",A);let C=E.textures,L=E.isWebGLCubeRenderTarget===!0,S=C.length>1;if(S||(U.__webglTexture===void 0&&(U.__webglTexture=s.createTexture()),U.__version=T.version,a.memory.textures++),L){D.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0){D.__webglFramebuffer[I]=[];for(let F=0;F<T.mipmaps.length;F++)D.__webglFramebuffer[I][F]=s.createFramebuffer()}else D.__webglFramebuffer[I]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){D.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)D.__webglFramebuffer[I]=s.createFramebuffer()}else D.__webglFramebuffer=s.createFramebuffer();if(S)for(let I=0,F=C.length;I<F;I++){let K=i.get(C[I]);K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&de(E)===!1){D.__webglMultisampledFramebuffer=s.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let I=0;I<C.length;I++){let F=C[I];D.__webglColorRenderbuffer[I]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,D.__webglColorRenderbuffer[I]);let K=r.convert(F.format,F.colorSpace),k=r.convert(F.type),Z=_(F.internalFormat,K,k,F.colorSpace,E.isXRRenderTarget===!0),Y=se(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,Z,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+I,s.RENDERBUFFER,D.__webglColorRenderbuffer[I])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(D.__webglDepthRenderbuffer=s.createRenderbuffer(),ee(D.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(L){t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture),O(s.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0)for(let F=0;F<T.mipmaps.length;F++)te(D.__webglFramebuffer[I][F],E,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+I,F);else te(D.__webglFramebuffer[I],E,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(T)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(S){for(let I=0,F=C.length;I<F;I++){let K=C[I],k=i.get(K);t.bindTexture(s.TEXTURE_2D,k.__webglTexture),O(s.TEXTURE_2D,K),te(D.__webglFramebuffer,E,K,s.COLOR_ATTACHMENT0+I,s.TEXTURE_2D,0),m(K)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let I=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(I,U.__webglTexture),O(I,T),T.mipmaps&&T.mipmaps.length>0)for(let F=0;F<T.mipmaps.length;F++)te(D.__webglFramebuffer[F],E,T,s.COLOR_ATTACHMENT0,I,F);else te(D.__webglFramebuffer,E,T,s.COLOR_ATTACHMENT0,I,0);m(T)&&g(I),t.unbindTexture()}E.depthBuffer&&he(E)},this.updateRenderTargetMipmap=function(E){let T=E.textures;for(let D=0,U=T.length;D<U;D++){let C=T[D];if(m(C)){let L=x(E),S=i.get(C).__webglTexture;t.bindTexture(L,S),g(L),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(de(E)===!1){let T=E.textures,D=E.width,U=E.height,C=s.COLOR_BUFFER_BIT,L=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,S=i.get(E),I=T.length>1;if(I)for(let F=0;F<T.length;F++)t.bindFramebuffer(s.FRAMEBUFFER,S.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+F,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+F,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,S.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,S.__webglFramebuffer);for(let F=0;F<T.length;F++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(C|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(C|=s.STENCIL_BUFFER_BIT)),I){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,S.__webglColorRenderbuffer[F]);let K=i.get(T[F]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,K,0)}s.blitFramebuffer(0,0,D,U,0,0,D,U,C,s.NEAREST),l===!0&&(ge.length=0,Q.length=0,ge.push(s.COLOR_ATTACHMENT0+F),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ge.push(L),Q.push(L),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Q)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),I)for(let F=0;F<T.length;F++){t.bindFramebuffer(s.FRAMEBUFFER,S.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+F,s.RENDERBUFFER,S.__webglColorRenderbuffer[F]);let K=i.get(T[F]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+F,s.TEXTURE_2D,K,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,S.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let T=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=te,this.useMultisampledRTT=de}function Yp(s,e){return{convert:function(t,i=""){let n,r=ke.getTransfer(i);if(t===Oi)return s.UNSIGNED_BYTE;if(t===Pl)return s.UNSIGNED_SHORT_4_4_4_4;if(t===Il)return s.UNSIGNED_SHORT_5_5_5_1;if(t===wc)return s.UNSIGNED_INT_5_9_9_9_REV;if(t===bc)return s.BYTE;if(t===Sc)return s.SHORT;if(t===ms)return s.UNSIGNED_SHORT;if(t===Cl)return s.INT;if(t===an)return s.UNSIGNED_INT;if(t===_i)return s.FLOAT;if(t===As)return s.HALF_FLOAT;if(t===Tc)return s.ALPHA;if(t===Ec)return s.RGB;if(t===si)return s.RGBA;if(t===Ac)return s.LUMINANCE;if(t===Rc)return s.LUMINANCE_ALPHA;if(t===gs)return s.DEPTH_COMPONENT;if(t===Vn)return s.DEPTH_STENCIL;if(t===Cc)return s.RED;if(t===Ll)return s.RED_INTEGER;if(t===Pc)return s.RG;if(t===Ul)return s.RG_INTEGER;if(t===Dl)return s.RGBA_INTEGER;if(t===mr||t===gr||t===vr||t===xr)if(r===Ge){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===mr)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===gr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===vr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===xr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===mr)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===gr)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===vr)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===xr)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===io||t===no||t===so||t===ro){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===io)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===no)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===so)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===ro)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===ao||t===oo||t===lo){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===ao||t===oo)return r===Ge?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===lo)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===ho||t===co||t===uo||t===po||t===fo||t===mo||t===go||t===vo||t===xo||t===_o||t===yo||t===Mo||t===bo||t===So){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===ho)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===co)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===uo)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===po)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===fo)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===mo)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===go)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===vo)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===xo)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===_o)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===yo)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Mo)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===bo)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===So)return r===Ge?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===_r||t===wo||t===To){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===_r)return r===Ge?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===wo)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===To)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Ic||t===Eo||t===Ao||t===Ro){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===_r)return n.COMPRESSED_RED_RGTC1_EXT;if(t===Eo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Ao)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ro)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Hn?s.UNSIGNED_INT_24_8:s[t]!==void 0?s[t]:null}}}var Wo=class extends bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ni=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(h,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ni;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Xo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new wt;e.properties.get(n).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pt({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jo=class extends ki{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,p=null,v=new Xo,m=t.getContextAttributes(),g=null,x=null,_=[],y=[],M=new ne,b=null,A=new bt;A.viewport=new Be;let P=new bt;P.viewport=new Be;let N=[A,P],z=new Wo,H=null,B=null;function X(Q){let se=y.indexOf(Q.inputSource);if(se===-1)return;let de=_[se];de!==void 0&&(de.update(Q.inputSource,Q.frame,h||a),de.dispatchEvent({type:Q.type,data:Q.inputSource}))}function O(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",j);for(let Q=0;Q<_.length;Q++){let se=y[Q];se!==null&&(y[Q]=null,_[Q].disconnect(se))}H=null,B=null,v.reset(),e.setRenderTarget(g),f=null,d=null,u=null,n=null,x=null,ge.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}function j(Q){for(let se=0;se<Q.removed.length;se++){let de=Q.removed[se],oe=y.indexOf(de);oe>=0&&(y[oe]=null,_[oe].disconnect(de))}for(let se=0;se<Q.added.length;se++){let de=Q.added[se],oe=y.indexOf(de);if(oe===-1){for(let E=0;E<_.length;E++){if(E>=y.length){y.push(de),oe=E;break}if(y[E]===null){y[E]=de,oe=E;break}}if(oe===-1)break}let ae=_[oe];ae&&ae.connect(de)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let se=_[Q];return se===void 0&&(se=new cs,_[Q]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Q){let se=_[Q];return se===void 0&&(se=new cs,_[Q]=se),se.getGripSpace()},this.getHand=function(Q){let se=_[Q];return se===void 0&&(se=new cs,_[Q]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Q){if(n=Q,n!==null){if(g=e.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",O),n.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(M),n.renderState.layers===void 0){let se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,se),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new $t(f.framebufferWidth,f.framebufferHeight,{format:si,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let se=null,de=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?Vn:gs,de=m.stencil?Hn:an);let ae={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(ae),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new $t(d.textureWidth,d.textureHeight,{format:si,type:Oi,depthTexture:new Lr(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),ge.setContext(n),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let $=new R,te=new R;function ee(Q,se){se===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(se.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(n===null)return;let se=Q.near,de=Q.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(de=v.depthFar)),z.near=P.near=A.near=se,z.far=P.far=A.far=de,H===z.near&&B===z.far||(n.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,B=z.far),A.layers.mask=2|Q.layers.mask,P.layers.mask=4|Q.layers.mask,z.layers.mask=A.layers.mask|P.layers.mask;let oe=Q.parent,ae=z.cameras;ee(z,oe);for(let E=0;E<ae.length;E++)ee(ae[E],oe);ae.length===2?(function(E,T,D){$.setFromMatrixPosition(T.matrixWorld),te.setFromMatrixPosition(D.matrixWorld);let U=$.distanceTo(te),C=T.projectionMatrix.elements,L=D.projectionMatrix.elements,S=C[14]/(C[10]-1),I=C[14]/(C[10]+1),F=(C[9]+1)/C[5],K=(C[9]-1)/C[5],k=(C[8]-1)/C[0],Z=(L[8]+1)/L[0],Y=S*k,ie=S*Z,ue=U/(-k+Z),ce=ue*-k;if(T.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(ce),E.translateZ(ue),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),C[10]===-1)E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let ve=S+ue,Se=I+ue,Fe=Y-ce,Le=ie+(U-ce),xe=F*I/Se*ve,He=K*I/Se*ve;E.projectionMatrix.makePerspective(Fe,Le,xe,He,ve,Se),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(z,A,P):z.projectionMatrix.copy(A.projectionMatrix),(function(E,T,D){D===null?E.matrix.copy(T.matrixWorld):(E.matrix.copy(D.matrixWorld),E.matrix.invert(),E.matrix.multiply(T.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*Po*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(Q,z,oe)},this.getCamera=function(){return z},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)};let he=null,ge=new Nc;ge.setAnimationLoop((function(Q,se){if(c=se.getViewerPose(h||a),p=se,c!==null){let de=c.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let oe=!1;de.length!==z.cameras.length&&(z.cameras.length=0,oe=!0);for(let E=0;E<de.length;E++){let T=de[E],D=null;if(f!==null)D=f.getViewport(T);else{let C=u.getViewSubImage(d,T);D=C.viewport,E===0&&(e.setRenderTargetTextures(x,C.colorTexture,d.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(x))}let U=N[E];U===void 0&&(U=new bt,U.layers.enable(E),U.viewport=new Be,N[E]=U),U.matrix.fromArray(T.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(T.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(D.x,D.y,D.width,D.height),E===0&&(z.matrix.copy(U.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),oe===!0&&z.cameras.push(U)}let ae=n.enabledFeatures;if(ae&&ae.includes("depth-sensing")){let E=u.getDepthInformation(de[0]);E&&E.isValid&&E.texture&&v.init(e,E,n.renderState)}}for(let de=0;de<_.length;de++){let oe=y[de],ae=_[de];oe!==null&&ae!==void 0&&ae.update(oe,se,h||a)}he&&he(Q,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),p=null})),this.setAnimationLoop=function(Q){he=Q},this.dispose=function(){}}},en=new Mi,Jp=new Ie;function Kp(s,e){function t(n,r){n.matrixAutoUpdate===!0&&n.updateMatrix(),r.value.copy(n.matrix)}function i(n,r){n.opacity.value=r.opacity,r.color&&n.diffuse.value.copy(r.color),r.emissive&&n.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(n.map.value=r.map,t(r.map,n.mapTransform)),r.alphaMap&&(n.alphaMap.value=r.alphaMap,t(r.alphaMap,n.alphaMapTransform)),r.bumpMap&&(n.bumpMap.value=r.bumpMap,t(r.bumpMap,n.bumpMapTransform),n.bumpScale.value=r.bumpScale,r.side===1&&(n.bumpScale.value*=-1)),r.normalMap&&(n.normalMap.value=r.normalMap,t(r.normalMap,n.normalMapTransform),n.normalScale.value.copy(r.normalScale),r.side===1&&n.normalScale.value.negate()),r.displacementMap&&(n.displacementMap.value=r.displacementMap,t(r.displacementMap,n.displacementMapTransform),n.displacementScale.value=r.displacementScale,n.displacementBias.value=r.displacementBias),r.emissiveMap&&(n.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,n.emissiveMapTransform)),r.specularMap&&(n.specularMap.value=r.specularMap,t(r.specularMap,n.specularMapTransform)),r.alphaTest>0&&(n.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(n.envMap.value=o,en.copy(l),en.x*=-1,en.y*=-1,en.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(en.y*=-1,en.z*=-1),n.envMapRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(en)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=r.reflectivity,n.ior.value=r.ior,n.refractionRatio.value=r.refractionRatio),r.lightMap&&(n.lightMap.value=r.lightMap,n.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,n.lightMapTransform)),r.aoMap&&(n.aoMap.value=r.aoMap,n.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,r){r.color.getRGB(n.fogColor.value,Dc(s)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)},refreshMaterialUniforms:function(n,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(n,r):r.isMeshToonMaterial?(i(n,r),(function(h,c){c.gradientMap&&(h.gradientMap.value=c.gradientMap)})(n,r)):r.isMeshPhongMaterial?(i(n,r),(function(h,c){h.specular.value.copy(c.specular),h.shininess.value=Math.max(c.shininess,1e-4)})(n,r)):r.isMeshStandardMaterial?(i(n,r),(function(h,c){h.metalness.value=c.metalness,c.metalnessMap&&(h.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,h.metalnessMapTransform)),h.roughness.value=c.roughness,c.roughnessMap&&(h.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,h.roughnessMapTransform)),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)})(n,r),r.isMeshPhysicalMaterial&&(function(h,c,u){h.ior.value=c.ior,c.sheen>0&&(h.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),h.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(h.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,h.sheenColorMapTransform)),c.sheenRoughnessMap&&(h.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,h.sheenRoughnessMapTransform))),c.clearcoat>0&&(h.clearcoat.value=c.clearcoat,h.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(h.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,h.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(h.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===1&&h.clearcoatNormalScale.value.negate())),c.dispersion>0&&(h.dispersion.value=c.dispersion),c.iridescence>0&&(h.iridescence.value=c.iridescence,h.iridescenceIOR.value=c.iridescenceIOR,h.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(h.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,h.iridescenceMapTransform)),c.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),c.transmission>0&&(h.transmission.value=c.transmission,h.transmissionSamplerMap.value=u.texture,h.transmissionSamplerSize.value.set(u.width,u.height),c.transmissionMap&&(h.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,h.transmissionMapTransform)),h.thickness.value=c.thickness,c.thicknessMap&&(h.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=c.attenuationDistance,h.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(h.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(h.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=c.specularIntensity,h.specularColor.value.copy(c.specularColor),c.specularColorMap&&(h.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,h.specularColorMapTransform)),c.specularIntensityMap&&(h.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,h.specularIntensityMapTransform))})(n,r,l)):r.isMeshMatcapMaterial?(i(n,r),(function(h,c){c.matcap&&(h.matcap.value=c.matcap)})(n,r)):r.isMeshDepthMaterial?i(n,r):r.isMeshDistanceMaterial?(i(n,r),(function(h,c){let u=e.get(c).light;h.referencePosition.value.setFromMatrixPosition(u.matrixWorld),h.nearDistance.value=u.shadow.camera.near,h.farDistance.value=u.shadow.camera.far})(n,r)):r.isMeshNormalMaterial?i(n,r):r.isLineBasicMaterial?((function(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform))})(n,r),r.isLineDashedMaterial&&(function(h,c){h.dashSize.value=c.dashSize,h.totalSize.value=c.dashSize+c.gapSize,h.scale.value=c.scale})(n,r)):r.isPointsMaterial?(function(h,c,u,d){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.size.value=c.size*u,h.scale.value=.5*d,c.map&&(h.map.value=c.map,t(c.map,h.uvTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)})(n,r,a,o):r.isSpriteMaterial?(function(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.rotation.value=c.rotation,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)})(n,r):r.isShadowMaterial?(n.color.value.copy(r.color),n.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function Qp(s,e,t,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,f,p){let v=u.value,m=d+"_"+f;if(p[m]===void 0)return p[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=p[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return p[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function h(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function c(u){let d=u.target;d.removeEventListener("dispose",c);let f=a.indexOf(d.__bindingPointIndex);a.splice(f,1),s.deleteBuffer(n[d.id]),delete n[d.id],delete r[d.id]}return{bind:function(u,d){let f=d.program;i.uniformBlockBinding(u,f)},update:function(u,d){let f=n[u.id];f===void 0&&((function(m){let g=m.uniforms,x=0,_=16;for(let M=0,b=g.length;M<b;M++){let A=Array.isArray(g[M])?g[M]:[g[M]];for(let P=0,N=A.length;P<N;P++){let z=A[P],H=Array.isArray(z.value)?z.value:[z.value];for(let B=0,X=H.length;B<X;B++){let O=h(H[B]),j=x%_,$=j%O.boundary,te=j+$;x+=$,te!==0&&_-te<O.storage&&(x+=_-te),z.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=O.storage}}}let y=x%_;y>0&&(x+=_-y),m.__size=x,m.__cache={}})(u),f=(function(m){let g=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let x=s.createBuffer(),_=m.__size,y=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,_,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,g,x),x})(u),n[u.id]=f,u.addEventListener("dispose",c));let p=d.program;i.updateUBOMapping(u,p);let v=e.render.frame;r[u.id]!==v&&((function(m){let g=n[m.id],x=m.uniforms,_=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,g);for(let y=0,M=x.length;y<M;y++){let b=Array.isArray(x[y])?x[y]:[x[y]];for(let A=0,P=b.length;A<P;A++){let N=b[A];if(l(N,y,A,_)===!0){let z=N.__offset,H=Array.isArray(N.value)?N.value:[N.value],B=0;for(let X=0;X<H.length;X++){let O=H[X],j=h(O);typeof O=="number"||typeof O=="boolean"?(N.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,z+B,N.__data)):O.isMatrix3?(N.__data[0]=O.elements[0],N.__data[1]=O.elements[1],N.__data[2]=O.elements[2],N.__data[3]=0,N.__data[4]=O.elements[3],N.__data[5]=O.elements[4],N.__data[6]=O.elements[5],N.__data[7]=0,N.__data[8]=O.elements[6],N.__data[9]=O.elements[7],N.__data[10]=O.elements[8],N.__data[11]=0):(O.toArray(N.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(u),r[u.id]=v)},dispose:function(){for(let u in n)s.deleteBuffer(n[u]);a=[],n={},r={}}}}var Ur=class{constructor(e={}){let{canvas:t=hd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,M=!1,b=0,A=0,P=null,N=-1,z=null,H=new Be,B=new Be,X=null,O=new Te(0),j=0,$=t.width,te=t.height,ee=1,he=null,ge=null,Q=new Be(0,0,$,te),se=new Be(0,0,$,te),de=!1,oe=new vs,ae=!1,E=!1,T=new Ie,D=new Ie,U=new R,C=new Be,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function I(){return P===null?ee:1}let F,K,k,Z,Y,ie,ue,ce,ve,Se,Fe,Le,xe,He,qe,et,fe,De,Xe,Mn,zs,kt,ti,Xi,V=i;function Kn(w,G){return t.getContext(w,G)}try{let w={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",nh,!1),t.addEventListener("webglcontextrestored",sh,!1),t.addEventListener("webglcontextcreationerror",rh,!1),V===null){let G="webgl2";if(V=Kn(G,w),V===null)throw Kn(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function ih(){F=new Dd(V),F.init(),kt=new Yp(V,F),K=new Pd(V,F,e,kt),k=new qp(V,F),K.reverseDepthBuffer&&d&&k.buffers.depth.setReversed(!0),Z=new Od(V),Y=new Op,ie=new $p(V,F,k,Y,K,kt,Z),ue=new Ld(y),ce=new Ud(y),ve=new Td(V),ti=new Rd(V,ve),Se=new Nd(V,ve,Z,ti),Fe=new Fd(V,Se,ve,Z),Xe=new kd(V,K,ie),et=new Id(Y),Le=new zp(y,ue,ce,F,K,ti,et),xe=new Kp(y,Y),He=new Fp,qe=new Wp(F),De=new Ad(y,ue,ce,k,Fe,f,l),fe=new Xp(y,Fe,K),Xi=new Qp(V,Z,K,k),Mn=new Cd(V,F,Z),zs=new zd(V,F,Z),Z.programs=Le.programs,y.capabilities=K,y.extensions=F,y.properties=Y,y.renderLists=He,y.shadowMap=fe,y.state=k,y.info=Z}ih();let ut=new jo(y,V);function nh(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function sh(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let w=Z.autoReset,G=fe.enabled,q=fe.autoUpdate,J=fe.needsUpdate,W=fe.type;ih(),Z.autoReset=w,fe.enabled=G,fe.autoUpdate=q,fe.needsUpdate=J,fe.type=W}function rh(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ah(w){let G=w.target;G.removeEventListener("dispose",ah),(function(q){(function(J){let W=Y.get(J).programs;W!==void 0&&(W.forEach((function(re){Le.releaseProgram(re)})),J.isShaderMaterial&&Le.releaseShaderCache(J))})(q),Y.remove(q)})(G)}function oh(w,G,q){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,ks(w,G,q),w.side=0,w.needsUpdate=!0,ks(w,G,q),w.side=2):ks(w,G,q)}this.xr=ut,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=F.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=F.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(w){w!==void 0&&(ee=w,this.setSize($,te,!1))},this.getSize=function(w){return w.set($,te)},this.setSize=function(w,G,q=!0){ut.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):($=w,te=G,t.width=Math.floor(w*ee),t.height=Math.floor(G*ee),q===!0&&(t.style.width=w+"px",t.style.height=G+"px"),this.setViewport(0,0,w,G))},this.getDrawingBufferSize=function(w){return w.set($*ee,te*ee).floor()},this.setDrawingBufferSize=function(w,G,q){$=w,te=G,ee=q,t.width=Math.floor(w*q),t.height=Math.floor(G*q),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(H)},this.getViewport=function(w){return w.copy(Q)},this.setViewport=function(w,G,q,J){w.isVector4?Q.set(w.x,w.y,w.z,w.w):Q.set(w,G,q,J),k.viewport(H.copy(Q).multiplyScalar(ee).round())},this.getScissor=function(w){return w.copy(se)},this.setScissor=function(w,G,q,J){w.isVector4?se.set(w.x,w.y,w.z,w.w):se.set(w,G,q,J),k.scissor(B.copy(se).multiplyScalar(ee).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(w){k.setScissorTest(de=w)},this.setOpaqueSort=function(w){he=w},this.setTransparentSort=function(w){ge=w},this.getClearColor=function(w){return w.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(w=!0,G=!0,q=!0){let J=0;if(w){let W=!1;if(P!==null){let re=P.texture.format;W=re===Dl||re===Ul||re===Ll}if(W){let re=P.texture.type,pe=re===Oi||re===an||re===ms||re===Hn||re===Pl||re===Il,me=De.getClearColor(),Me=De.getClearAlpha(),Ee=me.r,Re=me.g,be=me.b;pe?(p[0]=Ee,p[1]=Re,p[2]=be,p[3]=Me,V.clearBufferuiv(V.COLOR,0,p)):(v[0]=Ee,v[1]=Re,v[2]=be,v[3]=Me,V.clearBufferiv(V.COLOR,0,v))}else J|=V.COLOR_BUFFER_BIT}G&&(J|=V.DEPTH_BUFFER_BIT),q&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",nh,!1),t.removeEventListener("webglcontextrestored",sh,!1),t.removeEventListener("webglcontextcreationerror",rh,!1),He.dispose(),qe.dispose(),Y.dispose(),ue.dispose(),ce.dispose(),Fe.dispose(),ti.dispose(),Xi.dispose(),Le.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",lh),ut.removeEventListener("sessionend",hh),ji.stop()},this.renderBufferDirect=function(w,G,q,J,W,re){G===null&&(G=L);let pe=W.isMesh&&W.matrixWorld.determinant()<0,me=(function(Oe,yt,gt,Pe,we){yt.isScene!==!0&&(yt=L),ie.resetTextureUnits();let Ft=yt.fog,da=Pe.isMeshStandardMaterial?yt.environment:null,Qn=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Fi,bn=(Pe.isMeshStandardMaterial?ce:ue).get(Pe.envMap||da),pa=Pe.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,fa=!!gt.attributes.tangent&&(!!Pe.normalMap||Pe.anisotropy>0),ma=!!gt.morphAttributes.position,Ti=!!gt.morphAttributes.normal,Tu=!!gt.morphAttributes.color,mh=0;Pe.toneMapped&&(P!==null&&P.isXRRenderTarget!==!0||(mh=y.toneMapping));let gh=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Eu=gh!==void 0?gh.length:0,Ne=Y.get(Pe),Au=g.state.lights;if(ae===!0&&(E===!0||Oe!==z)){let Pt=Oe===z&&Pe.id===N;et.setState(Pe,Oe,Pt)}let Bt=!1;Pe.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Au.state.version||Ne.outputColorSpace!==Qn||we.isBatchedMesh&&Ne.batching===!1?Bt=!0:we.isBatchedMesh||Ne.batching!==!0?we.isBatchedMesh&&Ne.batchingColor===!0&&we.colorTexture===null||we.isBatchedMesh&&Ne.batchingColor===!1&&we.colorTexture!==null||we.isInstancedMesh&&Ne.instancing===!1?Bt=!0:we.isInstancedMesh||Ne.instancing!==!0?we.isSkinnedMesh&&Ne.skinning===!1?Bt=!0:we.isSkinnedMesh||Ne.skinning!==!0?we.isInstancedMesh&&Ne.instancingColor===!0&&we.instanceColor===null||we.isInstancedMesh&&Ne.instancingColor===!1&&we.instanceColor!==null||we.isInstancedMesh&&Ne.instancingMorph===!0&&we.morphTexture===null||we.isInstancedMesh&&Ne.instancingMorph===!1&&we.morphTexture!==null||Ne.envMap!==bn||Pe.fog===!0&&Ne.fog!==Ft?Bt=!0:Ne.numClippingPlanes===void 0||Ne.numClippingPlanes===et.numPlanes&&Ne.numIntersection===et.numIntersection?(Ne.vertexAlphas!==pa||Ne.vertexTangents!==fa||Ne.morphTargets!==ma||Ne.morphNormals!==Ti||Ne.morphColors!==Tu||Ne.toneMapping!==mh||Ne.morphTargetsCount!==Eu)&&(Bt=!0):Bt=!0:Bt=!0:Bt=!0:Bt=!0:(Bt=!0,Ne.__version=Pe.version);let qi=Ne.currentProgram;Bt===!0&&(qi=ks(Pe,yt,we));let vh=!1,es=!1,ga=!1,rt=qi.getUniforms(),Ei=Ne.uniforms;if(k.useProgram(qi.program)&&(vh=!0,es=!0,ga=!0),Pe.id!==N&&(N=Pe.id,es=!0),vh||z!==Oe){k.buffers.depth.getReversed()?(T.copy(Oe.projectionMatrix),(function($i){let Ke=$i.elements;Ke[2]=.5*Ke[2]+.5*Ke[3],Ke[6]=.5*Ke[6]+.5*Ke[7],Ke[10]=.5*Ke[10]+.5*Ke[11],Ke[14]=.5*Ke[14]+.5*Ke[15]})(T),(function($i){let Ke=$i.elements;Ke[11]===-1?(Ke[10]=-Ke[10]-1,Ke[14]=-Ke[14]):(Ke[10]=-Ke[10],Ke[14]=1-Ke[14])})(T),rt.setValue(V,"projectionMatrix",T)):rt.setValue(V,"projectionMatrix",Oe.projectionMatrix),rt.setValue(V,"viewMatrix",Oe.matrixWorldInverse);let Pt=rt.map.cameraPosition;Pt!==void 0&&Pt.setValue(V,U.setFromMatrixPosition(Oe.matrixWorld)),K.logarithmicDepthBuffer&&rt.setValue(V,"logDepthBufFC",2/(Math.log(Oe.far+1)/Math.LN2)),(Pe.isMeshPhongMaterial||Pe.isMeshToonMaterial||Pe.isMeshLambertMaterial||Pe.isMeshBasicMaterial||Pe.isMeshStandardMaterial||Pe.isShaderMaterial)&&rt.setValue(V,"isOrthographic",Oe.isOrthographicCamera===!0),z!==Oe&&(z=Oe,es=!0,ga=!0)}if(we.isSkinnedMesh){rt.setOptional(V,we,"bindMatrix"),rt.setOptional(V,we,"bindMatrixInverse");let Pt=we.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),rt.setValue(V,"boneTexture",Pt.boneTexture,ie))}we.isBatchedMesh&&(rt.setOptional(V,we,"batchingTexture"),rt.setValue(V,"batchingTexture",we._matricesTexture,ie),rt.setOptional(V,we,"batchingIdTexture"),rt.setValue(V,"batchingIdTexture",we._indirectTexture,ie),rt.setOptional(V,we,"batchingColorTexture"),we._colorsTexture!==null&&rt.setValue(V,"batchingColorTexture",we._colorsTexture,ie));let va=gt.morphAttributes;va.position===void 0&&va.normal===void 0&&va.color===void 0||Xe.update(we,gt,qi),(es||Ne.receiveShadow!==we.receiveShadow)&&(Ne.receiveShadow=we.receiveShadow,rt.setValue(V,"receiveShadow",we.receiveShadow)),Pe.isMeshGouraudMaterial&&Pe.envMap!==null&&(Ei.envMap.value=bn,Ei.flipEnvMap.value=bn.isCubeTexture&&bn.isRenderTargetTexture===!1?-1:1),Pe.isMeshStandardMaterial&&Pe.envMap===null&&yt.environment!==null&&(Ei.envMapIntensity.value=yt.environmentIntensity),es&&(rt.setValue(V,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&(Ht=ga,(ii=Ei).ambientLightColor.needsUpdate=Ht,ii.lightProbe.needsUpdate=Ht,ii.directionalLights.needsUpdate=Ht,ii.directionalLightShadows.needsUpdate=Ht,ii.pointLights.needsUpdate=Ht,ii.pointLightShadows.needsUpdate=Ht,ii.spotLights.needsUpdate=Ht,ii.spotLightShadows.needsUpdate=Ht,ii.rectAreaLights.needsUpdate=Ht,ii.hemisphereLights.needsUpdate=Ht),Ft&&Pe.fog===!0&&xe.refreshFogUniforms(Ei,Ft),xe.refreshMaterialUniforms(Ei,Pe,ee,te,g.state.transmissionRenderTarget[Oe.id]),kn.upload(V,ph(Ne),Ei,ie));var ii,Ht;if(Pe.isShaderMaterial&&Pe.uniformsNeedUpdate===!0&&(kn.upload(V,ph(Ne),Ei,ie),Pe.uniformsNeedUpdate=!1),Pe.isSpriteMaterial&&rt.setValue(V,"center",we.center),rt.setValue(V,"modelViewMatrix",we.modelViewMatrix),rt.setValue(V,"normalMatrix",we.normalMatrix),rt.setValue(V,"modelMatrix",we.matrixWorld),Pe.isShaderMaterial||Pe.isRawShaderMaterial){let Pt=Pe.uniformsGroups;for(let $i=0,Ke=Pt.length;$i<Ke;$i++){let xh=Pt[$i];Xi.update(xh,qi),Xi.bind(xh,qi)}}return qi})(w,G,q,J,W);k.setMaterial(J,pe);let Me=q.index,Ee=1;if(J.wireframe===!0){if(Me=Se.getWireframeAttribute(q),Me===void 0)return;Ee=2}let Re=q.drawRange,be=q.attributes.position,Ue=Re.start*Ee,nt=(Re.start+Re.count)*Ee;re!==null&&(Ue=Math.max(Ue,re.start*Ee),nt=Math.min(nt,(re.start+re.count)*Ee)),Me!==null?(Ue=Math.max(Ue,0),nt=Math.min(nt,Me.count)):be!=null&&(Ue=Math.max(Ue,0),nt=Math.min(nt,be.count));let $e=nt-Ue;if($e<0||$e===1/0)return;let lt;ti.setup(W,J,me,q,Me);let Je=Mn;if(Me!==null&&(lt=ve.get(Me),Je=zs,Je.setIndex(lt)),W.isMesh)J.wireframe===!0?(k.setLineWidth(J.wireframeLinewidth*I()),Je.setMode(V.LINES)):Je.setMode(V.TRIANGLES);else if(W.isLine){let Oe=J.linewidth;Oe===void 0&&(Oe=1),k.setLineWidth(Oe*I()),W.isLineSegments?Je.setMode(V.LINES):W.isLineLoop?Je.setMode(V.LINE_LOOP):Je.setMode(V.LINE_STRIP)}else W.isPoints?Je.setMode(V.POINTS):W.isSprite&&Je.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Je.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))Je.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Oe=W._multiDrawStarts,yt=W._multiDrawCounts,gt=W._multiDrawCount,Pe=Me?ve.get(Me).bytesPerElement:1,we=Y.get(J).currentProgram.getUniforms();for(let Ft=0;Ft<gt;Ft++)we.setValue(V,"_gl_DrawID",Ft),Je.render(Oe[Ft]/Pe,yt[Ft])}else if(W.isInstancedMesh)Je.renderInstances(Ue,$e,W.count);else if(q.isInstancedBufferGeometry){let Oe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,yt=Math.min(q.instanceCount,Oe);Je.renderInstances(Ue,$e,yt)}else Je.render(Ue,$e)},this.compile=function(w,G,q=null){q===null&&(q=w),g=qe.get(q),g.init(G),_.push(g),q.traverseVisible((function(W){W.isLight&&W.layers.test(G.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))})),w!==q&&w.traverseVisible((function(W){W.isLight&&W.layers.test(G.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))})),g.setupLights();let J=new Set;return w.traverse((function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let re=W.material;if(re)if(Array.isArray(re))for(let pe=0;pe<re.length;pe++){let me=re[pe];oh(me,q,W),J.add(me)}else oh(re,q,W),J.add(re)})),_.pop(),g=null,J},this.compileAsync=function(w,G,q=null){let J=this.compile(w,G,q);return new Promise((W=>{function re(){J.forEach((function(pe){Y.get(pe).currentProgram.isReady()&&J.delete(pe)})),J.size!==0?setTimeout(re,10):W(w)}F.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)}))};let ca=null;function lh(){ji.stop()}function hh(){ji.start()}let ji=new Nc;function ua(w,G,q,J){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)g.pushLight(w),w.castShadow&&g.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||oe.intersectsSprite(w)){J&&C.setFromMatrixPosition(w.matrixWorld).applyMatrix4(D);let re=Fe.update(w),pe=w.material;pe.visible&&m.push(w,re,pe,q,C.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||oe.intersectsObject(w))){let re=Fe.update(w),pe=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),C.copy(w.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),C.copy(re.boundingSphere.center)),C.applyMatrix4(w.matrixWorld).applyMatrix4(D)),Array.isArray(pe)){let me=re.groups;for(let Me=0,Ee=me.length;Me<Ee;Me++){let Re=me[Me],be=pe[Re.materialIndex];be&&be.visible&&m.push(w,re,be,q,C.z,Re)}}else pe.visible&&m.push(w,re,pe,q,C.z,null)}}let W=w.children;for(let re=0,pe=W.length;re<pe;re++)ua(W[re],G,q,J)}function ch(w,G,q,J){let W=w.opaque,re=w.transmissive,pe=w.transparent;g.setupLightsView(q),ae===!0&&et.setGlobalState(y.clippingPlanes,q),J&&k.viewport(H.copy(J)),W.length>0&&Os(W,G,q),re.length>0&&Os(re,G,q),pe.length>0&&Os(pe,G,q),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function uh(w,G,q,J){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[J.id]===void 0&&(g.state.transmissionRenderTarget[J.id]=new $t(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?As:Oi,minFilter:Xt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));let W=g.state.transmissionRenderTarget[J.id],re=J.viewport||H;W.setSize(re.z,re.w);let pe=y.getRenderTarget();y.setRenderTarget(W),y.getClearColor(O),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),S&&De.render(q);let me=y.toneMapping;y.toneMapping=0;let Me=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),g.setupLightsView(J),ae===!0&&et.setGlobalState(y.clippingPlanes,J),Os(w,q,J),ie.updateMultisampleRenderTarget(W),ie.updateRenderTargetMipmap(W),F.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Re=0,be=G.length;Re<be;Re++){let Ue=G[Re],nt=Ue.object,$e=Ue.geometry,lt=Ue.material,Je=Ue.group;if(lt.side===2&&nt.layers.test(J.layers)){let Oe=lt.side;lt.side=1,lt.needsUpdate=!0,dh(nt,q,J,$e,lt,Je),lt.side=Oe,lt.needsUpdate=!0,Ee=!0}}Ee===!0&&(ie.updateMultisampleRenderTarget(W),ie.updateRenderTargetMipmap(W))}y.setRenderTarget(pe),y.setClearColor(O,j),Me!==void 0&&(J.viewport=Me),y.toneMapping=me}function Os(w,G,q){let J=G.isScene===!0?G.overrideMaterial:null;for(let W=0,re=w.length;W<re;W++){let pe=w[W],me=pe.object,Me=pe.geometry,Ee=J===null?pe.material:J,Re=pe.group;me.layers.test(q.layers)&&dh(me,G,q,Me,Ee,Re)}}function dh(w,G,q,J,W,re){w.onBeforeRender(y,G,q,J,W,re),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(y,G,q,J,w,re),W.transparent===!0&&W.side===2&&W.forceSinglePass===!1?(W.side=1,W.needsUpdate=!0,y.renderBufferDirect(q,G,J,W,w,re),W.side=0,W.needsUpdate=!0,y.renderBufferDirect(q,G,J,W,w,re),W.side=2):y.renderBufferDirect(q,G,J,W,w,re),w.onAfterRender(y,G,q,J,W,re)}function ks(w,G,q){G.isScene!==!0&&(G=L);let J=Y.get(w),W=g.state.lights,re=g.state.shadowsArray,pe=W.state.version,me=Le.getParameters(w,W.state,re,G,q),Me=Le.getProgramCacheKey(me),Ee=J.programs;J.environment=w.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(w.isMeshStandardMaterial?ce:ue).get(w.envMap||J.environment),J.envMapRotation=J.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,Ee===void 0&&(w.addEventListener("dispose",ah),Ee=new Map,J.programs=Ee);let Re=Ee.get(Me);if(Re!==void 0){if(J.currentProgram===Re&&J.lightsStateVersion===pe)return fh(w,me),Re}else me.uniforms=Le.getUniforms(w),w.onBeforeCompile(me,y),Re=Le.acquireProgram(me,Me),Ee.set(Me,Re),J.uniforms=me.uniforms;let be=J.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(be.clippingPlanes=et.uniform),fh(w,me),J.needsLights=(function(Ue){return Ue.isMeshLambertMaterial||Ue.isMeshToonMaterial||Ue.isMeshPhongMaterial||Ue.isMeshStandardMaterial||Ue.isShadowMaterial||Ue.isShaderMaterial&&Ue.lights===!0})(w),J.lightsStateVersion=pe,J.needsLights&&(be.ambientLightColor.value=W.state.ambient,be.lightProbe.value=W.state.probe,be.directionalLights.value=W.state.directional,be.directionalLightShadows.value=W.state.directionalShadow,be.spotLights.value=W.state.spot,be.spotLightShadows.value=W.state.spotShadow,be.rectAreaLights.value=W.state.rectArea,be.ltc_1.value=W.state.rectAreaLTC1,be.ltc_2.value=W.state.rectAreaLTC2,be.pointLights.value=W.state.point,be.pointLightShadows.value=W.state.pointShadow,be.hemisphereLights.value=W.state.hemi,be.directionalShadowMap.value=W.state.directionalShadowMap,be.directionalShadowMatrix.value=W.state.directionalShadowMatrix,be.spotShadowMap.value=W.state.spotShadowMap,be.spotLightMatrix.value=W.state.spotLightMatrix,be.spotLightMap.value=W.state.spotLightMap,be.pointShadowMap.value=W.state.pointShadowMap,be.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Re,J.uniformsList=null,Re}function ph(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=kn.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function fh(w,G){let q=Y.get(w);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}ji.setAnimationLoop((function(w){ca&&ca(w)})),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(w){ca=w,ut.setAnimationLoop(w),w===null?ji.stop():ji.start()},ut.addEventListener("sessionstart",lh),ut.addEventListener("sessionend",hh),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,G,P),g=qe.get(w,_.length),g.init(G),_.push(g),D.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),oe.setFromProjectionMatrix(D),E=this.localClippingEnabled,ae=et.init(this.clippingPlanes,E),m=He.get(w,x.length),m.init(),x.push(m),ut.enabled===!0&&ut.isPresenting===!0){let re=y.xr.getDepthSensingMesh();re!==null&&ua(re,G,-1/0,y.sortObjects)}ua(w,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(he,ge),S=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,S&&De.addToRenderList(m,w),this.info.render.frame++,ae===!0&&et.beginShadows();let q=g.state.shadowsArray;fe.render(q,w,G),ae===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,W=m.transmissive;if(g.setupLights(),G.isArrayCamera){let re=G.cameras;if(W.length>0)for(let pe=0,me=re.length;pe<me;pe++)uh(J,W,w,re[pe]);S&&De.render(w);for(let pe=0,me=re.length;pe<me;pe++){let Me=re[pe];ch(m,w,Me,Me.viewport)}}else W.length>0&&uh(J,W,w,G),S&&De.render(w),ch(m,w,G);P!==null&&(ie.updateMultisampleRenderTarget(P),ie.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(y,w,G),ti.resetDefaultState(),N=-1,z=null,_.pop(),_.length>0?(g=_[_.length-1],ae===!0&&et.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,G,q){Y.get(w.texture).__webglTexture=G,Y.get(w.depthTexture).__webglTexture=q;let J=Y.get(w);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=q===void 0,J.__autoAllocateDepthBuffer||F.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,G){let q=Y.get(w);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,q=0){P=w,b=G,A=q;let J=!0,W=null,re=!1,pe=!1;if(w){let me=Y.get(w);if(me.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(V.FRAMEBUFFER,null),J=!1;else if(me.__webglFramebuffer===void 0)ie.setupRenderTarget(w);else if(me.__hasExternalTextures)ie.rebindTextures(w,Y.get(w.texture).__webglTexture,Y.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Re=w.depthTexture;if(me.__boundDepthTexture!==Re){if(Re!==null&&Y.has(Re)&&(w.width!==Re.image.width||w.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(w)}}let Me=w.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(pe=!0);let Ee=Y.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(W=Array.isArray(Ee[G])?Ee[G][q]:Ee[G],re=!0):W=w.samples>0&&ie.useMultisampledRTT(w)===!1?Y.get(w).__webglMultisampledFramebuffer:Array.isArray(Ee)?Ee[q]:Ee,H.copy(w.viewport),B.copy(w.scissor),X=w.scissorTest}else H.copy(Q).multiplyScalar(ee).floor(),B.copy(se).multiplyScalar(ee).floor(),X=de;if(k.bindFramebuffer(V.FRAMEBUFFER,W)&&J&&k.drawBuffers(w,W),k.viewport(H),k.scissor(B),k.setScissorTest(X),re){let me=Y.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,me.__webglTexture,q)}else if(pe){let me=Y.get(w.texture),Me=G||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,me.__webglTexture,q||0,Me)}N=-1},this.readRenderTargetPixels=function(w,G,q,J,W,re,pe){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pe!==void 0&&(me=me[pe]),me){k.bindFramebuffer(V.FRAMEBUFFER,me);try{let Me=w.texture,Ee=Me.format,Re=Me.type;if(!K.textureFormatReadable(Ee))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Re))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");G>=0&&G<=w.width-J&&q>=0&&q<=w.height-W&&V.readPixels(G,q,J,W,kt.convert(Ee),kt.convert(Re),re)}finally{let Me=P!==null?Y.get(P).__webglFramebuffer:null;k.bindFramebuffer(V.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(w,G,q,J,W,re,pe){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pe!==void 0&&(me=me[pe]),me){let Me=w.texture,Ee=Me.format,Re=Me.type;if(!K.textureFormatReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=w.width-J&&q>=0&&q<=w.height-W){k.bindFramebuffer(V.FRAMEBUFFER,me);let be=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,be),V.bufferData(V.PIXEL_PACK_BUFFER,re.byteLength,V.STREAM_READ),V.readPixels(G,q,J,W,kt.convert(Ee),kt.convert(Re),0);let Ue=P!==null?Y.get(P).__webglFramebuffer:null;k.bindFramebuffer(V.FRAMEBUFFER,Ue);let nt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await(function($e,lt,Je){return new Promise((function(Oe,yt){setTimeout((function gt(){switch($e.clientWaitSync(lt,$e.SYNC_FLUSH_COMMANDS_BIT,0)){case $e.WAIT_FAILED:yt();break;case $e.TIMEOUT_EXPIRED:setTimeout(gt,Je);break;default:Oe()}}),Je)}))})(V,nt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,be),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,re),V.deleteBuffer(be),V.deleteSync(nt),re}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,G=null,q=0){w.isTexture!==!0&&(ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1]);let J=Math.pow(2,-q),W=Math.floor(w.image.width*J),re=Math.floor(w.image.height*J),pe=G!==null?G.x:0,me=G!==null?G.y:0;ie.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,q,0,0,pe,me,W,re),k.unbindTexture()},this.copyTextureToTexture=function(w,G,q=null,J=null,W=0){let re,pe,me,Me,Ee,Re,be,Ue,nt;w.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,w=arguments[1],G=arguments[2],W=arguments[3]||0,q=null);let $e=w.isCompressedTexture?w.mipmaps[W]:w.image;q!==null?(re=q.max.x-q.min.x,pe=q.max.y-q.min.y,me=q.isBox3?q.max.z-q.min.z:1,Me=q.min.x,Ee=q.min.y,Re=q.isBox3?q.min.z:0):(re=$e.width,pe=$e.height,me=$e.depth||1,Me=0,Ee=0,Re=0),J!==null?(be=J.x,Ue=J.y,nt=J.z):(be=0,Ue=0,nt=0);let lt=kt.convert(G.format),Je=kt.convert(G.type),Oe;G.isData3DTexture?(ie.setTexture3D(G,0),Oe=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ie.setTexture2DArray(G,0),Oe=V.TEXTURE_2D_ARRAY):(ie.setTexture2D(G,0),Oe=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let yt=V.getParameter(V.UNPACK_ROW_LENGTH),gt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Pe=V.getParameter(V.UNPACK_SKIP_PIXELS),we=V.getParameter(V.UNPACK_SKIP_ROWS),Ft=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,$e.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,$e.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Me),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ee),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Re);let da=w.isDataArrayTexture||w.isData3DTexture,Qn=G.isDataArrayTexture||G.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let bn=Y.get(w),pa=Y.get(G),fa=Y.get(bn.__renderTarget),ma=Y.get(pa.__renderTarget);k.bindFramebuffer(V.READ_FRAMEBUFFER,fa.__webglFramebuffer),k.bindFramebuffer(V.DRAW_FRAMEBUFFER,ma.__webglFramebuffer);for(let Ti=0;Ti<me;Ti++)da&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Y.get(w).__webglTexture,W,Re+Ti),w.isDepthTexture?(Qn&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Y.get(G).__webglTexture,W,nt+Ti),V.blitFramebuffer(Me,Ee,re,pe,be,Ue,re,pe,V.DEPTH_BUFFER_BIT,V.NEAREST)):Qn?V.copyTexSubImage3D(Oe,W,be,Ue,nt+Ti,Me,Ee,re,pe):V.copyTexSubImage2D(Oe,W,be,Ue,nt+Ti,Me,Ee,re,pe);k.bindFramebuffer(V.READ_FRAMEBUFFER,null),k.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Qn?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(Oe,W,be,Ue,nt,re,pe,me,lt,Je,$e.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Oe,W,be,Ue,nt,re,pe,me,lt,$e.data):V.texSubImage3D(Oe,W,be,Ue,nt,re,pe,me,lt,Je,$e):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,W,be,Ue,re,pe,lt,Je,$e.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,W,be,Ue,$e.width,$e.height,lt,$e.data):V.texSubImage2D(V.TEXTURE_2D,W,be,Ue,re,pe,lt,Je,$e);V.pixelStorei(V.UNPACK_ROW_LENGTH,yt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,gt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Pe),V.pixelStorei(V.UNPACK_SKIP_ROWS,we),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ft),W===0&&G.generateMipmaps&&V.generateMipmap(Oe),k.unbindTexture()},this.copyTextureToTexture3D=function(w,G,q=null,J=null,W=0){return w.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,J=arguments[1]||null,w=arguments[2],G=arguments[3],W=arguments[4]||0),ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,G,q,J,W)},this.initRenderTarget=function(w){Y.get(w).__webglFramebuffer===void 0&&ie.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ie.setTextureCube(w,0):w.isData3DTexture?ie.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ie.setTexture2DArray(w,0):ie.setTexture2D(w,0),k.unbindTexture()},this.resetState=function(){b=0,A=0,P=null,k.reset(),ti.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=ke._getUnpackColorSpace()}};var hn=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var kf=new R;var Ff=new R,Bf=new R,Hf=new R,Vf=new ne,Gf=new ne,Wf=new Ie,Xf=new R,jf=new R,qf=new R,$f=new ne,Yf=new ne,Zf=new ne;var Jf=new R,Kf=new R;var Qf=new R,em=new Be,tm=new Be,im=new R,nm=new Ie,sm=new R,rm=new At,am=new Ie,om=new Wn;var lm=new Ie,hm=new Ie;var _s=class extends it{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cm=new Ie,um=new Ie;var dm=new oi,pm=new Ie,fm=new We,mm=new At;var qo=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},gm=new Ie,vm=new Te(1,1,1),xm=new vs,_m=new oi,ym=new At,Mm=new R,bm=new R,Sm=new R,wm=new qo,Tm=new We;var Em=new R,Am=new R,Rm=new Ie,Cm=new Wn,Pm=new At,Im=new R,Lm=new R;var Um=new R,Dm=new R;var ys=class extends on{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pc=new Ie,$o=new Wn,ar=new At,or=new R,Dr=class extends Dt{constructor(e=new Ve,t=new ys){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ar.copy(i.boundingSphere),ar.applyMatrix4(n),ar.radius+=r,e.ray.intersectsSphere(ar)===!1)return;pc.copy(n).invert(),$o.copy(e.ray).applyMatrix4(pc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,c=i.attributes.position;if(h!==null)for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++){let f=h.getX(u);or.fromBufferAttribute(c,f),fc(or,f,l,n,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++)or.fromBufferAttribute(c,u),fc(or,u,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function fc(s,e,t,i,n,r,a){let o=$o.distanceSqToPoint(s);if(o<t){let l=new R;$o.closestPointToPoint(s,l),l.applyMatrix4(i);let h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Nt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,r=i.length,a;a=t||e*i[r-1];let o,l=0,h=r-1;for(;l<=h;)if(n=Math.floor(l+(h-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){h=n;break}h=n-1}if(n=h,i[n]===a)return n/(r-1);let c=i[n];return(n+(a-c)/(i[n+1]-c))/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new ne:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new R,n=[],r=[],a=[],o=new R,l=new Ie;for(let f=0;f<=e;f++){let p=f/e;n[f]=this.getTangentAt(p,new R)}r[0]=new R,a[0]=new R;let h=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(vt(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(t===!0){let f=Math.acos(vt(r[0].dot(r[e]),-1,1));f/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ms=class extends Nt{constructor(e=0,t=0,i=1,n=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let i=t,n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(r=a?0:n),this.aClockwise!==!0||a||(r===n?r=-n:r-=n);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yo=class extends Ms{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fl(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){n(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let d=(a-r)/h-(o-r)/(h+c)+(o-a)/c,f=(o-a)/c-(l-a)/(c+u)+(l-o)/u;d*=c,f*=c,n(a,o,d,f)},calc:function(r){let a=r*r;return s+e*r+t*a+i*(a*r)}}}var lr=new R,ja=new Fl,qa=new Fl,$a=new Fl,Zo=class extends Nt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new R){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o,l,h=Math.floor(a),c=a-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/r)+1)*r:c===0&&h===r-1&&(h=r-2,c=1),this.closed||h>0?o=n[(h-1)%r]:(lr.subVectors(n[0],n[1]).add(n[0]),o=lr);let u=n[h%r],d=n[(h+1)%r];if(this.closed||h+2<r?l=n[(h+2)%r]:(lr.subVectors(n[r-1],n[r-2]).add(n[r-1]),l=lr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),ja.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,p,v,m),qa.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,p,v,m),$a.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,p,v,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),qa.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),$a.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(ja.calc(c),qa.calc(c),$a.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mc(s,e,t,i,n){let r=.5*(i-e),a=.5*(n-t),o=s*s;return(2*t-2*i+r+a)*(s*o)+(-3*t+3*i-2*r-a)*o+r*s+t}function us(s,e,t,i){return(function(n,r){let a=1-n;return a*a*r})(s,e)+(function(n,r){return 2*(1-n)*n*r})(s,t)+(function(n,r){return n*n*r})(s,i)}function ds(s,e,t,i,n){return(function(r,a){let o=1-r;return o*o*o*a})(s,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(s,t)+(function(r,a){return 3*(1-r)*r*r*a})(s,i)+(function(r,a){return r*r*r*a})(s,n)}var Nr=class extends Nt{constructor(e=new ne,t=new ne,i=new ne,n=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ne){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ds(e,n.x,r.x,a.x,o.x),ds(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends Nt{constructor(e=new R,t=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new R){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ds(e,n.x,r.x,a.x,o.x),ds(e,n.y,r.y,a.y,o.y),ds(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zr=class extends Nt{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Nt{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends Nt{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(us(e,n.x,r.x,a.x),us(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends Nt{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(us(e,n.x,r.x,a.x),us(e,n.y,r.y,a.y),us(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends Nt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],h=n[a],c=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(mc(o,l.x,h.x,c.x,u.x),mc(o,l.y,h.y,c.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ne().fromArray(n))}return this}},Br=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:Zo,CubicBezierCurve:Nr,CubicBezierCurve3:Jo,EllipseCurve:Ms,LineCurve:zr,LineCurve3:Ko,QuadraticBezierCurve:Or,QuadraticBezierCurve3:kr,SplineCurve:Fr}),Qo=class extends Nt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Br[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Br[n.type]().fromJSON(n))}return this}},bs=class extends Qo{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new zr(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let r=new Or(this.currentPoint.clone(),new ne(e,t),new ne(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,a){let o=new Nr(this.currentPoint.clone(),new ne(e,t),new ne(i,n),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Fr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,r,a),this}absarc(e,t,i,n,r,a){return this.absellipse(e,t,i,i,n,r,a),this}ellipse(e,t,i,n,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,n,r,a,o,l),this}absellipse(e,t,i,n,r,a,o,l){let h=new Ms(e,t,i,n,r,a,o,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hr=class s extends Ve{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=vt(n,0,2*Math.PI);let r=[],a=[],o=[],l=[],h=[],c=1/t,u=new R,d=new ne,f=new R,p=new R,v=new R,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=1*g,f.y=-m,f.z=0*g,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=1*g,f.y=-m,f.z=0*g,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let x=0;x<=t;x++){let _=i+x*c*n,y=Math.sin(_),M=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*M,a.push(u.x,u.y,u.z),d.x=x/t,d.y=b/(e.length-1),o.push(d.x,d.y);let A=l[3*b+0]*y,P=l[3*b+1],N=l[3*b+0]*M;h.push(A,P,N)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,M=y,b=y+e.length,A=y+e.length+1,P=y+1;r.push(M,b,P),r.push(A,P,b)}this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("uv",new _e(o,2)),this.setAttribute("normal",new _e(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},el=class s extends Hr{constructor(e=1,t=1,i=4,n=8){let r=new bs;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},tl=class s extends Ve{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new R,c=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*n;h.x=e*Math.cos(f),h.y=e*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[d]/e+1)/2,c.y=(a[d+1]/e+1)/2,l.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vr=class s extends Ve{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),r=Math.floor(r);let c=[],u=[],d=[],f=[],p=0,v=[],m=i/2,g=0;function x(_){let y=p,M=new ne,b=new R,A=0,P=_===!0?e:t,N=_===!0?1:-1;for(let H=1;H<=n;H++)u.push(0,m*N,0),d.push(0,N,0),f.push(.5,.5),p++;let z=p;for(let H=0;H<=n;H++){let B=H/n*l+o,X=Math.cos(B),O=Math.sin(B);b.x=P*O,b.y=m*N,b.z=P*X,u.push(b.x,b.y,b.z),d.push(0,N,0),M.x=.5*X+.5,M.y=.5*O*N+.5,f.push(M.x,M.y),p++}for(let H=0;H<n;H++){let B=y+H,X=z+H;_===!0?c.push(X,X+1,B):c.push(X+1,X,B),A+=3}h.addGroup(g,A,_===!0?1:2),g+=A}(function(){let _=new R,y=new R,M=0,b=(t-e)/i;for(let A=0;A<=r;A++){let P=[],N=A/r,z=N*(t-e)+e;for(let H=0;H<=n;H++){let B=H/n,X=B*l+o,O=Math.sin(X),j=Math.cos(X);y.x=z*O,y.y=-N*i+m,y.z=z*j,u.push(y.x,y.y,y.z),_.set(O,b,j).normalize(),d.push(_.x,_.y,_.z),f.push(B,1-N),P.push(p++)}v.push(P)}for(let A=0;A<n;A++)for(let P=0;P<r;P++){let N=v[P][A],z=v[P+1][A],H=v[P+1][A+1],B=v[P][A+1];(e>0||P!==0)&&(c.push(N,z,B),M+=3),(t>0||P!==r-1)&&(c.push(z,H,B),M+=3)}h.addGroup(g,M,0),g+=M})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},il=class s extends Vr{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cn=class s extends Ve{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];function o(d,f,p,v){let m=v+1,g=[];for(let x=0;x<=m;x++){g[x]=[];let _=d.clone().lerp(p,x/m),y=f.clone().lerp(p,x/m),M=m-x;for(let b=0;b<=M;b++)g[x][b]=b===0&&x===m?_:_.clone().lerp(y,b/M)}for(let x=0;x<m;x++)for(let _=0;_<2*(m-x)-1;_++){let y=Math.floor(_/2);_%2==0?(l(g[x][y+1]),l(g[x+1][y]),l(g[x][y])):(l(g[x][y+1]),l(g[x+1][y+1]),l(g[x+1][y]))}}function l(d){r.push(d.x,d.y,d.z)}function h(d,f){let p=3*d;f.x=e[p+0],f.y=e[p+1],f.z=e[p+2]}function c(d,f,p,v){v<0&&d.x===1&&(a[f]=d.x-1),p.x===0&&p.z===0&&(a[f]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new R,p=new R,v=new R;for(let m=0;m<t.length;m+=3)h(t[m+0],f),h(t[m+1],p),h(t[m+2],v),o(f,p,v,d)})(n),(function(d){let f=new R;for(let p=0;p<r.length;p+=3)f.x=r[p+0],f.y=r[p+1],f.z=r[p+2],f.normalize().multiplyScalar(d),r[p+0]=f.x,r[p+1]=f.y,r[p+2]=f.z})(i),(function(){let d=new R;for(let p=0;p<r.length;p+=3){d.x=r[p+0],d.y=r[p+1],d.z=r[p+2];let v=u(d)/2/Math.PI+.5,m=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);a.push(v,1-m)}var f;(function(){let p=new R,v=new R,m=new R,g=new R,x=new ne,_=new ne,y=new ne;for(let M=0,b=0;M<r.length;M+=9,b+=6){p.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),m.set(r[M+6],r[M+7],r[M+8]),x.set(a[b+0],a[b+1]),_.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),g.copy(p).add(v).add(m).divideScalar(3);let A=u(g);c(x,b+0,p,A),c(_,b+2,v,A),c(y,b+4,m,A)}})(),(function(){for(let p=0;p<a.length;p+=6){let v=a[p+0],m=a[p+2],g=a[p+4],x=Math.max(v,m,g),_=Math.min(v,m,g);x>.9&&_<.1&&(v<.2&&(a[p+0]+=1),m<.2&&(a[p+2]+=1),g<.2&&(a[p+4]+=1))}})()})(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},nl=class s extends cn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},hr=new R,cr=new R,Ya=new R,ur=new Di,sl=class extends Ve{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),r=Math.cos(yr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],c=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){a?(h[0]=a.getX(p),h[1]=a.getX(p+1),h[2]=a.getX(p+2)):(h[0]=p,h[1]=p+1,h[2]=p+2);let{a:v,b:m,c:g}=ur;if(v.fromBufferAttribute(o,h[0]),m.fromBufferAttribute(o,h[1]),g.fromBufferAttribute(o,h[2]),ur.getNormal(Ya),u[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let _=(x+1)%3,y=u[x],M=u[_],b=ur[c[x]],A=ur[c[_]],P=`${y}_${M}`,N=`${M}_${y}`;N in d&&d[N]?(Ya.dot(d[N].normal)<=r&&(f.push(b.x,b.y,b.z),f.push(A.x,A.y,A.z)),d[N]=null):P in d||(d[P]={index0:h[x],index1:h[_],normal:Ya.clone()})}}for(let p in d)if(d[p]){let{index0:v,index1:m}=d[p];hr.fromBufferAttribute(o,v),cr.fromBufferAttribute(o,m),f.push(hr.x,hr.y,hr.z),f.push(cr.x,cr.y,cr.z)}this.setAttribute("position",new _e(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Gr=class extends bs{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new bs().fromJSON(n))}return this}},ef=function(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=gc(s,0,n,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h,c,u,d,f;if(i&&(r=(function(p,v,m,g){let x=[],_,y,M,b,A;for(_=0,y=v.length;_<y;_++)M=v[_]*g,b=_<y-1?v[_+1]*g:p.length,A=gc(p,M,b,g,!1),A===A.next&&(A.steiner=!0),x.push(hf(A));for(x.sort(af),_=0;_<x.length;_++)m=of(x[_],m);return m})(s,e,r,t)),s.length>80*t){o=h=s[0],l=c=s[1];for(let p=t;p<n;p+=t)u=s[p],d=s[p+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);f=Math.max(h-o,c-l),f=f!==0?32767/f:0}return Ss(r,a,t,o,l,f,0),a};function gc(s,e,t,i,n){let r,a;if(n===(function(o,l,h,c){let u=0;for(let d=l,f=h-c;d<h;d+=c)u+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return u})(s,e,t,i)>0)for(r=e;r<t;r+=i)a=vc(r,s[r],s[r+1],a);else for(r=t-i;r>=e;r-=i)a=vc(r,s[r],s[r+1],a);return a&&$r(a,a.next)&&(Ts(a),a=a.next),a}function un(s,e){if(!s)return s;e||(e=s);let t,i=s;do if(t=!1,i.steiner||!$r(i,i.next)&&tt(i.prev,i,i.next)!==0)i=i.next;else{if(Ts(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Ss(s,e,t,i,n,r,a){if(!s)return;!a&&r&&(function(c,u,d,f){let p=c;do p.z===0&&(p.z=rl(p.x,p.y,u,d,f)),p.prevZ=p.prev,p.nextZ=p.next,p=p.next;while(p!==c);p.prevZ.nextZ=null,p.prevZ=null,(function(v){let m,g,x,_,y,M,b,A,P=1;do{for(g=v,v=null,y=null,M=0;g;){for(M++,x=g,b=0,m=0;m<P&&(b++,x=x.nextZ,x);m++);for(A=P;b>0||A>0&&x;)b!==0&&(A===0||!x||g.z<=x.z)?(_=g,g=g.nextZ,b--):(_=x,x=x.nextZ,A--),y?y.nextZ=_:v=_,_.prevZ=y,y=_;g=x}y.nextZ=null,P*=2}while(M>1)})(p)})(s,i,n,r);let o,l,h=s;for(;s.prev!==s.next;)if(o=s.prev,l=s.next,r?nf(s,i,n,r):tf(s))e.push(o.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Ts(s),s=l.next,h=l.next;else if((s=l)===h){a?a===1?Ss(s=sf(un(s),e,t),e,t,i,n,r,2):a===2&&rf(s,e,t,i,n,r):Ss(un(s),e,t,i,n,r,1);break}}function tf(s){let e=s.prev,t=s,i=s.next;if(tt(e,t,i)>=0)return!1;let n=e.x,r=t.x,a=i.x,o=e.y,l=t.y,h=i.y,c=n<r?n<a?n:a:r<a?r:a,u=o<l?o<h?o:h:l<h?l:h,d=n>r?n>a?n:a:r>a?r:a,f=o>l?o>h?o:h:l>h?l:h,p=i.next;for(;p!==e;){if(p.x>=c&&p.x<=d&&p.y>=u&&p.y<=f&&zn(n,o,r,l,a,h,p.x,p.y)&&tt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function nf(s,e,t,i){let n=s.prev,r=s,a=s.next;if(tt(n,r,a)>=0)return!1;let o=n.x,l=r.x,h=a.x,c=n.y,u=r.y,d=a.y,f=o<l?o<h?o:h:l<h?l:h,p=c<u?c<d?c:d:u<d?u:d,v=o>l?o>h?o:h:l>h?l:h,m=c>u?c>d?c:d:u>d?u:d,g=rl(f,p,e,t,i),x=rl(v,m,e,t,i),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=g&&y&&y.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&zn(o,c,l,u,h,d,_.x,_.y)&&tt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&zn(o,c,l,u,h,d,y.x,y.y)&&tt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&zn(o,c,l,u,h,d,_.x,_.y)&&tt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&zn(o,c,l,u,h,d,y.x,y.y)&&tt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sf(s,e,t){let i=s;do{let n=i.prev,r=i.next.next;!$r(n,r)&&Bc(n,i,i.next,r)&&ws(n,r)&&ws(r,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Ts(i),Ts(i.next),i=s=r),i=i.next}while(i!==s);return un(i)}function rf(s,e,t,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cf(a,o)){let l=Hc(a,o);return a=un(a,a.next),l=un(l,l.next),Ss(a,e,t,i,n,r,0),void Ss(l,e,t,i,n,r,0)}o=o.next}a=a.next}while(a!==s)}function af(s,e){return s.x-e.x}function of(s,e){let t=(function(n,r){let a,o=r,l=-1/0,h=n.x,c=n.y;do{if(c<=o.y&&c>=o.next.y&&o.next.y!==o.y){let m=o.x+(c-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=h&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===h))return a}o=o.next}while(o!==r);if(!a)return null;let u=a,d=a.x,f=a.y,p,v=1/0;o=a;do h>=o.x&&o.x>=d&&h!==o.x&&zn(c<f?h:l,c,d,f,c<f?l:h,c,o.x,o.y)&&(p=Math.abs(c-o.y)/(h-o.x),ws(o,n)&&(p<v||p===v&&(o.x>a.x||o.x===a.x&&lf(a,o)))&&(a=o,v=p)),o=o.next;while(o!==u);return a})(s,e);if(!t)return e;let i=Hc(t,s);return un(i,i.next),un(t,t.next)}function lf(s,e){return tt(s.prev,s,e.prev)<0&&tt(e.next,s,s.next)<0}function rl(s,e,t,i,n){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*n|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function hf(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function zn(s,e,t,i,n,r,a,o){return(n-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(n-a)*(i-o)}function cf(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Bc(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(s,e)&&(ws(s,e)&&ws(e,s)&&(function(t,i){let n=t,r=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==t);return r})(s,e)&&(tt(s.prev,s,e.prev)||tt(s,e.prev,e))||$r(s,e)&&tt(s.prev,s,s.next)>0&&tt(e.prev,e,e.next)>0)}function tt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function $r(s,e){return s.x===e.x&&s.y===e.y}function Bc(s,e,t,i){let n=pr(tt(s,e,t)),r=pr(tt(s,e,i)),a=pr(tt(t,i,s)),o=pr(tt(t,i,e));return n!==r&&a!==o||!(n!==0||!dr(s,t,e))||!(r!==0||!dr(s,i,e))||!(a!==0||!dr(t,s,i))||!(o!==0||!dr(t,e,i))}function dr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function pr(s){return s>0?1:s<0?-1:0}function ws(s,e){return tt(s.prev,s,s.next)<0?tt(s,e,s.next)>=0&&tt(s,s.prev,e)>=0:tt(s,e,s.prev)<0||tt(s,s.next,e)<0}function Hc(s,e){let t=new al(s.i,s.x,s.y),i=new al(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function vc(s,e,t,i){let n=new al(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ts(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function al(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var zi=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return .5*i}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];xc(e),_c(i,e);let a=e.length;t.forEach(xc);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,_c(i,t[l]);let o=ef(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function xc(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function _c(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ol=class s extends Ve{constructor(e=new Gr([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:uf,_,y,M,b,A,P=!1;g&&(_=g.getSpacedPoints(c),P=!0,d=!1,y=g.computeFrenetFrames(c,!1),M=new R,b=new R,A=new R),d||(m=0,f=0,p=0,v=0);let N=o.extractPoints(h),z=N.shape,H=N.holes;if(!zi.isClockWise(z)){z=z.reverse();for(let U=0,C=H.length;U<C;U++){let L=H[U];zi.isClockWise(L)&&(H[U]=L.reverse())}}let B=zi.triangulateShape(z,H),X=z;for(let U=0,C=H.length;U<C;U++){let L=H[U];z=z.concat(L)}function O(U,C,L){return C||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(C,L)}let j=z.length,$=B.length;function te(U,C,L){let S,I,F,K=U.x-C.x,k=U.y-C.y,Z=L.x-U.x,Y=L.y-U.y,ie=K*K+k*k,ue=K*Y-k*Z;if(Math.abs(ue)>Number.EPSILON){let ce=Math.sqrt(ie),ve=Math.sqrt(Z*Z+Y*Y),Se=C.x-k/ce,Fe=C.y+K/ce,Le=((L.x-Y/ve-Se)*Y-(L.y+Z/ve-Fe)*Z)/(K*Y-k*Z);S=Se+K*Le-U.x,I=Fe+k*Le-U.y;let xe=S*S+I*I;if(xe<=2)return new ne(S,I);F=Math.sqrt(xe/2)}else{let ce=!1;K>Number.EPSILON?Z>Number.EPSILON&&(ce=!0):K<-Number.EPSILON?Z<-Number.EPSILON&&(ce=!0):Math.sign(k)===Math.sign(Y)&&(ce=!0),ce?(S=-k,I=K,F=Math.sqrt(ie)):(S=K,I=k,F=Math.sqrt(ie/2))}return new ne(S/F,I/F)}let ee=[];for(let U=0,C=X.length,L=C-1,S=U+1;U<C;U++,L++,S++)L===C&&(L=0),S===C&&(S=0),ee[U]=te(X[U],X[L],X[S]);let he=[],ge,Q=ee.concat();for(let U=0,C=H.length;U<C;U++){let L=H[U];ge=[];for(let S=0,I=L.length,F=I-1,K=S+1;S<I;S++,F++,K++)F===I&&(F=0),K===I&&(K=0),ge[S]=te(L[S],L[F],L[K]);he.push(ge),Q=Q.concat(ge)}for(let U=0;U<m;U++){let C=U/m,L=f*Math.cos(C*Math.PI/2),S=p*Math.sin(C*Math.PI/2)+v;for(let I=0,F=X.length;I<F;I++){let K=O(X[I],ee[I],S);oe(K.x,K.y,-L)}for(let I=0,F=H.length;I<F;I++){let K=H[I];ge=he[I];for(let k=0,Z=K.length;k<Z;k++){let Y=O(K[k],ge[k],S);oe(Y.x,Y.y,-L)}}}let se=p+v;for(let U=0;U<j;U++){let C=d?O(z[U],Q[U],se):z[U];P?(b.copy(y.normals[0]).multiplyScalar(C.x),M.copy(y.binormals[0]).multiplyScalar(C.y),A.copy(_[0]).add(b).add(M),oe(A.x,A.y,A.z)):oe(C.x,C.y,0)}for(let U=1;U<=c;U++)for(let C=0;C<j;C++){let L=d?O(z[C],Q[C],se):z[C];P?(b.copy(y.normals[U]).multiplyScalar(L.x),M.copy(y.binormals[U]).multiplyScalar(L.y),A.copy(_[U]).add(b).add(M),oe(A.x,A.y,A.z)):oe(L.x,L.y,u/c*U)}for(let U=m-1;U>=0;U--){let C=U/m,L=f*Math.cos(C*Math.PI/2),S=p*Math.sin(C*Math.PI/2)+v;for(let I=0,F=X.length;I<F;I++){let K=O(X[I],ee[I],S);oe(K.x,K.y,u+L)}for(let I=0,F=H.length;I<F;I++){let K=H[I];ge=he[I];for(let k=0,Z=K.length;k<Z;k++){let Y=O(K[k],ge[k],S);P?oe(Y.x,Y.y+_[c-1].y,_[c-1].x+L):oe(Y.x,Y.y,u+L)}}}function de(U,C){let L=U.length;for(;--L>=0;){let S=L,I=L-1;I<0&&(I=U.length-1);for(let F=0,K=c+2*m;F<K;F++){let k=j*F,Z=j*(F+1);E(C+S+k,C+I+k,C+I+Z,C+S+Z)}}}function oe(U,C,L){l.push(U),l.push(C),l.push(L)}function ae(U,C,L){T(U),T(C),T(L);let S=n.length/3,I=x.generateTopUV(i,n,S-3,S-2,S-1);D(I[0]),D(I[1]),D(I[2])}function E(U,C,L,S){T(U),T(C),T(S),T(C),T(L),T(S);let I=n.length/3,F=x.generateSideWallUV(i,n,I-6,I-3,I-2,I-1);D(F[0]),D(F[1]),D(F[3]),D(F[1]),D(F[2]),D(F[3])}function T(U){n.push(l[3*U+0]),n.push(l[3*U+1]),n.push(l[3*U+2])}function D(U){r.push(U.x),r.push(U.y)}(function(){let U=n.length/3;if(d){let C=0,L=j*C;for(let S=0;S<$;S++){let I=B[S];ae(I[2]+L,I[1]+L,I[0]+L)}C=c+2*m,L=j*C;for(let S=0;S<$;S++){let I=B[S];ae(I[0]+L,I[1]+L,I[2]+L)}}else{for(let C=0;C<$;C++){let L=B[C];ae(L[2],L[1],L[0])}for(let C=0;C<$;C++){let L=B[C];ae(L[0]+j*c,L[1]+j*c,L[2]+j*c)}}i.addGroup(U,n.length/3-U,0)})(),(function(){let U=n.length/3,C=0;de(X,C),C+=X.length;for(let L=0,S=H.length;L<S;L++){let I=H[L];de(I,C),C+=I.length}i.addGroup(U,n.length/3-U,1)})()}this.setAttribute("position",new _e(n,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Br[n.type]().fromJSON(n)),new s(i,e.options)}},uf={generateTopUV:function(s,e,t,i,n){let r=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],h=e[3*n],c=e[3*n+1];return[new ne(r,a),new ne(o,l),new ne(h,c)]},generateSideWallUV:function(s,e,t,i,n,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],h=e[3*i],c=e[3*i+1],u=e[3*i+2],d=e[3*n],f=e[3*n+1],p=e[3*n+2],v=e[3*r],m=e[3*r+1],g=e[3*r+2];return Math.abs(o-c)<Math.abs(a-h)?[new ne(a,1-l),new ne(h,1-u),new ne(d,1-p),new ne(v,1-g)]:[new ne(o,1-l),new ne(c,1-u),new ne(f,1-p),new ne(m,1-g)]}},ll=class s extends cn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},hl=class s extends cn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},cl=class s extends Ve{constructor(e=.5,t=1,i=32,n=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i);let o=[],l=[],h=[],c=[],u=e,d=(t-e)/(n=Math.max(1,n)),f=new R,p=new ne;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,c.push(p.x,p.y)}u+=d}for(let v=0;v<n;v++){let m=v*(i+1);for(let g=0;g<i;g++){let x=g+m,_=x,y=x+i+1,M=x+i+2,b=x+1;o.push(_,y,b),o.push(y,M,b)}}this.setIndex(o),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ul=class s extends Ve{constructor(e=new Gr([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(o,l,c),o+=l,l=0;function h(c){let u=n.length/3,d=c.extractPoints(t),f=d.shape,p=d.holes;zi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];zi.isClockWise(x)===!0&&(p[m]=x.reverse())}let v=zi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];f=f.concat(x)}for(let m=0,g=f.length;m<g;m++){let x=f[m];n.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],_=x[0]+u,y=x[1]+u,M=x[2]+u;i.push(_,y,M),l+=3}}this.setIndex(i),this.setAttribute("position",new _e(n,3)),this.setAttribute("normal",new _e(r,3)),this.setAttribute("uv",new _e(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,r=t.length;n<r;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,r=e.shapes.length;n<r;n++){let a=t[e.shapes[n]];i.push(a)}return new s(i,e.curveSegments)}},dl=class s extends Ve{constructor(e=1,t=32,i=16,n=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new R,d=new R,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let x=[],_=g/i,y=0;g===0&&a===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let b=M/t;u.x=-e*Math.cos(n+b*r)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(n+b*r)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(b+y,1-_),x.push(h++)}c.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let _=c[g][x+1],y=c[g][x],M=c[g+1][x],b=c[g+1][x+1];(g!==0||a>0)&&f.push(_,y,b),(g!==i-1||l<Math.PI)&&f.push(y,M,b)}this.setIndex(f),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},pl=class s extends cn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},fl=class s extends Ve{constructor(e=1,t=.4,i=12,n=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],h=[],c=new R,u=new R,d=new R;for(let f=0;f<=i;f++)for(let p=0;p<=n;p++){let v=p/n*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),c.x=e*Math.cos(v),c.y=e*Math.sin(v),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(p/n),h.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=n;p++){let v=(n+1)*f+p-1,m=(n+1)*(f-1)+p-1,g=(n+1)*(f-1)+p,x=(n+1)*f+p;a.push(v,m,x),a.push(m,g,x)}this.setIndex(a),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ml=class s extends Ve{constructor(e=1,t=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],h=[],c=[],u=new R,d=new R,f=new R,p=new R,v=new R,m=new R,g=new R;for(let _=0;_<=i;++_){let y=_/i*r*Math.PI*2;x(y,r,a,e,f),x(y+.01,r,a,e,p),m.subVectors(p,f),g.addVectors(p,f),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let M=0;M<=n;++M){let b=M/n*Math.PI*2,A=-t*Math.cos(b),P=t*Math.sin(b);u.x=f.x+(A*g.x+P*v.x),u.y=f.y+(A*g.y+P*v.y),u.z=f.z+(A*g.z+P*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),h.push(d.x,d.y,d.z),c.push(_/i),c.push(M/n)}}for(let _=1;_<=i;_++)for(let y=1;y<=n;y++){let M=(n+1)*(_-1)+(y-1),b=(n+1)*_+(y-1),A=(n+1)*_+y,P=(n+1)*(_-1)+y;o.push(M,b,P),o.push(b,A,P)}function x(_,y,M,b,A){let P=Math.cos(_),N=Math.sin(_),z=M/y*_,H=Math.cos(z);A.x=b*(2+H)*.5*P,A.y=b*(2+H)*N*.5,A.z=b*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},gl=class s extends Ve{constructor(e=new kr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,h=new ne,c=new R,u=[],d=[],f=[],p=[];function v(m){c=e.getPointAt(m/t,c);let g=a.normals[m],x=a.binormals[m];for(let _=0;_<=n;_++){let y=_/n*Math.PI*2,M=Math.sin(y),b=-Math.cos(y);l.x=b*g.x+M*x.x,l.y=b*g.y+M*x.y,l.z=b*g.z+M*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=n;g++)h.x=m/t,h.y=g/n,f.push(h.x,h.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=n;g++){let x=(n+1)*(m-1)+(g-1),_=(n+1)*m+(g-1),y=(n+1)*m+g,M=(n+1)*(m-1)+g;p.push(x,_,M),p.push(_,y,M)}})()})(),this.setIndex(p),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Br[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},vl=class extends Ve{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new R,r=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,c=l.length;h<c;++h){let u=l[h],d=u.start;for(let f=d,p=d+u.count;f<p;f+=3)for(let v=0;v<3;v++){let m=o.getX(f+v),g=o.getX(f+(v+1)%3);n.fromBufferAttribute(a,m),r.fromBufferAttribute(a,g),yc(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let h=0;h<3;h++){let c=3*o+h,u=3*o+(h+1)%3;n.fromBufferAttribute(a,c),r.fromBufferAttribute(a,u),yc(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new _e(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function yc(s,e,t){let i=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Nm=Object.freeze({__proto__:null,BoxGeometry:Xn,CapsuleGeometry:el,CircleGeometry:tl,ConeGeometry:il,CylinderGeometry:Vr,DodecahedronGeometry:nl,EdgesGeometry:sl,ExtrudeGeometry:ol,IcosahedronGeometry:ll,LatheGeometry:Hr,OctahedronGeometry:hl,PlaneGeometry:li,PolyhedronGeometry:cn,RingGeometry:cl,ShapeGeometry:ul,SphereGeometry:dl,TetrahedronGeometry:pl,TorusGeometry:fl,TorusKnotGeometry:ml,TubeGeometry:gl,WireframeGeometry:vl});function fr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function df(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var qn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=r)break t;{let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends qn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:r=e,o=2*t-i;break;case Mh:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:a=e,l=2*i-t;break;case Mh:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let h=.5*(i-t),c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(n-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,_=(-1-f)*m+(1.5+f)*v+.5*p,y=f*m-f*v;for(let M=0;M!==o;++M)r[M]=g*a[c+M]+x*a[h+M]+_*a[l+M]+y*a[u+M];return r}},_l=class extends qn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-t)/(n-t),u=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[l+d]*c;return r}},yl=class extends qn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},qt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case Co:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&df(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===xa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o];if(h!==e[o+1]&&(o!==1||h!==e[0]))if(n)l=!0;else{let c=o*i,u=c-i,d=c+i;for(let f=0;f!==i;++f){let p=t[c+f];if(p!==t[u+f]||p!==t[d+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};qt.prototype.TimeBufferType=Float32Array,qt.prototype.ValueBufferType=Float32Array,qt.prototype.DefaultInterpolation=Co;var sn=class extends qt{constructor(e,t,i){super(e,t,i)}};sn.prototype.ValueTypeName="bool",sn.prototype.ValueBufferType=Array,sn.prototype.DefaultInterpolation=Mr,sn.prototype.InterpolantFactoryMethodLinear=void 0,sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends qt{};Ml.prototype.ValueTypeName="color";var bl=class extends qt{};bl.prototype.ValueTypeName="number";var Sl=class extends qn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),h=e*o;for(let c=h+o;h!==c;h+=4)ai.slerpFlat(r,0,a,h-o,a,h,l);return r}},Wr=class extends qt{InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};Wr.prototype.ValueTypeName="quaternion",Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var rn=class extends qt{constructor(e,t,i){super(e,t,i)}};rn.prototype.ValueTypeName="string",rn.prototype.ValueBufferType=Array,rn.prototype.DefaultInterpolation=Mr,rn.prototype.InterpolantFactoryMethodLinear=void 0,rn.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends qt{};wl.prototype.ValueTypeName="vector";var Tl=class{constructor(e,t,i){let n=this,r,a=!1,o=0,l=0,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){l++,a===!1&&n.onStart!==void 0&&n.onStart(c,o,l),a=!0},this.itemEnd=function(c){o++,n.onProgress!==void 0&&n.onProgress(c,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return r?r(c):c},this.setURLModifier=function(c){return r=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null}}},pf=new Tl,El=class{constructor(e){this.manager=e!==void 0?e:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,r){i.load(e,n,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";var zm=new Ie,Om=new R,km=new R;var Fm=new Ie,Bm=new R,Hm=new R;var Es=class extends Ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Vm=new Ie,Gm=new Ie,Wm=new Ie;var Xm=new R,jm=new ai,qm=new R,$m=new R;var Ym=new R,Zm=new ai,Jm=new R,Km=new R;var Bl="\\[\\]\\.:\\/",ff=new RegExp("["+Bl+"]","g"),Za="[^"+Bl+"]",mf="[^"+Bl.replace("\\.","")+"]",gf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Za)+/(WCOD+)?/.source.replace("WCOD",mf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Za)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Za)+"$"),vf=["material","materials","bones","map"],Qe=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ff,"")}static parseTrackName(e){let t=gf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);vf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(h!==void 0){if(e[h]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[h]}}let a=e[n];if(a===void 0){let h=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=class{constructor(s,e,t){let i=t||Qe.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,i)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray],Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qm=new Float32Array(1);var eg=new Ie;var tg=new ne;var ig=new R,ng=new R;var sg=new R;var rg=new R,ag=new Ie,og=new Ie;var lg=new R,hg=new Te,cg=new Te;var ug=new R,dg=new R,pg=new R;var fg=new R,mg=new ln;var gg=new oi;var vg=new R;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");ke.enabled=!1;var zt=s=>[parseInt(s.slice(1,3),16)/255,parseInt(s.slice(3,5),16)/255,parseInt(s.slice(5,7),16)/255],Vc=[-.42,.82,.38],xf=Math.hypot(...Vc),Yr=Vc.map(s=>s/xf),Yt={uSun:{value:new R(...Yr)},uSunC:{value:new Te(.62,.58,.5)},uSky:{value:new Te(.62,.68,.78)},uGnd:{value:new Te(.42,.4,.42)},uTime:{value:0},uShade:{value:new Te(.1,.12,.3)},uShadeA:{value:.34}};function Gc(s){let e=(t,i)=>Yt[t].value.setRGB(...zt(i));e("uSunC",s.sun),e("uSky",s.sky),e("uGnd",s.gnd),e("uShade",s.shade),Yt.uShadeA.value=s.shadeA??.34}var Wc=null,Zr=null,Gl=null,Vl=null,Kr=!1,bi=new Map,Xc=(s,e,t,i)=>{Wc=s,Zr=e,Gl=t,Vl=i},jc=s=>{Kr=s};function _f(s){let e=Kr&&Zr&&Zr.man[s],t=e?s+"~":s;if(bi.has(t))return bi.get(t);let i=qc(e?Zr:Wc,s);return bi.set(t,i),i}function qc(s,e,t){let i=s.man[e];if(!i)throw new Error("no model "+e);let n=i.v*3,r=new Uint16Array(s.bin,i.p,n),a=new Float32Array(n),o=new Int8Array(s.bin,i.n,n),l=new Uint8Array(s.bin,i.c,n);for(let c=0;c<n;c++)a[c]=i.lo[c%3]+r[c]/65535*i.s[c%3];let h={p:a,n8:o,c8:l,idx:new Uint16Array(s.bin,i.x,i.i),v:i.v,lo:i.lo,hi:i.lo.map((c,u)=>c+i.s[u])};return t&&(h.a=new Uint8Array(s.bin,i.a,i.v),h.q=new Int16Array(s.bin,i.q,n),h.u=new Uint16Array(s.bin,i.u,n)),h}var yf=s=>{let e=Kr&&Vl,t="H"+s+(e?"~":"");return bi.has(t)||bi.set(t,qc(e?Vl:Gl,s,!0)),bi.get(t)},$c=s=>Gl.man[s]?yf(s):_f(s);function Wl(s){let e="G"+s+(Kr?"~":"");if(bi.has(e))return bi.get(e);let t=$c(s),i=new Ve;if(i.setAttribute("position",new it(t.p,3)),i.setAttribute("normal",new it(new Int8Array(t.n8),3,!0)),i.setAttribute("color",new it(new Uint8Array(t.c8),3,!0)),t.a){let n=new Float32Array(t.v*4);for(let r=0;r<t.v;r++)n[r*4]=t.q[r*3]/1e3,n[r*4+1]=t.q[r*3+1]/1e3,n[r*4+2]=t.q[r*3+2]/1e3,n[r*4+3]=t.a[r];i.setAttribute("aPart",new it(n,4)),i.setAttribute("aUv",new it(new Uint16Array(t.u),3,!0))}return i.setIndex(new it(new Uint16Array(t.idx),1)),i.boundingSphere=new At(new R,1e4),bi.set(e,i),i}var dn=class{constructor(e){this.cell=e,this.map=new Map}add(e,t,i,n={}){let r=$c(e),a=n.s??1,o=n.ry||0,l=Math.cos(o),h=Math.sin(o),c=n.y||0,u=this.cell?Math.floor(t/this.cell)+","+Math.floor(i/this.cell):"a",d=this.map.get(u);d||this.map.set(u,d={P:[],C:[],I:[],n:0});let f=Yt,p=f.uSunC.value,v=f.uSky.value,m=f.uGnd.value,g=Math.max(.6,r.hi[1]*a),x=n.tint?zt(n.tint):[1,1,1],_=n.ao??.3,y=n.sy??1;for(let M=0;M<r.v;M++){let b=r.p[M*3]*a,A=r.p[M*3+1]*a*y,P=r.p[M*3+2]*a,N=r.n8[M*3]/127,z=r.n8[M*3+1]/127,H=r.n8[M*3+2]/127,B=N*l+H*h,X=-N*h+H*l;d.P.push(t+b*l+P*h,c+A,i-b*h+P*l);let O=Math.max(0,B*Yr[0]+z*Yr[1]+X*Yr[2]),j=z*.5+.5,$=1-_*(1-Math.min(1,A/(g*.7)))**2;for(let te=0;te<3;te++){let ee=["r","g","b"][te],he=(m[ee]*(1-j)+v[ee]*j+p[ee]*O)*$;d.C.push(Math.min(255,r.c8[M*3+te]*he*x[te]*(n.bright||1)))}}for(let M=0;M<r.idx.length;M++)d.I.push(d.n+r.idx[M]);return d.n+=r.v,this}meshes(e){let t=[];for(let i of this.map.values()){let n=new Ve;n.setAttribute("position",new it(new Float32Array(i.P),3)),n.setAttribute("color",new it(new Uint8Array(i.C),3,!0)),n.setIndex(new it(i.n>65535?new Uint32Array(i.I):new Uint16Array(i.I),1)),n.computeBoundingSphere(),t.push(new We(n,e))}return t}},Zt=s=>new pt({glslVersion:ri,...s,uniforms:{...Yt,...s.uniforms||{}}}),Rt="precision highp float; out vec4 o;",Xl="uniform vec3 uSun, uSunC, uSky, uGnd; uniform float uTime; vec3 light(vec3 n) { return mix(uGnd, uSky, n.y * .5 + .5) + uSunC * max(0., dot(n, uSun)); }",Yc=()=>Zt({vertexShader:"in vec3 color; out vec3 vC; void main() { vC = color; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${Rt} in vec3 vC; void main() { o = vec4(vC, 1.); }`}),Zc=(s,e,t,i,n)=>Zt({uniforms:{uTile:{value:s},uMap:{value:e},uRep:{value:n},uSize:{value:new ne(t,i)}},vertexShader:"uniform vec2 uSize; uniform float uRep; out vec2 vU, vT; void main() { vU = position.xz / (2. * uSize) + .5; vT = position.xz / uRep; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${Rt} uniform sampler2D uTile, uMap; in vec2 vU; in vec2 vT; void main() { o = vec4(texture(uTile, vT).rgb * texture(uMap, vU).rgb * 4., 1.); }`}),Jc=(s,e,t)=>Zt({uniforms:{uMap:{value:s},uSize:{value:new ne(e,t)}},vertexShader:"uniform vec2 uSize; out vec2 vU; void main() { vU = position.xz / (2. * uSize) + .5; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${Rt} uniform sampler2D uMap; in vec2 vU; void main() { o = vec4(texture(uMap, vU).rgb, 1.); }`}),Mf="in vec4 iP, iR; in vec3 iC;",Kc=s=>Zt({vertexShader:`in vec3 color; ${Mf} ${Xl} out vec3 vC; ${s?"out vec3 vN, vV;":""}
  void main() { vec3 p = position * iP.w, n = normal; p.y *= 1. + iR.z; p.xz *= 1. - iR.z * .5; p = vec3(p.x * iR.x - p.z * iR.y, p.y, p.x * iR.y + p.z * iR.x) + iP.xyz; n = vec3(n.x * iR.x - n.z * iR.y, n.y, n.x * iR.y + n.z * iR.x);
  vC = min(color * iC * mix(light(n), vec3(1.15), iR.w), vec3(1.)); ${s?"vN = n; vV = cameraPosition - p;":""} gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:s?`${Rt} uniform vec3 uSun; in vec3 vC, vN, vV; void main() { vec3 n = normalize(vN), v = normalize(vV), h = normalize(v + uSun); float s = pow(max(0., dot(n, h)), 40.) * .3, r = pow(1. - max(0., dot(n, v)), 3.) * .22; o = vec4(vC + s + r * vC, 1.); }`:`${Rt} in vec3 vC; void main() { o = vec4(vC, 1.); }`}),Jr=class{constructor(e,t,i){let n=Wl(e),r=this.g=new Es;for(let a in n.attributes)a!=="aPart"&&a!=="aUv"&&r.setAttribute(a,n.attributes[a]);r.setIndex(n.index),this.cap=t,this.a=["iP","iR","iC"].map(a=>{let o=new _s(new Float32Array(t*(a==="iC"?3:4)),a==="iC"?3:4);return o.setUsage(Ol),r.setAttribute(a,o),o}),this.mesh=new We(r,i),this.mesh.frustumCulled=!1,this.n=0,r.instanceCount=0}start(){this.n=0}add(e,t,i,n,r,a=0,o=0,l=1,h=1,c=1){let u=this.n;if(u>=this.cap)return;this.n++;let d=this.a[0].array,f=this.a[1].array,p=this.a[2].array;d[u*4]=e,d[u*4+1]=t,d[u*4+2]=i,d[u*4+3]=n,f[u*4]=Math.cos(r),f[u*4+1]=Math.sin(r),f[u*4+2]=a,f[u*4+3]=o,p[u*3]=l,p[u*3+1]=h,p[u*3+2]=c}end(){if(this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.n)for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}dispose(){this.g.dispose()}},Qr=(s,e)=>Zt({transparent:!0,depthWrite:!1,blending:e?Rl:Al,uniforms:{uMap:{value:s}},vertexShader:"in vec4 iP, iC; in vec2 iD; out vec2 vU; out vec4 vC; void main() { float c = cos(iP.w), s = sin(iP.w); vec2 q = position.xy * iP.z; q = vec2(q.x * c - q.y * s, q.x * s + q.y * c); vU = (vec2(mod(iD.x, 4.), floor(iD.x / 4.)) + vec2(position.x * .492 + .5, .5 - position.y * .492)) / 4.; vC = iC; gl_Position = projectionMatrix * viewMatrix * vec4(iP.x + q.x, iD.y, iP.y + q.y, 1.); }",fragmentShader:`${Rt} uniform sampler2D uMap; in vec2 vU; in vec4 vC; void main() { vec4 t = texture(uMap, vU); o = vec4(vC.rgb * t.rgb, vC.a * t.a); }`}),Qc=(s,e)=>Zt({transparent:!0,depthWrite:!1,blending:e?Rl:Al,uniforms:{uMap:{value:s}},vertexShader:"in vec4 iP, iC; in vec2 iD; out vec2 vU; out vec4 vC; void main() { float c = cos(iD.y), s = sin(iD.y); vec2 q = position.xy; q = vec2(q.x * c - q.y * s, q.x * s + q.y * c); vU = (vec2(mod(iD.x, 4.), floor(iD.x / 4.)) + vec2(position.x * .492 + .5, .5 - position.y * .492)) / 4.; vC = iC; vec4 m = viewMatrix * vec4(iP.xyz, 1.); m.xy += q * iP.w; gl_Position = projectionMatrix * m; }",fragmentShader:`${Rt} uniform sampler2D uMap; in vec2 vU; in vec4 vC; void main() { vec4 t = texture(uMap, vU); o = vec4(vC.rgb * t.rgb, vC.a * t.a); }`}),pn=class{constructor(e,t){let i=this.g=new Es;i.setAttribute("position",new _e([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),this.cap=t,this.a=[["iP",4],["iC",4],["iD",2]].map(([n,r])=>{let a=new _s(new Float32Array(t*r),r);return a.setUsage(Ol),i.setAttribute(n,a),a}),this.mesh=new We(i,e),e.side=hi,this.mesh.frustumCulled=!1,this.n=0}start(){this.n=0}add(e,t,i,n,r,a,o,l,h,c){let u=this.n;if(u>=this.cap)return;this.n++;let d=this.a[0].array,f=this.a[1].array,p=this.a[2].array;d[u*4]=e,d[u*4+1]=t,d[u*4+2]=i,d[u*4+3]=n,f[u*4]=r,f[u*4+1]=a,f[u*4+2]=o,f[u*4+3]=l,p[u*2]=h,p[u*2+1]=c}end(){if(this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.n)for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}},Bi=48;function jl(s,e){let t=[],i=[];for(let a=0;a<=s;a++)for(let o=0;o<=e;o++)t.push(a/s,o/e,0);let n=e+1;for(let a=0;a<s;a++)for(let o=0;o<e;o++){let l=a*n+o;i.push(l,l+n,l+1,l+1,l+n,l+n+1)}let r=new Ve;return r.setAttribute("position",new _e(t,3)),r.setIndex(i),r.boundingSphere=new At(new R,1e4),r}var eu=`uniform vec4 uK[${Bi}]; uniform vec4 uB; uniform vec4 uS; // knots: x, z, radius, height
  vec4 knot(float t) { return uK[int(clamp(t, 0., ${Bi-1}.))]; }
  void path(float u, out vec4 p, out vec2 d) { float t = u * ${Bi-1}., i = floor(min(t, ${Bi-2}.)), f = t - i; vec4 a = knot(i - 1.), b = knot(i), c = knot(i + 1.), e = knot(i + 2.); if (i < .5) a = 2. * b - c; if (i > ${Bi-2}.5 - 1.) e = 2. * c - b; vec4 m = (c - a) * .5, n = (e - b) * .5; float f2 = f * f, f3 = f2 * f; p = (2. * f3 - 3. * f2 + 1.) * b + (f3 - 2. * f2 + f) * m + (3. * f2 - 2. * f3) * c + (f3 - f2) * n; d = ((6. * f2 - 6. * f) * (b - c) + (3. * f2 - 4. * f + 1.) * m + (3. * f2 - 2. * f) * n).xy; d = normalize(d + vec2(1e-5, 0.)); }`,tu=(s,e)=>Zt({uniforms:{uK:{value:null},uS:{value:new Be(12,1,0,0)},uB:{value:new Be(1,1,1,0)},uTex:{value:s}},vertexShader:`${eu} ${Xl} out vec2 vU; out vec3 vL; ${e?"out vec3 vN, vV;":""}
  void main() { vec4 p; vec2 d; path(position.x, p, d); float a = position.y * 6.28318, r = p.z; vec2 s = vec2(-d.y, d.x); float ca = cos(a), sa = sin(a), rr = r; if (uS.z > .5) { float q = mod(a, 1.0472) - .5236; rr *= .94 / cos(q); }
  vec3 n = vec3(s.x * sa, -ca, s.y * sa), w = vec3(p.x, p.w, p.y) + n * vec3(rr, rr * .94, rr); vU = vec2(position.x * uS.x / 8., position.y); vL = light(n) * (1. - .3 * smoothstep(.2, -1., n.y)); ${e?"vN = n; vV = cameraPosition - w;":""} gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:`${Rt} uniform sampler2D uTex; uniform vec4 uB; in vec2 vU; in vec3 vL; ${e?"uniform vec3 uSun; in vec3 vN, vV;":""} void main() { vec4 t = texture(uTex, vU); ${e?"vec3 n = normalize(vN), v = normalize(vV), h = normalize(v + uSun); float s = pow(max(0., dot(n, h)), 34.) * .5, r = pow(1. - max(0., dot(n, v)), 2.6) * .3; o = vec4(mix(t.rgb * vL + s + r * (t.rgb + .15), t.rgb * 1.1, 1. - t.a) * uB.rgb + uB.a, 1.);":"o = vec4(mix(t.rgb * vL, t.rgb * 1.1, 1. - t.a) * uB.rgb + uB.a, 1.);"} }`}),iu=()=>Zt({transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:zl,stencilRef:0,stencilZPass:Nl,side:hi,uniforms:{uK:{value:null},uS:{value:new Be},uB:{value:new Be}},vertexShader:`${eu} uniform vec3 uSun; void main() { vec4 p; vec2 d; path(position.x, p, d); float a = position.y * 6.28318; vec2 s = vec2(-d.y, d.x); vec3 w = vec3(p.x, p.w, p.y) + vec3(s.x * sin(a), -cos(a), s.y * sin(a)) * p.z; w.xz -= uSun.xz / uSun.y * max(w.y, 0.); w.y = .03; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:`${Rt} uniform vec3 uShade; uniform float uShadeA; void main() { o = vec4(uShade, uShadeA); }`}),nu=`in vec4 aPart; uniform vec4 uH, uD, uE; void bend(inout vec3 p, inout vec3 n) { float q = aPart.w; vec3 c = aPart.xyz;
  if (q > 1.5 && q < 2.5) { vec3 v = p - c; float a = uE.x * .75 * 1., b = uE.y * .5, ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b); v = vec3(v.x * cb - v.y * sb, v.x * sb + v.y * cb, v.z); v = vec3(v.x * ca - v.z * sa, v.y, v.x * sa + v.z * ca); p = c + v; }
  if (q > 2.5 && q < 3.5) { vec3 v = p - c; float a = mix(1.75, -.25, uD.w) - max(0., uE.z) * .62 * (1. - uD.w) - max(0., -uE.z) * .3 * (1. - uD.w), ca = cos(a), sa = sin(a), t = -sign(c.z) * uE.z * .42 * (1. - uD.w), ct = cos(t), st = sin(t); v = vec3(v.x * ca - v.y * sa, v.x * sa + v.y * ca, v.z); n = vec3(n.x * ca - n.y * sa, n.x * sa + n.y * ca, n.z); v = vec3(v.x, v.y * ct - v.z * st, v.y * st + v.z * ct); p = c + v; }
  if (q < 3.5) { float a = q > .5 && q < 1.5 ? -.5 * uD.z : .72 * uD.z; vec3 h = vec3(-.35, -.12, 0.), v = p - h; float ca = cos(a), sa = sin(a); p = h + vec3(v.x * ca - v.y * sa, v.x * sa + v.y * ca, v.z); n = vec3(n.x * ca - n.y * sa, n.x * sa + n.y * ca, n.z); } p.y *= 1. - uE.w; p.xz *= 1. + uE.w * .5; }`,su=(s,e)=>Zt({side:hi,uniforms:{uTex:{value:s},uH:{value:new Be},uD:{value:new Be(1,0,0,0)},uE:{value:new Be(0,0,0,0)},uB:{value:new Be(1,1,1,0)}},vertexShader:`in vec3 color; ${nu} ${Xl} uniform vec4 uB; in vec3 aUv; out vec3 vC, vL, vU; ${e?"out vec3 vN, vV;":""} void main() { vec3 p = position, n = normal; bend(p, n); p *= uH.w; p = vec3(p.x * uD.x - p.z * uD.y, p.y, p.x * uD.y + p.z * uD.x) + uH.xyz; p.y = max(p.y, .04); n = vec3(n.x * uD.x - n.z * uD.y, n.y, n.x * uD.y + n.z * uD.x); vC = color; vU = aUv; vL = mix(light(n), vec3(1.12), aPart.w > 1.5 && aPart.w < 2.5 ? .7 : 0.); ${e?"vN = n; vV = cameraPosition - p;":""} gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:e?`${Rt} uniform vec3 uSun; uniform vec4 uB; uniform sampler2D uTex; in vec3 vC, vL, vU, vN, vV; void main() { vec3 c = mix(vC, texture(uTex, vU.xy).rgb, vU.z) * vL * uB.rgb + uB.a, n = normalize(vN), v = normalize(vV), h = normalize(v + uSun); if (dot(n, v) < 0.) n = -n; float s = pow(max(0., dot(n, h)), 40.) * .45, r = pow(1. - max(0., dot(n, v)), 2.6) * .28; o = vec4(c + s + r * (c + .1), 1.); }`:`${Rt} uniform vec4 uB; uniform sampler2D uTex; in vec3 vC, vL, vU; void main() { o = vec4(mix(vC, texture(uTex, vU.xy).rgb, vU.z) * vL * uB.rgb + uB.a, 1.); }`}),ru=()=>Zt({transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:zl,stencilRef:0,stencilZPass:Nl,side:hi,uniforms:{uH:{value:null},uD:{value:null},uE:{value:null}},vertexShader:`${nu} uniform vec3 uSun; void main() { vec3 p = position, n = normal; bend(p, n); p *= uH.w; p = vec3(p.x * uD.x - p.z * uD.y, p.y, p.x * uD.y + p.z * uD.x) + uH.xyz; p.xz -= uSun.xz / uSun.y * max(p.y, 0.); p.y = .03; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`${Rt} uniform vec3 uShade; uniform float uShadeA; void main() { o = vec4(uShade, uShadeA); }`}),au=()=>Zt({side:hi,vertexShader:"uniform vec3 uSun; void main() { vec3 p = position; p.xz -= uSun.xz / uSun.y * max(p.y, 0.); p.y = 0.; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`${Rt} void main() { o = vec4(1.); }`});var st={time:120,bossTime:45,rivals:13,grace:3,revives:1,field:1.4,rain:.4,pace:.52,mix:s=>{let e=Math.min(.25,.05+s*.013);return[.66-e*.6,1-e]},threats:s=>s<15?1:2,threatFrom:16,threatGap:9,threatBold:s=>Math.min(.75,.24+s*.02),hunters:2},Zn={r0:.5,rPow:.2,rMax:2.1,seg0:11,segLog:10,lenMax:60},Hi={speed:7.2,speedPow:.35,turn:5.4,turnPow:.62,dash:1.62,dashTime:2,dashFill:5},ci={food:1,big:6,sweet:2,snake:.07,snakeMin:2,coinSnake:3,coinBig:1},ui={magnet:{time:9,range:9},speed:{time:7,mul:1.38},level:{mul:.09,min:8},every:9,max:4},Si={fov:38,pitch:1.02,dist:21,distPow:.8,ahead:.9,follow:7},ea=[{id:"size",name:"Start size",max:30,base:40,mul:1.17,text:s=>`Start at Lv ${ql(s)}`},{id:"speed",name:"Speed",max:15,base:80,mul:1.36,text:s=>`+${s*2}% speed`},{id:"coins",name:"Coins",max:20,base:60,mul:1.25,text:s=>`+${s*10}% coins`}],ql=s=>Math.round(10+s*4+s*s*.55),ta=(s,e)=>Math.round(s.base*s.mul**e/5)*5,ia=[{id:"magnet",name:"Magnet",price:30,text:"Pulls food in"},{id:"speed",name:"Speed",price:30,text:"Quick start"},{id:"level",name:"Head start",price:50,text:"+50% level"}],ft=3,Jt=[400,600,750,880,1050,1300,1600,2e3,2300,2650,3e3,3400,3800,4200,4650,5100,5600,6100,6650,7200,7800,8500,9200,1e4],ou=s=>({mix:st.mix(s),threats:st.threats(s),bold:st.threatBold(s),unit:Math.max(1,Math.round(Jt[s]/(700+s*8))),hunters:s<2?1:st.hunters,gain:1-s*.026}),$l=[{at:0,name:"Tiddler"},{at:.18,name:"Slitherer"},{at:.36,name:"Whopper"},{at:.62,name:"Giant"},{at:1,name:"Titan"}],lu="Noodle Zigzag Pickle Wobbles Biscuit Squiggle Doodle Pretzel Bubbles Twizzle Waffles Marbles Jellybean Sprocket Tangle Bumble Peanut Ziggy Loopy Crumpet Wriggles Scooter Muffin Dizzy Pebble Tumble Nibbles Swirly Gizmo Custard Snuggles Rascal Toffee Wiggly Skippy Flapjack Beanie Turbo Mango Slinky Popcorn Tickles Fizz Cookie Whizz Radish Squeaky Bungee".split(" "),fn=s=>Math.min(Zn.rMax,Zn.r0*(Math.max(1,s)/10)**Zn.rPow),hu=s=>Math.min(Zn.lenMax,fn(s)*(Zn.seg0+Zn.segLog*Math.log10(Math.max(4,s)/10))),Kt=[{arena:"garden",kind:"kills",n:8,time:90,level:12,boss:300,text:"Swallow 8 snakes"},{arena:"kitchen",kind:"level",n:220,time:75,level:20,boss:420,text:"Reach level 220"},{arena:"beach",kind:"food",n:120,time:75,level:25,boss:420,text:"Eat 120 bits of food"},{arena:"toys",kind:"first",time:80,level:25,boss:500,text:"Lead the board when time runs out"},{arena:"snow",kind:"bossrush",time:3,level:330,boss:420,text:"Beat the waiting boss"},{arena:"moon",kind:"combo",n:25,time:80,level:40,boss:600,text:"Eat 25 in a row without stopping"},{arena:"patch",kind:"kills",n:18,time:90,level:40,boss:700,text:"Swallow 18 snakes"},{arena:"candy",kind:"survive",time:45,level:60,boss:220,text:"Stay out of trouble for 45 seconds"},{arena:"garden",kind:"level",n:900,time:90,level:60,boss:1200,text:"Reach level 900"},{arena:"toys",kind:"food",n:185,time:90,level:60,boss:1100,text:"Eat 185 bits of food"},{arena:"moon",kind:"bossrush",time:3,level:1500,boss:1900,text:"Another boss, and it is cross"},{arena:"candy",kind:"first",time:90,level:90,boss:1800,scary:1,text:"Finish top against giants"}],na=s=>120+s*60,cu=s=>60+s*20;var Jn={common:{name:"Common",c:"#59b7ff"},rare:{name:"Rare",c:"#4cd37a"},epic:{name:"Epic",c:"#b06bff"},legend:{name:"Legend",c:"#ffb92e"}},mt=(s,e,t,i,n,r)=>({id:s,name:e,rar:t,price:i,line:n,...r}),mn=[mt("sprout","Sprout","common",0,"Fresh from the garden.",{splat:"#6fdc46",tex:1}),mt("humbug","Humbug","common",120,"Very smart. Slightly minty.",{splat:"#e9e6ef",tex:1}),mt("tiger","Tiger","common",180,"Long cat is long.",{splat:"#ffa53c",tex:1}),mt("bumble","Bumble","common",240,"Buzzes when hungry.",{splat:"#ffd23c",tex:1,orn:[{id:"o_wing",at:[2.6],s:1.15,flap:1}]}),mt("minty","Candy Cane","common",300,"Festive all year round.",{splat:"#ff5a6e",tex:1}),mt("nibbles","Nibbles","rare",450,"Will be a butterfly one day.",{splat:"#a4e04a",chain:["o_bead"],tint:["#a4e04a","#6fcb3a","#ffd84a","#6fcb3a"],len:1.55,wave:1,orn:[{id:"o_leg",each:1}]}),mt("sharky","Sharky","rare",520,"Just here for the snacks.",{splat:"#8cc4ea",tex:1,orn:[{id:"o_fin",from:5.5,every:6.5,to:.8},{id:"o_flip",at:[2.8],s:1}]}),mt("rexy","Rexy","rare",600,"Tiny arms not included.",{splat:"#38d6c0",tex:1,orn:[{id:"o_plate",from:1.6,every:1.7,to:.94}]}),mt("scribble","Scribble","rare",680,"Always has a point.",{splat:"#ffcf4a",tex:1,six:1,tail:"o_eraser",blunt:1}),mt("fruity","Fruit Salad","rare",760,"Five a day, all at once.",{splat:"#ff6a5a",chain:["q_orange","q_pear","q_tomato","q_lemon","q_apple","q_watermelon"],len:1.75,wave:.5}),mt("choochoo","Choo Choo","rare",850,"Never late for lunch.",{splat:"#ff5a5a",chain:["q_tender","q_wagon","q_wagonb","q_logs"],len:3.5,smoke:1}),mt("woolly","Woolly","rare",940,"Knitted by a very patient gran.",{splat:"#b89cff",tex:1}),mt("maki","Maki","epic",1300,"On a roll.",{splat:"#ffb08a",chain:["q_mak","q_salmon","q_veg","q_eggs","q_roe"],len:1.95,wave:.4}),mt("bolts","Bolts","epic",1500,"Runs on batteries and cake.",{splat:"#7ff0ff",chain:["o_ring"],len:1.62}),mt("prisma","Prisma","epic",1700,"Half snake, half rainbow.",{splat:"#ffa3d8",tex:1,spark:"#ffe6ff"}),mt("jade","Jade Dragon","epic",2e3,"Breathes very warm air.",{splat:"#4fe0a6",tex:1,orn:[{id:"o_mane",from:1.5,every:1.5,to:.95}]}),mt("nova","Nova","epic",2300,"Made of real space.",{splat:"#c77bff",tex:1,spark:"#ffe98a"}),mt("goldie","Goldie","legend",4e3,"Worth its weight.",{splat:"#ffdc5a",tex:1,orn:[{id:"o_spike",from:2,every:1.6,to:.93}],spark:"#fff2b0"})],Ct=Object.fromEntries(mn.map(s=>[s.id,s]));var gn=.24,Qt=270,Yl=Math.PI*2,Cs=s=>()=>{s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Ot=s=>(s=(s+Math.PI)%Yl,s<0&&(s+=Yl),s-Math.PI),di=(s,e,t)=>s<e?e:s>t?t:s;function Gi(s,e,t,i){let n=s.c,r=Math.abs(e)-(s.hx-n),a=Math.abs(t)-(s.hz-n),o=Math.max(r,0),l=Math.max(a,0),h=Math.hypot(o,l);return i&&(h>1e-6?(i[0]=-Math.sign(e)*o/h,i[1]=-Math.sign(t)*l/h):r>a?(i[0]=-Math.sign(e),i[1]=0):(i[0]=0,i[1]=-Math.sign(t))),n-h-Math.min(Math.max(r,a),0)}var vn=class{constructor(e){Object.assign(this,{name:"",skin:"sprout",lv:10,x:0,z:0,dir:0,want:0,me:!1,boss:!1,alive:!0,dash:!1,energy:1,magnet:0,speed:0,safe:0,mouth:0,stun:0,kills:0,upSpeed:1,meal:0,bites:0,bulge:[],hold:0,born:0,spd:0},e),this.P=new Float32Array(Qt*2),this.head=0,this.res=0,this.r=this.goalR(),this.len=this.goalLen();for(let t=0;t<Qt;t++){let i=Qt-t;this.P[t*2]=this.x-Math.cos(this.dir)*gn*i,this.P[t*2+1]=this.z-Math.sin(this.dir)*gn*i}this.head=Qt-1,this.box=[0,0,0,0],this.ai=null,this.pend=0}goalR(){return fn(this.lv)*(this.boss?1.12:1)}goalLen(){return hu(this.lv)*(this.boss?[1,.72,.45][this.bites]||.45:1)}at(e,t){let i=this.P;if(e<=this.res){let h=this.head,c=this.res>1e-6?e/this.res:0;return t[0]=this.x+(i[h*2]-this.x)*c,t[1]=this.z+(i[h*2+1]-this.z)*c,t}let n=(e-this.res)/gn,r=Math.floor(n),a=n-r;r>Qt-2&&(r=Qt-2);let o=this.head-r;o<0&&(o+=Qt);let l=o-1;return l<0&&(l+=Qt),t[0]=i[o*2]+(i[l*2]-i[o*2])*a,t[1]=i[o*2+1]+(i[l*2+1]-i[o*2+1])*a,t}push(e,t){let i=e-this.x,n=t-this.z,r=Math.hypot(i,n);if(r<1e-7)return;i/=r,n/=r;let a=this.x,o=this.z,l=r;for(;this.res+l>=gn;){let h=gn-this.res;a+=i*h,o+=n*h,l-=h,this.head=(this.head+1)%Qt,this.P[this.head*2]=a,this.P[this.head*2+1]=o,this.res=0}this.res+=l,this.x=e,this.z=t}},Ye=[0,0],Vi=[0,0],Rs=class{constructor(e,t){this.A=e,this.o=t,this.rand=Cs(t.seed||1),this.t=0,this.left=t.time||st.time,this.phase="play",this.events=[],this.snakes=[],this.food=[],this.free=[],this.drops=[],this.cell=6,this.gw=Math.ceil(e.hx*2/this.cell)+2,this.gh=Math.ceil(e.hz*2/this.cell)+2,this.grid=Array.from({length:this.gw*this.gh},()=>[]),this.names=[...lu].sort(()=>this.rand()-.5),this.nameAt=0,this.unit=t.unit||Math.max(1,Math.round(t.boss/700)),this.threats=t.threats||0,this.coins=0,this.combo=0,this.comboT=0,this.best=0,this.eaten=0,this.revives=t.revives??st.revives,this.pow=4,this.demo=!!t.demo,this.mix=t.mix||st.mix(8),this.packs=t.hunters??st.hunters;let i=t.level||10;this.lv0=i;let n=this.me=new vn({me:!0,name:t.me?.name||"You",skin:t.me?.skin||"sprout",lv:t.packs?.level?Math.round(i*1.5):i,dir:-Math.PI/2,want:-Math.PI/2,safe:st.grace,upSpeed:1+.02*(t.me?.speed||0)}),r=e.start||[0,0];this.place(n,r[0],r[1]),this.snakes.push(n),t.packs?.magnet&&(n.magnet=ui.magnet.time*1.6),t.packs?.speed&&(n.speed=ui.speed.time*1.6);let a=4*e.hx*e.hz;this.foodMax=Math.round(a*(t.density||.03));for(let o=0;o<this.foodMax;o++)this.sprinkle();for(let o=0;o<(t.rivals??st.rivals);o++)this.spawn(!0)}emit(e,t={}){t.type=e,this.events.push(t)}place(e,t,i){e.x=t,e.z=i;let n=Math.cos(e.dir),r=Math.sin(e.dir);for(let a=0;a<Qt;a++){let o=e.head-a;o<0&&(o+=Qt),e.P[o*2]=t-n*gn*a,e.P[o*2+1]=i-r*gn*a}e.res=0,this.bound(e)}gi(e,t){return di(Math.floor((e+this.A.hx)/this.cell)+1,0,this.gw-1)+this.gw*di(Math.floor((t+this.A.hz)/this.cell)+1,0,this.gh-1)}addFood(e,t,i,n,r={}){let a={x:e,z:t,kind:i,val:n,id:this.fid=(this.fid||0)+1,t:0,a:this.rand(),m:Math.floor(this.rand()*64),...r};return a.g=this.gi(e,t),this.grid[a.g].push(a),this.food.push(a),a}dropFood(e){let t=this.grid[e.g],i=t.indexOf(e);i>=0&&(t[i]=t[t.length-1],t.pop()),e.dead=!0}clear(e,t,i){if(Gi(this.A,e,t)<i)return!1;for(let n of this.A.solids)if((n.x-e)**2+(n.z-t)**2<(n.r+i)**2)return!1;return!0}spot(e){for(let t=0;t<30;t++){let i=(this.rand()*2-1)*this.A.hx,n=(this.rand()*2-1)*this.A.hz;if(this.clear(i,n,e))return[i,n]}return[0,0]}sprinkle(){if(this.rand()<.035){let[n,r]=this.spot(2);this.addFood(n,r,"big",ci.big*this.unit);return}if(!this.bunch||this.bunch.n<=0){let[n,r]=this.spot(1.4);this.bunch={x:n,z:r,n:1+Math.floor(this.rand()*5),a:this.rand()*Yl}}let e=this.bunch;e.n--;let t=e.x+Math.cos(e.a)*e.n*1.15+this.rand()*.5,i=e.z+Math.sin(e.a)*e.n*1.15+this.rand()*.5;this.clear(t,i,1)&&this.addFood(t,i,"food",ci.food*this.unit)}curve(){let e=Math.min(1,this.t/(this.o.time||st.time));return this.lv0*Math.max(1,this.o.boss*st.pace/this.lv0)**e}spawn(e){let t=this.me,i=Math.min(Math.max(this.curve(),this.threats?t.lv*.45:0),t.lv*1.15),n=this.rand()+(this.o.scary?.12:0),r=n<this.mix[0]?.35+this.rand()*.5:n<this.mix[1]?.85+this.rand()*.45:1.3+this.rand()*.6;this.t<15&&!this.o.scary&&(r=Math.min(r,.75+this.rand()*.45));let a=this.o.boss*.92,o=!e&&this.t>(this.calm||st.threatFrom)&&this.phase==="play"&&this.snakes.filter(g=>g.alive&&!g.me&&!g.boss&&g.lv>t.lv).length<this.threats,l=Math.max(2,Math.min(a,Math.round(o?t.lv*(1.15+this.rand()*.25):i*r)));o&&(this.calm=this.t+st.threatGap);let h=0,c=0,u=!1,d=e?17:30;for(let g=0;g<40&&!u;g++)[h,c]=this.spot(3),u=Math.hypot(h-t.x,c-t.z)>d&&this.snakes.every(x=>!x.alive||Math.hypot(x.x-h,x.z-c)>8);if(!u&&!e)return null;let f=Math.atan2(-c,-h)+(this.rand()-.5)*1.5,p=this.o.skins||["sprout"],v=p[Math.floor(this.rand()*p.length)];for(let g=0;g<6&&(v===t.skin||this.snakes.filter(x=>x.alive&&x.skin===v).length>1);g++)v=p[Math.floor(this.rand()*p.length)];let m=new vn({name:this.names[this.nameAt++%this.names.length],skin:v,lv:l,dir:f,want:f,safe:.6,born:0});return this.place(m,h,c),m.ai={mode:"wander",next:0,bold:this.rand(),greed:this.rand(),react:.16+this.rand()*.26,aim:(this.rand()-.5)*.4,turn:0,foe:null,food:null,tx:0,tz:0,stuck:0,lx:h,lz:c,lt:0},o&&(m.ai.bold=this.rand()*(this.o.bold??.5)),this.snakes.push(m),m}bringBoss(){this.phase="boss",this.left=this.o.bossTime||st.bossTime;let e=this.me,t=0,i=0,n=-1;for(let l=0;l<60;l++){let[h,c]=this.spot(5),u=Math.hypot(h-e.x,c-e.z);u<46&&u>n&&(n=u,t=h,i=c)}let r=Math.atan2(e.z-i,e.x-t),a=this.boss=new vn({boss:!0,name:this.o.bossName||"Boss",skin:this.o.bossSkin||"dragon",lv:this.o.boss,dir:r,want:r,safe:2.4,hold:2.4,x:t,z:i});a.r=a.goalR(),a.len=a.goalLen(),this.place(a,t,i),a.ai={mode:"boss",next:0,bold:1,greed:0,react:.25,aim:0,charge:0,rest:3,stuck:0,lx:t,lz:i,lt:0},this.snakes.push(a),e.safe=Math.max(e.safe,2.4);for(let l of this.snakes)!l.me&&!l.boss&&l.alive&&l.lv>e.lv&&(l.shy=!0);this.emit("boss",{x:t,z:i});let o=Math.max(this.unit,Math.ceil(this.o.boss*st.rain/86));for(let l=0;l<46;l++){let[h,c]=this.spot(1.5);this.addFood(h,c,l%6?"food":"big",(l%6?ci.food:ci.big)*o,{fall:1})}}step(e){if(this.phase==="over")return;if(this.freeze>0){this.freeze-=e,this.boss&&(this.boss.hold-=e,this.boss.born+=e);return}this.t+=e;let t=this.me;if((this.phase==="play"||this.phase==="boss")&&(this.left-=e,this.left<=0&&(this.phase==="boss"?(this.left=0,t.alive&&this.finish(!1,"time")):t.alive&&(this.o.noBoss?this.finish(this.o.win?this.o.win(this):!0,"time"):this.bringBoss()))),this.comboT>0&&(this.comboT-=e,this.comboT<=0&&(this.combo=0)),(this.foodT=(this.foodT||0)+e)>.08){this.foodT=0;for(let r=0;r<3&&this.food.length<this.foodMax;r++)this.sprinkle()}if(this.phase==="play"&&(this.pow-=e,this.pow<=0&&(this.pow=ui.every,this.food.filter(r=>r.kind==="power").length<ui.max))){let[r,a]=this.spot(3),o=["magnet","speed","level"][Math.floor(this.rand()*3)];this.addFood(r,a,"power",0,{pw:o,fall:1})}let i=this.o.rivals??st.rivals,n=0;for(let r of this.snakes)r.alive&&!r.me&&!r.boss&&n++;this.spawnT=(this.spawnT??0)-e,n<i&&this.spawnT<=0&&this.phase==="play"&&(this.spawn(!1),this.spawnT=.7),this.hunting=0;for(let r of this.snakes)r.ai&&r.alive&&r.ai.mode==="hunt"&&r.ai.foe===t&&this.hunting++;for(let r of this.snakes)r.alive&&(r.ai&&this.think(r,e),this.move(r,e));for(let r of this.snakes)r.alive&&r.hold<=0&&this.feed(r,e);for(let r of this.snakes)r.alive&&r.hold<=0&&r.stun<=0&&this.clash(r);for(let r=this.snakes.length-1;r>=0;r--){let a=this.snakes[r];a.alive||(a.goneT=(a.goneT||0)+e,a.goneT>(a.slurp||.1)+.05&&!a.me&&this.snakes.splice(r,1))}this.food.some(r=>r.dead)&&(this.food=this.food.filter(r=>!r.dead));for(let r of this.food)r.t+=e,r.fall>0&&(r.fall=Math.max(0,r.fall-e*1.7));this.best=Math.max(this.best,Math.floor(t.lv)),this.o.check&&this.phase==="play"&&this.o.check(this)&&this.finish(!0,"mission")}move(e,t){if(e.safe>0&&(e.safe-=t),e.magnet>0&&(e.magnet-=t),e.speed>0&&(e.speed-=t),e.mouth>0&&(e.mouth-=t),e.born+=t,e.pend>0){let p=Math.min(e.pend,Math.max(e.pend*t*5,t*14));e.pend-=p,e.lv+=p,e.pend<.001&&(e.lv=Math.round(e.lv),e.pend=0)}let i=e.goalR(),n=e.goalLen();e.r+=(i-e.r)*Math.min(1,t*5),e.len+=(n-e.len)*Math.min(1,t*2.6);for(let p=e.bulge.length-1;p>=0;p--){let v=e.bulge[p];v.s+=t*(5+e.len*.75),v.s>e.len*.93&&e.bulge.splice(p,1)}if(e.hold>0){e.hold-=t,this.bound(e);return}let r=e.r/.5,a=Hi.speed*r**Hi.speedPow*e.upSpeed;e.speed>0&&(a*=ui.speed.mul);let o=e.dashing;e.dashing=e.dash&&e.energy>(o?0:.12),e.dashing?(a*=Hi.dash,e.energy=Math.max(0,e.energy-t/Hi.dashTime),o||this.emit("dash",{s:e})):e.energy=Math.min(1,e.energy+t/Hi.dashFill),e.stun>0&&(e.stun-=t,a*=.25),e.slow&&(a*=e.slow),e.spd+=(a-e.spd)*Math.min(1,t*9);let l=Hi.turn/r**Hi.turnPow*(e.dashing?.92:1)*t,h=Ot(e.want-e.dir);e.dir=Ot(e.dir+di(h,-l,l)),e.lean=h;let c=e.x+Math.cos(e.dir)*e.spd*t,u=e.z+Math.sin(e.dir)*e.spd*t,d=e.r*1.05;for(let p of this.A.solids){let v=c-p.x,m=u-p.z,g=p.r+d,x=v*v+m*m;if(x<g*g){let _=Math.sqrt(x)||.001,y=v/_,M=m/_;c=p.x+y*g,u=p.z+M*g,this.slide(e,y,M,t,p)}}let f=Gi(this.A,c,u,Vi);f<d&&(c+=Vi[0]*(d-f),u+=Vi[1]*(d-f),this.slide(e,Vi[0],Vi[1],t,null)),e.push(c,u),this.bound(e)}slide(e,t,i,n,r){let a=Math.cos(e.dir),o=Math.sin(e.dir),l=-(a*t+o*i);if(l<=0)return;let h=-i,c=t,u=Math.cos(e.want)*h+Math.sin(e.want)*c,d=a*h+o*c;(Math.abs(d)>.12?d:Math.abs(u)>.05?u:1)<0&&(h=-h,c=-c);let p=Math.atan2(c+i*.12,h+t*.12);e.dir=Ot(e.dir+di(Ot(p-e.dir),-n*11,n*11)),e.me&&l>.55&&this.t-(e.bumpT||-9)>.5&&this.emit("knock",{x:e.x,z:e.z,o:r}),l>.3&&(e.bumpT=this.t)}bound(e){let t=e.box;t[0]=t[2]=e.x,t[1]=t[3]=e.z;let i=Math.max(1,e.r);for(let n=i;n<e.len+i;n+=i*1.5)e.at(Math.min(n,e.len),Ye),Ye[0]<t[0]&&(t[0]=Ye[0]),Ye[1]<t[1]&&(t[1]=Ye[1]),Ye[0]>t[2]&&(t[2]=Ye[0]),Ye[1]>t[3]&&(t[3]=Ye[1])}feed(e,t){let i=e.x+Math.cos(e.dir)*e.r*.7,n=e.z+Math.sin(e.dir)*e.r*.7,r=e.r*1.55+.35,a=e.magnet>0?ui.magnet.range*(e.r/.5)**.5:e.me?r*1.25:0,o=Math.max(r,a),l=this.cell,h=di(Math.floor((i-o+this.A.hx)/l)+1,0,this.gw-1),c=di(Math.floor((i+o+this.A.hx)/l)+1,0,this.gw-1),u=di(Math.floor((n-o+this.A.hz)/l)+1,0,this.gh-1),d=di(Math.floor((n+o+this.A.hz)/l)+1,0,this.gh-1);for(let f=u;f<=d;f++)for(let p=h;p<=c;p++){let v=this.grid[f*this.gw+p];for(let m=v.length-1;m>=0;m--){let g=v[m];if(g.fall>.15||g.t<.25)continue;let x=i-g.x,_=n-g.z,y=x*x+_*_;if(y<r*r)this.dropFood(g),this.eat(e,g);else if(y<a*a){let M=Math.sqrt(y),b=Math.min(M,t*(e.magnet>0?13+e.spd:5));g.x+=x/M*b,g.z+=_/M*b;let A=this.gi(g.x,g.z);A!==g.g&&(v[m]=v[v.length-1],v.pop(),g.g=A,this.grid[A].push(g))}}}}gain(e,t){if(e.ai){let i=Math.min(this.o.boss*.95,this.curve()*st.field);t=e.lv>i?0:t*.6}e.pend+=t}eat(e,t){if(e.mouth=Math.max(e.mouth,.16),e.bulge.length<4&&(t.kind!=="food"||e.bulge.every(i=>i.s>e.r*5))&&e.bulge.push({s:0,k:t.kind==="big"?.42:.2}),this.gain(e,t.val),e.me&&(this.combo++,this.topCombo=Math.max(this.topCombo||0,this.combo),this.comboT=1.6,this.eaten++,this.o.check&&this.o.check(this)&&this.finish(!0,"mission"),t.kind==="big"&&this.addCoins(ci.coinBig,t.x,t.z)),t.kind==="power")if(t.pw==="level"){let i=Math.max(ui.level.min,Math.round(e.lv*ui.level.mul));this.gain(e,i)}else e[t.pw]=ui[t.pw].time;(e.me||t.kind==="power"||t.kind==="big")&&this.emit("eat",{s:e,f:t,x:t.x,z:t.z,combo:this.combo})}addCoins(e,t,i){this.coins+=e,this.emit("coin",{n:e,x:t,z:i})}touch(e,t){let i=e.r*1.05,n=t.box,r=i+t.r;if(e.x<n[0]-r||e.x>n[2]+r||e.z<n[1]-r||e.z>n[3]+r)return-1;let a=t.r*.9,o=e.x+Math.cos(e.dir)*e.r*.45,l=e.z+Math.sin(e.dir)*e.r*.45,h=-1,c=1e9;for(let u=0;u<=t.len;u+=a){t.at(u,Ye);let d=u>t.len*.7?1-(u-t.len*.7)/(t.len*.3)*.7:1,f=(Ye[0]-o)**2+(Ye[1]-l)**2,p=i+t.r*d*.92;f<p*p&&f<c&&(c=f,h=u)}return h}clash(e){for(let t of this.snakes){if(t===e||!t.alive||!e.alive)continue;let i=this.touch(e,t);if(i<0)continue;let n=Math.floor(e.lv),r=Math.floor(t.lv);if(n>r&&t.safe<=0&&t.hold<=0&&!(t.boss&&!e.me)){this.swallow(e,t,i);continue}if(i<t.r*1.2&&r>n&&e.safe<=0&&t.stun<=0&&t.hold<=0){this.swallow(t,e,0);return}this.bump(e,t,i)}}bump(e,t,i){t.at(i,Ye);let n=e.x-Ye[0],r=e.z-Ye[1],a=Math.hypot(n,r)||.001;n/=a,r/=a;let o=e.r*1.05+t.r,l=Math.max(0,Math.min(o-a,e.r*.3)),h=e.x+n*l,c=e.z+r*l;this.clear(h,c,e.r)&&e.push(h,c),this.slide(e,n,r,1/40,null),e.me&&this.t-(e.bodyT||-9)>.6&&this.emit("bodybump",{x:e.x,z:e.z,b:t}),e.bodyT=this.t}swallow(e,t,i){if(t.boss&&(t.bites++,e.mouth=.5,this.emit("bite",{a:e,b:t,n:t.bites,x:e.x,z:e.z}),e.me&&this.addCoins(10+Math.round(t.lv/60),e.x,e.z),e.bulge.push({s:0,k:.55}),this.spill(t,10,t.len*.5),t.bites<3)){t.safe=1.6,t.stun=.7,t.ai.rest=1.5,t.ai.charge=0,t.want=t.dir=Math.atan2(t.z-e.z,t.x-e.x);return}t.alive=!1,t.by=e,t.cut=i,t.slurp=di(.28+t.len*.014,.35,.95),t.goneT=0,e.mouth=Math.max(e.mouth,t.slurp+.08),e.kills++;let n=Math.max(ci.snakeMin,Math.round(t.lv*ci.snake*(this.o.gain||1)));this.gain(e,t.boss?Math.round(t.lv*.2):n);for(let r=0;r<3;r++)e.bulge.push({s:-r*e.r*2.4,k:.5-r*.1});t.boss||this.spill(t,4+Math.min(8,Math.floor(t.len/5)),t.len),this.emit("swallow",{a:e,b:t,gain:n,x:e.x,z:e.z}),e.me&&(this.combo+=3,this.comboT=1.8,t.boss||this.addCoins(ci.coinSnake+Math.round(Math.sqrt(t.lv)/4),e.x,e.z)),t.boss?this.finish(e.me,"boss"):t.me&&(this.revives>0?(this.phase0=this.phase,this.phase="down",this.emit("down",{by:e})):this.finish(!1,"eaten",e)),e.me&&this.o.check&&this.o.check(this)&&this.finish(!0,"mission")}spill(e,t,i){for(let n=0;n<t;n++){e.at(n/t*i,Ye);let r=Ye[0]+(this.rand()-.5)*e.r*3,a=Ye[1]+(this.rand()-.5)*e.r*3;this.clear(r,a,.5)&&this.addFood(r,a,"sweet",ci.sweet*this.unit,{t:-.1})}}revive(){let e=this.me;this.revives--,this.calm=this.t+st.threatFrom;let t=0,i=0,n=-1;for(let r=0;r<40;r++){let[a,o]=this.spot(4),l=60;for(let h of this.snakes)h.alive&&h.lv>e.lv*.8&&(l=Math.min(l,Math.hypot(h.x-a,h.z-o)));l>n&&(n=l,t=a,i=o)}e.alive=!0,e.goneT=0,e.lv=Math.max(this.lv0,Math.floor(e.lv)),e.pend=0,e.bulge.length=0,e.safe=st.grace,e.energy=1,e.dir=e.want=Math.atan2(-i,-t),this.place(e,t,i),this.phase=this.phase0,this.emit("revive",{})}finish(e,t,i){this.phase!=="over"&&(this.phase="over",this.won=e,this.why=t,this.by=i,this.emit("over",{won:e,why:t,by:i}))}board(){return this.snakes.filter(e=>e.alive&&!e.boss).sort((e,t)=>t.lv-e.lv||(e.me?-1:1))}think(e,t){let i=e.ai;if(i.lt+=t,i.lt>1.5){let f=Math.hypot(e.x-i.lx,e.z-i.lz);if(i.stuck=f<e.spd*.35&&e.hold<=0?i.stuck+1:0,this.worst=Math.max(this.worst||0,i.stuck),i.lx=e.x,i.lz=e.z,i.lt=0,i.stuck){i.escape=.9;let[p,v]=this.spot(4);i.tx=p,i.tz=v}}if(i.next-=t,i.escape>0&&(i.escape-=t),i.next>0)return;if(i.next=i.react,e.boss)return this.thinkBoss(e);let n=9+e.r*9,r=null,a=1e9,o=null,l=1e9,h=Math.floor(e.lv);for(let f of this.snakes){if(f===e||!f.alive||f.hold>0)continue;let p=Math.floor(f.lv),v=Math.hypot(f.x-e.x,f.z-e.z);if(p>h&&!(f.me&&this.demo)){let m=v-f.r-e.r;m<a&&m<4.5+f.r*4.5&&(a=m,r=f)}else if(p<h&&v<n&&f.safe<=0&&!f.boss){if(f.me&&(this.t<6||e.shy||this.hunting>=this.packs&&i.foe!==f))continue;let m=v*(f.me?1.15:1)*(f.lv>e.lv*.35?1:1.5);m<l&&(l=m,o=f)}}e.dash=!1;let c=i.greed>.75&&a>2.5,u,d;if(r&&!c){i.mode="flee",i.foe=r;let f=e.x-r.x,p=e.z-r.z,v=Math.hypot(f,p)||1;u=e.x+f/v*10+Math.cos(e.dir)*3,d=e.z+p/v*10+Math.sin(e.dir)*3,e.dash=a<3+r.r&&e.energy>.3}else if(o&&i.bold>.22&&(i.mode==="hunt"?l<n*1.2:l<n*(.45+i.bold*.55))&&!(i.tired>this.t)){(i.mode!=="hunt"||i.foe!==o)&&(i.mode="hunt",i.foe=o,i.since=this.t),this.t-i.since>5+i.bold*5&&(i.tired=this.t+4,i.mode="wander");let f=Math.min(1.1,l/16);u=o.x+Math.cos(o.dir)*o.spd*f,d=o.z+Math.sin(o.dir)*o.spd*f;for(let p of[.35,.7])o.at(o.len*p,Ye),Math.hypot(Ye[0]-e.x,Ye[1]-e.z)<Math.hypot(u-e.x,d-e.z)*.7&&(u=Ye[0],d=Ye[1]);e.dash=l<n*.5&&e.energy>.55&&i.bold>.4}else{i.foe=null,i.mode="forage";let f=null,p=-1,v=13,m=this.cell;for(let g=-2;g<=2;g++)for(let x=-2;x<=2;x++){let _=Math.floor((e.x+this.A.hx)/m)+1+x,y=Math.floor((e.z+this.A.hz)/m)+1+g;if(!(_<0||y<0||_>=this.gw||y>=this.gh))for(let M of this.grid[y*this.gw+_]){if(M.fall>.5)continue;let b=M.x-e.x,A=M.z-e.z,P=Math.hypot(b,A);if(P>v)continue;let N=Math.abs(Ot(Math.atan2(A,b)-e.dir));if(P<e.r*5&&N>1.3)continue;let z=(M.kind==="power"?9:M.kind==="big"?5:M.kind==="sweet"?2.4:1)*(.7+i.greed*.5)/(P+2+N*3);z>p&&(p=z,f=M)}}if(f)u=f.x,d=f.z,f.kind==="power"&&i.greed>.6&&e.energy>.8&&(e.dash=!0);else{if(i.mode="wander",!i.tx||Math.hypot(i.tx-e.x,i.tz-e.z)<6||this.rand()<.02){let[g,x]=this.spot(4);i.tx=g,i.tz=x}u=i.tx,d=i.tz}}i.escape>0&&(u=i.tx,d=i.tz,e.dash=!1),this.steer(e,Math.atan2(d-e.z,u-e.x)+i.aim*(i.mode==="hunt"?.5:.2))}thinkBoss(e){let t=e.ai,i=this.me,n=i.x-e.x,r=i.z-e.z,a=Math.hypot(n,r),o=Math.floor(e.lv)>=Math.floor(i.lv);e.dash=!1,e.slow=o?.92:.74,t.mode=o?"hunt":"flee",t.foe=i;let l;if(o){t.rest-=t.react,t.rest<=0&&(t.rest=4.5,t.charge=1.3,this.emit("charge",{s:e})),t.charge>0&&(t.charge-=t.react,e.dash=!0);let h=Math.min(.8,a/22);l=Math.atan2(r+Math.sin(i.dir)*i.spd*h,n+Math.cos(i.dir)*i.spd*h),i.safe>0&&(l+=1.2)}else l=Math.atan2(-r,-n)+Math.sin(this.t*1.7)*.7,Gi(this.A,e.x,e.z,Vi)<9&&(l=Math.atan2(Vi[1]*1.4-r/a*.6,Vi[0]*1.4-n/a*.6));t.escape>0&&(l=Math.atan2(t.tz-e.z,t.tx-e.x)),this.steer(e,l)}steer(e,t){let i=3.5+e.r*4+e.spd*.35,n=t,r=1e9;for(let a of[0,.35,-.35,.75,-.75,1.2,-1.2,1.8,-1.8,2.6]){let o=t+a,l=Math.abs(a)*1.1+Math.abs(Ot(o-e.dir))*.12,h=Math.cos(o),c=Math.sin(o);for(let u of[.45,1]){let d=e.x+h*i*u,f=e.z+c*i*u,p=Gi(this.A,d,f);p<e.r*1.6&&(l+=(e.r*1.6-p)*(2.2-u))}for(let u of this.A.solids){let d=u.x-e.x,f=u.z-e.z,p=u.r+e.r*1.3;if(d*d+f*f>(i+p)**2)continue;let v=di(d*h+f*c,0,i),m=Math.hypot(d-h*v,f-c*v);m<p&&(l+=(p-m)*2+2.5*(1-v/i))}for(let u of this.snakes){if(u===e||!u.alive||u.lv<e.lv)continue;let d=u.box;if(!(e.x<d[0]-i||e.x>d[2]+i||e.z<d[1]-i||e.z>d[3]+i))for(let f=0;f<u.len;f+=u.r*2.2){u.at(f,Ye);let p=Ye[0]-e.x,v=Ye[1]-e.z,m=p*h+v*c;if(m<0||m>i)continue;let g=Math.abs(p*c-v*h),x=u.r+e.r*1.2;if(g<x){l+=(f<u.r*3?4:1.6)*(1-m/i)+.6;break}}}if(l<r&&(r=l,n=o),a===0&&l<.6)break}e.want=Ot(n)}};var Wi=[{id:"garden",gl:.94,name:"Garden Party",boss:"Queen Nibbles",bossSkin:"nibbles",hx:60,hz:60,c:60,music:"garden",tile:"grass",rep:9,ui:"#4db83a",sea:"#6cb544",light:{sun:"#c4b48c",sky:"#a8bdd0",gnd:"#7d8068",shade:"#0c2a30",shadeA:.36},solids:[[[["g_well",0,1.1]],1,1,1,3.4],["g_oak",3,1,1.2,1.1],["g_blossom",3,1,1.15,1],["g_mush",3,1.1,1.4,1.2],["g_rock",2,1,1.2,1.7],["g_logs",1,1,1.1,1.7],["g_stump",2,1,1.2,1.2],["g_pot",2,1,1.1,1.2],["g_stall",1,1.1,1.1,2]],decor:[["g_grass",70,.8,1.3],["g_flowers",26,.8,1.2],["g_tulipa",22,1,1.4],["g_tulipb",22,1,1.4],["g_tulipc",22,1,1.4],["g_leafs",16,.8,1.2]],rim:["g_fence",3],out:[["g_oak",16,1.2,1.8],["g_fat",14,1.2,1.7],["g_bush",22,1,1.6],["g_blossom",9,1.2,1.6]],food:["f_apple","f_strawberry","f_carrot","f_cherry","f_grapes","f_berry"],big:["F_melon","F_cabbage","F_pineapple"],sweet:["f_strawberry","f_berry","f_orange"]},{id:"kitchen",gl:.95,name:"Breakfast Table",boss:"Big Maki",bossSkin:"maki",hx:66,hz:50,c:14,music:"kitchen",tile:"cloth",rep:5,ui:"#ff8a3c",sea:"#5b4436",table:1,light:{sun:"#c2ae8e",sky:"#aab4c4",gnd:"#83786e",shade:"#2a1430",shadeA:.32},solids:[[[["k_plate",0,1.15],["k_pancake",.35,1.3]],2,1,1,3.4],[[["k_plate",0,1],["F_burger",.4,1.4]],1,1,1,3.1],[[["k_plate",0,1.05],["k_pizza",.4,1]],1,1,1,3.2],["k_mug",2,.9,1,1.5],["k_bowl",1,1,1,2.3],["k_soup",1,1,1,2.3],["k_pot",1,1,1.05,2.6],[[["k_board",0,1],["k_loaf",.3,1]],1,1,1,2.9],["k_ketchup",1,1.1,1.1,1],["k_mustard",1,1.1,1.1,1],["k_honey",1,1.1,1.1,1.1],["k_jara",1,1.1,1.1,1.1],["k_carton",1,1.1,1.2,1.2],["k_steamer",1,1,1,1.5]],decor:[["f_cookie",0,1,1]],rim:null,out:[],food:["f_tomato","f_cheese","f_egg","f_cookie","f_croissant","f_lemon"],big:["F_burger","F_pizza","F_wheel"],sweet:["f_cookie","f_muffin","f_donut"]},{id:"beach",gl:.9,name:"Sandcastle Bay",boss:"Captain Sharky",bossSkin:"sharky",hx:62,hz:58,c:50,music:"beach",tile:"sand",rep:10,ui:"#18a9d6",sea:"#29b5d8",water:1,light:{sun:"#cbb78e",sky:"#adc4d6",gnd:"#8c8474",shade:"#4a2c30",shadeA:.32},solids:[[[["b_towera",0,1.2],["b_towert",2.3,1.2],["b_flag",3.2,1.2]],1,1.2,1.2,1.7],[[["b_towerb",0,1.5],["b_castler",2.6,1.5]],3,1,1.2,1.4],[[["b_pole",0,1],["b_umb",2.9,1]],4,1,1.1,.7],["b_palm",3,.9,1,.8],["b_palmb",2,1,1.1,.8],["b_rocks",2,1,1.1,1.9],["b_boatb",1,1,1,1.8],["b_chest",1,1.1,1.1,1.2],["b_ball",1,1,1.2,1.1],["b_float",1,1,1.1,1.5]],decor:[["b_starfish",16,.8,1.2],["b_grass",14,.8,1.4],["b_bucket",5,.9,1]],rim:null,out:[["b_ship",1,1.3,1.3],["b_boat",3,1.2,1.2],["b_rocks",7,1.2,1.8],["b_float",4,1,1.2]],food:["f_ice","f_pop","f_banana","f_coconut","f_popc","f_orange"],big:["F_pineapple","F_melon","F_sundae"],sweet:["f_ice","f_pop","f_banana"]},{id:"toys",name:"Toy Room",boss:"Conductor Choo",bossSkin:"choochoo",hx:64,hz:52,c:16,music:"toys",tile:"wood",rep:11,ui:"#ff5aa0",sea:"#c98d54",light:{sun:"#c3b096",sky:"#a9b2cc",gnd:"#857b78",shade:"#2c1236",shadeA:.34},solids:[[[["t_blockred",0,1],["t_blockyellow",2.6,.8,.5]],1,1,1.05,1.8],[[["t_blockblue",0,1]],2,1,1.1,1.8],[[["t_blockyellow",0,1],["t_tower",2.6,.9]],1,1,1,1.8],["t_ballred",1,1.1,1.3,1.25],["t_ballblue",1,1.1,1.3,1.25],["t_cat",1,1,1.1,1.3],["t_pig",1,1,1.1,1.3],["t_lion",1,1,1.1,1.3],["t_elephant",1,1,1.1,1.3],["t_truck",1,1,1.1,1.8],["t_taxi",1,1,1.1,1.5],["t_tractor",1,1,1,1.5],["t_books",1,1,1.1,1.6],["t_pillow",1,1.1,1.2,1.9],["t_nut",1,1.2,1.2,1],["t_drum",1,1.2,1.2,1.3]],decor:[],rim:null,train:1,out:[["t_couch",1,1,1],["t_shelf",2,1,1],["t_bed",1,1.2,1.2],["t_chair",2,1,1],["t_table",2,1,1],["t_box",6,1.4,1.8],["t_ballyellow",5,1.2,1.6]],food:["f_candya","f_candyc","f_candyd","f_cookie","f_donut","f_chococ"],big:["F_cupcake","F_cakeb","F_donut"],sweet:["f_candyc","f_candyd","f_heart"]},{id:"snow",gl:.84,name:"Frosty Hollow",boss:"Lord Peppermint",bossSkin:"minty",hx:60,hz:58,c:54,music:"snow",tile:"snow",rep:12,ui:"#4aa8ff",sea:"#dbe9f7",light:{sun:"#a89f98",sky:"#aabfe0",gnd:"#8f9bbd",shade:"#24408a",shadeA:.3},solids:[["s_tree",4,1,1.2,1.3],["s_treec",2,1,1.15,1.4],["s_man",2,1,1.1,1.1],["s_manb",1,1,1.1,1.1],["s_gift",1,1.2,1.3,1.1],["s_giftb",1,1.2,1.3,1.2],["s_giftc",1,1.2,1.4,1],["s_rocks",2,1,1.15,1.8],["s_cabin",1,1,1,2.8],["s_sled",1,1.1,1.1,1.3],["s_cane",2,1,1.1,.6],["s_nut",1,1.1,1.1,.8]],decor:[["s_pile",18,.35,.7],["s_flake",14,.6,1]],rim:["s_bunker",3.3],out:[["s_tree",28,1.2,1.9],["s_treeb",18,1.2,1.8],["s_rocks",8,1.2,1.8],["s_lantern",5,1.2,1.3]],food:["f_ginger","f_cane","f_orange","f_candya","f_gift","f_chococ"],big:["F_pudding","F_cake","F_cupcake"],sweet:["f_cane","f_ginger","f_candyd"]},{id:"moon",name:"Moon Base",boss:"Overlord Bolts",bossSkin:"bolts",hx:60,hz:60,c:60,music:"moon",tile:"moon",rep:14,ui:"#8f7bff",sea:"#0d0b26",space:1,light:{sun:"#b6b2c8",sky:"#a59fcf",gnd:"#5c5488",shade:"#0a0630",shadeA:.5},solids:[["m_dome",1,1,1,2.7],["m_pod",1,1,1,2.2],["m_lander",1,1,1,2.3],["m_ship",1,.9,.9,2.5],["m_rover",1,1,1.05,1.8],["m_rock",3,.9,1.2,1.7],["m_rockb",3,.9,1.1,1.5],["m_cargo",1,1,1,1.7],["m_box",1,1,1,1.6],["m_drill",1,1,1,2.2],["m_crystal",3,1.3,1.7,.7],["m_lights",2,1.1,1.1,.6]],decor:[["m_plant",9,.8,1.2],["m_crystal",14,.45,.8],["m_rockc",16,.2,.4]],rim:["m_rockb",3.1],out:[],food:["f_star","f_cheese","f_gem","f_can","f_lemon","f_candyd"],big:["F_wheel","F_donut","F_burger"],sweet:["f_star","f_gem","f_bolt"]},{id:"patch",name:"Pumpkin Patch",boss:"Count Bumble",bossSkin:"bumble",hx:60,hz:56,c:48,music:"patch",tile:"soil",rep:9,ui:"#ff7a1e",sea:"#3f4a34",light:{sun:"#b98a66",sky:"#8f8cc0",gnd:"#6d587c",shade:"#160a38",shadeA:.44},solids:[["p_pump",3,1,1.3,1.3],["p_jack",3,1,1.25,1.4],["p_pumpy",2,1,1.2,1.2],["p_caul",1,1.1,1.1,1.4],["p_crypt",1,.95,.95,2.9],["p_tree",3,1,1.1,.7],["p_hayb",3,1,1.1,1.4],["p_cart",1,1,1,1.8],["p_lamp",3,1,1.1,.5],["p_bag",1,1.1,1.2,1.1]],decor:[["p_small",24,.8,1.2],["p_path",26,.9,1.3],["p_candle",12,.8,1.1],["p_ltn",8,.8,1]],rim:["p_fence",4],out:[["p_pine",24,1.2,1.8],["p_pineb",18,1.2,1.8],["p_tree",12,1.2,1.7],["p_ghost",4,1.1,1.3]],food:["f_corn","f_candyb","f_candyc","f_apple","f_lolly","f_mushroom"],big:["F_pumpkin","F_pudding","F_cupcake"],sweet:["f_corn","f_candyb","f_candyc"]},{id:"candy",gl:.92,name:"Sugar Rush",boss:"Emperor Goldie",bossSkin:"goldie",hx:60,hz:60,c:60,music:"candy",tile:"icing",rep:10,ui:"#ff6ab8",sea:"#6a3b2c",choc:1,light:{sun:"#c0aa9e",sky:"#bdb2d4",gnd:"#9c8398",shade:"#7a1a60",shadeA:.28},solids:[["c_lolly",3,1,1.1,.7],["c_lollyb",2,1,1.1,.7],["c_cup",2,1,1.15,1.5],["c_cake",1,1,1,2.8],["c_cakeb",1,1,1,2.6],["c_donut",2,1,1.1,2.1],["c_ice",1,1,1,1.1],["c_tree",2,1,1.1,.9],["c_treeb",2,1,1.1,.9],["c_ginger",1,1.1,1.1,.9],["c_candya",2,1.1,1.3,1.2],["c_cream",2,1,1.2,1.4]],decor:[],rim:["c_cream",2.9],out:[["c_tree",9,1.2,1.6],["c_treeb",9,1.2,1.6],["c_treec",9,1.2,1.6],["c_wafer",9,1.6,2],["c_donutb",6,1.4,2]],food:["f_candya","f_candyc","f_candyd","f_strawberry","f_cherry","f_donut"],big:["F_cakeb","F_donut","F_sundae"],sweet:["f_candyc","f_candyd","f_heart"]}],Sf=5.2,wf=5.4;function xn(s){if(s.done)return s.done;let e=Cs(s.id.length*97+s.id.charCodeAt(0)*13+s.hx),t={hx:s.hx,hz:s.hz,c:s.c,solids:[],decor:[],rim:[],out:[],start:[0,0]},i=[];for(let[a,o,l,h,c]of s.solids)for(let u=0;u<o;u++){let d=l+e()*(h-l);i.push({parts:typeof a=="string"?[[a,0,1]]:a,s:d,r:c*d,ry:e()*6.28})}i.sort((a,o)=>o.r-a.r);for(let a of i)for(let o=0;o<900;o++){let l=(e()*2-1)*s.hx,h=(e()*2-1)*s.hz,c=o<300?6:0;if(!(Gi(t,l,h)<a.r+wf||Math.hypot(l,h)<a.r+9||t.solids.some(u=>Math.hypot(u.x-l,u.z-h)<u.r+a.r+Sf+c))){t.solids.push({...a,x:l,z:h});break}}for(let[a,o,l,h]of s.decor)for(let c=0;c<o;c++){let u=0,d=0,f=!1;for(let v=0;v<40&&!f;v++)u=(e()*2-1)*s.hx,d=(e()*2-1)*s.hz,f=Gi(t,u,d)>1.6&&t.solids.every(m=>Math.hypot(m.x-u,m.z-d)>m.r+1);if(!f)continue;let p=e()<.55&&t.decor.length&&t.decor[t.decor.length-1];if(p&&p.id===a){let v=e()*6.28,m=1.2+e()*1.6,g=p.x+Math.cos(v)*m,x=p.z+Math.sin(v)*m;Gi(t,g,x)>1.5&&t.solids.every(_=>Math.hypot(_.x-g,_.z-x)>_.r+.8)&&(u=g,d=x)}t.decor.push({id:a,x:u,z:d,s:l+e()*(h-l),ry:e()*6.28})}let n=Ps(s,.9),r=n.len;if(s.rim){let a=Math.round(r/s.rim[1]);for(let o=0;o<a;o++){let[l,h,c]=n.at((o+.5)/a);t.rim.push({id:s.rim[0],x:l,z:h,ry:-c+(s.rim[0].startsWith("m_")||s.rim[0].startsWith("s_")||s.rim[0].startsWith("c_")?e()*6:s.rim[0]==="g_fence"?Math.PI/2:0),s:1.02})}}for(let[a,o,l,h]of s.out)for(let c=0;c<o;c++)for(let u=0;u<60;u++){let d=l+e()*(h-l),f=a==="t_couch"||a==="t_bed"||a==="t_shelf"?15:a==="t_chair"||a==="t_table"||a==="b_ship"?11:0,p=e(),[v,m,g]=n.at(p),x=3.6+f+d+e()*(f?3:20),_=v+Math.cos(g+Math.PI/2)*x,y=m+Math.sin(g+Math.PI/2)*x;if(!(y>s.hz+14||t.out.some(M=>Math.hypot(M.x-_,M.z-y)<(f||M.big?f+M.big+3:2.4)))){t.out.push({id:a,x:_,z:y,s:d,big:f,ry:f&&a!=="b_ship"?-g+Math.PI:e()*6.28});break}}return s.done=t,t}function Ps(s,e=0){let t=s.c+e,i=s.hx-s.c,n=s.hz-s.c,r=Math.PI/2*t,a=[[2*n,l=>[i+t,n-l,-Math.PI/2]],[r,l=>{let h=-l/t;return[i+Math.cos(h)*t,-n+Math.sin(h)*t,h-Math.PI/2]}],[2*i,l=>[i-l,-n-t,Math.PI]],[r,l=>{let h=-Math.PI/2-l/t;return[-i+Math.cos(h)*t,-n+Math.sin(h)*t,h-Math.PI/2]}],[2*n,l=>[-i-t,-n+l,Math.PI/2]],[r,l=>{let h=Math.PI-l/t;return[-i+Math.cos(h)*t,n+Math.sin(h)*t,h-Math.PI/2]}],[2*i,l=>[-i+l,n+t,0]],[r,l=>{let h=Math.PI/2-l/t;return[i+Math.cos(h)*t,n+Math.sin(h)*t,h-Math.PI/2]}]],o=a.reduce((l,h)=>l+h[0],0);return{len:o,at(l){let h=(l%1+1)%1*o;for(let[c,u]of a){if(h<=c)return u(h);h-=c}return a[0][1](0)}}}var Tf=`float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p) { return n2(p) * .55 + n2(p * 2.1 + 7.) * .3 + n2(p * 4.3 + 3.) * .15; }
vec3 hx(int c) { return vec3(float((c >> 16) & 255), float((c >> 8) & 255), float(c & 255)) / 255.; }
float sd(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float ln(float d, float w, float s) { return 1. - smoothstep(w, w + s, abs(d)); }`,Ef={garden:`vec3 paint(vec2 p, float e) { float n = fb(p * .09), m = n2(p * .35); vec3 c = mix(hx(0x74c641), hx(0x8fd84c), smoothstep(.35, .65, n)); c = mix(c, hx(0x5fb336), smoothstep(.6, .78, fb(p * .16 + 40.)) * .7); float mow = smoothstep(-.12, .12, sin(p.x * .52)); c *= 1. + (mow - .5) * .045;
    float path = abs(length(p * vec2(1., 1.08)) - 31. - fb(p * .06) * 9.); path = 1. - smoothstep(1.9 + m * .7, 2.5 + m * .7, path); vec3 d = mix(hx(0xe2b878), hx(0xcf9f60), fb(p * .5)); c = mix(c, d, path * step(0., e)); float ring = 1. - smoothstep(5.8, 6.4, length(p - uC)); c = mix(c, mix(hx(0xd8cfc0), hx(0xc4b9a8), step(.5, fract(atan(p.y - uC.y, p.x - uC.x) * 3.8 + floor(length(p - uC) * .62) * .5))), ring); c = mix(c, hx(0x5da23a), smoothstep(.6, -1.2, e) * .75); return c; }`,kitchen:"vec3 paint(vec2 p, float e) { vec3 w = mix(hx(0xc98a4e), hx(0xb87840), n2(vec2(p.x * .12, p.y * 2.2))); float g = fract(p.y / 4.4); w *= 1. - .35 * ln(g - .5, .008, .012); float s = sd(p, uH - 5.5, 9.); vec2 q = floor(p / 3.1), f = mod(q, 2.); vec3 a = hx(0xfff6ea), b = hx(0x7cc6ee), k = mix(a, b, (f.x + f.y) * .5); k *= .97 + .05 * n2(p * 1.4); float hem = ln(s + 1.6, .32, .08); k = mix(k, hx(0xff8f5e), hem); vec3 c = mix(w * mix(1., .72, smoothstep(1.6, 0., s)), k, step(s, 0.)); c = mix(c, hx(0x8a5630), smoothstep(1.2, .0, e)); return c; }",beach:"vec3 paint(vec2 p, float e) { float n = fb(p * .08); vec3 c = mix(hx(0xf7dc9e), hx(0xeccb86), n); c *= 1. + .035 * sin(p.y * 1.5 + n * 14. + sin(p.x * .3) * 1.4) * smoothstep(4., 12., e); float w = e + fb(p * .12) * 5. - 3.; c = mix(c, hx(0xd3ab6b), smoothstep(4.4, 1.6, w)); vec3 s = mix(hx(0x7fe6e4), hx(0x27b2d8), smoothstep(.4, -9., w)); s = mix(s, hx(0x1b93c6), smoothstep(-9., -22., w)); s += .05 * smoothstep(.55, .8, fb(p * .5)); c = mix(c, s, smoothstep(.5, .1, w)); c = mix(c, vec3(1.), ln(w - .45, .22, .25) * .95 + ln(w + 1.6 + n2(p * .7) * .8, .12, .3) * .5); return c; }",toys:"vec3 paint(vec2 p, float e) { vec3 c = mix(hx(0xe6b478), hx(0xd49c5e), n2(vec2(floor(p.x / 1.8) * 7.3, floor(p.y / 9. + floor(p.x / 1.8) * .37)))); float r = sd(p, uH - 1.6, 14.); vec3 k = hx(0x8fd9b6); k = mix(k, hx(0x7accaa), step(.5, fract((p.x + p.y) / 9.))); float o = length(p) - 24., rd = ln(o, 2.6, .05); vec3 road = hx(0x5f6b86); road = mix(road, hx(0xffe27a), ln(o, .16, .05) * step(.45, fract(atan(p.y, p.x) * 6.))); road = mix(road, vec3(1.), ln(abs(o) - 2.25, .12, .05)); float x = ln(p.y, 2.6, .05) * step(26.4, abs(p.x)); vec3 r2 = mix(hx(0x5f6b86), hx(0xffe27a), ln(p.y, .16, .05) * step(.45, fract(p.x * .22))); r2 = mix(r2, vec3(1.), ln(abs(p.y) - 2.25, .12, .05)); k = mix(k, r2, x); k = mix(k, road, rd); float in1 = smoothstep(.1, 0., length(p) - 15.); k = mix(k, mix(hx(0xffd76a), hx(0xffc94a), step(.5, fract(atan(p.y, p.x) / 6.2832 * 12.))), in1); k = mix(k, hx(0xff8fae), smoothstep(.1, 0., length(p) - 7.)); k = mix(k, hx(0xfff4dc), ln(length(p) - 7., .3, .08) + ln(length(p) - 15., .3, .08)); k *= .96 + .07 * n2(p * 2.4); k = mix(k, hx(0xff7aa8), ln(r + .9, .5, .06)); k = mix(k, hx(0xfff4dc), ln(r + 1.9, .28, .06)); c = mix(c * mix(1., .7, smoothstep(1.4, 0., r)), k, smoothstep(.06, 0., r)); return c; }",snow:"vec3 paint(vec2 p, float e) { float n = fb(p * .07); vec3 c = mix(hx(0xf4f9ff), hx(0xd9e8fb), smoothstep(.35, .75, n)); c *= .985 + .03 * n2(p * .9); vec2 q = p - vec2(-17., 12.); float d = length(q * vec2(1., 1.35)) - 13. - fb(p * .14) * 5.; vec3 ice = mix(hx(0xa9dcf6), hx(0x86c6ee), n2(p * .16)); float cr = ln(fract(fb(p * .15) * 5.) - .5, .012, .02); ice = mix(ice, vec3(1.), cr * .6 + .35 * smoothstep(.62, .7, n2(vec2(p.x + p.y * .7, p.y * .1) * .4))); c = mix(c, ice, smoothstep(.15, -.15, d)); c = mix(c, vec3(1.), ln(d - .2, .3, .5)); float t = sin(p.x * .11) * 9. + 22.; c = mix(c, hx(0xc6d9f2), (ln(p.y + t - .7, .22, .2) + ln(p.y + t + .7, .22, .2)) * .8 * smoothstep(-.2, .6, d)); c = mix(c, hx(0xc9dcf3), smoothstep(.5, -5., e) * .5); return c; }",moon:"vec3 paint(vec2 p, float e) { float n = fb(p * .08); vec3 c = mix(hx(0x9c92c4), hx(0xb4aad6), n); for (int i = 0; i < 26; i++) { float k = float(i); vec2 q = vec2(h21(vec2(k, 1.3)), h21(vec2(k, 7.7))) * 2. - 1.; float r = 1.6 + h21(vec2(k, 3.1)) * 4.6; vec2 v = p - q * uH; float d = length(v) / r; c *= 1. - .3 * smoothstep(1., .82, d); c += .13 * ln(d - 1.04, .05, .14); c += .1 * smoothstep(.3, .95, dot(v / r, vec2(.6, -.75))) * step(d, .98); } float pd = length(p) - 8.; c = mix(c, hx(0x7d74a8), smoothstep(.1, 0., pd)); c = mix(c, hx(0xffd23c), ln(pd + .8, .32, .05) + ln(length(p) - 3.6, .24, .05)); return c; }",patch:"vec3 paint(vec2 p, float e) { float n = fb(p * .09); vec3 c = mix(hx(0xa0714c), hx(0x8a5f45), n); float rows = sin(p.y * 1.25 + sin(p.x * .08) * 1.6); c *= 1. + .13 * rows * smoothstep(.62, .4, n); vec3 g = mix(hx(0x7d9a4a), hx(0x64843f), n2(p * .4)); c = mix(c, g, smoothstep(.5, .62, fb(p * .07 + 20.))); c = mix(c, hx(0xe08a3a), smoothstep(.79, .84, n2(p * 1.7)) * .75); c = mix(c, hx(0xf2b24a), smoothstep(.83, .87, n2(p * 1.9 + 50.)) * .7); c = mix(c, hx(0x55683a), smoothstep(.5, -2.5, e)); return c; }",candy:"vec3 paint(vec2 p, float e) { float n = fb(p * .06); vec3 c = mix(hx(0xffd3e6), hx(0xffbfdc), step(.5, fract(n * 5.))); float sw = fract((atan(p.y, p.x) / 6.2832) * 8. + length(p) * .035); c = mix(c, hx(0xfff1f7), step(.5, sw) * smoothstep(20., 19.7, length(p))); c = mix(c, hx(0xff9cc8), ln(length(p) - 20., .4, .08)); vec2 q = floor(p / 2.3), f = fract(p / 2.3) - .5; float r = h21(q), a = h21(q + 9.) * 6.28; f -= (vec2(h21(q + 3.), h21(q + 5.)) - .5) * .5; f = vec2(f.x * cos(a) + f.y * sin(a), -f.x * sin(a) + f.y * cos(a)); vec3 s = r < .2 ? hx(0xff5a8a) : r < .4 ? hx(0x56c8ff) : r < .6 ? hx(0xffd84a) : hx(0x7be08a); c = mix(c, s, (1. - smoothstep(.05, .07, length(vec2(max(abs(f.x) - .1, 0.), f.y)))) * step(r, .8) * smoothstep(20., 20.6, length(p)) * step(1., e)); float w = e + fb(p * .15) * 3. - 1.; vec3 ch = mix(hx(0x7a4430), hx(0x92563a), smoothstep(.5, .7, fb(p * vec2(.12, .4)))); c = mix(c, ch, smoothstep(.2, -.05, w)); c = mix(c, hx(0xfff4ea), ln(w - .3, .35, .1)); c = mix(c, hx(0xffb9d6), smoothstep(-11.8, -12., w)); return c; }"};function uu(s,e,t,i,n,r,a){let l=e.hx+26,h=e.hz+26,c=(O,j)=>new $t(O,O,{depthBuffer:!1,minFilter:Ut,magFilter:Ut,generateMipmaps:!1,...j}),u=s.getRenderTarget(),d=s.autoClear,f=s.getClearColor(new Te),p=s.getClearAlpha();s.autoClear=!0;let v=new hn,m=au(),g=new xs(-l,l,h,-h,.1,100);g.position.set(0,50,0),g.up.set(0,0,1),g.lookAt(0,0,0),g.up.set(0,0,-1),g.position.set(0,50,0),g.lookAt(0,0,0);for(let O of t.shadowGeo){let j=new We(O,m);j.frustumCulled=!1,v.add(j)}let x=c(n/2),_=c(n/2),y=c(n,r?{}:{generateMipmaps:!0,minFilter:Xt});r||(y.texture.anisotropy=4),s.setClearColor(0,1),s.setRenderTarget(x),s.render(v,g);let M=new We(new li(2,2)),b=new hn,A=new ln;M.frustumCulled=!1,b.add(M);let P="out vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",N=2/n,z=new pt({glslVersion:ri,depthTest:!1,uniforms:{t:{value:x.texture},d:{value:new ne(N,0)}},vertexShader:P,fragmentShader:"precision highp float; uniform sampler2D t; uniform vec2 d; in vec2 vU; out vec4 o; void main() { vec4 s = texture(t, vU) * .28; for (int i = 1; i < 4; i++) { float k = float(i), w = i == 1 ? .2 : i == 2 ? .11 : .05; s += (texture(t, vU + d * k) + texture(t, vU - d * k)) * w; } o = s; }"});M.material=z,s.setRenderTarget(_),s.render(b,A),z.uniforms.t.value=_.texture,z.uniforms.d.value.set(0,N),s.setRenderTarget(x),s.render(b,A);let H=t.solids.find(O=>O.parts[0][0]==="g_well"),B=new pt({glslVersion:ri,depthTest:!1,uniforms:{...Yt,uShadow:{value:x.texture},uH:{value:new ne(e.hx,e.hz)},uCr:{value:e.c},uGl:{value:e.gl||1},uSea:{value:new Te(e.sea)},uW:{value:new ne(l,h)},uC:{value:new ne(H?H.x:0,H?H.z:0)}},vertexShader:P,fragmentShader:`precision highp float; uniform sampler2D uShadow; uniform vec2 uH, uW, uC; uniform float uCr, uShadeA, uGl; uniform vec3 uSea; uniform vec3 uShade, uSky, uSunC, uSun; in vec2 vU; out vec4 o; ${Tf} ${Ef[e.id]}
    void main() { vec2 p = (vU * 2. - 1.) * uW; float e = -sd(p, uH, uCr); vec3 c = paint(p, e); vec3 l = uSky + uSunC * uSun.y; c *= mix(vec3(1.), l / 1.12, .75) * uGl; float s = texture(uShadow, vec2(vU.x, 1. - vU.y)).r; c = mix(c, c * mix(vec3(1.), uShade * 1.6, uShadeA * 1.35), clamp(s, 0., 1.)); c = mix(c, uSea, smoothstep(-15., -24.5, e)); o = vec4(c * .5, 1.); }`});M.material=B,s.setRenderTarget(y),s.render(b,A);let X=y;if(a){let O=c(a,{}),j=new pt({glslVersion:ri,depthTest:!1,uniforms:{a:{value:y.texture},t:{value:i[e.tile]},uW:{value:new ne(l,h)},r:{value:e.rep}},vertexShader:P,fragmentShader:"precision highp float; uniform sampler2D a, t; uniform vec2 uW; uniform float r; in vec2 vU; out vec4 o; void main() { o = vec4(texture(a, vU).rgb * texture(t, (vU * 2. - 1.) * uW / r).rgb * 4., 1.); }"});M.material=j,s.setRenderTarget(O),s.render(b,A),j.dispose(),y.dispose(),X=O}return s.setRenderTarget(u),s.autoClear=d,s.setClearColor(f,p),x.dispose(),_.dispose(),B.dispose(),z.dispose(),m.dispose(),M.geometry.dispose(),{rt:X,w:l,h}}var ze=Math.random,Af=["#ff5a6e","#ffd23c","#4cd37a","#59b7ff","#b06bff","#ff8fd0"],sa=class{constructor(e,t){this.v=e,this.k=t?1:.55,this.puffs=new pn(Qc(e.T.fx),460),this.marks=new pn(Qr(e.T.fx),60),this.puffs.mesh.renderOrder=8,this.marks.mesh.renderOrder=3,this.puffs.mesh.material.depthTest=!0,e.scene.add(this.marks.mesh,this.puffs.mesh),this.P=[],this.M=[],this.coins=[],this.lines=0}clear(){this.P.length=this.M.length=this.coins.length=0}add(e){this.P.length<440&&this.P.push({t:0,vx:0,vy:0,vz:0,g:0,dr:0,a:0,va:0,s:.3,s1:0,al:1,c:14,life:.6,...e})}puff(e,t,i,n,r,a=.6,o=.6){this.add({x:e,y:t,z:i,s:n,s1:n*1.9,col:zt(r),al:a,life:o,c:3,vy:1,a:ze()*6,va:ze()-.5})}crumbs(e,t,i,n,r){let a=zt(n);for(let o=0;o<Math.ceil(r*this.k);o++){let l=ze()*6.28,h=(2+ze()*4)*(.6+i);this.add({x:e,y:i*1.2,z:t,vx:Math.cos(l)*h,vz:Math.sin(l)*h,vy:3+ze()*5,g:18,s:(.09+ze()*.12)*(.6+i),s1:.02,col:a,c:14,life:.45+ze()*.25})}}sparks(e,t,i,n,r,a=6,o=.3){let l=zt(n);for(let h=0;h<Math.ceil(r*this.k);h++){let c=ze()*6.28,u=a*(.4+ze());this.add({x:e,y:t,z:i,vx:Math.cos(c)*u,vz:Math.sin(c)*u,vy:ze()*a,g:6,dr:2,s:o*(.6+ze()),s1:0,col:l,c:ze()<.5?2:9,life:.4+ze()*.4,a:ze()*6,va:(ze()-.5)*8})}}splat(e,t,i,n){this.M.push({x:e,z:t,s:i,col:zt(n),c:4+Math.floor(ze()*4),a:ze()*6.28,t:0,life:3.2,al:.85}),this.M.length>26&&this.M.shift()}ring(e,t,i,n,r,a=.5){this.M.push({x:e,z:t,s:i,s1:n,col:zt(r),c:1,a:0,t:0,life:a,al:.95,ring:1})}confetti(e,t,i,n=13){for(let r=0;r<i*(.5+this.k*.5);r++){let a=ze()*6.28,o=n*ze();this.add({x:e,y:1,z:t,vx:Math.cos(a)*o,vz:Math.sin(a)*o,vy:9+ze()*12,g:16,dr:.8,s:.2+ze()*.16,s1:.16,col:zt(Af[r%6]),c:13,life:1.6+ze(),a:ze()*6,va:(ze()-.5)*14})}}coin(e,t,i){for(let n=0;n<Math.min(8,i);n++){let r=ze()*6.28;this.coins.push({x:e,y:1,z:t,vx:Math.cos(r)*(3+ze()*3),vz:Math.sin(r)*(3+ze()*3),vy:7+ze()*5,t:-n*.03,a:ze()*6})}}event(e,t){let i=this.v;if(e.type==="eat"){let n=e.f,r=n.kind==="power"?{magnet:"#ff5a78",speed:"#ffd23c",level:"#5af08a"}[n.pw]:["#ff7a5a","#ffd23c","#8be04a","#ff8fd0","#ffb35a"][n.m%5];this.crumbs(e.x,e.z,e.s.r,r,n.kind==="food"?4:10),(n.kind==="power"||n.kind==="big"&&e.s.me)&&(this.ring(e.x,e.z,.5,3+e.s.r*2,r),this.sparks(e.x,1,e.z,r,10,7,.35))}else if(e.type==="swallow"){let n=Ct[e.b.skin].splat,r=e.b.r;if(Math.abs(e.x-i.eye.x)+Math.abs(e.z-i.eye.z)>i.eye.d*1.6)return;this.splat(e.x,e.z,r*3.4+e.a.r,n),this.crumbs(e.x,e.z,r+.4,n,16),this.sparks(e.x,1,e.z,"#ffffff",8,9,.4),e.a.me&&(this.ring(e.x,e.z,1,5+r*4,n,.45),i.shake(.35+Math.min(.4,r*.25)))}else if(e.type==="bite"){let n=Ct[e.b.skin].splat;this.splat(e.x,e.z,6,n),this.crumbs(e.x,e.z,2,n,30),this.sparks(e.x,2,e.z,"#ffd23c",26,14,.6),this.ring(e.x,e.z,1,13,"#ffffff",.6),i.shake(.8)}else e.type==="coin"?this.coin(e.x,e.z,e.n):e.type==="boss"?this.ring(e.x,e.z,2,16,"#ff4a6e",1):e.type==="knock"?this.sparks(e.x,1,e.z,"#ffffff",5,5,.3):e.type==="bodybump"?this.sparks(e.x,1,e.z,"#ffe98a",8,6,.35):e.type==="dash"&&e.s.me&&this.ring(e.s.x,e.s.z,.5,3*e.s.r+1,"#ffffff",.35)}tier(e){let t=e.r;this.ring(e.x,e.z,1,7+t*5,"#ffd23c",.7),this.ring(e.x,e.z,.5,5+t*4,"#ffffff",.5),this.sparks(e.x,1.5,e.z,"#ffd23c",26,12,.55),this.confetti(e.x,e.z,22,9),this.v.shake(.3)}step(e,t){let i=this.v,n=t.me,r=this.puffs,a=this.marks;r.start(),a.start();for(let o of t.snakes){if(!o.alive)continue;let l=i.byId.get(o);if(!l||!l.seen)continue;let h=Ct[o.skin].spark;if((o.dashing||o.speed>0)&&(l.dz=(l.dz||0)-e,l.dz<0)){l.dz=.035/this.k;let c=o.dir+Math.PI+(ze()-.5)*.3,u=(ze()-.5)*o.r*2.4;this.add({x:o.x-Math.sin(o.dir)*u-Math.cos(o.dir)*o.r,y:o.r*(.4+ze()),z:o.z+Math.cos(o.dir)*u-Math.sin(o.dir)*o.r,vx:Math.cos(c)*5,vz:Math.sin(c)*5,s:o.r*.9,s1:o.r*.3,col:o.speed>0?[1,.88,.35]:[1,1,1],c:10,al:.75,life:.32,a:-Math.atan2(Math.sin(o.dir)*Math.sin(1.02),Math.cos(o.dir))})}if((h||o.me&&this.titan)&&(l.sz=(l.sz||0)-e,l.sz<0)){l.sz=.09/this.k;let c=ze()*o.len,u=[0,0];o.at(c,u),this.add({x:u[0]+(ze()-.5)*o.r*2,y:o.r*1.9,z:u[1]+(ze()-.5)*o.r*2,vy:1.6,s:.16+o.r*.16,s1:0,col:zt(h||"#ffe27a"),c:2,life:.7,a:ze()*6,va:3})}if(o.magnet>0){let c=i.time*1.4%1;a.add(o.x,o.z,9*(o.r/.5)**.5*(1-c)+o.r,0,1,.4,.5,.5*c,1,.045)}o.me&&o.alive&&a.add(o.x,o.z,o.r*3.1,0,1,1,1,.16,8,.035)}for(let o=this.M.length-1;o>=0;o--){let l=this.M[o];l.t+=e;let h=l.t/l.life;if(h>=1){this.M.splice(o,1);continue}let c=l.ring?l.s+(l.s1-l.s)*(1-(1-h)**3):l.s*Math.min(1,.4+l.t*9),u=l.ring?(1-h)*l.al:l.al*Math.min(1,(1-h)*2.2);a.add(l.x,l.z,c,l.a,...l.col,u,l.c,l.ring?.07:.025)}for(let o=this.P.length-1;o>=0;o--){let l=this.P[o];l.t+=e;let h=l.t/l.life;if(h>=1){this.P[o]=this.P[this.P.length-1],this.P.pop();continue}l.vy-=l.g*e;let c=Math.max(0,1-l.dr*e);l.vx*=c,l.vz*=c,l.x+=l.vx*e,l.y+=l.vy*e,l.z+=l.vz*e,l.y<.08&&(l.y=.08,l.vy*=-.4,l.vx*=.6,l.vz*=.6),l.a+=l.va*e,r.add(l.x,l.y,l.z,l.s+(l.s1-l.s)*h,l.col[0],l.col[1],l.col[2],l.al*Math.min(1,(1-h)*2.5),l.c,l.a)}if(this.coins.length){let o=i.pool("coin",60);for(let l=this.coins.length-1;l>=0;l--){let h=this.coins[l];if(h.t+=e,!(h.t<0)){if(h.t<.4)h.vy-=24*e,h.x+=h.vx*e,h.y=Math.max(.4,h.y+h.vy*e),h.z+=h.vz*e;else{let c=Math.min(1,e*(6+(h.t-.4)*26));if(h.x+=(n.x-h.x)*c,h.y+=(n.r*1.6-h.y)*c,h.z+=(n.z-h.z)*c,Math.hypot(h.x-n.x,h.z-n.z)<n.r*1.2||h.t>1.4){this.coins.splice(l,1),this.onCoin&&this.onCoin();continue}}o.add(h.x,h.y,h.z,.9+n.r*.25,i.time*9+h.a,0,.35)}}}r.end(),a.end()}};var Ls=s=>window.__ASSETS&&window.__ASSETS[s]||"assets/"+s,du=s=>{let e=atob(s),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t};async function Is(s){let e=window.__ASSETS;return e&&e[s+".gz"]?await new Response(new Blob([du(e[s+".gz"].split(",")[1])]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e&&e[s]?du(e[s].split(",")[1]).buffer:(await fetch("assets/"+s)).arrayBuffer()}async function pu(s){let[e,t]=await Promise.all([Is(s+".json"),Is(s+".bin")]);return{man:JSON.parse(new TextDecoder().decode(e)),bin:t}}var ot=[0,0];var _n=(s,e,t)=>s<e?e:s>t?t:s,Zl=s=>1-(1-s)**3,Jl=(s,e,t)=>s+(e-s)*t,ra=(s,e={})=>new Promise((t,i)=>{let n=new Image;n.onload=()=>{let r=new wt(n);r.generateMipmaps=!0,r.minFilter=Xt,r.colorSpace=Ui,e.rep&&(r.wrapS=r.wrapT=ps),r.anisotropy=e.an||1,r.needsUpdate=!0,t(r)},n.onerror=i,n.src=Ls(s)}),Kl=class{constructor(e){this.v=e,this.K=Array.from({length:Bi},()=>new Be),this.tube=new We(e.tubeG,tu(null,e.rich)),this.head=new We(e.noG,su(e.headTex,e.rich)),this.shade=new We(e.shadeG,e.shadowMat.clone()),this.hshade=new We(e.noG,e.hshadowMat.clone());for(let t of[this.shade,this.hshade])for(let i in Yt)t.material.uniforms[i]=Yt[i];for(let t of[this.tube,this.head,this.shade,this.hshade])t.frustumCulled=!1,t.visible=!1;this.tube.material.uniforms.uK.value=this.K,this.shade.material.uniforms.uK={value:this.K};for(let t of["uH","uD","uE"])this.hshade.material.uniforms[t]=this.head.material.uniforms[t];this.shade.renderOrder=2,this.hshade.renderOrder=2,this.tube.renderOrder=0,this.head.renderOrder=0,e.scene.add(this.shade,this.hshade,this.tube,this.head)}skin(e){if(this.id===e)return;this.id=e;let t=this.def=Ct[e];this.head.geometry=this.hshade.geometry=Wl("h_"+e),this.tube.material.uniforms.uTex.value=this.v.skinTex[e]||null,this.tube.material.uniforms.uS.value.z=t.six?1:0}hide(){for(let e of[this.tube,this.head,this.shade,this.hshade])e.visible=!1;this.free=!0}},aa=class{constructor(e,t){this.set=t;let i="";try{let r=document.createElement("canvas").getContext("webgl2"),a=r.getExtension("WEBGL_debug_renderer_info");i=a?r.getParameter(a.UNMASKED_RENDERER_WEBGL):"",r.getExtension("WEBGL_lose_context")?.loseContext()}catch{}this.soft=/swiftshader|llvmpipe|software|basic render/i.test(i),this.gpu=i;let n=this.R=new Ur({antialias:!!t.alpha||!this.soft,stencil:!0,powerPreference:"high-performance",alpha:!!t.alpha});n.outputColorSpace=Fi,n.autoClear=!0,e.appendChild(n.domElement),this.cam=new bt(Si.fov,1,1,260),this.scene=new hn,this.eye={x:0,z:0,d:24,sh:0},this.time=0,this.res=1,this.frames=[],this.labels=[]}get light(){return this.set.gfx==="light"||this.set.gfx==="auto"&&this.soft}async load(e,t,i,n,r){Xc(e,t,i,n);let a={},o=["grass","sand","soil","snow","moon","cloth","wood","icing","floor"],l=0,h=()=>r&&r(++l/(o.length+16));await Promise.all([...o.map(async c=>{a[c]=await ra("tex/t_"+c+".webp",{rep:1}),h()}),(async()=>{a.fx=await ra("tex/fx.webp"),h()})(),(async()=>{a.heads=await ra("tex/heads.webp"),a.heads.flipY=!1,h()})()]),a.heads.needsUpdate=!0,this.T=a,this.headTex=a.heads,this.skinTex={},await Promise.all(Object.values(Ct).filter(c=>c.tex).map(async c=>{this.skinTex[c.id]=await ra("tex/s_"+c.id+".webp",{rep:1,an:4}),h()})),a.fx.flipY=!1,a.fx.needsUpdate=!0,this.build()}build(){let e=this.rich=!this.light;jc(!e),this.scene.clear(),this.tubeG=jl(e?120:64,e?16:10),this.shadeG=jl(e?72:44,8),this.noG=new Ve,this.shadowMat=iu(),this.hshadowMat=ru(),this.bodies=[],this.byId=new Map,this.inst=Kc(e),this.pools=new Map,this.propMat=Yc(),this.dots=new pn(Qr(this.T.fx),420),this.dots.mesh.renderOrder=3,this.scene.add(this.dots.mesh),this.fx=new sa(this,e),this.arena=null,this.resize()}pool(e,t=160){let i=this.pools.get(e);return i||(i=new Jr(e,t,this.inst),i.mesh.renderOrder=0,this.pools.set(e,i),this.scene.add(i.mesh),i.start()),i}resize(){let e=innerWidth,t=innerHeight,i=this.light?1:Math.min(devicePixelRatio||1,2),n=this.light?this.soft?.62:.85:1;this.w=e,this.h=t,this.R.setPixelRatio(i*n*this.res),this.R.setSize(e,t),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.wide=this.cam.aspect}setArena(e){if(this.arena===e&&this.arenaRich===this.rich)return;this.world&&(this.scene.remove(this.world),this.world.traverse(p=>{p.geometry&&p.geometry!==this.noG&&!p.userData.keep&&p.geometry.dispose()}),this.groundRT.dispose()),this.arena=e,this.arenaRich=this.rich,Gc(e.light);let t=this.A=xn(e),i=this.world=new Ni,n=new dn(this.light?15:24),r=new dn(0),a=(p,v,m,g,x=!0)=>{n.add(p,v,m,g),x&&r.add(p,v,m,g)};for(let p of t.solids)for(let[v,m,g,x]of p.parts)a(v,p.x,p.z,{s:p.s*g,y:m*p.s,ry:p.ry+(x||0)});for(let p of t.decor)a(p.id,p.x,p.z,{s:p.s,ry:p.ry,ao:.12});for(let p of t.rim)a(p.id,p.x,p.z,{s:p.s,ry:p.ry});for(let p of t.out)a(p.id,p.x,p.z,{s:p.s,ry:p.ry,y:e.water&&(p.id==="b_ship"||p.id==="b_boat")?-.3:0});if(e.train){let p=Ps(e,1.6),v=Math.round(p.len/2.9);for(let m=0;m<v;m++){let[g,x,_]=p.at((m+.5)/v);n.add("t_rail",g,x,{s:1,ry:-_})}this.rail=p}else this.rail=null;t.shadowGeo=r.meshes(this.propMat).map(p=>p.geometry);let o=this.light&&this.soft,l=this.light?2048:4096;{let p=this.T[e.tile];p.minFilter=Xt,p.needsUpdate=!0}let h=uu(this.R,e,t,this.T,Math.min(l,this.R.capabilities.maxTextureSize),this.light,o?Math.min(4096,this.R.capabilities.maxTextureSize):0);this.groundRT=h.rt,this.R.setClearColor(e.sea);for(let p of t.shadowGeo)p.dispose();t.shadowGeo=null;let c=this.T[e.tile];c.anisotropy=this.light?1:4,this.light&&!o&&(c.minFilter=hs,c.needsUpdate=!0);let u=o?Jc(h.rt.texture,h.w,h.h):Zc(c,h.rt.texture,h.w,h.h,e.rep),d;if(e.table||e.space){let p=Ps(e,e.space?2.4:1.2),v=[],m=[],g=96,x=e.space?5:1.6;v.push(0,0,0);for(let z=0;z<g;z++){let[H,B]=p.at(z/g);v.push(H,0,B)}for(let z=0;z<g;z++)m.push(0,1+z,1+(z+1)%g);d=new Ve,d.setAttribute("position",new _e(v,3)),d.setIndex(m);let _=[],y=[],M=[],b=e.table?[.55,.34,.2]:[.42,.37,.6],A=e.table?[.36,.2,.12]:[.2,.15,.36];for(let z=0;z<g;z++){let[H,B]=p.at(z/g),X=e.space?.86:.985;_.push(H,0,B,H*X,-x,B*X),y.push(...b,...A);let O=z*2,j=(z+1)%g*2;M.push(O,O+1,j,j,O+1,j+1)}let P=new Ve;P.setAttribute("position",new _e(_,3)),P.setAttribute("color",new _e(y,3)),P.setIndex(M);let N=this.propMat.clone();N.side=hi,i.add(new We(P,N))}else d=new li(h.w*2,h.h*2),d.rotateX(-Math.PI/2);u.side=hi;let f=new We(d,u);f.frustumCulled=!1,f.renderOrder=1,f.name="ground",i.add(f);for(let p of n.meshes(this.propMat))p.renderOrder=0,i.add(p);if(e.table){let p=this.T.floor,v=new li(400,400);v.rotateX(-Math.PI/2),v.translate(0,-26,0);let m=new pt({glslVersion:ri,uniforms:{t:{value:p}},vertexShader:"out vec2 u; void main() { u = position.xz / 34.; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; uniform sampler2D t; in vec2 u; out vec4 o; void main() { o = vec4(texture(t, u).rgb * vec3(1.02, .86, .78) * .95, 1.); }"}),g=new We(v,m);g.frustumCulled=!1,i.add(g);let x=new dn(0),_=Ps(e,13);for(let y=0;y<8;y++){let[M,b,A]=_.at((y+.5)/8);x.add(y%2?"k_chair":"k_chairb",M,b,{s:1.15,y:-26,ry:Math.PI/2-A+Math.PI/2,bright:.8})}x.meshes(this.propMat).forEach(y=>i.add(y))}if(e.space){let p=new dn(0);p.add("m_planet",-66,-74,{s:34,y:-46,ao:0}),p.add("m_planetb",78,-58,{s:30,y:-40,ao:0,ry:.6}),p.add("m_shipb",74,34,{s:1.6,y:-14,ry:2.4,ao:0}),p.meshes(this.propMat).forEach(_=>i.add(_));let v=[],m=500;for(let _=0;_<m;_++)v.push((Math.random()-.5)*400,-60-Math.random()*40,(Math.random()-.5)*360);let g=new Ve;g.setAttribute("position",new _e(v,3));let x=new Dr(g,new ys({color:13620479,size:this.light?1.6:3,sizeAttenuation:!1}));x.frustumCulled=!1,i.add(x)}this.scene.add(i),this.R.setClearColor(e.sea);for(let p of[...e.food,...e.big,...e.sweet,"p_level","p_speed"])this.pool(p);for(let p of this.pools.values())p.start(),p.end();this.fx.clear()}body(e){let t=this.byId.get(e);return t||(t=this.bodies.find(i=>i.free)||null,t||(t=new Kl(this),this.bodies.push(t)),t.free=!1,t.skin(e.skin),t.blink=Math.random()*3,t.open=0,t.mood=0,t.lx=t.ly=0,t.sq=0,t.seen=1,this.byId.set(e,t),t)}drop(e){let t=this.byId.get(e);t&&(t.hide(),this.byId.delete(e))}reset(){for(let e of[...this.byId.keys()])this.drop(e);this.fx.clear()}drawSnake(e,t,i){let n=this.body(e),r=n.def,a=n.K,o=Bi,l=0,h=0,c=null,u=0,d=e.len;if(!e.alive){if(!e.by||e.goneT>e.slurp){n.tube.visible=n.head.visible=n.shade.visible=n.hshade.visible=!1;return}l=_n(e.goneT/e.slurp,0,1),h=e.cut,c=e.by,u=h*l,d=e.len-(e.len-h)*l}let f=e.born<.45&&!e.me?.3+.7*Zl(e.born/.45):1,p=e.boss&&e.hold>0?Math.max(0,(e.hold-1.5)/.9):0,v=e.r*f,m=this.box;n.r=v;let g=e.box,x=6;if(e.alive&&(g[2]<m[0]-x||g[0]>m[2]+x||g[3]<m[1]-x||g[1]>m[3]+x)){n.tube.visible=n.head.visible=n.shade.visible=n.hshade.visible=!1,n.seen=0;return}n.seen=1;let _=0,y=0;c&&(e.at(h,ot),_=c.x+Math.cos(c.dir)*c.r*1.1-ot[0],y=c.z+Math.sin(c.dir)*c.r*1.1-ot[1]);let M=p*p*30,b=this.time;n.len=d;let A=oe=>{let ae=oe/e.len,E=r.blunt?1:ae>.6?1-((ae-.6)/.4)**1.7*.9:1;ae<.06&&(E*=.9+ae*1.6);for(let T of e.bulge){if(T.s<=0)continue;let D=(oe-T.s)/(v*1.7);E+=T.k*Math.exp(-D*D)*Math.min(1,T.s/(v*1.5))}return e.magnet>0&&(E*=1+.03*Math.sin(b*9-oe*1.5)),E*v*(1-.35*l)},P=oe=>c?Math.exp(-Math.abs(oe-h)/(v*7))*Math.min(1,l*3):0;for(let oe=0;oe<o;oe++){let ae=u+(d-u)*oe/(o-1);e.at(ae,ot);let E=P(ae),T=A(ae);a[oe].set(ot[0]+_*E,ot[1]+y*E,T,T*.94+M+E*v*.4)}let N=n.tube.material.uniforms;N.uS.value.x=(d-u)/v;let z=e.safe>0&&!e.boss&&e.alive&&e.born>.6?.12+.12*Math.sin(b*16):0;if(N.uB.value.w=n.head.material.uniforms.uB.value.w=z,n.tube.visible=!r.chain,n.shade.visible=M<1,r.chain&&this.drawChain(e,n,r,u,d,v,A,P,_,y,M),r.orn&&this.drawOrn(e,n,r,u,d,v,A,P,_,y,M),r.tail&&e.alive){let[oe,ae,E]=this.dirAt(e,e.len,.2);this.pool(r.tail,24).add(oe,v*.94+M,ae,v*1.08,E)}let H=n.head.material.uniforms,B=!c||h>e.r*1.6?1-Math.max(0,(u-e.r*.6)/e.r):1-l*3;if(n.head.visible=n.hshade.visible=B>.05,!n.head.visible)return;e.at(u,ot);let X=P(u),O=ot[0]+_*X,j=ot[1]+y*X,$=v*1.06*_n(B,0,1)*(e.boss?1.08:1),te=e.mouth>.02?1:0,ee=0,he=0,ge=0,Q=e.ai&&e.ai.foe;if(e.alive){let oe=this.prey(e);oe&&(te=Math.max(te,.75)),e.ai?ee=e.ai.mode==="hunt"||e.boss&&e.ai.mode!=="flee"?1:e.ai.mode==="flee"?-1:0:ee=this.fear?-1:oe?.7:0;let ae=Q&&Q.alive?Q:null;he=ae?_n(Math.atan2(ae.z-e.z,ae.x-e.x)-e.dir,-9,9):e.lean||0,he=Math.atan2(Math.sin(he),Math.cos(he)),he=_n(he*.9,-1,1)}else ee=-1,te=.6;let se=Math.min(1,t*16);n.open+=(te-n.open)*Math.min(1,t*(te>n.open?26:12)),n.mood+=(ee-n.mood)*se*.5,n.lx+=(he-n.lx)*se*.6,n.blink-=t,n.blink<-.16&&(n.blink=1.5+Math.random()*3.5);let de=n.blink<0?Math.sin(-n.blink/.16*Math.PI):e.stun>0?.8:0;H.uH.value.set(O,v*.98+M+Math.sin(b*5+e.x)*v*.03+n.open*v*.18,j,$),H.uD.value.set(Math.cos(e.dir),Math.sin(e.dir),n.open,_n(de,0,1)),n.sq+=((e.stun>0?.18:0)-n.sq)*se,H.uE.value.set(n.lx,ge,n.mood,n.sq),e.boss&&e.alive?this.pool("x_crown",4).add(O-Math.cos(e.dir)*v*.15,v*2.35+M+n.open*v*.6,j-Math.sin(e.dir)*v*.15,v*.95,e.dir,0,.3):this.leader===e&&e.alive&&this.pool("x_crown",4).add(O-Math.cos(e.dir)*v*.1,v*2.9+M+Math.sin(b*3)*v*.12,j-Math.sin(e.dir)*v*.1,v*.62,b*1.2,0,.35)}prey(e){let t=this.sim;if(!t)return!1;let i=Math.floor(e.lv);for(let n of t.snakes){if(n===e||!n.alive||Math.floor(n.lv)>=i||n.hold>0)continue;let r=n.box,a=e.r*3;if(e.x<r[0]-a||e.x>r[2]+a||e.z<r[1]-a||e.z>r[3]+a)continue;let o=e.x+Math.cos(e.dir)*e.r*2.6,l=e.z+Math.sin(e.dir)*e.r*2.6;for(let h=0;h<n.len;h+=n.r*1.6)if(n.at(h,ot),(ot[0]-o)**2+(ot[1]-l)**2<(e.r*2.2+n.r)**2)return!0}return!1}dirAt(e,t,i){e.at(Math.max(0,t-i),ot);let n=ot[0],r=ot[1];e.at(t+i,ot);let a=n-ot[0],o=r-ot[1];return[(n+ot[0])/2,(r+ot[1])/2,Math.atan2(o,a)]}drawChain(e,t,i,n,r,a,o,l,h,c,u){let d=i.len*a,f=a*.55+d*.5,p=Math.min(48,Math.floor((e.len-f)/d+1)),v=i.tint;for(let m=0;m<p;m++){let g=f+m*d;if(g<n||g>r)continue;let x=i.chain[m%i.chain.length],_=_n((e.len-g)/d+.6,0,1),y=g/e.len,M=o(g)/a/(y>.6&&!i.blunt?1-((y-.6)/.4)**1.7*.9:1),b=a*.98*_*M*(1-.32*Math.max(0,(y-.55)/.45)),[A,P,N]=this.dirAt(e,g,d*.36),z=l(g),H=i.wave?Math.max(0,Math.sin(this.time*7-m*1.1))*.16*i.wave*Math.min(1,e.spd/4):0,B=x[0]==="o",X=B?b:0,O=v?zt(v[m%v.length]):null;this.pool(x,420).add(A+h*z,X+u+H*a,P+c*z,b,N,H*.5,0,O?O[0]:1,O?O[1]:1,O?O[2]:1),i.orn&&i.orn[0].each&&this.pool(i.orn[0].id,420).add(A+h*z,X+u,P+c*z,b,N,Math.sin(this.time*14+m*1.7)*.08)}i.smoke&&e.alive&&this.rich!==void 0&&(t.puff=(t.puff||0)-this.dt)<0&&(t.puff=.22,this.fx.puff(e.x+Math.cos(e.dir)*a*.2,a*3.2,e.z+Math.sin(e.dir)*a*.2,a*.5,"#ffffff",.5,1.2))}drawOrn(e,t,i,n,r,a,o,l,h,c,u){for(let d of i.orn){if(d.each)continue;let f=this.pool(d.id,420),p=d.at?d.at.map(m=>m*a):null,v=p?p.length:Math.min(60,Math.floor(e.len*(d.to||.95)/a/d.every));for(let m=0;m<v;m++){let g=p?p[m]:(d.from+m*d.every)*a;if(g<n||g>r||g>e.len*(d.to||.95))continue;let x=o(g),[_,y,M]=this.dirAt(e,g,a*.5),b=l(g);f.add(_+h*b,x*.94+u,y+c*b,x*(d.s||1),M,d.flap?Math.sin(this.time*34)*.3:0)}}}drawFood(e){let t=this.arena,i=this.box,n=this.quad,r=this.time,a=Math.max(1,(this.eye.d/Si.dist/(this.tall||1))**.8);for(let o of e.food){if(o.z<i[1]-1||o.z>i[3]+2)continue;let l=(o.z-n[2])/(n[5]-n[2]),h=n[0]+(n[3]-n[0])*l,c=n[1]+(n[4]-n[1])*l;if(o.x<h-1.6||o.x>c+1.6)continue;let u=_n(o.t*5+(o.kind==="sweet"?.5:0),0,1),d=(o.fall||0)**2*26,f=Math.sin(r*2.6+o.a*9)*.09;if(u<=0)continue;let p,v=1,m=.12+f,g=o.a*6.28;if(o.kind==="power"){let M={magnet:[1,.35,.45],speed:[1,.8,.2],level:[.35,.95,.5]}[o.pw];this.dots.add(o.x,o.z,(1.5+Math.sin(r*5)*.12)*a,r,M[0],M[1],M[2],.95,1,.05),this.dots.add(o.x,o.z,1.7*a,0,M[0],M[1],M[2],.5,8,.04);let b=1.25*a+Math.sin(r*3+o.a*6)*.16+d;o.pw==="magnet"?this.pool("x_magnet",12).add(o.x,b,o.z,.8*u*a,r*1.8,0,.3):this.pool(o.pw==="speed"?"p_speed":"p_level",12).add(o.x,b,o.z,1.25*u*a,r*1.8,0,.3);continue}let x=o.kind==="food"?t.food:o.kind==="big"?t.big:t.sweet;p=x[o.m%x.length],o.kind==="big"&&(g+=r*.5,this.dots.add(o.x,o.z,1.75*a,0,1,.95,.6,.28+.1*Math.sin(r*4),8,.04));let _=o.kind==="big"?1.35:.62,y=Yt.uShade.value;this.dots.add(o.x+.12,o.z-.02,_*a*u*(1-Math.min(.6,d*.04)),0,y.r,y.g,y.b,.42,0,.03),v=a*u*(1+(1-u)*.6),this.pool(p).add(o.x,m+d,o.z,v,g,f*.5)}}frame(e,t,i={}){this.dt=t,this.time+=t,Yt.uTime.value=this.time,this.sim=e;let n=i.focus||e.me,r=this.eye,a=this.wide,o=this.tall=a<1.25?(1.25/a)**.5:1,l=Math.max(fn(e.lv0)*.95,n.r),h=(l/.5)**Si.distPow,c=Si.dist*h*o*(i.zoom||1),u=i.pitch||Si.pitch,d=n.x+Math.cos(n.dir)*Si.ahead*n.r*2,f=n.z+Math.sin(n.dir)*Si.ahead*n.r*2;if(i.look&&(d+=i.look[0],f+=i.look[1]),this.cine){let A=this.cine;A.t+=t;let P=A.t<.5?Zl(A.t/.5):A.t>A.len-.5?Zl(Math.max(0,(A.len-A.t)/.5)):1;d=Jl(d,A.x,P),f=Jl(f,A.z,P),c=Jl(c,c*(A.zoom||1),P),A.t>=A.len&&(this.cine=null)}let p=1-Math.exp(-t*(this.cine?9:Si.follow)),v=1-Math.exp(-t*2.4);this.snap&&(r.x=d,r.z=f,r.d=c,this.snap=!1),r.x+=(d-r.x)*p,r.z+=(f-r.z)*p,r.d+=(c-r.d)*v,r.sh=Math.max(0,r.sh-t*2.6);let m=this.set.shake?r.sh*r.sh*.7*h:0,g=(Math.random()-.5)*m,x=(Math.random()-.5)*m,_=Math.sin(u)*r.d,y=Math.cos(u)*r.d,M=this.cam;M.position.set(r.x+g,_,r.z+y+x),M.lookAt(r.x+g,0,r.z+x),M.near=Math.max(1,_*.3),M.far=_*3+130,M.updateProjectionMatrix(),M.updateMatrixWorld(),this.box=this.seen();for(let A of this.pools.values())A.start();if(this.dots.start(),i.noLead)this.leader=null;else{let A=e.board()[0];this.leader=A&&e.t>1?A:null}let b=Math.floor(n.lv);this.fear=n.me&&e.snakes.some(A=>A.alive&&A!==n&&Math.floor(A.lv)>b&&A.hold<=0&&Math.hypot(A.x-n.x,A.z-n.z)<5+A.r*5);for(let A of this.byId.keys())e.snakes.includes(A)||this.drop(A);for(let A of e.snakes)this.drawSnake(A,t,n);this.drawFood(e),this.rail&&this.drawTrain(),this.fx.step(t,e);for(let A of this.pools.values())A.end();this.dots.end(),this.R.render(this.scene,M)}drawTrain(){let e=this.rail,t=this.time*5.5;for(let i=0;i<5;i++){let[n,r,a]=e.at((t-i*3.9)/e.len);this.pool(i?"t_wagon":"t_train",8).add(n,.05,r,.95,a+Math.PI/2)}}seen(){let e=this.cam,t=new R,i=[1e9,1e9,-1e9,-1e9],n=[];for(let[r,a]of[[-1,-1],[1,-1],[-1,1],[1,1]]){t.set(r,a,.5).unproject(e).sub(e.position);let o=t.y<-.001?-e.position.y/t.y:200,l=e.position.x+t.x*o,h=e.position.z+t.z*o;i[0]=Math.min(i[0],l),i[1]=Math.min(i[1],h),i[2]=Math.max(i[2],l),i[3]=Math.max(i[3],h),n.push([l,h])}return this.quad=[n[2][0],n[3][0],n[2][1],n[0][0],n[1][0],n[0][1]],i}project(e,t,i,n){return wi.set(e,t,i).project(this.cam),n[0]=(wi.x*.5+.5)*this.w,n[1]=(.5-wi.y*.5)*this.h,wi.z<1}ground(e,t){let i=this.cam;wi.set(e/this.w*2-1,1-t/this.h*2,.5).unproject(i).sub(i.position);let n=wi.y<-.001?-i.position.y/wi.y:100;return[i.position.x+wi.x*n,i.position.z+wi.z*n]}shake(e){this.eye.sh=Math.min(1,this.eye.sh+e)}},wi=new R;var Us=[0,0],Ds=class{constructor(e=.8,t=1){this.k=e,this.next=0,this.rand=Cs(t)}step(e,t){let i=e.me;if(this.next-=t,!i.alive||this.next>0)return;this.next=.1+(1-this.k)*.35,this.k<.5&&this.rand()<.25-this.k*.4&&(this.blind=e.t+1.2);let n=this.blind>e.t,r=Math.floor(i.lv),a=14+i.r*9;i.dash=!1;let o=0,l=0,h=0,c=null,u=0;for(let p of e.snakes){if(p===i||!p.alive||p.hold>0&&!p.boss)continue;let v=p.x-i.x,m=p.z-i.z,g=Math.hypot(v,m),x=Math.floor(p.lv);if(x>=r&&i.safe<.4){let _=5+p.r*5+(p.boss?5:0);if(g<_&&x>r){let y=(_-g)/_;o-=v/g*y,l-=m/g*y,h=Math.max(h,y)}}else if(p.safe<.5&&x<r){let _=p.x+Math.cos(p.dir)*p.spd*.4,y=p.z+Math.sin(p.dir)*p.spd*.4,M=Math.hypot(_-i.x,y-i.z);for(let A of[.3,.6,.9]){p.at(p.len*A,Us);let P=Math.hypot(Us[0]-i.x,Us[1]-i.z);P<M&&(M=P,_=Us[0],y=Us[1])}if(M>a*1.6&&!p.boss)continue;let b=((p.boss?99999:x)+3)/(M+4+Math.abs(Ot(Math.atan2(y-i.z,_-i.x)-i.dir))*2);b>u&&(u=b,c={x:_,z:y,d:M})}}let d;if(h>.12&&!n)d=Math.atan2(l,o),i.dash=h>.45;else{let p=null,v=0;for(let m of e.food){let g=m.x-i.x,x=m.z-i.z,_=Math.hypot(g,x);if(_>a*1.3||m.fall>.4)continue;let y=Math.abs(Ot(Math.atan2(x,g)-i.dir));if(_<i.r*5&&y>1.2)continue;let M=(m.kind==="power"?e.unit*10+r*.1:m.val)/(_+2+y*3);M>v&&(v=M,p=m)}c&&u*.42>v*1.1?(d=Math.atan2(c.z-i.z,c.x-i.x),i.dash=this.k>.4&&c.d<9+i.r*3&&i.energy>.5):p?d=Math.atan2(p.z-i.z,p.x-i.x):d=Math.atan2(-i.z,-i.x)+.6}let f=i.want;e.steer(i,d+(this.rand()-.5)*(1-this.k)*1.2),Number.isFinite(i.want)||(i.want=f)}};var oa=class{constructor(e){this.g=e,this.keys=new Set,this.mode="mouse",this.mx=innerWidth/2,this.my=innerHeight/2-90,this.press=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.stick=null,this.dashT=!1,this.el=document.getElementById("stick"),this.knob=document.getElementById("knob");let t=document.getElementById("dashb");this.touch&&this.setTouch(),addEventListener("keydown",n=>{if(/INPUT|SELECT/.test(n.target.tagName)&&n.target.type!=="range")return;let r=n.code;["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(r)&&e.playing&&n.preventDefault(),!n.repeat&&(this.keys.add(r),/^(Arrow|Key[WASD]$)/.test(r)&&(this.mode="keys"),e.key(r,n))}),addEventListener("keyup",n=>this.keys.delete(n.code)),addEventListener("blur",()=>{this.keys.clear(),this.press=!1}),addEventListener("pointermove",n=>{if(n.pointerType==="touch")return this.move(n);Math.hypot(n.clientX-this.mx,n.clientY-this.my)>3&&(this.mode="mouse"),this.mx=n.clientX,this.my=n.clientY,this.touch&&n.pointerType==="mouse"&&(this.touch=!1,document.body.classList.remove("touch"))}),addEventListener("pointerdown",n=>{if(e.wake(),!(!e.playing||n.target.closest&&n.target.closest("button,.panel,#ui")))if(n.pointerType==="touch"){if(this.touch||this.setTouch(),this.stick){this.dashT=n.pointerId;return}this.stick={id:n.pointerId,x:n.clientX,y:n.clientY,dx:0,dy:0},this.mode="touch",this.show()}else n.button===0&&(this.press=!0)});let i=n=>{this.stick&&n.pointerId===this.stick.id&&(this.stick=null,this.el.classList.remove("held"),this.el.style.left=this.el.style.top="",this.knob.style.transform=""),this.dashT===n.pointerId&&(this.dashT=!1),n.pointerType!=="touch"&&(this.press=!1)};addEventListener("pointerup",i),addEventListener("pointercancel",i),t.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),this.dashT=n.pointerId,e.wake()}),addEventListener("contextmenu",n=>n.preventDefault()),addEventListener("gesturestart",n=>n.preventDefault())}setTouch(){this.touch=!0,this.mode="touch",document.body.classList.add("touch")}show(){let e=this.stick;this.el.classList.add("held"),this.el.style.left=e.x+"px",this.el.style.top=e.y+"px"}move(e){let t=this.stick;if(!t||e.pointerId!==t.id)return;let i=e.clientX-t.x,n=e.clientY-t.y,r=Math.hypot(i,n),a=52;r>a&&(t.x+=i/r*(r-a),t.y+=n/r*(r-a),i*=a/r,n*=a/r,this.show()),t.dx=i,t.dy=n,this.knob.style.transform=`translate(calc(-50% + ${i}px), calc(-50% + ${n}px))`}read(e,t){let i=null,n=this.keys.has("Space")||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.press||this.dashT!==!1,r=this.keys,a=(r.has("KeyD")||r.has("ArrowRight")?1:0)-(r.has("KeyA")||r.has("ArrowLeft")?1:0),o=(r.has("KeyS")||r.has("ArrowDown")?1:0)-(r.has("KeyW")||r.has("ArrowUp")?1:0),l=navigator.getGamepads?navigator.getGamepads():[];for(let h of l)if(h){let c=h.axes[0]||0,u=h.axes[1]||0;Math.hypot(c,u)>.35&&(i=Math.atan2(u,c),this.mode="pad"),[0,1,2,3,5,7].some(d=>h.buttons[d]&&h.buttons[d].pressed)&&(n=!0)}if(a||o)i=Math.atan2(o,a);else if(this.mode==="mouse"&&i===null){let[h,c]=t.ground(this.mx,this.my),u=h-e.x,d=c-e.z;Math.hypot(u,d)>e.r*1.2&&(i=Math.atan2(d,u))}else this.mode==="touch"&&this.stick&&Math.hypot(this.stick.dx,this.stick.dy)>9&&(i=Math.atan2(this.stick.dy,this.stick.dx));return{dir:i,dash:n}}};var Rf="crunch0 crunch1 crunch2 crunch3 crunch4 note gulp slurp burp splat0 splat1 chomp coin power magnet speed level tier roar rumble bossbite bossdown bump knock dash down revive win lose tick go click open close toggle nope buy unlock equip star count spawn cheer hurt l_dash l_heart".split(" "),fu=[0,2,4,7,9,12,14,16,19,21,24,26,28],la=class{constructor(e){this.set=e,this.buf={},this.loops={},this.ctx=null,this.want=null,this.cur=null,this.played={},this.last={}}async unlock(){if(this.ctx){this.ctx.state==="suspended"&&!document.hidden&&!this.held&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.sfx=this.ctx.createGain(),this.mus=this.ctx.createGain();let t=this.ctx.createDynamicsCompressor();t.threshold.value=-16,this.sfx.connect(t),this.mus.connect(t),t.connect(this.ctx.destination),this.volumes();for(let i of Rf)Is("sounds/"+i+".mp3").then(n=>this.ctx.decodeAudioData(n)).then(n=>{this.buf[i]=n}).catch(()=>{});this.want&&this.music(this.want,!0)}volumes(){this.ctx&&(this.sfx.gain.value=this.set.sound*1.15,this.mus.gain.setTargetAtTime(this.set.music*.5*(this.duck||1),this.ctx.currentTime,.12))}play(e,t=1,i=1,n=0,r=0){this.played[e]=(this.played[e]||0)+1;let a=this.buf[e];if(!a||!this.set.sound||this.ctx.state!=="running")return;let o=this.ctx.currentTime;if(r&&o-(this.last[e]||-9)<r)return;this.last[e]=o;let l=this.ctx.createBufferSource(),h=this.ctx.createGain();if(l.buffer=a,l.playbackRate.value=i,h.gain.value=t,l.connect(h),n&&this.ctx.createStereoPanner){let c=this.ctx.createStereoPanner();c.pan.value=Math.max(-.8,Math.min(.8,n)),h.connect(c),c.connect(this.sfx)}else h.connect(this.sfx);l.start()}crunch(e,t){this.k=((this.k||0)+1+Math.floor(Math.random()*3))%5,this.play("crunch"+this.k,t?.9:.55,(t?.82:1.04)+Math.random()*.14,0,.05);let i=Math.min(fu.length-1,Math.floor((e-1)/2));this.play("note",.34+Math.min(.2,e*.01),2**(fu[i]/12),0,.05)}loop(e,t,i=1){let n=this.loops[e];if(!n){if(t<=0||!this.buf[e]||!this.ctx)return;let r=this.ctx.createBufferSource(),a=this.ctx.createGain();r.buffer=this.buf[e],r.loop=!0,r.loopStart=.03,r.loopEnd=r.buffer.duration-.03,a.gain.value=0,r.connect(a),a.connect(this.sfx),r.start(),n=this.loops[e]={s:r,g:a}}n.g.gain.setTargetAtTime(t,this.ctx.currentTime,.06),n.s.playbackRate.value=i}hush(){for(let e in this.loops)this.loops[e].g.gain.setTargetAtTime(0,this.ctx.currentTime,.05)}async music(e,t){if(!(this.want===e&&!t)&&(this.want=e,!!this.ctx)){try{let i=this.buf["m_"+e]||(this.buf["m_"+e]=await this.ctx.decodeAudioData(await Is("music/"+e+".mp3")));if(this.want!==e)return;let n=this.ctx.currentTime;if(this.cur){let o=this.cur;o.g.gain.setTargetAtTime(0,n,.25),o.s.stop(n+1.4)}let r=this.ctx.createBufferSource(),a=this.ctx.createGain();r.buffer=i,r.loop=!0,r.loopStart=.03,r.loopEnd=i.duration-.04,a.gain.value=0,a.gain.setTargetAtTime(1,n,.4),r.connect(a),a.connect(this.mus),r.start(),this.cur={s:r,g:a}}catch{return}for(let i in this.buf)i.startsWith("m_")&&i!=="m_"+e&&delete this.buf[i]}}pause(e){this.held=e,this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}};var Cf={skins:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',arenas:'<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',tower:'<path d="M10 5V3"/><path d="M14 5V3"/><path d="M15 21v-3a3 3 0 0 0-6 0v3"/><path d="M18 3v8"/><path d="M18 5H6"/><path d="M22 11H2"/><path d="M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9"/><path d="M6 3v8"/>',sound:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',soundoff:'<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"/><path d="m16.5 14.5 5-5"/><path d="m16.5 9.5 5 5"/>',gear:'<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/>',full:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',size:'<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M14 15H9v-5"/><path d="M16 3h5v5"/><path d="M21 3 9 15"/>',speed:'<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',coins:'<path d="M13.744 17.736a6 6 0 1 1-7.48-7.48"/><path d="M15 6h1v4"/><path d="m6.134 14.768.866-.5 2 3.464"/><circle cx="16" cy="8" r="6"/>',magnet:'<path d="m12 15 4 4"/><path d="M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z"/><path d="m5 8 4 4"/>',bolt:'<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',flag:'<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',play:'<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',left:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',lock:'<circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>',unlock:'<circle cx="12" cy="16" r="1"/><rect width="18" height="12" x="3" y="10" rx="2"/><path d="M7 10V7a5 5 0 0 1 9.33-2.5"/>',crown:'<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',right:'<path d="m9 18 6-6-6-6"/>',check:'<path d="M20 6 9 17l-5-5"/>',music:'<path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"/><circle cx="18" cy="16" r="3"/><circle cx="6" cy="19" r="3"/>',screen:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',shake:'<path d="m2 8 2 2-2 2 2 2-2 2"/><path d="m22 8-2 2 2 2-2 2 2 2"/><rect x="8" y="5" width="8" height="14" rx="2"/>',tags:'<path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z"/><path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193"/><circle cx="10.5" cy="6.5" r=".5" fill="currentColor"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"/><path d="M12 17h.01"/>',bin:'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',reset:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',exit:'<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',pause:'<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',eat:'<path d="M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3"/><path d="M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3"/><path d="M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12"/><path d="M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',move:'<path d="M12 2v20"/><path d="m15 19-3 3-3-3"/><path d="m19 9 3 3-3 3"/><path d="M2 12h20"/><path d="m5 9-3 3 3 3"/><path d="m9 5 3-3 3 3"/>',warn:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',trophy:'<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"/><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"/><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/>',level:'<path d="m17 11-5-5-5 5"/><path d="m17 18-5-5-5 5"/>',cross:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'},Pf='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ffdc52" d="M12 1.2 21.6 6.6V17.4L12 22.8 2.4 17.4V6.6Z"/><path fill="#ffc02b" d="M7.6 7.4h8.8v9.2H7.6z"/><path fill="#ffce3d" d="M12 1.2 21.6 6.6 16.4 7.4H7.6L2.4 6.6Z" opacity=".55"/></svg>',ye=(s,e="")=>`<i class="ic ${s==="coin"?"coin ":""}${e}">${s==="coin"?Pf:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Cf[s]||""}</svg>`}</i>`,mu=()=>document.querySelectorAll("[data-i]").forEach(s=>{s.firstChild||(s.innerHTML=ye(s.dataset.i).replace(/^<i[^>]*>|<\/i>$/g,""))});var Ze=s=>document.getElementById(s),gu=s=>(s=Math.max(0,Math.ceil(s)),`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`),je=s=>Math.floor(s).toLocaleString("en-GB"),If=s=>s<1e5?je(s):s<1e6?Math.floor(s/1e3)+"k":Math.floor(s/1e5)/10+"m",xu=s=>s+(s%100>10&&s%100<14?"th":["th","st","nd","rd"][s%10]||"th"),Ns=(s,e="")=>`<img src="${Ls("ui/"+s+".webp")}" alt="${e}" draggable="false">`,Lf=()=>`<img class="logo" src="${Ls("ui/logo.webp")}" alt="Snake Arena" draggable="false">`,Uf={size:"size",speed:"speed",coins:"coins"},Df={magnet:"magnet",speed:"bolt",level:"flag"},Nf={magnet:"magnet",speed:"bolt",level:"level"},ha=class{constructor(e){this.g=e,this.el=Ze("ui"),this.name="",this.sel={skin:"sprout",tab:"common",arena:0,stage:0,floor:0},this.lab=[],this.fl=[],this.cache={},document.addEventListener("click",t=>{let i=t.target.closest("[data-act]");!i||i.disabled||e.act(i.dataset.act,i.dataset.v,i)}),document.addEventListener("input",t=>{t.target.dataset.set&&(e.act("set",t.target.dataset.set,t.target),t.target.style.setProperty("--v",t.target.value),t.target.nextElementSibling.textContent=Math.round(t.target.value*100)+"%")});for(let t=0;t<16;t++){let i=document.createElement("div");i.className="lab",i.innerHTML="<b></b><span></span>",i.style.display="none",Ze("labels").appendChild(i),this.lab.push({d:i,b:i.firstChild,s:i.lastChild,on:!1})}}get panel(){return this.el.firstElementChild}show(e,t){this.name=e,this.data=t,this.el.innerHTML=e?this[e](t):"",this.fit()}refresh(){if(!this.name)return;let e=this.el.querySelector(".body"),t=e?e.scrollTop:0;this.el.innerHTML=this[this.name](this.data);let i=this.el.querySelector(".body");i&&(i.scrollTop=t),this.el.firstElementChild.classList.add("still"),this.fit()}fit(){document.body.dataset.screen=this.name||(this.g.playing?"play":""),this.roomForLogo()}roomForLogo(){let e=this.el.querySelector(".brand");if(!e||(e.style.width=e.style.left="",innerWidth<=innerHeight))return;let t=10,i=this.el.querySelector("nav").getBoundingClientRect().right+t,n=this.el.querySelector(".topr").getBoundingClientRect().left-t,r=e.getBoundingClientRect(),a=Math.min(r.width,n-i);r.right<=n&&r.left>=i||(e.style.width=a+"px",e.style.left=Math.max(i+a/2,Math.min(n-a/2,innerWidth/2))+"px")}coins(){return`<span class="purse">${ye("coin")}<b id="purse">${If(this.g.save.coins)}</b></span>`}head(e,t="home"){return`<header><button class="rb" data-act="${t}" aria-label="Back">${ye("left")}</button><h2>${e}</h2>${this.coins()}</header>`}title(){let e=this.g,t=e.save,i=e.nextStage(),n=Wi[Math.floor(i/ft)],r=t.stage>=Jt.length,a=ea.map(l=>{let h=t.up[l.id],c=h>=l.max,u=ta(l,h);return`<button class="up ${c?"max":t.coins<u?"poor":""}" data-act="upgrade" data-v="${l.id}"><span class="cost">${c?"Max":ye("coin")+je(u)}</span>${ye(Uf[l.id],"k")}<b>${l.name}</b><small>${l.text(h)}</small></button>`}).join(""),o=ia.map(l=>{let h=e.packs[l.id];return`<button class="pk ${h?"on":t.coins<l.price?"poor":""}" data-act="pack" data-v="${l.id}" aria-pressed="${!!h}"><span class="cost">${h?ye("check")+"On":ye("coin")+l.price}</span>${ye(Df[l.id],"k")}<b>${l.name}</b><small>${l.text}</small></button>`}).join("");return`<div class="scr" id="title"><div class="card brand">${Lf()}</div>
      <div class="topr card">${this.coins()}<button class="rb" data-act="mute" aria-label="Sound on or off">${ye(t.set.sound||t.set.music?"sound":"soundoff")}</button><button class="rb" data-act="settings" aria-label="Settings">${ye("gear")}</button><button class="rb" data-act="full" aria-label="Full screen">${ye("full")}</button></div>
      <nav class="card"><button class="nb" data-act="skins">${ye("skins")}<b>Skins</b></button><button class="nb" data-act="arenas">${ye("arenas")}<b>Arenas</b></button><button class="nb" data-act="tower">${ye("tower")}<b>Tower</b></button></nav>
      <div class="low card"><div class="grp"><h4>Upgrades</h4><div class="r3">${a}</div></div><button class="btn go playb" data-act="play"><span class="pl">${ye("play")}Play</span><small>${r?"Free play":`Stage ${i+1}`} \xB7 ${n.name}</small></button><div class="grp"><h4>Round boosts</h4><div class="r3">${o}</div></div></div></div>`}skins(){let e=this.g.save,t=this.sel,i=Ct[t.skin],n=e.owned.includes(i.id),r=e.skin===i.id,a=Jn[i.rar],o=Object.keys(Jn).map(c=>`<button class="tab ${t.tab===c?"on":""}" data-act="tab" data-v="${c}">${Jn[c].name}</button>`).join(""),l=c=>{let u=e.owned.includes(c.id),d=e.skin===c.id;return`<button class="sk ${c.id===i.id?"sel":""} ${d?"cur":""} ${u?"own":""}" data-act="pick" data-v="${c.id}" aria-label="${c.name}">${Ns("k_"+c.id)}<b>${c.name}</b><span class="cost">${d?"Equipped":u?"Owned":ye("coin")+je(c.price)}</span></button>`},h=Object.keys(Jn).map(c=>`<h4 id="r_${c}">${Jn[c].name}</h4><div class="grid3">${mn.filter(u=>u.rar===c).map(l).join("")}</div>`).join("");return`<div class="scr side" id="skins"><div class="skview"><div class="plate card"><h4>${a.name}</h4><div class="pr"><h3>${i.name}</h3>${r?`<span class="eq">${ye("check")}Equipped</span>`:n?'<button class="btn go small" data-act="wear">Equip</button>':`<button class="btn go small ${e.coins<i.price?"poor":""}" data-act="buyskin">${ye("coin")}${je(i.price)}</button>`}</div><p>${i.line}</p></div></div>
      <div class="panel card">${this.head(`Skins <small>${e.owned.length} / ${mn.length}</small>`)}<div class="tabs">${o}</div><div class="body">${h}</div></div></div>`}arenas(){let e=this.g,t=e.save,i=this.sel,n=Wi[i.arena],r=c=>t.all||t.stage>=c,a=i.arena*ft+i.stage,o=t.stars[a]||0,l=Wi.map((c,u)=>{let d=!r(u*ft),f=0;for(let p=0;p<ft;p++)for(let v of[1,2,4])(t.stars[u*ft+p]||0)&v&&f++;return`<button class="ac ${u===i.arena?"sel":""} ${d?"lk":""}" data-act="arena" data-v="${u}">${Ns("a_"+c.id)}<b>${c.name}</b><small>${d?ye("lock")+"Beat stage "+u*ft:ye("star")+`${f} / ${ft*3} stars`}</small></button>`}).join(""),h=Array.from({length:ft},(c,u)=>{let d=i.arena*ft+u,f=r(d);return`<button class="stg ${u===i.stage?"sel":""}" data-act="stage" data-v="${u}" ${f?"":"disabled"}><b>Stage ${d+1}</b><small>${ye(t.stage>d?"check":"crown")}Lv ${je(Jt[d])}</small></button>`}).join("");return`<div class="scr center" id="arenas"><div class="panel card wide">${this.head("Arenas")}<div class="body"><div class="grid4">${l}</div></div><div class="pick"><div class="stgs">${h}</div><div class="goals">${[[1,`Beat ${n.boss}`],[2,"Top the board"],[4,"Never get swallowed"]].map(([c,u])=>`<span class="${o&c?"on":""}">${ye("star")}${u}</span>`).join("")}</div><button class="btn go" data-act="go" ${r(a)?"":"disabled"}>${r(a)?ye("play")+`Play stage ${a+1}`:ye("lock")+"Locked"}</button></div></div></div>`}tower(){let e=this.g.save,t=this.sel,i=t.floor,n=Kt[i],r=e.all||i<=e.tower,a=i<e.tower,o=Kt.map((l,h)=>`<button class="fl ${h===i?"sel":""} ${h<e.tower?"done":""} ${h>e.tower&&!e.all?"lk":""}" data-act="floor" data-v="${h}"><b>${h+1}</b>${Ns("a_"+l.arena)}<span>${l.text}</span>${ye(h<e.tower?"check":h>e.tower&&!e.all?"lock":"right")}</button>`).reverse().join("");return`<div class="scr center" id="tower"><div class="panel card wide">${this.head("Challenge Tower")}<div class="cols"><div class="body"><div class="fls">${o}</div></div><div class="det">${Ns("a_"+n.arena)}<h3>Floor ${i+1}</h3><p>${n.text}</p><div class="meta">${ye("clock")}<span>${n.kind==="bossrush"?"Boss fight":gu(n.time)}</span><s>\xB7</s><span>Start at Lv ${n.level}</span></div><div class="rw"><span>Reward${i===Kt.length-1?" and Goldie":""}</span>${a?`<b class="got">${ye("check")}Claimed</b>`:`<b>${ye("coin")}${je(na(i))}</b>`}</div><button class="btn go" data-act="climb" ${r?"":"disabled"}>${r?ye("play")+(a?"Play again":"Start"):ye("lock")+"Locked"}</button></div></div></div></div>`}settings(e){let t=this.g.save.set,i=(r,a,o)=>`<label class="sl">${ye(o)}<span>${a}</span><input type="range" min="0" max="1" step="0.05" value="${t[r]}" style="--v:${t[r]}" data-set="${r}" aria-label="${a}"><b>${Math.round(t[r]*100)}%</b></label>`,n=(r,a,o)=>`<button class="tg ${t[r]?"on":""}" data-act="flip" data-v="${r}" aria-pressed="${t[r]}">${ye(o)}<span>${a}</span><i class="sw"></i></button>`;return`<div class="scr center" id="settings"><div class="panel card narrow">${this.head("Settings",e==="pause"?"backpause":"home")}<div class="body">${i("sound","Sound","sound")}${i("music","Music","music")}
      <div class="seg">${ye("screen")}<span>Graphics</span><div>${[["auto","Auto"],["light","Light"],["full","Full"]].map(([r,a])=>`<button class="${t.gfx===r?"on":""}" data-act="gfx" data-v="${r}">${a}</button>`).join("")}</div></div>${n("shake","Screen shake","shake")}${n("names","Names above snakes","tags")}
      ${e==="pause"?"":`<div class="row"><button class="btn small" data-act="help">${ye("help")}How to play</button><button class="btn small red" data-act="wipe">${ye("bin")}${this.sure?"Tap to confirm":"Reset progress"}</button></div>`}</div></div></div>`}help(){let e=this.g.input.touch,t=(i,n,r,a="")=>`<div class="hp"><span class="${a}">${ye(i)}</span><div><b>${n}</b><p>${r}</p></div></div>`;return`<div class="scr center" id="help"><div class="panel card narrow">${this.head("How to play","settings")}<div class="body">${t("move","Steer",e?"Drag anywhere on the screen.":"Point with the mouse, or use W A S D or the arrow keys.")}${t("bolt","Dash",e?"Hold the dash button. It fills up again by itself.":"Hold the mouse button, Space or Shift. It fills up again by itself.")}${t("level","Grow","Every bite adds to your level. Swallow snakes with a lower number for a big jump.")}${t("warn","Keep clear","The other snakes are computer players. One with a higher number, shown in red, can swallow you.","r")}${t("crown","Beat the boss","The boss drops in when the clock runs out. Get past its level, then bite it three times.","y")}${t("magnet","Pick-ups","Magnet pulls food in, lightning makes you quick, the green arrow adds levels.")}</div></div></div>`}pausem(){return`<div class="scr center dim" id="pausem"><div class="panel card tiny"><h2>Paused</h2><button class="btn go" data-act="resume">${ye("play")}Resume</button><button class="btn" data-act="restart">${ye("reset")}Restart</button><button class="btn" data-act="settingsp">${ye("gear")}Settings</button><button class="btn link" data-act="quit">${ye("exit")}Leave round</button></div></div>`}down(e){return`<div class="scr center dim" id="down"><div class="panel card tiny"><h2>Swallowed!</h2><p class="by">${Ns("k_"+e.skin)}<span><small>By</small><b>${e.name}</b><small>Lv ${je(e.lv)}</small></span></p><button class="btn go big" data-act="revive"><span class="cd" id="cd"></span><span class="ct">Carry on<small>Keep Lv ${je(e.me)}. Once a round</small></span></button><button class="btn link" data-act="giveup">Finish round</button></div></div>`}results(e){let t=e.board.map(n=>`<li class="${n.me?"me":""}"><i>${n.n}</i><span>${n.name}</span><b>${je(n.lv)}</b></li>`).join(""),i=e.goals?`<div class="goals big">${e.goals.map(([n,r],a)=>`<span class="${r?"on":""}" style="--i:${a}">${ye("star")}${n}</span>`).join("")}</div>`:"";return`<div class="scr center ${e.won?"won":"lost"}" id="results"><div class="panel card res"><h2>${e.title}</h2><p class="sub">${e.sub}</p>${i}<div class="rc"><ol class="rb2">${t}</ol><div class="nums"><div><small>Best level</small>${e.newBest?"<em>New best</em>":""}<b data-n="${e.lv}">0</b></div><div><small>Snakes swallowed</small><b data-n="${e.kills}">0</b></div><div class="c"><small>Coins</small><b>${ye("coin")}<span data-n="${e.coins}">0</span></b></div></div></div>
      ${e.tip?`<p class="tip">${e.tip}</p>`:""}<div class="row">${e.won&&e.next!==void 0?`<button class="btn go" data-act="next">${ye("play")}${e.nextText}</button><button class="btn" data-act="restart">${ye("reset")}Again</button>`:`<button class="btn go" data-act="restart">${ye("reset")}Try again</button>`}<button class="btn" data-act="${e.tower?"tower":"home"}">${ye(e.tower?"tower":"home")}${e.tower?"Tower":"Home"}</button></div></div></div>`}countUp(){let e=performance.now(),t=[...this.el.querySelectorAll("[data-n]")],i=()=>{let n=Math.min(1,(performance.now()-e)/900),r=1-(1-n)**3;for(let a of t)a.textContent=je(+a.dataset.n*r);n<1&&this.name==="results"&&requestAnimationFrame(i)};i()}set(e,t,i){return this.cache[e]===t?!1:(this.cache[e]=t,i(t),!0)}hud(e,t,i){let n=e.me,r=Math.floor(n.lv),a=Math.ceil(e.left);if(this.set("t",a,()=>{Ze("clock").lastChild.textContent=gu(a),Ze("clock").classList.toggle("hot",a<=10||e.phase==="boss")}),this.set("k",n.kills,h=>{Ze("kills").lastChild.textContent="\xD7"+h,vu(Ze("kills"))}),this.set("c",i.coins,h=>{Ze("gold").lastChild.textContent=je(h),vu(Ze("gold"))}),this.set("g",i.goal,h=>{Ze("gname").textContent=h}),this.set("gl",i.now,h=>{Ze("glv").textContent=h}),this.set("gp",Math.round(Math.min(1,i.frac)*200),h=>{Ze("goal").style.setProperty("--p",h/200),Ze("goal").classList.toggle("full",h>=200)}),this.set("b",i.boss,h=>{Ze("bossp").style.display=h?"":"none",Ze("bossp").lastChild.textContent="Lv "+je(h)}),this.bt=(this.bt||0)-1,this.bt<=0){this.bt=12;let h=e.board(),c=h.indexOf(n),u=h.slice(0,3).map((f,p)=>[p+1,f]);c>2?u.push([c+1,n]):h[3]&&u.push([4,h[3]]);let d=u.map(([f,p])=>`<li class="${p.me?"me":""}"><i>${f}</i><span>${p.name}</span><b>${je(p.lv)}</b></li>`).join("");this.set("bd",d,f=>{Ze("board").innerHTML=f})}let o=[["magnet",n.magnet,9],["speed",n.speed,7]].filter(h=>h[1]>0);this.set("pw",o.map(h=>h[0]+Math.ceil(h[1]*5)).join(),()=>{Ze("pows").innerHTML=o.map(h=>`<span style="--p:${Math.min(1,h[1]/h[2])}">${ye(Nf[h[0]])}</span>`).join("")});let l=Math.round(n.energy*100);this.set("e",l,()=>{Ze("dash").style.setProperty("--p",l/100),Ze("dash").classList.toggle("show",l<100),Ze("dring").style.strokeDashoffset=276.5*(1-l/100)})}reset(){this.cache={},this.bt=0,Ze("float").innerHTML="",this.fl.length=0,this.hint(""),Ze("arrow").style.display="none"}covered(e,t){return t<this.top+34||e<96&&t<this.top+90||e>this.bx-40&&t<this.by+40}labels(e,t,i){if(i&&(this.zone=(this.zone||0)+1)%60===1){let r=document.querySelector("#gold").getBoundingClientRect(),a=Ze("board").getBoundingClientRect();this.top=r.bottom,this.bx=a.left,this.by=a.bottom}let n=0;if(i){let r=Math.floor(e.me.lv),a=[0,0];for(let o of e.snakes){if(!o.alive||n>=this.lab.length)continue;let l=t.byId.get(o);if(!l||!l.seen||o.hold>1.5&&o.boss||!t.project(o.x,o.r*(o.boss?4.3:t.leader===o?4.4:3.1),o.z,a)||a[0]<-60||a[0]>t.w+60||a[1]<-30||a[1]>t.h+50||!o.me&&this.covered(a[0],a[1]))continue;let h=this.lab[n++],c=Math.floor(o.lv),u=o.me?"me":o.boss?"boss":c>r?"big":c<r?"small":"same";h.on||(h.d.style.display="",h.on=!0),h.n!==c&&(h.b.textContent="Lv "+je(c),h.n=c),h.t!==o.name&&(h.s.textContent=o.name,h.t=o.name),h.k!==u&&(h.d.className="lab "+u,h.k=u);let d=Math.round(Math.min(1.35,Math.max(.86,o.r/(t.eye.d/21/t.tall)*1.55))*50)/50;h.d.style.transform=`translate(${a[0].toFixed(1)}px, ${a[1].toFixed(1)}px) translate(-50%, -100%) scale(${d})`}}for(;n<this.lab.length;n++){let r=this.lab[n];r.on&&(r.d.style.display="none",r.on=!1)}}arrow(e,t){let i=e.boss,n=Ze("arrow");if(!i||!i.alive||e.phase!=="boss"){this.set("ar",0,()=>{n.style.display="none"});return}let r=[0,0];t.project(i.x,1,i.z,r);let a=t.w,o=t.h,l=70;if(r[0]>l&&r[0]<a-l&&r[1]>l&&r[1]<o-l){this.set("ar",0,()=>{n.style.display="none"});return}this.set("ar",1,()=>{n.style.display=""});let h=i.x-e.me.x,c=i.z-e.me.z,u=Math.atan2(c,h),d=Math.min((a/2-l)/Math.max(.001,Math.abs(Math.cos(u))),(o/2-l-30)/Math.max(.001,Math.abs(Math.sin(u))));n.style.transform=`translate(${a/2+Math.cos(u)*d}px, ${o/2+20+Math.sin(u)*d}px)`,n.style.setProperty("--a",u+"rad")}pop(e,t,i,n=""){let r=Ze("float");r.children.length>9&&r.firstChild.remove();let a=document.createElement("div");a.className="fl1 "+n,a.textContent=e,a.style.left=t+"px",a.style.top=i+"px",r.appendChild(a),setTimeout(()=>a.remove(),950)}big(e,t="",i=""){let n=Ze("big");n.className="",n.offsetWidth,n.innerHTML=`${e}${t?`<small>${t}</small>`:""}`,n.className="on "+i}hint(e){this.set("h",e,()=>{let t=Ze("hint");e&&(t.innerHTML=`${ye("info")}<span>${e}</span>`),t.classList.toggle("on",!!e)})}tip(e,t){let i=this.el.querySelector(".toast");i&&i.remove(),i=document.createElement("div"),i.className="toast "+(t?"bad":""),i.innerHTML=`${ye(t?"info":"check")}<span>${e}</span>`,this.el.appendChild(i),setTimeout(()=>i.remove(),1700)}},vu=s=>{s.classList.remove("bump"),s.offsetWidth,s.classList.add("bump")};var Ql="snake-arena-stage1",_u=()=>({v:1,coins:0,owned:["sprout"],skin:"sprout",up:{size:0,speed:0,coins:0},stage:0,last:0,stars:{},best:{},tower:0,seen:{},stats:{rounds:0,snakes:0,food:0,bosses:0,top:0},all:!1,set:{sound:.8,music:.5,gfx:"auto",shake:!0,names:!0}}),eh=null,yu=(s,e)=>{if(Array.isArray(s))return Array.isArray(e)?e:s;if(s&&typeof s=="object"){if(!e||typeof e!="object"||Array.isArray(e))return s;let t={...e};for(let i in s)t[i]=yu(s[i],e[i]);return t}return typeof e==typeof s&&!(typeof s=="number"&&!Number.isFinite(e))?e:s};function Mu(){let s=null;try{s=JSON.parse(localStorage.getItem(Ql))}catch{s=eh}let e=_u();return!s||typeof s!="object"||s.v!==1?e:yu(e,s)}function bu(s){eh=JSON.parse(JSON.stringify(s));try{return localStorage.setItem(Ql,JSON.stringify(s)),!0}catch{return!1}}function Su(){eh=null;try{localStorage.removeItem(Ql)}catch{}return _u()}var ei=s=>document.getElementById(s),wu=mn.map(s=>s.id),th=class{constructor(){this.save=Mu(),this.playing=!1,this.paused=!1,this.packs={},this.ui=new ha(this),this.audio=new la(this.save.set),this.input=new oa(this),this.view=new aa(ei("view"),this.save.set),this.slow=1,this.acc=0,this.ft=[],this.fps=60,addEventListener("resize",()=>{this.view.resize(),this.ui.roomForLogo()}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.playing&&!this.paused&&this.sim.phase!=="over"&&this.sim.phase!=="down"&&this.pause(),this.audio.pause(!0)):this.audio.pause(!1)})}async start(){let e=o=>{ei("lbar").style.width=ei("lpc").textContent=Math.round(o*100)+"%"};mu(),e(.05);let[t,i,n,r]=await Promise.all(["kit","heads","kitlo","headslo"].map(o=>pu("data/"+o)));e(.3),await this.view.load(t,n,i,r,o=>e(.3+o*.5)),await Promise.all(['400 20px "Lilita One"',"500 16px Inter","600 16px Inter","700 16px Inter"].map(o=>document.fonts.load(o))).catch(()=>{}),this.home(),this.view.snap=!0,this.tick(.016),e(1),ei("load").classList.add("gone"),setTimeout(()=>ei("load").remove(),500),this.last=performance.now(),this.ready=!0;let a=o=>{requestAnimationFrame(a);let l=Math.min(.1,(o-this.last)/1e3);this.last=o,!(l<=0)&&(this.pace(l),this.hold||this.tick(l))};requestAnimationFrame(a)}store(){bu(this.save)}wake(){this.audio.unlock()}pace(e){let t=this.ft;if(t.push(e),t.length<70)return;t.sort((h,c)=>h-c);let i=t[35],n=t[60];t.length=0,this.fps=1/i;let r=this.view;if(this.fixed)return;let a=r.res,o=r.light?.62:.45,l=r.light?r.soft?1.25:1.6:1;i>.026&&a>o?(this.top=a,a=Math.max(o,a*.86),this.calm=0):i<.0185&&n<.026&&(this.calm=(this.calm||0)+1,this.calm>=3&&a<l&&a*1.08<(this.top||9)&&(a=Math.min(l,a*1.08),this.calm=0)),a!==r.res&&(r.res=a,r.resize())}nextStage(){return Math.min(this.pickStage??this.save.stage,Jt.length-1)}arenaOf(e){return Wi[Math.floor(e/ft)]}home(){this.playing=!1,this.paused=!1,this.mode="menu",document.body.classList.remove("playing","danger"),ei("hud").classList.add("off"),this.demo(this.arenaOf(this.nextStage())),this.ui.show("title"),this.audio.music("menu"),this.audio.hush(),this.ui.labels(this.sim,this.view,!1),ei("arrow").style.display="none",this.ui.hint("")}demo(e){this.view.setArena(e),this.view.reset(),this.D=e,this.sim=new Rs(xn(e),{boss:900,level:34,seed:7+Math.floor(Math.random()*99),skins:wu,me:{skin:this.save.skin},rivals:11,time:9999,demo:!0,density:.036}),this.bot=new Ds(.8,3),this.view.snap=!0,this.demoT=0;for(let t=0;t<240;t++)this.stepDemo(1/60);this.sim.events.length=0}stepDemo(e){let t=this.sim;t.me.safe=Math.max(t.me.safe,1),t.me.born=.5,t.me.safe=9,this.bot.step(t,e),t.me.dash=!1,t.me.lv>90&&(t.me.lv=90,t.me.pend=0),t.step(e)}stand(e){let t=this.D;this.view.reset();let i=new vn({name:"",skin:e,lv:45,me:!0,x:4,z:0,dir:Math.PI/2,want:0});i.safe=0,this.sim={snakes:[i],food:[],me:i,lv0:45,board:()=>[],t:0},this.showT=0;for(let n=0;n<500;n++)this.stepStand(1/60);this.view.snap=!0,this.mode="skins"}stepStand(e){let t=this.sim.me,i=xn(this.D);this.showT+=e;let n=this.showT*.95,r=Math.sin(n)*5.6,a=Math.sin(n*2)*2.5,o=r-t.x,l=a-t.z;if(Math.hypot(o,l)>.001){let c=Math.atan2(l,o);t.lean=Ot(c-t.dir),t.dir=c,t.push(r,a)}t.spd=5,t.r=t.goalR(),t.len=t.goalLen(),t.born+=e,t.mouth=Math.max(0,t.mouth-e),Math.random()<e*.35&&(t.mouth=.35,t.bulge.push({s:0,k:.4}));for(let c=t.bulge.length-1;c>=0;c--)t.bulge[c].s+=e*14,t.bulge[c].s>t.len&&t.bulge.splice(c,1)}act(e,t,i){let n=this.save,r=this.ui,a=r.sel,o=this.audio;switch(this.wake(),["set","dash"].includes(e)||o.play(e==="play"||e==="go"||e==="next"||e==="climb"||e==="restart"||e==="revive"?"go":e==="home"||e==="backpause"?"close":e==="flip"||e==="tab"||e==="gfx"?"toggle":["skins","arenas","tower","settings","settingsp","help"].includes(e)?"open":"click",.7),e){case"play":this.round({stage:this.nextStage()});break;case"go":this.pickStage=a.arena*ft+a.stage,this.round({stage:this.pickStage});break;case"climb":this.round({floor:a.floor});break;case"next":this.R.floor!==void 0?(a.floor=Math.min(Kt.length-1,this.R.floor+1),this.round({floor:a.floor})):(this.pickStage=void 0,this.round({stage:this.res.next}));break;case"restart":this.round(this.R.floor!==void 0?{floor:this.R.floor}:{stage:this.R.stage});break;case"home":this.mode!=="menu"||this.D!==this.arenaOf(this.nextStage())?this.home():r.show("title");break;case"skins":a.skin=n.skin,a.tab=Ct[n.skin].rar,r.show("skins"),this.stand(n.skin);{let l=r.el.querySelector(".sk.sel");l&&l.scrollIntoView({block:"nearest"})}break;case"tab":a.tab=t,r.refresh(),ei("r_"+t).scrollIntoView({block:"start"});break;case"pick":a.skin=t,a.tab=Ct[t].rar,r.refresh(),this.stand(t);break;case"wear":n.skin=a.skin,o.play("equip"),this.store(),r.refresh(),this.view.fx.confetti(this.sim.me.x,this.sim.me.z,16,7);break;case"buyskin":{let l=Ct[a.skin];if(n.coins<l.price){o.play("nope"),r.tip(`You need ${je(l.price-n.coins)} more coins`,!0);break}n.coins-=l.price,n.owned.push(l.id),n.skin=l.id,o.play("unlock"),this.store(),r.refresh(),this.view.fx.confetti(this.sim.me.x,this.sim.me.z,50,11),r.tip(`${l.name} is yours!`);break}case"arenas":{let l=this.nextStage();a.arena=Math.floor(l/ft),a.stage=l%ft,r.show("arenas");break}case"arena":a.arena=+t,a.stage=Math.max(0,Math.min(ft-1,(n.all?0:n.stage)-a.arena*ft)),r.refresh();break;case"stage":a.stage=+t,r.refresh();break;case"tower":this.mode!=="menu"&&this.home(),a.floor=Math.min(Kt.length-1,n.tower),r.show("tower");{let l=r.el.querySelector(".fl.sel");l&&l.scrollIntoView({block:"center"})}break;case"floor":a.floor=+t,r.refresh();break;case"upgrade":{let l=ea.find(d=>d.id===t),h=n.up[t];if(h>=l.max)break;let c=ta(l,h);if(n.coins<c){o.play("nope"),r.tip(`You need ${je(c-n.coins)} more coins`,!0);break}n.coins-=c,n.up[t]++,o.play("buy"),this.store(),r.refresh();let u=r.el.querySelector(`[data-v="${t}"].up`);u&&u.classList.add("yay");break}case"pack":{let l=ia.find(h=>h.id===t);if(this.packs[t])this.packs[t]=!1,n.coins+=l.price;else{if(n.coins<l.price){o.play("nope"),r.tip(`You need ${je(l.price-n.coins)} more coins`,!0);break}n.coins-=l.price,this.packs[t]=!0,o.play("equip")}r.refresh();break}case"mute":{n.set.sound||n.set.music?(this.was=[n.set.sound,n.set.music],n.set.sound=n.set.music=0):[n.set.sound,n.set.music]=this.was||[.8,.5],o.volumes(),this.store(),r.refresh();break}case"full":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});break;case"settings":r.sure=!1,r.show("settings");break;case"settingsp":r.show("settings","pause");break;case"backpause":r.show("pausem");break;case"help":r.show("help");break;case"set":n.set[t]=+i.value,o.volumes(),this.store(),t==="sound"&&o.play("click",1,1,0,.12);break;case"flip":n.set[t]=!n.set[t],this.store(),r.refresh();break;case"gfx":if(n.set.gfx!==t){n.set.gfx=t,this.store(),this.view.res=1,this.top=0;let l=this.D;this.view.build(),this.view.setArena(l),this.view.snap=!0}r.refresh();break;case"openall":n.all=!0,n.coins+=5e3,this.store(),r.refresh();break;case"wipe":if(!r.sure){r.sure=!0,r.refresh();break}r.sure=!1,this.save=Su(),this.audio.set=this.view.set=this.save.set,this.pickStage=void 0,this.packs={},this.home();break;case"pause":this.pause();break;case"resume":this.resume();break;case"quit":this.pay(),this.home();break;case"revive":this.sim.revive(),this.ui.show(""),this.audio.play("revive"),this.view.snap=!0,this.audio.duck=1,this.audio.volumes();break;case"giveup":this.sim.finish(!1,"eaten",this.downBy);break}}key(e,t){if(e==="Escape"||e==="KeyP"){if(this.playing)this.paused?this.ui.name==="settings"?this.ui.show("pausem"):this.resume():(this.sim.phase==="play"||this.sim.phase==="boss")&&this.pause();else if(this.ui.name&&this.ui.name!=="title"&&this.ui.name!=="results"){let i=this.ui.el.querySelector("header [data-act]");i&&i.click()}}else if(e==="KeyM")this.act("mute");else if(e==="KeyF")this.act("full");else if((e==="Enter"||e==="Space")&&!(document.activeElement&&document.activeElement.closest("#ui button"))){let i=this.ui.el.querySelector(".btn.go:not([disabled])");i&&["title","results","down","pausem"].includes(this.ui.name)&&(t.preventDefault(),i.click())}}pause(){!this.playing||this.paused||this.sim.phase==="over"||this.sim.phase==="down"||(this.paused=!0,this.ui.show("pausem"),this.audio.hush(),this.audio.duck=.35,this.audio.volumes(),this.audio.play("open",.6))}resume(){this.paused=!1,this.ui.show(""),this.audio.duck=1,this.audio.volumes(),this.input.press=!1}round(e){let t=this.save,i=e.floor!==void 0?Kt[e.floor]:null,n=i?Wi.find(o=>o.id===i.arena):this.arenaOf(e.stage),r=i?i.boss:Jt[e.stage];this.R=e,this.D=n,this.T=i,this.mode="play",this.playing=!0,this.paused=!1,this.ended=!1,this.paid=!1,this.boost=i?{}:{...this.packs},i||(this.packs={}),this.store(),document.documentElement.style.setProperty("--a",n.ui),this.view.setArena(n),this.view.reset(),this.view.fx.titan=!1;let a={boss:r,bossName:n.boss,bossSkin:n.bossSkin,level:i?i.level:ql(t.up.size),seed:Math.floor(Math.random()*1e9),skins:wu,me:{skin:t.skin,name:"You",speed:t.up.speed},packs:this.boost,...i?{}:ou(e.stage)};i&&(a.time=i.time,a.scary=i.scary,i.kind!=="bossrush"&&(a.noBoss=!0,a.win=o=>i.kind==="survive"||i.kind==="first"&&o.board()[0]===o.me,a.check={kills:o=>o.me.kills>=i.n,level:o=>o.me.lv>=i.n,food:o=>o.eaten>=i.n,combo:o=>(o.topCombo||0)>=i.n}[i.kind]),i.kind==="survive"&&(a.revives=0)),this.sim=new Rs(xn(n),a),this.tier=0,this.view.snap=!0,this.view.eye.d=60,this.view.cine=null,this.slow=1,this.slowT=0,this.stop=0,this.hintT=0,this.ui.show(""),this.ui.reset(),ei("hud").classList.remove("off"),document.body.classList.add("playing"),this.ui.big(i?`Floor ${e.floor+1}`:`Stage ${e.stage+1}`,i?i.text:n.name),this.audio.duck=1,this.audio.volumes(),this.audio.music(n.music),this.input.press=!1,this.teach={t:0}}goalText(){let e=this.T,t=this.sim,i=t.me;if(t.phase==="boss"){let r=t.boss,a=Math.floor(i.lv)>Math.floor(r.lv);return[a?`Bite ${r.name}!`:`Get past Lv ${je(r.lv)}`,a?`${r.bites} / 3`:je(i.lv),a?r.bites/3:i.lv/r.lv]}if(!e||e.kind==="bossrush")return["Boss level",`${je(i.lv)} / ${je(t.o.boss)}`,i.lv/t.o.boss];if(e.kind==="kills")return[e.text,`${i.kills} / ${e.n}`,i.kills/e.n];if(e.kind==="level")return[e.text,`${je(i.lv)} / ${e.n}`,i.lv/e.n];if(e.kind==="food")return[e.text,`${t.eaten} / ${e.n}`,t.eaten/e.n];if(e.kind==="combo")return[e.text,`${t.combo} / ${e.n}`,t.combo/e.n];if(e.kind==="survive")return[e.text,"",1-t.left/e.time];let n=t.board();return["Lead the board",xu(n.indexOf(i)+1),n[0]===i?1:i.lv/n[0].lv]}events(){let e=this.sim,t=e.me,i=this.view,n=this.audio,r=this.ui,a=[0,0];for(let o of e.events){i.fx.event(o,t);let l=o.x!==void 0?(o.x-t.x)/26:0,h=o.x===void 0||Math.hypot(o.x-t.x,o.z-t.z)<i.eye.d*1.1;o.type==="eat"&&o.s===t?(n.crunch(o.combo,o.f.kind!=="food"),o.f.kind==="power"&&(n.play(o.f.pw==="level"?"level":o.f.pw,.9),i.project(t.x,0,t.z+t.r*3.4,a),r.pop({magnet:"Magnet!",speed:"Speed!",level:"Level up!"}[o.f.pw],a[0],a[1]+12,"pw")),o.combo%15===0&&(i.project(t.x,0,t.z+t.r*3.4,a),r.pop(`${o.combo} in a row!`,a[0],a[1]+44,"co"),n.play("star",.5))):o.type==="swallow"?o.a===t?(n.play("chomp",.9,1.1-Math.min(.35,o.b.r*.15)),setTimeout(()=>n.play("gulp",.9,1.1-Math.min(.3,o.b.r*.12)),o.b.slurp*700),n.play("slurp",.4,1.1),n.play("splat"+(Math.random()<.5?0:1),.5),i.project(o.x,o.b.r*3,o.z,a),r.pop(`+${je(o.gain)}`,a[0]+(o.b.x>=t.x?84:-84),a[1]-8,"gain"),this.stop=.05,Math.random()<.08&&setTimeout(()=>n.play("burp",.7),900),this.save.stats.snakes++):h&&n.play("chomp",.25,1.15,l):o.type==="coin"?(this.coinN=this.coinN||0,n.play("coin",.35,1,0,.09)):o.type==="dash"?o.s===t?n.play("dash",.5):h&&n.play("dash",.1,1.2,l,.2):o.type==="knock"?n.play("knock",.4,1,0,.3):o.type==="bodybump"?n.play("bump",.5,1,0,.3):o.type==="charge"?n.play("roar",.5,1.15):o.type==="bite"?(n.play("bossbite"),n.play("chomp",.8,.8),r.big(["","Chomp!","One more!",""][o.n]||"","","bad"),this.slowT=.45):o.type==="boss"?(e.freeze=1.9,e.boss.hold=2.4,i.cine={x:o.x,z:o.z,t:0,len:1.9,zoom:.8},n.play("roar"),setTimeout(()=>{n.play("rumble",.9),i.shake(.9),i.fx.ring(o.x,o.z,2,18,"#ffffff",.7),i.fx.puff(o.x,1,o.z,3,"#ffffff",.7,.9)},950),n.music("boss"),r.big(e.boss.name,`Lv ${je(e.boss.lv)}`,"boss")):o.type==="down"?this.down(o.by):o.type==="over"&&this.over(o)}e.events.length=0}down(e){this.downBy=e,this.wasDown=!0,this.audio.play("down"),this.audio.duck=.4,this.audio.volumes(),this.audio.hush(),this.downT=8,this.view.shake(.8),setTimeout(()=>{this.sim.phase==="down"&&this.ui.show("down",{name:e.name,skin:e.skin,lv:e.lv,me:this.sim.me.lv})},650)}over(e){let t=this.sim,i=this.save,n=t.me,r=e.won;this.ended=!0,this.overT=0,this.audio.hush(),r?(this.audio.play(e.why==="boss"?"bossdown":"win"),this.view.fx.confetti(n.x,n.z,70,16),this.view.shake(.9),this.slowT=.9,this.ui.big(e.why==="boss"?"Boss beaten!":"Mission done!","","win"),setTimeout(()=>this.audio.play("win",.8),500),i.stats.bosses+=e.why==="boss"?1:0):(this.audio.play("lose"),this.ui.big(e.why==="time"?"Out of time":"Swallowed!","","bad"));let a=t.board(),o=a.indexOf(n),l=o<0?a.filter(v=>v.lv>n.lv).length+1:o+1,h=o<0?[...a.slice(0,l-1),n,...a.slice(l-1)]:a,c=h.slice(0,5).map((v,m)=>({n:m+1,name:v.name,lv:v.lv,me:v===n}));l>5&&(c[4]={n:l,name:n.name,lv:n.lv,me:!0}),t.best=Math.max(t.best,Math.floor(n.lv));let u=this.R,d={won:r,lv:t.best,kills:n.kills,board:c,tower:!!this.T},f=0,p=this.T?"t"+u.floor:u.stage;if(t.best>(i.best[p]||0)&&(d.newBest=!!i.best[p],i.best[p]=t.best),this.T)d.title=r?"Floor cleared!":e.why==="time"?"Out of time":"Swallowed!",d.sub=`Floor ${u.floor+1}: ${this.T.text}`,r&&(u.floor>=i.tower&&(f=na(u.floor),i.tower=u.floor+1,i.tower>=Kt.length&&!i.owned.includes("goldie")&&(i.owned.push("goldie"),d.sub="You reached the top! Goldie is yours.")),u.floor<Kt.length-1&&(d.next=u.floor+1,d.nextText=`Floor ${u.floor+2}`));else{let v=u.stage,m=r?1|(l===1?2:0)|(this.wasDown?0:4):0;if(i.stars[v]=(i.stars[v]||0)|m,d.goals=[["Beat the boss",m&1],["Top the board",m&2],["Never swallowed",m&4]],d.title=r?"You win!":e.why==="time"?"The boss got away":"Swallowed!",d.sub=`Stage ${v+1}: ${this.D.name}`,r){f=cu(v),v>=i.stage&&!(v>i.stage)&&(i.stage=Math.max(i.stage,v+1)),i.all&&(i.stage=Math.max(i.stage,v===i.stage?v+1:i.stage)),d.next=Math.min(Jt.length-1,v+1),d.nextText=v+1<Jt.length?`Stage ${v+2}`:"Play again";let g=(v+1)%ft===0&&v+1<Jt.length?this.arenaOf(v+1):null;g&&i.stage===v+1&&(d.tip=`New arena open: ${g.name}`)}else d.tip=t.best<t.o.boss?`The boss was Lv ${je(t.o.boss)}. A higher start size helps you get there.`:"You were big enough! Keep your head away from the boss until it stops charging."}i.stats.rounds++,i.stats.food+=t.eaten,i.stats.top=Math.max(i.stats.top,t.best),d.coins=this.pay(f),this.wasDown=!1,this.store(),this.res=d}coinRate(){return 1+this.save.up.coins*.1}pay(e=0){if(this.paid||!this.sim)return 0;this.paid=!0;let t=Math.round((this.sim.coins+e)*this.coinRate());return this.save.coins+=t,this.store(),t}hints(e){let t=this.save.seen,i=this.sim,n=i.me,r=this.input.touch,a=this.input.mode==="keys",o=this.teach;o.t+=e;let l="",h=(u,d,f)=>{if(!(l||t[u])){if(f){t[u]=1,this.audio.play("tick",.4);return}l=d,o[u]=(o[u]||0)+e,o[u]>9&&(t[u]=1)}};if(this.R.stage===void 0||i.phase==="over"||i.phase==="down")return this.ui.hint("");if(o.t<1.4)return;let c=n.lv;h("steer",r?"Drag anywhere to steer":a?"Steer with W A S D or the arrow keys":"Point with the mouse to steer",o.t>5),h("eat","Eat to go up a level",i.eaten>=12),h("hunt",'Swallow snakes with a <b class="s">lower level</b>',n.kills>=1),h("flee",'Keep away from <b class="r">red numbers</b>. They can swallow you',o.flee>5),h("dash",r?"Hold the button to dash":"Hold the mouse button or Space to dash",n.energy<.8),i.phase==="play"&&i.left<60&&h("boss",`Get past <b class="r">Lv ${je(i.o.boss)}</b> before the boss arrives`,c>i.o.boss),i.phase==="boss"&&h("bite",c>i.boss.lv?`Now bite ${i.boss.name}. Three times!`:`Too small! Eat more, and keep away from ${i.boss.name}`,i.boss.bites>=2),this.ui.hint(l)}tick(e){let t=this.view,i=this.sim;if(this.mode==="menu"){this.stepDemo(e);for(let v of i.events)v.type!=="coin"&&t.fx.event(v,i.me);i.events.length=0;let p=t.wide;t.frame(i,e,{zoom:p<1?.62:.74,pitch:.86,look:p<1?[0,1.5]:[0,1.2],noLead:!0});return}if(this.mode==="skins"){this.stepStand(e),i.t+=e;let p=t.wide;t.frame(i,e,{focus:zf,zoom:p<1?.88:.72,pitch:.8,look:p<1?[-.6,15.6]:[5.4*Math.min(1.25,p/1.78),t.h<520?2.6:1],noLead:!0});return}if(this.paused){t.frame(i,0);return}let n=e;this.stop>0&&(this.stop-=e,n*=.12),this.slowT>0&&(this.slowT-=e,n*=.35);let r=i.me;if(i.phase==="play"||i.phase==="boss"){let p=this.auto?null:this.input.read(r,t);this.auto?this.auto.step(i,n):(p.dir!==null&&(r.want=p.dir),r.dash=p.dash)}if(i.phase==="down"){this.downT-=e;let p=ei("cd");p&&(p.textContent=Math.max(0,Math.ceil(this.downT)),this.downT<=0&&i.finish(!1,"eaten",this.downBy))}let a=i.left;if(i.phase!=="over")for(let p=n;p>1e-5;p-=1/50)i.step(Math.min(p,1/50));else r.move&&this.res&&this.res.won&&r.alive?this.after(n):this.after(n);let o=i.left;i.phase==="play"&&o<10&&Math.ceil(o)!==Math.ceil(a)&&o>0&&this.audio.play("tick",.8,o<4?1.25:1),this.events();let l=r.lv/i.o.boss,h=0;$l.forEach((p,v)=>{l>=p.at&&(h=v)}),h>this.tier&&r.alive&&i.phase!=="over"&&(this.tier=h,t.fx.tier(r),this.audio.play("tier",.9,.94+h*.06),t.cine||this.ui.big($l[h].name+"!",h===4?"Bigger than the boss":"","tier"),t.fx.titan=h>=4),t.frame(i,n);let[c,u,d]=this.goalText();this.ui.hud(i,this.D,{coins:Math.round(i.coins*this.coinRate()),goal:c,now:u,frac:d,boss:i.o.noBoss?0:i.o.boss}),this.ui.labels(i,t,this.save.set.names&&!(t.cine&&t.cine.t>.2&&!1)),this.ui.arrow(i,t),this.hints(e);let f=t.fear&&r.alive&&i.phase!=="over"&&r.safe<=0;f!==this.sc&&(this.sc=f,document.body.classList.toggle("danger",!!f)),this.audio.loop("l_heart",f?.5:0),this.audio.loop("l_dash",r.dashing&&r.alive?.35:0),this.ended&&(this.overT+=e,this.overT>(this.res.won?2.1:1.3)&&this.ui.name!=="results"&&(document.body.classList.remove("playing","danger"),ei("hud").classList.add("off"),this.ui.show("results",this.res),this.ui.countUp(),this.audio.play("count",.5),this.res.goals&&this.res.goals.forEach((p,v)=>{p[1]&&setTimeout(()=>this.audio.play("star",.7,1+v*.12),500+v*260)}),this.res.won&&this.audio.play("cheer",.5),this.audio.music("menu")))}after(e){let t=this.sim;for(let i=e;i>1e-5;i-=1/50){let n=Math.min(i,.02);t.t+=n;for(let r of t.snakes)r.alive?(r.ai&&!r.boss?t.think(r,n):r.me&&(r.want=r.dir+.9,r.dash=!1,Math.random()<.02&&(r.mouth=.3)),t.move(r,n)):r.goneT=(r.goneT||0)+n;for(let r of t.food)r.t+=n}this.res&&this.res.won&&Math.random()<e*2.2&&this.view.fx.confetti(t.me.x+(Math.random()-.5)*14,t.me.z+(Math.random()-.5)*9,16,8)}},zf={x:0,z:0,dir:0,r:fn(45),lv:45},yn=window.__snake=new th;yn.start();yn.Bot=Ds;yn.ARENAS=Wi;yn.SKINS=mn;yn.layout=xn;yn.TOWER=Kt;yn.BOSS=Jt;
