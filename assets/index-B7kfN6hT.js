(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cl="170",qu=0,Hl=1,Xu=2,Ch=1,Rh=2,Hi=3,hn=0,He=1,yi=2,De=0,ds=1,qi=2,Vl=3,Gl=4,Ph=5,_i=100,Yu=101,$u=102,ju=103,Ku=104,Gs=200,Zu=201,Ju=202,Qu=203,uo=204,fo=205,po=206,td=207,mo=208,ed=209,id=210,nd=211,sd=212,rd=213,ad=214,go=0,vo=1,xo=2,ms=3,yo=4,_o=5,Mo=6,bo=7,Dh=0,od=1,ld=2,cn=0,Lh=1,Ih=2,kh=3,hl=4,cd=5,Uh=6,Nh=7,Wl="attached",hd="detached",Fh=300,gs=301,vs=302,wo=303,So=304,oa=306,un=1e3,An=1001,To=1002,Ve=1003,ud=1004,rr=1005,Pi=1006,ma=1007,on=1008,Li=1009,Oh=1010,zh=1011,Qs=1012,ul=1013,Dn=1014,Di=1015,ui=1016,dl=1017,fl=1018,Ln=1020,Bh=35902,Hh=1021,Vh=1022,ni=1023,Gh=1024,Wh=1025,fs=1026,In=1027,qh=1028,pl=1029,Xh=1030,ml=1031,gl=1033,jr=33776,Kr=33777,Zr=33778,Jr=33779,Eo=35840,Ao=35841,Co=35842,Ro=35843,Po=36196,Do=37492,Lo=37496,Io=37808,ko=37809,Uo=37810,No=37811,Fo=37812,Oo=37813,zo=37814,Bo=37815,Ho=37816,Vo=37817,Go=37818,Wo=37819,qo=37820,Xo=37821,Qr=36492,Yo=36494,$o=36495,Yh=36283,jo=36284,Ko=36285,Zo=36286,dd=3200,fd=3201,vl=0,pd=1,an="",Le="srgb",bs="srgb-linear",la="linear",he="srgb",Fn=7680,ql=519,md=512,gd=513,vd=514,$h=515,xd=516,yd=517,_d=518,Md=519,Jo=35044,Xl="300 es",Vi=2e3,na=2001;class ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ga=Math.PI/180,sa=180/Math.PI;function Gi(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ue[r&255]+Ue[r>>8&255]+Ue[r>>16&255]+Ue[r>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]).toLowerCase()}function Ie(r,t,e){return Math.max(t,Math.min(e,r))}function bd(r,t){return(r%t+t)%t}function va(r,t,e){return(1-e)*r+e*t}function Ai(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ue(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,i,n,s,a,o,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],x=n[1],_=n[4],y=n[7],P=n[2],C=n[5],A=n[8];return s[0]=a*v+o*x+l*P,s[3]=a*m+o*_+l*C,s[6]=a*p+o*y+l*A,s[1]=c*v+h*x+u*P,s[4]=c*m+h*_+u*C,s[7]=c*p+h*y+u*A,s[2]=d*v+f*x+g*P,s[5]=d*m+f*_+g*C,s[8]=d*p+f*y+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*s-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xa.makeScale(t,e)),this}rotate(t){return this.premultiply(xa.makeRotation(-t)),this}translate(t,e){return this.premultiply(xa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xa=new Yt;function jh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ra(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function wd(){const r=ra("canvas");return r.style.display="block",r}const Yl={};function Ws(r){r in Yl||(Yl[r]=!0,console.warn(r))}function Sd(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Td(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ed(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const te={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(r.r=ps(r.r),r.g=ps(r.g),r.b=ps(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===an?la:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Wi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ps(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const $l=[.64,.33,.3,.6,.15,.06],jl=[.2126,.7152,.0722],Kl=[.3127,.329],Zl=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[bs]:{primaries:$l,whitePoint:Kl,transfer:la,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:jl,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:$l,whitePoint:Kl,transfer:he,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:jl,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}});let On;class Ad{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{On===void 0&&(On=ra("canvas")),On.width=t.width,On.height=t.height;const i=On.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=On}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ra("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Wi(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wi(e[i]/255)*255):e[i]=Wi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Cd=0;class Kh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(ya(n[a].image)):s.push(ya(n[a]))}else s=ya(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function ya(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ad.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rd=0;class Fe extends ws{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,i=An,n=An,s=Pi,a=on,o=ni,l=Li,c=Fe.DEFAULT_ANISOTROPY,h=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Gi(),this.name="",this.source=new Kh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case un:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case To:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case un:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case To:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Fh;Fe.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,i=0,n=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,y=(f+1)/2,P=(p+1)/2,C=(h+d)/4,A=(u+v)/4,L=(g+m)/4;return _>y&&_>P?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=C/i,s=A/i):y>P?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=C/n,s=L/n):P<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(P),i=A/s,n=L/s),this.set(i,n,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pd extends ws{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Fe(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Kh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class je extends Pd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Zh extends Fe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dd extends Fe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const d=s[a+0],f=s[a+1],g=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const P=Math.sqrt(_),C=Math.atan2(P,p*x);m=Math.sin(m*C)/P,o=Math.sin(o*C)/P}const y=o*x;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+v*y,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),f=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,a=this._w;let o=a*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,i=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ql.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _a.copy(this).projectOnVector(t),this.sub(_a)}reflect(t){return this.sub(_a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _a=new T,Ql=new kn;class Ss{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mi):mi.fromBufferAttribute(s,a),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ar.copy(i.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}const n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),or.subVectors(this.max,Cs),zn.subVectors(t.a,Cs),Bn.subVectors(t.b,Cs),Hn.subVectors(t.c,Cs),ji.subVectors(Bn,zn),Ki.subVectors(Hn,Bn),mn.subVectors(zn,Hn);let e=[0,-ji.z,ji.y,0,-Ki.z,Ki.y,0,-mn.z,mn.y,ji.z,0,-ji.x,Ki.z,0,-Ki.x,mn.z,0,-mn.x,-ji.y,ji.x,0,-Ki.y,Ki.x,0,-mn.y,mn.x,0];return!Ma(e,zn,Bn,Hn,or)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,zn,Bn,Hn,or))?!1:(lr.crossVectors(ji,Ki),e=[lr.x,lr.y,lr.z],Ma(e,zn,Bn,Hn,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ui=[new T,new T,new T,new T,new T,new T,new T,new T],mi=new T,ar=new Ss,zn=new T,Bn=new T,Hn=new T,ji=new T,Ki=new T,mn=new T,Cs=new T,or=new T,lr=new T,gn=new T;function Ma(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){gn.fromArray(r,s);const o=n.x*Math.abs(gn.x)+n.y*Math.abs(gn.y)+n.z*Math.abs(gn.z),l=t.dot(gn),c=e.dot(gn),h=i.dot(gn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ld=new Ss,Rs=new T,ba=new T;class dn{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ld.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rs.subVectors(t,this.center);const e=Rs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Rs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rs.copy(t.center).add(ba)),this.expandByPoint(Rs.copy(t.center).sub(ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ni=new T,wa=new T,cr=new T,Zi=new T,Sa=new T,hr=new T,Ta=new T;class ca{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){wa.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(wa);const s=t.distanceTo(e)*.5,a=-this.direction.dot(cr),o=Zi.dot(this.direction),l=-Zi.dot(cr),c=Zi.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(wa).addScaledVector(cr,d),f}intersectSphere(t,e){Ni.subVectors(t.center,this.origin);const i=Ni.dot(this.direction),n=Ni.dot(Ni)-i*i,s=t.radius*t.radius;if(n>s)return null;const a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,i,n,s){Sa.subVectors(e,t),hr.subVectors(i,t),Ta.crossVectors(Sa,hr);let a=this.direction.dot(Ta),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zi.subVectors(this.origin,t);const l=o*this.direction.dot(hr.crossVectors(Zi,hr));if(l<0)return null;const c=o*this.direction.dot(Sa.cross(Zi));if(c<0||l+c>a)return null;const h=-o*Zi.dot(Ta);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zt{constructor(t,e,i,n,s,a,o,l,c,h,u,d,f,g,v,m){zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,u,d,f,g,v,m)}set(t,e,i,n,s,a,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Vn.setFromMatrixColumn(t,0).length(),s=1/Vn.setFromMatrixColumn(t,1).length(),a=1/Vn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Id,t,kd)}lookAt(t,e,i){const n=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Ji.crossVectors(i,Je),Ji.lengthSq()===0&&(Math.abs(i.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Ji.crossVectors(i,Je)),Ji.normalize(),ur.crossVectors(Je,Ji),n[0]=Ji.x,n[4]=ur.x,n[8]=Je.x,n[1]=Ji.y,n[5]=ur.y,n[9]=Je.y,n[2]=Ji.z,n[6]=ur.z,n[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],x=i[3],_=i[7],y=i[11],P=i[15],C=n[0],A=n[4],L=n[8],w=n[12],M=n[1],D=n[5],z=n[9],B=n[13],Y=n[2],Q=n[6],$=n[10],et=n[14],q=n[3],at=n[7],pt=n[11],Et=n[15];return s[0]=a*C+o*M+l*Y+c*q,s[4]=a*A+o*D+l*Q+c*at,s[8]=a*L+o*z+l*$+c*pt,s[12]=a*w+o*B+l*et+c*Et,s[1]=h*C+u*M+d*Y+f*q,s[5]=h*A+u*D+d*Q+f*at,s[9]=h*L+u*z+d*$+f*pt,s[13]=h*w+u*B+d*et+f*Et,s[2]=g*C+v*M+m*Y+p*q,s[6]=g*A+v*D+m*Q+p*at,s[10]=g*L+v*z+m*$+p*pt,s[14]=g*w+v*B+m*et+p*Et,s[3]=x*C+_*M+y*Y+P*q,s[7]=x*A+_*D+y*Q+P*at,s[11]=x*L+_*z+y*$+P*pt,s[15]=x*w+_*B+y*et+P*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-n*c*u-s*o*d+i*c*d+n*o*f-i*l*f)+v*(+e*l*f-e*c*d+s*a*d-n*a*f+n*c*h-s*l*h)+m*(+e*c*u-e*o*f-s*a*u+i*a*f+s*o*h-i*c*h)+p*(-n*o*h-e*l*u+e*o*d+n*a*u-i*a*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,_=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,y=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,P=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,C=e*x+i*_+n*y+s*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return t[0]=x*A,t[1]=(v*d*s-u*m*s-v*n*f+i*m*f+u*n*p-i*d*p)*A,t[2]=(o*m*s-v*l*s+v*n*c-i*m*c-o*n*p+i*l*p)*A,t[3]=(u*l*s-o*d*s-u*n*c+i*d*c+o*n*f-i*l*f)*A,t[4]=_*A,t[5]=(h*m*s-g*d*s+g*n*f-e*m*f-h*n*p+e*d*p)*A,t[6]=(g*l*s-a*m*s-g*n*c+e*m*c+a*n*p-e*l*p)*A,t[7]=(a*d*s-h*l*s+h*n*c-e*d*c-a*n*f+e*l*f)*A,t[8]=y*A,t[9]=(g*u*s-h*v*s-g*i*f+e*v*f+h*i*p-e*u*p)*A,t[10]=(a*v*s-g*o*s+g*i*c-e*v*c-a*i*p+e*o*p)*A,t[11]=(h*o*s-a*u*s-h*i*c+e*u*c+a*i*f-e*o*f)*A,t[12]=P*A,t[13]=(h*v*n-g*u*n+g*i*d-e*v*d-h*i*m+e*u*m)*A,t[14]=(g*o*n-a*v*n-g*i*l+e*v*l+a*i*m-e*o*m)*A,t[15]=(a*u*n-h*o*n+h*i*l-e*u*l-a*i*d+e*o*d)*A,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,v=a*h,m=a*u,p=o*u,x=l*c,_=l*h,y=l*u,P=i.x,C=i.y,A=i.z;return n[0]=(1-(v+p))*P,n[1]=(f+y)*P,n[2]=(g-_)*P,n[3]=0,n[4]=(f-y)*C,n[5]=(1-(d+p))*C,n[6]=(m+x)*C,n[7]=0,n[8]=(g+_)*A,n[9]=(m-x)*A,n[10]=(1-(d+v))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=Vn.set(n[0],n[1],n[2]).length();const a=Vn.set(n[4],n[5],n[6]).length(),o=Vn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],gi.copy(this);const c=1/s,h=1/a,u=1/o;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,e.setFromRotationMatrix(gi),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,n,s,a,o=Vi){const l=this.elements,c=2*s/(e-t),h=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let f,g;if(o===Vi)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===na)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Vi){const l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(a-s),d=(e+t)*c,f=(i+n)*h;let g,v;if(o===Vi)g=(a+s)*u,v=-2*u;else if(o===na)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Vn=new T,gi=new zt,Id=new T(0,0,0),kd=new T(1,1,1),Ji=new T,ur=new T,Je=new T,tc=new zt,ec=new kn;class di{constructor(t=0,e=0,i=0,n=di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ec.setFromEuler(this),this.setFromQuaternion(ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class xl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ud=0;const ic=new T,Gn=new kn,Fi=new zt,dr=new T,Ps=new T,Nd=new T,Fd=new kn,nc=new T(1,0,0),sc=new T(0,1,0),rc=new T(0,0,1),ac={type:"added"},Od={type:"removed"},Wn={type:"childadded",child:null},Ea={type:"childremoved",child:null};class Me extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new T,e=new di,i=new kn,n=new T(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new zt},normalMatrix:{value:new Yt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gn.setFromAxisAngle(t,e),this.quaternion.multiply(Gn),this}rotateOnWorldAxis(t,e){return Gn.setFromAxisAngle(t,e),this.quaternion.premultiply(Gn),this}rotateX(t){return this.rotateOnAxis(nc,t)}rotateY(t){return this.rotateOnAxis(sc,t)}rotateZ(t){return this.rotateOnAxis(rc,t)}translateOnAxis(t,e){return ic.copy(t).applyQuaternion(this.quaternion),this.position.add(ic.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nc,t)}translateY(t){return this.translateOnAxis(sc,t)}translateZ(t){return this.translateOnAxis(rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?dr.copy(t):dr.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Ps,dr,this.up):Fi.lookAt(dr,Ps,this.up),this.quaternion.setFromRotationMatrix(Fi),n&&(Fi.extractRotation(n.matrixWorld),Gn.setFromRotationMatrix(Fi),this.quaternion.premultiply(Gn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ac),Wn.child=t,this.dispatchEvent(Wn),Wn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),Ea.child=t,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ac),Wn.child=t,this.dispatchEvent(Wn),Wn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Me.DEFAULT_UP=new T(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vi=new T,Oi=new T,Aa=new T,zi=new T,qn=new T,Xn=new T,oc=new T,Ca=new T,Ra=new T,Pa=new T,Da=new re,La=new re,Ia=new re;class hi{constructor(t=new T,e=new T,i=new T){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),vi.subVectors(t,e),n.cross(vi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){vi.subVectors(n,e),Oi.subVectors(i,e),Aa.subVectors(t,e);const a=vi.dot(vi),o=vi.dot(Oi),l=vi.dot(Aa),c=Oi.dot(Oi),h=Oi.dot(Aa),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return Da.setScalar(0),La.setScalar(0),Ia.setScalar(0),Da.fromBufferAttribute(t,e),La.fromBufferAttribute(t,i),Ia.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Da,s.x),a.addScaledVector(La,s.y),a.addScaledVector(Ia,s.z),a}static isFrontFacing(t,e,i,n){return vi.subVectors(i,e),Oi.subVectors(t,e),vi.cross(Oi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),vi.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return hi.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return hi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let a,o;qn.subVectors(n,i),Xn.subVectors(s,i),Ca.subVectors(t,i);const l=qn.dot(Ca),c=Xn.dot(Ca);if(l<=0&&c<=0)return e.copy(i);Ra.subVectors(t,n);const h=qn.dot(Ra),u=Xn.dot(Ra);if(h>=0&&u<=h)return e.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(qn,a);Pa.subVectors(t,s);const f=qn.dot(Pa),g=Xn.dot(Pa);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Xn,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return oc.subVectors(s,n),o=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(oc,o);const p=1/(m+v+d);return a=v*p,o=d*p,e.copy(i).addScaledVector(qn,a).addScaledVector(Xn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},fr={h:0,s:0,l:0};function ka(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Vt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=bd(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=ka(a,s,t+1/3),this.g=ka(a,s,t),this.b=ka(a,s,t-1/3)}return te.toWorkingColorSpace(this,n),this}setStyle(t,e=Le){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const i=Jh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return te.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Ie(Ne.r*255,0,255))*65536+Math.round(Ie(Ne.g*255,0,255))*256+Math.round(Ie(Ne.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ne.copy(this),e);const i=Ne.r,n=Ne.g,s=Ne.b,a=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Le){te.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,i=Ne.g,n=Ne.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(fr);const i=va(Qi.h,fr.h,e),n=va(Qi.s,fr.s,e),s=va(Qi.l,fr.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Vt;Vt.NAMES=Jh;let zd=0;class fn extends ws{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Gi(),this.name="",this.blending=ds,this.side=hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=fo,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fn,this.stencilZFail=Fn,this.stencilZPass=Fn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(i.blending=this.blending),this.side!==hn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uo&&(i.blendSrc=this.blendSrc),this.blendDst!==fo&&(i.blendDst=this.blendDst),this.blendEquation!==_i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class de extends fn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new T,pr=new ut;class Ge{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jo,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jo&&(t.usage=this.usage),t}}class yl extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Qh extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Jt extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Bd=0;const ri=new zt,Ua=new Me,Yn=new T,Qe=new Ss,Ds=new Ss,Ae=new T;class be extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jh(t)?Qh:yl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Yt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,i){return ri.makeTranslation(t,e,i),this.applyMatrix4(ri),this}scale(t,e,i){return ri.makeScale(t,e,i),this.applyMatrix4(ri),this}lookAt(t){return Ua.lookAt(t),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yn).negate(),this.translate(Yn.x,Yn.y,Yn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(i,3))}else{for(let i=0,n=e.count;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];Qe.setFromBufferAttribute(s),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const i=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Qe.min,Ds.min),Qe.expandByPoint(Ae),Ae.addVectors(Qe.max,Ds.max),Qe.expandByPoint(Ae)):(Qe.expandByPoint(Ds.min),Qe.expandByPoint(Ds.max))}Qe.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Ae.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ae));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(Yn.fromBufferAttribute(t,c),Ae.add(Yn)),n=Math.max(n,i.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new T,l[L]=new T;const c=new T,h=new T,u=new T,d=new ut,f=new ut,g=new ut,v=new T,m=new T;function p(L,w,M){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,M),d.fromBufferAttribute(s,L),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),o[L].add(v),o[w].add(v),o[M].add(v),l[L].add(m),l[w].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,w=x.length;L<w;++L){const M=x[L],D=M.start,z=M.count;for(let B=D,Y=D+z;B<Y;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const _=new T,y=new T,P=new T,C=new T;function A(L){P.fromBufferAttribute(n,L),C.copy(P);const w=o[L];_.copy(w),_.sub(P.multiplyScalar(P.dot(w))).normalize(),y.crossVectors(C,w);const D=y.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,D)}for(let L=0,w=x.length;L<w;++L){const M=x[L],D=M.start,z=M.count;for(let B=D,Y=D+z;B<Y;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new T,s=new T,a=new T,o=new T,l=new T,c=new T,h=new T,u=new T;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lc=new zt,vn=new ca,mr=new dn,cc=new T,gr=new T,vr=new T,xr=new T,Na=new T,yr=new T,hc=new T,_r=new T;class Tt extends Me{constructor(t=new be,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(s&&o){yr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Na.fromBufferAttribute(u,t),a?yr.addScaledVector(Na,h):yr.addScaledVector(Na.sub(e),h))}e.add(yr)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mr.copy(i.boundingSphere),mr.applyMatrix4(s),vn.copy(t.ray).recast(t.near),!(mr.containsPoint(vn.origin)===!1&&(vn.intersectSphere(mr,cc)===null||vn.origin.distanceToSquared(cc)>(t.far-t.near)**2))&&(lc.copy(s).invert(),vn.copy(t.ray).applyMatrix4(lc),!(i.boundingBox!==null&&vn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,P=_;y<P;y+=3){const C=o.getX(y),A=o.getX(y+1),L=o.getX(y+2);n=Mr(this,p,t,i,c,h,u,C,A,L),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);n=Mr(this,a,t,i,c,h,u,x,_,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,P=_;y<P;y+=3){const C=y,A=y+1,L=y+2;n=Mr(this,p,t,i,c,h,u,C,A,L),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=m,_=m+1,y=m+2;n=Mr(this,a,t,i,c,h,u,x,_,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function Hd(r,t,e,i,n,s,a,o){let l;if(t.side===He?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===hn,o),l===null)return null;_r.copy(o),_r.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:r}}function Mr(r,t,e,i,n,s,a,o,l,c){r.getVertexPosition(o,gr),r.getVertexPosition(l,vr),r.getVertexPosition(c,xr);const h=Hd(r,t,e,i,gr,vr,xr,hc);if(h){const u=new T;hi.getBarycoord(hc,gr,vr,xr,u),n&&(h.uv=hi.getInterpolatedAttribute(n,o,l,c,u,new ut)),s&&(h.uv1=hi.getInterpolatedAttribute(s,o,l,c,u,new ut)),a&&(h.normal=hi.getInterpolatedAttribute(a,o,l,c,u,new T),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new T,materialIndex:0};hi.getNormal(gr,vr,xr,d.normal),h.face=d,h.barycoord=u}return h}class ot extends be{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function g(v,m,p,x,_,y,P,C,A,L,w){const M=y/A,D=P/L,z=y/2,B=P/2,Y=C/2,Q=A+1,$=L+1;let et=0,q=0;const at=new T;for(let pt=0;pt<$;pt++){const Et=pt*D-B;for(let Ut=0;Ut<Q;Ut++){const Qt=Ut*M-z;at[v]=Qt*x,at[m]=Et*_,at[p]=Y,c.push(at.x,at.y,at.z),at[v]=0,at[m]=0,at[p]=C>0?1:-1,h.push(at.x,at.y,at.z),u.push(Ut/A),u.push(1-pt/L),et+=1}}for(let pt=0;pt<L;pt++)for(let Et=0;Et<A;Et++){const Ut=d+Et+Q*pt,Qt=d+Et+Q*(pt+1),K=d+(Et+1)+Q*(pt+1),k=d+(Et+1)+Q*pt;l.push(Ut,Qt,k),l.push(Qt,K,k),q+=6}o.addGroup(f,q,w),f+=q,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ot(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xs(r){const t={};for(const e in r){t[e]={};for(const i in r[e]){const n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Be(r){const t={};for(let e=0;e<r.length;e++){const i=xs(r[e]);for(const n in i)t[n]=i[n]}return t}function Vd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function tu(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const Ci={clone:xs,merge:Be};var Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ye extends fn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class eu extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const tn=new T,uc=new ut,dc=new ut;class Xe extends eu{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(tn.x,tn.y).multiplyScalar(-t/tn.z),tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tn.x,tn.y).multiplyScalar(-t/tn.z)}getViewSize(t,e){return this.getViewBounds(t,uc,dc),e.subVectors(dc,uc)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ga*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $n=-90,jn=1;class qd extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Xe($n,jn,t,e);n.layers=this.layers,this.add(n);const s=new Xe($n,jn,t,e);s.layers=this.layers,this.add(s);const a=new Xe($n,jn,t,e);a.layers=this.layers,this.add(a);const o=new Xe($n,jn,t,e);o.layers=this.layers,this.add(o);const l=new Xe($n,jn,t,e);l.layers=this.layers,this.add(l);const c=new Xe($n,jn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===na)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class iu extends Fe{constructor(t,e,i,n,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xd extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new iu(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ot(5,5,5),s=new ye({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He,blending:De});s.uniforms.tEquirect.value=e;const a=new Tt(n,s),o=e.minFilter;return e.minFilter===on&&(e.minFilter=Pi),new qd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}}const Fa=new T,Yd=new T,$d=new Yt;class Sn{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Fa.subVectors(i,e).cross(Yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Fa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||$d.getNormalMatrix(t),n=this.coplanarPoint(Fa).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xn=new dn,br=new T;class ha{constructor(t=new Sn,e=new Sn,i=new Sn,n=new Sn,s=new Sn,a=new Sn){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vi){const i=this.planes,n=t.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],x=n[13],_=n[14],y=n[15];if(i[0].setComponents(l-s,d-c,m-f,y-p).normalize(),i[1].setComponents(l+s,d+c,m+f,y+p).normalize(),i[2].setComponents(l+a,d+h,m+g,y+x).normalize(),i[3].setComponents(l-a,d-h,m-g,y-x).normalize(),i[4].setComponents(l-o,d-u,m-v,y-_).normalize(),e===Vi)i[5].setComponents(l+o,d+u,m+v,y+_).normalize();else if(e===na)i[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xn)}intersectsSprite(t){return xn.center.set(0,0,0),xn.radius=.7071067811865476,xn.applyMatrix4(t.matrixWorld),this.intersectsSphere(xn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(br.x=n.normal.x>0?t.max.x:t.min.x,br.y=n.normal.y>0?t.max.y:t.min.y,br.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function nu(){let r=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function jd(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}class Ke extends be{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const x=p*d-a;for(let _=0;_<c;_++){const y=_*u-s;g.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const _=x+c*p,y=x+c*(p+1),P=x+1+c*(p+1),C=x+1+c*p;f.push(_,y,C),f.push(y,P,C)}this.setIndex(f),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.width,t.height,t.widthSegments,t.heightSegments)}}var Kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nf=`#ifdef USE_AOMAP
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
#endif`,sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rf=`#ifdef USE_BATCHING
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
#endif`,af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,of=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hf=`#ifdef USE_IRIDESCENCE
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
#endif`,uf=`#ifdef USE_BUMPMAP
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_f=`#define PI 3.141592653589793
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
} // validated`,Mf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bf=`vec3 transformedNormal = objectNormal;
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
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Af="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Of=`#ifdef USE_GRADIENTMAP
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
}`,zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vf=`uniform bool receiveShadow;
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
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$f=`PhysicalMaterial material;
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
#endif`,jf=`struct PhysicalMaterial {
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
}`,Kf=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ap=`#if defined( USE_POINTS_UV )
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
#endif`,op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`#ifdef USE_MORPHTARGETS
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
#endif`,fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yp=`#ifdef USE_NORMALMAP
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
#endif`,_p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Up=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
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
}`,n0=`#if DEPTH_PACKING == 3200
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
}`,s0=`#define DISTANCE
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
}`,r0=`#define DISTANCE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`uniform float scale;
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,u0=`uniform vec3 diffuse;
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
}`,d0=`#define LAMBERT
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
}`,f0=`#define LAMBERT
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
}`,p0=`#define MATCAP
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
}`,m0=`#define MATCAP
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
}`,g0=`#define NORMAL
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
}`,v0=`#define NORMAL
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
}`,x0=`#define PHONG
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
}`,y0=`#define PHONG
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
}`,_0=`#define STANDARD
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
}`,M0=`#define STANDARD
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
}`,b0=`#define TOON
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
}`,w0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,T0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,A0=`uniform vec3 color;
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
}`,C0=`uniform float rotation;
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
}`,R0=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Kd,alphahash_pars_fragment:Zd,alphamap_fragment:Jd,alphamap_pars_fragment:Qd,alphatest_fragment:tf,alphatest_pars_fragment:ef,aomap_fragment:nf,aomap_pars_fragment:sf,batching_pars_vertex:rf,batching_vertex:af,begin_vertex:of,beginnormal_vertex:lf,bsdfs:cf,iridescence_fragment:hf,bumpmap_pars_fragment:uf,clipping_planes_fragment:df,clipping_planes_pars_fragment:ff,clipping_planes_pars_vertex:pf,clipping_planes_vertex:mf,color_fragment:gf,color_pars_fragment:vf,color_pars_vertex:xf,color_vertex:yf,common:_f,cube_uv_reflection_fragment:Mf,defaultnormal_vertex:bf,displacementmap_pars_vertex:wf,displacementmap_vertex:Sf,emissivemap_fragment:Tf,emissivemap_pars_fragment:Ef,colorspace_fragment:Af,colorspace_pars_fragment:Cf,envmap_fragment:Rf,envmap_common_pars_fragment:Pf,envmap_pars_fragment:Df,envmap_pars_vertex:Lf,envmap_physical_pars_fragment:Gf,envmap_vertex:If,fog_vertex:kf,fog_pars_vertex:Uf,fog_fragment:Nf,fog_pars_fragment:Ff,gradientmap_pars_fragment:Of,lightmap_pars_fragment:zf,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:Hf,lights_pars_begin:Vf,lights_toon_fragment:Wf,lights_toon_pars_fragment:qf,lights_phong_fragment:Xf,lights_phong_pars_fragment:Yf,lights_physical_fragment:$f,lights_physical_pars_fragment:jf,lights_fragment_begin:Kf,lights_fragment_maps:Zf,lights_fragment_end:Jf,logdepthbuf_fragment:Qf,logdepthbuf_pars_fragment:tp,logdepthbuf_pars_vertex:ep,logdepthbuf_vertex:ip,map_fragment:np,map_pars_fragment:sp,map_particle_fragment:rp,map_particle_pars_fragment:ap,metalnessmap_fragment:op,metalnessmap_pars_fragment:lp,morphinstance_vertex:cp,morphcolor_vertex:hp,morphnormal_vertex:up,morphtarget_pars_vertex:dp,morphtarget_vertex:fp,normal_fragment_begin:pp,normal_fragment_maps:mp,normal_pars_fragment:gp,normal_pars_vertex:vp,normal_vertex:xp,normalmap_pars_fragment:yp,clearcoat_normal_fragment_begin:_p,clearcoat_normal_fragment_maps:Mp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:wp,opaque_fragment:Sp,packing:Tp,premultiplied_alpha_fragment:Ep,project_vertex:Ap,dithering_fragment:Cp,dithering_pars_fragment:Rp,roughnessmap_fragment:Pp,roughnessmap_pars_fragment:Dp,shadowmap_pars_fragment:Lp,shadowmap_pars_vertex:Ip,shadowmap_vertex:kp,shadowmask_pars_fragment:Up,skinbase_vertex:Np,skinning_pars_vertex:Fp,skinning_vertex:Op,skinnormal_vertex:zp,specularmap_fragment:Bp,specularmap_pars_fragment:Hp,tonemapping_fragment:Vp,tonemapping_pars_fragment:Gp,transmission_fragment:Wp,transmission_pars_fragment:qp,uv_pars_fragment:Xp,uv_pars_vertex:Yp,uv_vertex:$p,worldpos_vertex:jp,background_vert:Kp,background_frag:Zp,backgroundCube_vert:Jp,backgroundCube_frag:Qp,cube_vert:t0,cube_frag:e0,depth_vert:i0,depth_frag:n0,distanceRGBA_vert:s0,distanceRGBA_frag:r0,equirect_vert:a0,equirect_frag:o0,linedashed_vert:l0,linedashed_frag:c0,meshbasic_vert:h0,meshbasic_frag:u0,meshlambert_vert:d0,meshlambert_frag:f0,meshmatcap_vert:p0,meshmatcap_frag:m0,meshnormal_vert:g0,meshnormal_frag:v0,meshphong_vert:x0,meshphong_frag:y0,meshphysical_vert:_0,meshphysical_frag:M0,meshtoon_vert:b0,meshtoon_frag:w0,points_vert:S0,points_frag:T0,shadow_vert:E0,shadow_frag:A0,sprite_vert:C0,sprite_frag:R0},mt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Ti={basic:{uniforms:Be([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Be([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Be([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Be([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Be([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Be([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Be([mt.points,mt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Be([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Be([mt.common,mt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Be([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Be([mt.sprite,mt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Be([mt.common,mt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Be([mt.lights,mt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Ti.physical={uniforms:Be([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const wr={r:0,b:0,g:0},yn=new di,P0=new zt;function D0(r,t,e,i,n,s,a){const o=new Vt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const y=g(x);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);const P=r.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(x,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===oa)?(h===void 0&&(h=new Tt(new ot(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:xs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),yn.copy(_.backgroundRotation),yn.x*=-1,yn.y*=-1,yn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(yn.y*=-1,yn.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(P0.makeRotationFromEuler(yn)),h.material.toneMapped=te.getTransfer(y.colorSpace)!==he,(u!==y||d!==y.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Tt(new Ke(2,2),new ye({name:"BackgroundMaterial",uniforms:xs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=te.getTransfer(y.colorSpace)!==he,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(wr,tu(r)),i.buffers.color.setClear(wr.r,wr.g,wr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m}}function L0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,a=!1;function o(M,D,z,B,Y){let Q=!1;const $=u(B,z,D);s!==$&&(s=$,c(s.object)),Q=f(M,B,z,Y),Q&&g(M,B,z,Y),Y!==null&&t.update(Y,r.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,y(M,D,z,B),Y!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,D,z){const B=z.wireframe===!0;let Y=i[M.id];Y===void 0&&(Y={},i[M.id]=Y);let Q=Y[D.id];Q===void 0&&(Q={},Y[D.id]=Q);let $=Q[B];return $===void 0&&($=d(l()),Q[B]=$),$}function d(M){const D=[],z=[],B=[];for(let Y=0;Y<e;Y++)D[Y]=0,z[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:B,object:M,attributes:{},index:null}}function f(M,D,z,B){const Y=s.attributes,Q=D.attributes;let $=0;const et=z.getAttributes();for(const q in et)if(et[q].location>=0){const pt=Y[q];let Et=Q[q];if(Et===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Et=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Et=M.instanceColor)),pt===void 0||pt.attribute!==Et||Et&&pt.data!==Et.data)return!0;$++}return s.attributesNum!==$||s.index!==B}function g(M,D,z,B){const Y={},Q=D.attributes;let $=0;const et=z.getAttributes();for(const q in et)if(et[q].location>=0){let pt=Q[q];pt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor));const Et={};Et.attribute=pt,pt&&pt.data&&(Et.data=pt.data),Y[q]=Et,$++}s.attributes=Y,s.attributesNum=$,s.index=B}function v(){const M=s.newAttributes;for(let D=0,z=M.length;D<z;D++)M[D]=0}function m(M){p(M,0)}function p(M,D){const z=s.newAttributes,B=s.enabledAttributes,Y=s.attributeDivisors;z[M]=1,B[M]===0&&(r.enableVertexAttribArray(M),B[M]=1),Y[M]!==D&&(r.vertexAttribDivisor(M,D),Y[M]=D)}function x(){const M=s.newAttributes,D=s.enabledAttributes;for(let z=0,B=D.length;z<B;z++)D[z]!==M[z]&&(r.disableVertexAttribArray(z),D[z]=0)}function _(M,D,z,B,Y,Q,$){$===!0?r.vertexAttribIPointer(M,D,z,Y,Q):r.vertexAttribPointer(M,D,z,B,Y,Q)}function y(M,D,z,B){v();const Y=B.attributes,Q=z.getAttributes(),$=D.defaultAttributeValues;for(const et in Q){const q=Q[et];if(q.location>=0){let at=Y[et];if(at===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),at!==void 0){const pt=at.normalized,Et=at.itemSize,Ut=t.get(at);if(Ut===void 0)continue;const Qt=Ut.buffer,K=Ut.type,k=Ut.bytesPerElement,H=K===r.INT||K===r.UNSIGNED_INT||at.gpuType===ul;if(at.isInterleavedBufferAttribute){const V=at.data,j=V.stride,st=at.offset;if(V.isInstancedInterleavedBuffer){for(let tt=0;tt<q.locationSize;tt++)p(q.location+tt,V.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let tt=0;tt<q.locationSize;tt++)m(q.location+tt);r.bindBuffer(r.ARRAY_BUFFER,Qt);for(let tt=0;tt<q.locationSize;tt++)_(q.location+tt,Et/q.locationSize,K,pt,j*k,(st+Et/q.locationSize*tt)*k,H)}else{if(at.isInstancedBufferAttribute){for(let V=0;V<q.locationSize;V++)p(q.location+V,at.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let V=0;V<q.locationSize;V++)m(q.location+V);r.bindBuffer(r.ARRAY_BUFFER,Qt);for(let V=0;V<q.locationSize;V++)_(q.location+V,Et/q.locationSize,K,pt,Et*k,Et/q.locationSize*V*k,H)}}else if($!==void 0){const pt=$[et];if(pt!==void 0)switch(pt.length){case 2:r.vertexAttrib2fv(q.location,pt);break;case 3:r.vertexAttrib3fv(q.location,pt);break;case 4:r.vertexAttrib4fv(q.location,pt);break;default:r.vertexAttrib1fv(q.location,pt)}}}}x()}function P(){L();for(const M in i){const D=i[M];for(const z in D){const B=D[z];for(const Y in B)h(B[Y].object),delete B[Y];delete D[z]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;const D=i[M.id];for(const z in D){const B=D[z];for(const Y in B)h(B[Y].object),delete B[Y];delete D[z]}delete i[M.id]}function A(M){for(const D in i){const z=i[D];if(z[M.id]===void 0)continue;const B=z[M.id];for(const Y in B)h(B[Y].object),delete B[Y];delete z[M.id]}}function L(){w(),a=!0,s!==n&&(s=n,c(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function I0(r,t,e){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function k0(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==ni&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const L=A===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Li&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Di&&!L)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,C=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:P,maxSamples:C}}function U0(r){const t=this;let e=null,i=0,n=!1,s=!1;const a=new Sn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const x=s?0:i,_=x*4;let y=p.clippingState||null;l.value=y,y=h(g,d,_,f);for(let P=0;P!==_;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==v;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function N0(r){let t=new WeakMap;function e(a,o){return o===wo?a.mapping=gs:o===So&&(a.mapping=vs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===wo||o===So)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Xd(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class su extends eu{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const cs=4,fc=[.125,.215,.35,.446,.526,.582],En=20,Oa=new su,pc=new Vt;let za=null,Ba=0,Ha=0,Va=!1;const Tn=(1+Math.sqrt(5))/2,Kn=1/Tn,mc=[new T(-Tn,Kn,0),new T(Tn,Kn,0),new T(-Kn,0,Tn),new T(Kn,0,Tn),new T(0,Tn,-Kn),new T(0,Tn,Kn),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Qo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){za=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(za,Ba,Ha),this._renderer.xr.enabled=Va,t.scissorTest=!1,Sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),za=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:ui,format:ni,colorSpace:bs,depthBuffer:!1},n=gc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gc(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F0(s)),this._blurMaterial=O0(s,t,e)}return n}_compileMaterial(t){const e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,i,n){const o=new Xe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(pc),h.toneMapping=cn,h.autoClear=!1;const f=new de({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new Tt(new ot,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(pc),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const _=this._cubeSize;Sr(n,x*_,p>2?_:0,_,_),h.setRenderTarget(n),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===gs||t.mapping===vs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vc());const s=n?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Sr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Oa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=mc[(n-s-1)%mc.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,n,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Tt(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*En-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):En;m>En&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${En}`);const p=[];let x=0;for(let A=0;A<En;++A){const L=A/v,w=Math.exp(-L*L/2);p.push(w),A===0?x+=w:A<m&&(x+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;const y=this._sizeLods[n],P=3*y*(n>_-cs?n-_+cs:0),C=4*(this._cubeSize-y);Sr(e,P,C,3*y,2*y),l.setRenderTarget(e),l.render(u,Oa)}}function F0(r){const t=[],e=[],i=[];let n=r;const s=r-cs+1+fc.length;for(let a=0;a<s;a++){const o=Math.pow(2,n);e.push(o);let l=1/o;a>r-cs?l=fc[a-r+cs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let C=0;C<f;C++){const A=C%3*2/3-1,L=C>2?0:-1,w=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];x.set(w,v*g*C),_.set(d,m*g*C);const M=[C,C,C,C,C,C];y.set(M,p*g*C)}const P=new be;P.setAttribute("position",new Ge(x,v)),P.setAttribute("uv",new Ge(_,m)),P.setAttribute("faceIndex",new Ge(y,p)),t.push(P),n>cs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function gc(r,t,e){const i=new je(r,t,e);return i.texture.mapping=oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sr(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function O0(r,t,e){const i=new Float32Array(En),n=new T(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:En,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:_l(),fragmentShader:`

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
		`,blending:De,depthTest:!1,depthWrite:!1})}function vc(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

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
		`,blending:De,depthTest:!1,depthWrite:!1})}function xc(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:De,depthTest:!1,depthWrite:!1})}function _l(){return`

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
	`}function z0(r){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===wo||l===So,h=l===gs||l===vs;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Qo(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Qo(r)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function B0(r){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Ws("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function H0(r,t,e,i){const n={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete n[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],r.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],r.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let _=0,y=x.length;_<y;_+=3){const P=x[_+0],C=x[_+1],A=x[_+2];d.push(P,C,C,A,A,P)}}else if(g!==void 0){const x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){const P=_+0,C=_+1,A=_+2;d.push(P,C,C,A,A,P)}}else return;const m=new(jh(d)?Qh:yl)(d,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function V0(r,t,e){let i;function n(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(i,f,s,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(i,f,s,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function G0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function W0(r,t,e){const i=new WeakMap,n=new re;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let M=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let P=o.attributes.position.count*y,C=1;P>t.maxTextureSize&&(C=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*C*4*u),L=new Zh(A,P,C,u);L.type=Di,L.needsUpdate=!0;const w=y*4;for(let D=0;D<u;D++){const z=p[D],B=x[D],Y=_[D],Q=P*C*4*D;for(let $=0;$<z.count;$++){const et=$*w;g===!0&&(n.fromBufferAttribute(z,$),A[Q+et+0]=n.x,A[Q+et+1]=n.y,A[Q+et+2]=n.z,A[Q+et+3]=0),v===!0&&(n.fromBufferAttribute(B,$),A[Q+et+4]=n.x,A[Q+et+5]=n.y,A[Q+et+6]=n.z,A[Q+et+7]=0),m===!0&&(n.fromBufferAttribute(Y,$),A[Q+et+8]=n.x,A[Q+et+9]=n.y,A[Q+et+10]=n.z,A[Q+et+11]=Y.itemSize===4?n.w:1)}}d={count:u,texture:L,size:new ut(P,C)},i.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function q0(r,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}class Ml extends Fe{constructor(t,e,i,n,s,a,o,l,c,h=fs){if(h!==fs&&h!==In)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===fs&&(i=Dn),i===void 0&&h===In&&(i=Ln),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ru=new Fe,yc=new Ml(1,1),au=new Zh,ou=new Dd,lu=new iu,_c=[],Mc=[],bc=new Float32Array(16),wc=new Float32Array(9),Sc=new Float32Array(4);function Ts(r,t,e){const i=r[0];if(i<=0||i>0)return r;const n=t*e;let s=_c[n];if(s===void 0&&(s=new Float32Array(n),_c[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Te(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ee(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function ua(r,t){let e=Mc[t];e===void 0&&(e=new Int32Array(t),Mc[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function X0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Y0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2fv(this.addr,t),Ee(e,t)}}function $0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;r.uniform3fv(this.addr,t),Ee(e,t)}}function j0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4fv(this.addr,t),Ee(e,t)}}function K0(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,i))return;Sc.set(i),r.uniformMatrix2fv(this.addr,!1,Sc),Ee(e,i)}}function Z0(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,i))return;wc.set(i),r.uniformMatrix3fv(this.addr,!1,wc),Ee(e,i)}}function J0(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,i))return;bc.set(i),r.uniformMatrix4fv(this.addr,!1,bc),Ee(e,i)}}function Q0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function tm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2iv(this.addr,t),Ee(e,t)}}function em(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;r.uniform3iv(this.addr,t),Ee(e,t)}}function im(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4iv(this.addr,t),Ee(e,t)}}function nm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function sm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2uiv(this.addr,t),Ee(e,t)}}function rm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;r.uniform3uiv(this.addr,t),Ee(e,t)}}function am(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4uiv(this.addr,t),Ee(e,t)}}function om(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(yc.compareFunction=$h,s=yc):s=ru,e.setTexture2D(t||s,n)}function lm(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||ou,n)}function cm(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||lu,n)}function hm(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||au,n)}function um(r){switch(r){case 5126:return X0;case 35664:return Y0;case 35665:return $0;case 35666:return j0;case 35674:return K0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return Q0;case 35667:case 35671:return tm;case 35668:case 35672:return em;case 35669:case 35673:return im;case 5125:return nm;case 36294:return sm;case 36295:return rm;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return hm}}function dm(r,t){r.uniform1fv(this.addr,t)}function fm(r,t){const e=Ts(t,this.size,2);r.uniform2fv(this.addr,e)}function pm(r,t){const e=Ts(t,this.size,3);r.uniform3fv(this.addr,e)}function mm(r,t){const e=Ts(t,this.size,4);r.uniform4fv(this.addr,e)}function gm(r,t){const e=Ts(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function vm(r,t){const e=Ts(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function xm(r,t){const e=Ts(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function ym(r,t){r.uniform1iv(this.addr,t)}function _m(r,t){r.uniform2iv(this.addr,t)}function Mm(r,t){r.uniform3iv(this.addr,t)}function bm(r,t){r.uniform4iv(this.addr,t)}function wm(r,t){r.uniform1uiv(this.addr,t)}function Sm(r,t){r.uniform2uiv(this.addr,t)}function Tm(r,t){r.uniform3uiv(this.addr,t)}function Em(r,t){r.uniform4uiv(this.addr,t)}function Am(r,t,e){const i=this.cache,n=t.length,s=ua(e,n);Te(i,s)||(r.uniform1iv(this.addr,s),Ee(i,s));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||ru,s[a])}function Cm(r,t,e){const i=this.cache,n=t.length,s=ua(e,n);Te(i,s)||(r.uniform1iv(this.addr,s),Ee(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||ou,s[a])}function Rm(r,t,e){const i=this.cache,n=t.length,s=ua(e,n);Te(i,s)||(r.uniform1iv(this.addr,s),Ee(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||lu,s[a])}function Pm(r,t,e){const i=this.cache,n=t.length,s=ua(e,n);Te(i,s)||(r.uniform1iv(this.addr,s),Ee(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||au,s[a])}function Dm(r){switch(r){case 5126:return dm;case 35664:return fm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return vm;case 35676:return xm;case 5124:case 35670:return ym;case 35667:case 35671:return _m;case 35668:case 35672:return Mm;case 35669:case 35673:return bm;case 5125:return wm;case 36294:return Sm;case 36295:return Tm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Pm}}class Lm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=um(e.type)}}class Im{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dm(e.type)}}class km{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const Ga=/(\w+)(\])?(\[|\.)?/g;function Tc(r,t){r.seq.push(t),r.map[t.id]=t}function Um(r,t,e){const i=r.name,n=i.length;for(Ga.lastIndex=0;;){const s=Ga.exec(i),a=Ga.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Tc(e,c===void 0?new Lm(o,r,t):new Im(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new km(o),Tc(e,u)),e=u}}}class ta{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),a=t.getUniformLocation(e,s.name);Um(s,a,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function Ec(r,t,e){const i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}const Nm=37297;let Fm=0;function Om(r,t){const e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Ac=new Yt;function zm(r){te._getMatrix(Ac,te.workingColorSpace,r);const t=`mat3( ${Ac.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(r)){case la:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Cc(r,t,e){const i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+Om(r.getShaderSource(t),a)}else return n}function Bm(r,t){const e=zm(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hm(r,t){let e;switch(t){case Lh:e="Linear";break;case Ih:e="Reinhard";break;case kh:e="Cineon";break;case hl:e="ACESFilmic";break;case Uh:e="AgX";break;case Nh:e="Neutral";break;case cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tr=new T;function Vm(){te.getLuminanceCoefficients(Tr);const r=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gm(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function Wm(r){const t=[];for(const e in r){const i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qm(r,t){const e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(t,n),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function qs(r){return r!==""}function Rc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(r){return r.replace(Xm,$m)}const Ym=new Map;function $m(r,t){let e=jt[t];if(e===void 0){const i=Ym.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tl(e)}const jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(r){return r.replace(jm,Km)}function Km(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Lc(r){let t=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Zm(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Hi&&(t="SHADOWMAP_TYPE_VSM"),t}function Jm(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case gs:case vs:t="ENVMAP_TYPE_CUBE";break;case oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qm(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case vs:t="ENVMAP_MODE_REFRACTION";break}return t}function tg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Dh:t="ENVMAP_BLENDING_MULTIPLY";break;case od:t="ENVMAP_BLENDING_MIX";break;case ld:t="ENVMAP_BLENDING_ADD";break}return t}function eg(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function ig(r,t,e,i){const n=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Zm(e),c=Jm(e),h=Qm(e),u=tg(e),d=eg(e),f=Gm(e),g=Wm(s),v=n.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),p.length>0&&(p+=`
`)):(m=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),p=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cn?"#define TONE_MAPPING":"",e.toneMapping!==cn?jt.tonemapping_pars_fragment:"",e.toneMapping!==cn?Hm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Bm("linearToOutputTexel",e.outputColorSpace),Vm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),a=tl(a),a=Rc(a,e),a=Pc(a,e),o=tl(o),o=Rc(o,e),o=Pc(o,e),a=Dc(a),o=Dc(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=x+m+a,y=x+p+o,P=Ec(n,n.VERTEX_SHADER,_),C=Ec(n,n.FRAGMENT_SHADER,y);n.attachShader(v,P),n.attachShader(v,C),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(D){if(r.debug.checkShaderErrors){const z=n.getProgramInfoLog(v).trim(),B=n.getShaderInfoLog(P).trim(),Y=n.getShaderInfoLog(C).trim();let Q=!0,$=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,P,C);else{const et=Cc(n,P,"vertex"),q=Cc(n,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+et+`
`+q)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||Y==="")&&($=!1);$&&(D.diagnostics={runnable:Q,programLog:z,vertexShader:{log:B,prefix:m},fragmentShader:{log:Y,prefix:p}})}n.deleteShader(P),n.deleteShader(C),L=new ta(n,v),w=qm(n,v)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(v,Nm)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=C,this}let ng=0;class sg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new rg(t),e.set(t,i)),i}}class rg{constructor(t){this.id=ng++,this.code=t,this.usedTimes=0}}function ag(r,t,e,i,n,s,a){const o=new xl,l=new sg,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,D,z,B){const Y=z.fog,Q=B.geometry,$=w.isMeshStandardMaterial?z.environment:null,et=(w.isMeshStandardMaterial?e:t).get(w.envMap||$),q=et&&et.mapping===oa?et.image.height:null,at=g[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const pt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Et=pt!==void 0?pt.length:0;let Ut=0;Q.morphAttributes.position!==void 0&&(Ut=1),Q.morphAttributes.normal!==void 0&&(Ut=2),Q.morphAttributes.color!==void 0&&(Ut=3);let Qt,K,k,H;if(at){const le=Ti[at];Qt=le.vertexShader,K=le.fragmentShader}else Qt=w.vertexShader,K=w.fragmentShader,l.update(w),k=l.getVertexShaderID(w),H=l.getFragmentShaderID(w);const V=r.getRenderTarget(),j=r.state.buffers.depth.getReversed(),st=B.isInstancedMesh===!0,tt=B.isBatchedMesh===!0,Bt=!!w.map,ct=!!w.matcap,Nt=!!et,I=!!w.aoMap,$t=!!w.lightMap,Mt=!!w.bumpMap,At=!!w.normalMap,dt=!!w.displacementMap,kt=!!w.emissiveMap,bt=!!w.metalnessMap,R=!!w.roughnessMap,b=w.anisotropy>0,O=w.clearcoat>0,Z=w.dispersion>0,it=w.iridescence>0,J=w.sheen>0,wt=w.transmission>0,ht=b&&!!w.anisotropyMap,gt=O&&!!w.clearcoatMap,Wt=O&&!!w.clearcoatNormalMap,rt=O&&!!w.clearcoatRoughnessMap,vt=it&&!!w.iridescenceMap,Lt=it&&!!w.iridescenceThicknessMap,Ft=J&&!!w.sheenColorMap,St=J&&!!w.sheenRoughnessMap,Zt=!!w.specularMap,Ot=!!w.specularColorMap,ie=!!w.specularIntensityMap,U=wt&&!!w.transmissionMap,ft=wt&&!!w.thicknessMap,X=!!w.gradientMap,nt=!!w.alphaMap,_t=w.alphaTest>0,xt=!!w.alphaHash,qt=!!w.extensions;let xe=cn;w.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(xe=r.toneMapping);const ke={shaderID:at,shaderType:w.type,shaderName:w.name,vertexShader:Qt,fragmentShader:K,defines:w.defines,customVertexShaderID:k,customFragmentShaderID:H,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:tt,batchingColor:tt&&B._colorsTexture!==null,instancing:st,instancingColor:st&&B.instanceColor!==null,instancingMorph:st&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:V===null?r.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:bs,alphaToCoverage:!!w.alphaToCoverage,map:Bt,matcap:ct,envMap:Nt,envMapMode:Nt&&et.mapping,envMapCubeUVHeight:q,aoMap:I,lightMap:$t,bumpMap:Mt,normalMap:At,displacementMap:d&&dt,emissiveMap:kt,normalMapObjectSpace:At&&w.normalMapType===pd,normalMapTangentSpace:At&&w.normalMapType===vl,metalnessMap:bt,roughnessMap:R,anisotropy:b,anisotropyMap:ht,clearcoat:O,clearcoatMap:gt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:rt,dispersion:Z,iridescence:it,iridescenceMap:vt,iridescenceThicknessMap:Lt,sheen:J,sheenColorMap:Ft,sheenRoughnessMap:St,specularMap:Zt,specularColorMap:Ot,specularIntensityMap:ie,transmission:wt,transmissionMap:U,thicknessMap:ft,gradientMap:X,opaque:w.transparent===!1&&w.blending===ds&&w.alphaToCoverage===!1,alphaMap:nt,alphaTest:_t,alphaHash:xt,combine:w.combine,mapUv:Bt&&v(w.map.channel),aoMapUv:I&&v(w.aoMap.channel),lightMapUv:$t&&v(w.lightMap.channel),bumpMapUv:Mt&&v(w.bumpMap.channel),normalMapUv:At&&v(w.normalMap.channel),displacementMapUv:dt&&v(w.displacementMap.channel),emissiveMapUv:kt&&v(w.emissiveMap.channel),metalnessMapUv:bt&&v(w.metalnessMap.channel),roughnessMapUv:R&&v(w.roughnessMap.channel),anisotropyMapUv:ht&&v(w.anisotropyMap.channel),clearcoatMapUv:gt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:St&&v(w.sheenRoughnessMap.channel),specularMapUv:Zt&&v(w.specularMap.channel),specularColorMapUv:Ot&&v(w.specularColorMap.channel),specularIntensityMapUv:ie&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:ft&&v(w.thicknessMap.channel),alphaMapUv:nt&&v(w.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(At||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Q.attributes.uv&&(Bt||nt),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:j,skinning:B.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:xe,decodeVideoTexture:Bt&&w.map.isVideoTexture===!0&&te.getTransfer(w.map.colorSpace)===he,decodeVideoTextureEmissive:kt&&w.emissiveMap.isVideoTexture===!0&&te.getTransfer(w.emissiveMap.colorSpace)===he,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===yi,flipSided:w.side===He,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&w.extensions.multiDraw===!0||tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)M.push(D),M.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(x(M,w),_(M,w),M.push(r.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function x(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){const M=g[w.type];let D;if(M){const z=Ti[M];D=Ci.clone(z.uniforms)}else D=w.uniforms;return D}function P(w,M){let D;for(let z=0,B=h.length;z<B;z++){const Y=h[z];if(Y.cacheKey===M){D=Y,++D.usedTimes;break}}return D===void 0&&(D=new ig(r,M,w,s),h.push(D)),D}function C(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:L}}function og(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function lg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Ic(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function kc(){const r=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(u,d,f,g,v,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=a(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||lg),i.length>1&&i.sort(d||Ic),n.length>1&&n.sort(d||Ic)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:h,sort:c}}function cg(){let r=new WeakMap;function t(i,n){const s=r.get(i);let a;return s===void 0?(a=new kc,r.set(i,[a])):n>=s.length?(a=new kc,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function hg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Vt};break;case"SpotLight":e={position:new T,direction:new T,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new T,halfWidth:new T,halfHeight:new T};break}return r[t.id]=e,e}}}function ug(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let dg=0;function fg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function pg(r){const t=new hg,e=ug(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new T);const n=new T,s=new zt,a=new zt;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,_=0,y=0,P=0,C=0,A=0;c.sort(fg);for(let w=0,M=c.length;w<M;w++){const D=c[w],z=D.color,B=D.intensity,Y=D.distance,Q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*B,u+=z.g*B,d+=z.b*B;else if(D.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(D.sh.coefficients[$],B);A++}else if(D.isDirectionalLight){const $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const et=D.shadow,q=e.get(D);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,i.directionalShadow[f]=q,i.directionalShadowMap[f]=Q,i.directionalShadowMatrix[f]=D.shadow.matrix,x++}i.directional[f]=$,f++}else if(D.isSpotLight){const $=t.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(z).multiplyScalar(B),$.distance=Y,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,i.spot[v]=$;const et=D.shadow;if(D.map&&(i.spotLightMap[P]=D.map,P++,et.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[v]=et.matrix,D.castShadow){const q=e.get(D);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=Q,y++}v++}else if(D.isRectAreaLight){const $=t.get(D);$.color.copy(z).multiplyScalar(B),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=$,m++}else if(D.isPointLight){const $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){const et=D.shadow,q=e.get(D);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,q.shadowCameraNear=et.camera.near,q.shadowCameraFar=et.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=D.shadow.matrix,_++}i.point[g]=$,g++}else if(D.isHemisphereLight){const $=t.get(D);$.skyColor.copy(D.color).multiplyScalar(B),$.groundColor.copy(D.groundColor).multiplyScalar(B),i.hemi[p]=$,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const L=i.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==x||L.numPointShadows!==_||L.numSpotShadows!==y||L.numSpotMaps!==P||L.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+P-C,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,L.directionalLength=f,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=x,L.numPointShadows=_,L.numSpotShadows=y,L.numSpotMaps=P,L.numLightProbes=A,i.version=dg++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const _=c[p];if(_.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),u++}else if(_.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Uc(r){const t=new pg(r),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function mg(r){let t=new WeakMap;function e(n,s=0){const a=t.get(n);let o;return a===void 0?(o=new Uc(r),t.set(n,[o])):s>=a.length?(o=new Uc(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class gg extends fn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vg extends fn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`;function _g(r,t,e){let i=new ha;const n=new ut,s=new ut,a=new re,o=new gg({depthPacking:fd}),l=new vg,c={},h=e.maxTextureSize,u={[hn]:He,[He]:hn,[yi]:yi},d=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:xg,fragmentShader:yg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Tt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let p=this.type;this.render=function(C,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const w=r.getRenderTarget(),M=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),z=r.state;z.setBlending(De),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=p!==Hi&&this.type===Hi,Y=p===Hi&&this.type!==Hi;for(let Q=0,$=C.length;Q<$;Q++){const et=C[Q],q=et.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;n.copy(q.mapSize);const at=q.getFrameExtents();if(n.multiply(at),s.copy(q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/at.x),n.x=s.x*at.x,q.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/at.y),n.y=s.y*at.y,q.mapSize.y=s.y)),q.map===null||B===!0||Y===!0){const Et=this.type!==Hi?{minFilter:Ve,magFilter:Ve}:{};q.map!==null&&q.map.dispose(),q.map=new je(n.x,n.y,Et),q.map.texture.name=et.name+".shadowMap",q.camera.updateProjectionMatrix()}r.setRenderTarget(q.map),r.clear();const pt=q.getViewportCount();for(let Et=0;Et<pt;Et++){const Ut=q.getViewport(Et);a.set(s.x*Ut.x,s.y*Ut.y,s.x*Ut.z,s.y*Ut.w),z.viewport(a),q.updateMatrices(et,Et),i=q.getFrustum(),y(A,L,q.camera,et,this.type)}q.isPointLightShadow!==!0&&this.type===Hi&&x(q,L),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(w,M,D)};function x(C,A){const L=t.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new je(n.x,n.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,r.setRenderTarget(C.mapPass),r.clear(),r.renderBufferDirect(A,null,L,d,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,r.setRenderTarget(C.map),r.clear(),r.renderBufferDirect(A,null,L,f,v,null)}function _(C,A,L,w){let M=null;const D=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)M=D;else if(M=L.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=M.uuid,B=A.uuid;let Y=c[z];Y===void 0&&(Y={},c[z]=Y);let Q=Y[B];Q===void 0&&(Q=M.clone(),Y[B]=Q,A.addEventListener("dispose",P)),M=Q}if(M.visible=A.visible,M.wireframe=A.wireframe,w===Hi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=r.properties.get(M);z.light=L}return M}function y(C,A,L,w,M){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===Hi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);const B=t.update(C),Y=C.material;if(Array.isArray(Y)){const Q=B.groups;for(let $=0,et=Q.length;$<et;$++){const q=Q[$],at=Y[q.materialIndex];if(at&&at.visible){const pt=_(C,at,w,M);C.onBeforeShadow(r,C,A,L,B,pt,q),r.renderBufferDirect(L,null,B,pt,C,q),C.onAfterShadow(r,C,A,L,B,pt,q)}}}else if(Y.visible){const Q=_(C,Y,w,M);C.onBeforeShadow(r,C,A,L,B,Q,null),r.renderBufferDirect(L,null,B,Q,C,null),C.onAfterShadow(r,C,A,L,B,Q,null)}}const z=C.children;for(let B=0,Y=z.length;B<Y;B++)y(z[B],A,L,w,M)}function P(C){C.target.removeEventListener("dispose",P);for(const L in c){const w=c[L],M=C.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Mg={[go]:vo,[xo]:Mo,[yo]:bo,[ms]:_o,[vo]:go,[Mo]:xo,[bo]:yo,[_o]:ms};function bg(r,t){function e(){let U=!1;const ft=new re;let X=null;const nt=new re(0,0,0,0);return{setMask:function(_t){X!==_t&&!U&&(r.colorMask(_t,_t,_t,_t),X=_t)},setLocked:function(_t){U=_t},setClear:function(_t,xt,qt,xe,ke){ke===!0&&(_t*=xe,xt*=xe,qt*=xe),ft.set(_t,xt,qt,xe),nt.equals(ft)===!1&&(r.clearColor(_t,xt,qt,xe),nt.copy(ft))},reset:function(){U=!1,X=null,nt.set(-1,0,0,0)}}}function i(){let U=!1,ft=!1,X=null,nt=null,_t=null;return{setReversed:function(xt){if(ft!==xt){const qt=t.get("EXT_clip_control");ft?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const xe=_t;_t=null,this.setClear(xe)}ft=xt},getReversed:function(){return ft},setTest:function(xt){xt?V(r.DEPTH_TEST):j(r.DEPTH_TEST)},setMask:function(xt){X!==xt&&!U&&(r.depthMask(xt),X=xt)},setFunc:function(xt){if(ft&&(xt=Mg[xt]),nt!==xt){switch(xt){case go:r.depthFunc(r.NEVER);break;case vo:r.depthFunc(r.ALWAYS);break;case xo:r.depthFunc(r.LESS);break;case ms:r.depthFunc(r.LEQUAL);break;case yo:r.depthFunc(r.EQUAL);break;case _o:r.depthFunc(r.GEQUAL);break;case Mo:r.depthFunc(r.GREATER);break;case bo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}nt=xt}},setLocked:function(xt){U=xt},setClear:function(xt){_t!==xt&&(ft&&(xt=1-xt),r.clearDepth(xt),_t=xt)},reset:function(){U=!1,X=null,nt=null,_t=null,ft=!1}}}function n(){let U=!1,ft=null,X=null,nt=null,_t=null,xt=null,qt=null,xe=null,ke=null;return{setTest:function(le){U||(le?V(r.STENCIL_TEST):j(r.STENCIL_TEST))},setMask:function(le){ft!==le&&!U&&(r.stencilMask(le),ft=le)},setFunc:function(le,fi,Ii){(X!==le||nt!==fi||_t!==Ii)&&(r.stencilFunc(le,fi,Ii),X=le,nt=fi,_t=Ii)},setOp:function(le,fi,Ii){(xt!==le||qt!==fi||xe!==Ii)&&(r.stencilOp(le,fi,Ii),xt=le,qt=fi,xe=Ii)},setLocked:function(le){U=le},setClear:function(le){ke!==le&&(r.clearStencil(le),ke=le)},reset:function(){U=!1,ft=null,X=null,nt=null,_t=null,xt=null,qt=null,xe=null,ke=null}}}const s=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,P=null,C=null,A=new Vt(0,0,0),L=0,w=!1,M=null,D=null,z=null,B=null,Y=null;const Q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,et=0;const q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=et>=2);let at=null,pt={};const Et=r.getParameter(r.SCISSOR_BOX),Ut=r.getParameter(r.VIEWPORT),Qt=new re().fromArray(Et),K=new re().fromArray(Ut);function k(U,ft,X,nt){const _t=new Uint8Array(4),xt=r.createTexture();r.bindTexture(U,xt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let qt=0;qt<X;qt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(ft,0,r.RGBA,1,1,nt,0,r.RGBA,r.UNSIGNED_BYTE,_t):r.texImage2D(ft+qt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_t);return xt}const H={};H[r.TEXTURE_2D]=k(r.TEXTURE_2D,r.TEXTURE_2D,1),H[r.TEXTURE_CUBE_MAP]=k(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[r.TEXTURE_2D_ARRAY]=k(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),H[r.TEXTURE_3D]=k(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),V(r.DEPTH_TEST),a.setFunc(ms),Mt(!1),At(Hl),V(r.CULL_FACE),I(De);function V(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function j(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function st(U,ft){return u[U]!==ft?(r.bindFramebuffer(U,ft),u[U]=ft,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ft),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ft),!0):!1}function tt(U,ft){let X=f,nt=!1;if(U){X=d.get(ft),X===void 0&&(X=[],d.set(ft,X));const _t=U.textures;if(X.length!==_t.length||X[0]!==r.COLOR_ATTACHMENT0){for(let xt=0,qt=_t.length;xt<qt;xt++)X[xt]=r.COLOR_ATTACHMENT0+xt;X.length=_t.length,nt=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,nt=!0);nt&&r.drawBuffers(X)}function Bt(U){return g!==U?(r.useProgram(U),g=U,!0):!1}const ct={[_i]:r.FUNC_ADD,[Yu]:r.FUNC_SUBTRACT,[$u]:r.FUNC_REVERSE_SUBTRACT};ct[ju]=r.MIN,ct[Ku]=r.MAX;const Nt={[Gs]:r.ZERO,[Zu]:r.ONE,[Ju]:r.SRC_COLOR,[uo]:r.SRC_ALPHA,[id]:r.SRC_ALPHA_SATURATE,[mo]:r.DST_COLOR,[po]:r.DST_ALPHA,[Qu]:r.ONE_MINUS_SRC_COLOR,[fo]:r.ONE_MINUS_SRC_ALPHA,[ed]:r.ONE_MINUS_DST_COLOR,[td]:r.ONE_MINUS_DST_ALPHA,[nd]:r.CONSTANT_COLOR,[sd]:r.ONE_MINUS_CONSTANT_COLOR,[rd]:r.CONSTANT_ALPHA,[ad]:r.ONE_MINUS_CONSTANT_ALPHA};function I(U,ft,X,nt,_t,xt,qt,xe,ke,le){if(U===De){v===!0&&(j(r.BLEND),v=!1);return}if(v===!1&&(V(r.BLEND),v=!0),U!==Ph){if(U!==m||le!==w){if((p!==_i||y!==_i)&&(r.blendEquation(r.FUNC_ADD),p=_i,y=_i),le)switch(U){case ds:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case qi:r.blendFunc(r.ONE,r.ONE);break;case Vl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Gl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ds:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case qi:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Vl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Gl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,_=null,P=null,C=null,A.set(0,0,0),L=0,m=U,w=le}return}_t=_t||ft,xt=xt||X,qt=qt||nt,(ft!==p||_t!==y)&&(r.blendEquationSeparate(ct[ft],ct[_t]),p=ft,y=_t),(X!==x||nt!==_||xt!==P||qt!==C)&&(r.blendFuncSeparate(Nt[X],Nt[nt],Nt[xt],Nt[qt]),x=X,_=nt,P=xt,C=qt),(xe.equals(A)===!1||ke!==L)&&(r.blendColor(xe.r,xe.g,xe.b,ke),A.copy(xe),L=ke),m=U,w=!1}function $t(U,ft){U.side===yi?j(r.CULL_FACE):V(r.CULL_FACE);let X=U.side===He;ft&&(X=!X),Mt(X),U.blending===ds&&U.transparent===!1?I(De):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const nt=U.stencilWrite;o.setTest(nt),nt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),kt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?V(r.SAMPLE_ALPHA_TO_COVERAGE):j(r.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(U){M!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),M=U)}function At(U){U!==qu?(V(r.CULL_FACE),U!==D&&(U===Hl?r.cullFace(r.BACK):U===Xu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):j(r.CULL_FACE),D=U}function dt(U){U!==z&&($&&r.lineWidth(U),z=U)}function kt(U,ft,X){U?(V(r.POLYGON_OFFSET_FILL),(B!==ft||Y!==X)&&(r.polygonOffset(ft,X),B=ft,Y=X)):j(r.POLYGON_OFFSET_FILL)}function bt(U){U?V(r.SCISSOR_TEST):j(r.SCISSOR_TEST)}function R(U){U===void 0&&(U=r.TEXTURE0+Q-1),at!==U&&(r.activeTexture(U),at=U)}function b(U,ft,X){X===void 0&&(at===null?X=r.TEXTURE0+Q-1:X=at);let nt=pt[X];nt===void 0&&(nt={type:void 0,texture:void 0},pt[X]=nt),(nt.type!==U||nt.texture!==ft)&&(at!==X&&(r.activeTexture(X),at=X),r.bindTexture(U,ft||H[U]),nt.type=U,nt.texture=ft)}function O(){const U=pt[at];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(U){Qt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Qt.copy(U))}function St(U){K.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function Zt(U,ft){let X=c.get(ft);X===void 0&&(X=new WeakMap,c.set(ft,X));let nt=X.get(U);nt===void 0&&(nt=r.getUniformBlockIndex(ft,U.name),X.set(U,nt))}function Ot(U,ft){const nt=c.get(ft).get(U);l.get(ft)!==nt&&(r.uniformBlockBinding(ft,nt,U.__bindingPointIndex),l.set(ft,nt))}function ie(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},at=null,pt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,P=null,C=null,A=new Vt(0,0,0),L=0,w=!1,M=null,D=null,z=null,B=null,Y=null,Qt.set(0,0,r.canvas.width,r.canvas.height),K.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:V,disable:j,bindFramebuffer:st,drawBuffers:tt,useProgram:Bt,setBlending:I,setMaterial:$t,setFlipSided:Mt,setCullFace:At,setLineWidth:dt,setPolygonOffset:kt,setScissorTest:bt,activeTexture:R,bindTexture:b,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:it,texImage2D:vt,texImage3D:Lt,updateUBOMapping:Zt,uniformBlockBinding:Ot,texStorage2D:Wt,texStorage3D:rt,texSubImage2D:J,texSubImage3D:wt,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:Ft,viewport:St,reset:ie}}function Nc(r,t,e,i){const n=wg(i);switch(e){case Hh:return r*t;case Gh:return r*t;case Wh:return r*t*2;case qh:return r*t/n.components*n.byteLength;case pl:return r*t/n.components*n.byteLength;case Xh:return r*t*2/n.components*n.byteLength;case ml:return r*t*2/n.components*n.byteLength;case Vh:return r*t*3/n.components*n.byteLength;case ni:return r*t*4/n.components*n.byteLength;case gl:return r*t*4/n.components*n.byteLength;case jr:case Kr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Jr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ao:case Ro:return Math.max(r,16)*Math.max(t,8)/4;case Eo:case Co:return Math.max(r,8)*Math.max(t,8)/2;case Po:case Do:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Lo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case No:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Go:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case qo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Qr:case Yo:case $o:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Yh:case jo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ko:case Zo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wg(r){switch(r){case Li:case Oh:return{byteLength:1,components:1};case Qs:case zh:case ui:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case Dn:case ul:case Di:return{byteLength:4,components:1};case Bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Sg(r,t,e,i,n,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):ra("canvas")}function v(R,b,O){let Z=1;const it=bt(R);if((it.width>O||it.height>O)&&(Z=O/Math.max(it.width,it.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const J=Math.floor(Z*it.width),wt=Math.floor(Z*it.height);u===void 0&&(u=g(J,wt));const ht=b?g(J,wt):u;return ht.width=J,ht.height=wt,ht.getContext("2d").drawImage(R,0,0,J,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+J+"x"+wt+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){r.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(R,b,O,Z,it=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=b;if(b===r.RED&&(O===r.FLOAT&&(J=r.R32F),O===r.HALF_FLOAT&&(J=r.R16F),O===r.UNSIGNED_BYTE&&(J=r.R8)),b===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(J=r.R8UI),O===r.UNSIGNED_SHORT&&(J=r.R16UI),O===r.UNSIGNED_INT&&(J=r.R32UI),O===r.BYTE&&(J=r.R8I),O===r.SHORT&&(J=r.R16I),O===r.INT&&(J=r.R32I)),b===r.RG&&(O===r.FLOAT&&(J=r.RG32F),O===r.HALF_FLOAT&&(J=r.RG16F),O===r.UNSIGNED_BYTE&&(J=r.RG8)),b===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(J=r.RG8UI),O===r.UNSIGNED_SHORT&&(J=r.RG16UI),O===r.UNSIGNED_INT&&(J=r.RG32UI),O===r.BYTE&&(J=r.RG8I),O===r.SHORT&&(J=r.RG16I),O===r.INT&&(J=r.RG32I)),b===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(J=r.RGB8UI),O===r.UNSIGNED_SHORT&&(J=r.RGB16UI),O===r.UNSIGNED_INT&&(J=r.RGB32UI),O===r.BYTE&&(J=r.RGB8I),O===r.SHORT&&(J=r.RGB16I),O===r.INT&&(J=r.RGB32I)),b===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),O===r.UNSIGNED_INT&&(J=r.RGBA32UI),O===r.BYTE&&(J=r.RGBA8I),O===r.SHORT&&(J=r.RGBA16I),O===r.INT&&(J=r.RGBA32I)),b===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),b===r.RGBA){const wt=it?la:te.getTransfer(Z);O===r.FLOAT&&(J=r.RGBA32F),O===r.HALF_FLOAT&&(J=r.RGBA16F),O===r.UNSIGNED_BYTE&&(J=wt===he?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(R,b){let O;return R?b===null||b===Dn||b===Ln?O=r.DEPTH24_STENCIL8:b===Di?O=r.DEPTH32F_STENCIL8:b===Qs&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Dn||b===Ln?O=r.DEPTH_COMPONENT24:b===Di?O=r.DEPTH_COMPONENT32F:b===Qs&&(O=r.DEPTH_COMPONENT16),O}function P(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ve&&R.minFilter!==Pi?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function C(R){const b=R.target;b.removeEventListener("dispose",C),L(b),b.isVideoTexture&&h.delete(b)}function A(R){const b=R.target;b.removeEventListener("dispose",A),M(b)}function L(R){const b=i.get(R);if(b.__webglInit===void 0)return;const O=R.source,Z=d.get(O);if(Z){const it=Z[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&w(R),Object.keys(Z).length===0&&d.delete(O)}i.remove(R)}function w(R){const b=i.get(R);r.deleteTexture(b.__webglTexture);const O=R.source,Z=d.get(O);delete Z[b.__cacheKey],a.memory.textures--}function M(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let it=0;it<b.__webglFramebuffer[Z].length;it++)r.deleteFramebuffer(b.__webglFramebuffer[Z][it]);else r.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)r.deleteFramebuffer(b.__webglFramebuffer[Z]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=R.textures;for(let Z=0,it=O.length;Z<it;Z++){const J=i.get(O[Z]);J.__webglTexture&&(r.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(O[Z])}i.remove(R)}let D=0;function z(){D=0}function B(){const R=D;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),D+=1,R}function Y(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Q(R,b){const O=i.get(R);if(R.isVideoTexture&&dt(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,R,b);return}}e.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+b)}function $(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){K(O,R,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+b)}function et(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){K(O,R,b);return}e.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+b)}function q(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){k(O,R,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+b)}const at={[un]:r.REPEAT,[An]:r.CLAMP_TO_EDGE,[To]:r.MIRRORED_REPEAT},pt={[Ve]:r.NEAREST,[ud]:r.NEAREST_MIPMAP_NEAREST,[rr]:r.NEAREST_MIPMAP_LINEAR,[Pi]:r.LINEAR,[ma]:r.LINEAR_MIPMAP_NEAREST,[on]:r.LINEAR_MIPMAP_LINEAR},Et={[md]:r.NEVER,[Md]:r.ALWAYS,[gd]:r.LESS,[$h]:r.LEQUAL,[vd]:r.EQUAL,[_d]:r.GEQUAL,[xd]:r.GREATER,[yd]:r.NOTEQUAL};function Ut(R,b){if(b.type===Di&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Pi||b.magFilter===ma||b.magFilter===rr||b.magFilter===on||b.minFilter===Pi||b.minFilter===ma||b.minFilter===rr||b.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,at[b.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,at[b.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,at[b.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,pt[b.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,pt[b.minFilter]),b.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ve||b.minFilter!==rr&&b.minFilter!==on||b.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Qt(R,b){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",C));const Z=b.source;let it=d.get(Z);it===void 0&&(it={},d.set(Z,it));const J=Y(b);if(J!==R.__cacheKey){it[J]===void 0&&(it[J]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),it[J].usedTimes++;const wt=it[R.__cacheKey];wt!==void 0&&(it[R.__cacheKey].usedTimes--,wt.usedTimes===0&&w(b)),R.__cacheKey=J,R.__webglTexture=it[J].texture}return O}function K(R,b,O){let Z=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=r.TEXTURE_3D);const it=Qt(R,b),J=b.source;e.bindTexture(Z,R.__webglTexture,r.TEXTURE0+O);const wt=i.get(J);if(J.version!==wt.__version||it===!0){e.activeTexture(r.TEXTURE0+O);const ht=te.getPrimaries(te.workingColorSpace),gt=b.colorSpace===an?null:te.getPrimaries(b.colorSpace),Wt=b.colorSpace===an||ht===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let rt=v(b.image,!1,n.maxTextureSize);rt=kt(b,rt);const vt=s.convert(b.format,b.colorSpace),Lt=s.convert(b.type);let Ft=_(b.internalFormat,vt,Lt,b.colorSpace,b.isVideoTexture);Ut(Z,b);let St;const Zt=b.mipmaps,Ot=b.isVideoTexture!==!0,ie=wt.__version===void 0||it===!0,U=J.dataReady,ft=P(b,rt);if(b.isDepthTexture)Ft=y(b.format===In,b.type),ie&&(Ot?e.texStorage2D(r.TEXTURE_2D,1,Ft,rt.width,rt.height):e.texImage2D(r.TEXTURE_2D,0,Ft,rt.width,rt.height,0,vt,Lt,null));else if(b.isDataTexture)if(Zt.length>0){Ot&&ie&&e.texStorage2D(r.TEXTURE_2D,ft,Ft,Zt[0].width,Zt[0].height);for(let X=0,nt=Zt.length;X<nt;X++)St=Zt[X],Ot?U&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,St.width,St.height,vt,Lt,St.data):e.texImage2D(r.TEXTURE_2D,X,Ft,St.width,St.height,0,vt,Lt,St.data);b.generateMipmaps=!1}else Ot?(ie&&e.texStorage2D(r.TEXTURE_2D,ft,Ft,rt.width,rt.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,rt.width,rt.height,vt,Lt,rt.data)):e.texImage2D(r.TEXTURE_2D,0,Ft,rt.width,rt.height,0,vt,Lt,rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ot&&ie&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ft,Ft,Zt[0].width,Zt[0].height,rt.depth);for(let X=0,nt=Zt.length;X<nt;X++)if(St=Zt[X],b.format!==ni)if(vt!==null)if(Ot){if(U)if(b.layerUpdates.size>0){const _t=Nc(St.width,St.height,b.format,b.type);for(const xt of b.layerUpdates){const qt=St.data.subarray(xt*_t/St.data.BYTES_PER_ELEMENT,(xt+1)*_t/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,xt,St.width,St.height,1,vt,qt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,St.width,St.height,rt.depth,vt,St.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,X,Ft,St.width,St.height,rt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,St.width,St.height,rt.depth,vt,Lt,St.data):e.texImage3D(r.TEXTURE_2D_ARRAY,X,Ft,St.width,St.height,rt.depth,0,vt,Lt,St.data)}else{Ot&&ie&&e.texStorage2D(r.TEXTURE_2D,ft,Ft,Zt[0].width,Zt[0].height);for(let X=0,nt=Zt.length;X<nt;X++)St=Zt[X],b.format!==ni?vt!==null?Ot?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,X,0,0,St.width,St.height,vt,St.data):e.compressedTexImage2D(r.TEXTURE_2D,X,Ft,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?U&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,St.width,St.height,vt,Lt,St.data):e.texImage2D(r.TEXTURE_2D,X,Ft,St.width,St.height,0,vt,Lt,St.data)}else if(b.isDataArrayTexture)if(Ot){if(ie&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ft,Ft,rt.width,rt.height,rt.depth),U)if(b.layerUpdates.size>0){const X=Nc(rt.width,rt.height,b.format,b.type);for(const nt of b.layerUpdates){const _t=rt.data.subarray(nt*X/rt.data.BYTES_PER_ELEMENT,(nt+1)*X/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,nt,rt.width,rt.height,1,vt,Lt,_t)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,vt,Lt,rt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ft,rt.width,rt.height,rt.depth,0,vt,Lt,rt.data);else if(b.isData3DTexture)Ot?(ie&&e.texStorage3D(r.TEXTURE_3D,ft,Ft,rt.width,rt.height,rt.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,vt,Lt,rt.data)):e.texImage3D(r.TEXTURE_3D,0,Ft,rt.width,rt.height,rt.depth,0,vt,Lt,rt.data);else if(b.isFramebufferTexture){if(ie)if(Ot)e.texStorage2D(r.TEXTURE_2D,ft,Ft,rt.width,rt.height);else{let X=rt.width,nt=rt.height;for(let _t=0;_t<ft;_t++)e.texImage2D(r.TEXTURE_2D,_t,Ft,X,nt,0,vt,Lt,null),X>>=1,nt>>=1}}else if(Zt.length>0){if(Ot&&ie){const X=bt(Zt[0]);e.texStorage2D(r.TEXTURE_2D,ft,Ft,X.width,X.height)}for(let X=0,nt=Zt.length;X<nt;X++)St=Zt[X],Ot?U&&e.texSubImage2D(r.TEXTURE_2D,X,0,0,vt,Lt,St):e.texImage2D(r.TEXTURE_2D,X,Ft,vt,Lt,St);b.generateMipmaps=!1}else if(Ot){if(ie){const X=bt(rt);e.texStorage2D(r.TEXTURE_2D,ft,Ft,X.width,X.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt,Lt,rt)}else e.texImage2D(r.TEXTURE_2D,0,Ft,vt,Lt,rt);m(b)&&p(Z),wt.__version=J.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function k(R,b,O){if(b.image.length!==6)return;const Z=Qt(R,b),it=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+O);const J=i.get(it);if(it.version!==J.__version||Z===!0){e.activeTexture(r.TEXTURE0+O);const wt=te.getPrimaries(te.workingColorSpace),ht=b.colorSpace===an?null:te.getPrimaries(b.colorSpace),gt=b.colorSpace===an||wt===ht?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Wt=b.isCompressedTexture||b.image[0].isCompressedTexture,rt=b.image[0]&&b.image[0].isDataTexture,vt=[];for(let nt=0;nt<6;nt++)!Wt&&!rt?vt[nt]=v(b.image[nt],!0,n.maxCubemapSize):vt[nt]=rt?b.image[nt].image:b.image[nt],vt[nt]=kt(b,vt[nt]);const Lt=vt[0],Ft=s.convert(b.format,b.colorSpace),St=s.convert(b.type),Zt=_(b.internalFormat,Ft,St,b.colorSpace),Ot=b.isVideoTexture!==!0,ie=J.__version===void 0||Z===!0,U=it.dataReady;let ft=P(b,Lt);Ut(r.TEXTURE_CUBE_MAP,b);let X;if(Wt){Ot&&ie&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ft,Zt,Lt.width,Lt.height);for(let nt=0;nt<6;nt++){X=vt[nt].mipmaps;for(let _t=0;_t<X.length;_t++){const xt=X[_t];b.format!==ni?Ft!==null?Ot?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,xt.width,xt.height,Ft,xt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,Zt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,xt.width,xt.height,Ft,St,xt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,Zt,xt.width,xt.height,0,Ft,St,xt.data)}}}else{if(X=b.mipmaps,Ot&&ie){X.length>0&&ft++;const nt=bt(vt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ft,Zt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(rt){Ot?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,vt[nt].width,vt[nt].height,Ft,St,vt[nt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,vt[nt].width,vt[nt].height,0,Ft,St,vt[nt].data);for(let _t=0;_t<X.length;_t++){const qt=X[_t].image[nt].image;Ot?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,qt.width,qt.height,Ft,St,qt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,Zt,qt.width,qt.height,0,Ft,St,qt.data)}}else{Ot?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ft,St,vt[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,Ft,St,vt[nt]);for(let _t=0;_t<X.length;_t++){const xt=X[_t];Ot?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,Ft,St,xt.image[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,Zt,Ft,St,xt.image[nt])}}}m(b)&&p(r.TEXTURE_CUBE_MAP),J.__version=it.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function H(R,b,O,Z,it,J){const wt=s.convert(O.format,O.colorSpace),ht=s.convert(O.type),gt=_(O.internalFormat,wt,ht,O.colorSpace),Wt=i.get(b),rt=i.get(O);if(rt.__renderTarget=b,!Wt.__hasExternalTextures){const vt=Math.max(1,b.width>>J),Lt=Math.max(1,b.height>>J);it===r.TEXTURE_3D||it===r.TEXTURE_2D_ARRAY?e.texImage3D(it,J,gt,vt,Lt,b.depth,0,wt,ht,null):e.texImage2D(it,J,gt,vt,Lt,0,wt,ht,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),At(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,it,rt.__webglTexture,0,Mt(b)):(it===r.TEXTURE_2D||it>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,it,rt.__webglTexture,J),e.bindFramebuffer(r.FRAMEBUFFER,null)}function V(R,b,O){if(r.bindRenderbuffer(r.RENDERBUFFER,R),b.depthBuffer){const Z=b.depthTexture,it=Z&&Z.isDepthTexture?Z.type:null,J=y(b.stencilBuffer,it),wt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=Mt(b);At(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ht,J,b.width,b.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,ht,J,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,J,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,R)}else{const Z=b.textures;for(let it=0;it<Z.length;it++){const J=Z[it],wt=s.convert(J.format,J.colorSpace),ht=s.convert(J.type),gt=_(J.internalFormat,wt,ht,J.colorSpace),Wt=Mt(b);O&&At(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Wt,gt,b.width,b.height):At(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Wt,gt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,gt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function j(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Q(b.depthTexture,0);const it=Z.__webglTexture,J=Mt(b);if(b.depthTexture.format===fs)At(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,it,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,it,0);else if(b.depthTexture.format===In)At(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,it,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function st(R){const b=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",it)};Z.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=Z}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");j(b.__webglFramebuffer,R)}else if(O){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=r.createRenderbuffer(),V(b.__webglDepthbuffer[Z],R,!1);else{const it=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,J)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),V(b.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,it),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,it)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function tt(R,b,O){const Z=i.get(R);b!==void 0&&H(Z.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&st(R)}function Bt(R){const b=R.texture,O=i.get(R),Z=i.get(b);R.addEventListener("dispose",A);const it=R.textures,J=R.isWebGLCubeRenderTarget===!0,wt=it.length>1;if(wt||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=b.version,a.memory.textures++),J){O.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[ht]=[];for(let gt=0;gt<b.mipmaps.length;gt++)O.__webglFramebuffer[ht][gt]=r.createFramebuffer()}else O.__webglFramebuffer[ht]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)O.__webglFramebuffer[ht]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(wt)for(let ht=0,gt=it.length;ht<gt;ht++){const Wt=i.get(it[ht]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&At(R)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ht=0;ht<it.length;ht++){const gt=it[ht];O.__webglColorRenderbuffer[ht]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[ht]);const Wt=s.convert(gt.format,gt.colorSpace),rt=s.convert(gt.type),vt=_(gt.internalFormat,Wt,rt,gt.colorSpace,R.isXRRenderTarget===!0),Lt=Mt(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,vt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,O.__webglColorRenderbuffer[ht])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),V(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(J){e.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),Ut(r.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)H(O.__webglFramebuffer[ht][gt],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else H(O.__webglFramebuffer[ht],R,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(b)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ht=0,gt=it.length;ht<gt;ht++){const Wt=it[ht],rt=i.get(Wt);e.bindTexture(r.TEXTURE_2D,rt.__webglTexture),Ut(r.TEXTURE_2D,Wt),H(O.__webglFramebuffer,R,Wt,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,0),m(Wt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ht=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ht,Z.__webglTexture),Ut(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)H(O.__webglFramebuffer[gt],R,b,r.COLOR_ATTACHMENT0,ht,gt);else H(O.__webglFramebuffer,R,b,r.COLOR_ATTACHMENT0,ht,0);m(b)&&p(ht),e.unbindTexture()}R.depthBuffer&&st(R)}function ct(R){const b=R.textures;for(let O=0,Z=b.length;O<Z;O++){const it=b[O];if(m(it)){const J=x(R),wt=i.get(it).__webglTexture;e.bindTexture(J,wt),p(J),e.unbindTexture()}}}const Nt=[],I=[];function $t(R){if(R.samples>0){if(At(R)===!1){const b=R.textures,O=R.width,Z=R.height;let it=r.COLOR_BUFFER_BIT;const J=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=i.get(R),ht=b.length>1;if(ht)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=r.STENCIL_BUFFER_BIT)),ht){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);const Wt=i.get(b[gt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Wt,0)}r.blitFramebuffer(0,0,O,Z,0,0,O,Z,it,r.NEAREST),l===!0&&(Nt.length=0,I.length=0,Nt.push(r.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Nt.push(J),I.push(J),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,wt.__webglColorRenderbuffer[gt]);const Wt=i.get(b[gt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,Wt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Mt(R){return Math.min(n.maxSamples,R.samples)}function At(R){const b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function dt(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function kt(R,b){const O=R.colorSpace,Z=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==bs&&O!==an&&(te.getTransfer(O)===he?(Z!==ni||it!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=Q,this.setTexture2DArray=$,this.setTexture3D=et,this.setTextureCube=q,this.rebindTextures=tt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=H,this.useMultisampledRTT=At}function Tg(r,t){function e(i,n=an){let s;const a=te.getTransfer(n);if(i===Li)return r.UNSIGNED_BYTE;if(i===dl)return r.UNSIGNED_SHORT_4_4_4_4;if(i===fl)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Bh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Oh)return r.BYTE;if(i===zh)return r.SHORT;if(i===Qs)return r.UNSIGNED_SHORT;if(i===ul)return r.INT;if(i===Dn)return r.UNSIGNED_INT;if(i===Di)return r.FLOAT;if(i===ui)return r.HALF_FLOAT;if(i===Hh)return r.ALPHA;if(i===Vh)return r.RGB;if(i===ni)return r.RGBA;if(i===Gh)return r.LUMINANCE;if(i===Wh)return r.LUMINANCE_ALPHA;if(i===fs)return r.DEPTH_COMPONENT;if(i===In)return r.DEPTH_STENCIL;if(i===qh)return r.RED;if(i===pl)return r.RED_INTEGER;if(i===Xh)return r.RG;if(i===ml)return r.RG_INTEGER;if(i===gl)return r.RGBA_INTEGER;if(i===jr||i===Kr||i===Zr||i===Jr)if(a===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===jr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===jr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eo||i===Ao||i===Co||i===Ro)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Eo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ao)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Co)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ro)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Po||i===Do||i===Lo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Po||i===Do)return a===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Lo)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Io||i===ko||i===Uo||i===No||i===Fo||i===Oo||i===zo||i===Bo||i===Ho||i===Vo||i===Go||i===Wo||i===qo||i===Xo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Io)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ko)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uo)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===No)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fo)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oo)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zo)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bo)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ho)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vo)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Go)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wo)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qo)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xo)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qr||i===Yo||i===$o)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Qr)return a===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$o)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yh||i===jo||i===Ko||i===Zo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Qr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===jo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ko)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ln?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}class Eg extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class pe extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ag={type:"move"};class Wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ag)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rg=`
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

}`;class Pg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Fe,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ye({vertexShader:Cg,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new Ke(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dg extends ws{constructor(t,e){super();const i=this;let n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new Pg,m=e.getContextAttributes();let p=null,x=null;const _=[],y=[],P=new ut;let C=null;const A=new Xe;A.viewport=new re;const L=new Xe;L.viewport=new re;const w=[A,L],M=new Eg;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let k=_[K];return k===void 0&&(k=new Wa,_[K]=k),k.getTargetRaySpace()},this.getControllerGrip=function(K){let k=_[K];return k===void 0&&(k=new Wa,_[K]=k),k.getGripSpace()},this.getHand=function(K){let k=_[K];return k===void 0&&(k=new Wa,_[K]=k),k.getHandSpace()};function B(K){const k=y.indexOf(K.inputSource);if(k===-1)return;const H=_[k];H!==void 0&&(H.update(K.inputSource,K.frame,c||a),H.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",Y),n.removeEventListener("inputsourceschange",Q);for(let K=0;K<_.length;K++){const k=y[K];k!==null&&(y[K]=null,_[K].disconnect(k))}D=null,z=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,x=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",Y),n.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(P),n.renderState.layers===void 0){const k={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,k),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new je(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let k=null,H=null,V=null;m.depth&&(V=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=m.stencil?In:fs,H=m.stencil?Ln:Dn);const j={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:s};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(j),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new je(d.textureWidth,d.textureHeight,{format:ni,type:Li,depthTexture:new Ml(d.textureWidth,d.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Qt.setContext(n),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(K){for(let k=0;k<K.removed.length;k++){const H=K.removed[k],V=y.indexOf(H);V>=0&&(y[V]=null,_[V].disconnect(H))}for(let k=0;k<K.added.length;k++){const H=K.added[k];let V=y.indexOf(H);if(V===-1){for(let st=0;st<_.length;st++)if(st>=y.length){y.push(H),V=st;break}else if(y[st]===null){y[st]=H,V=st;break}if(V===-1)break}const j=_[V];j&&j.connect(H)}}const $=new T,et=new T;function q(K,k,H){$.setFromMatrixPosition(k.matrixWorld),et.setFromMatrixPosition(H.matrixWorld);const V=$.distanceTo(et),j=k.projectionMatrix.elements,st=H.projectionMatrix.elements,tt=j[14]/(j[10]-1),Bt=j[14]/(j[10]+1),ct=(j[9]+1)/j[5],Nt=(j[9]-1)/j[5],I=(j[8]-1)/j[0],$t=(st[8]+1)/st[0],Mt=tt*I,At=tt*$t,dt=V/(-I+$t),kt=dt*-I;if(k.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(kt),K.translateZ(dt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),j[10]===-1)K.projectionMatrix.copy(k.projectionMatrix),K.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const bt=tt+dt,R=Bt+dt,b=Mt-kt,O=At+(V-kt),Z=ct*Bt/R*bt,it=Nt*Bt/R*bt;K.projectionMatrix.makePerspective(b,O,Z,it,bt,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function at(K,k){k===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(k.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let k=K.near,H=K.far;v.texture!==null&&(v.depthNear>0&&(k=v.depthNear),v.depthFar>0&&(H=v.depthFar)),M.near=L.near=A.near=k,M.far=L.far=A.far=H,(D!==M.near||z!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,z=M.far),A.layers.mask=K.layers.mask|2,L.layers.mask=K.layers.mask|4,M.layers.mask=A.layers.mask|L.layers.mask;const V=K.parent,j=M.cameras;at(M,V);for(let st=0;st<j.length;st++)at(j[st],V);j.length===2?q(M,A,L):M.projectionMatrix.copy(A.projectionMatrix),pt(K,M,V)};function pt(K,k,H){H===null?K.matrix.copy(k.matrixWorld):(K.matrix.copy(H.matrixWorld),K.matrix.invert(),K.matrix.multiply(k.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(k.projectionMatrix),K.projectionMatrixInverse.copy(k.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=sa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Et=null;function Ut(K,k){if(h=k.getViewerPose(c||a),g=k,h!==null){const H=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let V=!1;H.length!==M.cameras.length&&(M.cameras.length=0,V=!0);for(let st=0;st<H.length;st++){const tt=H[st];let Bt=null;if(f!==null)Bt=f.getViewport(tt);else{const Nt=u.getViewSubImage(d,tt);Bt=Nt.viewport,st===0&&(t.setRenderTargetTextures(x,Nt.colorTexture,d.ignoreDepthValues?void 0:Nt.depthStencilTexture),t.setRenderTarget(x))}let ct=w[st];ct===void 0&&(ct=new Xe,ct.layers.enable(st),ct.viewport=new re,w[st]=ct),ct.matrix.fromArray(tt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(tt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),st===0&&(M.matrix.copy(ct.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),V===!0&&M.cameras.push(ct)}const j=n.enabledFeatures;if(j&&j.includes("depth-sensing")){const st=u.getDepthInformation(H[0]);st&&st.isValid&&st.texture&&v.init(t,st,n.renderState)}}for(let H=0;H<_.length;H++){const V=y[H],j=_[H];V!==null&&j!==void 0&&j.update(V,k,c||a)}Et&&Et(K,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),g=null}const Qt=new nu;Qt.setAnimationLoop(Ut),this.setAnimationLoop=function(K){Et=K},this.dispose=function(){}}}const _n=new di,Lg=new zt;function Ig(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,tu(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,_n.copy(y),_n.x*=-1,_n.y*=-1,_n.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(_n.y*=-1,_n.z*=-1),m.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(_n)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function kg(r,t,e,i){let n={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){const y=_.program;i.uniformBlockBinding(x,y)}function c(x,_){let y=n[x.id];y===void 0&&(g(x),y=h(x),n[x.id]=y,x.addEventListener("dispose",m));const P=_.program;i.updateUBOMapping(x,P);const C=t.render.frame;s[x.id]!==C&&(d(x),s[x.id]=C)}function h(x){const _=u();x.__bindingPointIndex=_;const y=r.createBuffer(),P=x.__size,C=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,P,C),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const _=n[x.id],y=x.uniforms,P=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let C=0,A=y.length;C<A;C++){const L=Array.isArray(y[C])?y[C]:[y[C]];for(let w=0,M=L.length;w<M;w++){const D=L[w];if(f(D,C,w,P)===!0){const z=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let Y=0;for(let Q=0;Q<B.length;Q++){const $=B[Q],et=v($);typeof $=="number"||typeof $=="boolean"?(D.__data[0]=$,r.bufferSubData(r.UNIFORM_BUFFER,z+Y,D.__data)):$.isMatrix3?(D.__data[0]=$.elements[0],D.__data[1]=$.elements[1],D.__data[2]=$.elements[2],D.__data[3]=0,D.__data[4]=$.elements[3],D.__data[5]=$.elements[4],D.__data[6]=$.elements[5],D.__data[7]=0,D.__data[8]=$.elements[6],D.__data[9]=$.elements[7],D.__data[10]=$.elements[8],D.__data[11]=0):($.toArray(D.__data,Y),Y+=et.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,_,y,P){const C=x.value,A=_+"_"+y;if(P[A]===void 0)return typeof C=="number"||typeof C=="boolean"?P[A]=C:P[A]=C.clone(),!0;{const L=P[A];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return P[A]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function g(x){const _=x.uniforms;let y=0;const P=16;for(let A=0,L=_.length;A<L;A++){const w=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,D=w.length;M<D;M++){const z=w[M],B=Array.isArray(z.value)?z.value:[z.value];for(let Y=0,Q=B.length;Y<Q;Y++){const $=B[Y],et=v($),q=y%P,at=q%et.boundary,pt=q+at;y+=at,pt!==0&&P-pt<et.storage&&(y+=P-pt),z.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=et.storage}}}const C=y%P;return C>0&&(y+=P-C),x.__size=y,x.__cache={},this}function v(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){const _=x.target;_.removeEventListener("dispose",m);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),r.deleteBuffer(n[_.id]),delete n[_.id],delete s[_.id]}function p(){for(const x in n)r.deleteBuffer(n[x]);a=[],n={},s={}}return{bind:l,update:c,dispose:p}}class Ug{constructor(t={}){const{canvas:e=wd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=cn,this.toneMappingExposure=1;const y=this;let P=!1,C=0,A=0,L=null,w=-1,M=null;const D=new re,z=new re;let B=null;const Y=new Vt(0);let Q=0,$=e.width,et=e.height,q=1,at=null,pt=null;const Et=new re(0,0,$,et),Ut=new re(0,0,$,et);let Qt=!1;const K=new ha;let k=!1,H=!1;const V=new zt,j=new zt,st=new T,tt=new re,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function Nt(){return L===null?q:1}let I=i;function $t(S,N){return e.getContext(S,N)}try{const S={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${cl}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",xt,!1),I===null){const N="webgl2";if(I=$t(N,S),I===null)throw $t(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Mt,At,dt,kt,bt,R,b,O,Z,it,J,wt,ht,gt,Wt,rt,vt,Lt,Ft,St,Zt,Ot,ie,U;function ft(){Mt=new B0(I),Mt.init(),Ot=new Tg(I,Mt),At=new k0(I,Mt,t,Ot),dt=new bg(I,Mt),At.reverseDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),kt=new G0(I),bt=new og,R=new Sg(I,Mt,dt,bt,At,Ot,kt),b=new N0(y),O=new z0(y),Z=new jd(I),ie=new L0(I,Z),it=new H0(I,Z,kt,ie),J=new q0(I,it,Z,kt),Ft=new W0(I,At,R),rt=new U0(bt),wt=new ag(y,b,O,Mt,At,ie,rt),ht=new Ig(y,bt),gt=new cg,Wt=new mg(Mt),Lt=new D0(y,b,O,dt,J,f,l),vt=new _g(y,J,At),U=new kg(I,kt,At,dt),St=new I0(I,Mt,kt),Zt=new V0(I,Mt,kt),kt.programs=wt.programs,y.capabilities=At,y.extensions=Mt,y.properties=bt,y.renderLists=gt,y.shadowMap=vt,y.state=dt,y.info=kt}ft();const X=new Dg(y,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const S=Mt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Mt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize($,et,!1))},this.getSize=function(S){return S.set($,et)},this.setSize=function(S,N,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=S,et=N,e.width=Math.floor(S*q),e.height=Math.floor(N*q),G===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set($*q,et*q).floor()},this.setDrawingBufferSize=function(S,N,G){$=S,et=N,q=G,e.width=Math.floor(S*G),e.height=Math.floor(N*G),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(Et)},this.setViewport=function(S,N,G,W){S.isVector4?Et.set(S.x,S.y,S.z,S.w):Et.set(S,N,G,W),dt.viewport(D.copy(Et).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(Ut)},this.setScissor=function(S,N,G,W){S.isVector4?Ut.set(S.x,S.y,S.z,S.w):Ut.set(S,N,G,W),dt.scissor(z.copy(Ut).multiplyScalar(q).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(S){dt.setScissorTest(Qt=S)},this.setOpaqueSort=function(S){at=S},this.setTransparentSort=function(S){pt=S},this.getClearColor=function(S){return S.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(S=!0,N=!0,G=!0){let W=0;if(S){let F=!1;if(L!==null){const lt=L.texture.format;F=lt===gl||lt===ml||lt===pl}if(F){const lt=L.texture.type,yt=lt===Li||lt===Dn||lt===Qs||lt===Ln||lt===dl||lt===fl,Ct=Lt.getClearColor(),Rt=Lt.getClearAlpha(),Ht=Ct.r,Xt=Ct.g,Pt=Ct.b;yt?(g[0]=Ht,g[1]=Xt,g[2]=Pt,g[3]=Rt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ht,v[1]=Xt,v[2]=Pt,v[3]=Rt,I.clearBufferiv(I.COLOR,0,v))}else W|=I.COLOR_BUFFER_BIT}N&&(W|=I.DEPTH_BUFFER_BIT),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),gt.dispose(),Wt.dispose(),bt.dispose(),b.dispose(),O.dispose(),J.dispose(),ie.dispose(),U.dispose(),wt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Il),X.removeEventListener("sessionend",kl),pn.stop()};function nt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const S=kt.autoReset,N=vt.enabled,G=vt.autoUpdate,W=vt.needsUpdate,F=vt.type;ft(),kt.autoReset=S,vt.enabled=N,vt.autoUpdate=G,vt.needsUpdate=W,vt.type=F}function xt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function qt(S){const N=S.target;N.removeEventListener("dispose",qt),xe(N)}function xe(S){ke(S),bt.remove(S)}function ke(S){const N=bt.get(S).programs;N!==void 0&&(N.forEach(function(G){wt.releaseProgram(G)}),S.isShaderMaterial&&wt.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,G,W,F,lt){N===null&&(N=Bt);const yt=F.isMesh&&F.matrixWorld.determinant()<0,Ct=Vu(S,N,G,W,F);dt.setMaterial(W,yt);let Rt=G.index,Ht=1;if(W.wireframe===!0){if(Rt=it.getWireframeAttribute(G),Rt===void 0)return;Ht=2}const Xt=G.drawRange,Pt=G.attributes.position;let ne=Xt.start*Ht,fe=(Xt.start+Xt.count)*Ht;lt!==null&&(ne=Math.max(ne,lt.start*Ht),fe=Math.min(fe,(lt.start+lt.count)*Ht)),Rt!==null?(ne=Math.max(ne,0),fe=Math.min(fe,Rt.count)):Pt!=null&&(ne=Math.max(ne,0),fe=Math.min(fe,Pt.count));const me=fe-ne;if(me<0||me===1/0)return;ie.setup(F,W,Ct,G,Rt);let We,ae=St;if(Rt!==null&&(We=Z.get(Rt),ae=Zt,ae.setIndex(We)),F.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*Nt()),ae.setMode(I.LINES)):ae.setMode(I.TRIANGLES);else if(F.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),dt.setLineWidth(Dt*Nt()),F.isLineSegments?ae.setMode(I.LINES):F.isLineLoop?ae.setMode(I.LINE_LOOP):ae.setMode(I.LINE_STRIP)}else F.isPoints?ae.setMode(I.POINTS):F.isSprite&&ae.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ae.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))ae.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Dt=F._multiDrawStarts,ki=F._multiDrawCounts,oe=F._multiDrawCount,pi=Rt?Z.get(Rt).bytesPerElement:1,Nn=bt.get(W).currentProgram.getUniforms();for(let Ze=0;Ze<oe;Ze++)Nn.setValue(I,"_gl_DrawID",Ze),ae.render(Dt[Ze]/pi,ki[Ze])}else if(F.isInstancedMesh)ae.renderInstances(ne,me,F.count);else if(G.isInstancedBufferGeometry){const Dt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ki=Math.min(G.instanceCount,Dt);ae.renderInstances(ne,me,ki)}else ae.render(ne,me)};function le(S,N,G){S.transparent===!0&&S.side===yi&&S.forceSinglePass===!1?(S.side=He,S.needsUpdate=!0,sr(S,N,G),S.side=hn,S.needsUpdate=!0,sr(S,N,G),S.side=yi):sr(S,N,G)}this.compile=function(S,N,G=null){G===null&&(G=S),p=Wt.get(G),p.init(N),_.push(p),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),S!==G&&S.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const W=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const lt=F.material;if(lt)if(Array.isArray(lt))for(let yt=0;yt<lt.length;yt++){const Ct=lt[yt];le(Ct,G,F),W.add(Ct)}else le(lt,G,F),W.add(lt)}),_.pop(),p=null,W},this.compileAsync=function(S,N,G=null){const W=this.compile(S,N,G);return new Promise(F=>{function lt(){if(W.forEach(function(yt){bt.get(yt).currentProgram.isReady()&&W.delete(yt)}),W.size===0){F(S);return}setTimeout(lt,10)}Mt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let fi=null;function Ii(S){fi&&fi(S)}function Il(){pn.stop()}function kl(){pn.start()}const pn=new nu;pn.setAnimationLoop(Ii),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(S){fi=S,X.setAnimationLoop(S),S===null?pn.stop():pn.start()},X.addEventListener("sessionstart",Il),X.addEventListener("sessionend",kl),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,N,L),p=Wt.get(S,_.length),p.init(N),_.push(p),j.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(j),H=this.localClippingEnabled,k=rt.init(this.clippingPlanes,H),m=gt.get(S,x.length),m.init(),x.push(m),X.enabled===!0&&X.isPresenting===!0){const lt=y.xr.getDepthSensingMesh();lt!==null&&pa(lt,N,-1/0,y.sortObjects)}pa(S,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(at,pt),ct=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,ct&&Lt.addToRenderList(m,S),this.info.render.frame++,k===!0&&rt.beginShadows();const G=p.state.shadowsArray;vt.render(G,S,N),k===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){const lt=N.cameras;if(F.length>0)for(let yt=0,Ct=lt.length;yt<Ct;yt++){const Rt=lt[yt];Nl(W,F,S,Rt)}ct&&Lt.render(S);for(let yt=0,Ct=lt.length;yt<Ct;yt++){const Rt=lt[yt];Ul(m,S,Rt,Rt.viewport)}}else F.length>0&&Nl(W,F,S,N),ct&&Lt.render(S),Ul(m,S,N);L!==null&&(R.updateMultisampleRenderTarget(L),R.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(y,S,N),ie.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],k===!0&&rt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function pa(S,N,G,W){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||K.intersectsSprite(S)){W&&tt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(j);const yt=J.update(S),Ct=S.material;Ct.visible&&m.push(S,yt,Ct,G,tt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||K.intersectsObject(S))){const yt=J.update(S),Ct=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),tt.copy(S.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),tt.copy(yt.boundingSphere.center)),tt.applyMatrix4(S.matrixWorld).applyMatrix4(j)),Array.isArray(Ct)){const Rt=yt.groups;for(let Ht=0,Xt=Rt.length;Ht<Xt;Ht++){const Pt=Rt[Ht],ne=Ct[Pt.materialIndex];ne&&ne.visible&&m.push(S,yt,ne,G,tt.z,Pt)}}else Ct.visible&&m.push(S,yt,Ct,G,tt.z,null)}}const lt=S.children;for(let yt=0,Ct=lt.length;yt<Ct;yt++)pa(lt[yt],N,G,W)}function Ul(S,N,G,W){const F=S.opaque,lt=S.transmissive,yt=S.transparent;p.setupLightsView(G),k===!0&&rt.setGlobalState(y.clippingPlanes,G),W&&dt.viewport(D.copy(W)),F.length>0&&nr(F,N,G),lt.length>0&&nr(lt,N,G),yt.length>0&&nr(yt,N,G),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Nl(S,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new je(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?ui:Li,minFilter:on,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const lt=p.state.transmissionRenderTarget[W.id],yt=W.viewport||D;lt.setSize(yt.z,yt.w);const Ct=y.getRenderTarget();y.setRenderTarget(lt),y.getClearColor(Y),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),ct&&Lt.render(G);const Rt=y.toneMapping;y.toneMapping=cn;const Ht=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),k===!0&&rt.setGlobalState(y.clippingPlanes,W),nr(S,G,W),R.updateMultisampleRenderTarget(lt),R.updateRenderTargetMipmap(lt),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Pt=0,ne=N.length;Pt<ne;Pt++){const fe=N[Pt],me=fe.object,We=fe.geometry,ae=fe.material,Dt=fe.group;if(ae.side===yi&&me.layers.test(W.layers)){const ki=ae.side;ae.side=He,ae.needsUpdate=!0,Fl(me,G,W,We,ae,Dt),ae.side=ki,ae.needsUpdate=!0,Xt=!0}}Xt===!0&&(R.updateMultisampleRenderTarget(lt),R.updateRenderTargetMipmap(lt))}y.setRenderTarget(Ct),y.setClearColor(Y,Q),Ht!==void 0&&(W.viewport=Ht),y.toneMapping=Rt}function nr(S,N,G){const W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,lt=S.length;F<lt;F++){const yt=S[F],Ct=yt.object,Rt=yt.geometry,Ht=W===null?yt.material:W,Xt=yt.group;Ct.layers.test(G.layers)&&Fl(Ct,N,G,Rt,Ht,Xt)}}function Fl(S,N,G,W,F,lt){S.onBeforeRender(y,N,G,W,F,lt),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(y,N,G,W,S,lt),F.transparent===!0&&F.side===yi&&F.forceSinglePass===!1?(F.side=He,F.needsUpdate=!0,y.renderBufferDirect(G,N,W,F,S,lt),F.side=hn,F.needsUpdate=!0,y.renderBufferDirect(G,N,W,F,S,lt),F.side=yi):y.renderBufferDirect(G,N,W,F,S,lt),S.onAfterRender(y,N,G,W,F,lt)}function sr(S,N,G){N.isScene!==!0&&(N=Bt);const W=bt.get(S),F=p.state.lights,lt=p.state.shadowsArray,yt=F.state.version,Ct=wt.getParameters(S,F.state,lt,N,G),Rt=wt.getProgramCacheKey(Ct);let Ht=W.programs;W.environment=S.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(S.isMeshStandardMaterial?O:b).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ht===void 0&&(S.addEventListener("dispose",qt),Ht=new Map,W.programs=Ht);let Xt=Ht.get(Rt);if(Xt!==void 0){if(W.currentProgram===Xt&&W.lightsStateVersion===yt)return zl(S,Ct),Xt}else Ct.uniforms=wt.getUniforms(S),S.onBeforeCompile(Ct,y),Xt=wt.acquireProgram(Ct,Rt),Ht.set(Rt,Xt),W.uniforms=Ct.uniforms;const Pt=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=rt.uniform),zl(S,Ct),W.needsLights=Wu(S),W.lightsStateVersion=yt,W.needsLights&&(Pt.ambientLightColor.value=F.state.ambient,Pt.lightProbe.value=F.state.probe,Pt.directionalLights.value=F.state.directional,Pt.directionalLightShadows.value=F.state.directionalShadow,Pt.spotLights.value=F.state.spot,Pt.spotLightShadows.value=F.state.spotShadow,Pt.rectAreaLights.value=F.state.rectArea,Pt.ltc_1.value=F.state.rectAreaLTC1,Pt.ltc_2.value=F.state.rectAreaLTC2,Pt.pointLights.value=F.state.point,Pt.pointLightShadows.value=F.state.pointShadow,Pt.hemisphereLights.value=F.state.hemi,Pt.directionalShadowMap.value=F.state.directionalShadowMap,Pt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Pt.spotShadowMap.value=F.state.spotShadowMap,Pt.spotLightMatrix.value=F.state.spotLightMatrix,Pt.spotLightMap.value=F.state.spotLightMap,Pt.pointShadowMap.value=F.state.pointShadowMap,Pt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Xt,W.uniformsList=null,Xt}function Ol(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=ta.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function zl(S,N){const G=bt.get(S);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Vu(S,N,G,W,F){N.isScene!==!0&&(N=Bt),R.resetTextureUnits();const lt=N.fog,yt=W.isMeshStandardMaterial?N.environment:null,Ct=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:bs,Rt=(W.isMeshStandardMaterial?O:b).get(W.envMap||yt),Ht=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Xt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pt=!!G.morphAttributes.position,ne=!!G.morphAttributes.normal,fe=!!G.morphAttributes.color;let me=cn;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(me=y.toneMapping);const We=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ae=We!==void 0?We.length:0,Dt=bt.get(W),ki=p.state.lights;if(k===!0&&(H===!0||S!==M)){const si=S===M&&W.id===w;rt.setState(W,S,si)}let oe=!1;W.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==ki.state.version||Dt.outputColorSpace!==Ct||F.isBatchedMesh&&Dt.batching===!1||!F.isBatchedMesh&&Dt.batching===!0||F.isBatchedMesh&&Dt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Dt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Dt.instancing===!1||!F.isInstancedMesh&&Dt.instancing===!0||F.isSkinnedMesh&&Dt.skinning===!1||!F.isSkinnedMesh&&Dt.skinning===!0||F.isInstancedMesh&&Dt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Dt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Dt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Dt.instancingMorph===!1&&F.morphTexture!==null||Dt.envMap!==Rt||W.fog===!0&&Dt.fog!==lt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==rt.numPlanes||Dt.numIntersection!==rt.numIntersection)||Dt.vertexAlphas!==Ht||Dt.vertexTangents!==Xt||Dt.morphTargets!==Pt||Dt.morphNormals!==ne||Dt.morphColors!==fe||Dt.toneMapping!==me||Dt.morphTargetsCount!==ae)&&(oe=!0):(oe=!0,Dt.__version=W.version);let pi=Dt.currentProgram;oe===!0&&(pi=sr(W,N,F));let Nn=!1,Ze=!1,Es=!1;const ge=pi.getUniforms(),Mi=Dt.uniforms;if(dt.useProgram(pi.program)&&(Nn=!0,Ze=!0,Es=!0),W.id!==w&&(w=W.id,Ze=!0),Nn||M!==S){dt.buffers.depth.getReversed()?(V.copy(S.projectionMatrix),Td(V),Ed(V),ge.setValue(I,"projectionMatrix",V)):ge.setValue(I,"projectionMatrix",S.projectionMatrix),ge.setValue(I,"viewMatrix",S.matrixWorldInverse);const Yi=ge.map.cameraPosition;Yi!==void 0&&Yi.setValue(I,st.setFromMatrixPosition(S.matrixWorld)),At.logarithmicDepthBuffer&&ge.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ge.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Ze=!0,Es=!0)}if(F.isSkinnedMesh){ge.setOptional(I,F,"bindMatrix"),ge.setOptional(I,F,"bindMatrixInverse");const si=F.skeleton;si&&(si.boneTexture===null&&si.computeBoneTexture(),ge.setValue(I,"boneTexture",si.boneTexture,R))}F.isBatchedMesh&&(ge.setOptional(I,F,"batchingTexture"),ge.setValue(I,"batchingTexture",F._matricesTexture,R),ge.setOptional(I,F,"batchingIdTexture"),ge.setValue(I,"batchingIdTexture",F._indirectTexture,R),ge.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&ge.setValue(I,"batchingColorTexture",F._colorsTexture,R));const As=G.morphAttributes;if((As.position!==void 0||As.normal!==void 0||As.color!==void 0)&&Ft.update(F,G,pi),(Ze||Dt.receiveShadow!==F.receiveShadow)&&(Dt.receiveShadow=F.receiveShadow,ge.setValue(I,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Mi.envMap.value=Rt,Mi.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Mi.envMapIntensity.value=N.environmentIntensity),Ze&&(ge.setValue(I,"toneMappingExposure",y.toneMappingExposure),Dt.needsLights&&Gu(Mi,Es),lt&&W.fog===!0&&ht.refreshFogUniforms(Mi,lt),ht.refreshMaterialUniforms(Mi,W,q,et,p.state.transmissionRenderTarget[S.id]),ta.upload(I,Ol(Dt),Mi,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ta.upload(I,Ol(Dt),Mi,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ge.setValue(I,"center",F.center),ge.setValue(I,"modelViewMatrix",F.modelViewMatrix),ge.setValue(I,"normalMatrix",F.normalMatrix),ge.setValue(I,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const si=W.uniformsGroups;for(let Yi=0,$i=si.length;Yi<$i;Yi++){const Bl=si[Yi];U.update(Bl,pi),U.bind(Bl,pi)}}return pi}function Gu(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Wu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,N,G){bt.get(S.texture).__webglTexture=N,bt.get(S.depthTexture).__webglTexture=G;const W=bt.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){const G=bt.get(S);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,G=0){L=S,C=N,A=G;let W=!0,F=null,lt=!1,yt=!1;if(S){const Rt=bt.get(S);if(Rt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(Rt.__webglFramebuffer===void 0)R.setupRenderTarget(S);else if(Rt.__hasExternalTextures)R.rebindTextures(S,bt.get(S.texture).__webglTexture,bt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Pt=S.depthTexture;if(Rt.__boundDepthTexture!==Pt){if(Pt!==null&&bt.has(Pt)&&(S.width!==Pt.image.width||S.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(S)}}const Ht=S.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(yt=!0);const Xt=bt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xt[N])?F=Xt[N][G]:F=Xt[N],lt=!0):S.samples>0&&R.useMultisampledRTT(S)===!1?F=bt.get(S).__webglMultisampledFramebuffer:Array.isArray(Xt)?F=Xt[G]:F=Xt,D.copy(S.viewport),z.copy(S.scissor),B=S.scissorTest}else D.copy(Et).multiplyScalar(q).floor(),z.copy(Ut).multiplyScalar(q).floor(),B=Qt;if(dt.bindFramebuffer(I.FRAMEBUFFER,F)&&W&&dt.drawBuffers(S,F),dt.viewport(D),dt.scissor(z),dt.setScissorTest(B),lt){const Rt=bt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Rt.__webglTexture,G)}else if(yt){const Rt=bt.get(S.texture),Ht=N||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rt.__webglTexture,G||0,Ht)}w=-1},this.readRenderTargetPixels=function(S,N,G,W,F,lt,yt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&yt!==void 0&&(Ct=Ct[yt]),Ct){dt.bindFramebuffer(I.FRAMEBUFFER,Ct);try{const Rt=S.texture,Ht=Rt.format,Xt=Rt.type;if(!At.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-W&&G>=0&&G<=S.height-F&&I.readPixels(N,G,W,F,Ot.convert(Ht),Ot.convert(Xt),lt)}finally{const Rt=L!==null?bt.get(L).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(S,N,G,W,F,lt,yt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&yt!==void 0&&(Ct=Ct[yt]),Ct){const Rt=S.texture,Ht=Rt.format,Xt=Rt.type;if(!At.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-W&&G>=0&&G<=S.height-F){dt.bindFramebuffer(I.FRAMEBUFFER,Ct);const Pt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Pt),I.bufferData(I.PIXEL_PACK_BUFFER,lt.byteLength,I.STREAM_READ),I.readPixels(N,G,W,F,Ot.convert(Ht),Ot.convert(Xt),0);const ne=L!==null?bt.get(L).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,ne);const fe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Sd(I,fe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Pt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,lt),I.deleteBuffer(Pt),I.deleteSync(fe),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,G=0){S.isTexture!==!0&&(Ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);const W=Math.pow(2,-G),F=Math.floor(S.image.width*W),lt=Math.floor(S.image.height*W),yt=N!==null?N.x:0,Ct=N!==null?N.y:0;R.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,yt,Ct,F,lt),dt.unbindTexture()},this.copyTextureToTexture=function(S,N,G=null,W=null,F=0){S.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],N=arguments[2],F=arguments[3]||0,G=null);let lt,yt,Ct,Rt,Ht,Xt,Pt,ne,fe;const me=S.isCompressedTexture?S.mipmaps[F]:S.image;G!==null?(lt=G.max.x-G.min.x,yt=G.max.y-G.min.y,Ct=G.isBox3?G.max.z-G.min.z:1,Rt=G.min.x,Ht=G.min.y,Xt=G.isBox3?G.min.z:0):(lt=me.width,yt=me.height,Ct=me.depth||1,Rt=0,Ht=0,Xt=0),W!==null?(Pt=W.x,ne=W.y,fe=W.z):(Pt=0,ne=0,fe=0);const We=Ot.convert(N.format),ae=Ot.convert(N.type);let Dt;N.isData3DTexture?(R.setTexture3D(N,0),Dt=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Dt=I.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Dt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const ki=I.getParameter(I.UNPACK_ROW_LENGTH),oe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),pi=I.getParameter(I.UNPACK_SKIP_PIXELS),Nn=I.getParameter(I.UNPACK_SKIP_ROWS),Ze=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,me.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,me.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Rt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ht),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xt);const Es=S.isDataArrayTexture||S.isData3DTexture,ge=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const Mi=bt.get(S),As=bt.get(N),si=bt.get(Mi.__renderTarget),Yi=bt.get(As.__renderTarget);dt.bindFramebuffer(I.READ_FRAMEBUFFER,si.__webglFramebuffer),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Yi.__webglFramebuffer);for(let $i=0;$i<Ct;$i++)Es&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(S).__webglTexture,F,Xt+$i),S.isDepthTexture?(ge&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(N).__webglTexture,F,fe+$i),I.blitFramebuffer(Rt,Ht,lt,yt,Pt,ne,lt,yt,I.DEPTH_BUFFER_BIT,I.NEAREST)):ge?I.copyTexSubImage3D(Dt,F,Pt,ne,fe+$i,Rt,Ht,lt,yt):I.copyTexSubImage2D(Dt,F,Pt,ne,fe+$i,Rt,Ht,lt,yt);dt.bindFramebuffer(I.READ_FRAMEBUFFER,null),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ge?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Dt,F,Pt,ne,fe,lt,yt,Ct,We,ae,me.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Dt,F,Pt,ne,fe,lt,yt,Ct,We,me.data):I.texSubImage3D(Dt,F,Pt,ne,fe,lt,yt,Ct,We,ae,me):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,F,Pt,ne,lt,yt,We,ae,me.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,F,Pt,ne,me.width,me.height,We,me.data):I.texSubImage2D(I.TEXTURE_2D,F,Pt,ne,lt,yt,We,ae,me);I.pixelStorei(I.UNPACK_ROW_LENGTH,ki),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,oe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,pi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Nn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ze),F===0&&N.generateMipmaps&&I.generateMipmap(Dt),dt.unbindTexture()},this.copyTextureToTexture3D=function(S,N,G=null,W=null,F=0){return S.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,S=arguments[2],N=arguments[3],F=arguments[4]||0),Ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,G,W,F)},this.initRenderTarget=function(S){bt.get(S).__webglFramebuffer===void 0&&R.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?R.setTextureCube(S,0):S.isData3DTexture?R.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?R.setTexture2DArray(S,0):R.setTexture2D(S,0),dt.unbindTexture()},this.resetState=function(){C=0,A=0,L=null,dt.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}class bl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new bl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cu extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ng{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jo,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Oe=new T;class aa{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ai(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ai(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ai(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ai(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new aa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wl extends fn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zn;const Ls=new T,Jn=new T,Qn=new T,ts=new ut,Is=new ut,hu=new zt,Er=new T,ks=new T,Ar=new T,Fc=new ut,qa=new ut,Oc=new ut;class uu extends Me{constructor(t=new wl){if(super(),this.isSprite=!0,this.type="Sprite",Zn===void 0){Zn=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ng(e,5);Zn.setIndex([0,1,2,0,2,3]),Zn.setAttribute("position",new aa(i,3,0,!1)),Zn.setAttribute("uv",new aa(i,2,3,!1))}this.geometry=Zn,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jn.setFromMatrixScale(this.matrixWorld),hu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jn.multiplyScalar(-Qn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const a=this.center;Cr(Er.set(-.5,-.5,0),Qn,a,Jn,n,s),Cr(ks.set(.5,-.5,0),Qn,a,Jn,n,s),Cr(Ar.set(.5,.5,0),Qn,a,Jn,n,s),Fc.set(0,0),qa.set(1,0),Oc.set(1,1);let o=t.ray.intersectTriangle(Er,ks,Ar,!1,Ls);if(o===null&&(Cr(ks.set(-.5,.5,0),Qn,a,Jn,n,s),qa.set(0,1),o=t.ray.intersectTriangle(Er,Ar,ks,!1,Ls),o===null))return;const l=t.ray.origin.distanceTo(Ls);l<t.near||l>t.far||e.push({distance:l,point:Ls.clone(),uv:hi.getInterpolation(Ls,Er,ks,Ar,Fc,qa,Oc,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Cr(r,t,e,i,n,s){ts.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(Is.x=s*ts.x-n*ts.y,Is.y=n*ts.x+s*ts.y):Is.copy(ts),r.copy(t),r.x+=Is.x,r.y+=Is.y,r.applyMatrix4(hu)}const zc=new T,Bc=new re,Hc=new re,Fg=new T,Vc=new zt,Rr=new T,Xa=new dn,Gc=new zt,Ya=new ca;class Og extends Tt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wl,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ss),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Rr),this.boundingBox.expandByPoint(Rr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Rr),this.boundingSphere.expandByPoint(Rr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(n),t.ray.intersectsSphere(Xa)!==!1&&(Gc.copy(n).invert(),Ya.copy(t.ray).applyMatrix4(Gc),!(this.boundingBox!==null&&Ya.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ya)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new re,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,n=this.geometry;Bc.fromBufferAttribute(n.attributes.skinIndex,t),Hc.fromBufferAttribute(n.attributes.skinWeight,t),zc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=Hc.getComponent(s);if(a!==0){const o=Bc.getComponent(s);Vc.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Fg.copy(zc).applyMatrix4(Vc),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class du extends Me{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Sl extends Fe{constructor(t=null,e=1,i=1,n,s,a,o,l,c=Ve,h=Ve,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wc=new zt,zg=new zt;class Tl{constructor(t=[],e=[]){this.uuid=Gi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new zt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:zg;Wc.multiplyMatrices(o,e[s]),Wc.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Tl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Sl(e,t,t,ni,Di);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){const s=t.bones[i];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new du),this.bones.push(a),this.boneInverses.push(new zt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){const a=e[n];t.bones.push(a.uuid);const o=i[n];t.boneInverses.push(o.toArray())}return t}}class Bg extends fn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const qc=new zt,el=new ca,Pr=new dn,Dr=new T;class Hg extends Me{constructor(t=new be,e=new Bg){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(n),Pr.radius+=s,t.ray.intersectsSphere(Pr)===!1)return;qc.copy(n).invert(),el.copy(t.ray).applyMatrix4(qc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);Dr.fromBufferAttribute(u,m),Xc(Dr,m,l,n,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)Dr.fromBufferAttribute(u,g),Xc(Dr,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Xc(r,t,e,i,n,s,a){const o=el.distanceSqToPoint(r);if(o<e){const l=new T;el.closestPointToPoint(r,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Pn extends Fe{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const s=i.length;let a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);const h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const a=this.getPoint(n),o=this.getPoint(s),l=e||(a.isVector2?new ut:new T);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new T,n=[],s=[],a=[],o=new T,l=new zt;for(let f=0;f<=t;f++){const g=f/t;n[f]=this.getTangentAt(g,new T)}s[0]=new T,a[0]=new T;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ie(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(Ie(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),a[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class fu extends Xi{constructor(t=0,e=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Vg extends fu{constructor(t,e,i,n,s,a){super(t,e,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function El(){let r=0,t=0,e=0,i=0;function n(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+i*o}}}const Lr=new T,$a=new El,ja=new El,Ka=new El;class pu extends Xi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new T){const i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%s]:(Lr.subVectors(n[0],n[1]).add(n[0]),c=Lr);const u=n[o%s],d=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(Lr.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Lr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),$a.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),ja.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Ka.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&($a.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ja.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ka.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set($a.calc(l),ja.calc(l),Ka.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new T().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Yc(r,t,e,i,n){const s=(i-t)*.5,a=(n-e)*.5,o=r*r,l=r*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*r+e}function Gg(r,t){const e=1-r;return e*e*t}function Wg(r,t){return 2*(1-r)*r*t}function qg(r,t){return r*r*t}function $s(r,t,e,i){return Gg(r,t)+Wg(r,e)+qg(r,i)}function Xg(r,t){const e=1-r;return e*e*e*t}function Yg(r,t){const e=1-r;return 3*e*e*r*t}function $g(r,t){return 3*(1-r)*r*r*t}function jg(r,t){return r*r*r*t}function js(r,t,e,i,n){return Xg(r,t)+Yg(r,e)+$g(r,i)+jg(r,n)}class Kg extends Xi{constructor(t=new ut,e=new ut,i=new ut,n=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ut){const i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(js(t,n.x,s.x,a.x,o.x),js(t,n.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zg extends Xi{constructor(t=new T,e=new T,i=new T,n=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new T){const i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(js(t,n.x,s.x,a.x,o.x),js(t,n.y,s.y,a.y,o.y),js(t,n.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jg extends Xi{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qg extends Xi{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tv extends Xi{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){const i=e,n=this.v0,s=this.v1,a=this.v2;return i.set($s(t,n.x,s.x,a.x),$s(t,n.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mu extends Xi{constructor(t=new T,e=new T,i=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new T){const i=e,n=this.v0,s=this.v1,a=this.v2;return i.set($s(t,n.x,s.x,a.x),$s(t,n.y,s.y,a.y),$s(t,n.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ev extends Xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const i=e,n=this.points,s=(n.length-1)*t,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Yc(o,l.x,c.x,h.x,u.x),Yc(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new ut().fromArray(n))}return this}}var iv=Object.freeze({__proto__:null,ArcCurve:Vg,CatmullRomCurve3:pu,CubicBezierCurve:Kg,CubicBezierCurve3:Zg,EllipseCurve:fu,LineCurve:Jg,LineCurve3:Qg,QuadraticBezierCurve:tv,QuadraticBezierCurve3:mu,SplineCurve:ev});class Al extends be{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ie(n,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/e,u=new T,d=new ut,f=new T,g=new T,v=new T;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=e;x++){const _=i+x*h*n,y=Math.sin(_),P=Math.cos(_);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*y,u.y=t[C].y,u.z=t[C].x*P,a.push(u.x,u.y,u.z),d.x=x/e,d.y=C/(t.length-1),o.push(d.x,d.y);const A=l[3*C+0]*y,L=l[3*C+1],w=l[3*C+0]*P;c.push(A,L,w)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){const y=_+x*t.length,P=y,C=y+t.length,A=y+t.length+1,L=y+1;s.push(P,C,L),s.push(A,L,C)}this.setIndex(s),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Al(t.points,t.segments,t.phiStart,t.phiLength)}}class tr extends be{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new T,h=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ve extends be{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=i/2;let p=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function x(){const y=new T,P=new T;let C=0;const A=(e-t)/i;for(let L=0;L<=s;L++){const w=[],M=L/s,D=M*(e-t)+t;for(let z=0;z<=n;z++){const B=z/n,Y=B*l+o,Q=Math.sin(Y),$=Math.cos(Y);P.x=D*Q,P.y=-M*i+m,P.z=D*$,u.push(P.x,P.y,P.z),y.set(Q,A,$).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-M),w.push(g++)}v.push(w)}for(let L=0;L<n;L++)for(let w=0;w<s;w++){const M=v[w][L],D=v[w+1][L],z=v[w+1][L+1],B=v[w][L+1];(t>0||w!==0)&&(h.push(M,D,B),C+=3),(e>0||w!==s-1)&&(h.push(D,z,B),C+=3)}c.addGroup(p,C,0),p+=C}function _(y){const P=g,C=new ut,A=new T;let L=0;const w=y===!0?t:e,M=y===!0?1:-1;for(let z=1;z<=n;z++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const D=g;for(let z=0;z<=n;z++){const Y=z/n*l+o,Q=Math.cos(Y),$=Math.sin(Y);A.x=w*$,A.y=m*M,A.z=w*Q,u.push(A.x,A.y,A.z),d.push(0,M,0),C.x=Q*.5+.5,C.y=$*.5*M+.5,f.push(C.x,C.y),g++}for(let z=0;z<n;z++){const B=P+z,Y=D+z;y===!0?h.push(Y,Y+1,B):h.push(Y+1,Y,B),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cl extends ve{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Cl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ii extends be{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new T,d=new T,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const x=[],_=p/i;let y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){const C=P/e;u.x=-t*Math.cos(n+C*s)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(n+C*s)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(C+y,1-_),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const _=h[p][x+1],y=h[p][x],P=h[p+1][x],C=h[p+1][x+1];(p!==0||a>0)&&f.push(_,y,C),(p!==i-1||l<Math.PI)&&f.push(y,P,C)}this.setIndex(f),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ii(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class er extends be{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],h=new T,u=new T,d=new T;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*s,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,x=(n+1)*f+g;a.push(v,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new er(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Rl extends be{constructor(t=new mu(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new T,l=new T,c=new ut;let h=new T;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function v(){for(let _=0;_<e;_++)m(_);m(s===!1?e:0),x(),p()}function m(_){h=t.getPointAt(_/e,h);const y=a.normals[_],P=a.binormals[_];for(let C=0;C<=n;C++){const A=C/n*Math.PI*2,L=Math.sin(A),w=-Math.cos(A);l.x=w*y.x+L*P.x,l.y=w*y.y+L*P.y,l.z=w*y.z+L*P.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=e;_++)for(let y=1;y<=n;y++){const P=(n+1)*(_-1)+(y-1),C=(n+1)*_+(y-1),A=(n+1)*_+y,L=(n+1)*(_-1)+y;g.push(P,C,L),g.push(C,A,L)}}function x(){for(let _=0;_<=e;_++)for(let y=0;y<=n;y++)c.x=_/e,c.y=y/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Rl(new iv[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class nv extends ye{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Ye extends fn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sv extends fn{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Pl extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class rv extends Pl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Za=new zt,$c=new T,jc=new T;class gu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;$c.setFromMatrixPosition(t.matrixWorld),e.position.copy($c),jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jc),e.updateMatrixWorld(),Za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Za),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class av extends gu{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=sa*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(i!==e.fov||n!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class vu extends Pl{constructor(t,e,i=0,n=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new av}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Kc=new zt,Us=new T,Ja=new T;class ov extends gu{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Us.setFromMatrixPosition(t.matrixWorld),i.position.copy(Us),Ja.copy(i.position),Ja.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ja),i.updateMatrixWorld(),n.makeTranslation(-Us.x,-Us.y,-Us.z),Kc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc)}}class xu extends Pl{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new ov}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class yu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Zc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Zc(){return performance.now()}const Jc=new zt;class lv{constructor(t,e,i=0,n=1/0){this.ray=new ca(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new xl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jc),this}intersectObject(t,e=!0,i=[]){return il(t,this,i,e),i.sort(Qc),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)il(t[n],this,i,e);return i.sort(Qc),i}}function Qc(r,t){return r.distance-t.distance}function il(r,t,e,i){let n=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)il(s[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cl);const Ri=96,li=24,_u=3.2,ir=[{id:"cell",name:"Your Cell — C-01",floor:"concrete",wall:"block",ceiling:!0},{id:"block",name:"Cell Block C",floor:"concrete",wall:"block",ceiling:!0},{id:"corridor",name:"Main Corridor",floor:"tile",wall:"block",ceiling:!0},{id:"office",name:"Guard Office",floor:"tile",wall:"office",ceiling:!0},{id:"storage",name:"Storage Room",floor:"concrete",wall:"industrial",ceiling:!0},{id:"maint",name:"Maintenance Room",floor:"metal",wall:"industrial",ceiling:!0},{id:"service",name:"Service Tunnel",floor:"concrete",wall:"industrial",ceiling:!0},{id:"checkpoint",name:"Security Checkpoint",floor:"tile",wall:"secure",ceiling:!0},{id:"electrical",name:"Electrical Control Room",floor:"metal",wall:"industrial",ceiling:!0},{id:"records",name:"Records Office",floor:"tile",wall:"office",ceiling:!0},{id:"restricted",name:"Restricted Corridor",floor:"tile",wall:"secure",ceiling:!0},{id:"exit",name:"Sally Port",floor:"concrete",wall:"exterior",ceiling:!0},{id:"yard",name:"Outside",floor:"asphalt",wall:"exterior",ceiling:!1}],Mu=[3,8,13,18,23],bu=[3,8,13,18],wu=[{area:"cell",x:3,y:2,w:4,h:5},...Mu.slice(1).map(r=>({area:"block",x:r,y:2,w:4,h:5})),...bu.map(r=>({area:"block",x:r,y:12,w:4,h:5})),{area:"block",x:2,y:8,w:28,h:3},{area:"block",x:24,y:11,w:3,h:2},{area:"service",x:24,y:14,w:3,h:5},{area:"service",x:24,y:19,w:22,h:2},{area:"corridor",x:31,y:8,w:18,h:3},{area:"office",x:33,y:2,w:8,h:5},{area:"storage",x:32,y:12,w:6,h:6},{area:"maint",x:40,y:12,w:7,h:6},{area:"checkpoint",x:49,y:5,w:7,h:9},{area:"restricted",x:57,y:8,w:18,h:3},{area:"electrical",x:58,y:2,w:8,h:5},{area:"records",x:67,y:12,w:6,h:5},{area:"exit",x:76,y:4,w:11,h:11},{area:"yard",x:88,y:3,w:7,h:15}],th=[...Mu.map(r=>({x:r,y:7,w:4})),...bu.map(r=>({x:r,y:11,w:4}))],da=[{id:"cell_player",name:"Cell Door C-01",x:4,y:7,span:1,axis:"x",kind:"cell",lock:{type:"terminal",terminal:"T_CELL"}},{id:"cell_n2",name:"Cell Door C-02",x:9,y:7,span:1,axis:"x",kind:"cell",lock:{type:"sealed"}},{id:"cell_n3",name:"Cell Door C-03",x:14,y:7,span:1,axis:"x",kind:"cell",lock:null,open:!0},{id:"cell_n4",name:"Cell Door C-04",x:19,y:7,span:1,axis:"x",kind:"cell",lock:{type:"sealed"}},{id:"cell_n5",name:"Cell Door C-05",x:24,y:7,span:1,axis:"x",kind:"cell",lock:null,open:!0},{id:"cell_s1",name:"Cell Door C-06",x:4,y:11,span:1,axis:"x",kind:"cell",lock:null,open:!0},{id:"cell_s2",name:"Cell Door C-07",x:9,y:11,span:1,axis:"x",kind:"cell",lock:{type:"sealed"}},{id:"cell_s3",name:"Cell Door C-08",x:14,y:11,span:1,axis:"x",kind:"cell",lock:null,open:!0},{id:"cell_s4",name:"Cell Door C-09",x:19,y:11,span:1,axis:"x",kind:"cell",lock:{type:"sealed"}},{id:"block_gate",name:"Cell Block Gate",x:30,y:8,span:3,axis:"z",kind:"gate",lock:null},{id:"service_door",name:"Service Door",x:25,y:13,span:1,axis:"x",kind:"swing",lock:null},{id:"office_door",name:"Guard Office",x:36,y:7,span:1,axis:"x",kind:"swing",lock:null},{id:"storage_door",name:"Storage Room",x:34,y:11,span:1,axis:"x",kind:"swing",lock:{type:"item",item:"storage_key"}},{id:"maint_door",name:"Maintenance",x:42,y:11,span:1,axis:"x",kind:"swing",lock:null},{id:"maint_service_door",name:"Service Tunnel",x:44,y:18,span:1,axis:"x",kind:"swing",lock:null},{id:"checkpoint_gate",name:"Checkpoint Gate",x:56,y:8,span:3,axis:"z",kind:"gate",lock:{type:"terminal",terminal:"T_CHECKPOINT"}},{id:"electrical_door",name:"Electrical Control",x:61,y:7,span:1,axis:"x",kind:"swing",lock:{type:"item",item:"access_card"}},{id:"records_door",name:"Records Office",x:69,y:11,span:1,axis:"x",kind:"swing",lock:null},{id:"maglock_door",name:"Magnetic Lock Door",x:75,y:8,span:3,axis:"z",kind:"blast",lock:{type:"flag",flag:"override"}},{id:"exit_gate",name:"Exit Gate",x:87,y:8,span:3,axis:"z",kind:"gate",lock:{type:"terminal",terminal:"T_EXIT"}}],eh=[{id:"T_CELL",name:"ARC Cell Panel C-01",x:5.5,z:7.3,y:1.3,yaw:Math.PI,questions:1,tier:"easy",grants:"cell_open",mount:"wall"},{id:"T_CHECKPOINT",name:"Checkpoint 02 Terminal",x:54.9,z:7.4,y:1.2,yaw:-Math.PI/2+.5,questions:1,tier:"medium",preferredSection:"MATH",requiresFlag:"power",requiresFlagHint:"NO POWER — the checkpoint circuit is dead",grants:"checkpoint_open",mount:"stand"},{id:"T_ELECTRICAL",name:"Lockdown Control Console",x:61.5,z:2.75,y:1.1,yaw:0,questions:2,tier:"medium",preferredSection:"MATH",grants:"override",mount:"console"},{id:"T_EXIT",name:"Exit Authorization",x:85.6,z:7.2,y:1.2,yaw:-Math.PI/2,questions:3,tier:"hard",grants:"exit_open",mount:"stand"}],cv=[{item:"prison_map",x:6.66,y:.785,z:5.28},{item:"storage_key",x:38.5,y:.79,z:2.65},{item:"fuse",x:32.3,y:1.13,z:15.9},{item:"screwdriver",x:35.2,y:.89,z:17.5},{item:"access_card",x:33.6,y:1.02,z:2.3,requiresFlag:"cabinet_open"}],hv=[{id:"note_cell",title:"Scratched into the bunk frame",x:3.45,y:.6,z:3.6,yaw:-.4,body:`DAY 41.

The lockdown siren hasn't stopped since the power surge. The guards stopped bringing food two shifts ago — but they still walk the halls.

The ARC panel by the door is still live. ARC: "Aptitude-Restricted Containment." The Warden's pet project. Answer its questions and it opens. Get them wrong and it screams for the guards.

Think before you answer. Move slow. Stay low.`},{id:"note_c03",title:"Torn page, Cell C-03",x:13.45,y:.6,z:3.4,yaw:.3,body:`They hear footsteps more than they see faces. Crouch and they walk right past.

The lockers in the office and the maintenance room still close from the inside. If one comes for you, hide — but not while it's watching you do it.

The guard office is never locked. The desk drawers are.`},{id:"note_office",title:"Shift memo — Officer Dane",x:35.3,y:.79,z:2.55,yaw:.2,body:`Checkpoint 02 tripped its breaker AGAIN. Maintenance says fuse slot 3 is blown and there are no spares in the panel.

Spares are in Storage — I left the storage key on my desk. Toolbox is in there too.

Also: somebody lost the key to the evidence cabinet. My access card is locked inside it. If you find a screwdriver, pry it open before the Warden notices.

— D.`},{id:"note_maint",title:"Breaker panel log",x:40.03,y:1.4,z:14.6,yaw:Math.PI/2,body:`PANEL B — CHECKPOINT 02 CIRCUIT

Slot 1: OK
Slot 2: OK
Slot 3: BLOWN — REPLACE (30A ceramic fuse, Storage shelf B)

Note to night crew: the service tunnel door behind this room is a shortcut back to Cell Block C. Guards use it on rounds.`},{id:"note_records",title:"ARC Program — Internal Review",x:71,y:.79,z:12.5,yaw:-.3,body:`CONFIDENTIAL

The Aptitude-Restricted Containment program ties every secure door to a standardized-test terminal. The Warden insists it "rewards rehabilitation."

In a lockdown, the only way to release the magnetic locks is the master console in Electrical Control. Two correct authorizations required — and every wrong one sets off the alarm.

The exit gate demands three more. No exceptions. No hints. The terminals do, at least, explain their answers — the Warden calls that "the lesson."`},{id:"note_electrical",title:"Sticky note on the console",x:59.9,y:.93,z:2.7,yaw:.2,body:`If the console asks you two questions, it means the system is in full lockdown.

Override releases the mag-lock door at the end of the restricted corridor and kills the corridor cameras.

The exit gate after that is the last one. Three in a row. Don't rush. Read every word.`}],Su=[{id:"H_office",kind:"locker",x:40.62,z:5,yaw:-Math.PI/2},{id:"H_maint",kind:"locker",x:46.62,z:16.4,yaw:-Math.PI/2},{id:"H_service",kind:"locker",x:30.5,z:19.38,yaw:0},{id:"H_c05",kind:"bed",x:26.55,z:4,yaw:-Math.PI/2},{id:"H_c08",kind:"bed",x:13.45,z:14.4,yaw:Math.PI/2},{id:"H_records",kind:"locker",x:67.38,z:15.4,yaw:Math.PI/2},{id:"H_restricted",kind:"locker",x:66,z:10.62,yaw:Math.PI},{id:"H_exit",kind:"locker",x:76.38,z:13.4,yaw:Math.PI/2}],ih=[{id:"warden_1",start:{x:44,y:9},patrol:[{x:44,y:9,wait:1},{x:37,y:4,wait:3},{x:36,y:9,wait:0},{x:20,y:9,wait:1.5},{x:5,y:9,wait:3},{x:16,y:9,wait:0},{x:25,y:16,wait:1},{x:35,y:19,wait:0},{x:43,y:15,wait:2.5},{x:47,y:9,wait:2}]},{id:"warden_2",start:{x:70,y:9},patrol:[{x:70,y:9,wait:1},{x:58,y:9,wait:2.5},{x:62,y:4,wait:2},{x:66,y:9,wait:0},{x:70,y:14,wait:2.5},{x:73,y:9,wait:1},{x:80,y:9,wait:2},{x:84,y:12,wait:2},{x:79,y:6,wait:1.5}]}],uv=[{id:"cam_block",x:29.6,y:2.85,z:8.8,yaw:-Math.PI/2+.25,sweep:.55,range:10},{id:"cam_corridor",x:48.6,y:2.85,z:8.8,yaw:-Math.PI/2+.3,sweep:.5,range:11},{id:"cam_restricted",x:57.3,y:2.85,z:9.5,yaw:Math.PI/2-.3,sweep:.5,range:12,disabledByFlag:"override"}],es={x:5,z:4.4,yaw:Math.PI+.17},sn=90;class dv{listeners=[];recent=[];time=0;subscribe(t){return this.listeners.push(t),()=>{this.listeners=this.listeners.filter(e=>e!==t)}}emit(t,e,i,n,s=!1){const a={x:t,z:e,radius:i,source:n,priority:s,time:this.time};this.recent.push(a),this.recent.length>20&&this.recent.shift();for(const o of this.listeners)o(a)}update(t){this.time+=t}}function fv(r,t){return r.priority||t?r.radius:r.radius*.55}function $e(r){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const nl=(r,t,e)=>r<t?t:r>e?e:r,pv=(r,t,e)=>r+(t-r)*e,Cn=(r,t,e,i)=>pv(r,t,1-Math.exp(-e*i));function mv(r,t){let e=(t-r)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}const hs={range:16,halfFov:.95,proximity:1.7};function nh(r,t,e,i){if(i.hidden)return 0;const n=t.x-r.x,s=t.z-r.z,a=Math.hypot(n,s),o=i.range*(i.alert?1.25:1);if(a>o)return 0;if(a>hs.proximity){const h=Math.sin(r.yaw),u=Math.cos(r.yaw),d=(n*h+s*u)/Math.max(a,1e-6),f=i.halfFov*(i.alert?1.15:1);if(d<Math.cos(f))return 0}if(!e.lineOfSight(r.x,r.z,t.x,t.z))return 0;const l=Math.pow(Math.max(0,1-a/o),.6),c=a<hs.proximity?2:1;return l*i.visibility*c}const is={patrol:1.55,investigate:2.3,search:1.9,chase:4.35,checkSpot:2.6},gv=1.05;class vv{constructor(t,e=1){this.def=t,this.id=t.id,this.pos={x:t.start.x+.5,z:t.start.y+.5},this.lastPos={...this.pos},this.rng=$e(e)}id;pos;yaw=0;state="patrol";awareness=0;speed=0;lookYaw=0;lastKnown=null;debug="";path=[];pathIdx=0;goal=null;patrolIdx=0;waitTimer=0;repathTimer=0;lostTime=0;stateTime=0;searchPoints=[];targetSpot=null;stuckTimer=0;lastPos;stepDist=0;doorWait=null;rng;seenThisFrame=0;reset(){this.pos={x:this.def.start.x+.5,z:this.def.start.y+.5},this.state="patrol",this.awareness=0,this.patrolIdx=0,this.path=[],this.goal=null,this.lastKnown=null,this.targetSpot=null,this.waitTimer=0,this.doorWait=null}resetTo(t,e,i){this.reset(),this.pos={x:t,z:e},this.patrolIdx=i%this.def.patrol.length}get seen(){return this.seenThisFrame}get isChasing(){return this.state==="chase"}get isAlert(){return this.state!=="patrol"}hear(t,e){if(!e.player.active)return;const i=Math.hypot(t.x-this.pos.x,t.z-this.pos.z),n=e.grid.lineOfSight(this.pos.x,this.pos.z,t.x,t.z);if(!(i>fv(t,n))&&this.state!=="chase"){if(t.priority){this.awareness=Math.max(this.awareness,.6),this.investigate({x:t.x,z:t.z},e,!0),this.debug=`alarm (${t.source})`;return}this.awareness=Math.min(.95,this.awareness+(t.source==="footstep"?.18:.3)),this.state!=="checkSpot"&&(this.investigate({x:t.x,z:t.z},e,!1),this.debug=`heard ${t.source}`)}}notifyHide(t,e){if(this.state==="patrol"&&this.awareness<.3)return;(Math.hypot(t.def.x-this.pos.x,t.def.z-this.pos.z)<14&&nh(this.eye,t.def,e.grid,{range:hs.range,halfFov:hs.halfFov,visibility:1,hidden:!1,alert:!0})>0||this.state==="chase"&&this.lostTime<.6)&&(this.targetSpot=t,this.setState("checkSpot"),this.navigateTo(t.checkPos,e),this.debug="saw player hide")}update(t,e){this.stateTime+=t,this.repathTimer-=t;const i=e.player,n=this.state!=="patrol",s=i.active?nh(this.eye,i,e.grid,{range:hs.range,halfFov:hs.halfFov,visibility:i.visibility,hidden:!!i.hidden,alert:n}):0;if(this.seenThisFrame=s,s>0){const a=this.state==="patrol"?1.35:2.4;this.awareness=Math.min(1,this.awareness+s*a*t),this.lastKnown={x:i.x,z:i.z},this.awareness>=1&&this.state!=="chase"?(this.setState("chase"),e.onSpotted(this),this.debug="spotted"):this.awareness>.35&&this.state==="patrol"&&(this.investigate({x:i.x,z:i.z},e,!1),this.debug="glimpsed")}else this.state!=="chase"&&(this.awareness=Math.max(0,this.awareness-t*(this.state==="patrol"?.25:.08)));if(i.active&&!i.hidden&&Math.hypot(i.x-this.pos.x,i.z-this.pos.z)<gv&&(this.state==="chase"||s>0)&&e.grid.lineOfSight(this.pos.x,this.pos.z,i.x,i.z)){e.onCatch(this,null);return}switch(this.state){case"patrol":this.doPatrol(t,e);break;case"investigate":this.doInvestigate(t,e);break;case"chase":this.doChase(t,s,e);break;case"search":this.doSearch(t,e);break;case"checkSpot":this.doCheckSpot(t,e);break}}setState(t){this.state!==t&&(this.state=t,this.stateTime=0,this.waitTimer=0,t==="chase"&&(this.awareness=1,this.lostTime=0))}investigate(t,e,i){this.setState("investigate"),this.stateTime=0,this.urgent=i,this.waitTimer=0,this.navigateTo(t,e),this.lastKnown=t}urgent=!1;doPatrol(t,e){const i=this.def.patrol;if(this.waitTimer>0){this.waitTimer-=t,this.lookAround(t,.9),this.waitTimer<=0&&(this.patrolIdx=(this.patrolIdx+1)%i.length);return}const n=i[this.patrolIdx],s={x:n.x+.5,z:n.y+.5};if((!this.goal||this.goal.x!==s.x||this.goal.z!==s.z)&&!this.navigateTo(s,e)){this.patrolIdx=(this.patrolIdx+1)%i.length;return}this.follow(t,is.patrol,e)&&(this.waitTimer=n.wait||.01,this.goal=null)}doInvestigate(t,e){(this.follow(t,this.urgent?is.chase*.85:is.investigate,e)||this.stateTime>25)&&(this.waitTimer+=t,this.lookAround(t,1.4),this.waitTimer>2.5&&this.beginSearch(this.lastKnown??this.pos,e,this.awareness>.5?3:1))}doChase(t,e,i){const n=i.player;e>0?this.lostTime=0:this.lostTime+=t,!n.hidden&&this.lostTime<1.3&&(this.lastKnown={x:n.x,z:n.z});const s=this.lastKnown??n,a=Math.hypot(s.x-this.pos.x,s.z-this.pos.z);e>0&&a<6&&i.grid.walkableLine(this.pos.x,this.pos.z,s.x,s.z,.25)?(this.path=[{x:s.x,z:s.z}],this.pathIdx=0,this.goal=s):this.repathTimer<=0&&(this.repathTimer=.35,this.navigateTo(s,i)),(this.follow(t,is.chase,i)||a<.6)&&e===0?(this.beginSearch(s,i,4),this.debug="lost the player"):this.lostTime>8&&this.beginSearch(s,i,4)}beginSearch(t,e,i){this.setState("search"),this.searchPoints=[];for(let n=0;n<40&&this.searchPoints.length<i;n++){const s=this.rng()*Math.PI*2,a=1.5+this.rng()*5,o=Math.floor(t.x+Math.cos(s)*a),l=Math.floor(t.z+Math.sin(s)*a);e.grid.isWalkable(o,l)&&(!e.grid.lineOfSight(t.x,t.z,o+.5,l+.5)&&this.rng()<.6||this.searchPoints.push({p:{x:o+.5,z:l+.5}}))}for(const n of e.hidingSpots)Math.hypot(n.def.x-t.x,n.def.z-t.z)<7&&this.rng()<(i>=3?.4:.2)&&this.searchPoints.splice(Math.floor(this.rng()*(this.searchPoints.length+1)),0,{p:n.checkPos,spot:n});this.goal=null}doSearch(t,e){if(this.stateTime>30||!this.searchPoints.length){if(this.waitTimer<=0){this.setState("patrol"),this.goal=null;let n=0,s=1/0;this.def.patrol.forEach((a,o)=>{const l=Math.hypot(a.x-this.pos.x,a.y-this.pos.z);l<s&&(s=l,n=o)}),this.patrolIdx=n,this.debug="gave up"}return}const i=this.searchPoints[0];if(this.waitTimer>0){this.waitTimer-=t,this.lookAround(t,1.6),this.waitTimer<=0&&(this.searchPoints.shift(),this.goal=null);return}if(!this.goal&&!this.navigateTo(i.p,e)){this.searchPoints.shift();return}if(this.follow(t,is.search,e)){if(i.spot&&(this.faceTowards(i.spot.def),e.onSearchSpot(this,i.spot),e.player.hidden&&e.player.hidden.id===i.spot.id)){e.onCatch(this,i.spot);return}this.waitTimer=i.spot?1.2:1.6}}doCheckSpot(t,e){const i=this.targetSpot;if(!i){this.beginSearch(this.pos,e,2);return}if(this.follow(t,is.checkSpot,e)||this.stateTime>15){if(this.faceTowards(i.def),e.onSearchSpot(this,i),e.player.hidden&&e.player.hidden.id===i.id){e.onCatch(this,i);return}this.targetSpot=null,this.beginSearch(i.def,e,3)}}navigateTo(t,e){const i=e.nav.findPath(this.pos,t);return this.goal={...t},!i||!i.length?(this.path=[],!1):(this.path=i,this.pathIdx=0,!0)}follow(t,e,i){if(this.doorWait)if(this.doorWait.isOpen())this.doorWait=null;else return this.speed=0,!1;if(this.pathIdx>=this.path.length)return this.speed=0,!0;const n=this.path[this.pathIdx],s=this.tileAhead(n);for(const[u,d]of s){const f=i.doorAt(u,d);if(f&&!f.isOpen())return f.isLocked()?(this.path=[],this.repathTimer=0,this.speed=0,this.state!=="chase"):(f.targetOpen||i.openDoor(f),this.doorWait=f,this.speed=0,!1)}const a=n.x-this.pos.x,o=n.z-this.pos.z,l=Math.hypot(a,o),c=e*t;if(l<=Math.max(c,.12))this.pos.x=n.x,this.pos.z=n.z,this.pathIdx++;else{this.pos.x+=a/l*c,this.pos.z+=o/l*c;const u=Math.atan2(a,o);this.yaw+=mv(this.yaw,u)*Math.min(1,t*(e>3?10:6)),this.lookYaw*=Math.max(0,1-t*3)}this.speed=e,this.stepDist+=c;const h=e>3?1.3:.85;return this.stepDist>h&&(this.stepDist=0,i.onStep(this,e>3)),this.stuckTimer+=t,this.stuckTimer>2&&(Math.hypot(this.pos.x-this.lastPos.x,this.pos.z-this.lastPos.z)<.3&&this.goal&&this.navigateTo(this.goal,i),this.lastPos={...this.pos},this.stuckTimer=0),this.pathIdx>=this.path.length}tileAhead(t){const e=t.x-this.pos.x,i=t.z-this.pos.z,n=Math.hypot(e,i)||1,s=[];for(const a of[.6,1]){const o=Math.min(a,n);s.push([Math.floor(this.pos.x+e/n*o),Math.floor(this.pos.z+i/n*o)])}return s}lookAround(t,e){this.speed=0,this.lookYaw=Math.sin(this.stateTime*1.7+this.waitTimer)*e}faceTowards(t){this.yaw=Math.atan2(t.x-this.pos.x,t.z-this.pos.z)}get viewYaw(){return this.yaw+this.lookYaw*.8}get eye(){return{x:this.pos.x,z:this.pos.z,yaw:this.viewYaw}}}function Dl(r,t=!1){const e=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new be;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<r.length;++d){const f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=sh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);const g=sh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function sh(r){let t,e,i,n=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new Ge(a,e,i);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}const Tu={torso:[0,0,.5,.5],legs:[.5,0,.5,.5],arms:[0,.5,.5,.25],head:[.5,.5,.5,.25],vest:[0,.75,.5,.25],sw0:[.5,.75,.125,.25],sw1:[.625,.75,.125,.25],sw2:[.75,.75,.125,.25],sw3:[.875,.75,.125,.25]};function Ei(r,t,e){const[i,n,s,a]=Tu[r],o=.006;return t=o+Math.min(1,Math.max(0,t))*(1-2*o),e=o+Math.min(1,Math.max(0,e))*(1-2*o),[i+t*s,1-(n+(1-e)*a)]}function Ns(r,t){const e=Math.sqrt(Math.max(1e-4,1-r*r-t*t));return[.5+Math.atan2(r,e)/(Math.PI*2),.5+Math.asin(Math.max(-1,Math.min(1,t)))/Math.PI]}const It=(r,t=1)=>`rgba(${r[0]|0},${r[1]|0},${r[2]|0},${t})`,Se=(r,t)=>[r[0]*t,r[1]*t,r[2]*t];class Eu{S;color;height;rm;canvases=[];rng;constructor(t,e){this.S=t,this.rng=$e(e);const i=()=>{const n=document.createElement("canvas");return n.width=n.height=t,this.canvases.push(n),n.getContext("2d",{willReadFrequently:!0})};this.color=i(),this.height=i(),this.rm=i(),this.height.fillStyle="rgb(128,128,128)",this.height.fillRect(0,0,t,t),this.rm.fillStyle="rgb(0,220,0)",this.rm.fillRect(0,0,t,t)}rect(t){const[e,i,n,s]=Tu[t];return{x:Math.round(e*this.S),y:Math.round(i*this.S),w:Math.round(n*this.S),h:Math.round(s*this.S)}}on(t,e){const i=this.rect(t);for(const[n,s]of[[this.color,"color"],[this.height,"height"],[this.rm,"rm"]])n.save(),n.beginPath(),n.rect(i.x,i.y,i.w,i.h),n.clip(),n.translate(i.x,i.y),e(n,i.w,i.h,s),n.restore()}base(t,e,i,n=0,s=.5){this.on(t,(a,o,l,c)=>{a.fillStyle=c==="color"?It(e):c==="height"?Ks(s):`rgb(0,${i*255|0},${n*255|0})`,a.fillRect(0,0,o,l)})}shape(t,e,i,n=null,s=null,a=!0){this.on(t,(o,l,c,h)=>{const u=h==="color"?i:h==="height"?n===null?null:Ks(n):s===null?null:`rgb(0,${s*255|0},0)`;if(u){o.fillStyle=u,o.strokeStyle=u;for(const d of a?[0,-l,l]:[0])o.save(),o.translate(d,0),e(o,l,c),o.restore()}})}stain(t,e,i,n,s,a,o=0,l=null){const c=this.rng,h=Array.from({length:7+Math.floor(c()*6)},()=>({dx:(c()-.5)*n*1.4,dy:(c()-.5)*n,r:n*(.18+c()*.35),a:a*(.4+c()*.6)})),u=Array.from({length:o},()=>({dx:(c()-.5)*n,len:n*(.8+c()*2.2),w:n*(.04+c()*.05)}));this.on(t,(d,f,g,v)=>{if(v!=="height"&&!(v==="rm"&&l===null))for(const m of[0,-f,f]){const p=e*f+m,x=(1-i)*g;for(const _ of h)d.fillStyle=v==="color"?It(s,_.a):`rgba(0,${l*255|0},0,${_.a})`,d.beginPath(),d.ellipse(p+_.dx*f,x+_.dy*g,_.r*f,_.r*g*.8,c()*3,0,Math.PI*2),d.fill();if(v==="color")for(const _ of u){const y=d.createLinearGradient(0,x,0,x+_.len*g);y.addColorStop(0,It(s,a)),y.addColorStop(1,It(s,0)),d.fillStyle=y,d.fillRect(p+_.dx*f,x,Math.max(1.5,_.w*f),_.len*g)}}})}spatter(t,e,i,n,s,a){const o=this.rng,l=Array.from({length:a},()=>{const c=o()*Math.PI*2,h=Math.pow(o(),1.6)*n;return{x:e+Math.cos(c)*h,y:i+Math.sin(c)*h*.8,s:.002+o()*.006*(1-h/n),al:.5+o()*.45}});this.on(t,(c,h,u,d)=>{if(d==="color")for(const f of l)c.fillStyle=It(s,f.al),c.beginPath(),c.arc(f.x*h,(1-f.y)*u,Math.max(.8,f.s*h),0,Math.PI*2),c.fill()})}grain(t,e,i,n,s=1){const a=this.rect(t),o=this.color.getImageData(a.x,a.y,a.w,a.h),l=this.height.getImageData(a.x,a.y,a.w,a.h),c=o.data,h=l.data,u=xv(s),d=64/this.S;for(let f=0;f<a.h;f++)for(let g=0;g<a.w;g++){const v=(f*a.w+g)*4,m=u(g*d*.5,f*d*.5)*.6+u(g*d*2,f*d*2)*.4,p=Math.random(),x=1+(m-.5)*e*2+(p-.5)*e*.6;c[v]*=x,c[v+1]*=x,c[v+2]*=x;let _=(p-.5)*i*.5+(m-.5)*i*.6;n&&(_+=(Math.sin((g+f)*1.9)*.5+Math.sin((g-f)*1.9)*.3)*n),h[v]=h[v+1]=h[v+2]=Math.max(0,Math.min(255,h[v]+_*255))}this.color.putImageData(o,a.x,a.y),this.height.putImageData(l,a.x,a.y)}build(t=2.2){const e=this.S,i=new Pn(this.color.canvas);i.colorSpace=Le;const n=this.height.getImageData(0,0,e,e).data,s=document.createElement("canvas");s.width=s.height=e;const a=s.getContext("2d"),o=a.createImageData(e,e),l=(u,d)=>n[((d+e)%e*e+(u+e)%e)*4]/255;for(let u=0;u<e;u++)for(let d=0;d<e;d++){const f=(l(d+1,u)-l(d-1,u))*t,g=(l(d,u+1)-l(d,u-1))*t,v=-f,m=g,p=1,x=Math.hypot(v,m,p),_=(u*e+d)*4;o.data[_]=(v/x*.5+.5)*255,o.data[_+1]=(m/x*.5+.5)*255,o.data[_+2]=(p/x*.5+.5)*255,o.data[_+3]=255}a.putImageData(o,0,0);const c=new Pn(s),h=new Pn(this.rm.canvas);for(const u of[i,c,h])u.anisotropy=4,u.generateMipmaps=!0,u.minFilter=on;return{map:i,normalMap:c,rmMap:h,dispose:()=>{i.dispose(),c.dispose(),h.dispose()}}}}function Ks(r){const t=Math.max(0,Math.min(255,r*255))|0;return`rgb(${t},${t},${t})`}function xv(r){const t=$e(r),e=256,i=new Float32Array(e*e).map(()=>t()),n=s=>s*s*(3-2*s);return(s,a)=>{const o=Math.floor(s),l=Math.floor(a),c=n(s-o),h=n(a-l),u=(g,v)=>i[(v&e-1)*e+(g&e-1)],d=u(o,l)+(u(o+1,l)-u(o,l))*c,f=u(o,l+1)+(u(o+1,l+1)-u(o,l+1))*c;return d+(f-d)*h}}function Au(r,t){const e="head";r.base(e,t.skin,.62,0,.5);const i=(h,u)=>Ns(h,u),n=(h,u,d,f,g,v,m=null)=>{const[p,x]=i(h,u);r.on(e,(_,y,P,C)=>{if(C==="rm"||C==="height"&&m===null)return;const A=_.createRadialGradient(p*y,(1-x)*P,0,p*y,(1-x)*P,Math.max(d*y,1));C==="color"?(A.addColorStop(0,It(g,v)),A.addColorStop(1,It(g,0))):(A.addColorStop(0,`rgba(${m*255|0},${m*255|0},${m*255|0},0.8)`),A.addColorStop(1,"rgba(128,128,128,0)")),_.fillStyle=A,_.save(),_.translate(p*y,(1-x)*P),_.scale(1,f/d),_.translate(-p*y,-(1-x)*P),_.fillRect(0,0,y,P*3),_.restore()})},s=(h,u,d,f,g)=>{r.on(e,(v,m,p,x)=>{x!=="rm"&&(x==="height"&&g===null||(v.strokeStyle=x==="color"?It(d,f):Ks(g),v.lineWidth=u*m,v.lineCap="round",v.lineJoin="round",v.beginPath(),h.forEach(([_,y],P)=>{const[C,A]=i(_,y);P?v.lineTo(C*m,(1-A)*p):v.moveTo(C*m,(1-A)*p)}),v.stroke()))})},a=[Math.min(255,t.skin[0]*1.12),t.skin[1]*.86,t.skin[2]*.82],o=Se(t.skin,.45);n(0,-.12,.05,.08,a,.45);for(const h of[-1,1])n(h*.5,-.12,.05,.05,a,.35),n(h*.97,0,.035,.07,a,.5);for(const h of[-1,1]){n(h*.36,.08,.05,.035,o,.85,.35),n(h*.36,-.01,.045,.02,[70,45,55],.45+t.age*.2),s([[h*.24,.115],[h*.36,.13],[h*.48,.105]],.006,[40,25,22],.85,.42),s([[h*.26,.05],[h*.36,.035],[h*.47,.055]],.004,[60,35,35],.5,.45);const u=.17-t.angry*.04,d=.23+t.angry*.02;for(let f=0;f<3;f++)s([[h*.13,u+f*.012],[h*.3,.215+f*.01],[h*.52,d-.01+f*.006]],.011-f*.002,t.brows,.75,.6)}s([[-.05,.2],[-.035,.32]],.004,o,.5+t.angry*.3,.38),s([[.05,.2],[.035,.32]],.004,o,.5+t.angry*.3,.38);for(let h=0;h<3;h++)s([[-.35,.38+h*.06],[0,.4+h*.06],[.35,.38+h*.06]],.003,o,.15+t.age*.3,.42);s([[-.08,.1],[-.1,-.15],[-.13,-.25]],.012,o,.3,null),s([[.08,.1],[.1,-.15],[.13,-.25]],.012,o,.3,null);for(const h of[-1,1])n(h*.07,-.285,.01,.007,[25,12,10],.95,.3);for(const h of[-1,1])s([[h*.15,-.24],[h*.24,-.36],[h*.28,-.5]],.006,o,.45+t.age*.3,.38);r.on(e,(h,u,d,f)=>{if(f!=="color")return;const g=h.createLinearGradient(0,d*.84,0,d*.96);g.addColorStop(0,It(Se(t.skin,.55),.85)),g.addColorStop(.45,It(Se(t.skin,.8),.45)),g.addColorStop(1,It(Se(t.skin,.9),.15)),h.fillStyle=g,h.fillRect(0,d*.84,u,d*.12);for(const[v,m]of[[.33,.22],[.67,.22],[0,.3],[1,.3]]){const p=h.createRadialGradient(v*u,d*.9,0,v*u,d*.9,u*.09);p.addColorStop(0,It(Se(t.skin,.6),m)),p.addColorStop(1,It(Se(t.skin,.6),0)),h.fillStyle=p,h.fillRect(0,d*.84,u,d*.12)}if(t.stubble>0||t.beard>0){h.fillStyle=It(t.hair??t.brows,.35*Math.max(t.stubble,t.beard));for(let v=0;v<900;v++){const m=.3+r.rng()*.4,p=.84+Math.pow(r.rng(),1.8)*.06;h.fillRect(m*u,p*d,1.2,1.2)}}});const l=[t.skin[0]*.72,t.skin[1]*.45,t.skin[2]*.45];s([[-.2,-.5],[-.1,-.465],[0,-.47],[.1,-.465],[.2,-.5]],.012,l,.8,.52),s([[-.17,-.49],[0,-.485],[.17,-.49]],.005,[30,14,12],.95,.35),s([[-.12,-.52],[0,-.53],[.12,-.52]],.01,l,.5,.55);const c=Math.max(t.stubble*.5,t.beard*.95);if(c>0){const h=t.hair??t.brows,u=r.rng,d=[];for(let f=0;f<2600*(t.beard?1.6:1);f++){const g=(u()-.5)*1.9,v=-.15-u()*.85;if(g*g+v*v>.98)continue;const m=Math.abs(v+.49)<.04&&Math.abs(g)<.18,p=v>-.33&&Math.abs(g)<.3;m||p&&v>-.38||d.push([g,v])}if(r.on(e,(f,g,v,m)=>{if(m!=="rm")for(const[p,x]of d){const[_,y]=i(p,x);f.fillStyle=m==="color"?It(h,c*(.25+Math.random()*.5)):Ks(.55),f.fillRect(_*g,(1-y)*v,t.beard?2:1.2,t.beard?2.5:1.2)}}),t.stubble>0)for(const f of[-1,1])n(f*.35,-.6,.07,.06,h,t.stubble*.25)}if(t.hair){const h=t.hair;r.on(e,(u,d,f,g)=>{g==="rm"?u.fillStyle="rgb(0,200,0)":u.fillStyle=g==="color"?It(h,.92):Ks(.56),u.beginPath();const v=.5+Math.asin(.62+t.hairline*.25)/Math.PI;u.moveTo(0,0);for(let m=0;m<=64;m++){const p=m/64,x=Math.cos((p-.5)*Math.PI*2),_=Math.exp(-Math.pow((Math.abs(p-.5)-.25)/.05,2))*.06,y=x>0?.56+(v-.56)*x:.56+x*.12;u.lineTo(p*d,(1-(y+_))*f)}u.lineTo(d,0),u.closePath(),u.fill()})}t.scar&&s([[.3,.32],[.36,.17],[.42,.02]],.007,[150,95,90],.75,.62),t.bruise&&n(-.45,-.1,.05,.05,[70,50,80],.55),t.blood>0&&(r.spatter(e,Ns(.4,-.3)[0],Ns(.4,-.3)[1],.05,[70,8,6],Math.round(40*t.blood)),r.spatter(e,Ns(-.2,-.7)[0],Ns(-.2,-.7)[1],.03,[70,8,6],Math.round(25*t.blood))),r.grain(e,.06,.08,0,71)}function yv(r,t){const e=new Eu(1024,r),i=[36,42,54],n=[27,31,40],s=[24,26,30],a=[62,9,7],o=[42,12,10],l=[58,50,40];e.base("torso",i,.88,0,.5),e.shape("torso",(h,u,d)=>h.fillRect(0,d*.8,u,d*.2),It(n),.5),e.shape("torso",(h,u,d)=>{h.fillRect(u*.497,d*.05,u*.006,d*.72)},It(Se(i,.6)),.4,null);for(let h=0;h<6;h++)e.shape("torso",(u,d,f)=>{u.beginPath(),u.arc(d*.512,f*(.1+h*.12),d*.006,0,7),u.fill()},It([70,72,70]),.65);e.stain("torso",.27,.6,.07,[20,22,26],.4),e.stain("torso",.73,.6,.07,[20,22,26],.4),e.grain("torso",.07,.06,.05,11),e.base("vest",s,.75,0,.55);for(let h=0;h<4;h++)e.shape("vest",(u,d,f)=>u.fillRect(d*.36,f*(.12+h*.1),d*.28,f*.035),It(Se(s,1.5)),.68,.8);e.shape("vest",(h,u,d)=>{h.fillRect(u*.24,0,u*.06,d),h.fillRect(u*.7,0,u*.06,d)},It(Se(s,.75)),.45),e.shape("vest",(h,u,d)=>{h.fillRect(u*.555,d*.62,u*.09,d*.1)},It([16,17,20]),.6),e.shape("vest",(h,u,d)=>{h.font=`bold ${d*.07}px "Arial Narrow", Arial, sans-serif`,h.textAlign="center",h.fillText(t.toUpperCase(),u*.6,d*.695)},It([150,148,140]),.58),e.shape("vest",(h,u,d)=>{h.font=`900 ${d*.13}px "Arial Black", Impact, sans-serif`,h.textAlign="center",h.fillText("CORRECTIONS",0,d*.42)},It([170,160,120]),.6),e.shape("vest",(h,u,d)=>{h.font=`bold ${d*.07}px Arial, sans-serif`,h.textAlign="center",h.fillText("BLACKRIDGE C.F.",0,d*.56)},It([150,140,110]),.58),e.stain("vest",.42,.3,.12,l,.35),e.stain("vest",.47,.55,.09,o,.7,3,.45),e.spatter("vest",.52,.45,.12,a,120),e.stain("vest",.62,.2,.05,o,.55,2,.45),e.grain("vest",.1,.1,.12,13),e.base("arms",i,.88,0,.5),e.shape("arms",(h,u,d)=>{h.save(),h.translate(u*.25,d*.14),h.beginPath(),h.moveTo(-u*.045,-d*.07),h.lineTo(u*.045,-d*.07),h.lineTo(u*.045,d*.03),h.quadraticCurveTo(0,d*.11,-u*.045,d*.03),h.closePath(),h.fill(),h.restore()},It([150,120,50]),.62),e.shape("arms",(h,u,d)=>{h.save(),h.translate(u*.25,d*.14),h.beginPath(),h.moveTo(-u*.038,-d*.06),h.lineTo(u*.038,-d*.06),h.lineTo(u*.038,d*.025),h.quadraticCurveTo(0,d*.095,-u*.038,d*.025),h.closePath(),h.fill(),h.restore()},It([22,26,40]),.6),e.shape("arms",(h,u,d)=>{h.font=`bold ${d*.05}px Arial, sans-serif`,h.textAlign="center",h.fillText("BCF",u*.25,d*.15)},It([170,140,60]),.64),e.shape("arms",(h,u,d)=>{for(let f=0;f<4;f++)h.fillRect(0,d*(.5+f*.025),u,d*.008)},It(Se(i,.75)),.42),e.shape("arms",(h,u,d)=>h.fillRect(0,d*.95,u,d*.05),It(Se(i,.7)),.6),e.stain("arms",.6,.15,.08,o,.6,1,.45),e.spatter("arms",.55,.25,.1,a,60),e.grain("arms",.07,.06,.05,17),e.base("legs",n,.9,0,.5),e.shape("legs",(h,u,d)=>h.fillRect(u*.245,0,u*.01,d),It(Se(n,.6)),.4),e.shape("legs",(h,u,d)=>h.fillRect(u*.18,d*.25,u*.13,d*.14),It(Se(n,1.2)),.62),e.shape("legs",(h,u,d)=>h.fillRect(u*.18,d*.25,u*.13,d*.02),It(Se(n,.7)),.68),e.stain("legs",.5,.48,.12,[52,52,54],.35),e.shape("legs",(h,u,d)=>{const f=h.createLinearGradient(0,d*.72,0,d);f.addColorStop(0,It(l,0)),f.addColorStop(1,It(l,.55)),h.fillStyle=f,h.fillRect(0,d*.72,u,d*.28)},It(l,.4)),e.stain("legs",.45,.62,.05,o,.6,2,.45),e.spatter("legs",.42,.7,.12,a,70),e.shape("legs",(h,u,d)=>{for(let f=0;f<5;f++)h.fillRect(u*.38,d*(.44+f*.03),u*.24,d*.006)},It(Se(n,.8)),.42),e.grain("legs",.08,.06,.06,19);const c=r%2===0;return Au(e,c?{skin:[104,70,52],brows:[22,18,16],hair:[20,17,15],hairline:.15,stubble:.7,beard:.35,age:.45,angry:.9,scar:!1,bruise:!1,blood:.4}:{skin:[158,112,92],brows:[40,32,28],hair:[34,28,24],hairline:.25,stubble:.9,beard:0,age:.7,angry:1,scar:!0,bruise:!1,blood:.6}),e.base("sw0",[16,16,17],.32,0,.5),e.grain("sw0",.12,.15,0,23),e.base("sw1",[20,19,18],.5,0,.5),e.grain("sw1",.15,.2,0,29),e.base("sw2",[175,172,165],.28,1,.5),e.shape("sw2",(h,u,d)=>h.fillRect(0,d*.5,u,d*.5),It([170,132,60]),.5,null,!1),e.grain("sw2",.1,.05,0,31),e.base("sw3",[20,23,30],.75,0,.5),e.on("sw3",(h,u,d,f)=>{if(f==="color")h.fillStyle="rgb(10,10,11)";else if(f==="rm")h.fillStyle="rgb(0,40,30)";else return;h.fillRect(0,d*.5,u,d*.5)}),e.grain("sw3",.06,.05,.08,37),e.build(2.4)}function _v(r){const t=new Eu(512,r.seed),e=[70,58,42],i=[120,96,40],n=[48,14,10],s=r.suit,a=[150,142,124],o=[38,48,62];return r.top==="jumpsuit"?(t.base("torso",s,.9,0,.5),t.shape("torso",(l,c,h)=>{l.beginPath(),l.moveTo(c*.44,0),l.lineTo(c*.5,h*.22),l.lineTo(c*.56,0),l.fill()},It(r.skin),.5),t.shape("torso",(l,c,h)=>l.fillRect(c*.497,h*.22,c*.006,h*.55),It(Se(s,.6)),.42),t.shape("torso",(l,c,h)=>{l.font=`900 ${h*.1}px "Arial Black", Impact, sans-serif`,l.textAlign="center",l.fillText("BCF",0,h*.35),l.font=`bold ${h*.06}px Arial, sans-serif`,l.fillText(r.number,0,h*.44)},It([30,26,22],.75),.55),t.shape("torso",(l,c,h)=>{l.font=`bold ${h*.045}px Arial, sans-serif`,l.textAlign="center",l.fillText(r.number,c*.6,h*.3)},It([30,26,22],.7),.55)):(t.base("torso",a,.92,0,.5),t.shape("torso",(l,c,h)=>{l.fillRect(0,0,c,h*.1),l.fillRect(c*.18,0,c*.14,h*.32),l.fillRect(c*.68,0,c*.14,h*.32)},It(r.skin),.5,.55),t.shape("torso",(l,c,h)=>{l.beginPath(),l.ellipse(c*.5,0,c*.08,h*.2,0,0,7),l.fill()},It(r.skin),.5,.55),t.shape("torso",(l,c,h)=>l.fillRect(0,h*.74,c,h*.26),It(s),.55,.9),t.shape("torso",(l,c,h)=>{l.fillRect(c*.45,h*.72,c*.1,h*.14)},It(Se(s,.75)),.65),r.tattoos&&t.shape("torso",(l,c,h)=>{l.lineWidth=2,l.beginPath(),l.arc(c*.26,h*.14,c*.03,0,7),l.moveTo(c*.23,h*.22),l.lineTo(c*.3,h*.08),l.stroke()},It(o,.7))),t.stain("torso",.5,.62,.12,i,.3),t.stain("torso",.3,.6,.08,i,.3),t.stain("torso",.56,.35,.1,e,.45),t.stain("torso",.45,.48,.05,n,.6,2),t.grain("torso",.1,.07,.04,r.seed+1),r.top==="jumpsuit"?(t.base("arms",s,.9,0,.5),t.shape("arms",(l,c,h)=>l.fillRect(0,h*.62,c,h*.38),It(r.skin),.5,.6),t.shape("arms",(l,c,h)=>l.fillRect(0,h*.56,c,h*.07),It(Se(s,.8)),.62)):t.base("arms",r.skin,.6,0,.5),r.tattoos&&t.shape("arms",(l,c,h)=>{l.lineWidth=2.2,l.beginPath(),l.moveTo(c*.2,h*.7),l.lineTo(c*.3,h*.82),l.moveTo(c*.3,h*.7),l.lineTo(c*.2,h*.82),l.arc(c*.25,h*.3,c*.035,0,7),l.moveTo(c*.7,h*.25),l.lineTo(c*.8,h*.4),l.lineTo(c*.7,h*.55),l.stroke(),l.font=`bold ${h*.07}px serif`,l.textAlign="center",l.fillText("13",c*.75,h*.8)},It(o,.65)),t.stain("arms",.5,.4,.1,e,.45),t.grain("arms",.1,.07,.03,r.seed+2),t.base("legs",s,.9,0,.5),t.stain("legs",.5,.45,.14,e,.5),t.stain("legs",.3,.2,.1,e,.5),t.shape("legs",(l,c,h)=>{const u=l.createLinearGradient(0,h*.7,0,h);u.addColorStop(0,It(e,0)),u.addColorStop(1,It(e,.7)),l.fillStyle=u,l.fillRect(0,h*.7,c,h*.3)},It(e,.5)),t.stain("legs",.55,.7,.06,n,.55,1),t.grain("legs",.1,.07,.05,r.seed+3),t.base("vest",s,.9,0,.5),Au(t,{skin:r.skin,brows:Se(r.hair,.9),hair:r.hair,hairline:r.hairline,stubble:r.stubble,beard:r.beard,age:r.age,angry:.3,scar:r.seed%2===0,bruise:r.bruise,blood:0}),t.base("sw0",[60,58,54],.95,0,.5),t.grain("sw0",.15,.1,.1,r.seed+5),t.base("sw1",r.skin,.6,0,.5),t.grain("sw1",.08,.1,0,r.seed+6),t.base("sw2",r.hair,.8,0,.5),t.grain("sw2",.35,.4,.25,r.seed+7),t.base("sw3",a,.9,0,.5),t.build(1.8)}const Rn=["hips","spine","chest","neck","head","upperArmL","foreArmL","handL","upperArmR","foreArmR","handR","thighL","shinL","footL","thighR","shinR","footR"],Mv={hips:null,spine:"hips",chest:"spine",neck:"chest",head:"neck",upperArmL:"chest",foreArmL:"upperArmL",handL:"foreArmL",upperArmR:"chest",foreArmR:"upperArmR",handR:"foreArmR",thighL:"hips",shinL:"thighL",footL:"shinL",thighR:"hips",shinR:"thighR",footR:"shinR"},we={hips:[0,.97,0],spine:[0,1.08,-.005],chest:[0,1.27,-.012],neck:[0,1.5,-.02],head:[0,1.6,-.005],headTop:[0,1.81,0],upperArm:[.185,1.445,-.025],foreArm:[.215,1.16,-.045],hand:[.226,.912,-.02],handEnd:[.23,.72,-.005],thigh:[.092,.93,0],shin:[.098,.505,.012],foot:[.1,.088,-.03],toe:[.105,.015,.15]},ze=(r,t=1)=>new T(r[0]*t,r[1],r[2]),Ce=(r,t,e)=>{const i=Math.min(1,Math.max(0,(e-r)/(t-r)));return i*i*(3-2*i)};function ti(r,t,e,i={}){const n=i.ref??new T(0,0,1),s=[],a=[],o=[],l=[0];for(let p=1;p<r.length;p++)l.push(l[p-1]+r[p].c.distanceTo(r[p-1].c));const c=l[l.length-1]||1,h=new T,u=new T,d=new T;for(let p=0;p<r.length;p++){const x=r[p],_=r[Math.max(0,p-1)].c,y=r[Math.min(r.length-1,p+1)].c;h.subVectors(y,_).normalize(),u.copy(n).addScaledVector(h,-n.dot(h)).normalize(),d.crossVectors(h,u).normalize();let P=l[p]/c;i.vTopFirst&&(P=1-P);const C=x.n??2;for(let A=0;A<=t;A++){let L=A/t;const w=L*Math.PI*2-Math.PI,M=Math.cos(w),D=Math.sin(w),z=2/C,B=Math.sign(M)*Math.pow(Math.abs(M),z),Y=Math.sign(D)*Math.pow(Math.abs(D),z),Q=(x.zo??0)*Math.max(0,M),$=new T().copy(x.c).addScaledVector(u,B*x.rz+Q).addScaledVector(d,Y*x.rx);s.push($.x,$.y,$.z),i.mirrorU&&(L=1-L);const[et,q]=i.uv?i.uv(L,P):Ei(e,L,P);a.push(et,q)}}const f=t+1;for(let p=0;p<r.length-1;p++)for(let x=0;x<t;x++){const _=p*f+x,y=_+1,P=_+f,C=P+1;o.push(_,y,C,_,C,P)}const g=(p,x)=>{const _=r[p],y=r[Math.max(0,Math.min(r.length-1,p-x))].c,P=new T().subVectors(_.c,y).normalize(),C=_.c.clone().addScaledVector(P,Math.min(_.rx,_.rz)*.55),A=s.length/3;s.push(C.x,C.y,C.z);const[L,w]=i.uv?i.uv(.5,p===0?0:1):Ei(e,.5,p===0!=!!i.vTopFirst?.01:.99);a.push(L,w);for(let M=0;M<t;M++){const D=p*f+M,z=D+1;x>0?o.push(D,z,A):o.push(D,A,z)}};i.capStart&&g(0,-1),i.capEnd&&g(r.length-1,1);const v=new be;v.setAttribute("position",new Jt(s,3)),v.setAttribute("uv",new Jt(a,2)),v.setIndex(o),v.computeVertexNormals();const m=v.getAttribute("normal");for(let p=0;p<r.length;p++){const x=p*f,_=x+t,y=m.getX(x)+m.getX(_),P=m.getY(x)+m.getY(_),C=m.getZ(x)+m.getZ(_),A=Math.hypot(y,P,C)||1;m.setXYZ(x,y/A,P/A,C/A),m.setXYZ(_,y/A,P/A,C/A)}return v}function Re(r,t,e,i=.5,n=.5,s=.4){const a=r;a.applyMatrix4(t);const o=a.getAttribute("uv");for(let l=0;l<o.count;l++){const[c,h]=Ei(e,i+(o.getX(l)-.5)*s,n+(o.getY(l)-.5)*s);o.setXY(l,c,h)}if(!a.index){const l=Array.from({length:a.getAttribute("position").count},(c,h)=>h);a.setIndex(l)}return a}const Pe=(r,t,e,i=0,n=0,s=0,a=1,o=1,l=1)=>new zt().compose(new T(r,t,e),new kn().setFromEuler(new di(i,n,s)),new T(a,o,l)),Ir={cx:0,cy:1.697,cz:.012,A:.081,B:.112,C:.1},ei=(r,t,e,i,n,s)=>Math.exp(-(((r-e)/n)**2+((t-i)/s)**2));function sl(r,t=new T){const{A:e,B:i,C:n}=Ir;let s=r.x*e,a=r.y*i,o=r.z*n;r.z<0&&(o*=1.07,a*=1+.04*-r.z);const l=Ce(.15,-.85,r.y);s*=1-.2*l,r.z>0&&(o*=1-.05*l),r.z<0&&(o*=1-.35*l),r.z>.35&&(o-=(r.z-.35)*.012);let c=0;if(r.z>0){const u=Ce(.15,.6,r.z);c+=.007*ei(r.x,r.y,0,.21,.6,.07)*u;for(const d of[-1,1])c-=.011*ei(r.x,r.y,d*.36,.08,.12,.08)*u,c+=.006*ei(r.x,r.y,d*.52,-.06,.14,.1)*u,c-=.004*ei(r.x,r.y,d*.72,.24,.12,.12)*u,c+=.004*ei(r.x,r.y,d*.1,-.27,.05,.04)*u,c-=.003*ei(r.x,r.y,d*.3,-.42,.06,.12)*u,c+=.006*ei(r.x,r.y,d*.62,-.55,.14,.12)*u;c+=.021*ei(r.x,r.y,0,-.12,.065,.13)*u,c+=.007*ei(r.x,r.y,0,-.24,.06,.05)*u,c+=.004*ei(r.x,r.y,0,-.47,.18,.04)*u,c-=.003*ei(r.x,r.y,0,-.495,.16,.012)*u,c+=.008*ei(r.x,r.y,0,-.72,.13,.1)*u,c-=.003*ei(r.x,r.y,0,-.6,.12,.05)*u}const h=Math.hypot(s,a,o)||1;return t.set(Ir.cx+s+s/h*c,Ir.cy+a+a/h*c,Ir.cz+o+o/h*c),t}function bv(){const r=new ii(1,44,34);r.rotateY(-Math.PI/2);const t=r.getAttribute("position"),e=r.getAttribute("uv"),i=new T,n=new T;for(let s=0;s<t.count;s++){i.set(t.getX(s),t.getY(s),t.getZ(s)).normalize(),sl(i,n),t.setXYZ(s,n.x,n.y,n.z);const[a,o]=Ei("head",e.getX(s),e.getY(s));e.setXY(s,a,o)}return r.computeVertexNormals(),r}function Cu(r){const t=r.height/1.8,e=r.build,i=r.shoulders,n=[],s=(k,H)=>n.push({geo:k,bones:H}),a=r.outfit==="guard",o=[[.845,.075,.06,0,2],[.9,.162,.106,0,2.3],[.98,.158,.1,.004,2.3],[1.05,.146,.094,.01+r.belly*.035,2.2],[1.12,.148,.098,.012+r.belly*.03,2.2],[1.2,.158*i,.105,.01,2.3],[1.28,.17*i,.113,.012,2.4],[1.36,.178*i,.11,.008,2.5],[1.42,.183*i,.1,0,2.6],[1.462,.168*i,.084,0,2.4],[1.5,.098,.064,0,2.1],[1.53,.06,.054,0,2]].map(([k,H,V,j,st])=>({c:new T(0,k,k>1.4?-.018:k<.95?-.008:-.005),rx:H*e,rz:V*e,zo:j,n:st})),l=k=>H=>Math.sign(H.x)===k?Ce(1.36,1.44,H.y)*Ce(.1,.16,Math.abs(H.x)):0,c=k=>H=>Math.sign(H.x)===k?Ce(.98,.88,H.y)*Ce(.02,.08,Math.abs(H.x)):0;s(ti(o,32,"torso",{ref:new T(0,0,1),capStart:!0}),[{b:"hips",bias:1.3},{b:"spine"},{b:"chest"},{b:"neck",gate:k=>Ce(1.48,1.53,k.y)},{b:"upperArmL",gate:l(1)},{b:"upperArmR",gate:l(-1)},{b:"thighL",gate:c(1)},{b:"thighR",gate:c(-1)}]),s(Re(new ii(1,16,10),Pe(0,.872,-.008,0,0,0,.1*e,.065,.088*e),"legs",.5,.96,.04),[{b:"hips",bias:1.6},{b:"thighL",gate:k=>k.x>.02?.6:0},{b:"thighR",gate:k=>k.x<-.02?.6:0}]);const h=[[1.47,.07],[1.53,.066],[1.6,.062],[1.655,.057]].map(([k,H])=>({c:new T(0,k,-.024+(k-1.47)*.1),rx:H*(.88+e*.14),rz:H*.9}));if(s(ti(h,20,"head",{uv:(k,H)=>Ei("head",k,.04+H*.12)}),[{b:"chest",gate:k=>Ce(1.53,1.48,k.y)},{b:"neck"},{b:"head",gate:k=>Ce(1.6,1.65,k.y)}]),a||r.sleeves!=="none"){const k=[[1.485,.078,.074],[1.53,.074,.069],[1.565,.072,.066]].map(([H,V,j])=>({c:new T(0,H,-.02+(H-1.47)*.12),rx:V*e,rz:j*e}));s(ti(k,24,"torso",{uv:(H,V)=>Ei("torso",H,.955+V*.03)}),[{b:"chest"},{b:"neck"}])}s(bv(),[{b:"head"}]);for(const k of[-1,1]){const H=new ii(1,10,8),V=Pe(k*.077,1.69,-.004,0,k*.35,0,.011,.03,.02);s(Re(H,V,"head",k>0?.76:.24,.52,.06),[{b:"head"}])}for(const k of[1,-1]){const H=ze(we.upperArm,k).setX(we.upperArm[0]*k*i),V=ze(we.foreArm,k).setX(we.foreArm[0]*k*i),j=ze(we.hand,k).setX(we.hand[0]*k*i),st=(O,Z,it)=>O.clone().lerp(Z,it),tt=e*(a?1.14:1),Bt=[{c:H.clone().add(new T(-k*.01,.035,0)),rx:.03,rz:.035},{c:H.clone().add(new T(0,.012,0)),rx:.052*tt,rz:.054*tt},{c:st(H,V,.18),rx:.05*tt,rz:.05*tt},{c:st(H,V,.45),rx:.044*tt,rz:.047*tt},{c:st(H,V,.8),rx:.039*tt,rz:.04*tt},{c:V.clone(),rx:.037*tt,rz:.038*tt},{c:st(V,j,.15),rx:.04*tt,rz:.041*tt},{c:st(V,j,.45),rx:.036*tt,rz:.035*tt},{c:st(V,j,.8),rx:.029*tt,rz:.026*tt},{c:j.clone().add(new T(0,.01,0)),rx:.027*tt,rz:.022*tt}],ct=k>0?"L":"R";s(ti(Bt,20,"arms",{capStart:!0,vTopFirst:!0,mirrorU:k<0}),[{b:"chest",gate:O=>Ce(1.41,1.47,O.y)*.6},{b:`upperArm${ct}`},{b:`foreArm${ct}`},{b:`hand${ct}`,gate:O=>Ce(.96,.92,O.y)}]),a&&r.sleeves==="long"&&s(Re(new ot(1,1,1),Pe(k*.12*i*e,1.478,-.018,0,0,k*-.32,.1,.008,.05),"torso",.5,.93,.05),[{b:"chest"}]);const Nt="sw1",I=r.grip[k>0?0:1],$t=j.clone().add(new T(0,-.005,0)),Mt=$t.clone().add(new T(k*.006,-.09,.01+I*.012)),At=[{c:$t,rx:.016,rz:.03},{c:st($t,Mt,.5),rx:.017,rz:.042},{c:Mt,rx:.014,rz:.043}],dt=a?1.04:1;s(ti(At.map(O=>({...O,rx:O.rx*dt,rz:O.rz*dt})),14,Nt,{capStart:!0,capEnd:!0}),[{b:`hand${ct}`},{b:`foreArm${ct}`,gate:O=>Ce(.9,.92,O.y)}]);const kt=[[.028,.072,.0088],[.009,.08,.0092],[-.01,.074,.0088],[-.028,.06,.0078]];for(const[O,Z,it]of kt){const wt=[Mt.clone().add(new T(0,.004,O))];let ht=new T(0,-1,0);const gt=new T(0,0,1),Wt=Z/3;for(let vt=0;vt<3;vt++)ht=ht.clone().applyAxisAngle(gt,-k*(.25+I*.75)),wt.push(wt[wt.length-1].clone().addScaledVector(ht,Wt));const rt=wt.map((vt,Lt)=>({c:vt,rx:it*(1-Lt*.08)*dt,rz:it*(1.05-Lt*.08)*dt}));s(ti(rt,8,Nt,{capEnd:!0,ref:new T(k,0,0)}),[{b:`hand${ct}`}])}const bt=$t.clone().add(new T(-k*.004,-.025,.03)),R=new T(-k*.25*I,-.75,.6).normalize(),b=[bt,bt.clone().addScaledVector(R,.03),bt.clone().addScaledVector(R,.055).add(new T(-k*.01*I,-.005,0))];s(ti(b.map((O,Z)=>({c:O,rx:.011*(1-Z*.12)*dt,rz:.012*(1-Z*.1)*dt})),8,Nt,{capEnd:!0,ref:new T(k,0,0)}),[{b:`hand${ct}`}])}for(const k of[1,-1]){const H=ze(we.thigh,k),V=ze(we.shin,k),j=ze(we.foot,k),st=(dt,kt,bt)=>dt.clone().lerp(kt,bt),tt=a?1.08:1.12,Bt=[{c:H.clone().add(new T(-k*.012,.04,-.005)),rx:.084*e,rz:.09*e},{c:H.clone(),rx:.083*e*tt,rz:.088*e*tt},{c:st(H,V,.3),rx:.072*e*tt,rz:.076*e*tt},{c:st(H,V,.65),rx:.061*e*tt,rz:.064*e*tt},{c:st(H,V,.9),rx:.053*tt,rz:.055*tt},{c:V.clone(),rx:.051*tt,rz:.054*tt},{c:st(V,j,.12),rx:.05*tt,rz:.052*tt},{c:st(V,j,.32),rx:.052*e*tt,rz:.058*e*tt,zo:-.004},{c:st(V,j,.62),rx:.044*tt,rz:.045*tt},{c:st(V,j,.88),rx:.04*tt,rz:.04*tt},{c:j.clone().add(new T(0,.03,.005)),rx:.039*tt,rz:.04*tt}],ct=k>0?"L":"R";s(ti(Bt,20,"legs",{vTopFirst:!0,mirrorU:k<0}),[{b:"hips",gate:dt=>Ce(.86,.96,dt.y)*.8},{b:`thigh${ct}`},{b:`shin${ct}`},{b:`foot${ct}`,gate:dt=>Ce(.14,.1,dt.y)}]);const Nt=a,I=Nt?1.08:.95,$t=-.085,Mt=.175,At=[[$t-.006,.05,.03,.028],[$t+.02,.06,.042,.046],[0,.058,.045,.05],[.06,.048,.05,.042],[.11,.04,.051,.033],[.15,.033,.047,.025],[Mt,.03,.036,.016]].map(([dt,kt,bt,R])=>({c:new T(j.x+k*.004,kt*I,dt),rx:bt*I,rz:R*I,n:2.6}));if(s(ti(At,16,"sw0",{capStart:!0,capEnd:!0,ref:new T(0,1,0)}),[{b:`foot${ct}`},{b:`shin${ct}`,gate:dt=>Ce(.07,.11,dt.y)*.5}]),s(Re(new ot(1,1,1),Pe(j.x+k*.004,.008,($t+Mt)/2+.004,0,0,0,.1*I,.016,Mt-$t+.02),"sw0",.5,.9,.05),[{b:`foot${ct}`}]),Nt){const dt=[[.05,.05],[.13,.047],[.2,.046],[.235,.048]].map(([kt,bt])=>({c:new T(j.x+k*.002,kt,-.022),rx:bt,rz:bt*1.08}));s(ti(dt,16,"sw0",{uv:(kt,bt)=>Ei("sw0",kt,.3+bt*.5)}),[{b:`foot${ct}`,gate:kt=>Ce(.16,.08,kt.y)},{b:`shin${ct}`}]);for(let kt=0;kt<4;kt++)s(Re(new ot(1,1,1),Pe(j.x+k*.004,.095+kt*.032,.022-kt*.006,-.4,0,0,.05,.005,.006),"sw1",.5,.5,.02),[{b:kt<2?`foot${ct}`:`shin${ct}`}])}}const u=k=>{for(let H=1;H<o.length;H++)if(o[H].c.y>=k){const V=o[H-1],j=o[H],st=(k-V.c.y)/(j.c.y-V.c.y);return{rx:V.rx+(j.rx-V.rx)*st,rz:V.rz+(j.rz-V.rz)*st,zo:(V.zo??0)+((j.zo??0)-(V.zo??0))*st,n:V.n??2,z:V.c.z+(j.c.z-V.c.z)*st}}return{rx:.1,rz:.1,zo:0,n:2,z:0}},d=(k,H,V,j,st,tt=2)=>{const Bt=[];for(let ct=0;ct<=tt;ct++){const Nt=k+(H-k)*(ct/tt),I=u(Nt);Bt.push({c:new T(0,Nt,I.z),rx:I.rx+V,rz:I.rz+V,zo:I.zo,n:I.n})}return ti(Bt,32,j,{uv:st})},f=a?1:.99;s(d(f-.024,f+.024,.011,"sw1",(k,H)=>Ei("sw1",k,.2+H*.1)),[{b:"hips"}]);const g=u(f),v=g.z+g.rz+g.zo+.012;if(a){s(Re(new ot(1,1,1),Pe(0,f,v+.004,0,0,0,.055,.042,.01),"sw2",.5,.75,.1),[{b:"hips"}]);const k=[[.9,new ot(.055,.07,.03),0,-.01,0,"sw1",.5],[1.45,new ot(.05,.06,.035),0,-.012,0,"sw1",.5],[2.4,new ot(.07,.065,.03),0,-.01,0,"sw1",.5],[-.95,new ot(.06,.11,.04),0,-.035,0,"sw1",.5],[-1.5,new ot(.045,.07,.03),0,-.012,0,"sw1",.5]];for(const[I,$t,,Mt]of k){const At=u(f),dt=Math.sin(I)*(At.rx+.03),kt=At.z+Math.cos(I)*(At.rz+.03);s(Re($t,Pe(dt,f+Mt,kt,0,I,0),"sw1",.5,.5,.1),[{b:"hips"}])}const H=u(f),V=Math.sin(1.25)*(H.rx+.045),j=H.z+Math.cos(1.25)*(H.rz+.045);s(Re(new ve(.016,.016,.52,10),Pe(V,f-.17,j,.12,0,.06),"sw0",.5,.5,.05),[{b:"hips"}]),s(Re(new er(.02,.005,6,12),Pe(V,f-.01,j,Math.PI/2,0,0),"sw2",.5,.75,.05),[{b:"hips"}]),s(Re(new er(.018,.003,5,10),Pe(-V,f-.045,j,0,1.2,0),"sw2",.5,.75,.05),[{b:"hips"}]);const st=[];for(const I of[1.035,1.1,1.18,1.26,1.33,1.39,1.425]){const $t=u(I),Mt=Ce(1.33,1.43,I);st.push({c:new T(0,I,$t.z+.003),rx:($t.rx+.017)*(1-Mt*.13),rz:$t.rz+.019,zo:$t.zo,n:2.8})}s(ti(st,32,"vest"),[{b:"hips",gate:I=>Ce(1.12,1.04,I.y)},{b:"spine"},{b:"chest"}]);for(const I of[-1,1]){const $t=[];for(let Mt=0;Mt<=6;Mt++){const At=-Math.PI/2+Mt/6*Math.PI;$t.push({c:new T(I*.115*i*e,1.44+Math.cos(At)*.035,-.018+Math.sin(At)*.085),rx:.035,rz:.008})}s(ti($t,8,"vest",{ref:new T(0,1,0),uv:(Mt,At)=>Ei("vest",.36+Mt*.05,At)}),[{b:"chest"}])}const tt=u(1.36);s(Re(new ve(.021,.021,.004,6),Pe(.075*i,1.355,tt.z+tt.rz+tt.zo+.022,Math.PI/2,0,0),"sw2",.5,.25,.1),[{b:"chest"}]),s(Re(new ot(.045,.085,.028),Pe(-.1*i,1.39,tt.z+tt.rz+.02,-.15,0,0),"sw1",.5,.5,.1),[{b:"chest"}]),s(Re(new ve(.004,.004,.07,6),Pe(-.115*i,1.465,tt.z+tt.rz+.018,-.15,0,0),"sw1",.5,.5,.05),[{b:"chest"}]);const Bt=[[0,.94],[.004,1],[.04,1.02],[.06,1.13],[.075,1.2],[.085,1.16],[.092,.9],[.094,0]].map(([I,$t])=>new ut($t*.082,I)),ct=new Al(Bt,28);s(Re(ct,Pe(0,1.738,.01,-.06,0,0,1.07,1,1.26),"sw3",.5,.75,.4),[{b:"head"}]);const Nt=new tr(.1,20,0,Math.PI);s(Re(Nt,Pe(0,1.744,.056,-Math.PI/2+.42,0,0,.98,.64,1),"sw3",.5,.25,.4),[{b:"head"}]),s(Re(new tr(.1,20,Math.PI,Math.PI),Pe(0,1.7435,.056,Math.PI/2+.42,0,0,.98,.64,1),"sw3",.5,.25,.4),[{b:"head"}]),s(Re(new ve(.014,.014,.004,6),Pe(0,1.79,.118,Math.PI/2-.15,0,0),"sw2",.5,.25,.1),[{b:"head"}])}else if(r.hair==="short"||r.hair==="messy"||r.hair==="long"){const k=new ii(1,30,18,0,Math.PI*2,0,Math.PI*(r.hair==="long"?.72:.56));k.rotateY(-Math.PI/2);const H=k.getAttribute("position"),V=k.getAttribute("uv"),j=new T,st=new T;for(let tt=0;tt<H.count;tt++){j.set(H.getX(tt),H.getY(tt),H.getZ(tt)).normalize(),j.z>.2&&j.y<.55&&(j.y=.55+(j.y-.55)*.2),j.normalize(),sl(j,st);const Bt=r.hair==="messy"?.012*(Math.sin(j.x*23)*Math.cos(j.z*19)+.6):.004,ct=r.hair==="long"&&j.y<.3&&j.z<.3?.02:0;st.addScaledVector(j,.006+Bt+ct),r.hair==="long"&&j.y<.2&&j.z<.4&&(st.y-=(.2-j.y)*.08),H.setXYZ(tt,st.x,st.y,st.z);const[Nt,I]=Ei("sw2",V.getX(tt),V.getY(tt));V.setXY(tt,Nt,I)}k.computeVertexNormals(),s(k,[{b:"head"}])}const m=k=>{const H=k.endsWith("L")?1:k.endsWith("R")?-1:0,V=k.replace(/[LR]$/,""),j=ze(we[V],H||1);return(V==="upperArm"||V==="foreArm"||V==="hand")&&(j.x*=i),H===0&&(j.x=0),j},p=k=>{const H=k.endsWith("L")?1:-1;switch(k){case"hips":return new T(0,1.08,-.005);case"spine":return ze(we.chest);case"chest":return ze(we.neck);case"neck":return ze(we.head);case"head":return ze(we.headTop);case"upperArmL":case"upperArmR":return m(`foreArm${H>0?"L":"R"}`);case"foreArmL":case"foreArmR":return m(`hand${H>0?"L":"R"}`);case"handL":case"handR":return ze(we.handEnd,H).setX(we.handEnd[0]*H*i);case"thighL":case"thighR":return ze(we.shin,H);case"shinL":case"shinR":return ze(we.foot,H);default:return ze(we.toe,H)}},x={},_={},y=[],P=[];Rn.forEach(k=>{const H=new du;H.name=k;const V=m(k),j=Mv[k],st=j?V.clone().sub(m(j)):V.clone();H.position.copy(st),_[k]=st.clone(),x[k]=H,j&&x[j].add(H),y.push(V),P.push(p(k))});const C=new Map(Rn.map((k,H)=>[k,H])),A=new T,L=new T,w=new T,M=(k,H,V)=>{L.subVectors(V,H),w.subVectors(k,H);const j=Math.max(0,Math.min(1,w.dot(L)/(L.lengthSq()||1)));return A.copy(H).addScaledVector(L,j).distanceTo(k)},D=[];for(const k of n){let H=k.geo;H.index===null&&H.setIndex(Array.from({length:H.getAttribute("position").count},(ct,Nt)=>Nt));for(const ct of Object.keys(H.attributes))ct!=="position"&&ct!=="normal"&&ct!=="uv"&&H.deleteAttribute(ct);H.getAttribute("normal")||H.computeVertexNormals();const V=H.getAttribute("position"),j=V.count,st=new Uint16Array(j*4),tt=new Float32Array(j*4),Bt=new T;for(let ct=0;ct<j;ct++){Bt.set(V.getX(ct),V.getY(ct),V.getZ(ct));const Nt=[];for(const Mt of k.bones){const At=C.get(Mt.b),dt=Mt.gate?Mt.gate(Bt):1;if(dt<=1e-4)continue;const kt=M(Bt,y[At],P[At])+.012;Nt.push([At,dt*(Mt.bias??1)/kt**4])}Nt.length||Nt.push([C.get(k.bones[0].b),1]),Nt.sort((Mt,At)=>At[1]-Mt[1]);const I=Nt.slice(0,4),$t=I.reduce((Mt,At)=>Mt+At[1],0);I.forEach(([Mt,At],dt)=>{st[ct*4+dt]=Mt,tt[ct*4+dt]=At/$t})}H.setAttribute("skinIndex",new yl(st,4)),H.setAttribute("skinWeight",new Jt(tt,4)),D.push(H)}const z=Dl(D,!1);D.forEach(k=>k.dispose()),z.scale(t,t,t);for(const k of Rn)x[k].position.multiplyScalar(t),_[k].multiplyScalar(t);const B=new Ye({map:r.atlas.map,normalMap:r.atlas.normalMap,normalScale:new ut(.9,.9),roughnessMap:r.atlas.rmMap,metalnessMap:r.atlas.rmMap,roughness:1,metalness:1}),Y=new Og(z,B);Y.add(x.hips),Y.updateMatrixWorld(!0);const Q=new Tl(Rn.map(k=>x[k]));Y.bind(Q),Y.castShadow=!!r.castShadow,Y.receiveShadow=!1,Y.frustumCulled=!0,Y.boundingSphere=new dn(new T(0,.95*t,0),1.35*t);const $=new pe;$.add(Y);const et=new pe,q=new ii(.0118,12,9),at=new Ye({color:9209210,roughness:.15,metalness:0}),pt=new ii(.0062,10,6),Et=new Ye({color:1708560,roughness:.1}),Ut=new de({color:0,transparent:!0,opacity:.9}),Qt=new ii(.0034,8,5),K=m("head");for(const k of[-1,1]){const H=new T(k*.36,.075,.93).normalize(),st=sl(H).addScaledVector(H,-.0088).sub(K),tt=new Tt(q,at);tt.position.copy(st);const Bt=new Tt(pt,Et);Bt.position.copy(st).add(new T(0,0,.0085));const ct=new Tt(Qt,Ut);ct.position.copy(st).add(new T(0,0,.0112)),et.add(tt,Bt,ct)}return et.scale.setScalar(t),x.head.add(et),{root:$,mesh:Y,bones:x,rest:_,eyes:et,eyeshine:Ut,material:B,scale:t,dispose(){z.dispose(),B.dispose(),q.dispose(),at.dispose(),pt.dispose(),Et.dispose(),Ut.dispose(),Qt.dispose(),Q.dispose(),$.removeFromParent()}}}const Bi=Math.PI*2;class Ru{constructor(t,e={}){this.body=t,this.s=t.scale,this.stepLen=.72*t.scale*(e.stepScale??1);for(const i of Rn)this.acc[i]={x:0,y:0,z:0}}phase=Math.random()*Bi;time=Math.random()*100;lookYaw=0;lookPitch=0;tilt=0;lookRate=5;seatHeight=.48;weights={flashlight:0,search:0,aggressive:0,reach:0,grab:0,sit:0,bars:0,knock:0,cower:0,stare:0,rock:0,slouch:0};targets={flashlight:0,search:0,aggressive:0,reach:0,grab:0,sit:0,bars:0,knock:0,cower:0,stare:0,rock:0,slouch:0};onKnock=null;gait=0;run=0;turn=0;acc={};hipsOff={x:0,y:0,z:0};knockT=0;yawLook=0;pitchLook=0;stepLen;s;set(t,e){this.targets[t]=e}pulse(t,e){this.targets[t]=1,this.pulses[t]=e}pulses={};update(t,e,i,n){const s=[];this.time+=t;const a=g=>1-Math.exp(-t*g);for(const[g,v]of Object.entries(this.pulses))this.pulses[g]=v-t,v-t<=0&&(this.targets[g]=0,delete this.pulses[g]);for(const g of Object.keys(this.weights))this.weights[g]+=(this.targets[g]-this.weights[g])*a(g==="grab"?9:g==="knock"?6:3.2);this.turn+=(i-this.turn)*a(8),this.yawLook+=(this.lookYaw-this.yawLook)*a(this.lookRate),this.pitchLook+=(this.lookPitch-this.pitchLook)*a(this.lookRate);const o=this.weights.sit,l=this.weights.cower;this.weights.bars;const c=Math.max(e,Math.min(.9,Math.abs(this.turn)*.35)),h=Math.min(1,c/.5)*(1-o)*(1-l*.8);this.gait+=(h-this.gait)*a(c>.05?7:5);const u=n&&e>2.6?1:0;this.run+=(u-this.run)*a(4);const d=this.stepLen*(1+this.run*.9),f=this.phase;if(this.phase+=c/(2*d)*Bi*t,this.gait>.3&&c>.15){const g=(m,p,x)=>{const _=((m-x)%Bi+Bi)%Bi;return((p-x)%Bi+Bi)%Bi<_},v=Math.min(1,this.gait)*(.55+this.run*.45)*(e>.2?1:.4);g(f,this.phase,Math.PI/2)&&s.push({side:1,run:this.run>.5,strength:v}),g(f,this.phase,Math.PI*1.5)&&s.push({side:-1,run:this.run>.5,strength:v})}return this.phase%=Bi*1e3,this.pose(t),s}pose(t){const e=this.acc,i=this.weights;for(const x of Rn)e[x].x=0,e[x].y=0,e[x].z=0;const n=this.hipsOff;n.x=0,n.y=0,n.z=0;const s=this.time,a=this.phase,o=this.gait,l=this.run,c=(x,_,y)=>x+(_-x)*y,h=1-i.stare*.7,u=Math.sin(s*1.35)*h;e.chest.x+=u*.016,e.spine.x+=u*.007,e.neck.x-=u*.008;const d=Math.sin(s*.37)*(1-o)*h;if(e.hips.z+=d*.022,n.x+=d*.012*this.s,e.thighL.z-=d*.02,e.thighR.z-=d*.02,e.head.y+=Math.sin(s*.61)*.04*(1-o)*h,e.head.x+=Math.sin(s*.43)*.02*h,e.upperArmL.z+=.075,e.upperArmR.z-=.075,e.foreArmL.x-=.14,e.foreArmR.x-=.14,e.shinL.x+=.04,e.shinR.x+=.04,e.thighL.x-=.02,e.thighR.x-=.02,o>.001){const x=c(.42,.82,l),_=c(.36,.85,l);for(const y of[1,-1]){const P=y>0?a:a+Math.PI,C=y>0?"L":"R",A=-x*Math.sin(P)-.22*l,L=c(.1,.28,l)+c(1.05,1.75,l)*Math.pow(Math.max(0,Math.cos(P)),c(1.6,1.15,l)),w=-.6*(A+L)+.12-.19*Math.sin(P);e[`thigh${C}`].x+=A*o,e[`shin${C}`].x+=L*o,e[`foot${C}`].x+=w*o;const M=_*Math.sin(P)*y*y;e[`upperArm${C}`].x+=(M-.12*l)*o,e[`upperArm${C}`].z+=y*.05*l*o,e[`foreArm${C}`].x+=-(c(.22,1.35,l)+.28*Math.max(0,-M))*o}n.y+=(c(.017,.042,l)*Math.cos(2*a)-.05*l)*o*this.s,n.x+=-.018*Math.cos(a)*o*(1-l)*this.s,e.hips.y+=-c(.11,.18,l)*Math.sin(a)*o,e.hips.z+=-.045*Math.cos(a)*o*(1-l*.6),e.spine.y+=.05*Math.sin(a)*o,e.chest.y+=c(.14,.22,l)*Math.sin(a)*o,e.head.y-=c(.12,.2,l)*Math.sin(a)*o,e.spine.x+=.13*l*o,e.chest.x+=.08*l*o,e.head.x-=.16*l*o,e.chest.z+=.03*Math.cos(a)*o}e.hips.z-=this.turn*.025*o,e.head.y+=Math.max(-.45,Math.min(.45,this.turn*.18));const f=this.yawLook,g=this.pitchLook;if(e.head.y+=f*.6,e.neck.y+=f*.28,e.chest.y+=f*.14,e.head.x+=g*.65,e.neck.x+=g*.25,e.head.z+=this.tilt*.35+i.stare*.18,i.search>.001){const x=i.search;n.y-=.035*x*this.s,e.thighL.x-=.12*x,e.thighR.x-=.12*x,e.shinL.x+=.22*x,e.shinR.x+=.22*x,e.footL.x-=.1*x,e.footR.x-=.1*x,e.spine.x+=.1*x,e.chest.x+=.05*x,e.head.x-=.08*x}if(i.aggressive>.001){const x=i.aggressive;e.chest.x+=.1*x,e.neck.x+=.18*x,e.head.x-=.18*x,e.upperArmL.z+=.08*x,e.upperArmR.z-=.08*x}if(i.slouch>.001){const x=i.slouch;e.spine.x+=.08*x,e.chest.x+=.12*x,e.neck.x+=.12*x,e.head.x+=.06*x,e.upperArmL.z-=.03*x,e.upperArmR.z+=.03*x}const v=(x,_,y,P,C)=>{if(_<=.001)return;const A=e[x];A.x+=(y-A.x)*_,A.y+=(P-A.y)*_,A.z+=(C-A.z)*_};if(i.flashlight>.001){const x=i.flashlight,_=Math.sin(a)*.06*o+Math.sin(s*.9)*.02;v("upperArmR",x,-.82-this.pitchLook*.6+_,.18+f*.55,.16),v("foreArmR",x,-.55,0,0),v("handR",x,.32+this.pitchLook*.3,0,.05)}if(i.reach>.001){const x=i.reach;v("upperArmL",x,-1.25,-.25,.05),v("foreArmL",x,-.35,0,0),v("handL",x,.1,0,0),e.chest.y-=.18*x,e.spine.x+=.06*x}if(i.grab>.001){const x=i.grab;v("upperArmL",x,-1.35,-.3,.12),v("upperArmR",x,-1.35,.3,-.12),v("foreArmL",x,-.4,0,0),v("foreArmR",x,-.4,0,0),e.spine.x+=.2*x,e.chest.x+=.12*x,e.head.x-=.25*x}if(i.sit>.001){const x=i.sit,_=this.body.rest.hips.y;n.y+=(this.seatHeight*this.s-_+.02)*x,n.z-=.04*x*this.s,v("thighL",x,-1.5,.12,.08),v("thighR",x,-1.5,-.12,-.08),v("shinL",x,1.45,0,0),v("shinR",x,1.45,0,0),v("footL",x,.05,0,0),v("footR",x,.05,0,0);const y=i.rock*Math.sin(s*1.9)*.14;v("spine",x,.18+y,0,0),v("chest",x,.22+y*.5,e.chest.y,0),v("upperArmL",x,-.62,-.1,.06),v("upperArmR",x,-.62,.1,-.06),v("foreArmL",x,-.95,0,0),v("foreArmR",x,-.95,0,0),e.neck.x+=.12*x*(1-i.stare),e.head.x+=.22*x*(1-i.stare)}if(i.bars>.001){const x=i.bars,_=i.knock>.5?0:Math.max(0,Math.sin(s*13))*.04*Math.max(0,Math.sin(s*.7)-.6)*4;v("upperArmL",x,-1.18+_,-.05,.22),v("upperArmR",x,-1.18-_,.05,-.22),v("foreArmL",x,-.32,0,0),v("foreArmR",x,-.32,0,0),v("handL",x,.2,0,0),v("handR",x,.2,0,0),e.chest.x+=.05*x,e.head.x-=.05*x}if(i.knock>.001){const x=i.knock,_=this.knockT;this.knockT+=t*2.1;const y=this.knockT%1,P=y<.3?y/.3:Math.max(0,1-(y-.3)/.25);x>.6&&Math.floor(_-.3)!==Math.floor(this.knockT-.3)&&this.onKnock?.(),v("upperArmR",x,-1.05+P*.25,.1,-.1),v("foreArmR",x,-1.45+P*.95,0,0),v("handR",x,.1,0,0)}if(i.cower>.001){const x=i.cower;n.y-=.42*x*this.s,n.z-=.06*x*this.s,v("thighL",x,-1.25,.15,.1),v("thighR",x,-1.25,-.15,-.1),v("shinL",x,2.1,0,0),v("shinR",x,2.1,0,0),v("footL",x,-.75,0,0),v("footR",x,-.75,0,0),v("spine",x,.4,0,0),v("chest",x,.35,0,0),v("upperArmL",x,-2.1,-.5,.2),v("upperArmR",x,-2.1,.5,-.2),v("foreArmL",x,-1.7,0,0),v("foreArmR",x,-1.7,0,0),v("head",x,.45+Math.sin(s*9)*.015,0,0)}const m=this.body.bones;for(const x of Rn)m[x].rotation.set(e[x].x,e[x].y,e[x].z);const p=this.body.rest.hips;m.hips.position.set(p.x+n.x,p.y+n.y,p.z+n.z)}}const rh=new Map;class wv{root=new pe;flashlight;body;anim;beam;beamMat;lensMat;disposables=[];mood="calm";moodGlow=0;constructor(t,e,i={seed:7,surname:"Krause",height:1.88,build:1.12}){let n=rh.get(i.surname);n||(n=yv(i.seed,i.surname),rh.set(i.surname,n)),this.body=Cu({height:i.height,build:i.build,shoulders:1.06,belly:.25,outfit:"guard",sleeves:"long",hair:"cap",grip:[.35,1],atlas:n}),this.root.add(this.body.root),this.anim=new Ru(this.body,{stepScale:1.04}),this.anim.set("flashlight",1);const s=this.body.bones.handR,a=new pe;a.position.set(.006,-.075,.012),s.add(a);const o=new ve(.019,.016,.2,12),l=new ve(.027,.02,.05,14),c=new tr(.023,14);this.lensMat=new de({color:16774364}),this.disposables.push(o,l,c,this.lensMat);const h=new Tt(o,t.m.steelDark);h.position.y=-.03;const u=new Tt(l,t.m.steelDark);u.position.y=-.15;const d=new Tt(c,this.lensMat);d.position.y=-.176,d.rotation.x=Math.PI/2,a.add(h,u,d),this.flashlight=new vu(16773334,e?30:0,16,.4,.55,1.6),this.flashlight.position.set(0,-.18,0),this.flashlight.target.position.set(0,-6,0),a.add(this.flashlight,this.flashlight.target);const f=new Cl(1.45,7,18,1,!0);f.translate(0,-3.5,0),this.beamMat=new de({color:16773328,transparent:!0,opacity:.032,blending:qi,depthWrite:!1,side:yi,fog:!0}),this.disposables.push(f,this.beamMat),this.beam=new Tt(f,this.beamMat),this.beam.position.y=-.18,this.beam.frustumCulled=!1,a.add(this.beam)}setMood(t){this.mood=t}reach(){this.anim.pulse("reach",1.1)}grab(){this.anim.pulse("grab",1.6)}animate(t,e,i,n,s={}){const a=this.anim;a.lookYaw=i,a.lookPitch=s.alert&&e<.2?-.12+Math.sin(a.time*.8)*.12:0,a.set("flashlight",n?.35:1),a.set("search",s.alert&&!n&&e<2.6?1:0),a.set("aggressive",n?1:s.alert?.4:0);const o=a.update(t,e,s.yawRate??0,n),l=this.mood==="hunting"?1:this.mood==="suspicious"?.35:0;this.moodGlow+=(l-this.moodGlow)*Math.min(1,t*4);const c=this.mood==="hunting"?.85+Math.random()*.15:1;return this.body.eyeshine.color.setRGB(this.moodGlow*c,this.moodGlow*.16*c,this.moodGlow*.08*c),o}footPos(t,e=new T){return(t>0?this.body.bones.footL:this.body.bones.footR).getWorldPosition(e)}dispose(){this.disposables.forEach(t=>t.dispose()),this.flashlight.dispose(),this.body.dispose(),this.root.removeFromParent()}}const ci=0,Xs=1,us=2;class Sv{w=Ri;h=li;cells=new Uint8Array(Ri*li);area=new Int8Array(Ri*li).fill(-1);doors=new Array(Ri*li);furniture=new Uint8Array(Ri*li);areas=ir;constructor(){for(const t of wu){const e=ir.findIndex(i=>i.id===t.area);for(let i=t.y;i<t.y+t.h;i++)for(let n=t.x;n<t.x+t.w;n++)this.cells[this.idx(n,i)]=Xs,this.area[this.idx(n,i)]=e}for(const t of th)for(let e=t.x;e<t.x+t.w;e++)this.cells[this.idx(e,t.y)]=us;for(const t of da)for(let e=0;e<t.span;e++){const i=t.axis==="x"?t.x+e:t.x,n=t.axis==="z"?t.y+e:t.y;if(this.cells[this.idx(i,n)]=Xs,this.area[this.idx(i,n)]<0){const s=[[0,-1],[0,1],[-1,0],[1,0]].map(([a,o])=>this.area[this.idx(i+a,n+o)]??-1).find(a=>a>=0);this.area[this.idx(i,n)]=s??0}}for(const t of th)for(let e=t.x;e<t.x+t.w;e++){const i=this.area[this.idx(e,t.y-1)],n=this.area[this.idx(e,t.y+1)];this.area[this.idx(e,t.y)]=i>=0?i:n}}idx(t,e){return e*this.w+t}inBounds(t,e){return t>=0&&e>=0&&t<this.w&&e<this.h}tile(t,e){return this.inBounds(t,e)?this.cells[this.idx(t,e)]:ci}door(t,e){return this.inBounds(t,e)?this.doors[this.idx(t,e)]:void 0}areaAt(t,e){if(!this.inBounds(t,e))return;const i=this.area[this.idx(t,e)];return i>=0?this.areas[i]:void 0}areaIdAtWorld(t,e){return this.areaAt(Math.floor(t),Math.floor(e))?.id}registerDoor(t,e){for(const[i,n]of e)this.doors[this.idx(i,n)]=t}isOpenSpace(t,e){return this.tile(t,e)!==ci}isFloor(t,e){return this.tile(t,e)===Xs}blocksSight(t,e){const i=this.tile(t,e);if(i===ci)return!0;if(i===us)return!1;const n=this.door(t,e);return!!(n&&!n.isOpen()&&!n.seeThrough)}blocksReach(t,e){if(this.tile(t,e)===ci)return!0;const n=this.door(t,e);return!!n&&!n.isOpen()}isWalkable(t,e,i=!0){if(this.tile(t,e)!==Xs||this.furniture[this.idx(t,e)])return!1;const n=this.door(t,e);return n&&!n.isOpen()?i&&!n.isLocked():!0}raycast(t,e,i,n,s,a){const o=Math.hypot(i,n);if(o<1e-9)return 0;i/=o,n/=o;let l=Math.floor(t),c=Math.floor(e);if(a(l,c))return 0;const h=i>0?1:-1,u=n>0?1:-1,d=i!==0?Math.abs(1/i):1/0,f=n!==0?Math.abs(1/n):1/0;let g=i!==0?(i>0?l+1-t:t-l)*d:1/0,v=n!==0?(n>0?c+1-e:e-c)*f:1/0,m=0;for(;m<=s&&(g<v?(m=g,g+=d,l+=h):(m=v,v+=f,c+=u),!(m>s));)if(a(l,c))return m;return s}lineOfSight(t,e,i,n){const s=Math.hypot(i-t,n-e);return s<1e-6?!0:this.raycast(t,e,i-t,n-e,s,(o,l)=>this.blocksSight(o,l))>=s-1e-6}walkableLine(t,e,i,n,s=.3){const a=i-t,o=n-e,l=Math.hypot(a,o);if(l<1e-6)return!0;const c=-o/l,h=a/l,u=(d,f)=>!this.isWalkable(d,f);for(const d of[-s,0,s]){const f=t+c*d,g=e+h*d;if(this.raycast(f,g,a,o,l,u)<l-1e-6)return!1}return!0}staticBoxesNear(t,e,i,n,s){const a=Math.floor(t)-1,o=Math.floor(e)+1,l=Math.floor(i)-1,c=Math.floor(n)+1;for(let h=l;h<=c;h++)for(let u=a;u<=o;u++){const d=this.tile(u,h);if(d===ci)s.push({minX:u,maxX:u+1,minZ:h,maxZ:h+1});else if(d===us)s.push({minX:u,maxX:u+1,minZ:h+.42,maxZ:h+.58});else{const f=this.door(u,h);f&&!f.isOpen()&&(f.axis==="x"?s.push({minX:u,maxX:u+1,minZ:h+.4,maxZ:h+.6}):s.push({minX:u+.4,maxX:u+.6,minZ:h,maxZ:h+1}))}}}toAscii(){const t=[];for(let e=0;e<this.h;e++){let i="";for(let n=0;n<this.w;n++){const s=this.tile(n,e);this.door(n,e)?i+="D":s===ci?i+=this.hasOpenNeighbour(n,e)?"#":" ":s===us?i+="|":i+=this.furniture[this.idx(n,e)]?"f":"."}t.push(i)}return t.join(`
`)}hasOpenNeighbour(t,e){for(let i=-1;i<=1;i++)for(let n=-1;n<=1;n++)if((n||i)&&this.isOpenSpace(t+n,e+i))return!0;return!1}}function E(r,t=null,...e){const i=document.createElement(r);if(t)for(const[n,s]of Object.entries(t))s===void 0||s===!1||(n.startsWith("on")&&typeof s=="function"?i.addEventListener(n.slice(2).toLowerCase(),s):n==="class"?i.className=String(s):n==="html"?i.innerHTML=String(s):i.setAttribute(n,s===!0?"":String(s)));for(const n of e)n==null||n===!1||i.append(typeof n=="string"?document.createTextNode(n):n);return i}function ln(r){for(;r.firstChild;)r.removeChild(r.firstChild)}function rl(r,t,e,i="seg"){const n=E("div",{class:i,role:"group"}),s=a=>{ln(n);for(const o of r)n.append(E("button",{type:"button","aria-pressed":String(o.value===a),onclick:()=>{e(o.value),s(o.value)}},o.label))};return s(t),n}const Tv={prison_map:'<svg viewBox="0 0 32 32" fill="none" stroke-width="1.8"><path d="M4 8l8-3 8 3 8-3v19l-8 3-8-3-8 3z" stroke="#e3d3a8"/><path d="M12 5v19M20 8v19" stroke="#e3d3a8" opacity="0.6"/><path d="M15 15l3 3M18 15l-3 3" stroke="#d6322a"/></svg>',storage_key:'<svg viewBox="0 0 32 32" fill="none" stroke="#f2a93b" stroke-width="2"><circle cx="10" cy="16" r="5"/><path d="M15 16h13M24 16v4M20 16v3"/></svg>',fuse:'<svg viewBox="0 0 32 32" fill="none" stroke="#ece6d8" stroke-width="2"><rect x="9" y="11" width="14" height="10" rx="2"/><path d="M4 16h5M23 16h5"/><path d="M13 14l2 4 2-4" stroke="#f2a93b"/></svg>',screwdriver:'<svg viewBox="0 0 32 32" fill="none" stroke-width="2"><path d="M5 27l7-7" stroke="#d6322a" stroke-width="4" stroke-linecap="round"/><path d="M12 20l14-14" stroke="#ece6d8"/></svg>',access_card:'<svg viewBox="0 0 32 32" fill="none" stroke-width="2"><rect x="4" y="8" width="24" height="16" rx="2" stroke="#ece6d8"/><path d="M4 13h24" stroke="#5d7bb0" stroke-width="3"/><rect x="18" y="17" width="6" height="4" stroke="#f2a93b"/></svg>'},qe=17,Pu=70,Du=118,Lu=92,se=Ri*qe+Pu*2,ee=li*qe+Du+Lu,al='"Bradley Hand", "Segoe Print", "Comic Sans MS", "Chalkboard SE", cursive',Fs="rgba(38, 34, 48, 0.88)",en="rgba(60, 56, 58, 0.55)",Mn="rgba(150, 28, 22, 0.85)",Ev={block:{text:"CELL BLOCK C",dx:-2,dy:.2,size:1.05},corridor:{text:"main corridor",dy:.1},office:{text:"Guard office",rot:-.04},storage:{text:"Storage",rot:.05},maint:{text:"Maint.",rot:-.03},service:{text:"service tunnel (cold)",dx:4,dy:.6},checkpoint:{text:"Checkpoint 02",rot:-.06},electrical:{text:"Electrical",rot:.04},records:{text:"Records",rot:-.05},restricted:{text:"restricted",dy:.1},exit:{text:"SALLY PORT",size:1.1},yard:{text:"OUT",size:1.3,rot:-.1}};function Gt(r){return Pu+r*qe}function Kt(r){return Du+r*qe}function Av(r){const t=document.createElement("canvas");t.width=se,t.height=ee;const e=t.getContext("2d"),i=$e(4242),n=v=>(i()-.5)*v;e.save(),e.beginPath();const s=(v,m,p,x,_)=>{for(let y=1;y<=_;y++){const P=y/_;e.lineTo(v+(p-v)*P+n(7),m+(x-m)*P+n(7))}};e.moveTo(8+n(6),8+n(6)),s(8,8,se-8,8,90),s(se-8,8,se-8,ee-8,30),s(se-8,ee-8,8,ee-8,90),s(8,ee-8,8,8,30),e.closePath(),e.fillStyle="#d8c8a0",e.fill(),e.clip();for(let v=0;v<70;v++){const m=i()*se,p=i()*ee,x=30+i()*160,_=e.createRadialGradient(m,p,0,m,p,x),y=i()<.6;_.addColorStop(0,y?`rgba(120, 90, 45, ${.05+i()*.07})`:`rgba(245, 236, 210, ${.08+i()*.08})`),_.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=_,e.fillRect(m-x,p-x,x*2,x*2)}const a=e.createRadialGradient(se/2,ee/2,Math.min(se,ee)*.35,se/2,ee/2,se*.62);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(70, 45, 20, 0.55)"),e.fillStyle=a,e.fillRect(0,0,se,ee);for(let v=0;v<5e3;v++)e.fillStyle=i()<.5?"rgba(90,70,40,0.12)":"rgba(255,250,235,0.15)",e.fillRect(i()*se,i()*ee,1+i()*1.5,1);e.strokeStyle="rgba(110, 70, 30, 0.22)",e.lineWidth=5,e.beginPath(),e.ellipse(se*.83,ee*.78,46,44,.3,.2,Math.PI*1.85),e.stroke(),e.lineWidth=2,e.beginPath(),e.ellipse(se*.83,ee*.78,41,39,.3,0,Math.PI*2),e.stroke();const o=e.createRadialGradient(se*.2,ee*.2,5,se*.2,ee*.2,90);o.addColorStop(0,"rgba(120,95,60,0.1)"),o.addColorStop(.85,"rgba(120,95,60,0.14)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(0,0,se,ee);const l=(v,m)=>v>=0&&m>=0&&v<Ri&&m<li&&r.tile(v,m)!==0;e.save(),e.beginPath();for(let v=0;v<li;v++)for(let m=0;m<Ri;m++)r.tile(m,v)===Xs&&e.rect(Gt(m),Kt(v),qe+.5,qe+.5);e.clip(),e.strokeStyle="rgba(80, 70, 60, 0.12)",e.lineWidth=1;for(let v=-ee;v<se;v+=7)e.beginPath(),e.moveTo(v+n(2),Kt(0)),e.lineTo(v+li*qe+n(2),Kt(li)),e.stroke();e.restore(),e.strokeStyle=Fs,e.lineCap="round";const c=(v,m,p,x,_)=>{e.lineWidth=_,e.beginPath(),e.moveTo(v+n(1.2),m+n(1.2));const y=(v+p)/2+n(1.6),P=(m+x)/2+n(1.6);e.quadraticCurveTo(y,P,p+n(1.2),x+n(1.2)),e.stroke()};for(let v=0;v<li;v++)for(let m=0;m<Ri;m++)l(m,v)&&(l(m,v-1)||c(Gt(m),Kt(v),Gt(m+1),Kt(v),2.4),l(m,v+1)||c(Gt(m),Kt(v+1),Gt(m+1),Kt(v+1),2.4),l(m-1,v)||c(Gt(m),Kt(v),Gt(m),Kt(v+1),2.4),l(m+1,v)||c(Gt(m+1),Kt(v),Gt(m+1),Kt(v+1),2.4));e.lineWidth=1.2;for(let v=0;v<li;v++)for(let m=0;m<Ri;m++)if(r.tile(m,v)===us)for(let p=0;p<4;p++){const x=Gt(m)+(p+.5)*(qe/4);e.beginPath(),e.moveTo(x+n(1),Kt(v)+2),e.lineTo(x+n(1),Kt(v+1)-2),e.stroke()}for(const v of da){const m=v.axis==="x"?Gt(v.x+v.span/2):Gt(v.x+.5),p=v.axis==="x"?Kt(v.y+.5):Kt(v.y+v.span/2);e.fillStyle="#d4c39b";const x=v.span*qe;v.axis==="x"?e.fillRect(m-x/2+1,p-4,x-2,8):e.fillRect(m-4,p-x/2+1,8,x-2),e.strokeStyle=Fs,e.lineWidth=1.4,e.beginPath(),v.kind==="swing"?v.axis==="x"?e.arc(m-x/2,p,x*.9,-.1,-Math.PI/2.2,!0):e.arc(m,p-x/2,x*.9,.1,Math.PI/2.2):v.axis==="x"?(e.moveTo(m-x/2,p),e.lineTo(m+x/2,p)):(e.moveTo(m,p-x/2),e.lineTo(m,p+x/2)),e.stroke(),v.lock&&v.lock.type!=="sealed"&&(e.font=`bold 12px ${al}`,e.fillStyle=Mn,e.fillText("locked",m+6,p-7))}const h=(v,m,p,x,_=0,y=Fs,P="center")=>{e.save(),e.translate(m,p),e.rotate(_+n(.03)),e.font=`${x}px ${al}`,e.fillStyle=y,e.textAlign=P,e.textBaseline="middle",e.fillText(v,0,0),e.restore()};for(const v of ir){const m=Ev[v.id];if(!m)continue;const x=wu.filter(_=>_.area===v.id).sort((_,y)=>y.w*y.h-_.w*_.h)[0];x&&h(m.text,Gt(x.x+x.w/2+(m.dx??0)),Kt(x.y+x.h/2+(m.dy??0)),20*(m.size??1),m.rot??0)}const u=[3,8,13,18,23],d=[3,8,13,18];u.forEach((v,m)=>h(m===0?"C-01":`C-0${m+1}`,Gt(v+2),Kt(3.2),14,0,en)),d.forEach((v,m)=>h(`C-0${m+6}`,Gt(v+2),Kt(15.2),14,0,en)),e.strokeStyle=Mn,e.lineWidth=2,e.beginPath(),e.ellipse(Gt(5),Kt(4.5),qe*2.6,qe*2.9,.05,0,Math.PI*2),e.stroke(),h("my cell",Gt(5),Kt(.9)-30,21,-.05,Mn),e.beginPath(),e.moveTo(Gt(5),Kt(.9)-18),e.lineTo(Gt(5),Kt(1.8)),e.stroke(),h("still in there...",Gt(15),Kt(1.2)-28,17,.04,en),h("C-09 - dont look at him",Gt(20),Kt(18.2),17,-.03,Mn);for(const v of Su)e.strokeStyle=en,e.lineWidth=1.5,e.beginPath(),e.arc(Gt(v.x),Kt(v.z),6,0,Math.PI*2),e.stroke();h("o = places to hide",Gt(36),ee-Lu+38,17,.02,en,"left"),h("lockers - they DO check them",Gt(44.5),Kt(1)-26,17,-.04,en),h("power?",Gt(62),Kt(1)-24,19,.08,Mn),h("keep it quiet in the tunnel",Gt(36),Kt(22.4),17,.02,en),e.strokeStyle=Mn,e.lineWidth=2.5,e.beginPath(),e.moveTo(Gt(sn-9),Kt(9.5)),e.quadraticCurveTo(Gt(sn-3),Kt(8.2),Gt(sn+2),Kt(9.5)),e.stroke(),e.beginPath(),e.moveTo(Gt(sn+2),Kt(9.5)),e.lineTo(Gt(sn+.8),Kt(8.7)),e.moveTo(Gt(sn+2),Kt(9.5)),e.lineTo(Gt(sn+.8),Kt(10.4)),e.stroke(),h("3 questions at the end. read every word",Gt(81.5),Kt(19.2),17,-.02,Mn),h("BLACKRIDGE CORRECTIONAL FACILITY",Gt(1),48,30,-.01,Fs,"left"),h("lower level - copied from the board in the guard office",Gt(1.5),82,16,0,en,"left");const f=se-92,g=66;e.strokeStyle=Fs,e.lineWidth=1.6,e.beginPath(),e.moveTo(f,g+30),e.lineTo(f,g-30),e.moveTo(f-9,g-18),e.lineTo(f,g-32),e.lineTo(f+9,g-18),e.stroke(),e.beginPath(),e.moveTo(f-22,g),e.lineTo(f+22,g),e.stroke(),h("N",f,g-46,20),e.lineWidth=2,e.beginPath(),e.moveTo(Gt(1),ee-40),e.lineTo(Gt(11),ee-40),e.stroke();for(let v=0;v<=10;v+=5)e.beginPath(),e.moveTo(Gt(1+v),ee-46),e.lineTo(Gt(1+v),ee-34),e.stroke();h("~10 m",Gt(6),ee-58,14);for(const[v,m,p,x]of[[se/2,0,se/2,ee],[se/4,0,se/4,ee],[se*.75,0,se*.75,ee],[0,ee/2,se,ee/2]]){const _=v===p,y=_?e.createLinearGradient(v-10,0,v+10,0):e.createLinearGradient(0,m-10,0,m+10);y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(.45,"rgba(70,50,25,0.16)"),y.addColorStop(.55,"rgba(255,250,235,0.2)"),y.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=y,_?e.fillRect(v-10,0,20,ee):e.fillRect(0,m-10,se,20)}return e.restore(),t}class Cv{constructor(t,e){this.parent=t,this.grid=e,this.mark=E("canvas",{class:"map-mark"}),this.mark.width=se,this.mark.height=ee,this.sheet=E("div",{class:"map-sheet"}),this.sheet.style.aspectRatio=`${se} / ${ee}`,this.sheet.style.width=`min(96vw, ${(82*se/ee).toFixed(1)}vh, 2000px)`,this.el=E("div",{class:"mapview","aria-hidden":"true"},this.sheet,E("div",{class:"map-hint"},"M  —  fold the map away")),this.el.style.display="none",this.parent.append(this.el)}el;sheet;mark;base=null;markPos={x:0,z:0};markT=99;isOpen=!1;closing=0;open(t,e){this.base||(this.base=Av(this.grid),this.base.classList.add("map-base"),this.sheet.append(this.base,this.mark)),window.clearTimeout(this.closing),this.isOpen=!0,this.markT=99,this.update(0,t,e),this.el.style.display="",this.el.classList.remove("closing"),this.el.offsetWidth,this.el.classList.add("open")}close(){this.isOpen&&(this.isOpen=!1,this.el.classList.remove("open"),this.el.classList.add("closing"),this.closing=window.setTimeout(()=>{this.el.style.display="none",this.el.classList.remove("closing")},420))}update(t,e,i){if(!this.isOpen||(this.markT+=t,this.markT<2.5))return;this.markT=0,this.markPos.x=Math.round(e/1.5)*1.5+(Math.random()-.5)*1.2,this.markPos.z=Math.round(i/1.5)*1.5+(Math.random()-.5)*1.2;const n=this.mark.getContext("2d");n.clearRect(0,0,se,ee);const s=Gt(this.markPos.x),a=Kt(this.markPos.z);n.strokeStyle="rgba(160, 30, 22, 0.75)",n.lineWidth=2.2,n.lineCap="round";for(let o=0;o<2;o++){n.beginPath();for(let l=0;l<=Math.PI*2.1;l+=.2){const c=qe*2.1+Math.sin(l*3+o)*3+o*2,h=s+Math.cos(l)*c,u=a+Math.sin(l)*c*.9;l===0?n.moveTo(h,u):n.lineTo(h,u)}n.stroke()}n.beginPath(),n.moveTo(s-6,a-6),n.lineTo(s+6,a+6),n.moveTo(s+6,a-6),n.lineTo(s-6,a+6),n.stroke(),n.font=`20px ${al}`,n.fillStyle="rgba(160, 30, 22, 0.85)",n.textAlign="left",n.fillText("me?",s+qe*2.2,a-qe*1.4)}dispose(){this.el.remove()}}function Rv(r){const t=r;if(!t.isMesh||t.isSkinnedMesh||t.children.length||!t.visible||r.userData.noMerge)return!1;const e=t.material;return!(Array.isArray(e)||!e.visible||e.transparent||e.isMeshBasicMaterial)}function Pv(r){let t=0;const e=[];r.traverse(i=>{i.children.length>1&&e.push(i)});for(const i of e){const n=new Map;for(const s of i.children){if(!Rv(s))continue;const a=s.material.uuid+(s.castShadow?"s":"")+(s.receiveShadow?"r":"");let o=n.get(a);o||n.set(a,o=[]),o.push(s)}for(const s of n.values()){if(s.length<2)continue;const a=[];for(const h of s){h.updateMatrix();let u=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();u.applyMatrix4(h.matrix);for(const d of Object.keys(u.attributes))["position","normal","uv"].includes(d)||u.deleteAttribute(d);u.getAttribute("uv")||u.setAttribute("uv",new Jt(new Float32Array(u.getAttribute("position").count*2),2)),u.morphAttributes={},a.push(u)}const o=Dl(a,!1);if(a.forEach(h=>h.dispose()),!o)continue;const l=s[0],c=new Tt(o,l.material);c.castShadow=l.castShadow,c.receiveShadow=l.receiveShadow,c.renderOrder=l.renderOrder,i.add(c);for(const h of s)i.remove(h),t++;t--}}return t}const Zs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Un{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Dv=new su(-1,1,1,-1,0,1);class Lv extends be{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}}const Iv=new Lv;class fa{constructor(t){this._mesh=new Tt(Iv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Dv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Iu extends Un{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ci.clone(t.uniforms),this.material=new ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new fa(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ah extends Un{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class kv extends Un{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Uv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new ut);this._width=i.width,this._height=i.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ui}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Iu(Zs),this.copyPass.material.blending=De,this.clock=new yu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ah!==void 0&&(a instanceof ah?i=!0:a instanceof kv&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Nv extends Un{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Vt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const Fv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Vt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ys extends Un{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new Vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new je(s,a,{type:ui}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new je(s,a,{type:ui});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new je(s,a,{type:ui});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=Fv;this.highPassUniforms=Ci.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ut(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Zs;this.copyUniforms=Ci.clone(h.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:qi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Vt,this.oldClearAlpha=1,this.basic=new de,this.fsQuad=new fa(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new ut(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ys.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ys.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ys.BlurDirectionX=new ut(1,0);ys.BlurDirectionY=new ut(0,1);const Ov={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class zv extends Un{constructor(){super();const t=Ov;this.uniforms=Ci.clone(t.uniforms),this.material=new nv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new fa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===he&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ih?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===kh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Nh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const kr={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ut},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new zt},cameraProjectionMatrixInverse:{value:new zt},cameraWorldMatrix:{value:new zt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new T(-1,-1,-1)},sceneBoxMax:{value:new T(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ur={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Qa={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Bv(r=5){const t=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),e=Hv(t),i=e.length,n=new Uint8Array(i*4);for(let a=0;a<i;++a){const o=e[a],l=2*Math.PI*o/i,c=new T(Math.cos(l),Math.sin(l),0).normalize();n[a*4]=(c.x*.5+.5)*255,n[a*4+1]=(c.y*.5+.5)*255,n[a*4+2]=127,n[a*4+3]=255}const s=new Sl(n,t,t);return s.wrapS=un,s.wrapT=un,s.needsUpdate=!0,s}function Hv(r){const t=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),e=t*t,i=Array(e).fill(0);let n=Math.floor(t/2),s=t-1;for(let a=1;a<=e;){if(n===-1&&s===t?(s=t-2,n=0):(s===t&&(s=0),n<0&&(n=t-1)),i[n*t+s]!==0){s-=2,n++;continue}else i[n*t+s]=a++;s++,n--}return i}const Nr={defines:{SAMPLES:16,SAMPLE_VECTORS:ku(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ut},cameraProjectionMatrixInverse:{value:new zt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function ku(r,t,e){const i=Vv(r,t,e);let n="vec3[SAMPLES](";for(let s=0;s<r;s++){const a=i[s];n+=`vec3(${a.x}, ${a.y}, ${a.z})${s<r-1?",":")"}`}return n}function Vv(r,t,e){const i=[];for(let n=0;n<r;n++){const s=2*Math.PI*t*n/r,a=Math.pow(n/(r-1),e);i.push(new T(Math.cos(s),Math.sin(s),a))}return i}class Gv{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,i){return t[0]*e+t[1]*i}dot3(t,e,i,n){return t[0]*e+t[1]*i+t[2]*n}dot4(t,e,i,n,s){return t[0]*e+t[1]*i+t[2]*n+t[3]*s}noise(t,e){let i,n,s;const a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),c=Math.floor(e+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,g=t-d,v=e-f;let m,p;g>v?(m=1,p=0):(m=0,p=1);const x=g-m+h,_=v-p+h,y=g-1+2*h,P=v-1+2*h,C=l&255,A=c&255,L=this.perm[C+this.perm[A]]%12,w=this.perm[C+m+this.perm[A+p]]%12,M=this.perm[C+1+this.perm[A+1]]%12;let D=.5-g*g-v*v;D<0?i=0:(D*=D,i=D*D*this.dot(this.grad3[L],g,v));let z=.5-x*x-_*_;z<0?n=0:(z*=z,n=z*z*this.dot(this.grad3[w],x,_));let B=.5-y*y-P*P;return B<0?s=0:(B*=B,s=B*B*this.dot(this.grad3[M],y,P)),70*(i+n+s)}noise3d(t,e,i){let n,s,a,o;const c=(t+e+i)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(i+c),f=1/6,g=(h+u+d)*f,v=h-g,m=u-g,p=d-g,x=t-v,_=e-m,y=i-p;let P,C,A,L,w,M;x>=_?_>=y?(P=1,C=0,A=0,L=1,w=1,M=0):x>=y?(P=1,C=0,A=0,L=1,w=0,M=1):(P=0,C=0,A=1,L=1,w=0,M=1):_<y?(P=0,C=0,A=1,L=0,w=1,M=1):x<y?(P=0,C=1,A=0,L=0,w=1,M=1):(P=0,C=1,A=0,L=1,w=1,M=0);const D=x-P+f,z=_-C+f,B=y-A+f,Y=x-L+2*f,Q=_-w+2*f,$=y-M+2*f,et=x-1+3*f,q=_-1+3*f,at=y-1+3*f,pt=h&255,Et=u&255,Ut=d&255,Qt=this.perm[pt+this.perm[Et+this.perm[Ut]]]%12,K=this.perm[pt+P+this.perm[Et+C+this.perm[Ut+A]]]%12,k=this.perm[pt+L+this.perm[Et+w+this.perm[Ut+M]]]%12,H=this.perm[pt+1+this.perm[Et+1+this.perm[Ut+1]]]%12;let V=.6-x*x-_*_-y*y;V<0?n=0:(V*=V,n=V*V*this.dot3(this.grad3[Qt],x,_,y));let j=.6-D*D-z*z-B*B;j<0?s=0:(j*=j,s=j*j*this.dot3(this.grad3[K],D,z,B));let st=.6-Y*Y-Q*Q-$*$;st<0?a=0:(st*=st,a=st*st*this.dot3(this.grad3[k],Y,Q,$));let tt=.6-et*et-q*q-at*at;return tt<0?o=0:(tt*=tt,o=tt*tt*this.dot3(this.grad3[H],et,q,at)),32*(n+s+a+o)}noise4d(t,e,i,n){const s=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,d,f,g;const v=(t+e+i+n)*l,m=Math.floor(t+v),p=Math.floor(e+v),x=Math.floor(i+v),_=Math.floor(n+v),y=(m+p+x+_)*c,P=m-y,C=p-y,A=x-y,L=_-y,w=t-P,M=e-C,D=i-A,z=n-L,B=w>M?32:0,Y=w>D?16:0,Q=M>D?8:0,$=w>z?4:0,et=M>z?2:0,q=D>z?1:0,at=B+Y+Q+$+et+q,pt=a[at][0]>=3?1:0,Et=a[at][1]>=3?1:0,Ut=a[at][2]>=3?1:0,Qt=a[at][3]>=3?1:0,K=a[at][0]>=2?1:0,k=a[at][1]>=2?1:0,H=a[at][2]>=2?1:0,V=a[at][3]>=2?1:0,j=a[at][0]>=1?1:0,st=a[at][1]>=1?1:0,tt=a[at][2]>=1?1:0,Bt=a[at][3]>=1?1:0,ct=w-pt+c,Nt=M-Et+c,I=D-Ut+c,$t=z-Qt+c,Mt=w-K+2*c,At=M-k+2*c,dt=D-H+2*c,kt=z-V+2*c,bt=w-j+3*c,R=M-st+3*c,b=D-tt+3*c,O=z-Bt+3*c,Z=w-1+4*c,it=M-1+4*c,J=D-1+4*c,wt=z-1+4*c,ht=m&255,gt=p&255,Wt=x&255,rt=_&255,vt=o[ht+o[gt+o[Wt+o[rt]]]]%32,Lt=o[ht+pt+o[gt+Et+o[Wt+Ut+o[rt+Qt]]]]%32,Ft=o[ht+K+o[gt+k+o[Wt+H+o[rt+V]]]]%32,St=o[ht+j+o[gt+st+o[Wt+tt+o[rt+Bt]]]]%32,Zt=o[ht+1+o[gt+1+o[Wt+1+o[rt+1]]]]%32;let Ot=.6-w*w-M*M-D*D-z*z;Ot<0?h=0:(Ot*=Ot,h=Ot*Ot*this.dot4(s[vt],w,M,D,z));let ie=.6-ct*ct-Nt*Nt-I*I-$t*$t;ie<0?u=0:(ie*=ie,u=ie*ie*this.dot4(s[Lt],ct,Nt,I,$t));let U=.6-Mt*Mt-At*At-dt*dt-kt*kt;U<0?d=0:(U*=U,d=U*U*this.dot4(s[Ft],Mt,At,dt,kt));let ft=.6-bt*bt-R*R-b*b-O*O;ft<0?f=0:(ft*=ft,f=ft*ft*this.dot4(s[St],bt,R,b,O));let X=.6-Z*Z-it*it-J*J-wt*wt;return X<0?g=0:(X*=X,g=X*X*this.dot4(s[Zt],Z,it,J,wt)),27*(h+u+d+f+g)}}class xi extends Un{constructor(t,e,i,n,s,a,o){super(),this.width=i!==void 0?i:512,this.height=n!==void 0?n:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Bv(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new je(this.width,this.height,{type:ui}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ye({defines:Object.assign({},kr.defines),uniforms:Ci.clone(kr.uniforms),vertexShader:kr.vertexShader,fragmentShader:kr.fragmentShader,blending:De,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new sv,this.normalMaterial.blending=De,this.pdMaterial=new ye({defines:Object.assign({},Nr.defines),uniforms:Ci.clone(Nr.uniforms),vertexShader:Nr.vertexShader,fragmentShader:Nr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ye({defines:Object.assign({},Ur.defines),uniforms:Ci.clone(Ur.uniforms),vertexShader:Ur.vertexShader,fragmentShader:Ur.fragmentShader,blending:De}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ye({uniforms:Ci.clone(Zs.uniforms),vertexShader:Zs.vertexShader,fragmentShader:Zs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:mo,blendDst:Gs,blendEquation:_i,blendSrcAlpha:po,blendDstAlpha:Gs,blendEquationAlpha:_i}),this.blendMaterial=new ye({uniforms:Ci.clone(Qa.uniforms),vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ph,blendSrc:mo,blendDst:Gs,blendEquation:_i,blendSrcAlpha:po,blendDstAlpha:Gs,blendEquationAlpha:_i}),this.fsQuad=new fa(null),this.originalClearColor=new Vt,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Ml,this.depthTexture.format=In,this.depthTexture.type=Ln,this.normalRenderTarget=new je(this.width,this.height,{minFilter:Ve,magFilter:Ve,type:ui,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,n=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=n,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=n,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ku(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case xi.OUTPUT.Off:break;case xi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case xi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,i,n,s){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n!=null&&(t.setClearColor(n),t.setClearAlpha(s||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}renderOverride(t,e,i,n,s){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n=e.clearColor||n,s=e.clearAlpha||s,n!=null&&(t.setClearColor(n),t.setClearAlpha(s||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){e.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){const n=e.get(i);i.visible=n}),e.clear()}generateNoise(t=64){const e=new Gv,i=t*t*4,n=new Uint8Array(i);for(let a=0;a<t;a++)for(let o=0;o<t;o++){const l=a,c=o;n[(a*t+o)*4]=(e.noise(l,c)*.5+.5)*255,n[(a*t+o)*4+1]=(e.noise(l+t,c)*.5+.5)*255,n[(a*t+o)*4+2]=(e.noise(l,c+t)*.5+.5)*255,n[(a*t+o)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}const s=new Sl(n,t,t,ni,Li);return s.wrapS=un,s.wrapT=un,s.needsUpdate=!0,s}}xi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Wv={uniforms:{tDiffuse:{value:null},uStrength:{value:1},uAberration:{value:4e-4},uDanger:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    uniform float uAberration;
    uniform float uDanger;
    varying vec2 vUv;
    void main() {
      vec2 d = vUv - 0.5;
      float r2 = dot(d, d);
      // Lens chromatic aberration, only towards the edges.
      vec2 off = d * r2 * uAberration * 40.0 * (1.0 + uDanger * 0.8);
      vec3 c;
      c.r = texture2D(tDiffuse, vUv + off).r;
      c.g = texture2D(tDiffuse, vUv).g;
      c.b = texture2D(tDiffuse, vUv - off).b;
      vec3 src = c;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      // Split toning.
      vec3 shadowTint = vec3(0.86, 0.98, 1.08);
      vec3 highTint = vec3(1.07, 1.0, 0.88);
      c *= mix(shadowTint, highTint, smoothstep(0.08, 0.7, l));
      // Gentle S-curve contrast around mid grey, lifted blacks (film).
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.35);
      c = c * 0.965 + 0.012;
      // Slight desaturation; more under threat.
      float l2 = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l2), c, 0.86 - uDanger * 0.2);
      // Threat: a cold, red-shifted push.
      c = mix(c, c * vec3(1.08, 0.94, 0.94), uDanger * 0.35);
      gl_FragColor = vec4(mix(src, clamp(c, 0.0, 1.0), uStrength), 1.0);
    }
  `};class qv{constructor(t,e,i){this.renderer=t,this.scene=e,this.camera=i}composer=null;bloom=null;grade=null;gtao=null;quality="medium";setQuality(t){if(t===this.quality&&(this.composer||t==="low")||(this.quality=t,this.dispose(),t==="low"))return;const e=this.renderer.getDrawingBufferSize(new ut),i=new je(e.x,e.y,{type:ui,samples:4}),n=new Uv(this.renderer,i);if(n.addPass(new Nv(this.scene,this.camera)),t==="high"){const s=new xi(this.scene,this.camera,e.x,e.y);s.output=xi.OUTPUT.Default,s.blendIntensity=.85,s.updateGtaoMaterial({radius:.45,distanceExponent:1.5,thickness:1,scale:1,samples:12}),s.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});const a=s.setSize.bind(s);s.setSize=(o,l)=>a(Math.max(1,o>>1),Math.max(1,l>>1)),s.setSize(e.x,e.y),n.addPass(s),this.gtao=s}this.bloom=new ys(new ut(e.x/2,e.y/2),.32,.55,.88),n.addPass(this.bloom),n.addPass(new zv),this.grade=new Iu(Wv),n.addPass(this.grade),this.composer=n}setSize(t,e){this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(t,e))}setDanger(t){this.grade&&(this.grade.uniforms.uDanger.value=t)}render(t){this.composer?this.composer.render(t):this.renderer.render(this.scene,this.camera)}get active(){return!!this.composer}dispose(){this.gtao?.dispose(),this.bloom?.dispose(),this.composer?.dispose(),this.composer=null,this.bloom=null,this.grade=null,this.gtao=null}}const to=700,ns=7;class Xv{points;mat;constructor(){const t=new Float32Array(to*3),e=new Float32Array(to);for(let n=0;n<to;n++)t[n*3]=Math.random()*ns,t[n*3+1]=Math.random()*ns,t[n*3+2]=Math.random()*ns,e[n]=Math.random();const i=new be;i.setAttribute("position",new Ge(t,3)),i.setAttribute("seed",new Ge(e,1)),this.mat=new ye({transparent:!0,depthWrite:!1,blending:qi,uniforms:{uTime:{value:0},uCam:{value:new T},uDir:{value:new T(0,0,-1)},uOn:{value:1},uPx:{value:1}},vertexShader:`
        attribute float seed;
        uniform float uTime; uniform vec3 uCam; uniform vec3 uDir; uniform float uOn; uniform float uPx;
        varying float vA;
        void main() {
          vec3 p = position;
          p += vec3(sin(uTime * 0.13 + seed * 40.0), sin(uTime * 0.07 + seed * 17.0) * 0.6 - uTime * 0.02, cos(uTime * 0.11 + seed * 23.0)) * 0.35;
          // Wrap into a box centred on the camera.
          vec3 rel = mod(p - uCam + ${(ns/2).toFixed(1)}, ${ns.toFixed(1)}) - ${(ns/2).toFixed(1)};
          vec3 wp = uCam + rel;
          float d = length(rel);
          float beam = smoothstep(0.86, 0.96, dot(normalize(rel), uDir));
          vA = beam * uOn * smoothstep(0.25, 0.8, d) * (1.0 - smoothstep(3.0, 6.0, d)) * (0.35 + 0.65 * fract(seed * 7.13));
          vec4 mv = viewMatrix * vec4(wp, 1.0);
          gl_PointSize = uPx * (0.9 + seed * 1.3) * (3.0 / max(0.3, -mv.z));
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        varying float vA;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float a = smoothstep(0.5, 0.1, length(c)) * vA * 0.32;
          if (a < 0.003) discard;
          gl_FragColor = vec4(vec3(1.0, 0.95, 0.85) * a, a);
        }
      `}),this.points=new Hg(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=3}update(t,e,i,n){const s=this.mat.uniforms;s.uTime.value+=t,e.getWorldPosition(s.uCam.value),e.getWorldDirection(s.uDir.value),s.uOn.value+=((i?1:0)-s.uOn.value)*Math.min(1,t*10),s.uPx.value=n,this.points.visible=s.uOn.value>.01}}class Yv extends cu{constructor(){super();const t=new ot;t.deleteAttribute("uv");const e=new Ye({side:He}),i=new Ye,n=new xu(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const s=new Tt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new Tt(t,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Tt(t,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Tt(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Tt(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Tt(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Tt(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new Tt(t,ss(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new Tt(t,ss(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Tt(t,ss(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new Tt(t,ss(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new Tt(t,ss(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new Tt(t,ss(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ss(r){const t=new de;return t.color.setScalar(r),t}const $v=26,rs=14;let oh=0;function jv(r,t,e,i,n){let s=Math.atan2(i-r,n-t)-e;return s=Math.atan2(Math.sin(s),Math.cos(s)),s}class Kv{constructor(t){this.def=t;const e=_v(t.look);switch(this.body=Cu({...t.body,outfit:"prisoner",grip:t.behavior==="bars"?[.92,.92]:[.45,.5],atlas:e}),this.root.add(this.body.root),this.anim=new Ru(this.body,{stepScale:.82}),this.x=t.x,this.z=t.z,this.yaw=t.yaw,this.body.eyeshine.color.setRGB(.25,.22,.18),t.behavior){case"counter":this.anim.seatHeight=(t.seat??.53)/this.body.scale,this.anim.set("sit",1),this.anim.set("rock",1),this.anim.set("slouch",.6),this.snapLayers();break;case"pacer":this.anim.set("slouch",.45),this.state="walk";break;case"bars":this.anim.set("bars",1),this.anim.set("slouch",.2),this.snapLayers();break;case"wall":this.anim.set("slouch",.75),this.anim.set("stare",1),this.anim.tilt=.35,this.anim.lookRate=.9,this.snapLayers();break}this.anim.onKnock=null,this.place()}root=new pe;body;anim;time=Math.random()*10;x;z;yaw;speed=0;timers={voice:4+Math.random()*6,cough:10+Math.random()*15,knock:3,react:0,breathe:0,laugh:0,warn:0};state="idle";stateT=0;dir=1;sphere=new dn;tmp=new T;gazeT=0;breathing=null;active=!0;snapLayers(){for(const t of Object.keys(this.anim.targets))this.anim.weights[t]=this.anim.targets[t]}place(){this.root.position.set(this.x,0,this.z),this.root.rotation.y=this.yaw}say(t,e,i,n=1){const s=performance.now()/1e3;if(s<oh)return!1;const a=t.audio.prisoner(e,this.headPos(),void 0,n,i);return!a||!t.audio.ctx?!1:(oh=s+(a.end-t.audio.ctx.currentTime)+1.2,!0)}headPos(){const t=this.body.bones.head.getWorldPosition(this.tmp);return{x:t.x,z:t.z}}update(t,e){const i=Math.hypot(e.cam.x-this.x,e.cam.z-this.z);if(i>$v){this.root.visible&&(this.root.visible=!1,this.breathing?.stop(),this.breathing=null);return}this.root.visible=!0;for(const d in this.timers)this.timers[d]-=t;this.time+=t,this.stateT+=t;let n=1/0,s=0,a=0,o=!1;for(const d of e.guards){const f=Math.hypot(d.x-this.x,d.z-this.z);f<n&&(n=f,s=d.x,a=d.z,o=d.chasing)}const l=e.playerActive&&i<9,c=n<7;switch(this.def.behavior){case"counter":this.counter(t,e,i,l,c,s,a);break;case"pacer":this.pacer(t,e,i,l,c,s,a);break;case"bars":this.bars(t,e,i,l,c,n,o,s,a);break;case"wall":this.wall(t,e,i);break}if(this.sphere.center.set(this.x,1,this.z),this.sphere.radius=1.2,!e.frustum.intersectsSphere(this.sphere)&&i>6)return;this.place();const u=this.anim.update(t,this.speed,0,!1);if(u.length&&i<10)for(const d of u){const f=(d.side>0?this.body.bones.footL:this.body.bones.footR).getWorldPosition(this.tmp);e.audio.guardStep({x:f.x,z:f.z},void 0,!1,!1,.28)}}lookAt(t,e,i=1.6,n=1.45){const s=jv(this.x,this.z,this.yaw,t,e);this.anim.lookYaw=Math.max(-n,Math.min(n,s));const a=Math.hypot(t-this.x,e-this.z);this.anim.lookPitch=Math.max(-.4,Math.min(.4,-Math.atan2(i-1.55,Math.max(.5,a))))}lookIdle(t=.5){this.anim.lookYaw=Math.sin(this.time*.23)*t,this.anim.lookPitch=.15+Math.sin(this.time*.31)*.08}counter(t,e,i,n,s,a,o){if(s){this.anim.set("rock",0),this.lookAt(a,o),this.timers.voice=Math.max(this.timers.voice,3);return}this.anim.set("rock",1),n?(this.lookAt(e.cam.x,e.cam.z,e.cam.y),this.anim.set("stare",.7)):(this.lookIdle(.25),this.anim.set("stare",0)),i<rs&&this.timers.voice<=0&&(this.timers.voice=this.say(e,"mumble",Math.random()<.5?0:2)?8+Math.random()*8:1.5),i<rs&&this.timers.cough<=0&&(this.timers.cough=18+Math.random()*20,e.audio.prisoner("cough",this.headPos(),void 0,.8))}pacer(t,e,i,n,s,a,o){const l=this.def.x,c=this.def.z,h=this.def.x2??l,u=this.def.z2??c,d=this.dir>0?h:l,f=this.dir>0?u:c,g=Math.atan2(d-this.x,f-this.z),v=(m,p)=>{let x=m-this.yaw;return x=Math.atan2(Math.sin(x),Math.cos(x)),this.yaw+=Math.sign(x)*Math.min(Math.abs(x),p*t),Math.abs(x)};if(s){this.speed=0,v(Math.atan2(l-h,c-u),2.2),this.anim.set("slouch",1),this.anim.lookYaw=0,this.anim.lookPitch=.45,this.state="cowed",this.stateT=0;return}if(this.state==="cowed")if(this.anim.set("slouch",.45),this.stateT>2.5)this.state="walk";else return;if(this.state==="walk"){const m=v(g,3.2),p=Math.hypot(d-this.x,f-this.z);this.speed=m<.4?Math.min(.85,p*2):0,this.speed>0&&(this.x+=Math.sin(this.yaw)*this.speed*t,this.z+=Math.cos(this.yaw)*this.speed*t),this.lookIdle(.15),this.anim.lookPitch=.3,p<.08&&(this.speed=0,this.dir>0&&n?(this.state="stare",this.stateT=0):(this.state="pause",this.stateT=0),this.dir=-this.dir)}else this.state==="pause"?(this.speed=0,this.lookIdle(.4),this.stateT>.8&&(this.state="walk")):this.state==="stare"&&(this.speed=0,this.lookAt(e.cam.x,e.cam.z,e.cam.y),this.anim.set("stare",1),(this.stateT>5||!n)&&(this.anim.set("stare",0),this.state="walk"));i<rs&&this.timers.cough<=0&&(this.timers.cough=12+Math.random()*16,e.audio.prisoner("cough",this.headPos(),void 0,1)),i<rs&&this.timers.voice<=0&&(this.timers.voice=this.say(e,"mumble",1,.8)?16+Math.random()*12:2)}bars(t,e,i,n,s,a,o,l,c){const h=this.def.z+Math.cos(this.def.yaw+Math.PI)*.9,u=this.def.x+Math.sin(this.def.yaw+Math.PI)*.9,d=(f,g,v)=>{const m=Math.hypot(f-this.x,g-this.z),p=Math.min(v,m*3);return m>.01&&(this.x+=(f-this.x)/m*p*t,this.z+=(g-this.z)/m*p*t),this.speed=p,m};if(s||this.state==="fear"){s&&(this.stateT=0),this.state="fear",this.anim.set("bars",0),this.anim.set("knock",0),d(u,h,1.4),this.anim.set("cower",.55),this.lookAt(l,c),this.stateT>2.5&&a>9&&(this.state="return");return}if(this.state==="return"){this.anim.set("cower",0);const f=d(this.def.x,this.def.z,.7);this.lookAt(e.cam.x,e.cam.z,e.cam.y),f<.03&&(this.speed=0,this.state="idle",this.anim.set("bars",1));return}this.speed=0,this.anim.set("bars",1),n&&a<14&&this.timers.warn<=0&&this.say(e,"whisper",1,1.1)&&(this.timers.warn=25),n?(this.lookAt(e.cam.x,e.cam.z,e.cam.y),this.anim.set("stare",.4),this.timers.voice<=0&&(this.timers.voice=this.say(e,"whisper",Math.random()<.6?0:2)?9+Math.random()*7:1),this.timers.knock<=0&&!o&&(this.anim.set("knock",1),this.timers.knock=7+Math.random()*6,this.timers.react=1.4+Math.random()*1.2)):(this.lookIdle(.5),this.anim.set("stare",0),i<rs&&this.timers.voice<=0&&(this.timers.voice=this.say(e,"mumble",4,.8)?14+Math.random()*10:2)),this.timers.react<=0&&this.anim.set("knock",0),this.anim.onKnock=i<rs?()=>{const f=this.body.bones.handR.getWorldPosition(this.tmp);e.audio.prisoner("knock",{x:f.x,z:f.z},void 0,.85)}:null}wall(t,e,i){i<6.5&&this.timers.breathe<=0&&(this.breathing=e.audio.prisoner("breathing",this.headPos(),void 0,.9),this.timers.breathe=this.breathing&&e.audio.ctx?this.breathing.end-e.audio.ctx.currentTime:7);const n=this.x-e.cam.x,s=this.z-e.cam.z,a=(n*e.camDir.x+s*e.camDir.z)/Math.max(.01,Math.hypot(n,s)),o=e.playerActive&&i<7&&a>.9&&(e.flashlightOn||i<3.5);this.gazeT=o?this.gazeT+t:Math.max(0,this.gazeT-t*.5),this.gazeT>1.8?(this.lookAt(e.cam.x,e.cam.z,e.cam.y,1.75),this.anim.tilt=.55,this.timers.laugh<=0&&i<9&&this.say(e,"whisper",3,.9)&&(this.timers.laugh=22)):(this.anim.lookYaw=0,this.anim.lookPitch=.35,this.anim.tilt=.35)}dispose(){this.breathing?.stop(),this.body.dispose()}}const Zv=[{id:"inmate_c02",behavior:"counter",x:8.72,z:3.45,yaw:Math.PI/2,seat:.53,look:{seed:102,suit:[178,84,34],top:"jumpsuit",skin:[150,108,88],hair:[60,58,55],hairline:.45,beard:.6,stubble:.8,age:.9,number:"20417",tattoos:!1,bruise:!0},body:{height:1.74,build:.92,shoulders:.96,belly:.1,sleeves:"long",hair:"messy"}},{id:"inmate_c04",behavior:"pacer",x:20.3,z:3,yaw:0,x2:20.3,z2:6.45,look:{seed:104,suit:[168,78,30],top:"tank",skin:[92,62,46],hair:[18,16,14],hairline:.05,beard:.1,stubble:.5,age:.35,number:"31266",tattoos:!0,bruise:!1},body:{height:1.86,build:1.12,shoulders:1.1,belly:.05,sleeves:"none",hair:"bald"}},{id:"inmate_c07",behavior:"bars",x:10.55,z:12.08,yaw:Math.PI,look:{seed:107,suit:[186,92,40],top:"jumpsuit",skin:[176,134,112],hair:[92,70,48],hairline:.2,beard:0,stubble:.6,age:.2,number:"44102",tattoos:!0,bruise:!0},body:{height:1.71,build:.86,shoulders:.94,belly:0,sleeves:"rolled",hair:"short"}},{id:"inmate_c09",behavior:"wall",x:19.35,z:16.5,yaw:0,look:{seed:109,suit:[140,70,34],top:"jumpsuit",skin:[132,104,90],hair:[30,26,22],hairline:.1,beard:.2,stubble:.5,age:.6,number:"00013",tattoos:!1,bruise:!1},body:{height:1.82,build:.84,shoulders:.92,belly:0,sleeves:"long",hair:"long"}}],Jv=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]];class Qv{items=[];scores=[];get size(){return this.items.length}push(t,e){this.items.push(t),this.scores.push(e);let i=this.items.length-1;for(;i>0;){const n=i-1>>1;if(this.scores[n]<=this.scores[i])break;this.swap(i,n),i=n}}pop(){const t=this.items[0],e=this.items.pop(),i=this.scores.pop();if(this.items.length){this.items[0]=e,this.scores[0]=i;let n=0;for(;;){const s=n*2+1,a=s+1;let o=n;if(s<this.items.length&&this.scores[s]<this.scores[o]&&(o=s),a<this.items.length&&this.scores[a]<this.scores[o]&&(o=a),o===n)break;this.swap(n,o),n=o}}return t}swap(t,e){[this.items[t],this.items[e]]=[this.items[e],this.items[t]],[this.scores[t],this.scores[e]]=[this.scores[e],this.scores[t]]}}class tx{constructor(t){this.grid=t;const e=t.w*t.h;this.g=new Float32Array(e),this.came=new Int32Array(e),this.closed=new Uint8Array(e)}g;came;closed;nearestWalkable(t,e,i=4){const n=Math.floor(t),s=Math.floor(e);if(this.grid.isWalkable(n,s))return{x:n,y:s};let a=null,o=1/0;for(let l=1;l<=i;l++){for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++){if(Math.max(Math.abs(h),Math.abs(c))!==l)continue;const u=n+h,d=s+c;if(!this.grid.isWalkable(u,d))continue;const f=Math.hypot(u+.5-t,d+.5-e);f<o&&(o=f,a={x:u,y:d})}if(a)return a}return null}findTilePath(t,e,i,n,s=6e3){const a=this.grid;if(!a.isWalkable(i,n)||!a.isWalkable(t,e))return null;const o=a.idx(t,e),l=a.idx(i,n);if(o===l)return[{x:t,y:e}];this.g.fill(1/0),this.closed.fill(0),this.came.fill(-1);const c=new Qv;this.g[o]=0,c.push(o,this.h(t,e,i,n));let h=0;for(;c.size;){const d=c.pop();if(d===l)break;if(this.closed[d])continue;if(this.closed[d]=1,++h>s)return null;const f=d%a.w,g=(d-f)/a.w;for(const[v,m,p]of Jv){const x=f+v,_=g+m;if(!a.isWalkable(x,_)||v&&m&&(!a.isWalkable(f+v,g)||!a.isWalkable(f,g+m)||a.door(x,_)||a.door(f,g)))continue;const y=a.idx(x,_);if(this.closed[y])continue;const P=a.door(x,_),C=P&&!P.isOpen()?2:0,A=this.g[d]+p+C;A<this.g[y]&&(this.g[y]=A,this.came[y]=d,c.push(y,A+this.h(x,_,i,n)))}}if(this.came[l]<0)return null;const u=[];for(let d=l;d!==-1;d=this.came[d]){const f=d%a.w;if(u.push({x:f,y:(d-f)/a.w}),d===o)break}return u.reverse()}h(t,e,i,n){const s=Math.abs(t-i),a=Math.abs(e-n);return s+a+(Math.SQRT2-2)*Math.min(s,a)}findPath(t,e){const i=this.nearestWalkable(t.x,t.z),n=this.nearestWalkable(e.x,e.z);if(!i||!n)return null;const s=this.findTilePath(i.x,i.y,n.x,n.y);if(!s)return null;const a=s.map(o=>({x:o.x+.5,z:o.y+.5}));return Math.floor(e.x)===n.x&&Math.floor(e.z)===n.y&&(a[a.length-1]={x:e.x,z:e.z}),this.smooth(t,a,s)}smooth(t,e,i){const n=[];let s=t,a=0;for(;a<e.length;){let o=a;for(;o+1<e.length&&!this.grid.door(i[o].x,i[o].y)&&this.grid.walkableLine(s.x,s.z,e[o+1].x,e[o+1].z,.32);)o++;n.push(e[o]),s=e[o],a=o+1}return n}}class ex{constructor(t){this.target=t,window.addEventListener("keydown",e=>{if(e.repeat)return;const i=e.target;i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA")||(this.down.add(e.code),this.pressed.add(e.code),this.locked&&["Space","ArrowUp","ArrowDown","Tab"].includes(e.code)&&e.preventDefault())}),window.addEventListener("keyup",e=>this.down.delete(e.code)),window.addEventListener("blur",()=>this.down.clear()),document.addEventListener("mousemove",e=>{!this.locked&&!(this.fallback&&e.buttons&1)||Math.abs(e.movementX)>300||Math.abs(e.movementY)>300||(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY)}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.target,this.locked&&(this.everLocked=!0),this.locked||this.down.clear(),this.lockListeners.forEach(e=>e(this.locked))}),document.addEventListener("pointerlockerror",()=>this.lockFailed())}down=new Set;pressed=new Set;mouseDX=0;mouseDY=0;locked=!1;fallback=!1;everLocked=!1;lockListeners=[];fallbackListeners=[];lockFailed(){this.everLocked||this.fallback||(this.fallback=!0,this.fallbackListeners.forEach(t=>t()))}onFallback(t){this.fallbackListeners.push(t)}onLockChange(t){this.lockListeners.push(t)}requestLock(){if(!this.locked)try{this.target.requestPointerLock()?.catch?.(()=>this.lockFailed())}catch{this.lockFailed()}}releaseLock(){document.pointerLockElement&&document.exitPointerLock()}isDown(t){return this.down.has(t)}wasPressed(t){return this.pressed.has(t)}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0}}const _s={storage_key:{id:"storage_key",name:"Storage Key",description:"A brass key tagged “STORAGE B”. Opens the storage room off the main corridor."},fuse:{id:"fuse",name:"30A Fuse",description:"A ceramic cartridge fuse. Maintenance breaker panel B is missing one."},screwdriver:{id:"screwdriver",name:"Screwdriver",description:"A heavy flat-head screwdriver. Strong enough to pry open a cabinet."},access_card:{id:"access_card",name:"Security Access Card",description:"Officer Dane's keycard. Opens the Electrical Control Room."},prison_map:{id:"prison_map",name:"Prison Map",description:"A floor plan copied out by a former inmate, annotated in red pencil. Press M to unfold it."}};class ix{items=[];listeners=[];onChange(t){this.listeners.push(t)}emit(){this.listeners.forEach(t=>t())}has(t){return this.items.includes(t)}add(t){return this.has(t)?!1:(this.items.push(t),this.emit(),!0)}remove(t){const e=this.items.length;this.items=this.items.filter(i=>i!==t),this.items.length!==e&&this.emit()}list(){return this.items.map(t=>_s[t])}ids(){return[...this.items]}load(t){this.items=t.filter(e=>e in _s),this.emit()}clear(){this.items=[],this.emit()}}const ea=.3,lh=1.62,nx=1.02,sx=2.9,rx=5.2,ax=1.45;class ox{constructor(t,e,i,n){this.camera=t,this.input=e,this.collision=i,this.settings=n}pos={x:0,z:0};yaw=0;pitch=0;vel=new ut;crouching=!1;sprinting=!1;stamina=1;eye=lh;bobT=0;stepDist=0;moving=!1;speed=0;flashlightOn=!0;frozen=!1;onFootstep=()=>{};setSettings(t){this.settings=t}teleport(t,e,i){this.pos.x=t,this.pos.z=e,this.yaw=i,this.pitch=0,this.vel.set(0,0),this.crouching=!1,this.stamina=1}get stance(){return this.crouching?"crouch":this.sprinting&&this.moving?"sprint":"stand"}get visibility(){let t=this.crouching?.55:this.sprinting&&this.moving?1.2:1;return this.moving||(t*=.8),this.flashlightOn&&(t*=1.15),t}get eyeHeight(){return this.eye}update(t){const e=this.input;if(!this.frozen){const p=.0022*this.settings.mouseSensitivity;this.yaw-=e.mouseDX*p,this.pitch-=e.mouseDY*p*(this.settings.invertY?-1:1),this.pitch=nl(this.pitch,-1.45,1.45),(e.wasPressed("KeyC")||e.wasPressed("ControlLeft"))&&(this.crouching=!this.crouching),e.wasPressed("KeyF")&&(this.flashlightOn=!this.flashlightOn)}let i=0,n=0;this.frozen||((e.isDown("KeyW")||e.isDown("ArrowUp"))&&(n-=1),(e.isDown("KeyS")||e.isDown("ArrowDown"))&&(n+=1),(e.isDown("KeyA")||e.isDown("ArrowLeft"))&&(i-=1),(e.isDown("KeyD")||e.isDown("ArrowRight"))&&(i+=1));const s=Math.hypot(i,n);s>0&&(i/=s,n/=s);const a=!this.frozen&&(e.isDown("ShiftLeft")||e.isDown("ShiftRight"));a&&this.crouching&&s>0&&(this.crouching=!1),this.sprinting=a&&s>0&&this.stamina>.05&&!this.crouching;const o=this.crouching?ax:this.sprinting?rx:sx,l=Math.sin(this.yaw),c=Math.cos(this.yaw),h=i*c+n*l,u=-i*l+n*c,d=s>0?14:10;this.vel.x=Cn(this.vel.x,h*o,d,t),this.vel.y=Cn(this.vel.y,u*o,d,t);const f={x:this.pos.x,z:this.pos.z};this.frozen||this.collision.move(this.pos,this.vel.x*t,this.vel.y*t,ea);const g=Math.hypot(this.pos.x-f.x,this.pos.z-f.z);if(this.speed=t>0?g/t:0,this.moving=this.speed>.4,this.sprinting&&this.moving?this.stamina=Math.max(0,this.stamina-t/4.5):this.stamina=Math.min(1,this.stamina+t/(this.moving?7:4)),this.moving&&!this.frozen){this.stepDist+=g;const p=this.crouching?.75:this.sprinting?1.25:.95;if(this.stepDist>p){this.stepDist=0;const x=this.crouching?.2:this.sprinting?1:.55;this.onFootstep({x:this.pos.x,z:this.pos.z,loudness:x,stance:this.stance})}}this.eye=Cn(this.eye,this.crouching?nx:lh,10,t);let v=0,m=0;if(!this.settings.reducedMotion&&this.moving){this.bobT+=t*(this.sprinting?13:this.crouching?6:9);const p=this.sprinting?.055:this.crouching?.018:.032;v=Math.abs(Math.sin(this.bobT))*p,m=Math.cos(this.bobT)*p*.5}this.frozen||(this.camera.position.set(this.pos.x+m*c,this.eye+v,this.pos.z-m*l),this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ"))}forward(){return{x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)}}}class lx{constructor(t,e=[]){this.grid=t,e.forEach(i=>this.addStatic(i))}hash=new Map;scratch=[];addStatic(t){for(let e=Math.floor(t.minZ);e<=Math.floor(t.maxZ);e++)for(let i=Math.floor(t.minX);i<=Math.floor(t.maxX);i++){const n=e*1e3+i;let s=this.hash.get(n);s||(s=[],this.hash.set(n,s)),s.includes(t)||s.push(t)}}gather(t,e,i){const n=this.scratch;n.length=0,this.grid.staticBoxesNear(t-i,t+i,e-i,e+i,n);const s=new Set;for(let a=Math.floor(e-i)-1;a<=Math.floor(e+i)+1;a++)for(let o=Math.floor(t-i)-1;o<=Math.floor(t+i)+1;o++){const l=this.hash.get(a*1e3+o);if(l)for(const c of l)s.has(c)||(s.add(c),n.push(c))}return n}resolve(t,e){let i=!1;for(let n=0;n<4;n++){let s=!1;for(const a of this.gather(t.x,t.z,e)){const o=Math.max(a.minX,Math.min(t.x,a.maxX)),l=Math.max(a.minZ,Math.min(t.z,a.maxZ));let c=t.x-o,h=t.z-l;const u=c*c+h*h;if(!(u>=e*e))if(i=s=!0,u>1e-10){const d=Math.sqrt(u),f=e-d;t.x+=c/d*f,t.z+=h/d*f}else{const d=[t.x-a.minX+e,a.maxX-t.x+e,t.z-a.minZ+e,a.maxZ-t.z+e],f=d.indexOf(Math.min(...d));f===0?t.x=a.minX-e:f===1?t.x=a.maxX+e:f===2?t.z=a.minZ-e:t.z=a.maxZ+e}}if(!s)break}return i}move(t,e,i,n){const s=Math.hypot(e,i),a=Math.max(1,Math.ceil(s/(n*.5)));let o=!1;for(let l=0;l<a;l++)t.x+=e/a,t.z+=i/a,o=this.resolve(t,n)||o;return o}isFree(t,e){for(const i of this.gather(t.x,t.z,e)){const n=Math.max(i.minX,Math.min(t.x,i.maxX)),s=Math.max(i.minZ,Math.min(t.z,i.maxZ));if((t.x-n)**2+(t.z-s)**2<e*e)return!1}return!0}}class cx{flags=new Set;listeners=[];has(t){return this.flags.has(t)}set(t){this.flags.has(t)||(this.flags.add(t),this.listeners.forEach(e=>e(t)))}onSet(t){this.listeners.push(t)}all(){return[...this.flags]}load(t){this.flags=new Set(t)}clear(){this.flags.clear()}}const Ys=[{id:"cell",title:"Get out of your cell",hint:"The ARC panel by the cell door still has power.",doneWhen:["cell_open"]},{id:"office",title:"Search the guard office",hint:"Off the main corridor, past the cell block gate. Watch for patrols.",doneWhen:["got_storage_key"]},{id:"storage",title:"Get into the storage room",hint:"Storage B is across the main corridor from the guard office.",doneWhen:["door_storage_door"]},{id:"fuse",title:"Find a replacement fuse",hint:"Check the shelves in storage.",doneWhen:["got_fuse"]},{id:"power",title:"Restore power to Checkpoint 02",hint:"The breaker panel is in the maintenance room.",doneWhen:["power"]},{id:"checkpoint",title:"Get through the security checkpoint",hint:"Use the checkpoint ARC terminal.",doneWhen:["checkpoint_open"]},{id:"electrical",title:"Get into Electrical Control",hint:"It needs a security access card. The guard office had a locked cabinet.",doneWhen:["door_electrical_door"]},{id:"override",title:"Lift the lockdown",hint:"Use the master console in Electrical Control.",doneWhen:["override"]},{id:"exit",title:"Authorize the exit gate",hint:"The final ARC terminal is in the sally port.",doneWhen:["exit_open"]},{id:"escape",title:"Escape Blackridge",hint:"Get through the exit gate.",doneWhen:["escaped"]}];class hx{constructor(t){this.flags=t}isDone(t){return t.doneWhen.some(e=>this.flags.has(e))}current(){return Ys.find(t=>!this.isDone(t))??null}completedIds(){return Ys.filter(t=>this.isDone(t)).map(t=>t.id)}progress(){return{done:Ys.filter(t=>this.isDone(t)).length,total:Ys.length}}}const Ll={"information-ideas":"Information and Ideas","craft-structure":"Craft and Structure","expression-ideas":"Expression of Ideas",conventions:"Standard English Conventions",algebra:"Algebra","advanced-math":"Advanced Math","problem-solving":"Problem-Solving and Data Analysis","geometry-trig":"Geometry and Trigonometry"},Uu={RW:["information-ideas","craft-structure","expression-ideas","conventions"],MATH:["algebra","advanced-math","problem-solving","geometry-trig"]},ux={RW:"Reading & Writing",MATH:"Math"},dx=[{id:"RW-INF-01",section:"RW",domain:"information-ideas",skill:"Central ideas and details",difficulty:"easy",type:"mcq",passage:"Many coral reefs around the world have bleached during marine heat waves. A team of marine biologists studying the northern Red Sea, however, found several coral colonies that stayed healthy at temperatures that would damage corals elsewhere. The researchers propose that these colonies descend from ancestors that migrated through a warm southern strait thousands of years ago, a journey that may have favored heat-tolerant corals.",prompt:"Which choice best states the main idea of the text?",choices:["Corals everywhere are equally vulnerable to rising water temperatures.","Coral bleaching is caused mainly by the migration of corals.","Some Red Sea corals appear unusually heat-tolerant, possibly because of their ancestors' history.","The southern strait of the Red Sea is the warmest body of water on Earth."],answer:"C",explanation:"The text contrasts bleaching elsewhere with healthy Red Sea colonies, then offers a possible explanation rooted in their ancestors' migration. Choice C captures both parts. A contradicts the text, B confuses cause and effect, and D is a detail the text never claims.",estimatedTime:60},{id:"RW-INF-02",section:"RW",domain:"information-ideas",skill:"Central ideas and details",difficulty:"easy",type:"mcq",passage:"In 2019 the Riverside Library began lending tools such as drills, ladders, and sewing machines. Librarians expected the power tools to be most popular. Instead, the most frequently borrowed item was a simple stepladder, which was checked out more than 400 times during the program's first year.",prompt:"According to the text, which item was borrowed most often?",choices:["A stepladder","A drill","A sewing machine","A power saw"],answer:"A",explanation:"The last sentence states directly that the most frequently borrowed item was a stepladder. Detail questions reward finding the exact sentence rather than relying on what seems likely (the librarians' expectation about power tools was wrong).",estimatedTime:40},{id:"RW-INF-03",section:"RW",domain:"information-ideas",skill:"Command of evidence (textual)",difficulty:"medium",type:"mcq",passage:"In the novel The Salt Road, the narrator's grandmother rarely talks about her feelings. Even so, readers come to understand how deeply she cares for her family, because the novel reveals her emotions mostly through what she does rather than what she says.",prompt:"Which quotation from the novel would best illustrate the claim in the text?",choices:["“The road to the coast was long and full of potholes.”","“‘I love you all,’ she announced, raising her glass at dinner.”","“The house had been built by her father in 1931.”","“She said little at supper, but each morning a warm loaf waited on the table for whoever woke first.”"],answer:"D",explanation:"The claim is that the grandmother shows love through actions, not words. Choice D shows her saying little yet quietly baking bread for the family — an action that reveals care. Choice B is the opposite: she states her feelings out loud. A and C have nothing to do with her feelings.",estimatedTime:70},{id:"RW-INF-04",section:"RW",domain:"information-ideas",skill:"Command of evidence (quantitative)",difficulty:"medium",type:"mcq",passage:"A student recorded average nightly sleep and weekly quiz scores for four weeks. Week 1: 6 hours, score 72. Week 2: 7 hours, score 78. Week 3: 8 hours, score 85. Week 4: 5 hours, score 66. The student concluded that more sleep tended to go along with higher quiz scores.",prompt:"Which choice most effectively uses data from the text to support the student's conclusion?",choices:["The student averaged 5 hours of sleep in week 4.","The student scored 85 in week 3, when the student averaged 8 hours of sleep, but only 66 in week 4, when the student averaged 5 hours.","The student recorded quiz scores for four weeks.","The student's quiz score in week 2 was 78."],answer:"B",explanation:"To support a relationship between two variables, you need both variables and a comparison. Choice B pairs the most sleep with the highest score and the least sleep with the lowest score. The other choices mention only one value or no comparison at all.",estimatedTime:75},{id:"RW-INF-05",section:"RW",domain:"information-ideas",skill:"Inferences",difficulty:"hard",type:"mcq",passage:"Some historians argue that the spread of printed almanacs in the 1700s mainly reflected rising literacy. Records kept by rural booksellers, however, show that almanacs were often bought by households in which no adult could read. These households appear to have relied on the almanacs' pictorial weather symbols and calendar grids. This evidence suggests that ______",prompt:"Which choice most logically completes the text?",choices:["rural households were far more literate than historians have assumed.","booksellers routinely exaggerated the number of almanacs they sold.","almanac sales cannot be treated as straightforward evidence of rising literacy.","printed almanacs of the 1700s contained no written text at all."],answer:"C",explanation:"The historians link almanac sales to literacy, but the records show people who could not read were buying almanacs for their pictures. So sales alone do not prove literacy was rising — choice C. A contradicts the evidence, B has no support, and D overstates: the almanacs had pictorial features, not necessarily zero text.",estimatedTime:90},{id:"RW-INF-06",section:"RW",domain:"information-ideas",skill:"Central ideas and details",difficulty:"hard",type:"mcq",passage:"Early studies of remote work reported striking gains in productivity, but many measured only tasks that are easy to count, such as the number of customer calls answered. One economist points out that work requiring close collaboration, like designing a new product, is far harder to quantify, and its quality may suffer without in-person contact. She cautions that the true effect of remote work probably depends on the kind of work being done.",prompt:"Which choice best states the main idea of the text?",choices:["Remote work reduces productivity in every type of job.","Counting customer calls is the most accurate way to measure productivity.","In-person contact makes collaboration impossible.","The effect of remote work on productivity may vary by task, and early studies may have missed hard-to-measure work."],answer:"D",explanation:"The economist does not say remote work is good or bad overall; she says early studies measured only countable tasks and that the effect likely depends on the type of work. Choice D summarizes this nuanced claim. A is too absolute, B misreads an example as an endorsement, and C reverses the idea.",estimatedTime:85},{id:"RW-INF-07",section:"RW",domain:"information-ideas",skill:"Inferences",difficulty:"medium",type:"mcq",passage:"Researchers trained a group of bees to associate a blue disk with sugar water. They then replaced the sugar water with plain water. The trained bees kept visiting blue disks for several days before their visits gradually declined. Untrained bees from the same hive showed no preference for blue disks at any point.",prompt:"Based on the text, what can most reasonably be concluded?",choices:["The trained bees' preference for blue was learned, and it persisted for a while after the reward ended.","Bees from this hive are naturally attracted to the color blue.","Bees prefer plain water to sugar water.","Untrained bees are unable to see the color blue."],answer:"A",explanation:"Untrained bees showed no blue preference, so the preference was not natural — it was learned. Trained bees kept coming for days after the sugar was gone, so the learning persisted. B is contradicted by the untrained bees, C is unsupported, and D goes beyond the evidence (no preference does not mean they cannot see blue).",estimatedTime:70},{id:"RW-INF-08",section:"RW",domain:"information-ideas",skill:"Central ideas and details",difficulty:"easy",type:"mcq",passage:"For most of the twentieth century, the town of Kerrow depended on its textile mill. When the mill closed in 1998, many residents moved away. During the past decade, however, artists have converted the empty mill into studios and a gallery, drawing visitors and new residents back to the town.",prompt:"Which choice best states the main idea of the text?",choices:["Artists caused the textile mill in Kerrow to close.","Kerrow has partly revived as artists have repurposed its old mill.","Textile production is returning to Kerrow.","Visitors to Kerrow are unhappy with the new gallery."],answer:"B",explanation:"The text moves from decline (the mill closed, people left) to recovery (artists reused the mill, people came back). Choice B captures that arc. The artists arrived after the closure (not A), the mill now holds studios, not textiles (not C), and nothing suggests D.",estimatedTime:45},{id:"RW-CRS-01",section:"RW",domain:"craft-structure",skill:"Words in context",difficulty:"easy",type:"mcq",passage:"Although the committee's first proposal was rejected, its members were undeterred. Within a week they ______ a revised plan that addressed every concern the board had raised.",prompt:"Which choice completes the text with the most logical and precise word?",choices:["abandoned","ignored","mourned","drafted"],answer:"D",explanation:"“Undeterred” means not discouraged, and the plan “addressed every concern,” so the committee must have written a new plan. “Drafted” fits. The other words describe giving up or doing nothing, which contradicts “undeterred.”",estimatedTime:40},{id:"RW-CRS-02",section:"RW",domain:"craft-structure",skill:"Words in context",difficulty:"medium",type:"mcq",passage:"The mountain village's cuisine is spare: most dishes rely on just a few staples, such as barley, yogurt, and dried apricots, prepared with great care.",prompt:"As used in the text, what does the word “spare” most nearly mean?",choices:["simple","extra","thin","generous"],answer:"A",explanation:"The colon introduces an explanation: the dishes use “just a few staples.” A cuisine built on few ingredients is simple. “Extra” (as in a spare tire) is a different meaning of the word that does not fit this context.",estimatedTime:45},{id:"RW-CRS-03",section:"RW",domain:"craft-structure",skill:"Text structure and purpose",difficulty:"medium",type:"mcq",passage:"For decades, scientists assumed that the deep ocean floor was nearly lifeless, since sunlight cannot reach it. In 1977, however, researchers exploring hydrothermal vents discovered dense communities of tubeworms, clams, and bacteria. These organisms depend not on sunlight but on chemicals released by the vents.",prompt:"Which choice best describes the overall structure of the text?",choices:["It compares two competing theories and endorses one of them.","It describes a scientific process in a series of steps.","It presents a long-held assumption and then describes a discovery that challenged it.","It argues that exploring the deep ocean is too dangerous."],answer:"C",explanation:"Sentence 1 gives an assumption (the deep sea is lifeless). The word “however” in sentence 2 signals a discovery that overturns it, and sentence 3 explains that discovery. That is assumption → challenge, choice C.",estimatedTime:60},{id:"RW-CRS-04",section:"RW",domain:"craft-structure",skill:"Text structure and purpose",difficulty:"medium",type:"mcq",passage:"Many people picture glaciers as unchanging, ancient masses of ice. In fact, a glacier is constantly in motion, flowing downhill under its own weight at rates that can exceed a meter per day. Its surface may appear still only because this movement is too slow to notice.",prompt:"Which choice best describes the function of the second sentence in the overall structure of the text?",choices:["It introduces a misconception that the rest of the text supports.","It corrects the view described in the first sentence by presenting a fact about glaciers.","It gives an example of a glacier that does not move.","It explains why glaciers are older than most people think."],answer:"B",explanation:"The first sentence describes a common picture (glaciers are unchanging). “In fact” signals a correction, and the second sentence supplies the fact that glaciers constantly move. The third sentence then explains why the misconception exists.",estimatedTime:60},{id:"RW-CRS-05",section:"RW",domain:"craft-structure",skill:"Cross-text connections",difficulty:"hard",type:"mcq",passage:`Text 1: Some linguists argue that young children acquire grammar mainly by imitating the sentences they hear from adults.

Text 2: Young children regularly produce forms they have almost certainly never heard, such as “goed” or “mouses.” These errors suggest that children are applying general rules they have worked out for themselves — add -ed for the past, add -s for plurals — rather than simply copying adult speech.`,prompt:"Based on the texts, how would the author of Text 2 most likely respond to the linguists in Text 1?",choices:["By agreeing that imitation fully explains how children learn grammar.","By pointing out that adults also commonly say “goed” and “mouses.”","By claiming that children are unable to learn grammar before school age.","By arguing that children's novel errors show they are doing more than imitating."],answer:"D",explanation:"Text 2's evidence (forms children never heard) is aimed squarely at the imitation idea: you cannot imitate what you never heard. So the author would challenge Text 1, saying the errors reveal rule-building — choice D. A is the opposite, B contradicts Text 2's point that adults do not say these forms, and C is never suggested.",estimatedTime:90},{id:"RW-CRS-06",section:"RW",domain:"craft-structure",skill:"Words in context",difficulty:"hard",type:"mcq",passage:"The senator's speech was memorable less for its substance than for its studied casualness: each “spontaneous” joke, aides later admitted, had been rehearsed for days.",prompt:"As used in the text, what does the word “studied” most nearly mean?",choices:["researched","educated","deliberate","examined"],answer:"C",explanation:"The casual style only looked spontaneous; the jokes were rehearsed for days. “Studied casualness” therefore means casualness that was carefully planned — deliberate. The quotation marks around “spontaneous” are the clue that the ease was manufactured. The other choices use more common meanings of “study” that do not fit.",estimatedTime:75},{id:"RW-CRS-07",section:"RW",domain:"craft-structure",skill:"Text structure and purpose",difficulty:"easy",type:"mcq",passage:"Honeybees can share precise information without words. A forager returning to the hive performs a “waggle dance”: the angle of her movement tells other bees the direction of the food relative to the sun, and the length of the dance indicates how far away it is.",prompt:"Which choice best states the main purpose of the text?",choices:["To explain how honeybees communicate the location of food","To argue that bees are more intelligent than people","To describe the anatomy of a honeybee","To criticize scientific research on bees"],answer:"A",explanation:"The whole text explains one thing: how a forager uses the waggle dance to tell other bees where food is (direction and distance). Nothing compares bees to humans, describes anatomy, or criticizes research.",estimatedTime:40},{id:"RW-EXP-01",section:"RW",domain:"expression-ideas",skill:"Transitions",difficulty:"easy",type:"mcq",passage:"The new bridge shortened the trip across the river by twenty minutes. ______ shops on both banks reported a steady rise in customers.",prompt:"Which choice completes the text with the most logical transition?",choices:["However,","For instance,","As a result,","Nevertheless,"],answer:"C",explanation:"A shorter trip makes it easier for customers to cross, so the rise in customers is a consequence of the bridge. “As a result” signals cause and effect. “However” and “Nevertheless” signal contrast, and “For instance” introduces an example.",estimatedTime:35},{id:"RW-EXP-02",section:"RW",domain:"expression-ideas",skill:"Transitions",difficulty:"medium",type:"mcq",passage:"Octopuses have no bones, which allows them to squeeze through remarkably small openings. ______ they lack the protective shell of many of their mollusk relatives, leaving their soft bodies exposed to predators.",prompt:"Which choice completes the text with the most logical transition?",choices:["Similarly,","On the other hand,","Therefore,","For example,"],answer:"B",explanation:"The first sentence gives an advantage of having a soft body; the second gives a disadvantage. A shift from advantage to drawback calls for a contrast: “On the other hand.” “Similarly” would wrongly suggest another advantage.",estimatedTime:45},{id:"RW-EXP-03",section:"RW",domain:"expression-ideas",skill:"Transitions",difficulty:"medium",type:"mcq",passage:"Early telescopes produced blurry, rainbow-fringed images because lenses bend different colors of light by different amounts. ______ some astronomers began using curved mirrors, which reflect all colors equally.",prompt:"Which choice completes the text with the most logical transition?",choices:["In contrast,","Likewise,","Meanwhile,","To solve this problem,"],answer:"D",explanation:"The first sentence describes a problem (lenses blur colors); the second describes the fix (mirrors reflect all colors equally). “To solve this problem” connects a problem to its solution.",estimatedTime:45},{id:"RW-EXP-04",section:"RW",domain:"expression-ideas",skill:"Transitions",difficulty:"hard",type:"mcq",passage:"Critics praised the novel's vividly drawn setting and its striking imagery. ______ many readers found the plot so slow that they abandoned the book before its final chapters.",prompt:"Which choice completes the text with the most logical transition?",choices:["Even so,","Consequently,","Indeed,","Thus,"],answer:"A",explanation:"Praise for the setting is followed by a criticism of the plot, so the transition must concede the first point while introducing a contrasting one: “Even so.” “Consequently” and “Thus” would wrongly claim the praise caused readers to quit; “Indeed” would wrongly reinforce the praise.",estimatedTime:55},{id:"RW-EXP-05",section:"RW",domain:"expression-ideas",skill:"Rhetorical synthesis",difficulty:"medium",type:"mcq",passage:`While researching a topic, a student has taken the following notes:
• The Atacama Desert in Chile is one of the driest places on Earth.
• Some weather stations there have never recorded rainfall.
• Its dry air and clear skies make it ideal for observing space.
• Several major astronomical observatories are located there.`,prompt:"The student wants to explain why the Atacama Desert is used for astronomy. Which choice most effectively uses relevant information from the notes to accomplish this goal?",choices:["The Atacama Desert is located in Chile.","Some weather stations in the Atacama Desert have never recorded rainfall.","Because its dry air and clear skies are ideal for observing space, the Atacama Desert hosts several major observatories.","The Atacama Desert, in Chile, is one of the driest places on Earth."],answer:"C",explanation:"The goal is to explain WHY astronomers use the desert. Only choice C gives a reason (dry air, clear skies) and connects it to the result (observatories). The other choices state true facts from the notes but never mention astronomy.",estimatedTime:60},{id:"RW-EXP-06",section:"RW",domain:"expression-ideas",skill:"Rhetorical synthesis",difficulty:"hard",type:"mcq",passage:`While researching a topic, a student has taken the following notes:
• Architect Lena Varga designed the Kestrel Library, which opened in 2015.
• The library's roof collects rainwater.
• The collected water supplies the building's restrooms.
• This system reduces the library's water use by about 40%.`,prompt:"The student wants to emphasize the environmental benefit of the library's design. Which choice most effectively uses relevant information from the notes to accomplish this goal?",choices:["The Kestrel Library, designed by Lena Varga, has a roof that collects rainwater.","By capturing rainwater on its roof to supply its restrooms, the Kestrel Library uses about 40% less water.","Lena Varga designed the Kestrel Library, which opened in 2015.","The Kestrel Library's restrooms are supplied with water."],answer:"B",explanation:"An environmental benefit is a result: saving water. Choice B describes the feature and its measurable benefit (40% less water). Choice A is a tempting trap — it names the feature but never states the benefit. C and D omit both.",estimatedTime:70},{id:"RW-EXP-07",section:"RW",domain:"expression-ideas",skill:"Rhetorical synthesis",difficulty:"easy",type:"mcq",passage:`While researching a topic, a student has taken the following notes:
• Saturn has dozens of known moons.
• Titan is the largest of Saturn's moons.
• Titan is surrounded by a thick atmosphere.`,prompt:"The student wants to identify Saturn's largest moon. Which choice most effectively uses relevant information from the notes to accomplish this goal?",choices:["Saturn has dozens of known moons.","A thick atmosphere surrounds some moons.","Many moons orbit the planet Saturn.","Titan, the largest of Saturn's moons, is surrounded by a thick atmosphere."],answer:"D",explanation:"Only choice D names the moon and identifies it as Saturn's largest. The other choices discuss Saturn's moons in general without identifying the largest one.",estimatedTime:35},{id:"RW-SEC-01",section:"RW",domain:"conventions",skill:"Subject-verb agreement",difficulty:"easy",type:"mcq",passage:"The collection of hand-drawn maps in the city archive ______ researchers from around the world.",prompt:"Which choice completes the text so that it conforms to the conventions of Standard English?",choices:["attracts","attract","are attracting","have attracted"],answer:"A",explanation:"The subject is “collection” (singular), not “maps” — “of hand-drawn maps” is a prepositional phrase describing it. A singular subject needs the singular verb “attracts.” Cross out the prepositional phrase to see the true subject.",estimatedTime:35},{id:"RW-SEC-02",section:"RW",domain:"conventions",skill:"Punctuation: dashes",difficulty:"medium",type:"mcq",passage:"The facility's three oldest ______ the chapel, the library, and the infirmary—were all built in 1890.",prompt:"Which choice completes the text so that it conforms to the conventions of Standard English?",choices:["buildings;","buildings,","buildings—","buildings"],answer:"C",explanation:"The list “the chapel, the library, and the infirmary” interrupts the sentence and already ends with a dash. A pair of dashes must match, so the interruption must also begin with a dash: “buildings—.” A comma cannot pair with a dash, and the list itself contains commas, which is why dashes are used.",estimatedTime:50},{id:"RW-SEC-03",section:"RW",domain:"conventions",skill:"Sentence boundaries",difficulty:"easy",type:"mcq",passage:"The experiment produced unexpected ______ the research team decided to repeat it with a larger sample.",prompt:"Which choice completes the text so that it conforms to the conventions of Standard English?",choices:["results,","results","results, which","results;"],answer:"D",explanation:"Both halves are complete sentences (“The experiment produced unexpected results” / “the research team decided…”). Joining two independent clauses requires a semicolon or a period, not just a comma (comma splice) or nothing (run-on). “Which” would leave the second half ungrammatical.",estimatedTime:40},{id:"RW-SEC-04",section:"RW",domain:"conventions",skill:"Pronouns and possessives",difficulty:"medium",type:"mcq",passage:"After a two-hour meeting, the review committee announced ______ decision to extend the program for another year.",prompt:"Which choice completes the text so that it conforms to the conventions of Standard English?",choices:["it's","its","they're","their"],answer:"B",explanation:"“The review committee” is a single group, so it takes the singular possessive pronoun “its.” “It's” means “it is,” and “they're” means “they are.” “Their” is plural and does not agree with the singular noun “committee.”",estimatedTime:40},{id:"RW-SEC-05",section:"RW",domain:"conventions",skill:"Modifier placement",difficulty:"hard",type:"mcq",passage:"Having studied the river's flooding patterns for nearly a decade, ______",prompt:"Which choice completes the text so that it conforms to the conventions of Standard English?",choices:["the hydrologist's prediction proved accurate.","the flood was accurately predicted by the hydrologist.","the hydrologist accurately predicted the flood.","accuracy marked the hydrologist's prediction."],answer:"C",explanation:"The opening phrase describes someone who studied the river, so the very next words must name that person. Only choice C places “the hydrologist” right after the comma. In the other choices the phrase seems to describe a prediction, a flood, or “accuracy,” none of which can study anything (a dangling modifier).",estimatedTime:60},{id:"RW-SEC-06",section:"RW",domain:"conventions",skill:"Verb tense",difficulty:"hard",type:"mcq",passage:"By the time the rescue team finally reached the summit, the storm ______ for nearly six hours.",prompt:"Which choice completes the text so that it conforms to the conventions of Standard English?",choices:["had been raging","rages","has raged","will rage"],answer:"A",explanation:"The team “reached” the summit in the past, and the storm was going on for six hours before that moment. An ongoing action that continued up to a point in the past calls for the past perfect progressive: “had been raging.” “Has raged” connects to the present, not to a past moment.",estimatedTime:50},{id:"RW-SEC-07",section:"RW",domain:"conventions",skill:"Plural possessives",difficulty:"medium",type:"mcq",passage:"High on the sea cliffs, the ______ nests were safely out of reach of foxes and other predators.",prompt:"Which choice completes the text so that it conforms to the conventions of Standard English?",choices:["bird's","birds","birds's","birds'"],answer:"D",explanation:"The nests belong to many birds, so we need a plural possessive. For a plural ending in -s, add only an apostrophe: “birds'.” “Bird's” is singular possessive, “birds” is not possessive, and “birds's” is never correct.",estimatedTime:40},{id:"RW-SEC-08",section:"RW",domain:"conventions",skill:"Punctuation: colons",difficulty:"hard",type:"mcq",passage:"After weeks of testing, engineers finally identified the cause of the station's power ______ a single corroded cable buried beneath the platform.",prompt:"Which choice completes the text so that it conforms to the conventions of Standard English?",choices:["outage;","outage:","outage, and","outage"],answer:"B",explanation:"The words after the blank explain what “the cause” was, and they are not a complete sentence. A colon is used after a complete sentence to introduce an explanation or example. A semicolon would need a complete sentence on both sides, and “and” would wrongly treat the cable as a second, separate thing.",estimatedTime:60}],fx=[{id:"M-ALG-01",section:"MATH",domain:"algebra",skill:"Linear equations in one variable",difficulty:"easy",type:"mcq",prompt:"If 3x + 7 = 22, what is the value of x?",choices:["3","29/3","5","7"],answer:"C",explanation:"Undo the operations in reverse order. Subtract 7 from both sides: 3x = 15. Divide both sides by 3: x = 5. Check: 3(5) + 7 = 22. ✓ (29/3 is what you get if you add 7 instead of subtracting it.)",estimatedTime:45},{id:"M-ALG-02",section:"MATH",domain:"algebra",skill:"Linear equations in one variable",difficulty:"easy",type:"spr",prompt:"A storage locker costs a one-time fee of $40 plus $15 per month. The total cost of renting the locker was $175. For how many months was the locker rented?",answer:"9",explanation:"Write the cost as 40 + 15m = 175, where m is the number of months. Subtract the one-time fee: 15m = 135. Divide by 15: m = 9 months.",estimatedTime:60},{id:"M-ALG-03",section:"MATH",domain:"algebra",skill:"Linear functions",difficulty:"medium",type:"mcq",prompt:"A line in the xy-plane passes through the points (2, 5) and (6, 17). Which equation defines this line?",choices:["y = 4x − 3","y = (1/3)x + 13/3","y = 3x + 5","y = 3x − 1"],answer:"D",explanation:"Slope = (17 − 5)/(6 − 2) = 12/4 = 3, which rules out two choices. Use point-slope form with (2, 5): y − 5 = 3(x − 2), so y = 3x − 1. Check the other point: 3(6) − 1 = 17. ✓ A common trap: y = 4x − 3 passes through (2, 5) but gives 21, not 17, at x = 6.",estimatedTime:75},{id:"M-ALG-04",section:"MATH",domain:"algebra",skill:"Systems of linear equations",difficulty:"medium",type:"mcq",prompt:"If 2x + y = 11 and x − y = 1, what is the value of xy?",choices:["12","7","15","20"],answer:"A",explanation:"Add the two equations to eliminate y: 3x = 12, so x = 4. Substitute into x − y = 1: y = 3. The question asks for the product xy = 4 × 3 = 12. (7 is x + y — read what the question actually asks for.)",estimatedTime:75},{id:"M-ALG-05",section:"MATH",domain:"algebra",skill:"Linear functions in context",difficulty:"medium",type:"spr",prompt:"A guard walks away from a gate at a constant speed. After 4 minutes the guard is 380 meters from the gate, and after 10 minutes the guard is 860 meters from the gate. The distance d, in meters, after t minutes is modeled by d = mt + b. What is the value of b?",answer:"60",explanation:"The rate is m = (860 − 380)/(10 − 4) = 480/6 = 80 meters per minute. Substitute one point: 380 = 80(4) + b, so 380 = 320 + b and b = 60. In context, b is how far from the gate the guard was at t = 0.",estimatedTime:90},{id:"M-ALG-06",section:"MATH",domain:"algebra",skill:"Systems with no solution",difficulty:"hard",type:"mcq",prompt:"In the system 6x − 4y = 9 and kx − 2y = 5, k is a constant. For what value of k does the system have no solution?",choices:["−3","3/2","12","3"],answer:"D",explanation:"A linear system has no solution when the lines are parallel but different. Parallel means the x- and y-coefficients are proportional: k/6 = (−2)/(−4) = 1/2, so k = 3. Check that the lines are different: with k = 3, the second equation is 3x − 2y = 5, while half of the first is 3x − 2y = 4.5. Same slope, different lines, so there is no solution.",estimatedTime:100},{id:"M-ALG-07",section:"MATH",domain:"algebra",skill:"Equations with infinitely many solutions",difficulty:"hard",type:"spr",prompt:"In the equation a(x + 3) − 2x = 5x + 21, a is a constant. If the equation has infinitely many solutions, what is the value of a?",answer:"7",explanation:"Expand the left side: ax + 3a − 2x = (a − 2)x + 3a. For infinitely many solutions both sides must be identical, so the x-coefficients match, a − 2 = 5, and the constants match, 3a = 21. Both give a = 7.",estimatedTime:100},{id:"M-ALG-08",section:"MATH",domain:"algebra",skill:"Linear expressions in context",difficulty:"easy",type:"mcq",prompt:"A worker earns 4 credits for each hour of work. Which expression gives the number of credits the worker has after working h hours and then spending 10 credits?",choices:["4(h − 10)","4h − 10","10 − 4h","14h"],answer:"B",explanation:"Working h hours earns 4h credits. Spending 10 credits afterward subtracts 10, giving 4h − 10. The expression 4(h − 10) would subtract 10 hours, not 10 credits.",estimatedTime:45},{id:"M-ADV-01",section:"MATH",domain:"advanced-math",skill:"Evaluating functions",difficulty:"easy",type:"mcq",prompt:"The function f is defined by f(x) = x² − 3x + 2. What is the value of f(5)?",choices:["2","42","12","17"],answer:"C",explanation:"Substitute 5 for every x: f(5) = 5² − 3(5) + 2 = 25 − 15 + 2 = 12. Watch the order of operations — square first, then multiply, then add and subtract left to right.",estimatedTime:40},{id:"M-ADV-02",section:"MATH",domain:"advanced-math",skill:"Equivalent expressions",difficulty:"easy",type:"mcq",prompt:"Which expression is equivalent to (x + 4)(x − 4)?",choices:["x² − 16","x² + 16","x² − 8x − 16","x² − 8"],answer:"A",explanation:"This is a difference of squares: (a + b)(a − b) = a² − b². Here a = x and b = 4, so the product is x² − 16. The middle terms +4x and −4x cancel.",estimatedTime:40},{id:"M-ADV-03",section:"MATH",domain:"advanced-math",skill:"Quadratic equations",difficulty:"medium",type:"spr",prompt:"What is the positive solution to the equation x² − 2x − 35 = 0?",answer:"7",explanation:"Look for two numbers that multiply to −35 and add to −2: −7 and 5. So x² − 2x − 35 = (x − 7)(x + 5) = 0, giving x = 7 or x = −5. The positive solution is 7.",estimatedTime:60},{id:"M-ADV-04",section:"MATH",domain:"advanced-math",skill:"Exponential models",difficulty:"medium",type:"mcq",prompt:"The function L(t) = 800(0.75)^t models the number of working lights in an abandoned facility t years after it closed. Which statement is true according to the model?",choices:["The number of working lights decreases by 75% each year.","The number of working lights increases by 75% each year.","There were 750 working lights when the facility closed.","The number of working lights decreases by 25% each year."],answer:"D",explanation:"Each year the count is multiplied by 0.75, meaning 75% of the lights remain. Keeping 75% means losing 25% each year. The initial value (t = 0) is 800, not 750.",estimatedTime:70},{id:"M-ADV-05",section:"MATH",domain:"advanced-math",skill:"Rational exponents",difficulty:"medium",type:"mcq",prompt:"If x > 0 and x^(3/2) = 27, what is the value of x?",choices:["3","9","18","81"],answer:"B",explanation:"Raise both sides to the 2/3 power to undo the 3/2 exponent: x = 27^(2/3). The cube root of 27 is 3, and 3² = 9. Check: 9^(3/2) = (√9)³ = 3³ = 27. ✓",estimatedTime:75},{id:"M-ADV-06",section:"MATH",domain:"advanced-math",skill:"Quadratic functions and vertex",difficulty:"hard",type:"spr",prompt:"The function h(x) = 2x² − 12x + c, where c is a constant, has a minimum value of 5. What is the value of c?",answer:"23",explanation:"A parabola y = ax² + bx + c with a > 0 has its minimum at x = −b/(2a) = 12/4 = 3. The minimum value is h(3) = 2(9) − 12(3) + c = 18 − 36 + c = c − 18. Set c − 18 = 5, so c = 23.",estimatedTime:110},{id:"M-ADV-07",section:"MATH",domain:"advanced-math",skill:"Polynomial division and factoring",difficulty:"hard",type:"mcq",prompt:"For all x ≠ 2, (x² + kx − 12)/(x − 2) = x + 6, where k is a constant. What is the value of k?",choices:["4","−4","2","6"],answer:"A",explanation:"Multiply both sides by (x − 2): x² + kx − 12 = (x − 2)(x + 6) = x² + 6x − 2x − 12 = x² + 4x − 12. Matching the x-terms gives k = 4.",estimatedTime:100},{id:"M-ADV-08",section:"MATH",domain:"advanced-math",skill:"Discriminant",difficulty:"hard",type:"spr",prompt:"The equation x² + bx + 16 = 0, where b is a positive constant, has exactly one real solution. What is the value of b?",answer:"8",explanation:"A quadratic has exactly one real solution when its discriminant is zero: b² − 4(1)(16) = 0, so b² = 64 and b = ±8. Since b is positive, b = 8. (Then x² + 8x + 16 = (x + 4)², whose only solution is x = −4.)",estimatedTime:90},{id:"M-PSD-01",section:"MATH",domain:"problem-solving",skill:"Percentages",difficulty:"easy",type:"mcq",prompt:"In a survey of 250 students, 36% said they usually study at night. How many of the surveyed students said they usually study at night?",choices:["36","72","160","90"],answer:"D",explanation:"“Percent of” means multiply. Convert 36% to the decimal 0.36, then 0.36 × 250 = 90 students. Quick check: 10% of 250 is 25, so 36% should be a bit under 4 × 25 = 100.",estimatedTime:40},{id:"M-PSD-02",section:"MATH",domain:"problem-solving",skill:"Mean",difficulty:"easy",type:"spr",prompt:"The mean of the five numbers 12, 15, 9, 20, and x is 14. What is the value of x?",answer:"14",explanation:"If the mean of five numbers is 14, their sum is 5 × 14 = 70. The known numbers add to 12 + 15 + 9 + 20 = 56, so x = 70 − 56 = 14.",estimatedTime:50},{id:"M-PSD-03",section:"MATH",domain:"problem-solving",skill:"Percent change",difficulty:"medium",type:"mcq",prompt:"The price of a textbook increased from $80 to $92. By what percent did the price increase?",choices:["12%","15%","13%","87%"],answer:"B",explanation:"Percent change = (change ÷ original) × 100. The change is 92 − 80 = 12, so 12/80 = 0.15 = 15%. Dividing by the new price (12/92 ≈ 13%) is a common mistake — always divide by the original value.",estimatedTime:60},{id:"M-PSD-04",section:"MATH",domain:"problem-solving",skill:"Mean, median and outliers",difficulty:"medium",type:"mcq",prompt:"A data set consists of the values 3, 7, 7, 10, and 13. If the value 31 is added to the data set, which statement is true?",choices:["The median increases more than the mean.","The mean increases more than the median.","Neither the mean nor the median changes.","The mean decreases."],answer:"B",explanation:"Original mean = 40/5 = 8; original median = 7. New mean = 71/6 ≈ 11.83 (up about 3.83). New median = average of the 3rd and 4th values, (7 + 10)/2 = 8.5 (up 1.5). A large outlier pulls the mean much more than the median.",estimatedTime:90},{id:"M-PSD-05",section:"MATH",domain:"problem-solving",skill:"Ratios, rates and scale",difficulty:"medium",type:"spr",prompt:"On a facility map, 2 centimeters represent 15 meters. A corridor is 9 centimeters long on the map. What is the actual length of the corridor, in meters?",answer:"67.5",acceptableAnswers:["135/2"],explanation:"Each centimeter represents 15 ÷ 2 = 7.5 meters. So 9 cm represents 9 × 7.5 = 67.5 meters. You can also set up the proportion 2/15 = 9/x and solve: x = 135/2 = 67.5.",estimatedTime:70},{id:"M-PSD-06",section:"MATH",domain:"problem-solving",skill:"Conditional probability",difficulty:"hard",type:"mcq",passage:"A facility houses 120 residents. 45 live in the north wing, and 18 of those take an SAT prep course. 75 live in the south wing, and 30 of those take the course.",prompt:"If a resident who takes the course is selected at random, what is the probability that the resident lives in the north wing?",choices:["3/20","2/5","3/8","5/8"],answer:"C",explanation:"The condition “takes the course” shrinks the group to 18 + 30 = 48 residents. Of those, 18 live in the north wing, so the probability is 18/48 = 3/8. (2/5 = 18/45 answers a different question: the probability a north-wing resident takes the course.)",estimatedTime:100},{id:"M-PSD-07",section:"MATH",domain:"problem-solving",skill:"Mixtures and weighted averages",difficulty:"hard",type:"spr",prompt:"A technician mixes 40 liters of a 15% saline solution with x liters of a 40% saline solution. The result is a 25% saline solution. What is the value of x?",answer:"80/3",explanation:"Track the salt: 0.15(40) + 0.40x = 0.25(40 + x). That is 6 + 0.4x = 10 + 0.25x, so 0.15x = 4 and x = 4/0.15 = 80/3 ≈ 26.67 liters. On the SAT you may enter 80/3, 26.66, or 26.67.",estimatedTime:120},{id:"M-GEO-01",section:"MATH",domain:"geometry-trig",skill:"Pythagorean theorem",difficulty:"easy",type:"mcq",prompt:"A rectangular cell floor measures 3 meters by 4 meters. What is the length of a diagonal of the floor, in meters?",choices:["7","5","12","25"],answer:"B",explanation:"The diagonal is the hypotenuse of a right triangle with legs 3 and 4: d = √(3² + 4²) = √(9 + 16) = √25 = 5. (25 is d², not d.)",estimatedTime:40},{id:"M-GEO-02",section:"MATH",domain:"geometry-trig",skill:"Triangle angle sum",difficulty:"easy",type:"spr",prompt:"Two angles of a triangle measure 48° and 67°. What is the measure, in degrees, of the third angle?",answer:"65",explanation:"The three angles of any triangle add up to 180°. Subtract the two known angles: 180 − 48 − 67 = 65. So the third angle measures 65 degrees.",estimatedTime:35},{id:"M-GEO-03",section:"MATH",domain:"geometry-trig",skill:"Circle equations",difficulty:"medium",type:"mcq",prompt:"A circle in the xy-plane has equation (x − 2)² + (y + 5)² = 49. What are the center and the radius of the circle?",choices:["Center (−2, 5), radius 7","Center (2, −5), radius 49","Center (2, −5), radius 7","Center (−2, 5), radius 49"],answer:"C",explanation:"The standard form is (x − h)² + (y − k)² = r², with center (h, k). Here h = 2 and y + 5 = y − (−5), so k = −5. And r² = 49 means r = 7.",estimatedTime:60},{id:"M-GEO-04",section:"MATH",domain:"geometry-trig",skill:"Right-triangle trigonometry",difficulty:"medium",type:"mcq",prompt:"In right triangle ABC, angle C is the right angle and sin A = 8/17. What is the value of cos B?",choices:["15/17","8/15","17/8","8/17"],answer:"D",explanation:"A and B are complementary (they add to 90°). The side opposite A is the side adjacent to B, so sin A = opposite(A)/hypotenuse = adjacent(B)/hypotenuse = cos B. Therefore cos B = 8/17.",estimatedTime:70},{id:"M-GEO-05",section:"MATH",domain:"geometry-trig",skill:"Volume",difficulty:"medium",type:"spr",prompt:"A cylindrical water tank has a radius of 3 meters and a height of 5 meters. Its volume is kπ cubic meters. What is the value of k?",answer:"45",explanation:"The volume of a cylinder is V = πr²h (area of the circular base times the height). Here V = π(3²)(5) = π(9)(5) = 45π, so k = 45. Remember to square the radius, not the diameter.",estimatedTime:50},{id:"M-GEO-06",section:"MATH",domain:"geometry-trig",skill:"Similar figures and area",difficulty:"hard",type:"mcq",prompt:"Two triangles are similar, and the ratio of their corresponding side lengths is 2 : 5. The area of the smaller triangle is 12 square units. What is the area of the larger triangle?",choices:["75","30","48","150"],answer:"A",explanation:"When side lengths scale by a factor k, areas scale by k². The scale factor is 5/2, so the area scales by (5/2)² = 25/4. Larger area = 12 × 25/4 = 75. (30 is the trap from scaling area by 5/2 instead of its square.)",estimatedTime:80},{id:"M-GEO-07",section:"MATH",domain:"geometry-trig",skill:"Arc length",difficulty:"hard",type:"spr",prompt:"A circle has a radius of 9. Arc AB on the circle has a central angle of 80°. The length of arc AB is aπ. What is the value of a?",answer:"4",explanation:"Arc length is the fraction of the circumference cut off by the central angle: (80/360) × 2π(9) = (2/9) × 18π = 4π. So a = 4.",estimatedTime:90}],Nu=[...dx,...fx],px=["A","B","C","D"];function ch(r){const t=r.trim().replace(/\s+/g,"").replace(/−/g,"-");if(!t)return null;const e=/^(-?)(\d+)\/(\d+)$/.exec(t);if(e){const i=Number(e[3]);if(i===0)return null;const n=Number(e[2])/i;return e[1]==="-"?-n:n}return/^-?(\d+\.?\d*|\.\d+)$/.test(t)?Number(t):null}function mx(r){const t=r.indexOf(".");return t<0?0:r.length-t-1}function gx(r){return Math.abs(Math.round(r*1e6)/1e6-r)<1e-12}function vx(r,t){const e=t.trim().replace(/\s+/g,"").replace(/−/g,"-"),i=ch(e);if(i===null)return!1;const n=[r.answer,...r.acceptableAnswers??[]].map(ch).filter(a=>a!==null);if(n.length===0)return!1;const s=n[0];if(n.some(a=>Math.abs(a-i)<1e-9))return!0;if(e.includes(".")&&!gx(s)){const a=s<0?6:5;if(e.length>=a){const o=mx(e),l=Math.pow(10,o),c=Math.round(s*l)/l,h=Math.trunc(s*l)/l;if(Math.abs(i-c)<1e-9||Math.abs(i-h)<1e-9)return!0}}return!1}function xx(r,t){return r.type==="mcq"?t.trim().toUpperCase()===r.answer:vx(r,t)}function Fu(r){if(r.type==="mcq"&&r.choices){const e=px.indexOf(r.answer);return`${r.answer}) ${r.choices[e]}`}const t=r.acceptableAnswers?.length?` (also accepted: ${r.acceptableAnswers.join(", ")})`:"";return`${r.answer}${t}`}class Fr{constructor(t,e=Nu,i=Math.random){this.prefs=t,this.bank=e,this.rng=i}used=new Set;rng;setPreferences(t){this.prefs=t}resetHistory(){this.used.clear()}markUsed(t){t.forEach(e=>this.used.add(e))}get usedIds(){return[...this.used]}release(t){this.used.delete(t)}allowedSections(){return this.prefs.section==="BOTH"?["RW","MATH"]:[this.prefs.section]}allowedDomains(){const e=this.allowedSections().flatMap(n=>Uu[n]),i=this.prefs.domains.filter(n=>e.includes(n));return new Set(i.length?i:e)}draw(t){const e=this.allowedSections(),i=this.allowedDomains(),n=this.prefs.difficulty==="mixed"?t.tier:this.prefs.difficulty,s=t.preferredSection&&e.includes(t.preferredSection)&&e.length>1?t.preferredSection:void 0,a=this.bank.filter(c=>e.includes(c.section)&&i.has(c.domain)),o=[c=>!this.used.has(c.id)&&c.difficulty===n&&(!s||c.section===s),c=>!this.used.has(c.id)&&c.difficulty===n,c=>!this.used.has(c.id)&&yx(c.difficulty,n),c=>!this.used.has(c.id)];for(const c of o){const h=a.filter(c);if(h.length)return this.pick(h)}a.forEach(c=>this.used.delete(c.id));const l=a.filter(c=>c.difficulty===n);return this.pick(l.length?l:a.length?a:this.bank)}pick(t){const e=t[Math.floor(this.rng()*t.length)];return this.used.add(e.id),e}}function yx(r,t){const e=["easy","medium","hard"];return Math.abs(e.indexOf(r)-e.indexOf(t))<=1}function Ou(r){const t=new Map;for(const e of r){let i=t.get(e.domain);i||(i={domain:e.domain,label:Ll[e.domain],answered:0,correct:0,accuracy:0,avgTime:0},t.set(e.domain,i)),i.answered++,e.correct&&i.correct++,i.avgTime+=e.timeMs/1e3}for(const e of t.values())e.accuracy=Math.round(e.correct/e.answered*100),e.avgTime=Math.round(e.avgTime/e.answered);return[...t.values()].sort((e,i)=>i.accuracy-e.accuracy||i.answered-e.answered)}function zu(r){const t=r.length,e=r.filter(u=>u.correct).length,i=t?Math.round(e/t*100):0,n=t?Math.round(r.reduce((u,d)=>u+d.timeMs,0)/t/1e3):0,s=Ou(r),a=s.find(u=>u.correct>0)??null,o=s.filter(u=>u.accuracy<100&&u!==a).sort((u,d)=>u.accuracy-d.accuracy||d.answered-u.answered).slice(0,2);let l;t===0?l="No ARC terminals attempted yet.":i>=90?l="Outstanding — the terminals barely slowed you down.":i>=70?l="Solid work. A few gaps worth reviewing.":i>=50?l="You got through, but the alarms were busy.":l="Tough run. Every wrong answer is a lesson — review the explanations.";let c="";o.length&&(c=`Focus next on ${o.map(u=>u.label).join(" and ")}. `);const h=s.filter(u=>u.avgTime>100);return h.length&&(c+=`You averaged over 100 s in ${h.map(u=>u.label).join(", ")} — practise pacing there. `),!c&&t&&(c="Try Hard difficulty or switch sections to stretch yourself."),{total:t,correct:e,incorrect:t-e,accuracy:i,avgTimeSec:n,domains:s,strongest:a,weakest:o,headline:l,advice:c.trim()}}function Js(r){const t=Math.max(0,Math.floor(r)),e=Math.floor(t/60),i=Math.floor(e/60),n=String(t%60).padStart(2,"0");return i?`${i}:${String(e%60).padStart(2,"0")}:${n}`:`${e}:${n}`}class _x{el;crosshair=E("div",{class:"crosshair"});promptEl=E("div",{class:"prompt"});objTitle=E("div",{class:"title"});objHint=E("div",{class:"hint"});objCount=E("span",{class:"count"});objective=E("div",{class:"objective"},E("div",{class:"eyebrow"},"Objective",this.objCount),this.objTitle,this.objHint);strikesEl=E("div",{class:"strikes"});timerEl=E("div",{class:"timer"});areaEl=E("div",{class:"area"});awareness=E("div",{class:"awareness"});eyeFill;awareLabel=E("div",{class:"label"});inventory=E("div",{class:"inventory"});stamina=E("div",{class:"stamina"},E("div",{class:"fill"}));stance=E("div",{class:"stance"});toasts=E("div",{class:"toasts"});areaTitle=E("div",{class:"areatitle"},E("div",{class:"n"}),E("div",{class:"r"}));hideOverlay=E("div",{class:"hide-overlay"});hideHint=E("div",{class:"hide-hint"});center=E("div",{class:"centermsg"},E("div",null,E("div",{class:"big"}),E("div",{class:"small"})));lastPromptKey="";lastInv="";hintTimer=0;areaTimer;constructor(t){this.el=E("div",{class:"hud passive"});const i=document.createElementNS("http://www.w3.org/2000/svg","svg");i.setAttribute("viewBox","0 0 46 26"),i.innerHTML=`<defs><clipPath id="eyeclip"><path d="M2 13 Q23 -6 44 13 Q23 32 2 13Z"/></clipPath></defs>
      <path d="M2 13 Q23 -6 44 13 Q23 32 2 13Z" fill="rgba(0,0,0,0.5)" stroke="currentColor" stroke-width="1.6"/>
      <rect class="eye-fill" x="0" y="0" width="0" height="26" fill="currentColor" clip-path="url(#eyeclip)" opacity="0.55"/>
      <circle cx="23" cy="13" r="4.2" fill="currentColor"/>`,this.eyeFill=i.querySelector(".eye-fill"),this.awareness.style.color="var(--amber)",this.awareness.append(i,this.awareLabel),this.el.append(this.hideOverlay,this.hideHint,this.crosshair,this.promptEl,this.objective,E("div",{class:"topright"},this.strikesEl,this.timerEl,this.areaEl),this.awareness,this.inventory,this.stamina,this.stance,this.toasts,this.areaTitle,this.center),t.append(this.el)}show(t){this.el.style.display=t?"":"none"}setPrompt(t){const e=t?`${t.text}|${t.detail}|${t.actionable}`:"";e!==this.lastPromptKey&&(this.lastPromptKey=e,this.crosshair.classList.toggle("active",!!t),this.crosshair.classList.toggle("locked",!!t&&!t.actionable),this.promptEl.classList.toggle("show",!!t),this.promptEl.classList.toggle("blocked",!!t&&!t.actionable),ln(this.promptEl),t&&(this.promptEl.append(E("div",{class:"main"},t.actionable?E("span",{class:"kbd"},"E"):null,t.text)),t.detail&&this.promptEl.append(E("div",{class:"sub"},t.detail))))}setObjective(t,e,i,n,s){this.objTitle.textContent!==t&&(this.objTitle.textContent=t,this.objHint.textContent=e,this.objHint.classList.remove("show"),this.hintTimer=0,s&&(this.objective.classList.remove("flash"),this.objective.offsetWidth,this.objective.classList.add("flash"))),this.objCount.textContent=`${i}/${n}`}tickHint(t,e){this.hintTimer+=t,this.objHint.classList.toggle("show",e||this.hintTimer>45)}setStrikes(t,e){ln(this.strikesEl),this.strikesEl.append(E("span",{class:"lbl"},"STRIKES"));for(let i=0;i<e;i++)this.strikesEl.append(E("div",{class:`strike${i<t?" used":""}`}))}setTimer(t,e=!1){this.timerEl.style.display=t===null?"none":"",t!==null&&(this.timerEl.textContent=Js(t)),this.timerEl.classList.toggle("penalty",e)}setArea(t){this.areaEl.textContent=t}announceArea(t){const e=this.areaTitle.querySelector(".n");e.textContent=t,this.areaTitle.classList.add("show"),clearTimeout(this.areaTimer),this.areaTimer=window.setTimeout(()=>this.areaTitle.classList.remove("show"),2200)}setAwareness(t,e,i){this.awareness.classList.toggle("show",t>.02||e),this.awareness.classList.toggle("hunting",e),this.awareness.style.color=e?"var(--red)":"var(--amber)",this.eyeFill.setAttribute("width",String(46*Math.min(1,t))),this.awareLabel.textContent=i}setInventory(t,e){const i=t.map(n=>n.id).join(",");if(i!==this.lastInv){this.lastInv=i,ln(this.inventory);for(const n of t){const s=E("div",{class:`slot${n.id===e?" new":""}`,title:n.description},E("span",{class:"name"},n.name));s.insertAdjacentHTML("beforeend",Tv[n.id]??""),this.inventory.append(s)}e&&(this.inventory.classList.add("reveal"),window.setTimeout(()=>this.inventory.classList.remove("reveal"),2500))}}setStamina(t,e){this.stamina.classList.toggle("show",t<.99||e),this.stamina.classList.toggle("low",t<.25),this.stamina.firstChild.style.width=`${t*100}%`}setStance(t,e){ln(this.stance),this.stance.append(E("span",{class:t?"on":""},t?"▼ CROUCHED":"▲ STANDING"),E("span",{class:e?"on":""},`[F] LIGHT ${e?"ON":"OFF"}`))}toast(t,e="info",i=3200){const n=E("div",{class:`toast ${e}`},t);for(this.toasts.append(n);this.toasts.children.length>4;)this.toasts.firstChild?.remove();window.setTimeout(()=>{n.classList.add("out"),window.setTimeout(()=>n.remove(),450)},i)}setHidden(t){this.hideOverlay.className=`hide-overlay${t?` show ${t}`:""}`,this.hideHint.textContent=t?"Hidden — hold still. Press E to leave.":"",this.crosshair.style.opacity=t?"0":""}centerMessage(t,e=""){const i=this.center;i.classList.toggle("show",!!t),t&&(i.querySelector(".big").textContent=t,i.querySelector(".small").textContent=e)}dispose(){this.el.remove()}}function Bu(r,t,e={}){const i=(l,c)=>{r={...r,[l]:c},t(r)},n=(l,c,h,u,d,f)=>{const g=E("span",{class:"val"},f(r[c])),v=`set-${c}`,m=E("input",{id:v,type:"range",min:h,max:u,step:d,value:r[c]});return m.addEventListener("input",()=>{g.textContent=f(Number(m.value)),i(c,Number(m.value))}),E("div",{class:"row"},E("label",{for:v},l),E("div",{class:"toggle",style:"align-items:center;gap:12px"},m,g))},s=(l,c)=>{const h=`set-${c}`,u=E("input",{id:h,type:"checkbox"});return u.checked=r[c],u.addEventListener("change",()=>i(c,u.checked)),E("div",{class:"row"},E("label",{for:h},l),u)},a=l=>`${Math.round(l*100)}%`,o=E("button",{class:"btn",type:"button",onclick:()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})}},"Toggle fullscreen");return E("div",null,E("h3",null,"Controls"),n("Mouse sensitivity","mouseSensitivity",.2,3,.05,l=>l.toFixed(2)),s("Invert mouse Y","invertY"),n("Field of view","fov",60,95,1,l=>`${l}°`),E("h3",null,"Graphics"),E("div",{class:"row"},E("label",null,"Quality"),rl([{value:"low",label:"Low"},{value:"medium",label:"Medium"},{value:"high",label:"High"}],r.quality,l=>i("quality",l))),E("p",{class:"dim",style:"font-size:0.8rem;margin:8px 0 0"},"Low: fewer lights, lower resolution — best for older laptops. High: flashlight shadows and sharper rendering."),E("div",{class:"row"},E("label",null,"Display"),o),E("h3",null,"Audio"),n("Master volume","masterVolume",0,1,.01,a),n("Music volume","musicVolume",0,1,.01,a),n("Sound effects volume","sfxVolume",0,1,.01,a),s("Mute all audio","muted"),E("h3",null,"Accessibility"),s("Reduced motion (no head bob, grain or flicker)","reducedMotion"),s("Show run timer","showTimer"),e.onReset?E("div",{class:"actions"},E("button",{class:"btn danger",type:"button",onclick:e.onReset},"Reset all progress")):null)}class Mx{constructor(t,e,i){this.data=e,this.cb=i;const n=[["play","Play","Escape mode · Time Attack"],["how","How to Play","Controls, stealth and ARC terminals"],["progress","Progress","Your SAT performance by domain"],["settings","Settings","Controls, graphics, audio, accessibility"],["about","About","The project and its question bank"]];for(const[a,o,l]of n)this.nav.append(E("button",{type:"button","data-tab":a,onclick:()=>{i.uiSound(),this.show(a)}},o,E("small",null,l)));const s=E("div",{class:"menu-left"},E("h1",{class:"logo logo-flicker"},"LOCKDOWN",E("span",{class:"bars"})),E("div",{class:"logo-rule"}),E("div",{class:"subtitle"},"Blackridge Correctional Facility"),E("div",{class:"status"},E("span",{class:"dot"}),"FACILITY LOCKDOWN ACTIVE — ARC CONTAINMENT ONLINE"),this.nav,E("div",{class:"menu-foot"},"Headphones recommended. A survival-horror escape where SAT questions are the keys.",E("br"),"Keyboard + mouse."));this.el=E("div",{class:"menu"},s,this.right),t.append(this.el),this.show("play")}el;right=E("div",{class:"menu-right"});nav=E("nav",{class:"menu-nav","aria-label":"Main menu"});tab="play";update(t){this.data={...this.data,...t},this.show(this.tab)}show(t){this.tab=t,this.nav.querySelectorAll("button").forEach(i=>i.setAttribute("aria-current",String(i.dataset.tab===t))),ln(this.right);const e=E("section",{class:"panel","aria-live":"polite"});this.right.append(e),{play:()=>this.play(e),how:()=>this.how(e),progress:()=>this.progress(e),settings:()=>this.settings(e),about:()=>this.about(e)}[t]()}play(t){const e={...this.data.prefs},i=()=>this.cb.prefsChanged({...e}),n=E("div",{class:"seg chips"}),s=()=>{ln(n);const l=(e.section==="BOTH"?["RW","MATH"]:[e.section]).flatMap(h=>Uu[h]);e.domains=e.domains.filter(h=>l.includes(h));const c=e.domains.length===0;n.append(E("button",{type:"button","aria-pressed":String(c),onclick:()=>{e.domains=[],i(),s()}},"All domains"));for(const h of l)n.append(E("button",{type:"button","aria-pressed":String(e.domains.includes(h)),onclick:()=>{e.domains=e.domains.includes(h)?e.domains.filter(u=>u!==h):[...e.domains,h],i(),s()}},Ll[h]))};s();const a=this.data.run;t.append(E("div",{class:"eyebrow"},"Escape mode"),E("h2",null,"Prepare your escape"),E("p",null,"Explore Blackridge, avoid the guards, and solve SAT challenges at ARC terminals to unlock the way out. Choose what you want to practise."),E("div",{class:"field"},E("div",{class:"label"},"Section"),rl([{value:"BOTH",label:"Both sections"},{value:"RW",label:"Reading & Writing"},{value:"MATH",label:"Math"}],e.section,o=>{e.section=o,i(),s()})),E("div",{class:"field"},E("div",{class:"label"},"Domains"),n),E("div",{class:"field"},E("div",{class:"label"},"Difficulty"),rl([{value:"mixed",label:"Mixed (rises as you go)"},{value:"easy",label:"Easy"},{value:"medium",label:"Medium"},{value:"hard",label:"Hard"}],e.difficulty,o=>{e.difficulty=o,i()})),a?E("p",{class:"save-note"},`Saved run found — ${a.flags.filter(o=>!o.startsWith("door_")&&!o.startsWith("got_")).length} systems breached, ${Js(a.elapsed)} elapsed, ${a.strikes}/3 strikes. Starting a new escape replaces it.`):"",E("div",{class:"actions"},a?E("button",{class:"btn primary",type:"button",onclick:()=>this.cb.continueGame()},"Continue escape"):null,E("button",{class:`btn${a?"":" primary"}`,type:"button",onclick:()=>this.cb.newGame({...e})},a?"New escape":"Begin escape")),E("h3",null,"Time Attack"),E("p",null,"Ten ARC challenges against the clock using the settings above. No guards — just you, the terminal and the timer."),this.data.timeAttack.bestTime!==null?E("p",{class:"dim",style:"font-size:0.85rem"},`Best: ${Js(this.data.timeAttack.bestTime)} · ${this.data.timeAttack.bestAccuracy}% accuracy`):"",E("div",{class:"actions",style:"margin-top:10px"},E("button",{class:"btn",type:"button",onclick:()=>this.cb.timeAttack({...e})},"Start Time Attack"),E("button",{class:"btn",type:"button",disabled:!0,title:"Planned for a future update"},"Endless Survival — coming soon")))}how(t){const e=i=>E("span",{class:"kbd"},i);t.append(E("div",{class:"eyebrow"},"Field manual"),E("h2",null,"How to play"),E("div",{class:"controls-grid"},E("div",null,e("W")," ",e("A")," ",e("S")," ",e("D")),E("div",null,"Move"),E("div",null,e("Mouse")),E("div",null,"Look around"),E("div",null,e("Shift")),E("div",null,"Sprint (uses stamina, loud)"),E("div",null,e("C")),E("div",null,"Crouch (quiet, harder to see)"),E("div",null,e("E")),E("div",null,"Interact: doors, items, notes, terminals, hiding spots"),E("div",null,e("F")),E("div",null,"Flashlight on/off (off = harder to spot)"),E("div",null,e("H")),E("div",null,"Show current objective hint"),E("div",null,e("M")),E("div",null,"Unfold the prison map (once you have found it)"),E("div",null,e("Esc")),E("div",null,"Pause")),E("h3",null,"Cameras"),E("p",null,"Ceiling cameras sweep the corridors. Their light is green while scanning, turns amber when they notice you and start tracking, and red when they raise the alarm. They need a clear view — walls and closed doors block them — and they spot you faster up close, standing or with your flashlight on."),E("h3",null,"The guards"),E("p",null,"Guards patrol set routes. They see you with line of sight — walls and solid doors block them, cell bars do not. The eye at the top of the screen fills as a guard notices you; when it turns red, run."),E("p",null,"They also hear you: sprinting, doors and prying things open carry through the halls. Crouching is nearly silent. Lockers and bunks hide you — but a guard who watched you hide, or who searches nearby, will check."),E("h3",null,"ARC terminals"),E("p",null,"Secure doors are controlled by ARC terminals that ask SAT questions. A correct answer authorizes access. A wrong answer sounds an alarm that draws guards, adds 30 seconds to your time and locks the terminal briefly — then you get a new question. Every answer comes with an explanation."),E("h3",null,"Strikes"),E("p",null,"Get caught three times and the escape is over. Your progress through the facility is kept after each capture."))}progress(t){const e=this.data.stats,i=zu(e.answers);if(t.append(E("div",{class:"eyebrow"},"Saved on this device"),E("h2",null,"Your progress")),t.append(E("div",{class:"stat-grid"},Or("Answered",String(i.total)),Or("Accuracy",i.total?`${i.accuracy}%`:"—"),Or("Avg. time",i.total?`${i.avgTimeSec}s`:"—"),Or("Escapes",String(e.escapes)))),e.bestEscapeTime!==null&&t.append(E("p",{class:"dim",style:"font-size:0.85rem"},`Fastest escape: ${Js(e.bestEscapeTime)}`)),!i.total){t.append(E("p",null,"Answer ARC terminal questions in Escape mode or Time Attack and your results by SAT domain will appear here."));return}t.append(E("h3",null,"By domain"));const n=Ou(e.answers),s=E("div",{class:"bars-list"});for(const a of n)s.append(E("div",{class:"bar-row"},E("span",null,a.label),E("span",{class:"num"},`${a.correct}/${a.answered} · ${a.accuracy}%`),E("div",{class:"track"},E("div",{class:`fill${a.accuracy<50?" low":a.accuracy>=80?" high":""}`,style:`width:${a.accuracy}%`}))));t.append(s),i.advice&&t.append(E("h3",null,"Recommendation"),E("p",null,i.advice))}settings(t){t.append(E("div",{class:"eyebrow"},"Configuration"),E("h2",null,"Settings"),Bu(this.data.settings,e=>{this.data.settings=e,this.cb.settingsChanged(e)},{onReset:()=>{confirm("Erase all saved progress, statistics and settings on this device?")&&this.cb.resetProgress()}}))}about(t){t.append(E("div",{class:"eyebrow"},"About"),E("h2",null,"LOCKDOWN"),E("p",null,"LOCKDOWN is an educational survival-horror escape game for SAT students. Blackridge Correctional Facility runs the fictional ARC program — Aptitude-Restricted Containment — which ties every secure door to a test terminal. To get out, you have to think your way out."),E("p",null,"All 60 questions in the bank are original SAT-style questions written for this game: 30 Reading & Writing and 30 Math across all eight SAT domains and three difficulty levels, including student-produced response questions. Every Math answer is independently verified by automated tests. They are not official College Board questions."),E("p",null,"All 3D models, textures and sounds are generated procedurally in the browser. No external art or audio assets are used."),E("p",{class:"dim",style:"font-size:0.82rem"},"SAT is a trademark registered by the College Board, which is not affiliated with, and does not endorse, this game."))}dispose(){this.el.remove()}}function Or(r,t){return E("div",{class:"stat"},E("div",{class:"k"},r),E("div",{class:"v"},t))}function bx(r,t,e){const i=()=>{window.removeEventListener("keydown",n,!0),s.remove(),e()},n=a=>{["Escape","KeyE","Enter","Space"].includes(a.code)&&(a.preventDefault(),a.stopPropagation(),i())},s=E("div",{class:"note-wrap",role:"dialog","aria-label":t.title,onclick:a=>{a.target===s&&i()}},E("div",{class:"note"},E("h3",null,t.title),E("div",{class:"body"},t.body),E("div",{class:"close"},"Press E or Esc to put it down")));return r.append(s),window.addEventListener("keydown",n,!0),i}function wx(r,t,e){const i=E("div",{class:"stack"}),n=E("div",{class:"overlay",role:"dialog","aria-label":"Paused"}),s=()=>{i.replaceChildren(E("button",{class:"btn primary",type:"button",onclick:e.resume},"Resume"),E("button",{class:"btn",type:"button",onclick:a},"Settings"),E("button",{class:"btn",type:"button",onclick:()=>{confirm("Restart the escape from your cell? Your current run will be lost.")&&e.restart()}},"Restart escape"),E("button",{class:"btn",type:"button",onclick:e.quit},"Save & quit to menu"))},a=()=>{i.replaceChildren(E("div",{class:"panel",style:"text-align:left;max-height:70vh"},Bu(t,o=>{t=o,e.settingsChanged(o)})),E("button",{class:"btn",type:"button",onclick:s},"Back"))};return s(),n.append(E("div",{class:"pause"},E("div",{class:"eyebrow"},"Game paused"),E("h2",null,"PAUSED"),i,E("p",{class:"dim",style:"font-size:0.8rem;margin-top:18px"},"Click Resume to recapture the mouse."))),r.append(n),n}function Sx(r,t){const e=a=>E("span",{class:"kbd"},a),i=()=>{window.removeEventListener("keydown",n,!0),s.remove(),t()},n=a=>{(a.code==="Enter"||a.code==="Space")&&(a.preventDefault(),i())},s=E("div",{class:"intro"},E("div",{class:"card"},E("span",{class:"eyebrow"},"Blackridge Correctional Facility · Cell C-01 · 03:12"),E("p",null,"The power surge woke you. Then the siren. Then nothing — no food, no voices, only the slow boots of the night guards walking the halls."),E("p",null,"The facility is in full lockdown. Every secure door answers to an ARC terminal: get its questions right and it opens. Get them wrong and it calls for the guards."),E("p",{style:"color:var(--offwhite)"},"Find a way out."),E("div",{class:"tips"},E("div",null,e("WASD")," move · ",e("Mouse")," look"),E("div",null,e("E")," interact"),E("div",null,e("C")," crouch · ",e("Shift")," sprint"),E("div",null,e("F")," flashlight · ",e("H")," hint"),E("div",null,e("M")," map (once you find one)")),E("button",{class:"btn primary",type:"button",onclick:i},"Wake up")));r.append(s),window.addEventListener("keydown",n,!0)}const eo=["A","B","C","D"];class Tx{constructor(t){this.parent=t}wrap=null;session=null;q=null;selected=-1;answered=!1;outcome=null;started=0;timerEl=null;tick=0;sprInput=null;keyHandler=t=>this.onKey(t);get isOpen(){return!!this.wrap}open(t){this.close(!0),this.session=t,this.wrap=E("div",{class:"terminal-wrap",role:"dialog","aria-modal":"true","aria-label":t.title}),this.parent.append(this.wrap),window.addEventListener("keydown",this.keyHandler,!0),this.tick=window.setInterval(()=>this.updateTimer(),250),this.next()}next(){!this.session||!this.wrap||(this.q=this.session.draw(),this.selected=-1,this.answered=!1,this.outcome=null,this.started=performance.now(),this.render())}render(){const t=this.session,e=this.q,i=this.wrap;ln(i);const n=E("div",{class:"pips","aria-label":`Authorization ${Math.min(t.progress()+1,t.needed)} of ${t.needed}`});for(let h=0;h<t.needed;h++){const u=t.progress();n.append(E("div",{class:`pip${h<u?" done":h===u&&!this.answered?" cur":""}`}))}const s=E("div",{class:"term-head"},E("div",{class:"left"},E("div",{class:"led"}),E("span",null,t.title)),E("div",{class:"left"},E("span",null,t.subtitle),n)),a=E("div",{class:"term-body"});if(a.append(E("div",{class:"term-meta"},E("span",{class:"tag"},ux[e.section]),E("span",{class:"tag"},Ll[e.domain]),E("span",{class:`tag ${e.difficulty}`},e.difficulty),E("span",{class:"tag"},e.type==="spr"?"Student-produced response":"Multiple choice"))),e.passage&&a.append(E("div",{class:"passage"},e.passage)),a.append(E("p",{class:"qprompt",id:"qprompt"},e.prompt)),e.type==="mcq"&&e.choices){const h=E("div",{class:"choices",role:"radiogroup","aria-labelledby":"qprompt"}),u=eo.indexOf(e.answer);e.choices.forEach((d,f)=>{let g="choice";this.answered?f===u?g+=" correct":f===this.selected&&(g+=" wrong"):f===this.selected&&(g+=" selected"),h.append(E("button",{class:g,type:"button",role:"radio","aria-checked":String(f===this.selected),disabled:this.answered,onclick:()=>this.select(f)},E("span",{class:"letter"},eo[f]),E("span",null,d)))}),a.append(h)}else{const h=E("input",{type:"text",inputmode:"decimal",autocomplete:"off",spellcheck:"false","aria-label":"Your answer",placeholder:"e.g. 12, 3/4, -2.5",disabled:this.answered});h.value=this.sprValue,h.addEventListener("input",()=>{this.sprValue=h.value,this.refreshSubmit()}),this.sprInput=h,a.append(E("div",{class:"spr"},h,E("span",{class:"help"},"Enter an integer, decimal or fraction."))),this.answered||setTimeout(()=>h.focus(),30)}if(this.answered&&this.outcome){const h=this.resultBlock();a.append(h),setTimeout(()=>h.scrollIntoView({behavior:"smooth",block:"nearest"}),60)}this.timerEl=E("span",{class:"timer"});const o=E("div",{class:"term-foot"}),l=E("div",{class:"keys"}),c=E("div",{class:"left",style:"display:flex;gap:10px"});this.answered?(l.append(E("span",null,E("span",{class:"kbd"},"Enter")," continue")),c.append(E("button",{class:"btn primary",type:"button",id:"contBtn",onclick:()=>this.continue()},this.continueLabel())),setTimeout(()=>i.querySelector("#contBtn")?.focus(),30)):(l.append(e.type==="mcq"?E("span",null,E("span",{class:"kbd"},"A–D")," / ",E("span",{class:"kbd"},"1–4")," select"):E("span",null,"Type your answer"),E("span",null,E("span",{class:"kbd"},"Enter")," submit"),E("span",null,E("span",{class:"kbd"},"Esc")," step away")),c.append(E("button",{class:"btn",type:"button",onclick:()=>this.close()},"Step away"),E("button",{class:"btn primary",type:"button",id:"submitBtn",onclick:()=>this.submit()},"Submit"))),o.append(E("div",{class:"keys"},l,this.timerEl),c),i.append(E("div",{class:"terminal"},s,a,o)),this.refreshSubmit(),this.updateTimer()}sprValue="";continueLabel(){const t=this.outcome;return t.finished?this.session?.finishLabel??"Continue":t.lockout&&!this.session?.continueAfterWrong?"Close terminal":"Next authorization"}resultBlock(){const t=this.q,e=this.outcome,i=this.lastCorrect,n=E("div",{class:`result ${i?"ok":"bad"}`,role:"status","aria-live":"polite"},E("div",{class:"verdict"},i?e.finished?"Access granted":"Authorization accepted":"Access denied"),E("div",{class:"answer"},i?"Correct. ":`Your answer: ${this.givenText()}. `,"Correct answer: ",E("b",null,Fu(t))),E("div",{class:"why"},E("span",{class:"lbl"},"Why"),t.explanation));return!i&&e.consequences?.length&&n.append(E("div",{class:"consequence"},...e.consequences.map(s=>E("span",null,`▲ ${s}`)))),n}lastCorrect=!1;lastGiven="";givenText(){return this.q.type==="mcq"?this.lastGiven?`${this.lastGiven}`:"—":this.lastGiven||"—"}select(t){this.answered||(this.selected=t,this.session?.sfx?.click(),this.render())}refreshSubmit(){const t=this.wrap?.querySelector("#submitBtn");!t||!this.q||(t.disabled=this.q.type==="mcq"?this.selected<0:!this.sprValue.trim())}submit(){if(this.answered||!this.q||!this.session)return;const t=this.q,e=t.type==="mcq"?this.selected>=0?eo[this.selected]:"":this.sprValue.trim();if(!e)return;const i=xx(t,e);this.lastCorrect=i,this.lastGiven=e,this.answered=!0;const n=performance.now()-this.started;this.outcome=this.session.onAnswer(t,i,n,e),i?this.session.sfx?.correct():this.session.sfx?.wrong(),this.render()}continue(){const t=this.outcome;t&&(this.sprValue="",t.finished||t.lockout&&!this.session?.continueAfterWrong?this.close():this.next())}updateTimer(){if(!this.timerEl||!this.q)return;if(this.answered){this.timerEl.textContent="";return}const t=Math.floor((performance.now()-this.started)/1e3);this.timerEl.textContent=`${t}s · est. ${this.q.estimatedTime}s`}onKey(t){if(!this.wrap)return;const e=t.key;if(e==="Escape"){t.preventDefault(),t.stopPropagation(),this.answered?this.continue():this.close();return}if(e==="Enter"){t.preventDefault(),t.stopPropagation(),this.answered?this.continue():this.submit();return}if(this.answered||this.q?.type!=="mcq")return;const n={a:0,b:1,c:2,d:3,1:0,2:1,3:2,4:3}[e.toLowerCase()];if(n!==void 0&&(t.preventDefault(),t.stopPropagation(),this.select(n)),e==="ArrowDown"||e==="ArrowUp"){t.preventDefault();const s=this.q.choices.length;this.select(((this.selected<0?-1:this.selected)+(e==="ArrowDown"?1:-1)+s)%s)}}close(t=!1){if(!this.wrap)return;const e=this.answered?null:this.q;window.removeEventListener("keydown",this.keyHandler,!0),window.clearInterval(this.tick),this.wrap.remove(),this.wrap=null,this.sprValue="";const i=this.session;this.session=null,this.q=null,t||i?.onClose(e)}}class Ex{el;constructor(t,e,i,n){const s=zu(e.answers),a={escaped:["You escaped","Blackridge is behind you."],caught:["Recaptured","The guards dragged you back for the last time."],quit:["Session summary","Your run is saved — you can continue from the main menu."],"time-attack":["Time Attack complete","Ten ARC challenges, against the clock."]},[o,l]=a[e.outcome],c=(f,g)=>E("div",{class:"callout"},E("div",{class:"k"},f),E("div",{class:"v"},g)),h=(f,g)=>E("div",{class:"stat"},E("div",{class:"k"},f),E("div",{class:"v"},g)),u=E("div",{class:"review"});for(const f of e.answers){const g=Nu.find(v=>v.id===f.questionId);g&&u.append(E("details",null,E("summary",null,E("span",{class:"mark",style:`color:${f.correct?"var(--good)":"var(--red)"}`},f.correct?"✓":"✗"),E("span",null,`${g.prompt.length>90?g.prompt.slice(0,88)+"…":g.prompt}`)),E("div",{class:"exp"},E("b",null,`Answer: ${Fu(g)}. `),g.explanation)))}const d=E("div",{class:`results${e.outcome==="caught"?" failed":""}`,role:"dialog","aria-label":o},E("div",{class:"eyebrow"},e.outcome==="time-attack"?"Time Attack":"Escape report"),E("h2",null,o),E("p",{class:"headline"},`${l} ${s.headline}`),E("div",{class:"stat-grid"},h("Questions",String(s.total)),h("Correct",String(s.correct)),h("Accuracy",s.total?`${s.accuracy}%`:"—"),h("Time",Js(e.timeSec)),h("Avg. answer",s.total?`${s.avgTimeSec}s`:"—"),e.outcome==="time-attack"?null:h("Objectives",`${e.objectivesDone}/${e.objectivesTotal}`)),e.bestNote?E("p",{class:"save-note"},e.bestNote):null,E("div",{class:"cols"},E("div",null,c("Strongest domain",s.strongest?`${s.strongest.label} · ${s.strongest.accuracy}%`:"—"),c("Needs improvement",s.weakest.length?s.weakest.map(f=>`${f.label} (${f.accuracy}%)`).join(", "):"Nothing flagged this session")),E("div",null,E("div",{class:"eyebrow",style:"margin-bottom:8px"},"Summary"),E("p",{class:"advice"},s.advice||"Answer a few ARC challenges to get personalised advice."),e.outcome!=="time-attack"?E("p",{class:"dim",style:"font-size:0.85rem"},`Strikes used: ${e.strikes}/3.`):null)),e.answers.length?E("div",{class:"eyebrow",style:"margin-top:20px"},"Review your answers"):null,u,E("div",{class:"actions",style:"display:flex;gap:10px;margin-top:22px;flex-wrap:wrap"},E("button",{class:"btn primary",type:"button",onclick:n},e.outcome==="time-attack"?"Try again":e.outcome==="quit"?"Resume escape":"New escape"),E("button",{class:"btn",type:"button",onclick:i},"Main menu")));this.el=E("div",{class:"overlay"},d),t.append(this.el)}dispose(){this.el.remove()}}function rn(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,e}function Os(r,t,e=5,i=4){const n=$e(t),s=new Float32Array(r*r);let a=1,o=0;for(let l=0;l<e;l++){const c=i<<l,h=new Float32Array(c*c).map(()=>n());for(let u=0;u<r;u++){const d=u/r*c,f=Math.floor(d),g=d-f,v=g*g*(3-2*g),m=(f+1)%c;for(let p=0;p<r;p++){const x=p/r*c,_=Math.floor(x),y=x-_,P=y*y*(3-2*y),C=(_+1)%c,A=h[f*c+_],L=h[f*c+C],w=h[m*c+_],M=h[m*c+C];s[u*r+p]+=a*((A*(1-P)+L*P)*(1-v)+(w*(1-P)+M*P)*v)}}o+=a,a*=.5}for(let l=0;l<s.length;l++)s[l]/=o;return s}function bi(r,t=!0,e=!0){const i=new Pn(r);return t&&(i.wrapS=i.wrapT=un),i.anisotropy=4,e&&(i.colorSpace=Le),i.needsUpdate=!0,i}function as(r,t,e,i,n,s=0,a=1){const o=r.createImageData(t,t),l=$e(a);for(let c=0;c<t*t;c++){let h=(e[c]-.5)*n;s&&l()<s&&(h-=.25*l()),o.data[c*4]=ia(i[0]*(1+h)),o.data[c*4+1]=ia(i[1]*(1+h)),o.data[c*4+2]=ia(i[2]*(1+h)),o.data[c*4+3]=255}r.putImageData(o,0,0)}const ia=r=>Math.max(0,Math.min(255,r));function zs(r,t,e=1){const i=rn(t,t),n=i.getContext("2d"),s=n.createImageData(t,t);for(let a=0;a<t*t;a++){const o=ia(128+(r[a]-.5)*255*e);s.data[a*4]=s.data[a*4+1]=s.data[a*4+2]=o,s.data[a*4+3]=255}return n.putImageData(s,0,0),i}class Ax{cache=new Map;size;constructor(t){this.size=t==="low"?256:512}memo(t,e){let i=this.cache.get(t);return i||(i=e(),this.cache.set(t,i)),i}concrete(t,e,i){return this.memo(`concrete-${t}`,()=>{const n=this.size,s=Os(n,i,6,4),a=rn(n,n),o=a.getContext("2d");as(o,n,s,e,.55,.004,i);const l=$e(i+7);for(let c=0;c<10;c++){const h=o.createRadialGradient(l()*n,l()*n,0,l()*n,l()*n,n*(.1+l()*.25));h.addColorStop(0,`rgba(20,18,15,${.05+l()*.12})`),h.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=h,o.fillRect(0,0,n,n)}o.strokeStyle="rgba(15,15,15,0.35)";for(let c=0;c<5;c++){o.lineWidth=.6+l(),o.beginPath();let h=l()*n,u=l()*n;o.moveTo(h,u);for(let d=0;d<8;d++)h+=(l()-.5)*n*.12,u+=(l()-.3)*n*.1,o.lineTo(h,u);o.stroke()}return{map:bi(a),bump:bi(zs(s,n,1.4),!0,!1)}})}wall(t,e,i,n,s,a=!1){return this.memo(`wall-${t}`,()=>{const o=this.size,l=Os(o,s,6,4),c=rn(o,o),h=c.getContext("2d");as(h,o,l,i,.45,.003,s);const u=Math.round(o*(1-1.2/3.2)),d=rn(o,o),f=d.getContext("2d");if(as(f,o,l,e,.3,.002,s+3),h.drawImage(d,0,u,o,o-u,0,u,o,o-u),n&&(h.fillStyle=`rgb(${n.join(",")})`,h.fillRect(0,u-o*.012,o,o*.024)),a){const p=o*.05,x=o-p;h.save(),h.beginPath(),h.rect(0,x,o,p),h.clip(),h.fillStyle="#c9971a",h.fillRect(0,x,o,p),h.fillStyle="#1b1b1b";for(let _=-p;_<o+p;_+=p*1.6)h.beginPath(),h.moveTo(_,o),h.lineTo(_+p*.8,o),h.lineTo(_+p*1.6,x),h.lineTo(_+p*.8,x),h.fill();h.restore()}const g=h.createLinearGradient(0,o*.8,0,o);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(1,"rgba(10,10,8,0.45)"),h.fillStyle=g,h.fillRect(0,o*.8,o,o*.2);const v=$e(s+11);for(let p=0;p<14;p++){const x=v()*o,_=o*(.05+v()*.35),y=h.createLinearGradient(0,0,0,_);y.addColorStop(0,`rgba(40,30,20,${.12+v()*.2})`),y.addColorStop(1,"rgba(40,30,20,0)"),h.fillStyle=y,h.fillRect(x,0,1+v()*3,_)}return{map:bi(c),bump:bi(zs(l,o,1),!0,!1)}})}floorTiles(t,e,i,n){return this.memo(`tiles-${t}`,()=>{const s=this.size,a=Os(s,n,5,8),o=rn(s,s),l=o.getContext("2d");as(l,s,a,e,.35,.002,n);const c=4,h=s/c,u=$e(n);for(let g=0;g<c;g++)for(let v=0;v<c;v++)(v+g)%2===0&&(l.fillStyle=`rgba(${i.join(",")},${.55+u()*.2})`,l.fillRect(v*h,g*h,h,h)),l.fillStyle=`rgba(0,0,0,${u()*.08})`,l.fillRect(v*h,g*h,h,h);l.strokeStyle="rgba(20,20,20,0.55)",l.lineWidth=Math.max(1,s/256);for(let g=0;g<=c;g++)l.beginPath(),l.moveTo(g*h,0),l.lineTo(g*h,s),l.stroke(),l.beginPath(),l.moveTo(0,g*h),l.lineTo(s,g*h),l.stroke();const d=zs(a,s,.6),f=d.getContext("2d");f.strokeStyle="#000",f.lineWidth=Math.max(2,s/128);for(let g=0;g<=c;g++)f.beginPath(),f.moveTo(g*h,0),f.lineTo(g*h,s),f.stroke(),f.beginPath(),f.moveTo(0,g*h),f.lineTo(s,g*h),f.stroke();return{map:bi(o),bump:bi(d,!0,!1)}})}metalPlate(t,e,i,n=!0){return this.memo(`metal-${t}`,()=>{const s=this.size,a=Os(s,i,5,6),o=rn(s,s),l=o.getContext("2d");as(l,s,a,e,.4,0,i);const c=zs(a,s,.3),h=c.getContext("2d");if(n){const d=s/16;for(let f=0;f<16;f++)for(let g=0;g<16;g++){const v=g*d+d/2+f%2*d/2,m=f*d+d/2,p=(g+f)%2?.6:-.6;for(const[x,_]of[[l,"rgba(255,255,255,0.10)"],[h,"#fff"]])x.save(),x.translate(v,m),x.rotate(p),x.fillStyle=_,x.fillRect(-d*.32,-d*.06,d*.64,d*.12),x.restore()}}const u=$e(i+5);for(let d=0;d<12;d++){const f=u()*s,g=u()*s,v=s*(.03+u()*.12),m=l.createRadialGradient(f,g,0,f,g,v);m.addColorStop(0,`rgba(110,55,25,${.25+u()*.3})`),m.addColorStop(1,"rgba(110,55,25,0)"),l.fillStyle=m,l.fillRect(f-v,g-v,v*2,v*2)}return l.strokeStyle="rgba(0,0,0,0.5)",l.lineWidth=2,l.strokeRect(1,1,s-2,s-2),{map:bi(o),bump:bi(c,!0,!1)}})}ceiling(t){return this.memo("ceiling",()=>{const e=this.size,i=Os(e,t,5,4),n=rn(e,e),s=n.getContext("2d");as(s,e,i,[92,94,96],.4,.004,t),s.strokeStyle="rgba(20,20,20,0.5)",s.lineWidth=2;const a=2;for(let o=0;o<=a;o++)s.beginPath(),s.moveTo(o*e/a,0),s.lineTo(o*e/a,e),s.stroke(),s.beginPath(),s.moveTo(0,o*e/a),s.lineTo(e,o*e/a),s.stroke();return{map:bi(n),bump:bi(zs(i,e,.8),!0,!1)}})}dispose(){for(const t of this.cache.values())t.map.dispose(),t.bump.dispose();this.cache.clear()}}function ol(r,t,e){const i=rn(r,t),n=i.getContext("2d");e(n,r,t);const s=new Pn(i);return s.colorSpace=Le,s.anisotropy=4,s}function Hu(r="255,240,210"){return ol(64,64,t=>{const e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,`rgba(${r},1)`),e.addColorStop(.25,`rgba(${r},0.45)`),e.addColorStop(1,`rgba(${r},0)`),t.fillStyle=e,t.fillRect(0,0,64,64)})}const hh={cell:8,swing:9,gate:14,blast:22};class zr{constructor(t,e,i){this.def=t,this.id=t.id,this.axis=t.axis,this.seeThrough=t.kind==="cell"||t.kind==="gate",this.locked=!!t.lock;for(let o=0;o<t.span;o++)this.tiles.push(t.axis==="x"?[t.x+o,t.y]:[t.x,t.y+o]);i.registerDoor(this,this.tiles);const n=t.axis==="x"?t.x+t.span/2:t.x+.5,s=t.axis==="z"?t.y+t.span/2:t.y+.5;this.center={x:n,z:s},this.root.position.set(n,0,s),this.root.rotation.y=t.axis==="x"?0:-Math.PI/2,this.root.add(this.panel),this.build(e),this.hitbox=new Tt(new ot(t.span,2.4,.5),new de({visible:!1})),this.hitbox.position.y=1.2,this.root.add(this.hitbox),this.ledOn=new de({color:5111688}),this.ledOff=new de({color:16722458}),this.led=new Tt(new ot(.05,.05,.03),this.ledOff),this.led.position.set(t.span/2+.12,1.45,.52),t.kind!=="cell"&&this.root.add(this.led);const a=this.led.clone();a.position.z=-.52,t.kind!=="cell"&&this.root.add(a),this.ledMeshes=[this.led,a],t.open&&(this.locked=!1,this.openAmount=this.target=1),this.applyPose(),this.refreshLed()}id;axis;seeThrough;root=new pe;hitbox;tiles=[];center;maxDistance=2.6;openAmount=0;target=0;locked;everOpened=!1;panel=new pe;panel2=null;led;ledOn;ledOff;ledMeshes=[];build(t){const e=t.m,i=this.def.kind,n=this.def.span,s=(a,o,l,c,h,u)=>{const d=new Tt(o,l);return d.position.set(c,h,u),d.castShadow=!0,a.add(d),d};if(i==="cell"||i==="gate"){const a=i==="cell"?2.22:2.7,o=i==="cell"?.1:0,l=new ve(.02,.02,a,6),c=Math.round(n*8);for(let d=0;d<c;d++)s(this.panel,l,e.bars,-n/2+(d+.5)*(n/c),a/2,o);const h=new ot(n,.07,.07);for(const d of[.06,a*.45,a-.04])s(this.panel,h,e.steelDark,0,d,o);const u=new ot(.07,a,.07);s(this.panel,u,e.steelDark,-n/2+.035,a/2,o),s(this.panel,u,e.steelDark,n/2-.035,a/2,o),s(this.panel,new ot(.16,.25,.12),e.steel,n/2-.14,1.05,o)}else if(i==="swing"){this.panel.position.x=-n/2;const a=n-.06;s(this.panel,new ot(a,2.22,.06),e.navyPaint,a/2+.03,1.11,0),s(this.panel,new ot(.28,.4,.07),e.glass,a/2+.03,1.65,0),s(this.panel,new ot(.32,.44,.075),e.steelDark,a/2+.03,1.65,0).scale.set(1,1,.5),s(this.panel,new ot(.14,.03,.14),e.steel,a-.1,1,0),s(this.panel,new ot(a,.12,.07),e.steelDark,a/2+.03,.08,0),s(this.panel,new ot(.08,.06,.12),e.steel,a-.1,.92,.05)}else{this.panel2=new pe,this.root.add(this.panel2);for(const[a,o]of[[this.panel,-1],[this.panel2,1]]){const l=n/2;s(a,new ot(l,2.7,.28),e.steelDark,o*l/2,1.35,0);for(let c=0;c<5;c++){const h=s(a,new ot(.16,l*1.3,.29),c%2?e.black:e.hazard,o*l/2+(c-2)*.22,.4,0);h.rotation.z=.7*o,h.scale.set(1,.35,1)}s(a,new ot(l*.7,.5,.3),e.steel,o*l/2,1.6,0)}}}isOpen(){return this.openAmount>.75}isLocked(){return this.locked}get isSealed(){return this.def.lock?.type==="sealed"}unlock(){this.isSealed||(this.locked=!1,this.refreshLed())}open(t,e){this.target===1||this.locked||(this.target=1,e&&t&&(this.everOpened=!0,t.flags.set(`door_${this.id}`)),t&&(t.audio.door(this.def.kind,this.center,!0),t.noise.emit(this.center.x,this.center.z,hh[this.def.kind],"door")))}close(t){this.target!==0&&(this.target=0,t&&(t.audio.door(this.def.kind,this.center,!1),t.noise.emit(this.center.x,this.center.z,hh[this.def.kind]*.8,"door")))}setState(t,e){e&&this.unlock(),this.openAmount=this.target=t?1:0,this.applyPose()}reset(){this.locked=!!this.def.lock,this.everOpened=!1,this.openAmount=this.target=this.def.open?1:0,this.def.open&&(this.locked=!1),this.applyPose(),this.refreshLed()}get targetOpen(){return this.target===1}update(t){if(this.openAmount===this.target)return;const e=this.def.kind==="blast"?.6:this.def.kind==="gate"?.75:this.def.kind==="cell"?1.3:1.8;this.openAmount+=Math.sign(this.target-this.openAmount)*Math.min(Math.abs(this.target-this.openAmount),t*e),this.applyPose()}applyPose(){const t=this.openAmount,e=t*t*(3-2*t),i=this.def.span;switch(this.def.kind){case"cell":this.panel.position.x=e*.92;break;case"gate":this.panel.position.x=e*i*.95;break;case"swing":this.panel.rotation.y=e*1.75;break;case"blast":this.panel.position.x=-e*i*.48,this.panel2&&(this.panel2.position.x=e*i*.48);break}}refreshLed(){for(const t of this.ledMeshes)t.material=this.locked?this.ledOff:this.ledOn}prompt(t){const e=this.def.name;if(this.isSealed)return{text:`${e} — sealed`,actionable:!1};if(this.locked){const i=this.def.lock;if(i.type==="item"){const n=_s[i.item];return t.inventory.has(i.item)?{text:`Unlock ${e}`,detail:`Use ${n.name}`,actionable:!0}:{text:`${e} — locked`,detail:i.item==="access_card"?"Keycard reader. Requires a security access card.":"Requires a key.",actionable:!1}}if(i.type==="terminal")return{text:`${e} — locked`,detail:"Controlled by an ARC terminal.",actionable:!1};if(i.type==="flag")return{text:`${e} — magnetic lock engaged`,detail:"Released from Electrical Control.",actionable:!1}}return this.target===1?this.def.kind==="blast"?null:{text:`Close ${e}`,actionable:!0}:{text:`Open ${e}`,actionable:!0}}interact(t){if(!this.isSealed){if(this.locked){const e=this.def.lock;e.type==="item"&&t.inventory.has(e.item)?(this.unlock(),t.audio.beep(e.item==="access_card"?1500:700,.12,.15),t.toast(e.item==="access_card"?"Access granted":`Unlocked with ${_s[e.item].name}`,"good"),e.consume&&t.inventory.remove(e.item),this.open(t,!0)):t.audio.beep(220,.15,.1);return}if(this.target===1){if(this.tiles.some(([e,i])=>t.tileOccupied(e,i))){t.toast("Something is in the way","warn");return}this.close(t)}else this.open(t,!0)}}}const Cx=new de({visible:!1});function Ms(r,t,e){return new Tt(new ot(r,t,e),Cx)}class Rx{constructor(t,e){this.def=t,this.id=t.id,this.canvas.width=320,this.canvas.height=200,this.tex=new Pn(this.canvas),this.tex.colorSpace=Le;const i=e.m,n=new de({map:this.tex,toneMapped:!1});this.root.position.set(t.x,0,t.z),this.root.rotation.y=t.yaw;const s=(o,l,c,h,u,d=0)=>{const f=new Tt(o,l);return f.position.set(c,h,u),f.rotation.x=d,this.root.add(f),f},a=t.y;t.mount==="stand"?(s(new ot(.12,a-.1,.12),i.steelDark,0,(a-.1)/2,-.05),s(new ot(.4,.05,.4),i.steelDark,0,.025,-.05),s(new ot(.56,.42,.12),i.navyPaint,0,a,0,-.35),this.screen=s(new Ke(.46,.29),n,0,a+.012,.064,-.35),s(new ot(.5,.04,.22),i.plastic,0,a-.25,.12,.2)):t.mount==="wall"?(s(new ot(.06,2,.06),i.steelDark,0,1,-.1),s(new ot(.4,.32,.1),i.navyPaint,0,a,0),this.screen=s(new Ke(.33,.21),n,0,a+.02,.052),s(new ot(.3,.05,.06),i.plastic,0,a-.13,.05)):(s(new ot(.8,.5,.08),i.steelDark,0,a+.18,-.12,-.25),this.screen=s(new Ke(.72,.43),n,0,a+.19,-.075,-.25)),this.hitbox=Ms(t.mount==="console"?.9:.6,.6,.4),this.hitbox.position.set(0,a,.05),this.root.add(this.hitbox),this.redraw(!0)}id;root=new pe;hitbox;maxDistance=2.4;progress=0;solved=!1;lockoutUntil=0;canvas=document.createElement("canvas");tex;screen;lastDrawn="";time=0;get world(){return{x:this.def.x,z:this.def.z}}state(t,e){return this.solved?"granted":this.def.requiresFlag&&!t.has(this.def.requiresFlag)?"nopower":e<this.lockoutUntil?"lockout":"locked"}currentState="locked";update(t,e,i){this.time+=t,this.currentState=this.state(e,i),this.redraw()}redraw(t=!1){const e=this.currentState,i=Math.floor(this.time*2)%2,n=Math.max(0,Math.ceil(this.lockoutUntil-performance.now()/1e3)),s=`${e}-${i}-${this.progress}-${n}`;if(!t&&s===this.lastDrawn)return;this.lastDrawn=s;const a=this.canvas.getContext("2d"),o=this.canvas.width,l=this.canvas.height,h={locked:"#ffb340",nopower:"#3a3f46",lockout:"#ff3b2f",granted:"#7fe0a8"}[e];if(a.fillStyle=e==="nopower"?"#050607":"#081014",a.fillRect(0,0,o,l),e==="nopower"){a.fillStyle=i?"#2a1d1d":"#120c0c",a.font='600 20px "IBM Plex Mono", monospace',a.textAlign="center",a.fillText("NO POWER",o/2,l/2+8),this.tex.needsUpdate=!0;return}a.fillStyle="rgba(255,255,255,0.03)";for(let d=0;d<l;d+=4)a.fillRect(0,d,o,2);a.strokeStyle=h,a.lineWidth=3,a.strokeRect(8,8,o-16,l-16),a.fillStyle=h,a.textAlign="center",a.font='700 15px "IBM Plex Mono", monospace',a.fillText("ARC // APTITUDE-RESTRICTED",o/2,34),a.font='700 30px "Oswald", "IBM Plex Mono", sans-serif';const u=e==="granted"?"ACCESS GRANTED":e==="lockout"?`LOCKOUT ${n}s`:"LOCKED";(e!=="locked"||i)&&a.fillText(u,o/2,92),a.font='500 14px "IBM Plex Mono", monospace',a.fillText(e==="granted"?"DOOR RELEASED":`AUTHORIZATIONS ${this.progress}/${this.def.questions}`,o/2,132),e==="locked"&&a.fillText("[ PRESS E TO BEGIN ]",o/2,166),this.tex.needsUpdate=!0}prompt(t){const e=this.state(t.flags,performance.now()/1e3);if(e==="granted")return{text:`${this.def.name}`,detail:"Access granted",actionable:!1};if(e==="nopower")return{text:`${this.def.name} — no power`,detail:this.def.requiresFlagHint,actionable:!1};if(e==="lockout")return{text:`${this.def.name} — security lockout`,detail:`Try again in ${Math.ceil(this.lockoutUntil-performance.now()/1e3)} s`,actionable:!1};const i=this.def.questions;return{text:`Use ${this.def.name}`,detail:i>1?`${i-this.progress} authorization${i-this.progress>1?"s":""} required`:"Answer to unlock",actionable:!0}}interact(t){this.state(t.flags,performance.now()/1e3)==="locked"&&(t.audio.beep(1250,.06),t.openTerminal(this))}reset(){this.progress=0,this.solved=!1,this.lockoutUntil=0,this.redraw(!0)}dispose(){this.tex.dispose()}}class Px{constructor(t,e,i){this.def=t,this.id=`item_${t.item}`;const n=e.m,s=this.root;s.position.set(t.x,t.y,t.z);const a=(l,c,h=0,u=0,d=0,f=0,g=0,v=0)=>{const m=new Tt(l,c);return m.position.set(h,u,d),m.rotation.set(f,g,v),s.add(m),m},o=new Ye({color:13148746,metalness:.9,roughness:.3});switch(t.item){case"storage_key":a(new er(.03,.008,6,14),o,-.05,.008,0,Math.PI/2),a(new ot(.08,.008,.012),o,.015,.008,0),a(new ot(.012,.008,.022),o,.045,.008,.012),a(new ot(.06,.004,.035),n.paper,-.11,.004,.02,0,.4);break;case"fuse":a(new ve(.018,.018,.09,12),n.porcelain,0,.018,0,0,0,Math.PI/2),a(new ve(.02,.02,.018,12),n.steel,-.05,.018,0,0,0,Math.PI/2),a(new ve(.02,.02,.018,12),n.steel,.05,.018,0,0,0,Math.PI/2);break;case"screwdriver":a(new ve(.016,.018,.11,8),n.red,-.06,.017,0,0,0,Math.PI/2),a(new ve(.004,.004,.14,6),n.steel,.065,.017,0,0,0,Math.PI/2);break;case"prison_map":{const l=new Ye({color:13812378,roughness:.92});a(new ot(.105,.003,.15),l,-.051,.006,0,0,0,.07),a(new ot(.105,.003,.15),l,.051,.006,0,0,0,-.07),a(new ot(.06,.0035,.004),new de({color:8002068}),-.05,.0095,.03,0,.3,.07),a(new ve(.0035,.0035,.13,6),new Ye({color:12095530,roughness:.6}),.02,.004,.1,0,0,Math.PI/2).rotation.y=.5;break}case"access_card":a(new ot(.085,.003,.054),new Ye({color:15197144,roughness:.4}),0,.002,0),a(new ot(.085,.004,.012),n.navyPaint,0,.003,-.015),a(new ot(.02,.004,.024),o,.025,.003,.01);break}this.glint=new uu(new wl({map:i,color:16773832,transparent:!0,blending:qi,depthWrite:!1,opacity:0})),this.glint.scale.setScalar(.18),this.glint.position.y=.03,s.add(this.glint),this.hitbox=Ms(.3,.15,.3),this.hitbox.position.y=.05,s.add(this.hitbox)}id;root=new pe;hitbox;maxDistance=2.2;taken=!1;glint;t=Math.random()*10;visibleFor(t){return!this.taken&&(!this.def.requiresFlag||t.has(this.def.requiresFlag))}update(t,e){this.t+=t,this.root.visible=this.visibleFor(e);const i=this.t%3.2;this.glint.material.opacity=i<.5?Math.sin(i/.5*Math.PI)*.8:0}prompt(t){return this.visibleFor(t.flags)?{text:`Pick up ${_s[this.def.item].name}`,actionable:!0}:null}interact(t){this.visibleFor(t.flags)&&(this.taken=!0,this.root.visible=!1,t.inventory.add(this.def.item),t.flags.set(`got_${this.def.item}`),t.noise.emit(this.def.x,this.def.z,2.5,"item"),this.def.item==="prison_map"?(t.audio.paper(!0),t.toast("Prison Map acquired — press M to unfold it","item",4500)):(t.audio.pickup(),t.toast(`Picked up: ${_s[this.def.item].name}`,"item")))}reset(){this.taken=!1}}class Dx{constructor(t,e){this.def=t,this.id=t.id;const i=t.y>1.2,n=new Tt(new Ke(.21,.28),e.m.paper);if(i){this.root.position.set(t.x,t.y,t.z),this.root.rotation.y=t.yaw;const a=new Tt(new ot(.25,.34,.015),e.m.cardboard);a.position.z=.008,n.position.z=.017,this.root.add(a,n),this.hitbox=Ms(.3,.4,.1)}else this.root.position.set(t.x,t.y+.003,t.z),this.root.rotation.y=t.yaw,n.rotation.x=-Math.PI/2,this.root.add(n),this.hitbox=Ms(.3,.1,.35);const s=new Tt(new Ke(.15,.18),new de({map:Lx(),transparent:!0,depthWrite:!1}));s.position.copy(n.position),s.rotation.copy(n.rotation),i?s.position.z+=.001:s.position.y+=.001,this.root.add(s),this.root.add(this.hitbox)}id;root=new pe;hitbox;maxDistance=2.2;read=!1;prompt(){return{text:`Read: ${this.def.title}`,actionable:!0}}interact(t){this.read=!0,t.audio.keyClick(),t.readNote(this.def)}}let Br=null;function Lx(){if(Br)return Br;const r=document.createElement("canvas");r.width=64,r.height=80;const t=r.getContext("2d");t.strokeStyle="rgba(30,30,40,0.65)",t.lineWidth=1.2;for(let e=6;e<78;e+=6)t.beginPath(),t.moveTo(2,e),t.lineTo(10+Math.random()*50,e+(Math.random()-.5)),t.stroke();return Br=new Pn(r),Br}class Ix{id="evidence_cabinet";root=new pe;hitbox;maxDistance=2.3;doorL=new pe;doorR=new pe;openT=0;constructor(t,e,i,n){const s=t.m;this.root.position.set(e,0,i),this.root.rotation.y=n;const a=(u,d,f,g,v,m)=>{const p=new Tt(d,f);return p.position.set(g,v,m),u.add(p),p},o=.8,l=1.8,c=.5;a(this.root,new ot(o,l,.03),s.navyPaint,0,l/2,-c/2+.015),a(this.root,new ot(.03,l,c),s.navyPaint,-o/2+.015,l/2,0),a(this.root,new ot(.03,l,c),s.navyPaint,o/2-.015,l/2,0),a(this.root,new ot(o,.03,c),s.navyPaint,0,l,0),a(this.root,new ot(o,.05,c),s.navyPaint,0,.025,0);for(const u of[.55,1,1.42])a(this.root,new ot(o-.06,.02,c-.04),s.steel,0,u,0);a(this.root,new ot(.22,.16,.25),s.cardboard,-.2,.64,0),a(this.root,new ot(.18,.25,.2),s.cardboard,.22,1.14,-.05),this.doorL.position.set(-o/2,0,c/2),this.doorR.position.set(o/2,0,c/2),a(this.doorL,new ot(o/2-.01,l-.06,.025),s.navyPaint,o/4,l/2,0),a(this.doorR,new ot(o/2-.01,l-.06,.025),s.navyPaint,-o/4,l/2,0),a(this.doorL,new ot(.02,.15,.03),s.steel,o/2-.05,1,.02),a(this.doorR,new ot(.06,.06,.03),s.steelDark,-o/2+.05,1,.02);const h=a(this.doorL,new Ke(.2,.08),s.paper,o/4,1.5,.014);h.rotation.y=0,this.root.add(this.doorL,this.doorR),this.hitbox=Ms(o,l,.2),this.hitbox.position.set(0,l/2,c/2),this.root.add(this.hitbox)}get isOpen(){return this.openT>0}update(t,e){const i=e.has("cabinet_open")?1:0;this.openT+=Math.sign(i-this.openT)*Math.min(Math.abs(i-this.openT),t*2);const n=this.openT*this.openT*(3-2*this.openT);this.doorL.rotation.y=-n*1.9,this.doorR.rotation.y=n*1.9}prompt(t){return t.flags.has("cabinet_open")?null:t.inventory.has("screwdriver")?{text:"Pry open the evidence cabinet",detail:"Use Screwdriver (noisy)",actionable:!0}:{text:"Evidence cabinet — locked",detail:"The key is missing. Something could pry it open.",actionable:!1}}interact(t){if(t.flags.has("cabinet_open")||!t.inventory.has("screwdriver"))return;t.flags.set("cabinet_open");const e=this.root.position;t.audio.pry({x:e.x,z:e.z}),t.noise.emit(e.x,e.z,11,"pry"),t.toast("The cabinet lock gives way","info")}}class kx{id="breaker_panel";root=new pe;hitbox;maxDistance=2.3;fuseMesh;lamp;lampOn;lampOff;constructor(t,e,i,n,s){const a=t.m;this.root.position.set(e,i,n),this.root.rotation.y=s;const o=(c,h,u,d,f,g=0)=>{const v=new Tt(c,h);return v.position.set(u,d,f),v.rotation.z=g,this.root.add(v),v};o(new ot(.6,.8,.16),a.steel,0,0,.08),o(new ot(.52,.72,.02),a.black,0,0,.16);const l=o(new ot(.03,.78,.5),a.steel,-.31,0,.41);l.rotation.y=0,o(new ot(.4,.06,.01),a.hazard,0,.3,.17);for(let c=0;c<3;c++)o(new ot(.1,.12,.05),a.plasticLight,-.15+c*.15,.08,.19),c<2&&o(new ve(.016,.016,.08,10),a.porcelain,-.15+c*.15,.08,.22,Math.PI/2);this.fuseMesh=o(new ve(.016,.016,.08,10),a.porcelain,.15,.08,.22,Math.PI/2);for(let c=0;c<6;c++)o(new ot(.05,.08,.03),a.black,-.2+c*.08,-.18,.18);this.lampOn=new de({color:5111688}),this.lampOff=new de({color:4198416}),this.lamp=o(new ii(.025,8,6),this.lampOff,.2,.3,.19),this.hitbox=Ms(.65,.85,.3),this.hitbox.position.z=.15,this.root.add(this.hitbox)}update(t){const e=t.has("power");this.fuseMesh.visible=e,this.lamp.material=e?this.lampOn:this.lampOff}prompt(t){return t.flags.has("power")?{text:"Breaker panel B",detail:"Checkpoint circuit: ONLINE",actionable:!1}:t.inventory.has("fuse")?{text:"Insert fuse into slot 3",detail:"Restores the Checkpoint 02 circuit",actionable:!0}:{text:"Breaker panel B — slot 3 is empty",detail:"Needs a 30A fuse.",actionable:!1}}interact(t){if(t.flags.has("power")||!t.inventory.has("fuse"))return;t.inventory.remove("fuse"),t.flags.set("power");const e=this.root.position;t.audio.powerUp({x:e.x,z:e.z}),t.noise.emit(e.x,e.z,8,"machine"),t.toast("Power restored to Checkpoint 02","good")}}class Ux{constructor(t,e){this.def=t,this.id=t.id;const i=Math.sin(t.yaw),n=Math.cos(t.yaw);this.root.position.set(t.x,0,t.z),this.root.rotation.y=t.yaw;const s=e.m;if(t.kind==="locker"){const c=(y,P,C,A,L,w)=>{const M=new Tt(P,C);return M.position.set(A,L,w),y.add(M),M};c(this.root,new ot(.62,1.95,.03),s.navyPaint,0,1.95/2,-.58/2),c(this.root,new ot(.03,1.95,.58),s.navyPaint,-.62/2,1.95/2,0),c(this.root,new ot(.03,1.95,.58),s.navyPaint,.62/2,1.95/2,0),c(this.root,new ot(.62,.03,.58),s.navyPaint,0,1.95,0),c(this.root,new ot(.62,.05,.58),s.navyPaint,0,.025,0),c(this.root,new ot(.62-.04,.02,.58*.55),s.navyPaint,0,1.84,-.58*.2),c(this.root,new ot(.02,.06,.05),s.steel,0,1.7,-.58/2+.04),this.door=new pe,this.door.position.set(-.62/2,0,.58/2-.0125);const h=.62-.02,u=.025,d=1.5,f=1.7,g=.15;c(this.door,new ot(h,d-.02,u),s.navyPaint,.01+h/2,.02+(d-.02)/2,0),c(this.door,new ot(h,1.95-.02-f,u),s.navyPaint,.01+h/2,f+(1.95-.02-f)/2,0),c(this.door,new ot(g,f-d,u),s.navyPaint,.01+g/2,(d+f)/2,0),c(this.door,new ot(g,f-d,u),s.navyPaint,.01+h-g/2,(d+f)/2,0);const v=5,m=(f-d)/v,p=new ot(h-g*2+.01,.013,u*1.1);for(let y=0;y<v;y++){const P=c(this.door,p,s.navyPaint,.01+h/2,d+m*(y+.5),0);P.rotation.x=-.42}for(let y=0;y<3;y++)c(this.door,new ot(h*.5,.012,.004),s.black,.01+h/2,.18+y*.04,u/2+.001);c(this.door,new ot(.03,.14,.04),s.steel,h-.06,1.95*.52,.03),c(this.door,new ot(.05,.05,.012),s.steelDark,h-.06,1.95*.45,u/2+.006),this.root.add(this.door),this.viewPos=new T(t.x+i*.04,1.6,t.z+n*.04),this.exitPos={x:t.x+i*.75,z:t.z+n*.75},this.checkPos={x:t.x+i*1,z:t.z+n*1};const x=Math.abs(i)>.5?.58/2:.62/2,_=Math.abs(i)>.5?.62/2:.58/2;this.collider={minX:t.x-x,maxX:t.x+x,minZ:t.z-_,maxZ:t.z+_},this.hitbox=new Tt(new ot(.62,1.95,.2),new de({visible:!1})),this.hitbox.position.set(0,1.95/2,.58/2)}else this.viewPos=new T(t.x+i*.1,.22,t.z+n*.1),this.exitPos={x:t.x+i*.85,z:t.z+n*.85},this.checkPos={x:t.x+i*1.05,z:t.z+n*1.05},this.hitbox=new Tt(new ot(1.9,.5,.3),new de({visible:!1})),this.hitbox.rotation.y=Math.PI/2,this.hitbox.position.set(0,.25,.35);this.root.add(this.hitbox)}id;root=new pe;hitbox;collider=null;maxDistance=2;viewPos;exitPos;checkPos;door=null;doorT=0;doorTarget=0;swing(){this.doorTarget=1,setTimeout(()=>this.doorTarget=0,380)}update(t){this.door&&(this.doorT+=Math.sign(this.doorTarget-this.doorT)*Math.min(Math.abs(this.doorTarget-this.doorT),t*6),this.door.rotation.y=-this.doorT*1.4)}prompt(){return{text:this.def.kind==="locker"?"Hide in locker":"Hide under the bunk",actionable:!0}}interact(t){t.hide(this)}occupied=!1;setOccupied(t){this.occupied=t}}class Nx{constructor(t,e,i){this.scene=t,this.grid=e,this.setPoolSize(i)}fixtures=[];slots=[];timer=0;time=0;flags=()=>!1;alarm=0;setFlagReader(t){this.flags=t}setPoolSize(t){for(const e of this.slots)this.scene.remove(e.light),e.light.dispose();this.slots=[];for(let e=0;e<t;e++){const i=new xu(16777215,0,8,2);i.castShadow=!1,this.scene.add(i),this.slots.push({light:i,fixture:null,next:void 0,level:0})}}add(t){this.fixtures.push(t)}isOn(t){return!(t.mode==="off"||t.requiresFlag&&!this.flags(t.requiresFlag)||t.offWithFlag&&this.flags(t.offWithFlag))}wave(t){if(!this.isOn(t))return 0;const e=this.time+t.seed*13.37;return t.mode==="flicker"?e%(4+t.seed%3)<.6?Math.random()<.45?.08:1:.92+Math.sin(e*50)*.04:t.mode==="pulse"?.25+.75*Math.pow(Math.max(0,Math.sin(e*2.6)),2):1}update(t,e){this.time+=t,this.timer-=t,this.timer<=0&&(this.timer=.2,this.assign(e));const i=this.alarm>0?.5+.5*Math.sin(this.time*8):0;for(const n of this.slots){const s=n.next!==void 0,a=!s&&n.fixture&&this.isOn(n.fixture)?1:0;if(n.level+=Math.sign(a-n.level)*Math.min(Math.abs(a-n.level),t*3.5),s&&n.level<=.001&&(n.fixture=n.next??null,n.next=void 0,n.fixture&&n.light.position.set(n.fixture.x,n.fixture.y-.15,n.fixture.z)),!n.fixture){n.light.intensity=0;continue}const o=n.fixture;n.light.color.copy(o.color),this.alarm>0&&n.light.color.lerp(Fx,this.alarm*.55*i),n.light.distance=o.distance,n.light.intensity=o.intensity*this.wave(o)*n.level}for(const n of this.fixtures){if(!n.emissive)continue;const s=this.wave(n);for(const a of n.emissive)a.visible=s>.3}}assign(t){const e=this.fixtures.filter(o=>this.isOn(o)).map(o=>{let l=Math.hypot(o.x-t.x,o.z-t.z)+Math.abs(o.y-t.y)*.3;return l>3&&!this.grid.lineOfSight(t.x,t.z,o.x,o.z)&&(l+=7),{f:o,d:l}}).sort((o,l)=>o.d-l.d).slice(0,this.slots.length).map(o=>o.f),i=new Set(e),n=o=>o.next!==void 0?o.next:o.fixture,s=new Set;for(const o of this.slots){const l=n(o);l&&i.has(l)&&s.add(l)}const a=e.filter(o=>!s.has(o));for(const o of this.slots){const l=n(o);if(l&&i.has(l))continue;const c=a.shift()??null;!o.fixture||o.level<=.001?(o.fixture=c,o.next=void 0,c&&o.light.position.set(c.x,c.y-.15,c.z)):o.next=c}}dispose(){for(const t of this.slots)this.scene.remove(t.light),t.light.dispose();this.slots=[]}}const Fx=new Vt(1,.12,.08);class Ox{tex;floor;wall;ceiling;m;constructor(t){const e=this.tex=new Ax(t),i=g=>new Ye(g),n=(g,v,m)=>{const p=g.map.clone();p.repeat.set(v,v),p.needsUpdate=!0;const x=g.bump.clone();return x.repeat.set(v,v),x.needsUpdate=!0,i({map:p,bumpMap:x,bumpScale:1.2,...m})},s=e.concrete("floor",[112,112,108],11),a=e.concrete("asphalt",[58,60,62],23);this.floor={concrete:i({map:s.map,bumpMap:s.bump,bumpScale:1.5,roughness:.92,vertexColors:!0}),tile:(()=>{const g=e.floorTiles("lino",[150,148,138],[92,98,104],31);return i({map:g.map,bumpMap:g.bump,bumpScale:1,roughness:.55,vertexColors:!0})})(),metal:(()=>{const g=e.metalPlate("floor",[88,92,96],41);return i({map:g.map,bumpMap:g.bump,bumpScale:2,roughness:.55,metalness:.6,vertexColors:!0})})(),asphalt:i({map:a.map,bumpMap:a.bump,bumpScale:2,roughness:.95,vertexColors:!0})};const o=(g,v,m,p,x,_=!1)=>{const y=e.wall(g,v,m,p,x,_);return i({map:y.map,bumpMap:y.bump,bumpScale:1.2,roughness:.88})};this.wall={block:o("block",[44,56,74],[150,150,144],[150,118,52],101),office:o("office",[82,74,62],[168,160,142],[60,58,54],103),industrial:o("industrial",[70,74,78],[118,120,120],[170,130,30],107,!0),secure:o("secure",[30,34,44],[120,124,130],[150,30,30],109,!0),exterior:o("exterior",[80,80,78],[96,96,94],null,113)};const l=e.ceiling(201);this.ceiling=i({map:l.map,bumpMap:l.bump,bumpScale:1,roughness:.95,vertexColors:!0});const c=e.metalPlate("panel",[96,102,108],301,!1),h=e.metalPlate("navy",[40,52,74],303,!1),u=e.metalPlate("rust",[92,78,66],305,!1),d=e.concrete("wood",[120,92,58],401),f=e.concrete("fabric",[120,118,104],501);this.m={steel:n(c,1,{roughness:.45,metalness:.8}),steelDark:i({color:2830133,roughness:.5,metalness:.75}),bars:i({color:5593439,roughness:.35,metalness:.9}),navyPaint:n(h,1,{roughness:.6,metalness:.4}),rust:n(u,1,{roughness:.8,metalness:.5}),wood:i({map:d.map,bumpMap:d.bump,bumpScale:1.5,roughness:.85,color:11569248}),fabric:i({map:f.map,roughness:1,color:11052179}),blanket:i({map:f.map,roughness:1,color:3951198}),porcelain:i({color:14210767,roughness:.25,metalness:.05}),plastic:i({color:2763824,roughness:.6}),plasticLight:i({color:9146260,roughness:.55}),paper:i({color:15130572,roughness:1,side:yi}),cardboard:i({color:9202758,roughness:.95}),hazard:i({color:13211418,roughness:.6}),red:i({color:9313308,roughness:.55}),black:i({color:1118740,roughness:.7}),rubber:i({color:1842463,roughness:.95}),glass:new Ye({color:10466500,roughness:.05,metalness:.1,transparent:!0,opacity:.18,depthWrite:!1}),lightTube:new de({color:16052710}),lightWarm:new de({color:16767392}),lightRed:new de({color:16726056}),ledGreen:new de({color:6017162}),ledAmber:new de({color:16757568}),screenDark:i({color:726040,roughness:.2,emissive:663332,emissiveIntensity:.6}),concreteBlock:i({map:s.map,roughness:.95,color:10132116})}}dispose(){this.tex.dispose();const t=[...Object.values(this.floor),...Object.values(this.wall),this.ceiling,...Object.values(this.m)];for(const e of t){const i=e;i.map?.dispose(),i.bumpMap?.dispose(),e.dispose()}}}const Hr=new zt,os=new kn,io=new di,no=new T(1,1,1),so=new T,zx=new ot(1,1,1).toNonIndexed(),uh=new Map;function Bx(r,t,e){const i=`${r}-${t.toFixed(3)}-${e.toFixed(3)}`;let n=uh.get(i);return n||(n=new ve(t,e,1,r,1).toNonIndexed(),uh.set(i,n)),n}class Hx{buckets=new Map;stack=[new zt];colliders=[];navBlockers=[];get current(){return this.stack[this.stack.length-1]}push(t,e,i,n=0){os.setFromEuler(io.set(0,n,0));const s=new zt().compose(so.set(t,e,i),os,no.set(1,1,1));return this.stack.push(this.current.clone().multiply(s)),this}pop(){return this.stack.length>1&&this.stack.pop(),this}addGeometry(t,e,i){const n=t.index?t.toNonIndexed():t.clone();n.getAttribute("uv")||n.setAttribute("uv",new Jt(new Float32Array(n.getAttribute("position").count*2),2));for(const c of Object.keys(n.attributes))["position","normal","uv"].includes(c)||n.deleteAttribute(c);const s=i?this.current.clone().multiply(i):this.current;n.applyMatrix4(s);const a=Math.floor(s.elements[12]/16),o=`${e.uuid}:${a}`;let l=this.buckets.get(o);l||(l={mat:e,geos:[]},this.buckets.set(o,l)),l.geos.push(n)}box(t,e,i,n,s,a,o,l=0,c=0,h=0){os.setFromEuler(io.set(l,c,h)),Hr.compose(so.set(s,a,o),os,no.set(e,i,n));const u=zx.clone(),d=u.getAttribute("uv"),f=Math.max(e,i,n);if(f>1.2)for(let g=0;g<d.count;g++)d.setXY(g,d.getX(g)*f*.5,d.getY(g)*f*.5);return this.addGeometry(u,t,Hr.clone()),this}cyl(t,e,i,n,s,a,o,l=10,c=0,h=0,u=0){return os.setFromEuler(io.set(c,u,h)),Hr.compose(so.set(s,a,o),os,no.set(1,n,1)),this.addGeometry(Bx(l,e,i),t,Hr.clone()),this}collide(t,e,i,n,s=!0){const a=[[-t/2,-e/2],[t/2,-e/2],[-t/2,e/2],[t/2,e/2]].map(([l,c])=>new T(i+l,0,n+c).applyMatrix4(this.current)),o={minX:Math.min(...a.map(l=>l.x)),maxX:Math.max(...a.map(l=>l.x)),minZ:Math.min(...a.map(l=>l.z)),maxZ:Math.max(...a.map(l=>l.z))};return this.colliders.push(o),s&&this.navBlockers.push(o),this}build(t,e=!1){const i=[];for(const{mat:n,geos:s}of this.buckets.values()){if(!s.length)continue;const a=Dl(s,!1);if(s.forEach(l=>l.dispose()),!a)continue;a.computeBoundingSphere();const o=new Tt(a,n);o.castShadow=e,o.receiveShadow=!0,o.matrixAutoUpdate=!1,o.updateMatrix(),t.add(o),i.push(o)}return this.buckets.clear(),i}}function ro(r,t,e,i,n,s={}){r.push(e,0,i,n);const a=2,o=.8;for(const l of[-1,1])for(const c of[-1,1])r.box(t.steelDark,.05,s.upper?1.7:.45,.05,l*(o/2-.03),(s.upper?1.7:.45)/2,c*(a/2-.03));r.box(t.steel,o,.06,a,0,.38,0),r.box(t.fabric,o-.06,.12,a-.08,0,.47,0),r.box(t.blanket,o-.04,.05,a*.6,0,.55,s.messy?.25:.32,0,s.messy?.12:0,s.messy?.05:0),r.box(t.fabric,o*.6,.09,.32,0,.57,-a/2+.25),s.upper&&(r.box(t.steel,o,.06,a,0,1.38,0),r.box(t.fabric,o-.06,.12,a-.08,0,1.47,0),r.box(t.blanket,o-.04,.05,a*.55,0,1.55,.3)),r.collide(o,a,0,0,!0),r.pop()}function dh(r,t,e,i,n){r.push(e,0,i,n),r.box(t.steel,.6,1,.25,0,.5,-.12),r.box(t.steel,.42,.42,.5,0,.21,.22),r.cyl(t.steel,.22,.18,.08,0,.44,.27,14),r.cyl(t.black,.16,.16,.02,0,.485,.27,14),r.box(t.steel,.42,.06,.3,0,.95,.05),r.cyl(t.steelDark,.12,.12,.04,0,.98,.07,12),r.collide(.6,.6,0,.1,!0),r.pop()}function Bs(r,t,e,i,n,s=1.6,a=.75,o=0){r.push(e,0,i,n);const l=.76;r.box(t.steel,s,.04,a,0,l,0),r.box(t.steelDark,.04,l,a-.06,-s/2+.04,l/2,0),r.box(t.navyPaint,.42,l-.06,a-.06,s/2-.23,(l-.06)/2,0);for(let h=0;h<3;h++)r.box(t.steel,.38,.2,.02,s/2-.23,.15+h*.23,a/2-.02),r.box(t.steelDark,.12,.02,.03,s/2-.23,.2+h*.23,a/2);r.box(t.steelDark,s-.1,.4,.02,0,l-.25,-a/2+.03);const c=$e(Math.floor(e*31+i*17));for(let h=0;h<o;h++){const u=(c()-.5)*(s-.4),d=(c()-.5)*(a-.2);c()<.5?r.box(t.paper,.21,.004+c()*.02,.29,u,l+.03,d,0,c()*1.2):r.cyl(t.porcelain,.04,.035,.1,u,l+.07,d,8)}r.collide(s,a,0,0,!0),r.pop()}function bn(r,t,e,i,n,s){r.push(e,i,n,s),r.box(t.plastic,.5,.38,.06,0,.3,0),r.box(t.screenDark,.44,.31,.01,0,.31,.035),r.box(t.plastic,.08,.12,.06,0,.06,-.02),r.box(t.plastic,.26,.02,.18,0,.01,-.02),r.pop()}function wn(r,t,e,i,n,s=!1){if(r.push(e,0,i,n),s){r.box(t.navyPaint,.45,.05,.45,0,.23,-.1,Math.PI/2),r.box(t.navyPaint,.45,.5,.05,0,.03,.2,Math.PI/2-.1);for(const a of[-1,1])r.box(t.steelDark,.03,.03,.45,a*.2,.03,-.3)}else{for(const a of[-1,1])for(const o of[-1,1])r.box(t.steelDark,.03,.45,.03,a*.2,.225,o*.2);r.box(t.navyPaint,.46,.05,.46,0,.47,0),r.box(t.navyPaint,.46,.45,.05,0,.72,-.21)}r.pop()}function Vr(r,t,e,i,n,s=1.8,a=.5,o=[.35,1.1,1.8],l=.7,c=1){r.push(e,0,i,n);const h=o[o.length-1]+.3;for(const d of[-1,1])for(const f of[-1,1])r.box(t.steelDark,.04,h,.04,d*(s/2-.02),h/2,f*(a/2-.02));const u=$e(c);for(const d of o){r.box(t.steel,s,.03,a,0,d,0);let f=-s/2+.08;for(;f<s/2-.2;){const g=.18+u()*.32;if(u()<l&&f+g<s/2-.05){const v=.15+u()*.35,m=u()<.6?t.cardboard:u()<.5?t.plasticLight:t.navyPaint;r.box(m,g-.02,Math.min(v,.6),a*(.6+u()*.3),f+g/2,d+.015+Math.min(v,.6)/2,(u()-.5)*.08,0,(u()-.5)*.15)}f+=g+.02}}r.collide(s,a,0,0,!0),r.pop()}function ao(r,t,e,i,n,s){r.push(e,0,i,n);const a=.5,o=1.9,l=.5;for(let c=0;c<s;c++){const h=(c-(s-1)/2)*a;r.box(t.navyPaint,a-.01,o,l,h,o/2,0);for(let u=0;u<4;u++)r.box(t.black,a*.6,.012,.01,h,o-.2-u*.04,l/2+.002);r.box(t.steel,.03,.12,.03,h+a/2-.08,o*.52,l/2+.01)}r.collide(a*s,l,0,0,!0),r.pop()}function oo(r,t,e,i,n){r.push(e,0,i,n),r.box(t.plasticLight,.5,1.3,.6,0,.65,0);for(let s=0;s<4;s++)r.box(t.steel,.44,.28,.02,0,.18+s*.31,.305),r.box(t.steelDark,.14,.025,.03,0,.26+s*.31,.32);r.collide(.5,.6,0,0,!0),r.pop()}function wi(r,t,e,i,n,s=.8,a=0){r.push(e,a,i,n),r.box(t.wood,s,s,s,0,s/2,0);for(const o of[.06,s-.06])r.box(t.wood,s+.02,.08,.04,0,o,s/2),r.box(t.wood,s+.02,.08,.04,0,o,-s/2);a===0&&r.collide(s,s,0,0,!0),r.pop()}function nn(r,t,e,i,n=!1){r.push(e,0,i,0),r.cyl(n?t.hazard:t.navyPaint,.29,.29,.88,0,.44,0,14),r.cyl(t.steelDark,.3,.3,.04,0,.3,0,14),r.cyl(t.steelDark,.3,.3,.04,0,.62,0,14),r.collide(.6,.6,0,0,!0),r.pop()}function fh(r,t,e,i,n,s=1.8,a=.8,o=!0){if(r.push(e,0,i,n),r.box(t.steel,s,.05,a,0,.75,0),r.box(t.steelDark,.08,.75,.08,0,.375,0),r.box(t.steelDark,s*.7,.05,.1,0,.05,0),o)for(const l of[-1,1])r.box(t.steel,s,.05,.3,0,.45,l*(a/2+.3)),r.box(t.steelDark,.06,.45,.06,0,.225,l*(a/2+.3));r.collide(s,a+(o?1.2:0),0,0,!0),r.pop()}function ph(r,t,e,i,n,s=2){r.push(e,0,i,n),r.box(t.wood,s,.06,.7,0,.85,0);for(const a of[-1,1])for(const o of[-1,1])r.box(t.steelDark,.06,.85,.06,a*(s/2-.05),.425,o*.3);r.box(t.steelDark,s-.1,.03,.6,0,.25,0),r.box(t.cardboard,s,.8,.02,0,1.45,-.34);for(let a=0;a<6;a++)r.box(t.steelDark,.03,.22+a%3*.06,.02,-s/2+.25+a*.3,1.5,-.32);r.collide(s,.7,0,0,!0),r.pop()}function Vx(r,t,e,i,n,s){r.push(e,i,n,s),r.box(t.red,.5,.2,.24,0,.1,0),r.box(t.red,.48,.06,.22,0,.23,0),r.box(t.steelDark,.3,.03,.03,0,.29,0),r.pop()}function Si(r,t,e,i,n,s,a,o=.07){const l=n-e,c=s-i,h=Math.hypot(l,c),u=Math.atan2(l,c);r.push((e+n)/2,a,(i+s)/2,u),r.cyl(t.rust,o,o,h,0,0,0,8,Math.PI/2);for(let d=-h/2+.8;d<h/2;d+=2.4)r.box(t.steelDark,o*2.6,o*.8,.05,0,0,d);r.pop()}function Gr(r,t,e,i,n,s,a=.7,o=.45){r.push(e,i,n,s),r.box(t.steelDark,a,o,.04,0,0,0);for(let l=0;l<6;l++)r.box(t.steel,a-.06,.025,.05,0,-o/2+.06+l*((o-.1)/5),.01,-.5);r.pop()}function Gx(r,t,e,i,n,s=!0,a="warm"){r.push(e,i,n,0),r.cyl(t.steelDark,.1,.1,.05,0,.02,0,10),r.cyl(s?a==="red"?t.lightRed:t.lightWarm:t.plasticLight,.07,.06,.14,0,-.08,0,10);for(let o=0;o<4;o++)r.box(t.steelDark,.01,.18,.01,Math.cos(o*Math.PI/2)*.09,-.08,Math.sin(o*Math.PI/2)*.09);r.pop()}function Wx(r,t,e,i,n,s=1){r.push(e,0,i,n),r.box(t.black,.62,2,.9,0,1,0);const a=$e(s);for(let o=0;o<14;o++)r.box(t.steelDark,.54,.1,.02,0,.2+o*.12,.455),a()<.7&&r.box(a()<.7?t.ledGreen:t.ledAmber,.02,.02,.01,-.22+a()*.1,.2+o*.12,.468);r.collide(.62,.9,0,0,!0),r.pop()}function qx(r,t,e,i,n,s=4){r.push(e,0,i,n),r.box(t.steelDark,s,.85,.7,0,.425,0),r.box(t.steel,s,.05,.75,0,.87,.02,-.25);for(let a=0;a<Math.floor(s/.12);a++){const o=a%5===0?t.lightRed:a%3===0?t.ledAmber:t.ledGreen;r.box(o,.03,.015,.03,-s/2+.1+a*.12,.9,.15,-.25)}r.box(t.steelDark,s,.6,.12,0,1.25,-.3),r.collide(s,.8,0,0,!0),r.pop()}function Wr(r,t,e,i,n){r.push(e,0,i,n),r.box(t.steel,.9,1.9,.4,0,.95,0);for(let s=0;s<8;s++)r.box(t.black,.6,.05,.02,0,.4+s*.16,.205);r.box(t.hazard,.5,.18,.01,0,1.7,.205),r.collide(.9,.4,0,0,!0),r.pop()}function Hs(r,t,e,i,n,s){const a=$e(s);for(let o=0;o<n;o++)r.box(t.paper,.21,.003,.29,e+(a()-.5)*1.4,.003+o*5e-4,i+(a()-.5)*1.4,0,a()*Math.PI)}function qr(r,t,e,i,n=!1){r.push(e,0,i,0),n?r.cyl(t.steelDark,.2,.17,.5,0,.2,0,10,Math.PI/2-.1):r.cyl(t.steelDark,.2,.17,.55,0,.275,0,10),r.pop()}function mh(r,t,e,i){r.push(e,0,i,0),r.cyl(t.hazard,.18,.15,.32,0,.16,0,10),r.box(t.wood,.03,1.3,.03,.08,.7,.02,0,0,.18),r.pop()}function Xx(r,t,e,i,n,s,a=3.6){const o=Math.hypot(n-e,s-i),l=Math.atan2(n-e,s-i);r.push((e+n)/2,0,(i+s)/2,l);for(let c=-o/2;c<=o/2+.01;c+=2.5)r.cyl(t.steelDark,.05,.05,a,0,a/2,c,8);for(let c=.2;c<a;c+=.35)r.box(t.bars,.015,.015,o,0,c,0);for(let c=-o/2;c<o/2;c+=.3)r.box(t.bars,.012,a-.2,.012,0,a/2,c);for(let c=-o/2;c<o/2;c+=.5)r.cyl(t.bars,.18,.18,.02,0,a+.12,c,8,0,Math.PI/2);r.pop()}function gh(r,t,e,i,n){r.push(e,0,i,n),r.cyl(t.steelDark,.08,.12,6,0,3,0,8),r.box(t.steelDark,.8,.08,.08,0,5.9,.1),r.box(t.steel,.5,.3,.25,-.2,5.75,.25,-.4),r.box(t.lightTube,.42,.22,.02,-.2,5.7,.38,-.4),r.collide(.3,.3,0,0,!1),r.pop()}const ce=_u;class lo{constructor(t=!1){this.withColor=t}pos=[];nor=[];uv=[];col=[];quad(t,e,i,n){const s=[0,1,2,0,2,3];for(const a of s)if(this.pos.push(...t[a]),this.nor.push(...e),this.uv.push(...i[a]),this.withColor){const o=n?n[a]:1;this.col.push(o,o,o)}}build(){const t=new be;return t.setAttribute("position",new Jt(this.pos,3)),t.setAttribute("normal",new Jt(this.nor,3)),t.setAttribute("uv",new Jt(this.uv,2)),this.withColor&&t.setAttribute("color",new Jt(this.col,3)),t.computeBoundingSphere(),t}}class Yx{constructor(t,e,i){this.grid=t,this.mats=e,this.lights=i,this.root.name="prison",this.buildArchitecture(),this.buildBars(),this.buildDoorFrames(),this.dressAreas(),this.buildSigns(),this.batch.build(this.root,!1).forEach(s=>this.disposables.push(s.geometry)),this.colliders.push(...this.batch.colliders);for(const s of this.batch.navBlockers)for(let a=Math.floor(s.minZ-.5);a<=Math.floor(s.maxZ+.5);a++)for(let o=Math.floor(s.minX-.5);o<=Math.floor(s.maxX+.5);o++){const l=o+.5,c=a+.5;l>s.minX-.22&&l<s.maxX+.22&&c>s.minZ-.22&&c<s.maxZ+.22&&t.inBounds(o,a)&&(t.furniture[t.idx(o,a)]=1)}}root=new pe;colliders=[];flagVisuals=[];batch=new Hx;glowTex=Hu();disposables=[];buildArchitecture(){const t=this.grid,e=new Map,i=new Map,n=new lo(!0),s=(l,c)=>t.tile(l,c)===ci?1:0,a=(l,c)=>{const h=s(l-1,c-1)+s(l,c-1)+s(l-1,c)+s(l,c);return[1,.78,.62,.5,.5][h]};for(let l=0;l<t.h;l++)for(let c=0;c<t.w;c++){if(!t.isOpenSpace(c,l))continue;const h=t.areaAt(c,l);if(!h)continue;const u=e.get(h.floor)??new lo(!0);e.set(h.floor,u);const d=[a(c,l),a(c+1,l),a(c+1,l+1),a(c,l+1)];u.quad([[c,0,l],[c,0,l+1],[c+1,0,l+1],[c+1,0,l]],[0,1,0],[[c/2,-l/2],[c/2,-(l+1)/2],[(c+1)/2,-(l+1)/2],[(c+1)/2,-l/2]],[d[0],d[3],d[2],d[1]]),h.ceiling&&n.quad([[c,ce,l],[c+1,ce,l],[c+1,ce,l+1],[c,ce,l+1]],[0,-1,0],[[c/2,l/2],[(c+1)/2,l/2],[(c+1)/2,(l+1)/2],[c/2,(l+1)/2]],[d[0],d[1],d[2],d[3]].map(m=>.55+m*.45));const f=i.get(h.wall)??new lo(!1);i.set(h.wall,f);const g=h.id==="yard"?4.2:ce,v=m=>m/ce;t.tile(c,l-1)===ci&&f.quad([[c,0,l],[c+1,0,l],[c+1,g,l],[c,g,l]],[0,0,1],[[v(c),0],[v(c+1),0],[v(c+1),g/ce],[v(c),g/ce]]),t.tile(c,l+1)===ci&&f.quad([[c+1,0,l+1],[c,0,l+1],[c,g,l+1],[c+1,g,l+1]],[0,0,-1],[[v(c+1),0],[v(c),0],[v(c),g/ce],[v(c+1),g/ce]]),t.tile(c-1,l)===ci&&f.quad([[c,0,l+1],[c,0,l],[c,g,l],[c,g,l+1]],[1,0,0],[[v(l+1),0],[v(l),0],[v(l),g/ce],[v(l+1),g/ce]]),t.tile(c+1,l)===ci&&f.quad([[c+1,0,l],[c+1,0,l+1],[c+1,g,l+1],[c+1,g,l]],[-1,0,0],[[v(l),0],[v(l+1),0],[v(l+1),g/ce],[v(l),g/ce]])}const o=(l,c)=>{const h=new Tt(l,c);h.receiveShadow=!0,h.matrixAutoUpdate=!1,this.root.add(h),this.disposables.push(l)};for(const[l,c]of e)o(c.build(),this.mats.floor[l]);for(const[l,c]of i)o(c.build(),this.mats.wall[l]);o(n.build(),this.mats.ceiling)}buildBars(){const t=this.batch,e=this.mats.m,i=this.grid;for(let n=0;n<i.h;n++)for(let s=0;s<i.w;s++){if(i.tile(s,n)!==us)continue;const a=n+.5;for(let o=0;o<8;o++)t.cyl(e.bars,.018,.018,ce,s+.0625+o*.125,ce/2,a,6);for(const o of[.08,1.1,2.25,ce-.06])t.box(e.bars,1,.06,.06,s+.5,o,a)}}buildDoorFrames(){const t=this.batch,e=this.mats.m;for(const i of da){const n=i.span,s=i.axis==="x"?i.x+n/2:i.x+.5,a=i.axis==="z"?i.y+n/2:i.y+.5,o=i.kind==="cell"?2.25:i.kind==="swing"?2.3:2.75;if(i.kind==="cell"){for(let h=0;h<8;h++)t.cyl(e.bars,.018,.018,ce-o,i.x+.0625+h*.125,(ce+o)/2,a,6);continue}const l=this.mats.wall[this.grid.areaAt(i.x,i.y)?.wall??"block"];i.axis==="x"?t.box(l,n,ce-o,1,s,(ce+o)/2,a):t.box(l,1,ce-o,n,s,(ce+o)/2,a);const c=.08;i.axis==="x"?(t.box(e.steelDark,c,o,1.02,i.x+c/2,o/2,a),t.box(e.steelDark,c,o,1.02,i.x+n-c/2,o/2,a),t.box(e.steelDark,n,c,1.02,s,o-c/2,a)):(t.box(e.steelDark,1.02,o,c,s,o/2,i.y+c/2),t.box(e.steelDark,1.02,o,c,s,o/2,i.y+n-c/2),t.box(e.steelDark,1.02,c,n,s,o-c/2,a)),(i.kind==="gate"||i.kind==="blast")&&(i.axis==="z"?t.box(e.hazard,.25,.006,n,s,.003,a):t.box(e.hazard,n,.006,.25,s,.003,a))}}fixtureCount=0;fixture(t,e,i={}){const n=i.kind??"tube",s=new Vt(i.color??(n==="tube"?14674160:n==="cage"?16763274:n==="beacon"?16722458:n==="sodium"?16754250:11060479)),a=i.y??(n==="flood"?5.6:ce-.08),o=i.mode??(n==="beacon"?"pulse":"steady"),l={id:`fx${this.fixtureCount++}`,x:t,y:a,z:e,color:s,intensity:i.intensity??(n==="tube"?9:n==="cage"?4:n==="beacon"?5:n==="sodium"?10:22),distance:i.distance??(n==="tube"?9:n==="cage"?6:n==="beacon"?7:n==="sodium"?11:18),mode:o,requiresFlag:i.requiresFlag,offWithFlag:i.offWithFlag,seed:this.fixtureCount*1.7},c=this.mats.m,h=o!=="steady"||l.requiresFlag||l.offWithFlag,u=n==="beacon"?c.lightRed:n==="cage"||n==="sodium"?c.lightWarm:c.lightTube;n==="tube"?this.batch.push(t,a,e,i.yaw??0).box(c.steel,.28,.07,1.25,0,0,0).pop():n==="cage"||n==="sodium"?Gx(this.batch,c,t,a,e,!1):n==="beacon"&&this.batch.push(t,a,e,0).cyl(c.steelDark,.1,.12,.08,0,.02,0,10).pop();const d=n==="tube"?new ot(.17,.04,1.15):new ve(.075,.065,.14,10);this.disposables.push(d);const f=new Tt(d,u);f.position.set(t,n==="tube"?a-.05:a-.09,e),f.rotation.y=i.yaw??0,n!=="flood"&&this.root.add(f),h&&(l.emissive=[f]);const g=this.lightPool(l,n);return l.requiresFlag&&this.flagVisuals.push({flag:l.requiresFlag,invert:!1,object:g}),l.offWithFlag&&this.flagVisuals.push({flag:l.offWithFlag,invert:!0,object:g}),l.requiresFlag&&this.flagVisuals.push({flag:l.requiresFlag,invert:!1,object:f}),l.offWithFlag&&this.flagVisuals.push({flag:l.offWithFlag,invert:!0,object:f}),this.lights.add(l),l}poolMat;lightPool(t,e){this.poolMat??=new de({map:this.glowTex,transparent:!0,blending:qi,depthWrite:!1,vertexColors:!0,fog:!0});const i=new pe,n=e==="flood"?6:e==="beacon"?1.8:t.distance*.32,s=e==="beacon"?.22:e==="flood"?.25:.16,a=t.color.clone().multiplyScalar(s),o=(l,c,h,u)=>{const d=new Ke(c*2,c*2),f=new Float32Array(d.getAttribute("position").count*3);for(let v=0;v<f.length;v+=3)f[v]=a.r*u,f[v+1]=a.g*u,f[v+2]=a.b*u;d.setAttribute("color",new Ge(f,3)),this.disposables.push(d);const g=new Tt(d,this.poolMat);g.rotation.x=h?Math.PI/2:-Math.PI/2,g.position.set(t.x,l,t.z),g.renderOrder=1,i.add(g)};return o(.012,n,!1,1),e!=="flood"&&o(ce-.01,.9,!0,1.6),this.root.add(i),i}dressAreas(){const t=this.batch,e=this.mats.m,i=Math.PI;[3,8,13,18,23].forEach((o,l)=>{o===23?ro(t,e,26.55,4,0,{messy:!0}):ro(t,e,o+.45,3.3,0,{messy:l%2===1}),dh(t,e,o===23?23.7:o+3.3,2.3,0),l===0&&Bs(t,e,6.7,5.1,-i/2,.9,.45,1),l===2&&(Hs(t,e,14.8,5.2,6,77),wn(t,e,15.2,4.6,.8,!0));const c=l===1||l===3;this.fixture(o+2,4.6,{kind:"cage",mode:l===0||l===1?"flicker":"steady",intensity:l===0?4.5:c?l===1?2.4:1.7:3})}),[3,8,13,18].forEach((o,l)=>{ro(t,e,o+.45,14.4,0,{messy:l===2,upper:l===0}),dh(t,e,o+3.3,16.7,i),l===0&&qr(t,e,o+2.6,13,!0),this.fixture(o+2,14.4,{kind:"cage",mode:l===2?"flicker":l===3?"off":"steady",intensity:l===1?1.8:3})}),Si(t,e,2,8.25,30,8.25,2.95,.08),Si(t,e,2,8.45,30,8.45,2.8,.05),wn(t,e,11.3,9,2.1,!0),mh(t,e,2.4,10.6),Hs(t,e,17,9.8,5,12),qr(t,e,28.6,10.6),fh(t,e,8.5,9.6,i/2,1.4,.7,!1),Gr(t,e,15.5,2.6,10.98,i),[4.5,10,15.5,21,26.5].forEach((o,l)=>this.fixture(o,9.5,{yaw:i/2,mode:l===1||l===3?"flicker":"steady",intensity:l===0?7:8})),this.fixture(29.5,8.25,{kind:"beacon",y:2.75}),Si(t,e,24.3,11,24.3,21,2.9,.1),Si(t,e,24,19.25,46,19.25,2.95,.09),Si(t,e,24,20.8,46,20.8,2.7,.06),nn(t,e,26.6,15,!0),wi(t,e,26.5,17.9,.3,.6),nn(t,e,35.2,20.65),nn(t,e,35.85,20.65,!0),wi(t,e,41.5,20.6,.1,.65),ao(t,e,29.5,19.27,0,2),this.fixture(25.5,16.5,{kind:"cage",intensity:3.5,mode:"flicker"}),this.fixture(30,20,{kind:"cage",intensity:3}),this.fixture(38,20,{kind:"cage",intensity:3,mode:"off"}),this.fixture(43.5,20,{kind:"cage",intensity:3}),Si(t,e,31,8.25,49,8.25,2.95,.08),Gr(t,e,39.5,2.6,8.02,0),qr(t,e,31.5,10.6),Hs(t,e,44,9.4,4,33),t.push(40.5,1.6,8.03,0).box(e.cardboard,1.4,.9,.03,0,0,0).pop(),[33,38.5,44,48].forEach((o,l)=>this.fixture(o,9.5,{yaw:i/2,mode:l===2?"flicker":"steady"})),this.fixture(48.3,8.25,{kind:"beacon",y:2.75}),Bs(t,e,38.6,2.43,0,1.6,.75,3),bn(t,e,39.1,.78,2.3,.1),bn(t,e,37.9,.78,2.25,-.1),Bs(t,e,35.4,2.43,0,1.6,.75,4),wn(t,e,38.5,3.4,i+.3),wn(t,e,36.3,4.3,1.2,!0),oo(t,e,33.32,4.6,i/2),oo(t,e,33.32,5.2,i/2),ao(t,e,40.73,3.4,-i/2,2),Hs(t,e,36.2,5.4,7,91),t.push(37,1.75,2.03,0).box(e.cardboard,1,.7,.03,0,0,0).pop(),this.fixture(37,4.5,{yaw:0,intensity:8}),Vr(t,e,32.27,13.6,i/2,1.8,.5,[.35,1.1,1.8],.8,5),Vr(t,e,32.27,15.9,i/2,1.2,.5,[.35,1.1,1.8],0,6),Vr(t,e,36,12.27,0,1.6,.5,[.35,1.1,1.8],.75,7),wi(t,e,37.3,13.6,.1,.8),wi(t,e,37.3,13.6,-.2,.55,.8),wi(t,e,37.4,14.6,.3,.6),nn(t,e,32.6,17.4,!0),ph(t,e,35.4,17.63,i,2),Vx(t,e,36,.88,17.55,.2),this.fixture(35,15,{yaw:i/2,mode:"flicker",intensity:7}),Wr(t,e,44.4,12.22,0),Wr(t,e,45.4,12.22,0),ph(t,e,46.63,13.7,-i/2,1.6),t.push(41,0,16.9,0).cyl(e.steel,.45,.45,2,0,1,0,16).cyl(e.steelDark,.47,.47,.08,0,2.02,0,16).collide(.95,.95,0,0).pop(),Si(t,e,41,16.9,41,12.1,2.4,.07),Si(t,e,40.2,12.2,46.8,12.2,2.9,.1),mh(t,e,45.9,17.5),Gr(t,e,43.5,.5,17.97,i,.9,.5),this.fixture(43.5,15,{yaw:0,intensity:7}),t.box(e.navyPaint,3.4,1.05,.3,50.7,.525,7.15).collide(3.4,.3,50.7,7.15),t.box(e.steelDark,3.4,.05,.4,50.7,1.08,7.15),t.box(e.steelDark,.08,ce-1.05,.08,52.36,1.05+(ce-1.05)/2,7.15),t.box(e.navyPaint,.3,1.05,1,52.4,.525,5.5).collide(.3,1,52.4,5.5),Bs(t,e,50.6,5.43,0,2.2,.75,2),bn(t,e,49.9,.78,5.3,.15),bn(t,e,50.6,.78,5.25,0),bn(t,e,51.3,.78,5.3,-.15),wn(t,e,50.6,6.3,i);const a=new Tt(new ot(3.3,ce-1.1,.03),e.glass);a.position.set(50.7,1.1+(ce-1.1)/2,7.15),this.root.add(a),this.disposables.push(a.geometry),t.push(53.3,0,9.5,0).box(e.plasticLight,.15,2.1,.5,0,1.05,-.55).box(e.plasticLight,.15,2.1,.5,0,1.05,.55).box(e.plasticLight,.15,.2,1.6,0,2.15,0).collide(.2,.5,0,-.55,!1).collide(.2,.5,0,.55,!1).pop(),ao(t,e,52.5,13.73,i,4),fh(t,e,50.5,11.8,i/2,1.2,.6,!1),qr(t,e,55.6,13.6),this.fixture(51,9.5,{yaw:i/2,requiresFlag:"power"}),this.fixture(53.5,12,{yaw:0,requiresFlag:"power"}),this.fixture(50.6,6,{kind:"cage",intensity:2.2,color:8369919}),this.fixture(55.7,6,{kind:"beacon",y:2.75}),Si(t,e,57,8.25,75,8.25,2.95,.09),Si(t,e,57,10.75,75,10.75,2.9,.06),Gr(t,e,70.5,2.6,8.02,0),nn(t,e,73.6,10.6,!0),[60,66,72].forEach(o=>this.fixture(o,9.5,{yaw:i/2,requiresFlag:"override"})),[59,64.5,70.5].forEach(o=>this.fixture(o,8.25,{kind:"beacon",y:2.75,offWithFlag:"override"})),qx(t,e,61.5,2.45,0,4),bn(t,e,60.2,1.55,2.15,.1),bn(t,e,62.9,1.55,2.15,-.1),[3,3.9,4.8,5.7].forEach((o,l)=>Wx(t,e,65.55,o,-i/2,l+3)),Wr(t,e,58.22,4.5,i/2),Wr(t,e,58.22,5.6,i/2),wn(t,e,61,3.6,i-.2),this.fixture(62,4.5,{yaw:0,intensity:8,color:13623551}),Bs(t,e,71.3,12.43,0,1.6,.75,4),[13.6,14.2,14.8,15.4].forEach(o=>oo(t,e,72.68,o,-i/2)),wi(t,e,68,12.5,.2,.5),wi(t,e,68.6,12.45,-.1,.45),Hs(t,e,69.5,14.5,12,55),wn(t,e,70.2,13.4,2.5,!0),this.fixture(70,14.5,{yaw:0,mode:"flicker",intensity:7}),this.transportVan(82.5,5.4),wi(t,e,77,4.6,.1,.9),wi(t,e,77,4.6,-.3,.6,.9),wi(t,e,78.1,4.6,.2,.8),nn(t,e,86.3,14.4),nn(t,e,85.6,14.5,!0),nn(t,e,86.4,13.7),Vr(t,e,80.5,14.73,i,2.4,.5,[.35,1.1,1.8],.7,21);for(const o of[7.5,11])t.box(e.hazard,9,.006,.12,81.5,.004,o);[[79,7],[84,7],[79,12.2],[84,12.2]].forEach(([o,l],c)=>this.fixture(o,l,{kind:"sodium",mode:c===2?"flicker":"steady"})),this.fixture(86.2,7.6,{kind:"beacon",y:2.75}),Xx(t,e,94.8,3,94.8,18,3.8),gh(t,e,93.6,5,-i/2),gh(t,e,93.6,15.5,-i/2);for(let o=4;o<18;o+=3)t.box(e.lightTube,.12,.006,1.4,91.5,.004,o);this.fixture(92.6,6.5,{kind:"flood",y:5.6}),this.fixture(92.6,14.5,{kind:"flood",y:5.6})}transportVan(t,e){const i=this.batch,n=this.mats.m;i.push(t,0,e,Math.PI/2),i.box(n.steel,2,1.9,4.2,0,1.3,-.4),i.box(n.steel,2,1.1,1,0,.9,2.1),i.box(n.glass,1.8,.6,.05,0,1.6,1.62,-.4),i.box(n.navyPaint,2.02,.3,4.2,0,1.4,-.4),i.box(n.black,1.4,.5,.02,0,1.6,-2.51);for(const s of[-1,1])for(const a of[-1.6,1.7])i.cyl(n.rubber,.38,.38,.28,s*.95,.38,a,14,0,Math.PI/2);i.box(n.lightWarm,.3,.12,.02,-.7,.95,2.61),i.box(n.lightWarm,.3,.12,.02,.7,.95,2.61),i.collide(2.1,5.2,0,0),i.pop()}buildSigns(){const t=Math.PI,e=(o,l,c,h,u,d,f,g="white")=>{const m=Math.round(512*f/d),p=ol(512,m,(P,C,A)=>{const L={white:"#d9d6cc",red:"#7d1414",amber:"#c99419",navy:"#1d2b44",poster:"#1a2232"}[g],w={white:"#1b1d21",red:"#f2ece0",amber:"#16171a",navy:"#e9e4d8",poster:"#e8d9b0"}[g];P.fillStyle=L,P.fillRect(0,0,C,A),P.strokeStyle=w,P.lineWidth=Math.max(4,C*.012),P.strokeRect(10,10,C-20,A-20),P.fillStyle=w,P.textAlign="center",P.textBaseline="middle";const M=Math.min(A/(o.length+.9),C/9);o.forEach((D,z)=>{const B=z===0?M:M*.62;P.font=`${z===0?700:500} ${B}px "Oswald", "Arial Narrow", Arial, sans-serif`,P.fillText(D,C/2,A/2+(z-(o.length-1)/2)*M*.95)});for(let D=0;D<260;D++)P.fillStyle=`rgba(0,0,0,${Math.random()*.12})`,P.fillRect(Math.random()*C,Math.random()*A,2+Math.random()*10,2+Math.random()*6)}),x=new Ye({map:p,roughness:.7}),_=new Ke(d,f),y=new Tt(_,x);y.position.set(l,c,h),y.rotation.y=u,this.root.add(y),this.disposables.push(_,x,p)};e(["CELL BLOCK C","CELLS C-01 — C-09"],2.02,2.2,9.5,t/2,1.6,.6,"navy"),e(["LOCKDOWN IN EFFECT","RETURN TO YOUR CELL"],28,2.15,8.02,0,1.8,.55,"red"),e(["ARC PROGRAM","KNOWLEDGE IS FREEDOM","Aptitude-Restricted Containment"],23,1.75,10.98,t,1.05,.8,"poster"),e(["C-01"],4.5,2.55,7.6,0,.4,.22,"white"),e(["GUARD OFFICE","STAFF ONLY"],37.6,2,8.02,0,.9,.42,"white"),e(["STORAGE B"],33.2,2,10.98,t,.8,.32,"white"),e(["MAINTENANCE"],43.3,2,10.98,t,.9,.32,"white"),e(["CHECKPOINT 02","ID REQUIRED BEYOND THIS POINT"],47.5,2.2,10.98,t,1.4,.5,"amber"),e(["DANGER","HIGH VOLTAGE"],40.02,2,13.4,t/2,.7,.45,"amber"),e(["SERVICE TUNNEL","NO INMATE ACCESS"],25.5,2.7,12.98,t,1.1,.36,"white"),e(["RESTRICTED AREA","AUTHORIZED PERSONNEL ONLY"],58.5,2.1,10.98,t,1.6,.5,"red"),e(["ELECTRICAL CONTROL","KEYCARD ACCESS"],62.6,2,8.02,0,1.1,.4,"amber"),e(["RECORDS"],70.3,2,10.98,t,.8,.3,"white"),e(["SALLY PORT","MAGNETIC LOCK — ARC CONTROLLED"],74.98,2.97,9.5,-t/2,1.5,.38,"red"),e(["EXIT GATE","FINAL ARC AUTHORIZATION"],86.98,2.97,9.5,-t/2,1.5,.38,"amber"),e(["WARNING","ARMED RESPONSE ZONE"],88.02,2.2,6,t/2,1.2,.5,"red");const i=ol(256,160,(o,l,c)=>{o.clearRect(0,0,l,c),o.strokeStyle="rgba(30,26,22,0.8)",o.lineWidth=3,o.lineCap="round";for(let h=0;h<8;h++){const u=14+h%4*58,d=18+Math.floor(h/4)*70;for(let f=0;f<(h===7?1:4);f++)o.beginPath(),o.moveTo(u+f*10,d+Math.random()*4),o.lineTo(u+f*10+Math.random()*3,d+46),o.stroke();h!==7&&(o.beginPath(),o.moveTo(u-6,d+34),o.lineTo(u+38,d+10),o.stroke())}}),n=new de({map:i,transparent:!0,depthWrite:!1}),s=new Ke(.75,.47),a=new Tt(s,n);a.position.set(3.015,1.25,3.4),a.rotation.y=t/2,this.root.add(a),this.disposables.push(i,n,s)}updateFlagVisuals(t){for(const e of this.flagVisuals)e.object.visible=t(e.flag)!==e.invert}dispose(){this.disposables.forEach(t=>t.dispose()),this.glowTex.dispose(),this.poolMat?.dispose(),this.root.removeFromParent()}}const Vs=new T;function ai(r,t,e,i,n,s){const a=2*Math.PI*n/4,o=Math.max(s-2*n,0),l=Math.PI/4;Vs.copy(t),Vs[i]=0,Vs.normalize();const c=.5*a/(a+o),h=1-Vs.angleTo(r)/l;return Math.sign(Vs[e])===1?h*c:o/(a+o)+c+c*(1-h)}class vh extends ot{constructor(t=1,e=1,i=1,n=2,s=.1){if(n=n*2+1,s=Math.min(t/2,e/2,i/2,s),super(1,1,1,n,n,n),n===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new T,l=new T,c=new T(t,e,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new T,v=.5/n;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*s,h[m+1]=c.y*Math.sign(o.y)+l.y*s,h[m+2]=c.z*Math.sign(o.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=ai(g,l,"z","y",s,i),d[p+1]=1-ai(g,l,"y","z",s,e);break;case 1:g.set(-1,0,0),d[p+0]=1-ai(g,l,"z","y",s,i),d[p+1]=1-ai(g,l,"y","z",s,e);break;case 2:g.set(0,1,0),d[p+0]=1-ai(g,l,"x","z",s,t),d[p+1]=ai(g,l,"z","x",s,i);break;case 3:g.set(0,-1,0),d[p+0]=1-ai(g,l,"x","z",s,t),d[p+1]=1-ai(g,l,"z","x",s,i);break;case 4:g.set(0,0,1),d[p+0]=1-ai(g,l,"x","y",s,t),d[p+1]=1-ai(g,l,"y","x",s,e);break;case 5:g.set(0,0,-1),d[p+0]=ai(g,l,"x","y",s,t),d[p+1]=1-ai(g,l,"y","x",s,e);break}}}const xh=.5,yh=.36,_h=.42,Xr={stand:1.35,crouch:.85};class $x{constructor(t,e,i){this.def=t;const n=e.m;this.yaw=t.yaw,this.root.position.set(t.x,t.y,t.z);const s=_u-t.y,a=new Tt(new ve(.075,.08,.02,16),n.plasticLight);a.position.y=s-.01;const o=new Tt(new ve(.016,.016,s,8),n.steelDark);o.position.y=s/2;const l=new Tt(new ve(.04,.045,.05,14),n.plastic);l.position.y=0,this.root.add(a,o,l,this.pan);for(const x of[-1,1]){const _=new Tt(new ot(.012,.09,.04),n.plastic);_.position.set(x*.085,-.06,0),this.pan.add(_)}this.pan.add(this.tilt),this.tilt.position.y=-.09;const c=new Tt(new vh(.14,.12,.3,3,.025),n.plasticLight);c.position.z=.06;const h=new Tt(new vh(.17,.014,.36,2,.006),n.plastic);h.position.set(0,.07,.09);const u=new Tt(new ve(.056,.056,.03,20),n.black);u.rotation.x=Math.PI/2,u.position.z=.22;const d=new Ye({color:726052,roughness:.06,metalness:.9}),f=new Tt(new ii(.038,18,10,0,Math.PI*2,0,Math.PI/2),d);f.rotation.x=Math.PI/2,f.position.z=.232,f.scale.set(1,.45,1);const g=new Ye({color:2099208,roughness:.3,emissive:3145728,emissiveIntensity:.4});for(let x=0;x<8;x++){const _=x/8*Math.PI*2,y=new Tt(new ii(.006,6,4),g);y.position.set(Math.cos(_)*.047,Math.sin(_)*.047,.237),this.tilt.add(y)}this.ledMat=new de({color:3211104});const v=new Tt(new ii(.009,8,6),this.ledMat);v.position.set(.05,.045,.212),this.glowMat=new wl({map:i,color:3211104,transparent:!0,blending:qi,depthWrite:!1,opacity:.8});const m=new uu(this.glowMat);m.scale.set(.09,.09,1),m.position.copy(v.position).z+=.005;const p=new Tt(new Rl(new pu([new T(0,0,-.09),new T(0,.03,-.15),new T(0,.12,-.08),new T(0,.16,0)]),12,.006,5),n.black);this.tilt.add(c,h,u,f,v,m,p),this.root.traverse(x=>{x.isMesh&&(x.castShadow=!1)}),this.spotMat=new de({map:i,color:16722458,transparent:!0,opacity:.22,blending:qi,depthWrite:!1}),this.spot=new Tt(new Ke(2.2,2.2),this.spotMat),this.spot.rotation.x=-Math.PI/2,this.spot.renderOrder=2,this.applyPose()}root=new pe;pan=new pe;tilt=new pe;ledMat;glowMat;spot;spotMat;t=Math.random()*10;sweepT=Math.random()*10;state="scan";yaw;pitch=_h;exposure=0;unseenFor=99;stateT=0;latched=!1;lastSweepDir=0;servoCue=!1;lensPos=new T;get floorSpot(){return this.spot}isActive(t){return!(this.def.disabledByFlag&&t.has(this.def.disabledByFlag))}applyPose(){this.pan.rotation.y=this.yaw-this.def.yaw,this.root.rotation.y=this.def.yaw,this.tilt.rotation.x=this.pitch}lens(t=this.lensPos){const e=Math.cos(this.pitch);return t.set(this.def.x+Math.sin(this.yaw)*.2*e,this.def.y-.09-Math.sin(this.pitch)*.2,this.def.z+Math.cos(this.yaw)*.2*e)}sees(t,e){if(e.hidden)return-1;const i=this.lens(),n=e.crouching?Xr.crouch:Xr.stand,s=e.x-i.x,a=e.z-i.z,o=n-i.y,l=Math.hypot(s,a),c=Math.hypot(l,o),h=this.def.range*(.6+.4*Math.min(1.2,e.visibility));if(c>h||l<.3)return-1;let u=Math.atan2(s,a)-this.yaw;u=Math.atan2(Math.sin(u),Math.cos(u));const d=Math.atan2(-o,l)-this.pitch;if(Math.abs(u)>xh||Math.abs(d)>yh||!t.lineOfSight(this.def.x,this.def.z,e.x,e.z))return-1;const f=Math.max(Math.abs(u)/xh,Math.abs(d)/yh);return Math.max(0,1-c/h)*.75+(1-f)*.25}update(t,e,i,n){if(this.t+=t,this.stateT+=t,this.servoCue=!1,!this.isActive(i))return this.state!=="off"&&(this.state="off",this.exposure=0,this.setLed(0,0)),this.spot.visible=!1,this.pitch+=(.95-this.pitch)*Math.min(1,t*1.5),this.applyPose(),"none";this.state==="off"&&(this.state="scan",this.stateT=0),this.spot.visible=!0;const s=this.sees(e,n);this.unseenFor=s>=0?0:this.unseenFor+t,this.latched&&this.unseenFor>4&&(this.latched=!1);let a="none";if(s>=0){const f=(.3+.95*s)*Math.min(1.25,n.visibility);this.exposure=Math.min(1,this.exposure+f*t)}else this.exposure=Math.max(0,this.exposure-t*(this.state==="alert"?.15:.35));this.state==="scan"&&s>=0&&this.exposure>.12&&!this.latched?(this.state="suspect",this.stateT=0,a="suspect",this.servoCue=!0):this.state==="suspect"?this.exposure>=1?(this.state="alert",this.stateT=0,this.latched=!0,a="alert"):this.exposure<=0&&(this.state="scan",this.stateT=0,a="lost"):this.state==="alert"&&this.stateT>6&&this.unseenFor>2&&(this.state="scan",this.stateT=0,this.exposure=0);const o=this.def.sweep+.4;let l,c=_h,h=.55;if((this.state==="suspect"||this.state==="alert")&&s>=0){const f=this.lens();l=Math.atan2(n.x-f.x,n.z-f.z);let g=l-this.def.yaw;g=Math.atan2(Math.sin(g),Math.cos(g)),l=this.def.yaw+Math.max(-o,Math.min(o,g));const v=n.crouching?Xr.crouch:Xr.stand;c=Math.max(.15,Math.min(.85,Math.atan2(f.y-v,Math.hypot(n.x-f.x,n.z-f.z)))),h=1.4}else if(this.state==="suspect"||this.state==="alert")l=this.yaw;else{this.sweepT+=t,l=this.def.yaw+Math.sin(this.sweepT*.42)*this.def.sweep;const f=Math.sign(Math.cos(this.sweepT*.42));f!==this.lastSweepDir&&(this.lastSweepDir!==0&&(this.servoCue=!0),this.lastSweepDir=f)}let u=l-this.yaw;u=Math.atan2(Math.sin(u),Math.cos(u)),this.yaw+=Math.sign(u)*Math.min(Math.abs(u),h*t),this.pitch+=(c-this.pitch)*Math.min(1,t*2.5),this.applyPose();const d=Math.min(this.def.range*.8,(this.def.y-.1)/Math.tan(Math.max(.12,this.pitch)));if(this.spot.position.set(this.def.x+Math.sin(this.yaw)*d,.02,this.def.z+Math.cos(this.yaw)*d),this.state==="scan"){const f=this.t%2<.12;this.setLed(3211104,f?1:.12),this.spotMat.color.setHex(16722458),this.spotMat.opacity=.16}else this.state==="suspect"?(this.setLed(16752672,.75+.25*Math.sin(this.t*10)),this.spotMat.color.setHex(16747034),this.spotMat.opacity=.22+this.exposure*.15):this.state==="alert"&&(this.setLed(16719904,this.t*4%1<.5?1:.25),this.spotMat.color.setHex(16718352),this.spotMat.opacity=.38);return a}setLed(t,e){this.ledMat.color.setHex(t).multiplyScalar(Math.max(.08,e)),this.glowMat.color.setHex(t),this.glowMat.opacity=.85*e}}const ls=3,Mh=30,bh=6,Yr=10,co=15,wh={low:4,medium:6,high:8},jx={crouch:1.3,stand:4.5,sprint:9.5},$r=[{seed:7,surname:"Krause",height:1.9,build:1.14},{seed:20,surname:"Morrow",height:1.84,build:1.06}];class Kx{renderer;scene=new cu;camera;clock=new yu;state="menu";settings;prefs;save;audio;ui;fx;input;grid=new Sv;mats;lights;map;doors;terminals;pickups;notes;cabinet;breaker;hidingSpots;cameras;camToastAt=new Map;mapView;post;dust=new Xv;dangerFx=0;basePixelRatio=1;resScale=1;fpsEma=60;perfLow=0;perfHigh=0;guards;inmates;npcWorld;frustum=new ha;projView=new zt;collision;nav;interactables=[];byHitbox=new Map;hitboxes=[];flashlight;glowTex=Hu();flagDoor=new Map;player;flags=new cx;inventory=new ix;progression=new hx(this.flags);questions;noise=new dv;ctx;gw;strikes=0;elapsed=0;runAnswers=[];hidden=null;hideLook={yaw:0,pitch:0,baseYaw:0};hideT=0;grace=0;cutT=0;alarmT=0;penaltyFlash=0;autosaveT=0;unlockedFor=0;currentArea="";visited=new Set;lastObjective="";target=null;runActive=!1;menuT=0;raycaster=new lv;tmpV=new T;hud;panel;menu=null;results=null;pauseEl=null;introEl=!1;debugEl=null;fps={frames:0,t:0,value:0};constructor(t){this.save=t.save,this.audio=t.audio,this.audio.occluded=n=>this.occludedFromPlayer(n),this.ui=t.ui,this.fx=t.fx,this.settings=this.save.loadSettings(),this.prefs=this.save.loadPrefs(),this.questions=new Fr(this.prefs);const e=this.settings.quality;this.renderer=new Ug({canvas:t.canvas,antialias:e!=="low",powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=Le,this.renderer.info.autoReset=!1,this.renderer.toneMapping=hl,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.enabled=e==="high",this.renderer.shadowMap.type=Rh,this.scene.background=new Vt(263431),this.scene.fog=new bl(329482,.042),this.camera=new Xe(this.settings.fov,16/9,.05,48),this.scene.add(this.camera),this.scene.add(new rv(4608874,789776,.55));const i=new Qo(this.renderer);this.scene.environment=i.fromScene(new Yv,.04).texture,this.scene.environmentIntensity=.12,i.dispose(),this.post=new qv(this.renderer,this.scene,this.camera),this.post.setQuality(e),this.scene.add(this.dust.points),this.flashlight=new vu(16773336,0,17,.46,.6,1.7),this.flashlight.position.set(.16,-.14,.05),this.flashlight.target.position.set(.05,-.12,-1),this.flashlight.shadow.mapSize.set(1024,1024),this.flashlight.shadow.camera.near=.2,this.flashlight.shadow.bias=-.0015,this.camera.add(this.flashlight,this.flashlight.target),this.mats=new Ox(e),this.lights=new Nx(this.scene,this.grid,wh[e]),this.lights.setFlagReader(n=>this.flags.has(n)),this.map=new Yx(this.grid,this.mats,this.lights),this.scene.add(this.map.root),this.doors=da.map(n=>new zr(n,this.mats,this.grid)),this.terminals=eh.map(n=>new Rx(n,this.mats)),this.pickups=cv.map(n=>new Px(n,this.mats,this.glowTex)),this.notes=hv.map(n=>new Dx(n,this.mats)),this.cabinet=new Ix(this.mats,33.6,2.25,0),this.breaker=new kx(this.mats,40.12,1.3,15.6,Math.PI/2),this.hidingSpots=Su.map(n=>new Ux(n,this.mats)),this.cameras=uv.map(n=>new $x(n,this.mats,this.glowTex));for(const n of[...this.doors,...this.terminals,...this.pickups,...this.notes,this.cabinet,this.breaker,...this.hidingSpots,...this.cameras])this.scene.add(n.root);for(const n of this.cameras)this.scene.add(n.floorSpot);for(const n of[...this.doors,...this.hidingSpots,...this.cameras])Pv(n.root);this.collision=new lx(this.grid,this.map.colliders);for(const n of this.hidingSpots)n.collider&&this.collision.addStatic(n.collider);this.collision.addStatic({minX:33.2,maxX:34,minZ:2,maxZ:2.5}),this.nav=new tx(this.grid),this.guards=ih.map((n,s)=>{const a=new wv(this.mats,!0,$r[s%$r.length]);this.scene.add(a.root);const o=new vv(n,1337+s*97);return{ai:o,model:a,mood:"",prevYaw:o.yaw,voice:$r[s%$r.length].surname.toLowerCase(),prevState:"patrol",shoutT:0}}),this.inmates=Zv.map(n=>{const s=new Kv(n);return this.scene.add(s.root),s});for(const n of[...this.doors,...this.terminals,...this.pickups,...this.notes,this.cabinet,this.breaker,...this.hidingSpots])this.interactables.push(n),this.byHitbox.set(n.hitbox,n),this.hitboxes.push(n.hitbox);for(const n of this.doors){const s=n.def.lock;if(s?.type==="flag"&&this.flagDoor.set(s.flag,n),s?.type==="terminal"){const a=eh.find(o=>o.id===s.terminal);a&&this.flagDoor.set(a.grants,n)}}e==="high"&&this.enableShadows(),this.input=new ex(t.canvas),this.player=new ox(this.camera,this.input,this.collision,this.settings),this.player.onFootstep=n=>{const s=this.grid.areaAt(Math.floor(n.x),Math.floor(n.z));this.audio.footstep(n.loudness,s?.floor??"concrete"),this.noise.emit(n.x,n.z,jx[n.stance],"footstep")},this.ctx={inventory:this.inventory,flags:this.flags,audio:this.audio,noise:this.noise,toast:(n,s,a)=>this.hud.toast(n,s,a),openTerminal:n=>this.openTerminal(n),readNote:n=>this.readNote(n),hide:n=>this.toggleHide(n),playerPos:()=>this.player.pos,tileOccupied:(n,s)=>this.tileOccupied(n,s)},this.gw={grid:this.grid,nav:this.nav,player:{x:0,z:0,visibility:1,hidden:null,active:!1},hidingSpots:this.hidingSpots,doorAt:(n,s)=>this.grid.door(n,s),openDoor:n=>{const s=n;s.targetOpen||s.locked||(s.open(null,!1),this.audio.door(s.def.kind,s.center,!0))},onCatch:(n,s)=>this.onCaught(n,s),onSpotted:n=>{if(this.state!=="playing")return;const s=this.guards.find(o=>o.ai===n),a=!!s&&this.audio.guardVoice(s.voice,"spot",n.pos,this.occludedFromPlayer(n.pos),!0);s&&(s.shoutT=4+Math.random()*3),this.audio.spotted(n.pos,!a),this.hud.toast("You have been spotted — run or hide!","warn",2600)},onStep:()=>{},onSearchSpot:(n,s)=>{const a=s;this.guards.find(o=>o.ai===n)?.model.reach(),a.swing(),this.audio.door(a.def.kind==="locker"?"locker":"swing",a.def,!0)}},this.noise.subscribe(n=>{const s=this.gw.player,a=s.active;s.active=this.runActive;for(const o of this.guards)o.ai.hear(n,this.gw);s.active=a}),this.flags.onSet(n=>this.onFlag(n)),this.inventory.onChange(()=>{const n=this.inventory.list(),s=n.length?n[n.length-1].id:void 0;this.hud.setInventory(n,this.lastInvCount<n.length?s:void 0),this.lastInvCount=n.length}),this.hud=new _x(this.ui),this.mapView=new Cv(this.ui,this.grid),this.hud.show(!1),this.panel=new Tx(this.ui),this.input.onLockChange(n=>{!n&&this.state==="playing"&&!this.testMode&&this.pause()}),this.input.onFallback(()=>{this.hud.toast("This browser blocked mouse capture: hold the left mouse button and drag to look. Esc pauses.","info",8e3)}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="playing"&&this.pause()}),window.addEventListener("resize",()=>this.resize()),window.addEventListener("beforeunload",()=>{this.runActive&&this.saveRun()}),new URLSearchParams(location.search).has("debug")&&(this.debugEl=document.createElement("div"),this.debugEl.style.cssText='position:absolute;left:8px;bottom:8px;font:11px/1.4 "IBM Plex Mono",monospace;color:#9fe;background:rgba(0,0,0,.6);padding:6px 8px;z-index:50;pointer-events:none;white-space:pre',this.ui.append(this.debugEl)),this.applySettings(this.settings,!1),this.resize(),this.resetWorld(),this.renderer.compile(this.scene,this.camera)}lastInvCount=0;testMode=!1;start(){this.showMenu(),this.renderer.setAnimationLoop(()=>this.frame())}applySettings(t,e=!0){const i=t.quality!==this.settings.quality;this.settings=t,e&&this.save.saveSettings(t),this.audio.applySettings(t),this.player.setSettings(t),this.camera.fov=t.fov,this.camera.updateProjectionMatrix(),document.getElementById("app")?.classList.toggle("reduced-motion",t.reducedMotion);const n=window.devicePixelRatio||1;if(this.basePixelRatio=t.quality==="low"?Math.min(n,1)*.8:t.quality==="medium"?Math.min(n,1.25):Math.min(n,1.5),i&&(this.resScale=1),this.renderer.setPixelRatio(this.basePixelRatio*this.resScale),i){this.post.setQuality(t.quality),this.lights.setPoolSize(wh[t.quality]);const s=t.quality==="high";s!==this.renderer.shadowMap.enabled&&(this.renderer.shadowMap.enabled=s,s&&this.enableShadows(),this.flashlight.castShadow=s,this.scene.traverse(a=>{const o=a.material;o&&(o.needsUpdate=!0)}))}this.resize()}enableShadows(){this.flashlight.castShadow=!0,this.scene.traverse(t=>{const e=t;if(!e.isMesh)return;const i=e.material;i.transparent||i.isMeshBasicMaterial||(e.castShadow=!0,e.receiveShadow=!0)})}governResolution(t){if(this.state!=="playing"||document.visibilityState!=="visible"||t<=0||t>.25)return;if(this.fpsEma+=(1/t-this.fpsEma)*.04,this.perfLow=this.fpsEma<48?this.perfLow+t:0,this.perfHigh=this.fpsEma>58?this.perfHigh+t:0,this.perfLow>4&&this.resScale<=.6&&this.settings.quality!=="low"){const i=this.settings.quality==="high"?"medium":"low";this.applySettings({...this.settings,quality:i}),this.perfLow=0,this.perfHigh=0,this.fpsEma=60,this.hud.toast(`Graphics set to ${i==="low"?"Low":"Medium"} for smoother play. You can change this in Settings.`,"info",5e3);return}let e=this.resScale;this.perfLow>2.5&&this.resScale>.6?e=Math.max(.6,this.resScale-.15):this.perfHigh>8&&this.resScale<1&&(e=Math.min(1,this.resScale+.1)),e!==this.resScale&&(this.resScale=e,this.perfLow=0,this.perfHigh=0,this.renderer.setPixelRatio(this.basePixelRatio*this.resScale),this.resize())}resize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.post.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}showMenu(){this.clearScreens(),this.state="menu",this.runActive=!1,this.hud.show(!1),this.input.releaseLock(),this.player.flashlightOn=!1,this.gw.player.active=!1,this.audio.setTension(0),this.setFade(0),this.fx.querySelector(".fx-alarm")?.classList.remove("on"),this.menu=new Mx(this.ui,{settings:this.settings,prefs:this.prefs,run:this.save.loadRun(),stats:this.save.loadStats(),timeAttack:this.save.loadTimeAttack()},{newGame:t=>this.newGame(t),continueGame:()=>this.continueGame(),timeAttack:t=>this.startTimeAttack(t),settingsChanged:t=>this.applySettings(t),prefsChanged:t=>{this.prefs=t,this.save.savePrefs(t)},resetProgress:()=>{this.save.resetAll(),this.settings=this.save.loadSettings(),this.prefs=this.save.loadPrefs(),this.applySettings(this.settings,!1),this.showMenu()},uiSound:()=>this.audio.beep(880,.035,.04)})}clearScreens(){this.menu?.dispose(),this.menu=null,this.results?.dispose(),this.results=null,this.pauseEl?.remove(),this.pauseEl=null,this.panel.isOpen&&this.panel.close(!0)}newGame(t){this.prefs=t,this.save.savePrefs(t),this.save.clearRun();const e=this.save.loadStats();e.runsStarted++,this.save.saveStats(e),this.resetWorld(),this.questions=new Fr(t),this.beginRun(),this.state="intro",this.introEl=!0,this.setFade(1),Sx(this.ui,()=>{this.introEl=!1,this.setFade(0),this.input.requestLock(),this.state="playing",this.hud.toast("Find a way out of your cell. Press H for a hint.","info",5e3)})}continueGame(){const t=this.save.loadRun();if(!t){this.newGame(this.prefs);return}this.resetWorld(),this.prefs=t.prefs??this.prefs,this.questions=new Fr(this.prefs),this.loadRun(t),this.beginRun(),this.input.requestLock(),this.state="playing",this.grace=2.5,this.hud.toast("Escape resumed","info")}beginRun(){this.clearScreens(),this.runActive=!0,this.hud.show(!0),this.hud.setStrikes(this.strikes,ls),this.hud.setHidden(null),this.hud.centerMessage(null),this.lastInvCount=this.inventory.ids().length,this.hud.setInventory(this.inventory.list()),this.player.flashlightOn=!0,this.lastObjective="",this.currentArea="",this.unlockedFor=0,this.autosaveT=0,this.grace=Math.max(this.grace,1.5)}resetWorld(){this.flags.clear(),this.inventory.clear(),this.lastInvCount=0;for(const t of this.doors)t.reset();for(const t of this.terminals)t.reset();for(const t of this.pickups)t.reset();for(const t of this.hidingSpots)t.setOccupied(!1);for(const t of this.guards)t.ai.reset();this.map.updateFlagVisuals(t=>this.flags.has(t)),this.strikes=0,this.elapsed=0,this.runAnswers=[],this.hidden=null,this.alarmT=0,this.lights.alarm=0,this.visited.clear(),this.player.teleport(es.x,es.z,es.yaw),this.player.frozen=!1,this.grace=0}serializeRun(){const t=this.hidden?this.hidden.exitPos:this.player.pos;return{version:1,savedAt:Date.now(),flags:this.flags.all(),inventory:this.inventory.ids(),openDoors:this.doors.filter(e=>e.targetOpen).map(e=>e.id),unlockedDoors:this.doors.filter(e=>!e.locked&&e.def.lock).map(e=>e.id),pickedItems:this.pickups.filter(e=>e.taken).map(e=>e.id),player:{x:t.x,z:t.z,yaw:this.player.yaw},strikes:this.strikes,elapsed:this.elapsed,answers:this.runAnswers,usedQuestions:this.questions.usedIds,prefs:this.prefs,terminals:Object.fromEntries(this.terminals.map(e=>[e.id,e.progress]))}}saveRun(){!this.runActive||this.flags.has("escaped")||this.save.saveRun(this.serializeRun())}loadRun(t){this.flags.load(t.flags),this.inventory.load(t.inventory);for(const i of this.doors){const n=t.openDoors.includes(i.id),s=t.unlockedDoors.includes(i.id)||!i.def.lock;(t.openDoors.includes(i.id)||t.unlockedDoors.includes(i.id))&&i.setState(n,s)}for(const i of this.pickups)i.taken=t.pickedItems.includes(i.id);for(const i of this.terminals)i.solved=this.flags.has(i.def.grants),i.progress=i.solved?i.def.questions:Math.min(i.def.questions-1,t.terminals?.[i.id]??0);this.strikes=t.strikes,this.elapsed=t.elapsed,this.runAnswers=t.answers??[],this.questions.markUsed(t.usedQuestions??[]),this.collision.isFree(t.player,ea)&&this.player.teleport(t.player.x,t.player.z,t.player.yaw);for(const i of ir)this.flags.has(`visited_${i.id}`)&&this.visited.add(i.id);this.map.updateFlagVisuals(i=>this.flags.has(i))}onFlag(t){const e=this.flagDoor.get(t);e&&(e.unlock(),e.open(this.ctx,!1)),t==="override"&&(this.hud.toast("Lockdown override engaged — maglocks released, cameras offline","good",4500),this.audio.powerUp({x:61.5,z:2.75})),t==="power"&&this.hud.toast("Power restored to Checkpoint 02","good"),this.map.updateFlagVisuals(i=>this.flags.has(i)),this.runActive&&!t.startsWith("visited_")&&(this.autosaveT=14)}frame(){const t=this.clock.getDelta(),e=Math.min(t,.05);switch(this.governResolution(t),this.fps.frames++,this.fps.t+=e,this.fps.t>=.5&&(this.fps.value=Math.round(this.fps.frames/this.fps.t),this.fps.frames=0,this.fps.t=0),this.state){case"menu":case"results":case"timeattack":this.updateMenuCamera(e),this.simulate(e);break;case"playing":this.updatePlaying(e);break;case"terminal":case"note":this.elapsed+=e,this.hud.setTimer(this.settings.showTimer?this.elapsed:null,this.penaltyFlash>0);break;case"caught":this.updateCaught(e);break;case"escaped":this.updateEscaped(e);break}this.updateAmbient(e),this.input.endFrame(),this.renderer.info.reset(),this.post.render(e),this.debugEl&&this.renderDebug()}simulate(t){const e=this.gw.player,i=this.state==="playing"&&this.grace<=0;e.active=i,e.x=this.hidden?this.hidden.def.x:this.player.pos.x,e.z=this.hidden?this.hidden.def.z:this.player.pos.z,e.visibility=this.player.visibility,e.hidden=this.hidden,this.noise.update(t);for(const a of this.guards){if(a.ai.update(t,this.gw),this.state==="caught")break;const o=a.model;o.root.position.set(a.ai.pos.x,0,a.ai.pos.z),o.root.rotation.y=a.ai.yaw;let l=a.ai.yaw-a.prevYaw;l=Math.atan2(Math.sin(l),Math.cos(l)),a.prevYaw=a.ai.yaw;const c=o.animate(t,a.ai.speed,a.ai.lookYaw,a.ai.state==="chase",{yawRate:t>0?l/t:0,alert:a.ai.state!=="patrol"});if(c.length&&(this.runActive||this.state==="menu"))for(const u of c){const d=o.footPos(u.side,this.tmpV),f=this.grid.areaAt(Math.floor(d.x),Math.floor(d.z))?.floor;this.audio.guardStep({x:d.x,z:d.z},this.occludedFromPlayer(a.ai.pos),u.run,f==="metal",u.strength)}this.runActive&&this.guardBarks(a,t);const h=a.ai.state==="chase"?"hunting":a.ai.state==="patrol"&&a.ai.awareness<.3?"calm":"suspicious";h!==a.mood&&(a.mood=h,o.setMood(h))}for(const a of this.doors)a.update(t);const n=performance.now()/1e3;for(const a of this.terminals)a.update(t,this.flags,n);for(const a of this.pickups)a.update(t,this.flags);this.cabinet.update(t,this.flags),this.breaker.update(this.flags);for(const a of this.hidingSpots)a.update(t);this.updateInmates(t);const s={x:e.x,z:e.z,hidden:!!this.hidden||!i,visibility:e.visibility,crouching:this.player.crouching};for(const a of this.cameras){const o=a.update(t,this.grid,this.flags,s),l={x:a.def.x,z:a.def.z},c=Math.hypot(a.def.x-this.camera.position.x,a.def.z-this.camera.position.z)<14;if(a.servoCue&&c&&this.audio.servo(l,this.occludedFromPlayer(l)),!!i)if(o==="suspect"){this.audio.cameraSuspect(l);const h=performance.now();h-(this.camToastAt.get(a.def.id)??-1e9)>15e3&&(this.camToastAt.set(a.def.id,h),this.hud.toast("A security camera has noticed you — get out of its view","info",2600))}else o==="alert"&&this.cameraAlert(a)}}updateInmates(t){const e=this.camera;e.updateMatrixWorld(),this.projView.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projView),this.npcWorld||(this.npcWorld={cam:e.position,camDir:new T,frustum:this.frustum,audio:this.audio,guards:[],playerActive:!1,flashlightOn:!1});const i=this.npcWorld;e.getWorldDirection(i.camDir),i.playerActive=this.state==="playing"&&!this.hidden,i.flashlightOn=this.player.flashlightOn,i.guards=this.guards.map(n=>({x:n.ai.pos.x,z:n.ai.pos.z,chasing:n.ai.state==="chase"}));for(const n of this.inmates)n.update(t,i)}occludedFromPlayer(t){return!this.grid.lineOfSight(this.camera.position.x,this.camera.position.z,t.x,t.z)}guardBarks(t,e){const i=t.ai.state,n=t.ai.pos,s=Math.hypot(n.x-this.camera.position.x,n.z-this.camera.position.z),a=this.occludedFromPlayer(n);this.audio.trackVoice(t.voice,n,a),t.shoutT-=e,i!==t.prevState&&(t.prevState==="chase"&&i==="search"&&s<30&&this.audio.guardVoice(t.voice,"lost",n,a)&&(t.shoutT=8+Math.random()*6),i==="search"&&t.prevState!=="chase"&&(t.shoutT=Math.max(t.shoutT,3+Math.random()*4)),t.prevState=i),!(t.shoutT>0||s>32)&&(i==="chase"?this.audio.guardVoice(t.voice,"chase",n,a)?t.shoutT=5+Math.random()*5:t.shoutT=.6:i==="search"&&s<22&&(this.audio.guardVoice(t.voice,"search",n,a)?t.shoutT=11+Math.random()*9:t.shoutT=1))}toggleMap(t){const e=t??!this.mapView.isOpen;e!==this.mapView.isOpen&&(e?(this.mapView.open(this.player.pos.x,this.player.pos.z),this.player.frozen=!0,this.hud.setPrompt(null)):(this.mapView.close(),this.player.frozen=!!this.hidden||this.state!=="playing"),this.audio.paper(e))}updateAmbient(t){this.mapView.isOpen&&this.state!=="playing"&&this.toggleMap(!1),this.lights.alarm=Cn(this.lights.alarm,this.alarmT>0?1:0,3,t),this.lights.update(t,this.camera.position),this.audio.setListener(this.camera.position.x,this.camera.position.y,this.camera.position.z,-Math.sin(this.camera.rotation.y),-Math.cos(this.camera.rotation.y)),this.audio.update(t);const e=this.player.flashlightOn&&!this.hidden&&this.state!=="menu"&&this.state!=="results"&&this.state!=="timeattack";this.flashlight.intensity=Cn(this.flashlight.intensity,e?16:0,18,t),this.dust.update(t,this.camera,e&&this.settings.quality!=="low",this.renderer.getPixelRatio())}updateMenuCamera(t){this.menuT+=t*(this.settings.reducedMotion?.3:1);const e=64,i=this.menuT%e/e,n=4.5+i*22,s=9.5+Math.sin(this.menuT*.11)*.35;this.camera.position.set(n,1.72+Math.sin(this.menuT*.5)*.02,s),this.tmpV.set(n+5,1.35,9.5+Math.sin(this.menuT*.17)*2.2),this.camera.lookAt(this.tmpV);const a=Math.min(i,1-i)*e;this.state==="menu"&&this.setFade(a<1.2?1-a/1.2:0,!0)}updatePlaying(t){if(this.elapsed+=t,this.grace=Math.max(0,this.grace-t),this.alarmT=Math.max(0,this.alarmT-t),this.penaltyFlash=Math.max(0,this.penaltyFlash-t),this.fx.querySelector(".fx-alarm")?.classList.toggle("on",this.alarmT>0),this.unlockedFor=this.input.locked?0:this.unlockedFor+t,this.unlockedFor>.6&&!this.testMode&&!this.input.fallback){this.pause();return}if(this.input.wasPressed("Escape")&&!this.input.locked){this.pause();return}if(this.input.wasPressed("KeyM")&&this.inventory.has("prison_map")&&this.toggleMap(),this.mapView.isOpen&&this.mapView.update(t,this.player.pos.x,this.player.pos.z),this.hidden?this.updateHidden(t):this.player.update(t),this.simulate(t),this.state==="playing"){if(this.hidden?!this.mapView.isOpen&&(this.input.wasPressed("KeyE")||this.input.wasPressed("Space"))&&this.toggleHide(this.hidden):this.mapView.isOpen||this.updateInteraction(),this.player.pos.x>=sn&&!this.flags.has("escaped")){this.beginEscape();return}this.updateHUD(t),this.autosaveT+=t,this.autosaveT>=15&&(this.autosaveT=0,this.saveRun())}}updateHidden(t){const e=this.settings,i=.0022*e.mouseSensitivity,n=this.hidden,s=n.def.kind==="locker";this.hideLook.yaw=nl(this.hideLook.yaw-this.input.mouseDX*i,s?-.42:-.75,s?.42:.75),this.hideLook.pitch=nl(this.hideLook.pitch-this.input.mouseDY*i*(e.invertY?-1:1),s?-.32:-.35,s?.22:.3),this.hideT+=t,this.camera.position.copy(n.viewPos),e.reducedMotion||(this.camera.position.y+=Math.sin(this.hideT*1.5)*.004),this.camera.rotation.set(this.hideLook.pitch,this.hideLook.baseYaw+this.hideLook.yaw,0,"YXZ"),this.player.stamina=Math.min(1,this.player.stamina+t/4)}updateInteraction(){this.raycaster.setFromCamera(new ut(0,0),this.camera),this.raycaster.far=3.2;const t=this.raycaster.intersectObjects(this.hitboxes,!1);let e=null,i=null;for(const n of t){const s=this.byHitbox.get(n.object);if(!s||!Zx(n.object)||n.distance>(s.maxDistance??2.5))continue;if(this.occluded(n.point,s))break;const a=s.prompt(this.ctx);if(a){if(e&&e instanceof zr){e=s,i=a;break}if(!e&&(e=s,i=a,!(s instanceof zr&&s.targetOpen)))break}}this.target=e,this.hud.setPrompt(i),e&&this.input.wasPressed("KeyE")&&(e.interact(this.ctx),this.hud.setPrompt(this.state==="playing"&&!this.hidden?e.prompt(this.ctx):null))}occluded(t,e){const i=this.camera.position.x,n=this.camera.position.z,s=t.x-i,a=t.z-n,o=Math.hypot(s,a);if(o<.05)return!1;const l=Math.floor(t.x),c=Math.floor(t.z),h=e instanceof zr?e.tiles:[];return this.grid.raycast(i,n,s,a,o,(d,f)=>d===l&&f===c||h.some(([g,v])=>g===d&&v===f)?!1:this.grid.blocksReach(d,f))<o-.02}updateHUD(t){const e=this.progression.current();if(e){const{done:h,total:u}=this.progression.progress();if(this.hud.setObjective(e.title,e.hint,h,u,this.lastObjective!==""&&this.lastObjective!==e.id),this.lastObjective!==e.id){if(this.lastObjective){this.audio.beep(1500,.08,.06);const d=this.save.loadStats(),f=new Set([...d.completedObjectives,...this.progression.completedIds()]);d.completedObjectives=[...f],this.save.saveStats(d)}this.lastObjective=e.id}}this.hud.tickHint(t,this.input.isDown("KeyH")),this.hud.setTimer(this.settings.showTimer?this.elapsed:null,this.penaltyFlash>0),this.hud.setStamina(this.player.stamina,this.player.sprinting);const i=`${this.player.crouching}|${this.player.flashlightOn}`;i!==this.lastStance&&(this.lastStance=i,this.hud.setStance(this.player.crouching,this.player.flashlightOn));let n=0,s="",a=!1,o=0;for(const h of this.guards){const u=h.ai;n=Math.max(n,u.awareness);const d=u.state==="chase"?4:u.state==="search"||u.state==="checkSpot"?3:u.state==="investigate"?2:u.awareness>.05?1:0;d>o&&(o=d)}a=o===4,s=["","NOTICED","SUSPICIOUS","SEARCHING","HUNTED"][o],this.hud.setAwareness(a?1:n,a,s);let l=0;for(const h of this.guards)l=Math.max(l,1-Math.min(1,Math.hypot(h.ai.pos.x-this.player.pos.x,h.ai.pos.z-this.player.pos.z)/12));this.audio.setTension(a?1:Math.max(n*.75,l*.35,o>=3?.55:0)),this.dangerFx=Cn(this.dangerFx,a?1:o>=3?.45:n*.3,2,t),this.post.setDanger(this.dangerFx);const c=this.grid.areaIdAtWorld(this.player.pos.x,this.player.pos.z);if(c&&c!==this.currentArea){this.currentArea=c;const h=ir.find(u=>u.id===c);this.hud.setArea(h.name),this.visited.has(c)||(this.visited.add(c),this.flags.set(`visited_${c}`),this.visited.size>1&&this.hud.announceArea(h.name))}}lastStance="";tileOccupied(t,e){const i=(n,s,a)=>n>t-a&&n<t+1+a&&s>e-a&&s<e+1+a;return i(this.player.pos.x,this.player.pos.z,ea)?!0:this.guards.some(n=>i(n.ai.pos.x,n.ai.pos.z,.3))}openTerminal(t){if(this.state!=="playing")return;this.state="terminal",this.player.frozen=!0,this.hud.setPrompt(null),this.input.releaseLock();let e=!1;const i=t.def.questions;this.panel.open({title:t.def.name,subtitle:i>1?`${i} authorizations`:"Single authorization",needed:i,progress:()=>t.progress,draw:()=>this.questions.draw({tier:t.def.tier,preferredSection:t.def.preferredSection}),onAnswer:(n,s,a)=>(this.recordAnswer(n,s,a),s?(t.progress++,t.progress>=i?(t.solved=!0,this.flags.set(t.def.grants),{finished:!0,lockout:!1}):{finished:!1,lockout:!1}):(e=!0,this.elapsed+=Mh,this.penaltyFlash=2.5,this.audio.alarm({x:t.def.x,z:t.def.z},3),{finished:!1,lockout:!0,consequences:["Alarm triggered — guards are heading here",`+${Mh} s added to your time`,`Terminal locked for ${bh} s`,i>1?`Authorizations kept: ${t.progress}/${i}`:"You can try again with a new question"]})),onClose:n=>{n&&this.questions.release(n.id),e&&(t.lockoutUntil=performance.now()/1e3+bh,this.noise.emit(t.def.x,t.def.z,45,"alarm",!0),this.alarmT=3.5,this.hud.toast("ALARM — guards are on their way. Move!","warn",4e3)),this.player.frozen=!1,this.state="playing",this.unlockedFor=0,this.input.requestLock(),this.autosaveT=14},sfx:{click:()=>this.audio.keyClick(),correct:()=>this.audio.correct(),wrong:()=>this.audio.wrong()},finishLabel:"Close terminal"})}recordAnswer(t,e,i){const n={questionId:t.id,section:t.section,domain:t.domain,difficulty:t.difficulty,correct:e,timeMs:Math.round(i),timestamp:Date.now()};return this.runAnswers.push(n),this.save.recordAnswer(n),n}readNote(t){this.state==="playing"&&(this.state="note",this.player.frozen=!0,this.hud.setPrompt(null),this.flags.set(`read_${t.id}`),bx(this.ui,t,()=>{this.state==="note"&&(this.state="playing",this.player.frozen=!1,this.unlockedFor=0,this.input.locked||this.input.requestLock())}))}toggleHide(t){if(this.hidden){const e=this.hidden;this.hidden=null,e.setOccupied(!1),e.swing(),this.audio.hideToggle(!1,e.def.kind);const i=this.collision.isFree(e.exitPos,ea)?e.exitPos:{x:e.def.x+Math.sin(e.def.yaw)*.9,z:e.def.z+Math.cos(e.def.yaw)*.9};this.player.teleport(i.x,i.z,this.hideLook.baseYaw+this.hideLook.yaw),this.player.frozen=!1,e.def.kind==="bed"&&(this.player.crouching=!0),this.hud.setHidden(null),this.noise.emit(i.x,i.z,2.5,"item");return}this.hidden=t,this.player.frozen=!0,t.setOccupied(!0),t.swing(),this.audio.hideToggle(!0,t.def.kind),this.hideLook={yaw:0,pitch:t.def.kind==="bed"?.05:0,baseYaw:t.def.yaw+Math.PI},this.hud.setHidden(t.def.kind),this.hud.setPrompt(null),this.noise.emit(t.def.x,t.def.z,2.5,"item");for(const e of this.guards)e.ai.notifyHide(t,this.gw)}cameraAlert(t){this.noise.emit(this.player.pos.x,this.player.pos.z,40,"camera",!0),this.audio.cameraDetect({x:t.def.x,z:t.def.z}),setTimeout(()=>this.audio.alarm({x:t.def.x,z:t.def.z},2.2),300),this.alarmT=3,this.hud.toast("A security camera spotted you — guards alerted","warn",3500);const e=[...this.guards].sort((i,n)=>Math.hypot(i.ai.pos.x-t.def.x,i.ai.pos.z-t.def.z)-Math.hypot(n.ai.pos.x-t.def.x,n.ai.pos.z-t.def.z))[0];e&&setTimeout(()=>this.audio.guardVoice(e.voice,"alarm",e.ai.pos,this.occludedFromPlayer(e.ai.pos)),1400)}onCaught(t,e){if(this.state!=="playing"||this.grace>0||e&&this.hidden?.id!==e.id)return;this.state="caught",this.cutT=0;const i=this.guards.find(a=>a.ai===t);i?.model.grab(),i&&this.audio.guardVoice(i.voice,"catch",t.pos,!1,!0),this.strikes++,this.audio.caught(),this.audio.setTension(1),this.hidden&&(this.hidden.setOccupied(!1),this.hidden.swing(),this.hidden=null,this.hud.setHidden(null)),this.player.frozen=!0,this.hud.setPrompt(null);const n=t.pos.x-this.player.pos.x,s=t.pos.z-this.player.pos.z;this.caughtYaw=Math.atan2(-n,-s),this.saveRun()}caughtYaw=0;updateCaught(t){this.cutT+=t,this.elapsed+=t;const e=this.camera;let n=this.caughtYaw-e.rotation.y;if(n=Math.atan2(Math.sin(n),Math.cos(n)),e.rotation.set(Cn(e.rotation.x,.05,6,t),e.rotation.y+n*Math.min(1,t*7),0,"YXZ"),this.simulateModelsOnly(t),this.cutT>.7&&this.setFade(Math.min(1,(this.cutT-.7)/.6)),this.cutT>1&&this.cutT-t<=1&&(this.hud.centerMessage("CAUGHT",this.strikes>=ls?`Strike ${this.strikes} of ${ls}. There is no fourth chance.`:`Strike ${this.strikes} of ${ls} — they drag you back to your cell.`),this.hud.setStrikes(this.strikes,ls)),this.cutT>3.6){if(this.hud.centerMessage(null),this.strikes>=ls){this.save.clearRun(),this.runActive=!1,this.showResults("caught");return}this.player.teleport(es.x,es.z,es.yaw),this.player.frozen=!1,ih.forEach((s,a)=>this.guards[a].ai.resetTo(s.start.x+.5,s.start.y+.5,0)),this.alarmT=0,this.grace=3,this.state="playing",this.unlockedFor=0,this.setFade(0),this.saveRun(),this.hud.toast("Back in your cell. The guards have returned to their rounds.","info",4e3)}}simulateModelsOnly(t){for(const e of this.guards)e.model.animate(t,0,e.ai.lookYaw,!1);for(const e of this.doors)e.update(t)}beginEscape(){this.flags.set("escaped"),this.state="escaped",this.cutT=0,this.audio.escape(),this.audio.setTension(0),this.hud.setPrompt(null);const t=this.save.loadStats();t.escapes++,t.bestEscapeTime=t.bestEscapeTime===null?this.elapsed:Math.min(t.bestEscapeTime,this.elapsed),t.completedObjectives=[...new Set([...t.completedObjectives,...this.progression.completedIds()])],this.save.saveStats(t),this.save.clearRun(),this.escapeBest=t.bestEscapeTime===this.elapsed}escapeBest=!1;updateEscaped(t){this.cutT+=t,this.player.frozen=!1;const e=this.player.forward();this.player.pos.x+=e.x*t*1.2*Math.max(0,1-this.cutT/3),this.player.pos.z+=e.z*t*1.2*Math.max(0,1-this.cutT/3),this.player.frozen=!0,this.camera.position.x=this.player.pos.x,this.camera.position.z=this.player.pos.z,this.fx.querySelector(".fx-fade")?.classList.add("white"),this.setFade(Math.min(1,this.cutT/2.2)),this.cutT>1&&this.cutT-t<=1&&this.hud.centerMessage("ESCAPED","Blackridge Correctional Facility is behind you."),this.cutT>3.8&&(this.hud.centerMessage(null),this.runActive=!1,this.showResults("escaped"),this.fx.querySelector(".fx-fade")?.classList.remove("white"))}showResults(t,e={}){this.clearScreens(),this.state="results",this.hud.show(!1),this.input.releaseLock(),this.setFade(.55);const{done:i,total:n}=this.progression.progress();this.results=new Ex(this.ui,{outcome:t,timeSec:this.elapsed,answers:this.runAnswers,objectivesDone:i,objectivesTotal:n,strikes:this.strikes,bestNote:t==="escaped"&&this.escapeBest?"New personal best escape time.":void 0,...e},()=>this.showMenu(),()=>{t==="time-attack"?this.startTimeAttack(this.prefs):this.newGame(this.prefs)})}pause(){this.state==="playing"&&(this.state="paused",this.saveRun(),this.audio.setTension(0),this.hud.setPrompt(null),this.pauseEl=wx(this.ui,this.settings,{resume:()=>{this.pauseEl?.remove(),this.pauseEl=null,this.state="playing",this.unlockedFor=0,this.clock.getDelta(),this.input.requestLock()},settingsChanged:t=>this.applySettings(t),quit:()=>{this.saveRun(),this.showMenu()},restart:()=>{this.pauseEl?.remove(),this.pauseEl=null,this.newGame(this.prefs)}}))}startTimeAttack(t){this.prefs=t,this.save.savePrefs(t),this.clearScreens(),this.state="timeattack",this.setFade(.6);const e=new Fr(t);let i=0,n=0;const s=[],a=performance.now(),o=()=>i<3?"easy":i<7?"medium":"hard";this.panel.open({title:"ARC TRAINING // TIME ATTACK",subtitle:`${Yr} challenges · +${co} s per miss`,needed:Yr,progress:()=>i,draw:()=>e.draw({tier:o()}),onAnswer:(l,c,h)=>{i++,c||n++;const u={questionId:l.id,section:l.section,domain:l.domain,difficulty:l.difficulty,correct:c,timeMs:Math.round(h),timestamp:Date.now()};return s.push(u),this.save.recordAnswer(u),{finished:i>=Yr,lockout:!c,consequences:c?[]:[`+${co} s penalty`]}},onClose:()=>{if(i<Yr){this.showMenu();return}const l=(performance.now()-a)/1e3+n*co,c=Math.round((i-n)/i*100),h=this.save.loadTimeAttack(),u=h.bestTime===null||l<h.bestTime;u&&this.save.saveTimeAttack({bestTime:l,bestAccuracy:c}),this.runAnswers=s,this.elapsed=l,this.showResults("time-attack",{bestNote:u?"New personal best!":`Best: ${Math.floor(h.bestTime/60)}:${String(Math.floor(h.bestTime%60)).padStart(2,"0")}`})},sfx:{click:()=>this.audio.keyClick(),correct:()=>this.audio.correct(),wrong:()=>this.audio.wrong()},finishLabel:"See results",continueAfterWrong:!0})}setFade(t,e=!1){const i=this.fx.querySelector(".fx-fade");i&&(i.style.transition=e?"none":"",i.style.opacity=String(t))}renderDebug(){const t=this.renderer.info,e=this.guards.map(i=>`${i.ai.id}: ${i.ai.state} a=${i.ai.awareness.toFixed(2)} ${i.ai.debug}`).join(`
`);this.debugEl.textContent=`${this.fps.value} fps · ${t.render.calls} calls · ${t.render.triangles} tris
state ${this.state} · pos ${this.player.pos.x.toFixed(1)}, ${this.player.pos.z.toFixed(1)}
${e}`}isSolid(t,e){return this.grid.tile(t,e)===ci}get debugState(){return{state:this.state,flags:this.flags.all(),inventory:this.inventory.ids(),strikes:this.strikes,elapsed:this.elapsed,objective:this.progression.current()?.id??null,fps:this.fps.value,target:this.target?.id??null,pos:{...this.player.pos},hidden:this.hidden?.id??null,guards:this.guards.map(t=>({id:t.ai.id,state:t.ai.state,x:t.ai.pos.x,z:t.ai.pos.z,awareness:t.ai.awareness})),objectivesTotal:Ys.length}}}function Zx(r){for(let t=r?.parent??null;t;t=t.parent)if(!t.visible)return!1;return!0}const Sh="./audio/";class Jx{ctx=null;master;music;sfx;reverb;reverbIn;noise;brown;tensionGain;droneFilter;ambienceOn=!1;tension=0;tensionTarget=0;heartbeatTimer=0;clankTimer=6;listenerPos={x:0,z:0};settings=null;alarmUntil=0;raw=new Map;groups={};buffers=new Map;lastPick=new Map;voiceBusyUntil=0;voiceHandles=new Map;groanTimer=20;occluded=null;constructor(){typeof fetch>"u"||typeof window>"u"||fetch(`${Sh}manifest.json`).then(t=>t.ok?t.json():{}).then(t=>{this.groups=t;for(const e of Object.values(t))for(const i of e)this.raw.set(i,fetch(Sh+i).then(n=>n.ok?n.arrayBuffer():null).catch(()=>null));this.ctx&&this.decodeAll()}).catch(()=>{})}decodeAll(){const t=this.ctx;for(const[e,i]of this.raw)this.buffers.has(e)||i.then(n=>n?t.decodeAudioData(n.slice(0)):null).then(n=>{n&&this.buffers.set(e,n)}).catch(()=>{})}has(t){return!!this.groups[t.split("#")[0]]?.some(e=>this.buffers.has(e))}pick(t){const e=t.indexOf("#");if(e>0){const s=this.groups[t.slice(0,e)]?.[Number(t.slice(e+1))];return s&&this.buffers.get(s)||null}const i=this.groups[t]?.filter(s=>this.buffers.has(s));if(!i?.length)return null;let n=Math.floor(Math.random()*i.length);return i.length>1&&n===this.lastPick.get(t)&&(n=(n+1+Math.floor(Math.random()*(i.length-1)))%i.length),this.lastPick.set(t,n),this.buffers.get(i[n])}play(t,e={}){if(!this.ctx)return null;const i=this.pick(t);if(!i)return null;const n=this.ctx,s=n.currentTime+(e.delay??0),a=n.createBufferSource();a.buffer=i;const o=(e.rate??1)*(1+(e.rateJitter??.04)*(Math.random()*2-1));a.playbackRate.value=o;const l=n.createGain();l.gain.value=(e.gain??1)*(.92+Math.random()*.16);let c=e.bus==="music"?this.music:this.sfx,h=null,u=null;if(e.pos&&e.muffled===void 0&&this.occluded&&(e={...e,muffled:this.occluded(e.pos)}),e.pos?(h=n.createPanner(),h.panningModel=e.hrtf===!1?"equalpower":"HRTF",h.distanceModel="inverse",h.refDistance=1.6,h.rolloffFactor=1.15,h.maxDistance=70,Th(h,e.pos.x,e.y??1,e.pos.z,n.currentTime),h.connect(c),c=h,u=n.createBiquadFilter(),u.type="lowpass",u.frequency.value=this.airCutoff(e.pos,!!e.muffled),u.connect(c),c=u,e.muffled&&(l.gain.value*=.55)):e.muffled&&(u=n.createBiquadFilter(),u.type="lowpass",u.frequency.value=800,u.connect(c),c=u),l.connect(c),a.connect(l),e.reverb){const f=n.createGain();f.gain.value=e.reverb,l.connect(f),f.connect(this.reverbIn)}a.start(s);const d=s+i.duration/o;return{panner:h,air:u,end:d,stop:()=>{try{l.gain.setTargetAtTime(0,n.currentTime,.03),a.stop(n.currentTime+.15)}catch{}}}}airCutoff(t,e){const n=18e3/(1+Math.hypot(t.x-this.listenerPos.x,t.z-this.listenerPos.z)*.09);return e?Math.min(n,700):Math.max(1800,n)}move(t,e,i=1.65,n=!1){if(!t||!this.ctx||!t.panner||this.ctx.currentTime>t.end)return;const s=this.ctx.currentTime;t.panner.positionX?(t.panner.positionX.setTargetAtTime(e.x,s,.03),t.panner.positionY.setTargetAtTime(i,s,.03),t.panner.positionZ.setTargetAtTime(e.z,s,.03)):t.panner.setPosition(e.x,i,e.z),t.air?.frequency.setTargetAtTime(this.airCutoff(e,n),s,.08)}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.connect(e.destination),this.music=e.createGain(),this.music.connect(this.master),this.sfx=e.createGain(),this.sfx.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=this.impulse(2.8,2.2),this.reverbIn=e.createGain(),this.reverbIn.gain.value=.9,this.reverbIn.connect(this.reverb);const i=e.createGain();i.gain.value=.55,this.reverb.connect(i),i.connect(this.sfx),this.noise=this.makeNoise(2,"white"),this.brown=this.makeNoise(4,"brown"),this.settings&&this.applySettings(this.settings),this.decodeAll()}applySettings(t){if(this.settings=t,!this.ctx)return;const e=this.ctx.currentTime;this.master.gain.setTargetAtTime(t.muted?0:t.masterVolume,e,.05),this.music.gain.setTargetAtTime(t.musicVolume,e,.05),this.sfx.gain.setTargetAtTime(t.sfxVolume,e,.05)}makeNoise(t,e){const i=this.ctx,n=i.createBuffer(1,i.sampleRate*t,i.sampleRate),s=n.getChannelData(0);let a=0;for(let o=0;o<s.length;o++){const l=Math.random()*2-1;e==="white"?s[o]=l:(a=(a+.02*l)/1.02,s[o]=a*3.5)}return n}impulse(t,e){const i=this.ctx,n=i.sampleRate*t,s=i.createBuffer(2,n,i.sampleRate);for(let a=0;a<2;a++){const o=s.getChannelData(a);for(let l=0;l<n;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/n,e)}return s}out(t={}){const e=this.ctx;let i=t.bus==="music"?this.music:this.sfx;const n=e.createGain();if(t.pos){const s=e.createPanner();s.panningModel="equalpower",s.distanceModel="inverse",s.refDistance=1.8,s.rolloffFactor=1.1,s.maxDistance=60,Th(s,t.pos.x,t.y??1,t.pos.z,e.currentTime),s.connect(i),i=s}if(t.muffled){const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=650,s.connect(i),i=s}if(n.connect(i),t.reverb){const s=e.createGain();s.gain.value=t.reverb,n.connect(s),s.connect(this.reverbIn)}return n}env(t,e,i,n,s){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+s)}noiseBurst(t,e,i,n,s,a,o,l=.005){const c=this.ctx,h=c.createBufferSource();h.buffer=this.noise;const u=c.createBiquadFilter();u.type=n,u.frequency.value=s,u.Q.value=a;const d=c.createGain();this.env(d,e,o,l,i),h.connect(u),u.connect(d),d.connect(t),h.start(e,Math.random()*1.5,l+i+.05)}tone(t,e,i,n,s,a,o,l){const c=this.ctx,h=c.createOscillator();h.type=i,h.frequency.setValueAtTime(n,e),l&&h.frequency.exponentialRampToValueAtTime(l,e+a+o);const u=c.createGain();this.env(u,e,s,a,o),h.connect(u),u.connect(t),h.start(e),h.stop(e+a+o+.05)}metal(t,e,i,n,s){for(const[a,o]of[[1,1],[2.76,.6],[5.4,.35],[8.93,.2]])this.tone(t,e,"sine",i*a,n*o,.003,s/a**.4)}get ready(){return!!this.ctx&&this.ctx.state==="running"}setListener(t,e,i,n,s){if(this.listenerPos={x:t,z:i},!this.ctx)return;const a=this.ctx.listener,o=this.ctx.currentTime;a.positionX?(a.positionX.setTargetAtTime(t,o,.02),a.positionY.setTargetAtTime(e,o,.02),a.positionZ.setTargetAtTime(i,o,.02),a.forwardX.setTargetAtTime(n,o,.02),a.forwardY.setTargetAtTime(0,o,.02),a.forwardZ.setTargetAtTime(s,o,.02),a.upX.value=0,a.upY.value=1,a.upZ.value=0):(a.setPosition(t,e,i),a.setOrientation(n,0,s,0,1,0))}startAmbience(){if(!this.ctx||this.ambienceOn)return;this.ambienceOn=!0;const t=this.ctx,e=t.createBufferSource();e.buffer=this.brown,e.loop=!0;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=220;const n=t.createGain();n.gain.value=.22,e.connect(i),i.connect(n),n.connect(this.sfx),e.start();for(const[c,h]of[[60,.012],[120,.006]]){const u=t.createOscillator();u.frequency.value=c;const d=t.createGain();d.gain.value=h,u.connect(d),d.connect(this.sfx),u.start()}this.droneFilter=t.createBiquadFilter(),this.droneFilter.type="lowpass",this.droneFilter.frequency.value=320,this.droneFilter.Q.value=2;const s=t.createGain();s.gain.value=.05,this.droneFilter.connect(s),s.connect(this.music);for(const c of[55,55.4,82.4,130.8,155.6]){const h=t.createOscillator();h.type="sawtooth",h.frequency.value=c;const u=t.createGain();u.gain.value=c>100?.25:.5,h.connect(u),u.connect(this.droneFilter),h.start()}const a=t.createOscillator();a.frequency.value=.05;const o=t.createGain();o.gain.value=140,a.connect(o),o.connect(this.droneFilter.frequency),a.start(),this.tensionGain=t.createGain(),this.tensionGain.gain.value=0,this.tensionGain.connect(this.music);const l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=900,l.Q.value=1.5,l.connect(this.tensionGain);for(const c of[440,466.2,659.3,698.5]){const h=t.createOscillator();h.type="triangle",h.frequency.value=c;const u=t.createOscillator();u.frequency.value=5+Math.random()*3;const d=t.createGain();d.gain.value=.04;const f=t.createGain();f.gain.value=.05,u.connect(d),d.connect(f.gain),h.connect(f),f.connect(l),h.start(),u.start()}}setTension(t){this.tensionTarget=Math.max(0,Math.min(1,t))}update(t){if(!(!this.ctx||!this.ambienceOn)){if(this.tension+=(this.tensionTarget-this.tension)*Math.min(1,t*(this.tensionTarget>this.tension?3:.6)),this.tensionGain.gain.setTargetAtTime(this.tension*.9,this.ctx.currentTime,.1),this.droneFilter.Q.value=2+this.tension*6,this.tension>.25&&(this.heartbeatTimer-=t,this.heartbeatTimer<=0)){const e=70+this.tension*70;this.heartbeatTimer=60/e;const i=this.ctx.currentTime,n=this.out({bus:"music"});this.tone(n,i,"sine",62,.5*this.tension,.01,.16,40),this.tone(n,i+.18,"sine",55,.35*this.tension,.01,.2,38)}if(this.groanTimer-=t,this.groanTimer<=0){this.groanTimer=35+Math.random()*40;const e=Math.random()*Math.PI*2;this.play("groan",{pos:{x:this.listenerPos.x+Math.cos(e)*25,z:this.listenerPos.z+Math.sin(e)*25},y:3,muffled:!0,gain:.8,reverb:1.2,rate:.85,rateJitter:.1})}if(this.clankTimer-=t,this.clankTimer<=0){this.clankTimer=9+Math.random()*16;const e=Math.random()*Math.PI*2,i=18+Math.random()*15;this.distantClank(this.listenerPos.x+Math.cos(e)*i,this.listenerPos.z+Math.sin(e)*i)}}}footstep(t,e){if(!this.ctx)return;const i=this.ctx.currentTime,n=this.out({reverb:.15*t}),s=e==="metal"?1100:e==="tile"?700:420;this.noiseBurst(n,i,.09+t*.04,"bandpass",s*(.8+Math.random()*.4),1.2,.22*t),this.tone(n,i,"sine",90,.18*t,.004,.07,55),e==="metal"&&this.metal(n,i,380+Math.random()*80,.03*t,.25)}guardStep(t,e,i,n=!1,s=1){if(!this.ctx)return;const a=`step_${n?"metal":"hard"}_${i?"run":"walk"}`;if(this.play(a,{pos:t,y:.05,muffled:e,reverb:i?.32:.24,gain:(i?1.15:.85)*s,rateJitter:.05})){Math.random()<(i?.45:.18)&&this.play("keys",{pos:t,y:1,muffled:e,gain:i?.32:.16,delay:.03,rateJitter:.08});return}const o=this.ctx.currentTime,l=this.out({pos:t,y:.2,muffled:e??this.occluded?.(t),reverb:.35}),c=i?1.35:1;this.noiseBurst(l,o,.12,"bandpass",360+Math.random()*120,1.4,.6*c),this.tone(l,o,"sine",70,.55*c,.004,.12,42),this.noiseBurst(l,o+.02,.05,"highpass",3e3,.7,.08*c)}door(t,e,i,n){if(!this.ctx)return;const s=`door_${t}_${i?"open":"close"}`,a=t==="locker"?.7:t==="swing"||t==="cell"?.95:1.15;if(this.play(s,{pos:e,y:t==="locker"?1.3:1.2,muffled:n,reverb:t==="locker"?.2:.5,gain:a,rateJitter:.03,hrtf:!0}))return;if(t==="locker"){this.hideToggle(i);return}const o=this.ctx.currentTime,l=this.out({pos:e,y:1.2,reverb:.6});if(t==="swing"){const c=this.ctx.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(i?95:130,o),c.frequency.linearRampToValueAtTime(i?135:92,o+.7);const h=this.ctx.createOscillator();h.frequency.value=23;const u=this.ctx.createGain();u.gain.value=9,h.connect(u),u.connect(c.frequency);const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.value=950,d.Q.value=7;const f=this.ctx.createGain();this.env(f,o,.35,.08,.7),c.connect(d),d.connect(f),f.connect(l),c.start(o),h.start(o),c.stop(o+.9),h.stop(o+.9),i||(this.noiseBurst(l,o+.75,.2,"lowpass",500,.7,.8),this.metal(l,o+.75,140,.12,.6))}else{const c=t==="cell"?.9:1.6,h=this.ctx.createBufferSource();h.buffer=this.brown,h.loop=!0;const u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=t==="blast"?160:420;const d=this.ctx.createGain();d.gain.setValueAtTime(1e-4,o),d.gain.exponentialRampToValueAtTime(t==="blast"?1.4:.9,o+.1),d.gain.setValueAtTime(t==="blast"?1.4:.9,o+c-.1),d.gain.exponentialRampToValueAtTime(1e-4,o+c);const f=this.ctx.createOscillator();f.type="square",f.frequency.value=17;const g=this.ctx.createGain();g.gain.value=.35,f.connect(g),g.connect(d.gain),h.connect(u),u.connect(d),d.connect(l),h.start(o),f.start(o),h.stop(o+c+.05),f.stop(o+c+.05),t==="blast"&&this.tone(l,o,"sawtooth",45,.3,.2,c,38),this.metal(l,o+c,t==="blast"?70:160,.25,1.2),this.noiseBurst(l,o+c,.25,"lowpass",300,.7,.9)}}distantClank(t,e){if(!this.ctx)return;const i=this.ctx.currentTime,n=this.out({pos:{x:t,z:e},y:2,muffled:!0,reverb:1.4});Math.random()<.6?this.metal(n,i,120+Math.random()*200,.35,1.8):(this.noiseBurst(n,i,.4,"lowpass",300,.5,.8),this.metal(n,i+.05,90,.2,1.4))}pickup(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.out();this.noiseBurst(e,t,.06,"highpass",2500,.7,.15),this.tone(e,t+.02,"sine",880,.12,.005,.25),this.tone(e,t+.09,"sine",1318.5,.1,.005,.35)}beep(t=1250,e=.08,i=.12){this.ctx&&this.tone(this.out(),this.ctx.currentTime,"square",t,i*.5,.004,e)}keyClick(){this.ctx&&this.noiseBurst(this.out(),this.ctx.currentTime,.025,"highpass",3500,.7,.18,.001)}correct(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.out({reverb:.3});[523.25,659.25,783.99,1046.5].forEach((i,n)=>this.tone(e,t+n*.08,"triangle",i,.16,.006,.5))}wrong(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.out({reverb:.3}),i=this.ctx.createWaveShaper(),n=new Float32Array(256);for(let s=0;s<256;s++){const a=s/128-1;n[s]=Math.tanh(a*4)}i.curve=n,i.connect(e),this.tone(i,t,"sawtooth",110,.3,.01,.55),this.tone(i,t,"sawtooth",116.5,.3,.01,.55)}alarm(t,e=3.2){if(!this.ctx)return;const i=this.ctx.currentTime;if(i<this.alarmUntil)return;this.alarmUntil=i+e;const n=this.out({pos:t,y:2.5,reverb:.9}),s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.value=900,s.Q.value=1,s.connect(n);const a=this.ctx.createOscillator();a.type="square";const o=this.ctx.createGain();o.gain.value=1e-4;for(let l=0;l<e/.36;l++){const c=i+l*.36;a.frequency.setValueAtTime(l%2?830:620,c),o.gain.setValueAtTime(.18,c)}o.gain.setValueAtTime(.18,i+e-.05),o.gain.exponentialRampToValueAtTime(1e-4,i+e),a.connect(o),o.connect(s),a.start(i),a.stop(i+e+.05)}spotted(t,e=!0){if(!this.ctx)return;const i=this.ctx.currentTime,n=e?this.out({pos:t,y:1.6,reverb:.3}):this.out({bus:"music"}),s=this.ctx.createBufferSource();s.buffer=this.noise;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1700,a.Q.value=2.5;const o=this.ctx.createGain();this.env(o,i,e?.45:2e-4,.01,.6);const l=this.ctx.createOscillator();l.type="square",l.frequency.value=31;const c=this.ctx.createGain();c.gain.value=.3,l.connect(c),c.connect(o.gain),s.connect(a),a.connect(o),o.connect(n),s.start(i,Math.random()),s.stop(i+.7),l.start(i),l.stop(i+.7);const h=this.out({reverb:.8,bus:"music"});for(const u of[220,233.1,311.1,466.2])this.tone(h,i,"sawtooth",u,.07,.03,1.4)}caught(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.out({reverb:1});this.tone(e,t,"sine",80,.9,.01,1.6,30),this.noiseBurst(e,t,1.2,"lowpass",400,.7,.6,.05),this.metal(e,t+.05,95,.35,2.2)}hideToggle(t,e="locker"){if(!this.ctx)return;if(e==="locker"){if(this.play("door_locker_open",{gain:.55,reverb:.15})){this.play("door_locker_close",{gain:t?.5:.35,reverb:.15,delay:.42});return}}else if(this.has("paper")){this.play("paper",{gain:.35,rate:.6}),this.noiseBurst(this.out({reverb:.1}),this.ctx.currentTime,.25,"lowpass",500,.7,.18,.04);return}const i=this.ctx.currentTime,n=this.out({reverb:.2});this.metal(n,i,t?210:190,.08,.5),this.noiseBurst(n,i,.12,"bandpass",900,1,.15)}powerUp(t){if(!this.ctx)return;const e=this.ctx.currentTime,i=this.out({pos:t,reverb:.6});this.noiseBurst(i,e,.15,"highpass",2e3,.7,.5),this.tone(i,e+.05,"sawtooth",40,.25,.4,1.2,120),this.metal(i,e,260,.2,.8)}pry(t){if(!this.ctx)return;const e=this.ctx.currentTime,i=this.out({pos:t,reverb:.5});this.noiseBurst(i,e,.35,"bandpass",1600,3,.4),this.metal(i,e+.32,300,.35,.9)}guardVoice(t,e,i,n,s=!1){if(!this.ctx)return!1;const a=this.ctx.currentTime;if(!s&&a<this.voiceBusyUntil)return!1;const o=`guard_${t}_${e}`;if(!this.has(o))return!1;this.voiceHandles.get(t)?.stop();const l=this.play(o,{pos:i,y:1.7,muffled:n,reverb:e==="search"?.55:.42,gain:e==="search"||e==="lost"?.9:1.35,rateJitter:.025});return l?(this.voiceHandles.set(t,l),this.voiceBusyUntil=l.end+.35,!0):!1}trackVoice(t,e,i){this.move(this.voiceHandles.get(t),e,1.7,i)}prisoner(t,e,i,n=1,s){if(!this.ctx)return null;const a=t==="mumble"||t==="whisper"||t==="shout",o=(a?`prisoner_${t}`:t)+(s!==void 0?`#${s}`:""),l={mumble:.55,whisper:.6,shout:.9,cough:.7,knock:.8,rattle:.9,breathing:.35}[t];return this.play(o,{pos:e,y:t==="knock"||t==="rattle"?1.2:1.5,muffled:i,reverb:.45,gain:l*n,rateJitter:a?.03:.06})}paper(t){this.ctx&&(this.play("paper",{gain:t?.55:.4,rate:t?1:1.15,reverb:.05})||this.keyClick())}servo(t,e){this.play("servo",{pos:t,y:2.8,muffled:e,gain:.25,rateJitter:.1})}cameraDetect(t){if(!this.ctx)return;const e=this.ctx.currentTime,i=this.out({pos:t,y:2.8,reverb:.4});this.tone(i,e,"square",1480,.07,.004,.09),this.tone(i,e+.12,"square",1975,.08,.004,.14)}cameraSuspect(t){this.ctx&&this.tone(this.out({pos:t,y:2.8}),this.ctx.currentTime,"sine",1180,.05,.003,.06)}escape(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.out({reverb:1.2,bus:"music"});[130.81,196,261.63,329.63,392,523.25].forEach((i,n)=>this.tone(e,t+n*.12,"triangle",i,.12,1.8,3.5)),this.setTension(0)}}function Th(r,t,e,i,n){r.positionX?(r.positionX.setValueAtTime(t,n),r.positionY.setValueAtTime(e,n),r.positionZ.setValueAtTime(i,n)):r.setPosition(t,e,i)}const oi={settings:"lockdown.settings.v1",prefs:"lockdown.prefs.v1",stats:"lockdown.stats.v1",run:"lockdown.run.v1",timeAttack:"lockdown.timeattack.v1"},Eh={mouseSensitivity:1,invertY:!1,quality:"medium",masterVolume:.8,musicVolume:.6,sfxVolume:.85,muted:!1,reducedMotion:!1,showTimer:!0,fov:72},Qx={section:"BOTH",difficulty:"mixed",domains:[]};function t1(){const r=new Map;return{getItem:t=>r.get(t)??null,setItem:(t,e)=>void r.set(t,e),removeItem:t=>void r.delete(t)}}class e1{kv;constructor(t){if(t)this.kv=t;else try{localStorage.setItem("lockdown.probe","1"),localStorage.removeItem("lockdown.probe"),this.kv=localStorage}catch{this.kv=t1()}}read(t,e){try{const i=this.kv.getItem(t);return i?JSON.parse(i):e}catch{return e}}write(t,e){try{this.kv.setItem(t,JSON.stringify(e))}catch{}}loadSettings(){const t=this.read(oi.settings,{}),e={...Eh,...t};e.mouseSensitivity=ho(e.mouseSensitivity,.2,3,1);for(const i of["masterVolume","musicVolume","sfxVolume"])e[i]=ho(e[i],0,1,Eh[i]);return["low","medium","high"].includes(e.quality)||(e.quality="medium"),e.fov=ho(e.fov,60,95,72),e}saveSettings(t){this.write(oi.settings,t)}loadPrefs(){const t=this.read(oi.prefs,{});return{...Qx,...t,domains:Array.isArray(t.domains)?t.domains:[]}}savePrefs(t){this.write(oi.prefs,t)}loadStats(){const t=this.read(oi.stats,{});return{answers:Array.isArray(t.answers)?t.answers:[],escapes:t.escapes??0,bestEscapeTime:t.bestEscapeTime??null,runsStarted:t.runsStarted??0,completedObjectives:Array.isArray(t.completedObjectives)?t.completedObjectives:[]}}saveStats(t){t.answers.length>2e3&&(t.answers=t.answers.slice(-2e3)),this.write(oi.stats,t)}recordAnswer(t){const e=this.loadStats();e.answers.push(t),this.saveStats(e)}loadRun(){const t=this.read(oi.run,null);return!t||t.version!==1||!Array.isArray(t.flags)||!t.player?null:t}saveRun(t){this.write(oi.run,t)}clearRun(){try{this.kv.removeItem(oi.run)}catch{}}loadTimeAttack(){return this.read(oi.timeAttack,{bestTime:null,bestAccuracy:null})}saveTimeAttack(t){this.write(oi.timeAttack,t)}resetAll(){for(const t of Object.values(oi))try{this.kv.removeItem(t)}catch{}}}function ho(r,t,e,i){const n=typeof r=="number"&&isFinite(r)?r:i;return Math.min(e,Math.max(t,n))}const i1=document.getElementById("scene"),ll=document.getElementById("ui"),n1=document.getElementById("fx");function s1(){try{const r=document.createElement("canvas");return!!(r.getContext("webgl2")||r.getContext("webgl"))}catch{return!1}}function Ah(r){ll.replaceChildren(E("div",{class:"loading"},E("div",{class:"fatal"},E("h2",null,"LOCKDOWN could not start"),E("p",null,r))))}async function r1(){const r=E("div",{class:"loading"},E("div",null,"INITIALIZING BLACKRIDGE",E("div",{class:"bar"},E("div"))));if(ll.append(r),!s1()){Ah("Your browser does not support WebGL, or hardware acceleration is turned off. Try the latest Chrome, Safari, Edge or Firefox with hardware acceleration enabled.");return}await new Promise(s=>requestAnimationFrame(()=>requestAnimationFrame(s))),await document.fonts?.ready?.catch(()=>{});const t=new Jx,e=new e1;let i;try{i=new Kx({canvas:i1,ui:ll,fx:n1,save:e,audio:t})}catch(s){console.error(s),Ah(`Something went wrong while building the facility: ${s.message}`);return}r.remove();const n=()=>{t.init(),t.startAmbience(),window.removeEventListener("pointerdown",n,!0),window.removeEventListener("keydown",n,!0)};window.addEventListener("pointerdown",n,!0),window.addEventListener("keydown",n,!0),i.start()}r1();
