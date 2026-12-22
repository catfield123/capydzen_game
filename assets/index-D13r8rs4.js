(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fr="170",Ec=0,co=1,Tc=2,Ul=1,Nl=2,vn=3,kn=0,be=1,ke=2,In=0,Ri=1,Qe=2,ho=3,uo=4,Ac=5,$n=100,Cc=101,Rc=102,Pc=103,Lc=104,Dc=200,Ic=201,Uc=202,Nc=203,Wa=204,qa=205,kc=206,Fc=207,Oc=208,Bc=209,zc=210,Hc=211,Vc=212,Gc=213,Wc=214,Xa=0,$a=1,Ya=2,Di=3,Ka=4,ja=5,Za=6,Ja=7,Or=0,qc=1,Xc=2,Un=0,$c=1,Yc=2,Kc=3,kl=4,jc=5,Zc=6,Jc=7,Fl=300,Ii=301,Ui=302,Qa=303,tr=304,ia=306,er=1e3,Kn=1001,nr=1002,Fe=1003,Qc=1004,fs=1005,on=1006,ca=1007,jn=1008,Mn=1009,Ol=1010,Bl=1011,ss=1012,Br=1013,Qn=1014,ln=1015,rs=1016,zr=1017,Hr=1018,Ni=1020,zl=35902,Hl=1021,Vl=1022,Ze=1023,Gl=1024,Wl=1025,Pi=1026,ki=1027,Vr=1028,Gr=1029,ql=1030,Wr=1031,qr=1033,qs=33776,Xs=33777,$s=33778,Ys=33779,ir=35840,sr=35841,ar=35842,rr=35843,or=36196,lr=37492,cr=37496,hr=37808,ur=37809,dr=37810,fr=37811,pr=37812,mr=37813,gr=37814,_r=37815,vr=37816,xr=37817,yr=37818,Mr=37819,Sr=37820,wr=37821,Ks=36492,br=36494,Er=36495,Xl=36283,Tr=36284,Ar=36285,Cr=36286,th=3200,eh=3201,$l=0,nh=1,Dn="",Re="srgb",Oi="srgb-linear",sa="linear",te="srgb",ri=7680,fo=519,ih=512,sh=513,ah=514,Yl=515,rh=516,oh=517,lh=518,ch=519,Rr=35044,po="300 es",xn=2e3,Js=2001;class Bi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ha=Math.PI/180,Pr=180/Math.PI;function Nn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Se[s&255]+Se[s>>8&255]+Se[s>>16&255]+Se[s>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]).toLowerCase()}function Pe(s,t,e){return Math.max(t,Math.min(e,s))}function hh(s,t){return(s%t+t)%t}function ua(s,t,e){return(1-e)*s+e*t}function rn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ee(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Rt{constructor(t=0,e=0){Rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,i,a,r,o,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],g=n[8],v=i[0],p=i[3],u=i[6],b=i[1],M=i[4],x=i[7],L=i[2],A=i[5],C=i[8];return a[0]=r*v+o*b+l*L,a[3]=r*p+o*M+l*A,a[6]=r*u+o*x+l*C,a[1]=c*v+h*b+d*L,a[4]=c*p+h*M+d*A,a[7]=c*u+h*x+d*C,a[2]=f*v+m*b+g*L,a[5]=f*p+m*M+g*A,a[8]=f*u+m*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,f=o*l-h*a,m=c*a-r*l,g=e*d+n*f+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*r)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*a-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(da.makeScale(t,e)),this}rotate(t){return this.premultiply(da.makeRotation(-t)),this}translate(t,e){return this.premultiply(da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const da=new Ft;function Kl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function uh(){const s=Qs("canvas");return s.style.display="block",s}const mo={};function ns(s){s in mo||(mo[s]=!0,console.warn(s))}function dh(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function fh(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ph(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const $t={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===te&&(s.r=yn(s.r),s.g=yn(s.g),s.b=yn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===te&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?sa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Li(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const go=[.64,.33,.3,.6,.15,.06],_o=[.2126,.7152,.0722],vo=[.3127,.329],xo=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yo=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[Oi]:{primaries:go,whitePoint:vo,transfer:sa,toXYZ:xo,fromXYZ:yo,luminanceCoefficients:_o,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:go,whitePoint:vo,transfer:te,toXYZ:xo,fromXYZ:yo,luminanceCoefficients:_o,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}});let oi;class mh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{oi===void 0&&(oi=Qs("canvas")),oi.width=t.width,oi.height=t.height;const n=oi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=oi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=yn(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yn(e[n]/255)*255):e[n]=yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gh=0;class jl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=Nn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(fa(i[r].image)):a.push(fa(i[r]))}else a=fa(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function fa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?mh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _h=0;class Ee extends Bi{constructor(t=Ee.DEFAULT_IMAGE,e=Ee.DEFAULT_MAPPING,n=Kn,i=Kn,a=on,r=jn,o=Ze,l=Mn,c=Ee.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=Nn(),this.name="",this.source=new jl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case nr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case nr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ee.DEFAULT_IMAGE=null;Ee.DEFAULT_MAPPING=Fl;Ee.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,n=0,i=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],g=l[9],v=l[2],p=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(m+1)/2,L=(u+1)/2,A=(h+f)/4,C=(d+v)/4,P=(g+p)/4;return M>x&&M>L?M<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(M),i=A/n,a=C/n):x>L?x<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(x),n=A/i,a=P/i):L<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(L),n=C/a,i=P/a),this.set(n,i,a,e),this}let b=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(d-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vh extends Bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Ee(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new jl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends vh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Zl extends Ee{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xh extends Ee{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const f=a[r+0],m=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==f||c!==m||h!==g){let p=1-o;const u=l*f+c*m+h*g+d*v,b=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){const L=Math.sqrt(M),A=Math.atan2(L,u*b);p=Math.sin(p*A)/L,o=Math.sin(o*A)/L}const x=o*b;if(l=l*p+f*x,c=c*p+m*x,h=h*p+g*x,d=d*p+v*x,p===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=a[r],f=a[r+1],m=a[r+2],g=a[r+3];return t[e]=o*g+h*d+l*m-c*f,t[e+1]=l*g+h*f+c*d-o*m,t[e+2]=c*g+h*m+o*f-l*d,t[e+3]=h*g-o*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(a/2),f=l(n/2),m=l(i/2),g=l(a/2);switch(r){case"XYZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"YXZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"ZXY":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"ZYX":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"YZX":this._x=f*h*d+c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d-f*m*g;break;case"XZY":this._x=f*h*d-c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(a-c)*m,this._z=(r-i)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(i+r)/m,this._z=(a+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(a-c)/m,this._x=(i+r)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(r-i)/m,this._x=(a+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*r+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=a*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,n=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-a*i),d=2*(a*n-r*e);return this.x=e+l*c+r*d-o*h,this.y=n+l*h+o*c-a*d,this.z=i+l*d+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pa.copy(this).projectOnVector(t),this.sub(pa)}reflect(t){return this.sub(pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pa=new T,Mo=new zi;class ni{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($e.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($e.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$e.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,$e):$e.fromBufferAttribute(a,r),$e.applyMatrix4(t.matrixWorld),this.expandByPoint($e);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ps.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ps.copy(n.boundingBox)),ps.applyMatrix4(t.matrixWorld),this.union(ps)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$e),$e.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qi),ms.subVectors(this.max,qi),li.subVectors(t.a,qi),ci.subVectors(t.b,qi),hi.subVectors(t.c,qi),En.subVectors(ci,li),Tn.subVectors(hi,ci),On.subVectors(li,hi);let e=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-On.z,On.y,En.z,0,-En.x,Tn.z,0,-Tn.x,On.z,0,-On.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-On.y,On.x,0];return!ma(e,li,ci,hi,ms)||(e=[1,0,0,0,1,0,0,0,1],!ma(e,li,ci,hi,ms))?!1:(gs.crossVectors(En,Tn),e=[gs.x,gs.y,gs.z],ma(e,li,ci,hi,ms))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$e).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($e).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const dn=[new T,new T,new T,new T,new T,new T,new T,new T],$e=new T,ps=new ni,li=new T,ci=new T,hi=new T,En=new T,Tn=new T,On=new T,qi=new T,ms=new T,gs=new T,Bn=new T;function ma(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Bn.fromArray(s,a);const o=i.x*Math.abs(Bn.x)+i.y*Math.abs(Bn.y)+i.z*Math.abs(Bn.z),l=t.dot(Bn),c=e.dot(Bn),h=n.dot(Bn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const yh=new ni,Xi=new T,ga=new T;class ii{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yh.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);const e=Xi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Xi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(ga)),this.expandByPoint(Xi.copy(t.center).sub(ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fn=new T,_a=new T,_s=new T,An=new T,va=new T,vs=new T,xa=new T;class Jl{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fn.copy(this.origin).addScaledVector(this.direction,e),fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){_a.copy(t).add(e).multiplyScalar(.5),_s.copy(e).sub(t).normalize(),An.copy(this.origin).sub(_a);const a=t.distanceTo(e)*.5,r=-this.direction.dot(_s),o=An.dot(this.direction),l=-An.dot(_s),c=An.lengthSq(),h=Math.abs(1-r*r);let d,f,m,g;if(h>0)if(d=r*l-o,f=r*o-l,g=a*h,d>=0)if(f>=-g)if(f<=g){const v=1/h;d*=v,f*=v,m=d*(d+r*f+2*o)+f*(r*d+f+2*l)+c}else f=a,d=Math.max(0,-(r*f+o)),m=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(r*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-r*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),m=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-a,-l),a),m=f*(f+2*l)+c):(d=Math.max(0,-(r*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),m=-d*d+f*(f+2*l)+c);else f=r>0?-a:a,d=Math.max(0,-(r*f+o)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(_a).addScaledVector(_s,f),m}intersectSphere(t,e){fn.subVectors(t.center,this.origin);const n=fn.dot(this.direction),i=fn.dot(fn)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,fn)!==null}intersectTriangle(t,e,n,i,a){va.subVectors(e,t),vs.subVectors(n,t),xa.crossVectors(va,vs);let r=this.direction.dot(xa),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;An.subVectors(this.origin,t);const l=o*this.direction.dot(vs.crossVectors(An,vs));if(l<0)return null;const c=o*this.direction.dot(va.cross(An));if(c<0||l+c>r)return null;const h=-o*An.dot(xa);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt{constructor(t,e,n,i,a,r,o,l,c,h,d,f,m,g,v,p){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,h,d,f,m,g,v,p)}set(t,e,n,i,a,r,o,l,c,h,d,f,m,g,v,p){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=i,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=g,u[11]=v,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ui.setFromMatrixColumn(t,0).length(),a=1/ui.setFromMatrixColumn(t,1).length(),r=1/ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const f=r*h,m=r*d,g=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+m*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,m=l*d,g=c*h,v=c*d;e[0]=f+v*o,e[4]=g*o-m,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=m*o-g,e[6]=v+f*o,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,m=l*d,g=c*h,v=c*d;e[0]=f-v*o,e[4]=-r*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=r*h,e[9]=v-f*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,m=r*d,g=o*h,v=o*d;e[0]=l*h,e[4]=g*c-m,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,m=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*d,e[8]=g*d+m,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+g,e[10]=f-v*d}else if(t.order==="XZY"){const f=r*l,m=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=r*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mh,t,Sh)}lookAt(t,e,n){const i=this.elements;return Ie.subVectors(t,e),Ie.lengthSq()===0&&(Ie.z=1),Ie.normalize(),Cn.crossVectors(n,Ie),Cn.lengthSq()===0&&(Math.abs(n.z)===1?Ie.x+=1e-4:Ie.z+=1e-4,Ie.normalize(),Cn.crossVectors(n,Ie)),Cn.normalize(),xs.crossVectors(Ie,Cn),i[0]=Cn.x,i[4]=xs.x,i[8]=Ie.x,i[1]=Cn.y,i[5]=xs.y,i[9]=Ie.y,i[2]=Cn.z,i[6]=xs.z,i[10]=Ie.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],g=n[2],v=n[6],p=n[10],u=n[14],b=n[3],M=n[7],x=n[11],L=n[15],A=i[0],C=i[4],P=i[8],w=i[12],y=i[1],R=i[5],z=i[9],B=i[13],W=i[2],K=i[6],G=i[10],J=i[14],V=i[3],rt=i[7],dt=i[11],St=i[15];return a[0]=r*A+o*y+l*W+c*V,a[4]=r*C+o*R+l*K+c*rt,a[8]=r*P+o*z+l*G+c*dt,a[12]=r*w+o*B+l*J+c*St,a[1]=h*A+d*y+f*W+m*V,a[5]=h*C+d*R+f*K+m*rt,a[9]=h*P+d*z+f*G+m*dt,a[13]=h*w+d*B+f*J+m*St,a[2]=g*A+v*y+p*W+u*V,a[6]=g*C+v*R+p*K+u*rt,a[10]=g*P+v*z+p*G+u*dt,a[14]=g*w+v*B+p*J+u*St,a[3]=b*A+M*y+x*W+L*V,a[7]=b*C+M*R+x*K+L*rt,a[11]=b*P+M*z+x*G+L*dt,a[15]=b*w+M*B+x*J+L*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],m=t[14],g=t[3],v=t[7],p=t[11],u=t[15];return g*(+a*l*d-i*c*d-a*o*f+n*c*f+i*o*m-n*l*m)+v*(+e*l*m-e*c*f+a*r*f-i*r*m+i*c*h-a*l*h)+p*(+e*c*d-e*o*m-a*r*d+n*r*m+a*o*h-n*c*h)+u*(-i*o*h-e*l*d+e*o*f+i*r*d-n*r*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],m=t[11],g=t[12],v=t[13],p=t[14],u=t[15],b=d*p*c-v*f*c+v*l*m-o*p*m-d*l*u+o*f*u,M=g*f*c-h*p*c-g*l*m+r*p*m+h*l*u-r*f*u,x=h*v*c-g*d*c+g*o*m-r*v*m-h*o*u+r*d*u,L=g*d*l-h*v*l-g*o*f+r*v*f+h*o*p-r*d*p,A=e*b+n*M+i*x+a*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=b*C,t[1]=(v*f*a-d*p*a-v*i*m+n*p*m+d*i*u-n*f*u)*C,t[2]=(o*p*a-v*l*a+v*i*c-n*p*c-o*i*u+n*l*u)*C,t[3]=(d*l*a-o*f*a-d*i*c+n*f*c+o*i*m-n*l*m)*C,t[4]=M*C,t[5]=(h*p*a-g*f*a+g*i*m-e*p*m-h*i*u+e*f*u)*C,t[6]=(g*l*a-r*p*a-g*i*c+e*p*c+r*i*u-e*l*u)*C,t[7]=(r*f*a-h*l*a+h*i*c-e*f*c-r*i*m+e*l*m)*C,t[8]=x*C,t[9]=(g*d*a-h*v*a-g*n*m+e*v*m+h*n*u-e*d*u)*C,t[10]=(r*v*a-g*o*a+g*n*c-e*v*c-r*n*u+e*o*u)*C,t[11]=(h*o*a-r*d*a-h*n*c+e*d*c+r*n*m-e*o*m)*C,t[12]=L*C,t[13]=(h*v*i-g*d*i+g*n*f-e*v*f-h*n*p+e*d*p)*C,t[14]=(g*o*i-r*v*i-g*n*l+e*v*l+r*n*p-e*o*p)*C,t[15]=(r*d*i-h*o*i+h*n*l-e*d*l-r*n*f+e*o*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,d=o+o,f=a*c,m=a*h,g=a*d,v=r*h,p=r*d,u=o*d,b=l*c,M=l*h,x=l*d,L=n.x,A=n.y,C=n.z;return i[0]=(1-(v+u))*L,i[1]=(m+x)*L,i[2]=(g-M)*L,i[3]=0,i[4]=(m-x)*A,i[5]=(1-(f+u))*A,i[6]=(p+b)*A,i[7]=0,i[8]=(g+M)*C,i[9]=(p-b)*C,i[10]=(1-(f+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=ui.set(i[0],i[1],i[2]).length();const r=ui.set(i[4],i[5],i[6]).length(),o=ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],Ye.copy(this);const c=1/a,h=1/r,d=1/o;return Ye.elements[0]*=c,Ye.elements[1]*=c,Ye.elements[2]*=c,Ye.elements[4]*=h,Ye.elements[5]*=h,Ye.elements[6]*=h,Ye.elements[8]*=d,Ye.elements[9]*=d,Ye.elements[10]*=d,e.setFromRotationMatrix(Ye),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,a,r,o=xn){const l=this.elements,c=2*a/(e-t),h=2*a/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let m,g;if(o===xn)m=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Js)m=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=xn){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(r-a),f=(e+t)*c,m=(n+i)*h;let g,v;if(o===xn)g=(r+a)*d,v=-2*d;else if(o===Js)g=a*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ui=new T,Ye=new Kt,Mh=new T(0,0,0),Sh=new T(1,1,1),Cn=new T,xs=new T,Ie=new T,So=new Kt,wo=new zi;class tn{constructor(t=0,e=0,n=0,i=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Pe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return So.makeRotationFromQuaternion(t),this.setFromRotationMatrix(So,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wo.setFromEuler(this),this.setFromQuaternion(wo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tn.DEFAULT_ORDER="XYZ";class Ql{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wh=0;const bo=new T,di=new zi,pn=new Kt,ys=new T,$i=new T,bh=new T,Eh=new zi,Eo=new T(1,0,0),To=new T(0,1,0),Ao=new T(0,0,1),Co={type:"added"},Th={type:"removed"},fi={type:"childadded",child:null},ya={type:"childremoved",child:null};class pe extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pe.DEFAULT_UP.clone();const t=new T,e=new tn,n=new zi,i=new T(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Ft}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.multiply(di),this}rotateOnWorldAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.premultiply(di),this}rotateX(t){return this.rotateOnAxis(Eo,t)}rotateY(t){return this.rotateOnAxis(To,t)}rotateZ(t){return this.rotateOnAxis(Ao,t)}translateOnAxis(t,e){return bo.copy(t).applyQuaternion(this.quaternion),this.position.add(bo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eo,t)}translateY(t){return this.translateOnAxis(To,t)}translateZ(t){return this.translateOnAxis(Ao,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ys.copy(t):ys.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt($i,ys,this.up):pn.lookAt(ys,$i,this.up),this.quaternion.setFromRotationMatrix(pn),i&&(pn.extractRotation(i.matrixWorld),di.setFromRotationMatrix(pn),this.quaternion.premultiply(di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Co),fi.child=t,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Th),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Co),fi.child=t,this.dispatchEvent(fi),fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,t,bh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,Eh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),m=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}pe.DEFAULT_UP=new T(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ke=new T,mn=new T,Ma=new T,gn=new T,pi=new T,mi=new T,Ro=new T,Sa=new T,wa=new T,ba=new T,Ea=new ne,Ta=new ne,Aa=new ne;class Ge{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ke.subVectors(t,e),i.cross(Ke);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){Ke.subVectors(i,e),mn.subVectors(n,e),Ma.subVectors(t,e);const r=Ke.dot(Ke),o=Ke.dot(mn),l=Ke.dot(Ma),c=mn.dot(mn),h=mn.dot(Ma),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;const f=1/d,m=(c*l-o*h)*f,g=(r*h-o*l)*f;return a.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,gn.x),l.addScaledVector(r,gn.y),l.addScaledVector(o,gn.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return Ea.setScalar(0),Ta.setScalar(0),Aa.setScalar(0),Ea.fromBufferAttribute(t,e),Ta.fromBufferAttribute(t,n),Aa.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Ea,a.x),r.addScaledVector(Ta,a.y),r.addScaledVector(Aa,a.z),r}static isFrontFacing(t,e,n,i){return Ke.subVectors(n,e),mn.subVectors(t,e),Ke.cross(mn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ke.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Ke.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ge.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ge.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return Ge.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return Ge.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ge.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;pi.subVectors(i,n),mi.subVectors(a,n),Sa.subVectors(t,n);const l=pi.dot(Sa),c=mi.dot(Sa);if(l<=0&&c<=0)return e.copy(n);wa.subVectors(t,i);const h=pi.dot(wa),d=mi.dot(wa);if(h>=0&&d<=h)return e.copy(i);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(pi,r);ba.subVectors(t,a);const m=pi.dot(ba),g=mi.dot(ba);if(g>=0&&m<=g)return e.copy(a);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(mi,o);const p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return Ro.subVectors(a,i),o=(d-h)/(d-h+(m-g)),e.copy(i).addScaledVector(Ro,o);const u=1/(p+v+f);return r=v*u,o=f*u,e.copy(n).addScaledVector(pi,r).addScaledVector(mi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function Ca(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=$t.workingColorSpace){if(t=hh(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Ca(r,a,t+1/3),this.g=Ca(r,a,t),this.b=Ca(r,a,t-1/3)}return $t.toWorkingColorSpace(this,i),this}setStyle(t,e=Re){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const n=tc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return $t.fromWorkingColorSpace(we.copy(this),t),Math.round(Pe(we.r*255,0,255))*65536+Math.round(Pe(we.g*255,0,255))*256+Math.round(Pe(we.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(we.copy(this),e);const n=we.r,i=we.g,a=we.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case n:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-n)/d+2;break;case a:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=Re){$t.fromWorkingColorSpace(we.copy(this),t);const e=we.r,n=we.g,i=we.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Ms);const n=ua(Rn.h,Ms.h,e),i=ua(Rn.s,Ms.s,e),a=ua(Rn.l,Ms.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const we=new bt;bt.NAMES=tc;let Ah=0;class si extends Bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Nn(),this.name="",this.blending=Ri,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=qa,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==$n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Di&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Le extends si{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Or,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new T,Ss=new Rt;class xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rr,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ss.fromBufferAttribute(this,e),Ss.applyMatrix3(t),this.setXY(e,Ss.x,Ss.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),a=ee(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rr&&(t.usage=this.usage),t}}class ec extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nc extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ch=0;const He=new Kt,Ra=new pe,gi=new T,Ue=new ni,Yi=new ni,ve=new T;class ye extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kl(t)?nc:ec)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ft().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return He.makeRotationFromQuaternion(t),this.applyMatrix4(He),this}rotateX(t){return He.makeRotationX(t),this.applyMatrix4(He),this}rotateY(t){return He.makeRotationY(t),this.applyMatrix4(He),this}rotateZ(t){return He.makeRotationZ(t),this.applyMatrix4(He),this}translate(t,e,n){return He.makeTranslation(t,e,n),this.applyMatrix4(He),this}scale(t,e,n){return He.makeScale(t,e,n),this.applyMatrix4(He),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ce(n,3))}else{for(let n=0,i=e.count;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];Ue.setFromBufferAttribute(a),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,Ue.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,Ue.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(Ue.min),this.boundingBox.expandByPoint(Ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(Ue.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(ve.addVectors(Ue.min,Yi.min),Ue.expandByPoint(ve),ve.addVectors(Ue.max,Yi.max),Ue.expandByPoint(ve)):(Ue.expandByPoint(Yi.min),Ue.expandByPoint(Yi.max))}Ue.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)ve.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(ve));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ve.fromBufferAttribute(o,c),l&&(gi.fromBufferAttribute(t,c),ve.add(gi)),i=Math.max(i,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new T,l[P]=new T;const c=new T,h=new T,d=new T,f=new Rt,m=new Rt,g=new Rt,v=new T,p=new T;function u(P,w,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,y),f.fromBufferAttribute(a,P),m.fromBufferAttribute(a,w),g.fromBufferAttribute(a,y),h.sub(c),d.sub(c),m.sub(f),g.sub(f);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(R),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(R),o[P].add(v),o[w].add(v),o[y].add(v),l[P].add(p),l[w].add(p),l[y].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,w=b.length;P<w;++P){const y=b[P],R=y.start,z=y.count;for(let B=R,W=R+z;B<W;B+=3)u(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new T,x=new T,L=new T,A=new T;function C(P){L.fromBufferAttribute(i,P),A.copy(L);const w=o[P];M.copy(w),M.sub(L.multiplyScalar(L.dot(w))).normalize(),x.crossVectors(A,w);const R=x.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,R)}for(let P=0,w=b.length;P<w;++P){const y=b[P],R=y.start,z=y.count;for(let B=R,W=R+z;B<W;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const i=new T,a=new T,r=new T,o=new T,l=new T,c=new T,h=new T,d=new T;if(t)for(let f=0,m=t.count;f<m;f+=3){const g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)i.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let u=0;u<h;u++)f[g++]=c[m++]}return new xe(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],d=a[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Po=new Kt,zn=new Jl,ws=new ii,Lo=new T,bs=new T,Es=new T,Ts=new T,Pa=new T,As=new T,Do=new T,Cs=new T;class Jt extends pe{constructor(t=new ye,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){As.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],d=a[l];h!==0&&(Pa.fromBufferAttribute(d,t),r?As.addScaledVector(Pa,h):As.addScaledVector(Pa.sub(e),h))}e.add(As)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(a),zn.copy(t.ray).recast(t.near),!(ws.containsPoint(zn.origin)===!1&&(zn.intersectSphere(ws,Lo)===null||zn.origin.distanceToSquared(Lo)>(t.far-t.near)**2))&&(Po.copy(a).invert(),zn.copy(t.ray).applyMatrix4(Po),!(n.boundingBox!==null&&zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,f=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const p=f[g],u=r[p.materialIndex],b=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=b,L=M;x<L;x+=3){const A=o.getX(x),C=o.getX(x+1),P=o.getX(x+2);i=Rs(this,u,t,n,c,h,d,A,C,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,u=v;p<u;p+=3){const b=o.getX(p),M=o.getX(p+1),x=o.getX(p+2);i=Rs(this,r,t,n,c,h,d,b,M,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const p=f[g],u=r[p.materialIndex],b=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=b,L=M;x<L;x+=3){const A=x,C=x+1,P=x+2;i=Rs(this,u,t,n,c,h,d,A,C,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,u=v;p<u;p+=3){const b=p,M=p+1,x=p+2;i=Rs(this,r,t,n,c,h,d,b,M,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Rh(s,t,e,n,i,a,r,o){let l;if(t.side===be?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===kn,o),l===null)return null;Cs.copy(o),Cs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Cs);return c<e.near||c>e.far?null:{distance:c,point:Cs.clone(),object:s}}function Rs(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,bs),s.getVertexPosition(l,Es),s.getVertexPosition(c,Ts);const h=Rh(s,t,e,n,bs,Es,Ts,Do);if(h){const d=new T;Ge.getBarycoord(Do,bs,Es,Ts,d),i&&(h.uv=Ge.getInterpolatedAttribute(i,o,l,c,d,new Rt)),a&&(h.uv1=Ge.getInterpolatedAttribute(a,o,l,c,d,new Rt)),r&&(h.normal=Ge.getInterpolatedAttribute(r,o,l,c,d,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new T,materialIndex:0};Ge.getNormal(bs,Es,Ts,f.normal),h.face=f,h.barycoord=d}return h}class Hi extends ye{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],d=[];let f=0,m=0;g("z","y","x",-1,-1,n,e,t,r,a,0),g("z","y","x",1,-1,n,e,-t,r,a,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,a,4),g("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function g(v,p,u,b,M,x,L,A,C,P,w){const y=x/C,R=L/P,z=x/2,B=L/2,W=A/2,K=C+1,G=P+1;let J=0,V=0;const rt=new T;for(let dt=0;dt<G;dt++){const St=dt*R-B;for(let zt=0;zt<K;zt++){const ie=zt*y-z;rt[v]=ie*b,rt[p]=St*M,rt[u]=W,c.push(rt.x,rt.y,rt.z),rt[v]=0,rt[p]=0,rt[u]=A>0?1:-1,h.push(rt.x,rt.y,rt.z),d.push(zt/C),d.push(1-dt/P),J+=1}}for(let dt=0;dt<P;dt++)for(let St=0;St<C;St++){const zt=f+St+K*dt,ie=f+St+K*(dt+1),X=f+(St+1)+K*(dt+1),et=f+(St+1)+K*dt;l.push(zt,ie,et),l.push(ie,X,et),V+=6}o.addGroup(m,V,w),m+=V,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ae(s){const t={};for(let e=0;e<s.length;e++){const n=Fi(s[e]);for(const i in n)t[i]=n[i]}return t}function Ph(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ic(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Lh={clone:Fi,merge:Ae};var Dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends si{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dh,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fi(t.uniforms),this.uniformsGroups=Ph(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class sc extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pn=new T,Io=new Rt,Uo=new Rt;class Ne extends sc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z)}getViewSize(t,e){return this.getViewBounds(t,Io,Uo),e.subVectors(Uo,Io)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ha*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _i=-90,vi=1;class Uh extends pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ne(_i,vi,t,e);i.layers=this.layers,this.add(i);const a=new Ne(_i,vi,t,e);a.layers=this.layers,this.add(a);const r=new Ne(_i,vi,t,e);r.layers=this.layers,this.add(r);const o=new Ne(_i,vi,t,e);o.layers=this.layers,this.add(o);const l=new Ne(_i,vi,t,e);l.layers=this.layers,this.add(l);const c=new Ne(_i,vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ac extends Ee{constructor(t,e,n,i,a,r,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ii,super(t,e,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nh extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ac(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Hi(5,5,5),a=new cn({name:"CubemapFromEquirect",uniforms:Fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:be,blending:In});a.uniforms.tEquirect.value=e;const r=new Jt(i,a),o=e.minFilter;return e.minFilter===jn&&(e.minFilter=on),new Uh(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}const La=new T,kh=new T,Fh=new Ft;class qn{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=La.subVectors(n,e).cross(kh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(La),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Fh.getNormalMatrix(t),i=this.coplanarPoint(La).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hn=new ii,Ps=new T;class Xr{constructor(t=new qn,e=new qn,n=new qn,i=new qn,a=new qn,r=new qn){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn){const n=this.planes,i=t.elements,a=i[0],r=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],f=i[7],m=i[8],g=i[9],v=i[10],p=i[11],u=i[12],b=i[13],M=i[14],x=i[15];if(n[0].setComponents(l-a,f-c,p-m,x-u).normalize(),n[1].setComponents(l+a,f+c,p+m,x+u).normalize(),n[2].setComponents(l+r,f+h,p+g,x+b).normalize(),n[3].setComponents(l-r,f-h,p-g,x-b).normalize(),n[4].setComponents(l-o,f-d,p-v,x-M).normalize(),e===xn)n[5].setComponents(l+o,f+d,p+v,x+M).normalize();else if(e===Js)n[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(t){return Hn.center.set(0,0,0),Hn.radius=.7071067811865476,Hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ps.x=i.normal.x>0?t.max.x:t.min.x,Ps.y=i.normal.y>0?t.max.y:t.min.y,Ps.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ps)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function rc(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Oh(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){const g=d[f],v=d[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){const v=d[m];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}class Sn extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,f=e/l,m=[],g=[],v=[],p=[];for(let u=0;u<h;u++){const b=u*f-r;for(let M=0;M<c;M++){const x=M*d-a;g.push(x,-b,0),v.push(0,0,1),p.push(M/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){const M=b+c*u,x=b+c*(u+1),L=b+1+c*(u+1),A=b+1+c*u;m.push(M,x,A),m.push(x,L,A)}this.setIndex(m),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Bh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zh=`#ifdef USE_ALPHAHASH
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
#endif`,Hh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qh=`#ifdef USE_AOMAP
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
#endif`,Xh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$h=`#ifdef USE_BATCHING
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
#endif`,Yh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jh=`#ifdef USE_IRIDESCENCE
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
#endif`,Qh=`#ifdef USE_BUMPMAP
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
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,su=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,au=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ru=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ou=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lu=`#define PI 3.141592653589793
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
} // validated`,cu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hu=`vec3 transformedNormal = objectNormal;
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
#endif`,uu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,du=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mu="gl_FragColor = linearToOutputTexel( gl_FragColor );",gu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_u=`#ifdef USE_ENVMAP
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
#endif`,vu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xu=`#ifdef USE_ENVMAP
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
#endif`,yu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mu=`#ifdef USE_ENVMAP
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
#endif`,Su=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tu=`#ifdef USE_GRADIENTMAP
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
}`,Au=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pu=`uniform bool receiveShadow;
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
#endif`,Lu=`#ifdef USE_ENVMAP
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
#endif`,Du=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ku=`PhysicalMaterial material;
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
#endif`,Fu=`struct PhysicalMaterial {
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
}`,Ou=`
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
#endif`,Bu=`#if defined( RE_IndirectDiffuse )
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
#endif`,zu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$u=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yu=`#if defined( USE_POINTS_UV )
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
#endif`,Ku=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ju=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ju=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,td=`#ifdef USE_MORPHTARGETS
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
#endif`,ed=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,id=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,od=`#ifdef USE_NORMALMAP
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
#endif`,ld=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ud=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,md=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Md=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wd=`float getShadowMask() {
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
}`,bd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ed=`#ifdef USE_SKINNING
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
#endif`,Td=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ad=`#ifdef USE_SKINNING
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
#endif`,Cd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ld=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dd=`#ifdef USE_TRANSMISSION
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
#endif`,Id=`#ifdef USE_TRANSMISSION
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
#endif`,Ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Od=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bd=`uniform sampler2D t2D;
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
}`,zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wd=`#include <common>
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
}`,qd=`#if DEPTH_PACKING == 3200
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
}`,Xd=`#define DISTANCE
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
}`,$d=`#define DISTANCE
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
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jd=`uniform float scale;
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
}`,Zd=`uniform vec3 diffuse;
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
}`,Jd=`#include <common>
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
}`,Qd=`uniform vec3 diffuse;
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
}`,tf=`#define LAMBERT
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
}`,ef=`#define LAMBERT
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
}`,nf=`#define MATCAP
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
}`,sf=`#define MATCAP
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
}`,af=`#define NORMAL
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
}`,rf=`#define NORMAL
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
}`,of=`#define PHONG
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
}`,lf=`#define PHONG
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
}`,cf=`#define STANDARD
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
}`,hf=`#define STANDARD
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
}`,uf=`#define TOON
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
}`,df=`#define TOON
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
}`,ff=`uniform float size;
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
}`,pf=`uniform vec3 diffuse;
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
}`,mf=`#include <common>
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
}`,gf=`uniform vec3 color;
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
}`,_f=`uniform float rotation;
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
}`,vf=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Bh,alphahash_pars_fragment:zh,alphamap_fragment:Hh,alphamap_pars_fragment:Vh,alphatest_fragment:Gh,alphatest_pars_fragment:Wh,aomap_fragment:qh,aomap_pars_fragment:Xh,batching_pars_vertex:$h,batching_vertex:Yh,begin_vertex:Kh,beginnormal_vertex:jh,bsdfs:Zh,iridescence_fragment:Jh,bumpmap_pars_fragment:Qh,clipping_planes_fragment:tu,clipping_planes_pars_fragment:eu,clipping_planes_pars_vertex:nu,clipping_planes_vertex:iu,color_fragment:su,color_pars_fragment:au,color_pars_vertex:ru,color_vertex:ou,common:lu,cube_uv_reflection_fragment:cu,defaultnormal_vertex:hu,displacementmap_pars_vertex:uu,displacementmap_vertex:du,emissivemap_fragment:fu,emissivemap_pars_fragment:pu,colorspace_fragment:mu,colorspace_pars_fragment:gu,envmap_fragment:_u,envmap_common_pars_fragment:vu,envmap_pars_fragment:xu,envmap_pars_vertex:yu,envmap_physical_pars_fragment:Lu,envmap_vertex:Mu,fog_vertex:Su,fog_pars_vertex:wu,fog_fragment:bu,fog_pars_fragment:Eu,gradientmap_pars_fragment:Tu,lightmap_pars_fragment:Au,lights_lambert_fragment:Cu,lights_lambert_pars_fragment:Ru,lights_pars_begin:Pu,lights_toon_fragment:Du,lights_toon_pars_fragment:Iu,lights_phong_fragment:Uu,lights_phong_pars_fragment:Nu,lights_physical_fragment:ku,lights_physical_pars_fragment:Fu,lights_fragment_begin:Ou,lights_fragment_maps:Bu,lights_fragment_end:zu,logdepthbuf_fragment:Hu,logdepthbuf_pars_fragment:Vu,logdepthbuf_pars_vertex:Gu,logdepthbuf_vertex:Wu,map_fragment:qu,map_pars_fragment:Xu,map_particle_fragment:$u,map_particle_pars_fragment:Yu,metalnessmap_fragment:Ku,metalnessmap_pars_fragment:ju,morphinstance_vertex:Zu,morphcolor_vertex:Ju,morphnormal_vertex:Qu,morphtarget_pars_vertex:td,morphtarget_vertex:ed,normal_fragment_begin:nd,normal_fragment_maps:id,normal_pars_fragment:sd,normal_pars_vertex:ad,normal_vertex:rd,normalmap_pars_fragment:od,clearcoat_normal_fragment_begin:ld,clearcoat_normal_fragment_maps:cd,clearcoat_pars_fragment:hd,iridescence_pars_fragment:ud,opaque_fragment:dd,packing:fd,premultiplied_alpha_fragment:pd,project_vertex:md,dithering_fragment:gd,dithering_pars_fragment:_d,roughnessmap_fragment:vd,roughnessmap_pars_fragment:xd,shadowmap_pars_fragment:yd,shadowmap_pars_vertex:Md,shadowmap_vertex:Sd,shadowmask_pars_fragment:wd,skinbase_vertex:bd,skinning_pars_vertex:Ed,skinning_vertex:Td,skinnormal_vertex:Ad,specularmap_fragment:Cd,specularmap_pars_fragment:Rd,tonemapping_fragment:Pd,tonemapping_pars_fragment:Ld,transmission_fragment:Dd,transmission_pars_fragment:Id,uv_pars_fragment:Ud,uv_pars_vertex:Nd,uv_vertex:kd,worldpos_vertex:Fd,background_vert:Od,background_frag:Bd,backgroundCube_vert:zd,backgroundCube_frag:Hd,cube_vert:Vd,cube_frag:Gd,depth_vert:Wd,depth_frag:qd,distanceRGBA_vert:Xd,distanceRGBA_frag:$d,equirect_vert:Yd,equirect_frag:Kd,linedashed_vert:jd,linedashed_frag:Zd,meshbasic_vert:Jd,meshbasic_frag:Qd,meshlambert_vert:tf,meshlambert_frag:ef,meshmatcap_vert:nf,meshmatcap_frag:sf,meshnormal_vert:af,meshnormal_frag:rf,meshphong_vert:of,meshphong_frag:lf,meshphysical_vert:cf,meshphysical_frag:hf,meshtoon_vert:uf,meshtoon_frag:df,points_vert:ff,points_frag:pf,shadow_vert:mf,shadow_frag:gf,sprite_vert:_f,sprite_frag:vf},st={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},an={basic:{uniforms:Ae([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Ae([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new bt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Ae([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Ae([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Ae([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new bt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Ae([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Ae([st.points,st.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Ae([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Ae([st.common,st.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Ae([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Ae([st.sprite,st.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Ae([st.common,st.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Ae([st.lights,st.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};an.physical={uniforms:Ae([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const Ls={r:0,b:0,g:0},Vn=new tn,xf=new Kt;function yf(s,t,e,n,i,a,r){const o=new bt(0);let l=a===!0?0:1,c,h,d=null,f=0,m=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function v(b){let M=!1;const x=g(b);x===null?u(o,l):x&&x.isColor&&(u(x,1),M=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(b,M){const x=g(M);x&&(x.isCubeTexture||x.mapping===ia)?(h===void 0&&(h=new Jt(new Hi(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Fi(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Vn.copy(M.backgroundRotation),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xf.makeRotationFromEuler(Vn)),h.material.toneMapped=$t.getTransfer(x.colorSpace)!==te,(d!==x||f!==x.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,m=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Jt(new Sn(2,2),new cn({name:"BackgroundMaterial",uniforms:Fi(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=$t.getTransfer(x.colorSpace)!==te,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,m=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function u(b,M){b.getRGB(Ls,ic(s)),n.buffers.color.setClear(Ls.r,Ls.g,Ls.b,M,r)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,u(o,l)},render:v,addToRenderList:p}}function Mf(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let a=i,r=!1;function o(y,R,z,B,W){let K=!1;const G=d(B,z,R);a!==G&&(a=G,c(a.object)),K=m(y,B,z,W),K&&g(y,B,z,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,x(y,R,z,B),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function d(y,R,z){const B=z.wireframe===!0;let W=n[y.id];W===void 0&&(W={},n[y.id]=W);let K=W[R.id];K===void 0&&(K={},W[R.id]=K);let G=K[B];return G===void 0&&(G=f(l()),K[B]=G),G}function f(y){const R=[],z=[],B=[];for(let W=0;W<e;W++)R[W]=0,z[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:B,object:y,attributes:{},index:null}}function m(y,R,z,B){const W=a.attributes,K=R.attributes;let G=0;const J=z.getAttributes();for(const V in J)if(J[V].location>=0){const dt=W[V];let St=K[V];if(St===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),dt===void 0||dt.attribute!==St||St&&dt.data!==St.data)return!0;G++}return a.attributesNum!==G||a.index!==B}function g(y,R,z,B){const W={},K=R.attributes;let G=0;const J=z.getAttributes();for(const V in J)if(J[V].location>=0){let dt=K[V];dt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(dt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(dt=y.instanceColor));const St={};St.attribute=dt,dt&&dt.data&&(St.data=dt.data),W[V]=St,G++}a.attributes=W,a.attributesNum=G,a.index=B}function v(){const y=a.newAttributes;for(let R=0,z=y.length;R<z;R++)y[R]=0}function p(y){u(y,0)}function u(y,R){const z=a.newAttributes,B=a.enabledAttributes,W=a.attributeDivisors;z[y]=1,B[y]===0&&(s.enableVertexAttribArray(y),B[y]=1),W[y]!==R&&(s.vertexAttribDivisor(y,R),W[y]=R)}function b(){const y=a.newAttributes,R=a.enabledAttributes;for(let z=0,B=R.length;z<B;z++)R[z]!==y[z]&&(s.disableVertexAttribArray(z),R[z]=0)}function M(y,R,z,B,W,K,G){G===!0?s.vertexAttribIPointer(y,R,z,W,K):s.vertexAttribPointer(y,R,z,B,W,K)}function x(y,R,z,B){v();const W=B.attributes,K=z.getAttributes(),G=R.defaultAttributeValues;for(const J in K){const V=K[J];if(V.location>=0){let rt=W[J];if(rt===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){const dt=rt.normalized,St=rt.itemSize,zt=t.get(rt);if(zt===void 0)continue;const ie=zt.buffer,X=zt.type,et=zt.bytesPerElement,xt=X===s.INT||X===s.UNSIGNED_INT||rt.gpuType===Br;if(rt.isInterleavedBufferAttribute){const ot=rt.data,Ct=ot.stride,Dt=rt.offset;if(ot.isInstancedInterleavedBuffer){for(let Ht=0;Ht<V.locationSize;Ht++)u(V.location+Ht,ot.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ht=0;Ht<V.locationSize;Ht++)p(V.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let Ht=0;Ht<V.locationSize;Ht++)M(V.location+Ht,St/V.locationSize,X,dt,Ct*et,(Dt+St/V.locationSize*Ht)*et,xt)}else{if(rt.isInstancedBufferAttribute){for(let ot=0;ot<V.locationSize;ot++)u(V.location+ot,rt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ot=0;ot<V.locationSize;ot++)p(V.location+ot);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let ot=0;ot<V.locationSize;ot++)M(V.location+ot,St/V.locationSize,X,dt,St*et,St/V.locationSize*ot*et,xt)}}else if(G!==void 0){const dt=G[J];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(V.location,dt);break;case 3:s.vertexAttrib3fv(V.location,dt);break;case 4:s.vertexAttrib4fv(V.location,dt);break;default:s.vertexAttrib1fv(V.location,dt)}}}}b()}function L(){P();for(const y in n){const R=n[y];for(const z in R){const B=R[z];for(const W in B)h(B[W].object),delete B[W];delete R[z]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const z in R){const B=R[z];for(const W in B)h(B[W].object),delete B[W];delete R[z]}delete n[y.id]}function C(y){for(const R in n){const z=n[R];if(z[y.id]===void 0)continue;const B=z[y.id];for(const W in B)h(B[W].object),delete B[W];delete z[y.id]}}function P(){w(),r=!0,a!==i&&(a=i,c(a.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function Sf(s,t,e){let n;function i(c){n=c}function a(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,n,1)}function l(c,h,d,f){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)r(c[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function wf(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==Ze&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const P=C===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Mn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ln&&!P)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:L,maxSamples:A}}function bf(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new qn,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||i;return i=f,n=d.length,m},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,u=s.get(d);if(!i||g===null||g.length===0||a&&!p)a?h(null):c();else{const b=a?0:n,M=b*4;let x=u.clippingState||null;l.value=x,x=h(g,f,M,m);for(let L=0;L!==M;++L)x[L]=e[L];u.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const u=m+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<u)&&(p=new Float32Array(u));for(let M=0,x=m;M!==v;++M,x+=4)r.copy(d[M]).applyMatrix4(b,o),r.normal.toArray(p,x),p[x+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Ef(s){let t=new WeakMap;function e(r,o){return o===Qa?r.mapping=Ii:o===tr&&(r.mapping=Ui),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Qa||o===tr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Nh(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class oc extends sc{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ai=4,No=[.125,.215,.35,.446,.526,.582],Yn=20,Da=new oc,ko=new bt;let Ia=null,Ua=0,Na=0,ka=!1;const Xn=(1+Math.sqrt(5))/2,xi=1/Xn,Fo=[new T(-Xn,xi,0),new T(Xn,xi,0),new T(-xi,0,Xn),new T(xi,0,Xn),new T(0,Xn,-xi),new T(0,Xn,xi),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Oo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ia=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ho(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ia,Ua,Na),this._renderer.xr.enabled=ka,t.scissorTest=!1,Ds(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ii||t.mapping===Ui?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ia=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:rs,format:Ze,colorSpace:Oi,depthBuffer:!1},i=Bo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bo(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tf(a)),this._blurMaterial=Af(a,t,e)}return i}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Da)}_sceneToCubeUV(t,e,n,i){const o=new Ne(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(ko),h.toneMapping=Un,h.autoClear=!1;const m=new Le({name:"PMREM.Background",side:be,depthWrite:!1,depthTest:!1}),g=new Jt(new Hi,m);let v=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(ko),v=!0);for(let u=0;u<6;u++){const b=u%3;b===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):b===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const M=this._cubeSize;Ds(i,b*M,u>2?M:0,M,M),h.setRenderTarget(i),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ii||t.mapping===Ui;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ho()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zo());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new Jt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Ds(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Da)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Fo[(i-a-1)%Fo.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Jt(this._lodPlanes[i],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*Yn-1),v=a/g,p=isFinite(a)?1+Math.floor(h*v):Yn;p>Yn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Yn}`);const u=[];let b=0;for(let C=0;C<Yn;++C){const P=C/v,w=Math.exp(-P*P/2);u.push(w),C===0?b+=w:C<p&&(b+=2*w)}for(let C=0;C<u.length;C++)u[C]=u[C]/b;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const x=this._sizeLods[i],L=3*x*(i>M-Ai?i-M+Ai:0),A=4*(this._cubeSize-x);Ds(e,L,A,3*x,2*x),l.setRenderTarget(e),l.render(d,Da)}}function Tf(s){const t=[],e=[],n=[];let i=s;const a=s-Ai+1+No.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>s-Ai?l=No[r-s+Ai-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,v=3,p=2,u=1,b=new Float32Array(v*g*m),M=new Float32Array(p*g*m),x=new Float32Array(u*g*m);for(let A=0;A<m;A++){const C=A%3*2/3-1,P=A>2?0:-1,w=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];b.set(w,v*g*A),M.set(f,p*g*A);const y=[A,A,A,A,A,A];x.set(y,u*g*A)}const L=new ye;L.setAttribute("position",new xe(b,v)),L.setAttribute("uv",new xe(M,p)),L.setAttribute("faceIndex",new xe(x,u)),t.push(L),i>Ai&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bo(s,t,e){const n=new ti(s,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ds(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Af(s,t,e){const n=new Float32Array(Yn),i=new T(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:Yn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:$r(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function zo(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$r(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Ho(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$r(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function $r(){return`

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
	`}function Cf(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Qa||l===tr,h=l===Ii||l===Ui;if(c||h){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Oo(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&i(m)?(e===null&&(e=new Oo(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Rf(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ns("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Pf(s,t,e,n){const i={},a=new WeakMap;function r(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let p=0,u=v.length;p<u;p++)t.remove(v[p])}f.removeEventListener("dispose",r),delete i[f.id];const m=a.get(f);m&&(t.remove(m),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const g in f)t.update(f[g],s.ARRAY_BUFFER);const m=d.morphAttributes;for(const g in m){const v=m[g];for(let p=0,u=v.length;p<u;p++)t.update(v[p],s.ARRAY_BUFFER)}}function c(d){const f=[],m=d.index,g=d.attributes.position;let v=0;if(m!==null){const b=m.array;v=m.version;for(let M=0,x=b.length;M<x;M+=3){const L=b[M+0],A=b[M+1],C=b[M+2];f.push(L,A,A,C,C,L)}}else if(g!==void 0){const b=g.array;v=g.version;for(let M=0,x=b.length/3-1;M<x;M+=3){const L=M+0,A=M+1,C=M+2;f.push(L,A,A,C,C,L)}}else return;const p=new(Kl(f)?nc:ec)(f,1);p.version=v;const u=a.get(d);u&&t.remove(u),a.set(d,p)}function h(d){const f=a.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Lf(s,t,e){let n;function i(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,m){s.drawElements(n,m,a,f*r),e.update(m,n,1)}function c(f,m,g){g!==0&&(s.drawElementsInstanced(n,m,a,f*r,g),e.update(m,n,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,a,f,0,g);let p=0;for(let u=0;u<g;u++)p+=m[u];e.update(p,n,1)}function d(f,m,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<f.length;u++)c(f[u]/r,m[u],v[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,a,f,0,v,0,g);let u=0;for(let b=0;b<g;b++)u+=m[b]*v[b];e.update(u,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Df(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function If(s,t,e){const n=new WeakMap,i=new ne;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let y=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var m=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),p===!0&&(x=3);let L=o.attributes.position.count*x,A=1;L>t.maxTextureSize&&(A=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const C=new Float32Array(L*A*4*d),P=new Zl(C,L,A,d);P.type=ln,P.needsUpdate=!0;const w=x*4;for(let R=0;R<d;R++){const z=u[R],B=b[R],W=M[R],K=L*A*4*R;for(let G=0;G<z.count;G++){const J=G*w;g===!0&&(i.fromBufferAttribute(z,G),C[K+J+0]=i.x,C[K+J+1]=i.y,C[K+J+2]=i.z,C[K+J+3]=0),v===!0&&(i.fromBufferAttribute(B,G),C[K+J+4]=i.x,C[K+J+5]=i.y,C[K+J+6]=i.z,C[K+J+7]=0),p===!0&&(i.fromBufferAttribute(W,G),C[K+J+8]=i.x,C[K+J+9]=i.y,C[K+J+10]=i.z,C[K+J+11]=W.itemSize===4?i.w:1)}}f={count:d,texture:P,size:new Rt(L,A)},n.set(o,f),o.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function Uf(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return d}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}class lc extends Ee{constructor(t,e,n,i,a,r,o,l,c,h=Pi){if(h!==Pi&&h!==ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Pi&&(n=Qn),n===void 0&&h===ki&&(n=Ni),super(null,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fe,this.minFilter=l!==void 0?l:Fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const cc=new Ee,Vo=new lc(1,1),hc=new Zl,uc=new xh,dc=new ac,Go=[],Wo=[],qo=new Float32Array(16),Xo=new Float32Array(9),$o=new Float32Array(4);function Vi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=Go[i];if(a===void 0&&(a=new Float32Array(i),Go[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function ge(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function _e(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function aa(s,t){let e=Wo[t];e===void 0&&(e=new Int32Array(t),Wo[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Nf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function kf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;s.uniform2fv(this.addr,t),_e(e,t)}}function Ff(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;s.uniform3fv(this.addr,t),_e(e,t)}}function Of(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;s.uniform4fv(this.addr,t),_e(e,t)}}function Bf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;$o.set(n),s.uniformMatrix2fv(this.addr,!1,$o),_e(e,n)}}function zf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;Xo.set(n),s.uniformMatrix3fv(this.addr,!1,Xo),_e(e,n)}}function Hf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(ge(e,n))return;qo.set(n),s.uniformMatrix4fv(this.addr,!1,qo),_e(e,n)}}function Vf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Gf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;s.uniform2iv(this.addr,t),_e(e,t)}}function Wf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;s.uniform3iv(this.addr,t),_e(e,t)}}function qf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;s.uniform4iv(this.addr,t),_e(e,t)}}function Xf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function $f(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;s.uniform2uiv(this.addr,t),_e(e,t)}}function Yf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;s.uniform3uiv(this.addr,t),_e(e,t)}}function Kf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;s.uniform4uiv(this.addr,t),_e(e,t)}}function jf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(Vo.compareFunction=Yl,a=Vo):a=cc,e.setTexture2D(t||a,i)}function Zf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||uc,i)}function Jf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||dc,i)}function Qf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||hc,i)}function tp(s){switch(s){case 5126:return Nf;case 35664:return kf;case 35665:return Ff;case 35666:return Of;case 35674:return Bf;case 35675:return zf;case 35676:return Hf;case 5124:case 35670:return Vf;case 35667:case 35671:return Gf;case 35668:case 35672:return Wf;case 35669:case 35673:return qf;case 5125:return Xf;case 36294:return $f;case 36295:return Yf;case 36296:return Kf;case 35678:case 36198:case 36298:case 36306:case 35682:return jf;case 35679:case 36299:case 36307:return Zf;case 35680:case 36300:case 36308:case 36293:return Jf;case 36289:case 36303:case 36311:case 36292:return Qf}}function ep(s,t){s.uniform1fv(this.addr,t)}function np(s,t){const e=Vi(t,this.size,2);s.uniform2fv(this.addr,e)}function ip(s,t){const e=Vi(t,this.size,3);s.uniform3fv(this.addr,e)}function sp(s,t){const e=Vi(t,this.size,4);s.uniform4fv(this.addr,e)}function ap(s,t){const e=Vi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function rp(s,t){const e=Vi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function op(s,t){const e=Vi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function lp(s,t){s.uniform1iv(this.addr,t)}function cp(s,t){s.uniform2iv(this.addr,t)}function hp(s,t){s.uniform3iv(this.addr,t)}function up(s,t){s.uniform4iv(this.addr,t)}function dp(s,t){s.uniform1uiv(this.addr,t)}function fp(s,t){s.uniform2uiv(this.addr,t)}function pp(s,t){s.uniform3uiv(this.addr,t)}function mp(s,t){s.uniform4uiv(this.addr,t)}function gp(s,t,e){const n=this.cache,i=t.length,a=aa(e,i);ge(n,a)||(s.uniform1iv(this.addr,a),_e(n,a));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||cc,a[r])}function _p(s,t,e){const n=this.cache,i=t.length,a=aa(e,i);ge(n,a)||(s.uniform1iv(this.addr,a),_e(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||uc,a[r])}function vp(s,t,e){const n=this.cache,i=t.length,a=aa(e,i);ge(n,a)||(s.uniform1iv(this.addr,a),_e(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||dc,a[r])}function xp(s,t,e){const n=this.cache,i=t.length,a=aa(e,i);ge(n,a)||(s.uniform1iv(this.addr,a),_e(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||hc,a[r])}function yp(s){switch(s){case 5126:return ep;case 35664:return np;case 35665:return ip;case 35666:return sp;case 35674:return ap;case 35675:return rp;case 35676:return op;case 5124:case 35670:return lp;case 35667:case 35671:return cp;case 35668:case 35672:return hp;case 35669:case 35673:return up;case 5125:return dp;case 36294:return fp;case 36295:return pp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return gp;case 35679:case 36299:case 36307:return _p;case 35680:case 36300:case 36308:case 36293:return vp;case 36289:case 36303:case 36311:case 36292:return xp}}class Mp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tp(e.type)}}class Sp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yp(e.type)}}class wp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const Fa=/(\w+)(\])?(\[|\.)?/g;function Yo(s,t){s.seq.push(t),s.map[t.id]=t}function bp(s,t,e){const n=s.name,i=n.length;for(Fa.lastIndex=0;;){const a=Fa.exec(n),r=Fa.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){Yo(e,c===void 0?new Mp(o,s,t):new Sp(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new wp(o),Yo(e,d)),e=d}}}class js{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),r=t.getUniformLocation(e,a.name);bp(a,r,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Ko(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Ep=37297;let Tp=0;function Ap(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const jo=new Ft;function Cp(s){$t._getMatrix(jo,$t.workingColorSpace,s);const t=`mat3( ${jo.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(s)){case sa:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Zo(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+Ap(s.getShaderSource(t),r)}else return i}function Rp(s,t){const e=Cp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Pp(s,t){let e;switch(t){case $c:e="Linear";break;case Yc:e="Reinhard";break;case Kc:e="Cineon";break;case kl:e="ACESFilmic";break;case Zc:e="AgX";break;case Jc:e="Neutral";break;case jc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Is=new T;function Lp(){$t.getLuminanceCoefficients(Is);const s=Is.x.toFixed(4),t=Is.y.toFixed(4),e=Is.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function Ip(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Up(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function is(s){return s!==""}function Jo(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qo(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Np=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lr(s){return s.replace(Np,Fp)}const kp=new Map;function Fp(s,t){let e=Bt[t];if(e===void 0){const n=kp.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lr(e)}const Op=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tl(s){return s.replace(Op,Bp)}function Bp(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function el(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function zp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ii:case Ui:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ui:t="ENVMAP_MODE_REFRACTION";break}return t}function Gp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Or:t="ENVMAP_BLENDING_MULTIPLY";break;case qc:t="ENVMAP_BLENDING_MIX";break;case Xc:t="ENVMAP_BLENDING_ADD";break}return t}function Wp(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function qp(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=zp(e),c=Hp(e),h=Vp(e),d=Gp(e),f=Wp(e),m=Dp(e),g=Ip(a),v=i.createProgram();let p,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(is).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(is).join(`
`),u.length>0&&(u+=`
`)):(p=[el(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),u=[el(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Un?Pp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Rp("linearToOutputTexel",e.outputColorSpace),Lp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(is).join(`
`)),r=Lr(r),r=Jo(r,e),r=Qo(r,e),o=Lr(o),o=Jo(o,e),o=Qo(o,e),r=tl(r),o=tl(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",e.glslVersion===po?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===po?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const M=b+p+r,x=b+u+o,L=Ko(i,i.VERTEX_SHADER,M),A=Ko(i,i.FRAGMENT_SHADER,x);i.attachShader(v,L),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(R){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(v).trim(),B=i.getShaderInfoLog(L).trim(),W=i.getShaderInfoLog(A).trim();let K=!0,G=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,L,A);else{const J=Zo(i,L,"vertex"),V=Zo(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+J+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||W==="")&&(G=!1);G&&(R.diagnostics={runnable:K,programLog:z,vertexShader:{log:B,prefix:p},fragmentShader:{log:W,prefix:u}})}i.deleteShader(L),i.deleteShader(A),P=new js(i,v),w=Up(i,v)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,Ep)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=A,this}let Xp=0;class $p{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Yp(t),e.set(t,n)),n}}class Yp{constructor(t){this.id=Xp++,this.code=t,this.usedTimes=0}}function Kp(s,t,e,n,i,a,r){const o=new Ql,l=new $p,c=new Set,h=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let m=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,y,R,z,B){const W=z.fog,K=B.geometry,G=w.isMeshStandardMaterial?z.environment:null,J=(w.isMeshStandardMaterial?e:t).get(w.envMap||G),V=J&&J.mapping===ia?J.image.height:null,rt=g[w.type];w.precision!==null&&(m=i.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,St=dt!==void 0?dt.length:0;let zt=0;K.morphAttributes.position!==void 0&&(zt=1),K.morphAttributes.normal!==void 0&&(zt=2),K.morphAttributes.color!==void 0&&(zt=3);let ie,X,et,xt;if(rt){const Qt=an[rt];ie=Qt.vertexShader,X=Qt.fragmentShader}else ie=w.vertexShader,X=w.fragmentShader,l.update(w),et=l.getVertexShaderID(w),xt=l.getFragmentShaderID(w);const ot=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),Dt=B.isInstancedMesh===!0,Ht=B.isBatchedMesh===!0,he=!!w.map,qt=!!w.matcap,fe=!!J,N=!!w.aoMap,Be=!!w.lightMap,Vt=!!w.bumpMap,Gt=!!w.normalMap,Tt=!!w.displacementMap,re=!!w.emissiveMap,Et=!!w.metalnessMap,E=!!w.roughnessMap,_=w.anisotropy>0,k=w.clearcoat>0,$=w.dispersion>0,Z=w.iridescence>0,q=w.sheen>0,yt=w.transmission>0,lt=_&&!!w.anisotropyMap,ft=k&&!!w.clearcoatMap,Xt=k&&!!w.clearcoatNormalMap,Q=k&&!!w.clearcoatRoughnessMap,pt=Z&&!!w.iridescenceMap,At=Z&&!!w.iridescenceThicknessMap,Pt=q&&!!w.sheenColorMap,mt=q&&!!w.sheenRoughnessMap,Wt=!!w.specularMap,Ot=!!w.specularColorMap,se=!!w.specularIntensityMap,D=yt&&!!w.transmissionMap,at=yt&&!!w.thicknessMap,H=!!w.gradientMap,Y=!!w.alphaMap,ut=w.alphaTest>0,ct=!!w.alphaHash,Nt=!!w.extensions;let ue=Un;w.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ue=s.toneMapping);const Me={shaderID:rt,shaderType:w.type,shaderName:w.name,vertexShader:ie,fragmentShader:X,defines:w.defines,customVertexShaderID:et,customFragmentShaderID:xt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:Ht,batchingColor:Ht&&B._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&B.instanceColor!==null,instancingMorph:Dt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Oi,alphaToCoverage:!!w.alphaToCoverage,map:he,matcap:qt,envMap:fe,envMapMode:fe&&J.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:Be,bumpMap:Vt,normalMap:Gt,displacementMap:f&&Tt,emissiveMap:re,normalMapObjectSpace:Gt&&w.normalMapType===nh,normalMapTangentSpace:Gt&&w.normalMapType===$l,metalnessMap:Et,roughnessMap:E,anisotropy:_,anisotropyMap:lt,clearcoat:k,clearcoatMap:ft,clearcoatNormalMap:Xt,clearcoatRoughnessMap:Q,dispersion:$,iridescence:Z,iridescenceMap:pt,iridescenceThicknessMap:At,sheen:q,sheenColorMap:Pt,sheenRoughnessMap:mt,specularMap:Wt,specularColorMap:Ot,specularIntensityMap:se,transmission:yt,transmissionMap:D,thicknessMap:at,gradientMap:H,opaque:w.transparent===!1&&w.blending===Ri&&w.alphaToCoverage===!1,alphaMap:Y,alphaTest:ut,alphaHash:ct,combine:w.combine,mapUv:he&&v(w.map.channel),aoMapUv:N&&v(w.aoMap.channel),lightMapUv:Be&&v(w.lightMap.channel),bumpMapUv:Vt&&v(w.bumpMap.channel),normalMapUv:Gt&&v(w.normalMap.channel),displacementMapUv:Tt&&v(w.displacementMap.channel),emissiveMapUv:re&&v(w.emissiveMap.channel),metalnessMapUv:Et&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:lt&&v(w.anisotropyMap.channel),clearcoatMapUv:ft&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:At&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:mt&&v(w.sheenRoughnessMap.channel),specularMapUv:Wt&&v(w.specularMap.channel),specularColorMapUv:Ot&&v(w.specularColorMap.channel),specularIntensityMapUv:se&&v(w.specularIntensityMap.channel),transmissionMapUv:D&&v(w.transmissionMap.channel),thicknessMapUv:at&&v(w.thicknessMap.channel),alphaMapUv:Y&&v(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Gt||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(he||Y),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ct,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:zt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ue,decodeVideoTexture:he&&w.map.isVideoTexture===!0&&$t.getTransfer(w.map.colorSpace)===te,decodeVideoTextureEmissive:re&&w.emissiveMap.isVideoTexture===!0&&$t.getTransfer(w.emissiveMap.colorSpace)===te,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ke,flipSided:w.side===be,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Nt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&w.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function u(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)y.push(R),y.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(b(y,w),M(y,w),y.push(s.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function b(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function M(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){const y=g[w.type];let R;if(y){const z=an[y];R=Lh.clone(z.uniforms)}else R=w.uniforms;return R}function L(w,y){let R;for(let z=0,B=h.length;z<B;z++){const W=h[z];if(W.cacheKey===y){R=W,++R.usedTimes;break}}return R===void 0&&(R=new qp(s,y,w,a),h.push(R)),R}function A(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:x,acquireProgram:L,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:P}}function jp(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function Zp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function nl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function il(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(d,f,m,g,v,p){let u=s[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},s[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=v,u.group=p),t++,u}function o(d,f,m,g,v,p){const u=r(d,f,m,g,v,p);m.transmission>0?n.push(u):m.transparent===!0?i.push(u):e.push(u)}function l(d,f,m,g,v,p){const u=r(d,f,m,g,v,p);m.transmission>0?n.unshift(u):m.transparent===!0?i.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||Zp),n.length>1&&n.sort(f||nl),i.length>1&&i.sort(f||nl)}function h(){for(let d=t,f=s.length;d<f;d++){const m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:h,sort:c}}function Jp(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new il,s.set(n,[r])):i>=a.length?(r=new il,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Qp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new bt};break;case"SpotLight":e={position:new T,direction:new T,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new T,halfWidth:new T,halfHeight:new T};break}return s[t.id]=e,e}}}function tm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let em=0;function nm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function im(s){const t=new Qp,e=tm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);const i=new T,a=new Kt,r=new Kt;function o(c){let h=0,d=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,g=0,v=0,p=0,u=0,b=0,M=0,x=0,L=0,A=0,C=0;c.sort(nm);for(let w=0,y=c.length;w<y;w++){const R=c[w],z=R.color,B=R.intensity,W=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*B,d+=z.g*B,f+=z.b*B;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],B);C++}else if(R.isDirectionalLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const J=R.shadow,V=e.get(R);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=R.shadow.matrix,b++}n.directional[m]=G,m++}else if(R.isSpotLight){const G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(z).multiplyScalar(B),G.distance=W,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[v]=G;const J=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,J.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[v]=J.matrix,R.castShadow){const V=e.get(R);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=K,x++}v++}else if(R.isRectAreaLight){const G=t.get(R);G.color.copy(z).multiplyScalar(B),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=G,p++}else if(R.isPointLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){const J=R.shadow,V=e.get(R);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=G,g++}else if(R.isHemisphereLight){const G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(B),G.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[u]=G,u++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==p||P.hemiLength!==u||P.numDirectionalShadows!==b||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==L||P.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=p,P.hemiLength=u,P.numDirectionalShadows=b,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=L,P.numLightProbes=C,n.version=em++)}function l(c,h){let d=0,f=0,m=0,g=0,v=0;const p=h.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){const M=c[u];if(M.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),d++}else if(M.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),r.identity(),a.copy(M.matrixWorld),a.premultiply(p),r.extractRotation(a),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function sl(s){const t=new im(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function sm(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new sl(s),t.set(i,[o])):a>=r.length?(o=new sl(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class am extends si{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rm extends si{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lm=`uniform sampler2D shadow_pass;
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
}`;function cm(s,t,e){let n=new Xr;const i=new Rt,a=new Rt,r=new ne,o=new am({depthPacking:eh}),l=new rm,c={},h=e.maxTextureSize,d={[kn]:be,[be]:kn,[ke]:ke},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:om,fragmentShader:lm}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Jt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ul;let u=this.type;this.render=function(A,C,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const w=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),z=s.state;z.setBlending(In),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=u!==vn&&this.type===vn,W=u===vn&&this.type!==vn;for(let K=0,G=A.length;K<G;K++){const J=A[K],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const rt=V.getFrameExtents();if(i.multiply(rt),a.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/rt.x),i.x=a.x*rt.x,V.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/rt.y),i.y=a.y*rt.y,V.mapSize.y=a.y)),V.map===null||B===!0||W===!0){const St=this.type!==vn?{minFilter:Fe,magFilter:Fe}:{};V.map!==null&&V.map.dispose(),V.map=new ti(i.x,i.y,St),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const dt=V.getViewportCount();for(let St=0;St<dt;St++){const zt=V.getViewport(St);r.set(a.x*zt.x,a.y*zt.y,a.x*zt.z,a.y*zt.w),z.viewport(r),V.updateMatrices(J,St),n=V.getFrustum(),x(C,P,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===vn&&b(V,P),V.needsUpdate=!1}u=this.type,p.needsUpdate=!1,s.setRenderTarget(w,y,R)};function b(A,C){const P=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ti(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,P,f,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,P,m,v,null)}function M(A,C,P,w){let y=null;const R=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)y=R;else if(y=P.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const z=y.uuid,B=C.uuid;let W=c[z];W===void 0&&(W={},c[z]=W);let K=W[B];K===void 0&&(K=y.clone(),W[B]=K,C.addEventListener("dispose",L)),y=K}if(y.visible=C.visible,y.wireframe=C.wireframe,w===vn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=s.properties.get(y);z.light=P}return y}function x(A,C,P,w,y){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===vn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const B=t.update(A),W=A.material;if(Array.isArray(W)){const K=B.groups;for(let G=0,J=K.length;G<J;G++){const V=K[G],rt=W[V.materialIndex];if(rt&&rt.visible){const dt=M(A,rt,w,y);A.onBeforeShadow(s,A,C,P,B,dt,V),s.renderBufferDirect(P,null,B,dt,A,V),A.onAfterShadow(s,A,C,P,B,dt,V)}}}else if(W.visible){const K=M(A,W,w,y);A.onBeforeShadow(s,A,C,P,B,K,null),s.renderBufferDirect(P,null,B,K,A,null),A.onAfterShadow(s,A,C,P,B,K,null)}}const z=A.children;for(let B=0,W=z.length;B<W;B++)x(z[B],C,P,w,y)}function L(A){A.target.removeEventListener("dispose",L);for(const P in c){const w=c[P],y=A.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const hm={[Xa]:$a,[Ya]:Za,[Ka]:Ja,[Di]:ja,[$a]:Xa,[Za]:Ya,[Ja]:Ka,[ja]:Di};function um(s,t){function e(){let D=!1;const at=new ne;let H=null;const Y=new ne(0,0,0,0);return{setMask:function(ut){H!==ut&&!D&&(s.colorMask(ut,ut,ut,ut),H=ut)},setLocked:function(ut){D=ut},setClear:function(ut,ct,Nt,ue,Me){Me===!0&&(ut*=ue,ct*=ue,Nt*=ue),at.set(ut,ct,Nt,ue),Y.equals(at)===!1&&(s.clearColor(ut,ct,Nt,ue),Y.copy(at))},reset:function(){D=!1,H=null,Y.set(-1,0,0,0)}}}function n(){let D=!1,at=!1,H=null,Y=null,ut=null;return{setReversed:function(ct){if(at!==ct){const Nt=t.get("EXT_clip_control");at?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const ue=ut;ut=null,this.setClear(ue)}at=ct},getReversed:function(){return at},setTest:function(ct){ct?ot(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(ct){H!==ct&&!D&&(s.depthMask(ct),H=ct)},setFunc:function(ct){if(at&&(ct=hm[ct]),Y!==ct){switch(ct){case Xa:s.depthFunc(s.NEVER);break;case $a:s.depthFunc(s.ALWAYS);break;case Ya:s.depthFunc(s.LESS);break;case Di:s.depthFunc(s.LEQUAL);break;case Ka:s.depthFunc(s.EQUAL);break;case ja:s.depthFunc(s.GEQUAL);break;case Za:s.depthFunc(s.GREATER);break;case Ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Y=ct}},setLocked:function(ct){D=ct},setClear:function(ct){ut!==ct&&(at&&(ct=1-ct),s.clearDepth(ct),ut=ct)},reset:function(){D=!1,H=null,Y=null,ut=null,at=!1}}}function i(){let D=!1,at=null,H=null,Y=null,ut=null,ct=null,Nt=null,ue=null,Me=null;return{setTest:function(Qt){D||(Qt?ot(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(Qt){at!==Qt&&!D&&(s.stencilMask(Qt),at=Qt)},setFunc:function(Qt,qe,hn){(H!==Qt||Y!==qe||ut!==hn)&&(s.stencilFunc(Qt,qe,hn),H=Qt,Y=qe,ut=hn)},setOp:function(Qt,qe,hn){(ct!==Qt||Nt!==qe||ue!==hn)&&(s.stencilOp(Qt,qe,hn),ct=Qt,Nt=qe,ue=hn)},setLocked:function(Qt){D=Qt},setClear:function(Qt){Me!==Qt&&(s.clearStencil(Qt),Me=Qt)},reset:function(){D=!1,at=null,H=null,Y=null,ut=null,ct=null,Nt=null,ue=null,Me=null}}}const a=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,m=[],g=null,v=!1,p=null,u=null,b=null,M=null,x=null,L=null,A=null,C=new bt(0,0,0),P=0,w=!1,y=null,R=null,z=null,B=null,W=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=J>=2);let rt=null,dt={};const St=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),ie=new ne().fromArray(St),X=new ne().fromArray(zt);function et(D,at,H,Y){const ut=new Uint8Array(4),ct=s.createTexture();s.bindTexture(D,ct),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<H;Nt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,Y,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(at+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return ct}const xt={};xt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ot(s.DEPTH_TEST),r.setFunc(Di),Vt(!1),Gt(co),ot(s.CULL_FACE),N(In);function ot(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ct(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Dt(D,at){return d[D]!==at?(s.bindFramebuffer(D,at),d[D]=at,D===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=at),D===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Ht(D,at){let H=m,Y=!1;if(D){H=f.get(at),H===void 0&&(H=[],f.set(at,H));const ut=D.textures;if(H.length!==ut.length||H[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,Nt=ut.length;ct<Nt;ct++)H[ct]=s.COLOR_ATTACHMENT0+ct;H.length=ut.length,Y=!0}}else H[0]!==s.BACK&&(H[0]=s.BACK,Y=!0);Y&&s.drawBuffers(H)}function he(D){return g!==D?(s.useProgram(D),g=D,!0):!1}const qt={[$n]:s.FUNC_ADD,[Cc]:s.FUNC_SUBTRACT,[Rc]:s.FUNC_REVERSE_SUBTRACT};qt[Pc]=s.MIN,qt[Lc]=s.MAX;const fe={[Dc]:s.ZERO,[Ic]:s.ONE,[Uc]:s.SRC_COLOR,[Wa]:s.SRC_ALPHA,[zc]:s.SRC_ALPHA_SATURATE,[Oc]:s.DST_COLOR,[kc]:s.DST_ALPHA,[Nc]:s.ONE_MINUS_SRC_COLOR,[qa]:s.ONE_MINUS_SRC_ALPHA,[Bc]:s.ONE_MINUS_DST_COLOR,[Fc]:s.ONE_MINUS_DST_ALPHA,[Hc]:s.CONSTANT_COLOR,[Vc]:s.ONE_MINUS_CONSTANT_COLOR,[Gc]:s.CONSTANT_ALPHA,[Wc]:s.ONE_MINUS_CONSTANT_ALPHA};function N(D,at,H,Y,ut,ct,Nt,ue,Me,Qt){if(D===In){v===!0&&(Ct(s.BLEND),v=!1);return}if(v===!1&&(ot(s.BLEND),v=!0),D!==Ac){if(D!==p||Qt!==w){if((u!==$n||x!==$n)&&(s.blendEquation(s.FUNC_ADD),u=$n,x=$n),Qt)switch(D){case Ri:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qe:s.blendFunc(s.ONE,s.ONE);break;case ho:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case uo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qe:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ho:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case uo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,M=null,L=null,A=null,C.set(0,0,0),P=0,p=D,w=Qt}return}ut=ut||at,ct=ct||H,Nt=Nt||Y,(at!==u||ut!==x)&&(s.blendEquationSeparate(qt[at],qt[ut]),u=at,x=ut),(H!==b||Y!==M||ct!==L||Nt!==A)&&(s.blendFuncSeparate(fe[H],fe[Y],fe[ct],fe[Nt]),b=H,M=Y,L=ct,A=Nt),(ue.equals(C)===!1||Me!==P)&&(s.blendColor(ue.r,ue.g,ue.b,Me),C.copy(ue),P=Me),p=D,w=!1}function Be(D,at){D.side===ke?Ct(s.CULL_FACE):ot(s.CULL_FACE);let H=D.side===be;at&&(H=!H),Vt(H),D.blending===Ri&&D.transparent===!1?N(In):N(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);const Y=D.stencilWrite;o.setTest(Y),Y&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),re(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(D){y!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),y=D)}function Gt(D){D!==Ec?(ot(s.CULL_FACE),D!==R&&(D===co?s.cullFace(s.BACK):D===Tc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),R=D}function Tt(D){D!==z&&(G&&s.lineWidth(D),z=D)}function re(D,at,H){D?(ot(s.POLYGON_OFFSET_FILL),(B!==at||W!==H)&&(s.polygonOffset(at,H),B=at,W=H)):Ct(s.POLYGON_OFFSET_FILL)}function Et(D){D?ot(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function E(D){D===void 0&&(D=s.TEXTURE0+K-1),rt!==D&&(s.activeTexture(D),rt=D)}function _(D,at,H){H===void 0&&(rt===null?H=s.TEXTURE0+K-1:H=rt);let Y=dt[H];Y===void 0&&(Y={type:void 0,texture:void 0},dt[H]=Y),(Y.type!==D||Y.texture!==at)&&(rt!==H&&(s.activeTexture(H),rt=H),s.bindTexture(D,at||xt[D]),Y.type=D,Y.texture=at)}function k(){const D=dt[rt];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(D){ie.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ie.copy(D))}function mt(D){X.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function Wt(D,at){let H=c.get(at);H===void 0&&(H=new WeakMap,c.set(at,H));let Y=H.get(D);Y===void 0&&(Y=s.getUniformBlockIndex(at,D.name),H.set(D,Y))}function Ot(D,at){const Y=c.get(at).get(D);l.get(at)!==Y&&(s.uniformBlockBinding(at,Y,D.__bindingPointIndex),l.set(at,Y))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},rt=null,dt={},d={},f=new WeakMap,m=[],g=null,v=!1,p=null,u=null,b=null,M=null,x=null,L=null,A=null,C=new bt(0,0,0),P=0,w=!1,y=null,R=null,z=null,B=null,W=null,ie.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ot,disable:Ct,bindFramebuffer:Dt,drawBuffers:Ht,useProgram:he,setBlending:N,setMaterial:Be,setFlipSided:Vt,setCullFace:Gt,setLineWidth:Tt,setPolygonOffset:re,setScissorTest:Et,activeTexture:E,bindTexture:_,unbindTexture:k,compressedTexImage2D:$,compressedTexImage3D:Z,texImage2D:pt,texImage3D:At,updateUBOMapping:Wt,uniformBlockBinding:Ot,texStorage2D:Xt,texStorage3D:Q,texSubImage2D:q,texSubImage3D:yt,compressedTexSubImage2D:lt,compressedTexSubImage3D:ft,scissor:Pt,viewport:mt,reset:se}}function al(s,t,e,n){const i=dm(n);switch(e){case Hl:return s*t;case Gl:return s*t;case Wl:return s*t*2;case Vr:return s*t/i.components*i.byteLength;case Gr:return s*t/i.components*i.byteLength;case ql:return s*t*2/i.components*i.byteLength;case Wr:return s*t*2/i.components*i.byteLength;case Vl:return s*t*3/i.components*i.byteLength;case Ze:return s*t*4/i.components*i.byteLength;case qr:return s*t*4/i.components*i.byteLength;case qs:case Xs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $s:case Ys:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sr:case rr:return Math.max(s,16)*Math.max(t,8)/4;case ir:case ar:return Math.max(s,8)*Math.max(t,8)/2;case or:case lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ur:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case dr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case fr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case pr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case mr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case gr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case _r:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case vr:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case xr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case yr:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Mr:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Sr:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case wr:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ks:case br:case Er:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Xl:case Tr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ar:case Cr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(s){switch(s){case Mn:case Ol:return{byteLength:1,components:1};case ss:case Bl:case rs:return{byteLength:2,components:1};case zr:case Hr:return{byteLength:2,components:4};case Qn:case Br:case ln:return{byteLength:4,components:1};case zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function fm(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return m?new OffscreenCanvas(E,_):Qs("canvas")}function v(E,_,k){let $=1;const Z=Et(E);if((Z.width>k||Z.height>k)&&($=k/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const q=Math.floor($*Z.width),yt=Math.floor($*Z.height);d===void 0&&(d=g(q,yt));const lt=_?g(q,yt):d;return lt.width=q,lt.height=yt,lt.getContext("2d").drawImage(E,0,0,q,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+yt+")."),lt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function p(E){return E.generateMipmaps}function u(E){s.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(E,_,k,$,Z=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=_;if(_===s.RED&&(k===s.FLOAT&&(q=s.R32F),k===s.HALF_FLOAT&&(q=s.R16F),k===s.UNSIGNED_BYTE&&(q=s.R8)),_===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(q=s.R8UI),k===s.UNSIGNED_SHORT&&(q=s.R16UI),k===s.UNSIGNED_INT&&(q=s.R32UI),k===s.BYTE&&(q=s.R8I),k===s.SHORT&&(q=s.R16I),k===s.INT&&(q=s.R32I)),_===s.RG&&(k===s.FLOAT&&(q=s.RG32F),k===s.HALF_FLOAT&&(q=s.RG16F),k===s.UNSIGNED_BYTE&&(q=s.RG8)),_===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(q=s.RG8UI),k===s.UNSIGNED_SHORT&&(q=s.RG16UI),k===s.UNSIGNED_INT&&(q=s.RG32UI),k===s.BYTE&&(q=s.RG8I),k===s.SHORT&&(q=s.RG16I),k===s.INT&&(q=s.RG32I)),_===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(q=s.RGB8UI),k===s.UNSIGNED_SHORT&&(q=s.RGB16UI),k===s.UNSIGNED_INT&&(q=s.RGB32UI),k===s.BYTE&&(q=s.RGB8I),k===s.SHORT&&(q=s.RGB16I),k===s.INT&&(q=s.RGB32I)),_===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),k===s.UNSIGNED_INT&&(q=s.RGBA32UI),k===s.BYTE&&(q=s.RGBA8I),k===s.SHORT&&(q=s.RGBA16I),k===s.INT&&(q=s.RGBA32I)),_===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),_===s.RGBA){const yt=Z?sa:$t.getTransfer($);k===s.FLOAT&&(q=s.RGBA32F),k===s.HALF_FLOAT&&(q=s.RGBA16F),k===s.UNSIGNED_BYTE&&(q=yt===te?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(E,_){let k;return E?_===null||_===Qn||_===Ni?k=s.DEPTH24_STENCIL8:_===ln?k=s.DEPTH32F_STENCIL8:_===ss&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Qn||_===Ni?k=s.DEPTH_COMPONENT24:_===ln?k=s.DEPTH_COMPONENT32F:_===ss&&(k=s.DEPTH_COMPONENT16),k}function L(E,_){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Fe&&E.minFilter!==on?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function A(E){const _=E.target;_.removeEventListener("dispose",A),P(_),_.isVideoTexture&&h.delete(_)}function C(E){const _=E.target;_.removeEventListener("dispose",C),y(_)}function P(E){const _=n.get(E);if(_.__webglInit===void 0)return;const k=E.source,$=f.get(k);if($){const Z=$[_.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(E),Object.keys($).length===0&&f.delete(k)}n.remove(E)}function w(E){const _=n.get(E);s.deleteTexture(_.__webglTexture);const k=E.source,$=f.get(k);delete $[_.__cacheKey],r.memory.textures--}function y(E){const _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let Z=0;Z<_.__webglFramebuffer[$].length;Z++)s.deleteFramebuffer(_.__webglFramebuffer[$][Z]);else s.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)s.deleteFramebuffer(_.__webglFramebuffer[$]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const k=E.textures;for(let $=0,Z=k.length;$<Z;$++){const q=n.get(k[$]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),r.memory.textures--),n.remove(k[$])}n.remove(E)}let R=0;function z(){R=0}function B(){const E=R;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),R+=1,E}function W(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function K(E,_){const k=n.get(E);if(E.isVideoTexture&&Tt(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){const $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,E,_);return}}e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+_)}function G(E,_){const k=n.get(E);if(E.version>0&&k.__version!==E.version){X(k,E,_);return}e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+_)}function J(E,_){const k=n.get(E);if(E.version>0&&k.__version!==E.version){X(k,E,_);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+_)}function V(E,_){const k=n.get(E);if(E.version>0&&k.__version!==E.version){et(k,E,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+_)}const rt={[er]:s.REPEAT,[Kn]:s.CLAMP_TO_EDGE,[nr]:s.MIRRORED_REPEAT},dt={[Fe]:s.NEAREST,[Qc]:s.NEAREST_MIPMAP_NEAREST,[fs]:s.NEAREST_MIPMAP_LINEAR,[on]:s.LINEAR,[ca]:s.LINEAR_MIPMAP_NEAREST,[jn]:s.LINEAR_MIPMAP_LINEAR},St={[ih]:s.NEVER,[ch]:s.ALWAYS,[sh]:s.LESS,[Yl]:s.LEQUAL,[ah]:s.EQUAL,[lh]:s.GEQUAL,[rh]:s.GREATER,[oh]:s.NOTEQUAL};function zt(E,_){if(_.type===ln&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===on||_.magFilter===ca||_.magFilter===fs||_.magFilter===jn||_.minFilter===on||_.minFilter===ca||_.minFilter===fs||_.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,rt[_.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,rt[_.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,rt[_.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,dt[_.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,dt[_.minFilter]),_.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,St[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Fe||_.minFilter!==fs&&_.minFilter!==jn||_.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ie(E,_){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",A));const $=_.source;let Z=f.get($);Z===void 0&&(Z={},f.set($,Z));const q=W(_);if(q!==E.__cacheKey){Z[q]===void 0&&(Z[q]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,k=!0),Z[q].usedTimes++;const yt=Z[E.__cacheKey];yt!==void 0&&(Z[E.__cacheKey].usedTimes--,yt.usedTimes===0&&w(_)),E.__cacheKey=q,E.__webglTexture=Z[q].texture}return k}function X(E,_,k){let $=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=s.TEXTURE_3D);const Z=ie(E,_),q=_.source;e.bindTexture($,E.__webglTexture,s.TEXTURE0+k);const yt=n.get(q);if(q.version!==yt.__version||Z===!0){e.activeTexture(s.TEXTURE0+k);const lt=$t.getPrimaries($t.workingColorSpace),ft=_.colorSpace===Dn?null:$t.getPrimaries(_.colorSpace),Xt=_.colorSpace===Dn||lt===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Q=v(_.image,!1,i.maxTextureSize);Q=re(_,Q);const pt=a.convert(_.format,_.colorSpace),At=a.convert(_.type);let Pt=M(_.internalFormat,pt,At,_.colorSpace,_.isVideoTexture);zt($,_);let mt;const Wt=_.mipmaps,Ot=_.isVideoTexture!==!0,se=yt.__version===void 0||Z===!0,D=q.dataReady,at=L(_,Q);if(_.isDepthTexture)Pt=x(_.format===ki,_.type),se&&(Ot?e.texStorage2D(s.TEXTURE_2D,1,Pt,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,Pt,Q.width,Q.height,0,pt,At,null));else if(_.isDataTexture)if(Wt.length>0){Ot&&se&&e.texStorage2D(s.TEXTURE_2D,at,Pt,Wt[0].width,Wt[0].height);for(let H=0,Y=Wt.length;H<Y;H++)mt=Wt[H],Ot?D&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,mt.width,mt.height,pt,At,mt.data):e.texImage2D(s.TEXTURE_2D,H,Pt,mt.width,mt.height,0,pt,At,mt.data);_.generateMipmaps=!1}else Ot?(se&&e.texStorage2D(s.TEXTURE_2D,at,Pt,Q.width,Q.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,pt,At,Q.data)):e.texImage2D(s.TEXTURE_2D,0,Pt,Q.width,Q.height,0,pt,At,Q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ot&&se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Pt,Wt[0].width,Wt[0].height,Q.depth);for(let H=0,Y=Wt.length;H<Y;H++)if(mt=Wt[H],_.format!==Ze)if(pt!==null)if(Ot){if(D)if(_.layerUpdates.size>0){const ut=al(mt.width,mt.height,_.format,_.type);for(const ct of _.layerUpdates){const Nt=mt.data.subarray(ct*ut/mt.data.BYTES_PER_ELEMENT,(ct+1)*ut/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,ct,mt.width,mt.height,1,pt,Nt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,mt.width,mt.height,Q.depth,pt,mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,H,Pt,mt.width,mt.height,Q.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,mt.width,mt.height,Q.depth,pt,At,mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,H,Pt,mt.width,mt.height,Q.depth,0,pt,At,mt.data)}else{Ot&&se&&e.texStorage2D(s.TEXTURE_2D,at,Pt,Wt[0].width,Wt[0].height);for(let H=0,Y=Wt.length;H<Y;H++)mt=Wt[H],_.format!==Ze?pt!==null?Ot?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,H,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(s.TEXTURE_2D,H,Pt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?D&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,mt.width,mt.height,pt,At,mt.data):e.texImage2D(s.TEXTURE_2D,H,Pt,mt.width,mt.height,0,pt,At,mt.data)}else if(_.isDataArrayTexture)if(Ot){if(se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Pt,Q.width,Q.height,Q.depth),D)if(_.layerUpdates.size>0){const H=al(Q.width,Q.height,_.format,_.type);for(const Y of _.layerUpdates){const ut=Q.data.subarray(Y*H/Q.data.BYTES_PER_ELEMENT,(Y+1)*H/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Y,Q.width,Q.height,1,pt,At,ut)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,At,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Pt,Q.width,Q.height,Q.depth,0,pt,At,Q.data);else if(_.isData3DTexture)Ot?(se&&e.texStorage3D(s.TEXTURE_3D,at,Pt,Q.width,Q.height,Q.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,At,Q.data)):e.texImage3D(s.TEXTURE_3D,0,Pt,Q.width,Q.height,Q.depth,0,pt,At,Q.data);else if(_.isFramebufferTexture){if(se)if(Ot)e.texStorage2D(s.TEXTURE_2D,at,Pt,Q.width,Q.height);else{let H=Q.width,Y=Q.height;for(let ut=0;ut<at;ut++)e.texImage2D(s.TEXTURE_2D,ut,Pt,H,Y,0,pt,At,null),H>>=1,Y>>=1}}else if(Wt.length>0){if(Ot&&se){const H=Et(Wt[0]);e.texStorage2D(s.TEXTURE_2D,at,Pt,H.width,H.height)}for(let H=0,Y=Wt.length;H<Y;H++)mt=Wt[H],Ot?D&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,pt,At,mt):e.texImage2D(s.TEXTURE_2D,H,Pt,pt,At,mt);_.generateMipmaps=!1}else if(Ot){if(se){const H=Et(Q);e.texStorage2D(s.TEXTURE_2D,at,Pt,H.width,H.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,At,Q)}else e.texImage2D(s.TEXTURE_2D,0,Pt,pt,At,Q);p(_)&&u($),yt.__version=q.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function et(E,_,k){if(_.image.length!==6)return;const $=ie(E,_),Z=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+k);const q=n.get(Z);if(Z.version!==q.__version||$===!0){e.activeTexture(s.TEXTURE0+k);const yt=$t.getPrimaries($t.workingColorSpace),lt=_.colorSpace===Dn?null:$t.getPrimaries(_.colorSpace),ft=_.colorSpace===Dn||yt===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const Xt=_.isCompressedTexture||_.image[0].isCompressedTexture,Q=_.image[0]&&_.image[0].isDataTexture,pt=[];for(let Y=0;Y<6;Y++)!Xt&&!Q?pt[Y]=v(_.image[Y],!0,i.maxCubemapSize):pt[Y]=Q?_.image[Y].image:_.image[Y],pt[Y]=re(_,pt[Y]);const At=pt[0],Pt=a.convert(_.format,_.colorSpace),mt=a.convert(_.type),Wt=M(_.internalFormat,Pt,mt,_.colorSpace),Ot=_.isVideoTexture!==!0,se=q.__version===void 0||$===!0,D=Z.dataReady;let at=L(_,At);zt(s.TEXTURE_CUBE_MAP,_);let H;if(Xt){Ot&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Wt,At.width,At.height);for(let Y=0;Y<6;Y++){H=pt[Y].mipmaps;for(let ut=0;ut<H.length;ut++){const ct=H[ut];_.format!==Ze?Pt!==null?Ot?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,0,0,ct.width,ct.height,Pt,ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,Wt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,0,0,ct.width,ct.height,Pt,mt,ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,Wt,ct.width,ct.height,0,Pt,mt,ct.data)}}}else{if(H=_.mipmaps,Ot&&se){H.length>0&&at++;const Y=Et(pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Wt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(Q){Ot?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,pt[Y].width,pt[Y].height,Pt,mt,pt[Y].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Wt,pt[Y].width,pt[Y].height,0,Pt,mt,pt[Y].data);for(let ut=0;ut<H.length;ut++){const Nt=H[ut].image[Y].image;Ot?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,0,0,Nt.width,Nt.height,Pt,mt,Nt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,Wt,Nt.width,Nt.height,0,Pt,mt,Nt.data)}}else{Ot?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Pt,mt,pt[Y]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Wt,Pt,mt,pt[Y]);for(let ut=0;ut<H.length;ut++){const ct=H[ut];Ot?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,0,0,Pt,mt,ct.image[Y]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,Wt,Pt,mt,ct.image[Y])}}}p(_)&&u(s.TEXTURE_CUBE_MAP),q.__version=Z.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function xt(E,_,k,$,Z,q){const yt=a.convert(k.format,k.colorSpace),lt=a.convert(k.type),ft=M(k.internalFormat,yt,lt,k.colorSpace),Xt=n.get(_),Q=n.get(k);if(Q.__renderTarget=_,!Xt.__hasExternalTextures){const pt=Math.max(1,_.width>>q),At=Math.max(1,_.height>>q);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,q,ft,pt,At,_.depth,0,yt,lt,null):e.texImage2D(Z,q,ft,pt,At,0,yt,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),Gt(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,Z,Q.__webglTexture,0,Vt(_)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,Z,Q.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(E,_,k){if(s.bindRenderbuffer(s.RENDERBUFFER,E),_.depthBuffer){const $=_.depthTexture,Z=$&&$.isDepthTexture?$.type:null,q=x(_.stencilBuffer,Z),yt=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=Vt(_);Gt(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,q,_.width,_.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,q,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,q,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,E)}else{const $=_.textures;for(let Z=0;Z<$.length;Z++){const q=$[Z],yt=a.convert(q.format,q.colorSpace),lt=a.convert(q.type),ft=M(q.internalFormat,yt,lt,q.colorSpace),Xt=Vt(_);k&&Gt(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,ft,_.width,_.height):Gt(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,ft,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,ft,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),K(_.depthTexture,0);const Z=$.__webglTexture,q=Vt(_);if(_.depthTexture.format===Pi)Gt(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(_.depthTexture.format===ki)Gt(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Dt(E){const _=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const $=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){const Z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),_.__depthDisposeCallback=Z}_.__boundDepthTexture=$}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ct(_.__webglFramebuffer,E)}else if(k){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=s.createRenderbuffer(),ot(_.__webglDepthbuffer[$],E,!1);else{const Z=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),ot(_.__webglDepthbuffer,E,!1);else{const $=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,Z)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(E,_,k){const $=n.get(E);_!==void 0&&xt($.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Dt(E)}function he(E){const _=E.texture,k=n.get(E),$=n.get(_);E.addEventListener("dispose",C);const Z=E.textures,q=E.isWebGLCubeRenderTarget===!0,yt=Z.length>1;if(yt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=_.version,r.memory.textures++),q){k.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[lt]=[];for(let ft=0;ft<_.mipmaps.length;ft++)k.__webglFramebuffer[lt][ft]=s.createFramebuffer()}else k.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let lt=0;lt<_.mipmaps.length;lt++)k.__webglFramebuffer[lt]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(yt)for(let lt=0,ft=Z.length;lt<ft;lt++){const Xt=n.get(Z[lt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),r.memory.textures++)}if(E.samples>0&&Gt(E)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let lt=0;lt<Z.length;lt++){const ft=Z[lt];k.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[lt]);const Xt=a.convert(ft.format,ft.colorSpace),Q=a.convert(ft.type),pt=M(ft.internalFormat,Xt,Q,ft.colorSpace,E.isXRRenderTarget===!0),At=Vt(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,pt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,k.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),zt(s.TEXTURE_CUBE_MAP,_);for(let lt=0;lt<6;lt++)if(_.mipmaps&&_.mipmaps.length>0)for(let ft=0;ft<_.mipmaps.length;ft++)xt(k.__webglFramebuffer[lt][ft],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ft);else xt(k.__webglFramebuffer[lt],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);p(_)&&u(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let lt=0,ft=Z.length;lt<ft;lt++){const Xt=Z[lt],Q=n.get(Xt);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture),zt(s.TEXTURE_2D,Xt),xt(k.__webglFramebuffer,E,Xt,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,0),p(Xt)&&u(s.TEXTURE_2D)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(lt=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),zt(lt,_),_.mipmaps&&_.mipmaps.length>0)for(let ft=0;ft<_.mipmaps.length;ft++)xt(k.__webglFramebuffer[ft],E,_,s.COLOR_ATTACHMENT0,lt,ft);else xt(k.__webglFramebuffer,E,_,s.COLOR_ATTACHMENT0,lt,0);p(_)&&u(lt),e.unbindTexture()}E.depthBuffer&&Dt(E)}function qt(E){const _=E.textures;for(let k=0,$=_.length;k<$;k++){const Z=_[k];if(p(Z)){const q=b(E),yt=n.get(Z).__webglTexture;e.bindTexture(q,yt),u(q),e.unbindTexture()}}}const fe=[],N=[];function Be(E){if(E.samples>0){if(Gt(E)===!1){const _=E.textures,k=E.width,$=E.height;let Z=s.COLOR_BUFFER_BIT;const q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(E),lt=_.length>1;if(lt)for(let ft=0;ft<_.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<_.length;ft++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);const Xt=n.get(_[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,k,$,0,0,k,$,Z,s.NEAREST),l===!0&&(fe.length=0,N.length=0,fe.push(s.COLOR_ATTACHMENT0+ft),E.depthBuffer&&E.resolveDepthBuffer===!1&&(fe.push(q),N.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let ft=0;ft<_.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);const Xt=n.get(_[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const _=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function Vt(E){return Math.min(i.maxSamples,E.samples)}function Gt(E){const _=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Tt(E){const _=r.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function re(E,_){const k=E.colorSpace,$=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Oi&&k!==Dn&&($t.getTransfer(k)===te?($!==Ze||Z!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function Et(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Ht,this.setupRenderTarget=he,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Gt}function pm(s,t){function e(n,i=Dn){let a;const r=$t.getTransfer(i);if(n===Mn)return s.UNSIGNED_BYTE;if(n===zr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Hr)return s.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ol)return s.BYTE;if(n===Bl)return s.SHORT;if(n===ss)return s.UNSIGNED_SHORT;if(n===Br)return s.INT;if(n===Qn)return s.UNSIGNED_INT;if(n===ln)return s.FLOAT;if(n===rs)return s.HALF_FLOAT;if(n===Hl)return s.ALPHA;if(n===Vl)return s.RGB;if(n===Ze)return s.RGBA;if(n===Gl)return s.LUMINANCE;if(n===Wl)return s.LUMINANCE_ALPHA;if(n===Pi)return s.DEPTH_COMPONENT;if(n===ki)return s.DEPTH_STENCIL;if(n===Vr)return s.RED;if(n===Gr)return s.RED_INTEGER;if(n===ql)return s.RG;if(n===Wr)return s.RG_INTEGER;if(n===qr)return s.RGBA_INTEGER;if(n===qs||n===Xs||n===$s||n===Ys)if(r===te)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===qs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===qs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ir||n===sr||n===ar||n===rr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ir)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ar)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===or||n===lr||n===cr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===or||n===lr)return r===te?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===cr)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hr||n===ur||n===dr||n===fr||n===pr||n===mr||n===gr||n===_r||n===vr||n===xr||n===yr||n===Mr||n===Sr||n===wr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===hr)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ur)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dr)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fr)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pr)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mr)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gr)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_r)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vr)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xr)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yr)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mr)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sr)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wr)return r===te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ks||n===br||n===Er)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Ks)return r===te?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===br)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Er)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===Tr||n===Ar||n===Cr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ks)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Tr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ar)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class mm extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ut extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gm={type:"move"};class Oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),u=this._getHandJoint(c,v);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const _m=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vm=`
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

}`;class xm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ee,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new cn({vertexShader:_m,fragmentShader:vm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ym extends Bi{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,g=null;const v=new xm,p=e.getContextAttributes();let u=null,b=null;const M=[],x=[],L=new Rt;let A=null;const C=new Ne;C.viewport=new ne;const P=new Ne;P.viewport=new ne;const w=[C,P],y=new mm;let R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=M[X];return et===void 0&&(et=new Oa,M[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=M[X];return et===void 0&&(et=new Oa,M[X]=et),et.getGripSpace()},this.getHand=function(X){let et=M[X];return et===void 0&&(et=new Oa,M[X]=et),et.getHandSpace()};function B(X){const et=x.indexOf(X.inputSource);if(et===-1)return;const xt=M[et];xt!==void 0&&(xt.update(X.inputSource,X.frame,c||r),xt.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",K);for(let X=0;X<M.length;X++){const et=x[X];et!==null&&(x[X]=null,M[X].disconnect(et))}R=null,z=null,v.reset(),t.setRenderTarget(u),m=null,f=null,d=null,i=null,b=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(u=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",W),i.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){const et={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new ti(m.framebufferWidth,m.framebufferHeight,{format:Ze,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let et=null,xt=null,ot=null;p.depth&&(ot=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=p.stencil?ki:Pi,xt=p.stencil?Ni:Qn);const Ct={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:a};d=new XRWebGLBinding(i,e),f=d.createProjectionLayer(Ct),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new ti(f.textureWidth,f.textureHeight,{format:Ze,type:Mn,depthTexture:new lc(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(X){for(let et=0;et<X.removed.length;et++){const xt=X.removed[et],ot=x.indexOf(xt);ot>=0&&(x[ot]=null,M[ot].disconnect(xt))}for(let et=0;et<X.added.length;et++){const xt=X.added[et];let ot=x.indexOf(xt);if(ot===-1){for(let Dt=0;Dt<M.length;Dt++)if(Dt>=x.length){x.push(xt),ot=Dt;break}else if(x[Dt]===null){x[Dt]=xt,ot=Dt;break}if(ot===-1)break}const Ct=M[ot];Ct&&Ct.connect(xt)}}const G=new T,J=new T;function V(X,et,xt){G.setFromMatrixPosition(et.matrixWorld),J.setFromMatrixPosition(xt.matrixWorld);const ot=G.distanceTo(J),Ct=et.projectionMatrix.elements,Dt=xt.projectionMatrix.elements,Ht=Ct[14]/(Ct[10]-1),he=Ct[14]/(Ct[10]+1),qt=(Ct[9]+1)/Ct[5],fe=(Ct[9]-1)/Ct[5],N=(Ct[8]-1)/Ct[0],Be=(Dt[8]+1)/Dt[0],Vt=Ht*N,Gt=Ht*Be,Tt=ot/(-N+Be),re=Tt*-N;if(et.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(re),X.translateZ(Tt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ct[10]===-1)X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Et=Ht+Tt,E=he+Tt,_=Vt-re,k=Gt+(ot-re),$=qt*he/E*Et,Z=fe*he/E*Et;X.projectionMatrix.makePerspective(_,k,$,Z,Et,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function rt(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let et=X.near,xt=X.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(xt=v.depthFar)),y.near=P.near=C.near=et,y.far=P.far=C.far=xt,(R!==y.near||z!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,z=y.far),C.layers.mask=X.layers.mask|2,P.layers.mask=X.layers.mask|4,y.layers.mask=C.layers.mask|P.layers.mask;const ot=X.parent,Ct=y.cameras;rt(y,ot);for(let Dt=0;Dt<Ct.length;Dt++)rt(Ct[Dt],ot);Ct.length===2?V(y,C,P):y.projectionMatrix.copy(C.projectionMatrix),dt(X,y,ot)};function dt(X,et,xt){xt===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(xt.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Pr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let St=null;function zt(X,et){if(h=et.getViewerPose(c||r),g=et,h!==null){const xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let ot=!1;xt.length!==y.cameras.length&&(y.cameras.length=0,ot=!0);for(let Dt=0;Dt<xt.length;Dt++){const Ht=xt[Dt];let he=null;if(m!==null)he=m.getViewport(Ht);else{const fe=d.getViewSubImage(f,Ht);he=fe.viewport,Dt===0&&(t.setRenderTargetTextures(b,fe.colorTexture,f.ignoreDepthValues?void 0:fe.depthStencilTexture),t.setRenderTarget(b))}let qt=w[Dt];qt===void 0&&(qt=new Ne,qt.layers.enable(Dt),qt.viewport=new ne,w[Dt]=qt),qt.matrix.fromArray(Ht.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Ht.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(he.x,he.y,he.width,he.height),Dt===0&&(y.matrix.copy(qt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ot===!0&&y.cameras.push(qt)}const Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Dt=d.getDepthInformation(xt[0]);Dt&&Dt.isValid&&Dt.texture&&v.init(t,Dt,i.renderState)}}for(let xt=0;xt<M.length;xt++){const ot=x[xt],Ct=M[xt];ot!==null&&Ct!==void 0&&Ct.update(ot,et,c||r)}St&&St(X,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const ie=new rc;ie.setAnimationLoop(zt),this.setAnimationLoop=function(X){St=X},this.dispose=function(){}}}const Gn=new tn,Mm=new Kt;function Sm(s,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,ic(s)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function i(p,u,b,M,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(p,u):u.isMeshToonMaterial?(a(p,u),d(p,u)):u.isMeshPhongMaterial?(a(p,u),h(p,u)):u.isMeshStandardMaterial?(a(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,x)):u.isMeshMatcapMaterial?(a(p,u),g(p,u)):u.isMeshDepthMaterial?a(p,u):u.isMeshDistanceMaterial?(a(p,u),v(p,u)):u.isMeshNormalMaterial?a(p,u):u.isLineBasicMaterial?(r(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,b,M):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===be&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===be&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const b=t.get(u),M=b.envMap,x=b.envMapRotation;M&&(p.envMap.value=M,Gn.copy(x),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),p.envMapRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(Gn)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function r(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,b,M){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*b,p.scale.value=M*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,b){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===be&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function v(p,u){const b=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function wm(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const x=M.program;n.uniformBlockBinding(b,x)}function c(b,M){let x=i[b.id];x===void 0&&(g(b),x=h(b),i[b.id]=x,b.addEventListener("dispose",p));const L=M.program;n.updateUBOMapping(b,L);const A=t.render.frame;a[b.id]!==A&&(f(b),a[b.id]=A)}function h(b){const M=d();b.__bindingPointIndex=M;const x=s.createBuffer(),L=b.__size,A=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,L,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,x),x}function d(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const M=i[b.id],x=b.uniforms,L=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let A=0,C=x.length;A<C;A++){const P=Array.isArray(x[A])?x[A]:[x[A]];for(let w=0,y=P.length;w<y;w++){const R=P[w];if(m(R,A,w,L)===!0){const z=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let W=0;for(let K=0;K<B.length;K++){const G=B[K],J=v(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,z+W,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,W),W+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(b,M,x,L){const A=b.value,C=M+"_"+x;if(L[C]===void 0)return typeof A=="number"||typeof A=="boolean"?L[C]=A:L[C]=A.clone(),!0;{const P=L[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return L[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(b){const M=b.uniforms;let x=0;const L=16;for(let C=0,P=M.length;C<P;C++){const w=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,R=w.length;y<R;y++){const z=w[y],B=Array.isArray(z.value)?z.value:[z.value];for(let W=0,K=B.length;W<K;W++){const G=B[W],J=v(G),V=x%L,rt=V%J.boundary,dt=V+rt;x+=rt,dt!==0&&L-dt<J.storage&&(x+=L-dt),z.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=J.storage}}}const A=x%L;return A>0&&(x+=L-A),b.__size=x,b.__cache={},this}function v(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function p(b){const M=b.target;M.removeEventListener("dispose",p);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete a[M.id]}function u(){for(const b in i)s.deleteBuffer(i[b]);r=[],i={},a={}}return{bind:l,update:c,dispose:u}}class bm{constructor(t={}){const{canvas:e=uh(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,u=null;const b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=Un,this.toneMappingExposure=1;const x=this;let L=!1,A=0,C=0,P=null,w=-1,y=null;const R=new ne,z=new ne;let B=null;const W=new bt(0);let K=0,G=e.width,J=e.height,V=1,rt=null,dt=null;const St=new ne(0,0,G,J),zt=new ne(0,0,G,J);let ie=!1;const X=new Xr;let et=!1,xt=!1;const ot=new Kt,Ct=new Kt,Dt=new T,Ht=new ne,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function fe(){return P===null?V:1}let N=n;function Be(S,I){return e.getContext(S,I)}try{const S={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fr}`),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ct,!1),N===null){const I="webgl2";if(N=Be(I,S),N===null)throw Be(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Vt,Gt,Tt,re,Et,E,_,k,$,Z,q,yt,lt,ft,Xt,Q,pt,At,Pt,mt,Wt,Ot,se,D;function at(){Vt=new Rf(N),Vt.init(),Ot=new pm(N,Vt),Gt=new wf(N,Vt,t,Ot),Tt=new um(N,Vt),Gt.reverseDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),re=new Df(N),Et=new jp,E=new fm(N,Vt,Tt,Et,Gt,Ot,re),_=new Ef(x),k=new Cf(x),$=new Oh(N),se=new Mf(N,$),Z=new Pf(N,$,re,se),q=new Uf(N,Z,$,re),Pt=new If(N,Gt,E),Q=new bf(Et),yt=new Kp(x,_,k,Vt,Gt,se,Q),lt=new Sm(x,Et),ft=new Jp,Xt=new sm(Vt),At=new yf(x,_,k,Tt,q,m,l),pt=new cm(x,q,Gt),D=new wm(N,re,Gt,Tt),mt=new Sf(N,Vt,re),Wt=new Lf(N,Vt,re),re.programs=yt.programs,x.capabilities=Gt,x.extensions=Vt,x.properties=Et,x.renderLists=ft,x.shadowMap=pt,x.state=Tt,x.info=re}at();const H=new ym(x,N);this.xr=H,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const S=Vt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Vt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(G,J,!1))},this.getSize=function(S){return S.set(G,J)},this.setSize=function(S,I,F=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,J=I,e.width=Math.floor(S*V),e.height=Math.floor(I*V),F===!0&&(e.style.width=S+"px",e.style.height=I+"px"),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(G*V,J*V).floor()},this.setDrawingBufferSize=function(S,I,F){G=S,J=I,V=F,e.width=Math.floor(S*F),e.height=Math.floor(I*F),this.setViewport(0,0,S,I)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(St)},this.setViewport=function(S,I,F,O){S.isVector4?St.set(S.x,S.y,S.z,S.w):St.set(S,I,F,O),Tt.viewport(R.copy(St).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(zt)},this.setScissor=function(S,I,F,O){S.isVector4?zt.set(S.x,S.y,S.z,S.w):zt.set(S,I,F,O),Tt.scissor(z.copy(zt).multiplyScalar(V).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(S){Tt.setScissorTest(ie=S)},this.setOpaqueSort=function(S){rt=S},this.setTransparentSort=function(S){dt=S},this.getClearColor=function(S){return S.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(S=!0,I=!0,F=!0){let O=0;if(S){let U=!1;if(P!==null){const tt=P.texture.format;U=tt===qr||tt===Wr||tt===Gr}if(U){const tt=P.texture.type,ht=tt===Mn||tt===Qn||tt===ss||tt===Ni||tt===zr||tt===Hr,gt=At.getClearColor(),_t=At.getClearAlpha(),Lt=gt.r,kt=gt.g,vt=gt.b;ht?(g[0]=Lt,g[1]=kt,g[2]=vt,g[3]=_t,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Lt,v[1]=kt,v[2]=vt,v[3]=_t,N.clearBufferiv(N.COLOR,0,v))}else O|=N.COLOR_BUFFER_BIT}I&&(O|=N.DEPTH_BUFFER_BIT),F&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),ft.dispose(),Xt.dispose(),Et.dispose(),_.dispose(),k.dispose(),q.dispose(),se.dispose(),D.dispose(),yt.dispose(),H.dispose(),H.removeEventListener("sessionstart",eo),H.removeEventListener("sessionend",no),Fn.stop()};function Y(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const S=re.autoReset,I=pt.enabled,F=pt.autoUpdate,O=pt.needsUpdate,U=pt.type;at(),re.autoReset=S,pt.enabled=I,pt.autoUpdate=F,pt.needsUpdate=O,pt.type=U}function ct(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Nt(S){const I=S.target;I.removeEventListener("dispose",Nt),ue(I)}function ue(S){Me(S),Et.remove(S)}function Me(S){const I=Et.get(S).programs;I!==void 0&&(I.forEach(function(F){yt.releaseProgram(F)}),S.isShaderMaterial&&yt.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,F,O,U,tt){I===null&&(I=he);const ht=U.isMesh&&U.matrixWorld.determinant()<0,gt=Sc(S,I,F,O,U);Tt.setMaterial(O,ht);let _t=F.index,Lt=1;if(O.wireframe===!0){if(_t=Z.getWireframeAttribute(F),_t===void 0)return;Lt=2}const kt=F.drawRange,vt=F.attributes.position;let Yt=kt.start*Lt,ae=(kt.start+kt.count)*Lt;tt!==null&&(Yt=Math.max(Yt,tt.start*Lt),ae=Math.min(ae,(tt.start+tt.count)*Lt)),_t!==null?(Yt=Math.max(Yt,0),ae=Math.min(ae,_t.count)):vt!=null&&(Yt=Math.max(Yt,0),ae=Math.min(ae,vt.count));const oe=ae-Yt;if(oe<0||oe===1/0)return;se.setup(U,O,gt,F,_t);let Ce,jt=mt;if(_t!==null&&(Ce=$.get(_t),jt=Wt,jt.setIndex(Ce)),U.isMesh)O.wireframe===!0?(Tt.setLineWidth(O.wireframeLinewidth*fe()),jt.setMode(N.LINES)):jt.setMode(N.TRIANGLES);else if(U.isLine){let Mt=O.linewidth;Mt===void 0&&(Mt=1),Tt.setLineWidth(Mt*fe()),U.isLineSegments?jt.setMode(N.LINES):U.isLineLoop?jt.setMode(N.LINE_LOOP):jt.setMode(N.LINE_STRIP)}else U.isPoints?jt.setMode(N.POINTS):U.isSprite&&jt.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)jt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))jt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Mt=U._multiDrawStarts,un=U._multiDrawCounts,Zt=U._multiDrawCount,Xe=_t?$.get(_t).bytesPerElement:1,ai=Et.get(O).currentProgram.getUniforms();for(let De=0;De<Zt;De++)ai.setValue(N,"_gl_DrawID",De),jt.render(Mt[De]/Xe,un[De])}else if(U.isInstancedMesh)jt.renderInstances(Yt,oe,U.count);else if(F.isInstancedBufferGeometry){const Mt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,un=Math.min(F.instanceCount,Mt);jt.renderInstances(Yt,oe,un)}else jt.render(Yt,oe)};function Qt(S,I,F){S.transparent===!0&&S.side===ke&&S.forceSinglePass===!1?(S.side=be,S.needsUpdate=!0,ds(S,I,F),S.side=kn,S.needsUpdate=!0,ds(S,I,F),S.side=ke):ds(S,I,F)}this.compile=function(S,I,F=null){F===null&&(F=S),u=Xt.get(F),u.init(I),M.push(u),F.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),S!==F&&S.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),u.setupLights();const O=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const tt=U.material;if(tt)if(Array.isArray(tt))for(let ht=0;ht<tt.length;ht++){const gt=tt[ht];Qt(gt,F,U),O.add(gt)}else Qt(tt,F,U),O.add(tt)}),M.pop(),u=null,O},this.compileAsync=function(S,I,F=null){const O=this.compile(S,I,F);return new Promise(U=>{function tt(){if(O.forEach(function(ht){Et.get(ht).currentProgram.isReady()&&O.delete(ht)}),O.size===0){U(S);return}setTimeout(tt,10)}Vt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let qe=null;function hn(S){qe&&qe(S)}function eo(){Fn.stop()}function no(){Fn.start()}const Fn=new rc;Fn.setAnimationLoop(hn),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(S){qe=S,H.setAnimationLoop(S),S===null?Fn.stop():Fn.start()},H.addEventListener("sessionstart",eo),H.addEventListener("sessionend",no),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(I),I=H.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,I,P),u=Xt.get(S,M.length),u.init(I),M.push(u),Ct.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),X.setFromProjectionMatrix(Ct),xt=this.localClippingEnabled,et=Q.init(this.clippingPlanes,xt),p=ft.get(S,b.length),p.init(),b.push(p),H.enabled===!0&&H.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&la(tt,I,-1/0,x.sortObjects)}la(S,I,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(rt,dt),qt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,qt&&At.addToRenderList(p,S),this.info.render.frame++,et===!0&&Q.beginShadows();const F=u.state.shadowsArray;pt.render(F,S,I),et===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=p.opaque,U=p.transmissive;if(u.setupLights(),I.isArrayCamera){const tt=I.cameras;if(U.length>0)for(let ht=0,gt=tt.length;ht<gt;ht++){const _t=tt[ht];so(O,U,S,_t)}qt&&At.render(S);for(let ht=0,gt=tt.length;ht<gt;ht++){const _t=tt[ht];io(p,S,_t,_t.viewport)}}else U.length>0&&so(O,U,S,I),qt&&At.render(S),io(p,S,I);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,I),se.resetDefaultState(),w=-1,y=null,M.pop(),M.length>0?(u=M[M.length-1],et===!0&&Q.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function la(S,I,F,O){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)F=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||X.intersectsSprite(S)){O&&Ht.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ct);const ht=q.update(S),gt=S.material;gt.visible&&p.push(S,ht,gt,F,Ht.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||X.intersectsObject(S))){const ht=q.update(S),gt=S.material;if(O&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ht.copy(S.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ht.copy(ht.boundingSphere.center)),Ht.applyMatrix4(S.matrixWorld).applyMatrix4(Ct)),Array.isArray(gt)){const _t=ht.groups;for(let Lt=0,kt=_t.length;Lt<kt;Lt++){const vt=_t[Lt],Yt=gt[vt.materialIndex];Yt&&Yt.visible&&p.push(S,ht,Yt,F,Ht.z,vt)}}else gt.visible&&p.push(S,ht,gt,F,Ht.z,null)}}const tt=S.children;for(let ht=0,gt=tt.length;ht<gt;ht++)la(tt[ht],I,F,O)}function io(S,I,F,O){const U=S.opaque,tt=S.transmissive,ht=S.transparent;u.setupLightsView(F),et===!0&&Q.setGlobalState(x.clippingPlanes,F),O&&Tt.viewport(R.copy(O)),U.length>0&&us(U,I,F),tt.length>0&&us(tt,I,F),ht.length>0&&us(ht,I,F),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function so(S,I,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[O.id]===void 0&&(u.state.transmissionRenderTarget[O.id]=new ti(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?rs:Mn,minFilter:jn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const tt=u.state.transmissionRenderTarget[O.id],ht=O.viewport||R;tt.setSize(ht.z,ht.w);const gt=x.getRenderTarget();x.setRenderTarget(tt),x.getClearColor(W),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),qt&&At.render(F);const _t=x.toneMapping;x.toneMapping=Un;const Lt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),u.setupLightsView(O),et===!0&&Q.setGlobalState(x.clippingPlanes,O),us(S,F,O),E.updateMultisampleRenderTarget(tt),E.updateRenderTargetMipmap(tt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let vt=0,Yt=I.length;vt<Yt;vt++){const ae=I[vt],oe=ae.object,Ce=ae.geometry,jt=ae.material,Mt=ae.group;if(jt.side===ke&&oe.layers.test(O.layers)){const un=jt.side;jt.side=be,jt.needsUpdate=!0,ao(oe,F,O,Ce,jt,Mt),jt.side=un,jt.needsUpdate=!0,kt=!0}}kt===!0&&(E.updateMultisampleRenderTarget(tt),E.updateRenderTargetMipmap(tt))}x.setRenderTarget(gt),x.setClearColor(W,K),Lt!==void 0&&(O.viewport=Lt),x.toneMapping=_t}function us(S,I,F){const O=I.isScene===!0?I.overrideMaterial:null;for(let U=0,tt=S.length;U<tt;U++){const ht=S[U],gt=ht.object,_t=ht.geometry,Lt=O===null?ht.material:O,kt=ht.group;gt.layers.test(F.layers)&&ao(gt,I,F,_t,Lt,kt)}}function ao(S,I,F,O,U,tt){S.onBeforeRender(x,I,F,O,U,tt),S.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(x,I,F,O,S,tt),U.transparent===!0&&U.side===ke&&U.forceSinglePass===!1?(U.side=be,U.needsUpdate=!0,x.renderBufferDirect(F,I,O,U,S,tt),U.side=kn,U.needsUpdate=!0,x.renderBufferDirect(F,I,O,U,S,tt),U.side=ke):x.renderBufferDirect(F,I,O,U,S,tt),S.onAfterRender(x,I,F,O,U,tt)}function ds(S,I,F){I.isScene!==!0&&(I=he);const O=Et.get(S),U=u.state.lights,tt=u.state.shadowsArray,ht=U.state.version,gt=yt.getParameters(S,U.state,tt,I,F),_t=yt.getProgramCacheKey(gt);let Lt=O.programs;O.environment=S.isMeshStandardMaterial?I.environment:null,O.fog=I.fog,O.envMap=(S.isMeshStandardMaterial?k:_).get(S.envMap||O.environment),O.envMapRotation=O.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Lt===void 0&&(S.addEventListener("dispose",Nt),Lt=new Map,O.programs=Lt);let kt=Lt.get(_t);if(kt!==void 0){if(O.currentProgram===kt&&O.lightsStateVersion===ht)return oo(S,gt),kt}else gt.uniforms=yt.getUniforms(S),S.onBeforeCompile(gt,x),kt=yt.acquireProgram(gt,_t),Lt.set(_t,kt),O.uniforms=gt.uniforms;const vt=O.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(vt.clippingPlanes=Q.uniform),oo(S,gt),O.needsLights=bc(S),O.lightsStateVersion=ht,O.needsLights&&(vt.ambientLightColor.value=U.state.ambient,vt.lightProbe.value=U.state.probe,vt.directionalLights.value=U.state.directional,vt.directionalLightShadows.value=U.state.directionalShadow,vt.spotLights.value=U.state.spot,vt.spotLightShadows.value=U.state.spotShadow,vt.rectAreaLights.value=U.state.rectArea,vt.ltc_1.value=U.state.rectAreaLTC1,vt.ltc_2.value=U.state.rectAreaLTC2,vt.pointLights.value=U.state.point,vt.pointLightShadows.value=U.state.pointShadow,vt.hemisphereLights.value=U.state.hemi,vt.directionalShadowMap.value=U.state.directionalShadowMap,vt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,vt.spotShadowMap.value=U.state.spotShadowMap,vt.spotLightMatrix.value=U.state.spotLightMatrix,vt.spotLightMap.value=U.state.spotLightMap,vt.pointShadowMap.value=U.state.pointShadowMap,vt.pointShadowMatrix.value=U.state.pointShadowMatrix),O.currentProgram=kt,O.uniformsList=null,kt}function ro(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=js.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function oo(S,I){const F=Et.get(S);F.outputColorSpace=I.outputColorSpace,F.batching=I.batching,F.batchingColor=I.batchingColor,F.instancing=I.instancing,F.instancingColor=I.instancingColor,F.instancingMorph=I.instancingMorph,F.skinning=I.skinning,F.morphTargets=I.morphTargets,F.morphNormals=I.morphNormals,F.morphColors=I.morphColors,F.morphTargetsCount=I.morphTargetsCount,F.numClippingPlanes=I.numClippingPlanes,F.numIntersection=I.numClipIntersection,F.vertexAlphas=I.vertexAlphas,F.vertexTangents=I.vertexTangents,F.toneMapping=I.toneMapping}function Sc(S,I,F,O,U){I.isScene!==!0&&(I=he),E.resetTextureUnits();const tt=I.fog,ht=O.isMeshStandardMaterial?I.environment:null,gt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Oi,_t=(O.isMeshStandardMaterial?k:_).get(O.envMap||ht),Lt=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,kt=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),vt=!!F.morphAttributes.position,Yt=!!F.morphAttributes.normal,ae=!!F.morphAttributes.color;let oe=Un;O.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(oe=x.toneMapping);const Ce=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,jt=Ce!==void 0?Ce.length:0,Mt=Et.get(O),un=u.state.lights;if(et===!0&&(xt===!0||S!==y)){const ze=S===y&&O.id===w;Q.setState(O,S,ze)}let Zt=!1;O.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==un.state.version||Mt.outputColorSpace!==gt||U.isBatchedMesh&&Mt.batching===!1||!U.isBatchedMesh&&Mt.batching===!0||U.isBatchedMesh&&Mt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Mt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Mt.instancing===!1||!U.isInstancedMesh&&Mt.instancing===!0||U.isSkinnedMesh&&Mt.skinning===!1||!U.isSkinnedMesh&&Mt.skinning===!0||U.isInstancedMesh&&Mt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Mt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Mt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Mt.instancingMorph===!1&&U.morphTexture!==null||Mt.envMap!==_t||O.fog===!0&&Mt.fog!==tt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Q.numPlanes||Mt.numIntersection!==Q.numIntersection)||Mt.vertexAlphas!==Lt||Mt.vertexTangents!==kt||Mt.morphTargets!==vt||Mt.morphNormals!==Yt||Mt.morphColors!==ae||Mt.toneMapping!==oe||Mt.morphTargetsCount!==jt)&&(Zt=!0):(Zt=!0,Mt.__version=O.version);let Xe=Mt.currentProgram;Zt===!0&&(Xe=ds(O,I,U));let ai=!1,De=!1,Gi=!1;const le=Xe.getUniforms(),nn=Mt.uniforms;if(Tt.useProgram(Xe.program)&&(ai=!0,De=!0,Gi=!0),O.id!==w&&(w=O.id,De=!0),ai||y!==S){Tt.buffers.depth.getReversed()?(ot.copy(S.projectionMatrix),fh(ot),ph(ot),le.setValue(N,"projectionMatrix",ot)):le.setValue(N,"projectionMatrix",S.projectionMatrix),le.setValue(N,"viewMatrix",S.matrixWorldInverse);const wn=le.map.cameraPosition;wn!==void 0&&wn.setValue(N,Dt.setFromMatrixPosition(S.matrixWorld)),Gt.logarithmicDepthBuffer&&le.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&le.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,De=!0,Gi=!0)}if(U.isSkinnedMesh){le.setOptional(N,U,"bindMatrix"),le.setOptional(N,U,"bindMatrixInverse");const ze=U.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),le.setValue(N,"boneTexture",ze.boneTexture,E))}U.isBatchedMesh&&(le.setOptional(N,U,"batchingTexture"),le.setValue(N,"batchingTexture",U._matricesTexture,E),le.setOptional(N,U,"batchingIdTexture"),le.setValue(N,"batchingIdTexture",U._indirectTexture,E),le.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&le.setValue(N,"batchingColorTexture",U._colorsTexture,E));const Wi=F.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&Pt.update(U,F,Xe),(De||Mt.receiveShadow!==U.receiveShadow)&&(Mt.receiveShadow=U.receiveShadow,le.setValue(N,"receiveShadow",U.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(nn.envMap.value=_t,nn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&I.environment!==null&&(nn.envMapIntensity.value=I.environmentIntensity),De&&(le.setValue(N,"toneMappingExposure",x.toneMappingExposure),Mt.needsLights&&wc(nn,Gi),tt&&O.fog===!0&&lt.refreshFogUniforms(nn,tt),lt.refreshMaterialUniforms(nn,O,V,J,u.state.transmissionRenderTarget[S.id]),js.upload(N,ro(Mt),nn,E)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(js.upload(N,ro(Mt),nn,E),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&le.setValue(N,"center",U.center),le.setValue(N,"modelViewMatrix",U.modelViewMatrix),le.setValue(N,"normalMatrix",U.normalMatrix),le.setValue(N,"modelMatrix",U.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const ze=O.uniformsGroups;for(let wn=0,bn=ze.length;wn<bn;wn++){const lo=ze[wn];D.update(lo,Xe),D.bind(lo,Xe)}}return Xe}function wc(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function bc(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,I,F){Et.get(S.texture).__webglTexture=I,Et.get(S.depthTexture).__webglTexture=F;const O=Et.get(S);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=F===void 0,O.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,I){const F=Et.get(S);F.__webglFramebuffer=I,F.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,F=0){P=S,A=I,C=F;let O=!0,U=null,tt=!1,ht=!1;if(S){const _t=Et.get(S);if(_t.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(N.FRAMEBUFFER,null),O=!1;else if(_t.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(_t.__hasExternalTextures)E.rebindTextures(S,Et.get(S.texture).__webglTexture,Et.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const vt=S.depthTexture;if(_t.__boundDepthTexture!==vt){if(vt!==null&&Et.has(vt)&&(S.width!==vt.image.width||S.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}const Lt=S.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ht=!0);const kt=Et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(kt[I])?U=kt[I][F]:U=kt[I],tt=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?U=Et.get(S).__webglMultisampledFramebuffer:Array.isArray(kt)?U=kt[F]:U=kt,R.copy(S.viewport),z.copy(S.scissor),B=S.scissorTest}else R.copy(St).multiplyScalar(V).floor(),z.copy(zt).multiplyScalar(V).floor(),B=ie;if(Tt.bindFramebuffer(N.FRAMEBUFFER,U)&&O&&Tt.drawBuffers(S,U),Tt.viewport(R),Tt.scissor(z),Tt.setScissorTest(B),tt){const _t=Et.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,_t.__webglTexture,F)}else if(ht){const _t=Et.get(S.texture),Lt=I||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.__webglTexture,F||0,Lt)}w=-1},this.readRenderTargetPixels=function(S,I,F,O,U,tt,ht){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ht!==void 0&&(gt=gt[ht]),gt){Tt.bindFramebuffer(N.FRAMEBUFFER,gt);try{const _t=S.texture,Lt=_t.format,kt=_t.type;if(!Gt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-O&&F>=0&&F<=S.height-U&&N.readPixels(I,F,O,U,Ot.convert(Lt),Ot.convert(kt),tt)}finally{const _t=P!==null?Et.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(N.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(S,I,F,O,U,tt,ht){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ht!==void 0&&(gt=gt[ht]),gt){const _t=S.texture,Lt=_t.format,kt=_t.type;if(!Gt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=S.width-O&&F>=0&&F<=S.height-U){Tt.bindFramebuffer(N.FRAMEBUFFER,gt);const vt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.bufferData(N.PIXEL_PACK_BUFFER,tt.byteLength,N.STREAM_READ),N.readPixels(I,F,O,U,Ot.convert(Lt),Ot.convert(kt),0);const Yt=P!==null?Et.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(N.FRAMEBUFFER,Yt);const ae=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await dh(N,ae,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,tt),N.deleteBuffer(vt),N.deleteSync(ae),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,I=null,F=0){S.isTexture!==!0&&(ns("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,S=arguments[1]);const O=Math.pow(2,-F),U=Math.floor(S.image.width*O),tt=Math.floor(S.image.height*O),ht=I!==null?I.x:0,gt=I!==null?I.y:0;E.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,F,0,0,ht,gt,U,tt),Tt.unbindTexture()},this.copyTextureToTexture=function(S,I,F=null,O=null,U=0){S.isTexture!==!0&&(ns("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1],I=arguments[2],U=arguments[3]||0,F=null);let tt,ht,gt,_t,Lt,kt,vt,Yt,ae;const oe=S.isCompressedTexture?S.mipmaps[U]:S.image;F!==null?(tt=F.max.x-F.min.x,ht=F.max.y-F.min.y,gt=F.isBox3?F.max.z-F.min.z:1,_t=F.min.x,Lt=F.min.y,kt=F.isBox3?F.min.z:0):(tt=oe.width,ht=oe.height,gt=oe.depth||1,_t=0,Lt=0,kt=0),O!==null?(vt=O.x,Yt=O.y,ae=O.z):(vt=0,Yt=0,ae=0);const Ce=Ot.convert(I.format),jt=Ot.convert(I.type);let Mt;I.isData3DTexture?(E.setTexture3D(I,0),Mt=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(E.setTexture2DArray(I,0),Mt=N.TEXTURE_2D_ARRAY):(E.setTexture2D(I,0),Mt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const un=N.getParameter(N.UNPACK_ROW_LENGTH),Zt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Xe=N.getParameter(N.UNPACK_SKIP_PIXELS),ai=N.getParameter(N.UNPACK_SKIP_ROWS),De=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,oe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,oe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_t),N.pixelStorei(N.UNPACK_SKIP_ROWS,Lt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kt);const Gi=S.isDataArrayTexture||S.isData3DTexture,le=I.isDataArrayTexture||I.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const nn=Et.get(S),Wi=Et.get(I),ze=Et.get(nn.__renderTarget),wn=Et.get(Wi.__renderTarget);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,ze.__webglFramebuffer),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let bn=0;bn<gt;bn++)Gi&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.get(S).__webglTexture,U,kt+bn),S.isDepthTexture?(le&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.get(I).__webglTexture,U,ae+bn),N.blitFramebuffer(_t,Lt,tt,ht,vt,Yt,tt,ht,N.DEPTH_BUFFER_BIT,N.NEAREST)):le?N.copyTexSubImage3D(Mt,U,vt,Yt,ae+bn,_t,Lt,tt,ht):N.copyTexSubImage2D(Mt,U,vt,Yt,ae+bn,_t,Lt,tt,ht);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else le?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(Mt,U,vt,Yt,ae,tt,ht,gt,Ce,jt,oe.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Mt,U,vt,Yt,ae,tt,ht,gt,Ce,oe.data):N.texSubImage3D(Mt,U,vt,Yt,ae,tt,ht,gt,Ce,jt,oe):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,vt,Yt,tt,ht,Ce,jt,oe.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,vt,Yt,oe.width,oe.height,Ce,oe.data):N.texSubImage2D(N.TEXTURE_2D,U,vt,Yt,tt,ht,Ce,jt,oe);N.pixelStorei(N.UNPACK_ROW_LENGTH,un),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Zt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xe),N.pixelStorei(N.UNPACK_SKIP_ROWS,ai),N.pixelStorei(N.UNPACK_SKIP_IMAGES,De),U===0&&I.generateMipmaps&&N.generateMipmap(Mt),Tt.unbindTexture()},this.copyTextureToTexture3D=function(S,I,F=null,O=null,U=0){return S.isTexture!==!0&&(ns("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,O=arguments[1]||null,S=arguments[2],I=arguments[3],U=arguments[4]||0),ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,I,F,O,U)},this.initRenderTarget=function(S){Et.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),Tt.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,Tt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}class Yr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new Yr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Em extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rr,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Te=new T;class ta{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),a=ee(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ta(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ea extends si{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let yi;const Ki=new T,Mi=new T,Si=new T,wi=new Rt,ji=new Rt,fc=new Kt,Us=new T,Zi=new T,Ns=new T,rl=new Rt,Ba=new Rt,ol=new Rt;class Dr extends pe{constructor(t=new ea){if(super(),this.isSprite=!0,this.type="Sprite",yi===void 0){yi=new ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tm(e,5);yi.setIndex([0,1,2,0,2,3]),yi.setAttribute("position",new ta(n,3,0,!1)),yi.setAttribute("uv",new ta(n,2,3,!1))}this.geometry=yi,this.material=t,this.center=new Rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mi.setFromMatrixScale(this.matrixWorld),fc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Si.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mi.multiplyScalar(-Si.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const r=this.center;ks(Us.set(-.5,-.5,0),Si,r,Mi,i,a),ks(Zi.set(.5,-.5,0),Si,r,Mi,i,a),ks(Ns.set(.5,.5,0),Si,r,Mi,i,a),rl.set(0,0),Ba.set(1,0),ol.set(1,1);let o=t.ray.intersectTriangle(Us,Zi,Ns,!1,Ki);if(o===null&&(ks(Zi.set(-.5,.5,0),Si,r,Mi,i,a),Ba.set(0,1),o=t.ray.intersectTriangle(Us,Ns,Zi,!1,Ki),o===null))return;const l=t.ray.origin.distanceTo(Ki);l<t.near||l>t.far||e.push({distance:l,point:Ki.clone(),uv:Ge.getInterpolation(Ki,Us,Zi,Ns,rl,Ba,ol,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ks(s,t,e,n,i,a){wi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ji.x=a*wi.x-i*wi.y,ji.y=i*wi.x+a*wi.y):ji.copy(wi),s.copy(t),s.x+=ji.x,s.y+=ji.y,s.applyMatrix4(fc)}class Am extends Ee{constructor(t=null,e=1,n=1,i,a,r,o,l,c=Fe,h=Fe,d,f){super(null,r,o,l,c,h,i,a,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ll extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const bi=new Kt,cl=new Kt,Fs=[],hl=new ni,Cm=new Kt,Ji=new Jt,Qi=new ii;class za extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ll(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Cm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bi),hl.copy(t.boundingBox).applyMatrix4(bi),this.boundingBox.union(hl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bi),Qi.copy(t.boundingSphere).applyMatrix4(bi),this.boundingSphere.union(Qi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ji.geometry=this.geometry,Ji.material=this.material,Ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qi.copy(this.boundingSphere),Qi.applyMatrix4(n),t.ray.intersectsSphere(Qi)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,bi),cl.multiplyMatrices(n,bi),Ji.matrixWorld=cl,Ji.raycast(t,Fs);for(let r=0,o=Fs.length;r<o;r++){const l=Fs[r];l.instanceId=a,l.object=this,e.push(l)}Fs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ll(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Am(new Float32Array(i*this.count),i,this.count,Vr,ln));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class pc extends si{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ul=new Kt,Ir=new Jl,Os=new ii,Bs=new T;class mc extends pe{constructor(t=new ye,e=new pc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(i),Os.radius+=a,t.ray.intersectsSphere(Os)===!1)return;ul.copy(i).invert(),Ir.copy(t.ray).applyMatrix4(ul);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let g=f,v=m;g<v;g++){const p=c.getX(g);Bs.fromBufferAttribute(d,p),dl(Bs,p,l,i,t,e,this)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let g=f,v=m;g<v;g++)Bs.fromBufferAttribute(d,g),dl(Bs,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function dl(s,t,e,n,i,a,r){const o=Ir.distanceSqToPoint(s);if(o<e){const l=new T;Ir.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class os extends Ee{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jn extends ye{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new T,h=new Rt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const m=n+d/e*i;c.x=t*Math.cos(m),c.y=t*Math.sin(m),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ei extends ye{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],d=[],f=[],m=[];let g=0;const v=[],p=n/2;let u=0;b(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(m,2));function b(){const x=new T,L=new T;let A=0;const C=(e-t)/n;for(let P=0;P<=a;P++){const w=[],y=P/a,R=y*(e-t)+t;for(let z=0;z<=i;z++){const B=z/i,W=B*l+o,K=Math.sin(W),G=Math.cos(W);L.x=R*K,L.y=-y*n+p,L.z=R*G,d.push(L.x,L.y,L.z),x.set(K,C,G).normalize(),f.push(x.x,x.y,x.z),m.push(B,1-y),w.push(g++)}v.push(w)}for(let P=0;P<i;P++)for(let w=0;w<a;w++){const y=v[w][P],R=v[w+1][P],z=v[w+1][P+1],B=v[w][P+1];(t>0||w!==0)&&(h.push(y,R,B),A+=3),(e>0||w!==a-1)&&(h.push(R,z,B),A+=3)}c.addGroup(u,A,0),u+=A}function M(x){const L=g,A=new Rt,C=new T;let P=0;const w=x===!0?t:e,y=x===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,p*y,0),f.push(0,y,0),m.push(.5,.5),g++;const R=g;for(let z=0;z<=i;z++){const W=z/i*l+o,K=Math.cos(W),G=Math.sin(W);C.x=w*G,C.y=p*y,C.z=w*K,d.push(C.x,C.y,C.z),f.push(0,y,0),A.x=K*.5+.5,A.y=G*.5*y+.5,m.push(A.x,A.y),g++}for(let z=0;z<i;z++){const B=L+z,W=R+z;x===!0?h.push(W,W+1,B):h.push(W+1,W,B),P+=3}c.addGroup(u,P,x===!0?1:2),u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ra extends ei{constructor(t=1,e=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new ra(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Kr extends ye{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];o(i),c(n),h(),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(a.slice(),3)),this.setAttribute("uv",new ce(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const M=new T,x=new T,L=new T;for(let A=0;A<e.length;A+=3)m(e[A+0],M),m(e[A+1],x),m(e[A+2],L),l(M,x,L,b)}function l(b,M,x,L){const A=L+1,C=[];for(let P=0;P<=A;P++){C[P]=[];const w=b.clone().lerp(x,P/A),y=M.clone().lerp(x,P/A),R=A-P;for(let z=0;z<=R;z++)z===0&&P===A?C[P][z]=w:C[P][z]=w.clone().lerp(y,z/R)}for(let P=0;P<A;P++)for(let w=0;w<2*(A-P)-1;w++){const y=Math.floor(w/2);w%2===0?(f(C[P][y+1]),f(C[P+1][y]),f(C[P][y])):(f(C[P][y+1]),f(C[P+1][y+1]),f(C[P+1][y]))}}function c(b){const M=new T;for(let x=0;x<a.length;x+=3)M.x=a[x+0],M.y=a[x+1],M.z=a[x+2],M.normalize().multiplyScalar(b),a[x+0]=M.x,a[x+1]=M.y,a[x+2]=M.z}function h(){const b=new T;for(let M=0;M<a.length;M+=3){b.x=a[M+0],b.y=a[M+1],b.z=a[M+2];const x=p(b)/2/Math.PI+.5,L=u(b)/Math.PI+.5;r.push(x,1-L)}g(),d()}function d(){for(let b=0;b<r.length;b+=6){const M=r[b+0],x=r[b+2],L=r[b+4],A=Math.max(M,x,L),C=Math.min(M,x,L);A>.9&&C<.1&&(M<.2&&(r[b+0]+=1),x<.2&&(r[b+2]+=1),L<.2&&(r[b+4]+=1))}}function f(b){a.push(b.x,b.y,b.z)}function m(b,M){const x=b*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const b=new T,M=new T,x=new T,L=new T,A=new Rt,C=new Rt,P=new Rt;for(let w=0,y=0;w<a.length;w+=9,y+=6){b.set(a[w+0],a[w+1],a[w+2]),M.set(a[w+3],a[w+4],a[w+5]),x.set(a[w+6],a[w+7],a[w+8]),A.set(r[y+0],r[y+1]),C.set(r[y+2],r[y+3]),P.set(r[y+4],r[y+5]),L.copy(b).add(M).add(x).divideScalar(3);const R=p(L);v(A,y+0,b,R),v(C,y+2,M,R),v(P,y+4,x,R)}}function v(b,M,x,L){L<0&&b.x===1&&(r[M]=b.x-1),x.x===0&&x.z===0&&(r[M]=L/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function u(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.vertices,t.indices,t.radius,t.details)}}class ls extends Kr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ls(t.radius,t.detail)}}class as extends ye{constructor(t=.5,e=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=t;const f=(e-t)/i,m=new T,g=new Rt;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const u=a+p/n*r;m.x=d*Math.cos(u),m.y=d*Math.sin(u),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let v=0;v<i;v++){const p=v*(n+1);for(let u=0;u<n;u++){const b=u+p,M=b,x=b+n+1,L=b+n+2,A=b+1;o.push(M,x,A),o.push(x,L,A)}}this.setIndex(o),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new as(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class cs extends ye{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new T,f=new T,m=[],g=[],v=[],p=[];for(let u=0;u<=n;u++){const b=[],M=u/n;let x=0;u===0&&r===0?x=.5/e:u===n&&l===Math.PI&&(x=-.5/e);for(let L=0;L<=e;L++){const A=L/e;d.x=-t*Math.cos(i+A*a)*Math.sin(r+M*o),d.y=t*Math.cos(r+M*o),d.z=t*Math.sin(i+A*a)*Math.sin(r+M*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),p.push(A+x,1-M),b.push(c++)}h.push(b)}for(let u=0;u<n;u++)for(let b=0;b<e;b++){const M=h[u][b+1],x=h[u][b],L=h[u+1][b],A=h[u+1][b+1];(u!==0||r>0)&&m.push(M,x,A),(u!==n-1||l<Math.PI)&&m.push(x,L,A)}this.setIndex(m),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hs extends ye{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],l=[],c=[],h=new T,d=new T,f=new T;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){const v=g/i*a,p=m/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){const v=(i+1)*m+g-1,p=(i+1)*(m-1)+g-1,u=(i+1)*(m-1)+g,b=(i+1)*m+g;r.push(v,p,b),r.push(p,u,b)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class je extends si{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Or,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jr extends pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Rm extends jr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ha=new Kt,fl=new T,pl=new T;class gc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fl.setFromMatrixPosition(t.matrixWorld),e.position.copy(fl),pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pl),e.updateMatrixWorld(),Ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ml=new Kt,ts=new T,Va=new T;class Pm extends gc{constructor(){super(new Ne(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),ts.setFromMatrixPosition(t.matrixWorld),n.position.copy(ts),Va.copy(n.position),Va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Va),n.updateMatrixWorld(),i.makeTranslation(-ts.x,-ts.y,-ts.z),ml.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml)}}class Lm extends jr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Pm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Dm extends gc{constructor(){super(new oc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gl extends jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new Dm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fr);class Im{ctx=null;master=null;noiseBuf=null;lastPlay=new Map;enabled=!0;init(){if(!this.ctx)try{const t=window.AudioContext??window.webkitAudioContext;this.ctx=new t;const e=this.ctx.createDynamicsCompressor();e.threshold.value=-18,e.ratio.value=6,this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(e),e.connect(this.ctx.destination);const n=this.ctx.sampleRate;this.noiseBuf=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const i=this.noiseBuf.getChannelData(0);for(let a=0;a<n;a++)i[a]=Math.random()*2-1}catch{this.ctx=null}}resume(){this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}get context(){return this.ctx}get noiseBuffer(){return this.noiseBuf}setEnabled(t){this.enabled=t,this.master&&(this.master.gain.value=t?.5:0)}throttled(t,e){const n=performance.now(),i=this.lastPlay.get(t)??0;return n-i<e?!0:(this.lastPlay.set(t,n),!1)}tone(t){if(!this.ctx||!this.master||!this.enabled)return;const e=this.ctx.currentTime+(t.delay??0),n=t.dur??.12,i=this.ctx.createOscillator();i.type=t.type??"sine",i.frequency.setValueAtTime(t.freq,e),t.endFreq&&i.frequency.exponentialRampToValueAtTime(Math.max(20,t.endFreq),e+n);const a=this.ctx.createGain(),r=t.gain??.3;a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(r,e+(t.attack??.008)),a.gain.exponentialRampToValueAtTime(1e-4,e+n),i.connect(a).connect(this.master),i.start(e),i.stop(e+n+.05)}noise(t){if(!this.ctx||!this.master||!this.noiseBuf||!this.enabled)return;const e=this.ctx.currentTime+(t.delay??0),n=t.dur??.1,i=this.ctx.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;const a=this.ctx.createBiquadFilter();a.type=t.filter??"lowpass",a.frequency.setValueAtTime(t.freq??1e3,e),t.freqEnd&&a.frequency.exponentialRampToValueAtTime(Math.max(30,t.freqEnd),e+n),a.Q.value=t.q??.8;const r=this.ctx.createGain(),o=t.gain??.25;r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(o,e+.006),r.gain.exponentialRampToValueAtTime(1e-4,e+n),i.connect(a).connect(r).connect(this.master),i.start(e),i.stop(e+n+.05)}pickup(t){if(this.throttled("pickup",40))return;const e=520*Math.pow(1.045,Math.min(t,24));this.tone({freq:e,endFreq:e*1.5,dur:.09,type:"sine",gain:.22}),this.tone({freq:e*2,endFreq:e*3,dur:.07,type:"sine",gain:.07,delay:.02})}eatBig(){this.tone({freq:300,endFreq:150,dur:.12,type:"sine",gain:.3}),this.noise({dur:.08,gain:.12,filter:"lowpass",freq:800})}hit(){this.throttled("hit",35)||(this.noise({dur:.06,gain:.16,filter:"lowpass",freq:1200,freqEnd:300}),this.tone({freq:160,endFreq:90,dur:.07,type:"square",gain:.1}))}kill(){this.throttled("kill",45)||(this.noise({dur:.12,gain:.2,filter:"lowpass",freq:900,freqEnd:200}),this.tone({freq:240,endFreq:60,dur:.14,type:"triangle",gain:.2}))}pulse(){this.throttled("pulse",90)||(this.noise({dur:.16,gain:.06,filter:"bandpass",freq:400,freqEnd:1200,q:2}),this.tone({freq:150,endFreq:220,dur:.14,type:"sine",gain:.06}))}dash(){this.noise({dur:.14,gain:.14,filter:"highpass",freq:600,freqEnd:2400}),this.tone({freq:300,endFreq:520,dur:.1,type:"sine",gain:.08})}hurt(){this.throttled("hurt",200)||(this.tone({freq:130,endFreq:60,dur:.22,type:"square",gain:.2}),this.noise({dur:.15,gain:.15,filter:"lowpass",freq:500}))}levelUp(){[523,659,784,1047].forEach((e,n)=>this.tone({freq:e,dur:.16,type:"triangle",gain:.16,delay:n*.07}))}zenBurst(){this.tone({freq:70,endFreq:32,dur:.5,type:"sine",gain:.4}),this.noise({dur:.45,gain:.2,filter:"bandpass",freq:300,freqEnd:3e3,q:1.4}),[523,659,784].forEach((t,e)=>this.tone({freq:t,dur:.4,type:"sine",gain:.08,delay:.05+e*.04}))}crocRoar(){this.tone({freq:75,endFreq:48,dur:.6,type:"sawtooth",gain:.22}),this.tone({freq:52,endFreq:38,dur:.65,type:"square",gain:.14,delay:.05}),this.noise({dur:.5,gain:.1,filter:"lowpass",freq:350,freqEnd:120})}crocLunge(){this.noise({dur:.3,gain:.2,filter:"highpass",freq:400,freqEnd:1800})}bossDown(){this.tone({freq:90,endFreq:30,dur:.9,type:"sawtooth",gain:.3}),this.noise({dur:.7,gain:.25,filter:"lowpass",freq:1200,freqEnd:100}),[392,523,659,784].forEach((t,e)=>this.tone({freq:t,dur:.3,type:"triangle",gain:.12,delay:.25+e*.09}))}gameOver(){[330,262,196].forEach((t,e)=>this.tone({freq:t,dur:.4,type:"triangle",gain:.16,delay:e*.25}))}uiClick(){this.tone({freq:700,endFreq:900,dur:.05,type:"sine",gain:.1})}buy(){this.tone({freq:880,dur:.08,type:"sine",gain:.15}),this.tone({freq:1320,dur:.12,type:"sine",gain:.15,delay:.07})}error(){this.tone({freq:180,dur:.09,type:"square",gain:.12}),this.tone({freq:140,dur:.12,type:"square",gain:.12,delay:.09})}waveStart(){this.tone({freq:196,dur:.3,type:"triangle",gain:.16}),this.tone({freq:147,dur:.4,type:"triangle",gain:.16,delay:.18})}waveClear(){[392,494,587].forEach((t,e)=>this.tone({freq:t,dur:.18,type:"sine",gain:.12,delay:e*.08}))}}class Ci{ctx=null;master=null;delaySend=null;intensity=0;targetIntensity=0;nextBeatTime=0;beatIndex=0;scheduled=[];enabled=!0;noiseBuf=null;static SCALE=[261.63,293.66,329.63,392,440,523.25,587.33,659.25,784];static BASS=[65.41,65.41,49,55];init(t,e){try{if(this.ctx){this.noiseBuf=e;return}this.ctx=t??new(window.AudioContext??window.webkitAudioContext),this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.34:0,this.master.connect(this.ctx.destination);const n=this.ctx.createDelay(.6);n.delayTime.value=.28;const i=this.ctx.createGain();i.gain.value=.25;const a=this.ctx.createGain();a.gain.value=.3,n.connect(i).connect(n),n.connect(a).connect(this.ctx.destination),this.delaySend=n,this.noiseBuf=e,this.nextBeatTime=this.ctx.currentTime+.1}catch{this.ctx=null}}setEnabled(t){this.enabled=t,this.master&&(this.master.gain.value=t?.34:0)}resume(){this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}setIntensity(t){this.targetIntensity=Math.max(0,Math.min(1,t))}pluck(t,e,n,i="triangle"){if(!this.ctx||!this.master)return;const a=this.ctx.createOscillator();a.type=i,a.frequency.value=t*(1+(Math.random()-.5)*.004);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n,e+.012),r.gain.exponentialRampToValueAtTime(1e-4,e+.42),a.connect(r),r.connect(this.master),this.delaySend&&r.connect(this.delaySend),a.start(e),a.stop(e+.5)}kick(t){if(!this.ctx||!this.master)return;const e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(120,t),e.frequency.exponentialRampToValueAtTime(38,t+.12);const n=this.ctx.createGain();n.gain.setValueAtTime(.5,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.16),e.connect(n).connect(this.master),e.start(t),e.stop(t+.2)}hat(t,e){if(!this.ctx||!this.master||!this.noiseBuf)return;const n=this.ctx.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0;const i=this.ctx.createBiquadFilter();i.type="highpass",i.frequency.value=6e3;const a=this.ctx.createGain();a.gain.setValueAtTime(e,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.04),n.connect(i).connect(a).connect(this.master),n.start(t),n.stop(t+.06)}update(){if(!this.ctx||!this.master||!this.enabled||this.ctx.state==="suspended")return;this.intensity+=(this.targetIntensity-this.intensity)*.02;const t=.5-this.intensity*.16,e=this.ctx.currentTime+.15;for(;this.nextBeatTime<e;){const n=this.nextBeatTime,i=this.beatIndex,a=Math.floor(i/8)%4;i%4===0&&this.pluck(Ci.BASS[a],n,.22+this.intensity*.1,"sine"),this.intensity>.25&&(i%2===0&&this.kick(n),this.intensity>.5&&i%4===2&&this.pluck(Ci.BASS[a]*2,n,.1*this.intensity,"square")),this.intensity>.4&&(this.hat(n,.05*this.intensity),this.hat(n+t/2,.035*this.intensity));const r=.3+this.intensity*.4;if(Math.random()<r){const o=Math.random()<.3?2:1,l=Ci.SCALE[Math.floor(Math.random()*Ci.SCALE.length)]*o;this.pluck(l,n+(Math.random()<.3?t/2:0),.09+this.intensity*.05)}this.beatIndex++,this.nextBeatTime+=t}}stop(){this.beatIndex=0,this.ctx&&(this.nextBeatTime=this.ctx.currentTime+.1)}}const Zn=[{id:"auraRadius",icon:"🌀",kind:"stat",tag:"zen",maxStacks:4,apply:s=>{s.auraRadius*=1.22}},{id:"auraDamage",icon:"💪",kind:"stat",tag:"zen",maxStacks:4,apply:s=>{s.auraDamage*=1.3}},{id:"auraSpeed",icon:"⚡",kind:"stat",tag:"zen",maxStacks:4,apply:s=>{s.auraCooldown*=.88}},{id:"moveSpeed",icon:"🐾",kind:"stat",tag:"dash",maxStacks:4,apply:s=>{s.speed*=1.1}},{id:"dashCd",icon:"💨",kind:"stat",tag:"dash",maxStacks:4,apply:s=>{s.dashCooldown*=.8}},{id:"dashDamage",icon:"💥",kind:"stat",tag:"dash",maxStacks:4,apply:s=>{s.dashDamage*=1.35}},{id:"dashRange",icon:"🚀",kind:"stat",tag:"dash",maxStacks:4,apply:s=>{s.dashRange*=1.25}},{id:"magnet",icon:"🧲",kind:"stat",tag:"harvest",maxStacks:4,apply:s=>{s.magnetRadius*=1.4}},{id:"fruitValue",icon:"🍊",kind:"stat",tag:"harvest",maxStacks:4,apply:s=>{s.fruitValue+=1}},{id:"maxHp",icon:"🛡️",kind:"stat",tag:"vitality",maxStacks:4,apply:s=>{s.maxHp+=25}},{id:"regen",icon:"🍃",kind:"stat",tag:"vitality",maxStacks:4,apply:s=>{s.regenRate+=.25}},{id:"thorns",icon:"🌵",kind:"mechanic",tag:"zen",maxStacks:1,apply:s=>{s.thorns=.5}},{id:"secondWind",icon:"💗",kind:"mechanic",tag:"vitality",maxStacks:1,apply:s=>{s.secondWind=!0}},{id:"staticField",icon:"⚡",kind:"mechanic",tag:"zen",maxStacks:1,apply:s=>{s.auraStun=.8}},{id:"luckyOrange",icon:"🍀",kind:"mechanic",tag:"harvest",maxStacks:1,apply:s=>{s.luckyChance=.12}},{id:"thickSkin",icon:"🛡️",kind:"mechanic",tag:"vitality",maxStacks:1,apply:s=>{s.contactInvuln=1.2}},{id:"melonLove",icon:"🍉",kind:"mechanic",tag:"harvest",maxStacks:1,apply:s=>{s.melonLove=!0}},{id:"zenMaestro",icon:"☯",kind:"mechanic",tag:"zen",maxStacks:1,apply:s=>{s.zenMaestro=!0}},{id:"pawVortex",icon:"🌪️",kind:"mechanic",tag:"dash",maxStacks:1,apply:s=>{s.pawVortex=!0}},{id:"totemBreaker",icon:"🗼",kind:"mechanic",tag:"dash",maxStacks:1,apply:s=>{s.totemBreaker=!0}},{id:"sharpEye",icon:"👁️",kind:"mechanic",tag:"harvest",maxStacks:1,apply:s=>{s.sharpEye=!0}}];function Um(s){return Zn.find(t=>t.id===s)}const Ur=[{id:"perk_speed",icon:"🐾",price:150,apply:s=>{s.speed*=1.08}},{id:"perk_magnet",icon:"🧲",price:150,apply:s=>{s.magnetRadius*=1.3}},{id:"perk_hp",icon:"🛡️",price:200,apply:s=>{s.maxHp+=25}},{id:"perk_harvest",icon:"🍉",price:300,apply:s=>{s.fruitValue+=1}},{id:"perk_aura",icon:"🌀",price:250,apply:s=>{s.auraDamage*=1.25}},{id:"perk_dashDamage",icon:"💥",price:200,apply:s=>{s.dashDamage*=1.3}},{id:"perk_dashRange",icon:"🚀",price:200,apply:s=>{s.dashRange*=1.2}}],_c=[{id:"classic",icon:"🦫",price:0},{id:"orange",icon:"🍊",price:100},{id:"towel",icon:"🧖",price:150},{id:"crown",icon:"👑",price:250},{id:"rocker",icon:"🕶️",price:400}],oa=[{id:"zenwave",icon:"🌊",tag:"zen",cds:[14,12,10]},{id:"vortex",icon:"🍊",tag:"harvest",cds:[7,6,5]},{id:"puddle",icon:"💦",tag:"dash",cds:[9,8,7]},{id:"shield",icon:"🛡️",tag:"vitality",cds:[16,14,12],shop:250},{id:"breath",icon:"🌬️",tag:"zen",cds:[18,16,14],shop:300}];oa.filter(s=>!s.shop).map(s=>s.id);function Nm(s){return oa.filter(t=>!t.shop||s.includes(t.id))}function Ln(s){return oa.find(t=>t.id===s)}function _l(s,t){return s.cds[Math.min(3,Math.max(1,t))-1]}function vl(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function xl(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function zs(){const s=new Date;return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`}class km{camera;target=new T;velocity=new T;baseOffset=new T(0,26,17);trauma=0;traumaShakeEnabled=!0;fovKick=0;baseFov;time=0;lookAhead=new T;zoom=1;constructor(t,e=50){this.camera=new Ne(e,t,.1,300),this.baseFov=e,this.camera.position.copy(this.baseOffset),this.camera.lookAt(0,0,0)}setShakeEnabled(t){this.traumaShakeEnabled=t}setZoom(t){this.zoom=Math.max(.5,Math.min(1,t))}follow(t,e,n,i=!1,a){this.target.copy(t),this.velocity.lerp(e,1-Math.pow(.001,n));const r=a!==void 0?Math.max(0,Math.min(1,(a-44)/14)):0;this.baseOffset.set(0,(26+r*7)*this.zoom,(17+r*4.5)*this.zoom);const o=Math.min(this.velocity.length()*.28,3.2);this.velocity.lengthSq()>.01?this.lookAhead.lerp(this.velocity.clone().normalize().multiplyScalar(o),1-Math.pow(.02,n)):this.lookAhead.lerp(new T,1-Math.pow(.05,n));const l=this.target.clone().add(this.baseOffset).add(this.lookAhead);i?this.camera.position.copy(l):this.camera.position.lerp(l,1-Math.pow(1e-4,n)),this.time+=n;const c=this.target.clone().add(this.lookAhead.clone().multiplyScalar(.5));c.y=0,this.camera.lookAt(c),this.applyShake(n),this.applyFov(n)}addTrauma(t){this.traumaShakeEnabled&&(this.trauma=Math.min(1,this.trauma+t))}addFovKick(t){this.fovKick=Math.min(14,this.fovKick+t)}applyShake(t){this.trauma=Math.max(0,this.trauma-t*1.9);const e=this.trauma*this.trauma;if(e<=1e-4)return;const n=this.time*34,i=Math.sin(n*1.1)+Math.sin(n*2.3+5)*.5,a=Math.sin(n*1.7+2)+Math.sin(n*3.1)*.5,r=Math.sin(n*.9+1)+Math.sin(n*2.7+3)*.5;this.camera.position.x+=i*.22*e,this.camera.position.y+=a*.16*e,this.camera.rotation.z+=r*.012*e}applyFov(t){this.fovKick=Math.max(0,this.fovKick-t*26);const e=this.baseFov+this.fovKick;Math.abs(this.camera.fov-e)>.01&&(this.camera.fov=e,this.camera.updateProjectionMatrix())}menuOrbit(t,e){this.time+=e;const n=this.time*.12,i=24;this.camera.position.set(t.x+Math.sin(n)*i,15+Math.sin(this.time*.3)*1.5,t.z+Math.cos(n)*i),this.camera.lookAt(t.x,2,t.z),Math.abs(this.camera.fov-55)>.01&&(this.camera.fov=55,this.camera.updateProjectionMatrix())}resize(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}}class Fm{map=new Map;on(t,e){let n=this.map.get(t);return n||(n=new Set,this.map.set(t,n)),n.add(e),()=>n.delete(e)}emit(t,...e){const n=this.map.get(t);if(n)for(const i of[...n])i(...e)}clear(){this.map.clear()}}class Om{move=new Rt(0,0);dashQueued=!1;skillQueued=!1;pauseQueued=!1;confirmQueued=!1;keys=new Set;touchActive=!1;touchVec=new Rt(0,0);joyBase={x:0,y:0};joyId=null;el;joystickBase;joystickKnob;dashBtn;skillBtn;dashHeld=!1;constructor(){this.el=document.getElementById("joystick-layer"),this.joystickBase=document.getElementById("joystick-base"),this.joystickKnob=document.getElementById("joystick-knob"),this.dashBtn=document.getElementById("dash-btn"),this.skillBtn=document.getElementById("skill-btn"),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",()=>this.keys.clear()),window.addEventListener("pointerdown",this.onPointerDown,{passive:!1}),window.addEventListener("pointermove",this.onPointerMove,{passive:!1}),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),this.dashBtn.addEventListener("pointerdown",e=>{e.stopPropagation(),e.preventDefault(),this.dashQueued=!0,this.dashHeld=!0,this.dashBtn.classList.add("pressed")});const t=()=>{this.dashHeld=!1,this.dashBtn.classList.remove("pressed")};if(this.dashBtn.addEventListener("pointerup",t),this.dashBtn.addEventListener("pointercancel",t),this.skillBtn){const e=this.skillBtn;e.addEventListener("pointerdown",i=>{i.stopPropagation(),i.preventDefault(),this.skillQueued=!0,e.classList.add("pressed")});const n=()=>{e.classList.remove("pressed")};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n)}window.addEventListener("touchstart",()=>this.enableTouchUI(),{once:!0,passive:!0}),window.matchMedia?.("(pointer: coarse)").matches&&this.enableTouchUI()}enableTouchUI(){this.touchActive=!0,this.dashBtn.classList.remove("hidden");const t=this.skillBtn;t&&!t.classList.contains("no-skill")&&t.classList.remove("hidden")}onKeyDown=t=>{t.repeat||(this.keys.add(t.code),(t.code==="Space"||t.code==="ShiftLeft"||t.code==="ShiftRight")&&(this.dashQueued=!0,t.preventDefault()),t.code==="KeyE"&&(this.skillQueued=!0),(t.code==="Escape"||t.code==="KeyP")&&(this.pauseQueued=!0),t.code==="Enter"&&(this.confirmQueued=!0))};onKeyUp=t=>{this.keys.delete(t.code)};rotated=!1;stickRot=0;invMatrix=null;invMatrixTime=0;refreshInvMatrix(){const t=performance.now();if(this.invMatrix&&t-this.invMatrixTime<500)return;this.invMatrixTime=t;const e=document.getElementById("app");if(!e||typeof DOMMatrix>"u")return;const n=getComputedStyle(e).transform;try{const i=new DOMMatrix(n&&n!=="none"?n:void 0);this.invMatrix=i.inverse()}catch{this.invMatrix=null}}invalidateTransform(){this.invMatrix=null,this.invMatrixTime=0}mapPointer(t){if(this.refreshInvMatrix(),this.invMatrix){const e=this.invMatrix.transformPoint(new DOMPoint(t.clientX,t.clientY));return{x:e.x,y:e.y}}return this.rotated?{x:window.innerHeight-t.clientY,y:t.clientX}:{x:t.clientX,y:t.clientY}}applyStickRot(t,e){switch(this.stickRot%4){case 1:return[-e,t];case 2:return[-t,-e];case 3:return[e,-t];default:return[t,e]}}onPointerDown=t=>{const e=t.target;if(!e.closest("button, .panel, .modal, .screen-overlay, .menu-screen, #ui-root .hud")&&!(e.closest("#dash-btn")||e.closest("#skill-btn")))if(t.pointerType==="touch"){if(this.joyId!==null)return;const n=this.mapPointer(t);this.joyId=t.pointerId,this.joyBase={x:n.x,y:n.y},this.joystickBase.classList.remove("hidden"),this.joystickBase.style.left=`${n.x}px`,this.joystickBase.style.top=`${n.y}px`,this.updateKnob(0,0),t.preventDefault()}else t.pointerType==="mouse"&&t.button===0&&(this.dashQueued=!0)};onPointerMove=t=>{if(t.pointerId!==this.joyId)return;const e=this.mapPointer(t),n=e.x-this.joyBase.x,i=e.y-this.joyBase.y,a=56,r=Math.hypot(n,i),o=Math.min(r,a),l=r>.001?n/r*o:0,c=r>.001?i/r*o:0;this.updateKnob(l,c);const h=8;if(r>h){const d=(o-h)/(a-h),[f,m]=this.applyStickRot(n/r,i/r);this.touchVec.set(f*d,m*d)}else this.touchVec.set(0,0);t.preventDefault()};onPointerUp=t=>{t.pointerId===this.joyId&&(this.joyId=null,this.touchVec.set(0,0),this.joystickBase.classList.add("hidden"),this.updateKnob(0,0))};updateKnob(t,e){this.joystickKnob.style.transform=`translate(calc(-50% + ${t}px), calc(-50% + ${e}px))`}update(){let t=0,e=0;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),t!==0||e!==0){const n=Math.hypot(t,e);this.move.set(t/n,e/n)}else this.touchActive||this.touchVec.lengthSq()>0?this.move.copy(this.touchVec):this.move.set(0,0)}consumeDash(){const t=this.dashQueued;return this.dashQueued=!1,t}consumeSkill(){const t=this.skillQueued;return this.skillQueued=!1,t}setSkillIcon(t){this.skillBtn&&(t?(this.skillBtn.textContent=t,this.skillBtn.classList.remove("no-skill"),this.touchActive&&this.skillBtn.classList.remove("hidden")):(this.skillBtn.textContent="",this.skillBtn.classList.add("no-skill","hidden")))}setSkillCooldown(t){if(!this.skillBtn)return;const e=Math.round(t*40)/40;e!==this.skillCdWritten&&(this.skillCdWritten=e,this.skillBtn.classList.toggle("cooldown",e>0),e>0?this.skillBtn.style.background=`conic-gradient(rgba(126,200,255,0.45) ${e*360}deg, rgba(255,255,255,0.10) 0deg)`:this.skillBtn.style.background="")}skillCdWritten=-1;consumePause(){const t=this.pauseQueued;return this.pauseQueued=!1,t}consumeConfirm(){const t=this.confirmQueued;return this.confirmQueued=!1,t}setDashCooldown(t){const e=Math.round(t*40)/40;e!==this.dashCdWritten&&(this.dashCdWritten=e,this.dashBtn.classList.toggle("cooldown",e>0),e>0?this.dashBtn.style.background=`conic-gradient(rgba(255,179,71,0.45) ${e*360}deg, rgba(255,255,255,0.10) 0deg)`:this.dashBtn.style.background="")}dashCdWritten=-1;dispose(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp)}}class Bm{scale=1;freezeTimer=0;slowMoScale=1;slowMoTimer=0;recoverRate=14;hitStop(t){this.freezeTimer=Math.max(this.freezeTimer,t)}slowMo(t,e){this.slowMoScale=t,this.slowMoTimer=Math.max(this.slowMoTimer,e)}update(t){return this.freezeTimer>0?(this.freezeTimer-=t,this.scale=0,0):this.slowMoTimer>0?(this.slowMoTimer-=t,this.scale+=(this.slowMoScale-this.scale)*Math.min(1,t*20),t*this.scale):(this.scale+=(1-this.scale)*Math.min(1,t*this.recoverRate),Math.abs(this.scale-1)<.005&&(this.scale=1),t*this.scale)}reset(){this.scale=1,this.freezeTimer=0,this.slowMoTimer=0}}const yl=new Map;function en(s,t){let e=yl.get(s);return e||(e=t(),yl.set(s,e)),e}const wt=(s=1)=>en(`ico${s}`,()=>new ls(1,s)),de=()=>en("box",()=>new Hi(1,1,1)),Je=(s=6)=>en(`cyl${s}`,()=>new ei(1,1,1,s)),Oe=(s=6)=>en(`cone${s}`,()=>new ra(1,1,s)),vc=()=>en("sphere",()=>new cs(1,10,8));function nt(s,t={}){return new je({color:s,flatShading:!0,...t})}function j(s,t,e,n,i,a=0,r=0,o=0){const l=new Jt(s,t);return l.scale.set(e,n,i),l.position.set(a,r,o),l}let Hs=null;function zm(){if(Hs)return Hs;const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,30);return e.addColorStop(0,"rgba(0,0,0,0.34)"),e.addColorStop(.7,"rgba(0,0,0,0.16)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Hs=new os(s),Hs}function We(s){const t=new Jt(en("shadowPlane",()=>new Sn(1,1)),new Le({map:zm(),transparent:!0,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.02,t.scale.setScalar(s*2),t.renderOrder=1,t}const _n={body:10120005,belly:12159582,snout:8213043,ear:7226663,dark:2825490},Ei={body:15263455,wing:13223612,neck:9407878,beak:16098851,tail:3815992},sn={body:5148490,belly:9420666,spike:3829305,eye:15913278};function Hm(s="classic"){const t=new Ut,e=nt(_n.body),n=j(wt(1),e,1.05,.78,1.42,0,.85,0);t.add(n);const i=j(wt(1),nt(_n.belly),.85,.55,1.1,0,.62,.18);t.add(i);const a=new Ut;a.position.set(0,1.28,1.05);const r=j(wt(1),nt(_n.body),.62,.55,.6,0,0,0);a.add(r);const o=j(de(),nt(_n.snout),.42,.34,.4,0,-.12,.5);a.add(o);const l=j(de(),nt(_n.dark),.3,.12,.08,0,-.02,.72);a.add(l);const c=nt(_n.ear),h=j(de(),c,.14,.2,.1,-.4,.42,-.05),d=j(de(),c.clone(),.14,.2,.1,.4,.42,-.05);h.rotation.z=.25,d.rotation.z=-.25,a.add(h,d);const f=nt(_n.dark),m=j(wt(1),f,.075,.075,.075,-.3,.16,.42),g=j(wt(1),f.clone(),.075,.075,.075,.3,.16,.42);a.add(m,g),t.add(a);const v=nt(_n.body),p=[],u=[[-.55,.75],[.55,.75],[-.55,-.75],[.55,-.75]];for(const[L,A]of u){const C=de(),P=new Jt(C,v.clone());P.scale.set(.24,.55,.24),P.position.set(L,.42,A),P.geometry=C;const w=new Ut;w.position.set(L,.62,A),P.position.set(0,-.28,0),w.add(P),t.add(w),p.push(P),P.pivot=w}const b=j(wt(1),nt(_n.ear),.12,.1,.1,0,1,-1.42);t.add(b);let M=null;if(s==="orange")M=new Ut,M.add(j(wt(1),nt(16749086),.34,.3,.34,0,0,0)),M.add(j(de(),nt(5217853),.07,.14,.16,.05,.3,0)),M.position.set(0,1.98,.95),t.add(M);else if(s==="crown"){M=new Ut;const L=nt(16238920,{emissive:7032320});M.add(j(Je(8),L,.3,.22,.3,0,0,0));for(let A=0;A<5;A++){const C=A/5*Math.PI*2;M.add(j(Oe(4),L.clone(),.09,.24,.09,Math.cos(C)*.26,.2,Math.sin(C)*.26))}M.position.set(0,1.95,.95),t.add(M)}else if(s==="towel"){M=new Ut;const L=nt(16118506),A=j(Je(8),L,.16,.7,.16,0,0,0);A.rotation.z=Math.PI/2,M.add(A),M.add(j(de(),L.clone(),.14,.3,.14,.3,-.12,0)),M.position.set(0,1.95,.95),t.add(M)}else if(s==="rocker"){M=new Ut;const L=nt(1316378);M.add(j(de(),L,.78,.16,.1,0,.14,.42)),M.add(j(de(),L.clone(),.06,.06,.5,-.4,.16,.18)),M.add(j(de(),L.clone(),.06,.06,.5,.4,.16,.18)),a.add(M)}const x=We(1.5);return t.add(x),{group:t,body:n,headGroup:a,legs:p,eyes:[m,g],accessory:M,shadow:x}}function Vm(){const s=new Ut,t=j(wt(1),nt(Ei.body),.62,.55,.85,0,.72,0);s.add(t);const e=nt(Ei.wing),n=j(wt(1),e,.18,.4,.6,-.55,.75,-.05),i=j(wt(1),e.clone(),.18,.4,.6,.55,.75,-.05);s.add(n,i);const a=j(Je(5),nt(Ei.neck),.14,.7,.14,0,1.15,.6);a.rotation.x=.5,s.add(a);const r=j(wt(1),nt(Ei.neck),.2,.18,.24,0,1.5,.78);s.add(r);const o=j(Oe(4),nt(Ei.beak),.09,.3,.09,0,1.46,1.02);o.rotation.x=Math.PI/2,s.add(o);const l=j(Oe(4),nt(Ei.tail),.18,.4,.18,0,.85,-.85);l.rotation.x=-Math.PI/2.4,s.add(l);const c=nt(13777711,{emissive:5570560});s.add(j(wt(0),c,.05,.05,.05,-.12,1.55,.92)),s.add(j(wt(0),c.clone(),.05,.05,.05,.12,1.55,.92));const h=We(.8);return s.add(h),{group:s,anim:{kind:"goose",parts:{body:t,wingL:n,wingR:i,neck:a,head:r}},shadow:h}}function Gm(){const s=new Ut,t=j(wt(1),nt(16181193),.6,.5,.8,0,.7,0);s.add(t);const e=nt(15258539),n=j(wt(1),e,.16,.36,.55,-.52,.72,-.05),i=j(wt(1),e.clone(),.16,.36,.55,.52,.72,-.05);s.add(n,i);const a=j(wt(1),nt(8368233),.24,.22,.26,0,1.3,.6);s.add(a);const r=j(de(),nt(16754238),.22,.09,.3,0,1.24,.9);s.add(r);const o=j(Oe(4),nt(15258539),.16,.35,.16,0,.8,-.78);o.rotation.x=-Math.PI/2.4,s.add(o);const l=nt(2763306);s.add(j(wt(0),l,.045,.045,.045,-.13,1.36,.76)),s.add(j(wt(0),l.clone(),.045,.045,.045,.13,1.36,.76));const c=We(.75);return s.add(c),{group:s,anim:{kind:"duck",parts:{body:t,wingL:n,wingR:i,head:a}},shadow:c}}function Wm(){const s=new Ut,t=j(wt(1),nt(9072461),.62,.45,.75,0,.55,0);s.add(t);const e=nt(5061158),n=new Ut;for(let r=0;r<9;r++){const o=r/9*Math.PI*2,l=j(Oe(4),e.clone(),.09,.42,.09,Math.cos(o)*.42,.85,Math.sin(o)*.34);l.rotation.z=-Math.cos(o)*.7,l.rotation.x=Math.sin(o)*.7,n.add(l)}n.add(j(Oe(4),e.clone(),.1,.5,.1,0,1,0)),s.add(n);const i=j(wt(1),nt(13215862),.22,.18,.26,0,.5,.72);s.add(i),s.add(j(wt(0),nt(3352090),.06,.06,.06,0,.48,.96));const a=We(.8);return s.add(a),{group:s,anim:{kind:"hedgehog",parts:{body:t,head:i,spikes:n}},shadow:a}}function Ml(){const s=new Ut;return s.add(j(de(),nt(16754238),.16,.08,.4,0,0,.1)),s.add(j(vc(),nt(10147824,{emissive:1722982}),.16,.16,.16,0,.02,-.18)),s}function qm(){const s=new Ut,t=j(wt(1),nt(4012622),.16,.14,.26,0,0,0);s.add(t);const e=new Le({color:13621503,transparent:!0,opacity:.5,side:ke}),n=j(new Sn(.4,.16),e,1,1,1,-.18,.08,0),i=j(new Sn(.4,.16),e.clone(),1,1,1,.18,.08,0);s.add(n,i);const a=j(Oe(4),nt(2301998),.03,.24,.03,0,-.02,.26);return a.rotation.x=Math.PI/2,s.add(a),{group:s,anim:{kind:"mosquito",parts:{body:t,wingL:n,wingR:i}},shadow:new pe}}function Xm(){const s=new Ut,t=nt(sn.body),e=j(wt(1),t,1.25,.75,2.1,0,.85,0);s.add(e);const n=j(wt(1),nt(sn.belly),1,.5,1.7,0,.62,.1);s.add(n);const i=j(de(),nt(sn.body),.85,.5,1.7,0,.72,2.2);s.add(i);const a=j(de(),nt(sn.belly),.8,.18,1.55,0,.48,2.25);s.add(a);const r=nt(sn.eye,{emissive:5061888}),o=j(wt(1),r,.16,.18,.16,-.4,1.35,1.35),l=j(wt(1),r.clone(),.16,.18,.16,.4,1.35,1.35);s.add(o,l);const c=nt(sn.spike);for(let v=0;v<5;v++){const p=1-v*.75;s.add(j(Oe(4),c.clone(),.16,.34,.16,0,1.5-v*.06,p))}const h=j(de(),nt(sn.body),.7,.5,1.1,0,.7,-2.4),d=j(de(),nt(sn.body),.45,.35,1,0,.6,-3.3),f=j(Oe(4),nt(sn.body),.5,1,.3,0,.55,-4.1);f.rotation.x=-Math.PI/2,s.add(h,d,f);const m=nt(sn.body);for(const[v,p]of[[-1,.9],[1,.9],[-1,-.9],[1,-.9]]){const u=new Ut;u.position.set(v,.6,p);const b=j(de(),m.clone(),.3,.6,.3,0,-.3,0);u.add(b),s.add(u),b.pivot=u}const g=We(2.6);return s.add(g),{group:s,anim:{kind:"croc",parts:{body:e,snout:i,jaw:a,tail1:h,tail2:d,tail3:f,eyeL:o,eyeR:l}},shadow:g}}const es={shell:7049018,shellDark:5073704,skin:10135642,eye:15913278},Vs={body:16106776,stripe:2367252,wing:14216447,sting:2827280},Gs={body:8011118,belly:11889317,eye:16769126};function $m(){const s=new Ut,t=j(wt(1),nt(es.shell,{flatShading:!0}),1,.7,1.15,0,.7,0);s.add(t);const e=nt(es.shellDark);for(let o=0;o<6;o++){const l=o/6*Math.PI*2;s.add(j(wt(0),e.clone(),.28,.22,.28,Math.cos(l)*.7,.72,Math.sin(l)*.8))}const n=j(wt(1),nt(es.skin),.4,.36,.5,0,.6,1.1);s.add(n);const i=nt(es.eye,{emissive:5061888});s.add(j(wt(0),i,.08,.08,.08,-.18,.72,1.3)),s.add(j(wt(0),i.clone(),.08,.08,.08,.18,.72,1.3));const a=nt(es.skin);for(const[o,l]of[[-.7,.5],[.7,.5],[-.7,-.5],[.7,-.5]]){const c=new Ut;c.position.set(o,.4,l),c.add(j(de(),a.clone(),.26,.4,.26,0,-.2,0)),s.add(c)}const r=We(1.3);return s.add(r),{group:s,anim:{kind:"snapper",parts:{shell:t,head:n}},shadow:r}}function Ym(){const s=new Ut,t=j(wt(1),nt(Vs.body,{emissive:3812864}),.26,.24,.5,0,0,0);s.add(t);const e=nt(Vs.stripe);for(let l=0;l<2;l++)s.add(j(de(),e.clone(),.34,.26,.08,0,0,-.05-l*.22));const n=new Le({color:Vs.wing,transparent:!0,opacity:.45,side:ke,depthWrite:!1}),i=j(new Sn(.5,.24),n,1,1,1,-.24,.14,0),a=j(new Sn(.5,.24),n.clone(),1,1,1,.24,.14,0);s.add(i,a);const r=j(Oe(4),nt(Vs.sting),.07,.28,.07,0,-.02,.4);r.rotation.x=Math.PI/2,s.add(r);const o=nt(13777711,{emissive:5570560});return s.add(j(wt(0),o,.06,.06,.06,-.1,.08,.32)),s.add(j(wt(0),o.clone(),.06,.06,.06,.1,.08,.32)),{group:s,anim:{kind:"wasp",parts:{body:t,wingL:i,wingR:a}},shadow:new pe}}function Km(){const s=new Ut,t=j(wt(1),nt(Gs.body,{emissive:2756388}),.5,.4,.62,0,.45,0);s.add(t);const e=j(wt(1),nt(Gs.belly),.38,.26,.44,0,.28,.08);s.add(e);const n=j(Oe(5),nt(Gs.body),.16,.4,.16,0,.42,.5);n.rotation.x=Math.PI/2.2,s.add(n);const i=nt(Gs.eye,{emissive:7035392});s.add(j(wt(0),i,.09,.09,.09,-.2,.62,.32)),s.add(j(wt(0),i.clone(),.09,.09,.09,.2,.62,.32));const a=We(.8);return s.add(a),{group:s,anim:{kind:"leech",parts:{body:t,belly:e}},shadow:a}}function Zr(s,t=1.16,e=1708550){const n=new Jt(s.geometry,new Le({color:e,side:be,transparent:!0,opacity:.9,depthWrite:!1}));return n.scale.setScalar(t),n.renderOrder=-1,s.add(n),n}function jm(){const s=new Ut,t=j(wt(1),nt(16749086,{emissive:5908992}),.5,.45,.5,0,0,0);return Zr(t,1.18),s.add(t),s.add(j(de(),nt(5217853),.09,.16,.2,.06,.44,0)),s}function Zm(){const s=new Ut,t=j(vc(),nt(3116862,{emissive:865043}),.72,.64,.72,0,0,0);Zr(t,1.14,401417),s.add(t);const e=nt(2059821);for(let n=0;n<3;n++){const i=j(new hs(.68,.05,5,14),e.clone(),1,1,1,0,0,0);i.rotation.y=n/3*Math.PI,s.add(i)}return s}function Jm(){const s=new Ut,t=j(wt(0),nt(12123998,{emissive:8309050}),.3,.3,.3,0,0,0);return Zr(t,1.3,1323018),s.add(t),s}function Qm(s=1){const t=new Ut,e=We(1.6);e.position.set(-.5,.02,-.35),t.add(e),t.add(j(Je(5),nt(8016432),.28,1.7,.28,0,.85,0));const n=[5152319,6271050,4624186],i=j(wt(1),nt(n[Math.floor(Math.random()*n.length)]),1.5,1.3,1.5,0,2.3,0);return t.add(i),t.add(j(wt(0),nt(n[Math.floor(Math.random()*n.length)]),.9,.8,.9,.7,1.8,.3)),t.add(j(wt(0),nt(n[Math.floor(Math.random()*n.length)]),.8,.7,.8,-.6,2,-.4)),t.scale.setScalar(s),t}function tg(s=1){const t=new Ut,e=We(1.2);e.position.set(-.4,.02,-.3),t.add(e);const n=j(wt(0),nt(9278100),1,.7,.9,0,.35,0);return n.rotation.set(Math.random(),Math.random()*Math.PI,Math.random()*.4),t.add(n),t.add(j(wt(0),nt(7765120),.5,.4,.5,.6,.25,.3)),t.scale.setScalar(s),t}function eg(){const s=new Ut,t=We(.45);return t.position.set(-.2,.02,-.15),s.add(t),s.add(j(Je(4),nt(6197055),.035,1.5,.035,0,.75,0)),s.add(j(Je(5),nt(7227942),.09,.4,.09,0,1.55,0)),s}function ng(){const s=new Ut,t=new je({color:16777215,flatShading:!0,transparent:!0,opacity:.35,depthWrite:!1});return s.add(j(wt(0),t,2.4,1.1,1.6,0,0,0)),s.add(j(wt(0),t.clone(),1.5,.9,1.2,1.8,-.15,.3)),s.add(j(wt(0),t.clone(),1.2,.8,1,-1.7,-.1,-.2)),s}function ig(){const s=en("ring",()=>new as(.92,1,40)),t=new Jt(s,new Le({color:10354632,transparent:!0,opacity:0,side:ke,depthWrite:!1,blending:Qe}));return t.rotation.x=-Math.PI/2,t.position.y=.1,t.renderOrder=5,t}const Sl=new Map;function sg(s){let t=Sl.get(s);if(t)return t;const e=document.createElement("canvas");e.width=128,e.height=20;const n=e.getContext("2d"),i=7;return n.beginPath(),n.roundRect(2.5,2.5,123,15,i),n.fillStyle="rgba(8,12,9,0.78)",n.fill(),n.lineWidth=3,n.strokeStyle=s==="boss"?"rgba(255,210,90,0.95)":"rgba(255,255,255,0.85)",n.stroke(),t=new os(e),Sl.set(s,t),t}const wl=new Map;function ag(s){let t=wl.get(s);if(t)return t;const e=document.createElement("canvas");e.width=128,e.height=20;const n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,20);return i.addColorStop(0,s),i.addColorStop(1,s),n.fillStyle=i,n.beginPath(),n.roundRect(0,0,128,20,7),n.fill(),t=new os(e),wl.set(s,t),t}function Jr(s,t,e,n="enemy"){const i=new Ut;i.position.y=e,i.renderOrder=20;const a=new Dr(new ea({map:sg(n),depthTest:!1,depthWrite:!1,transparent:!0}));a.scale.set(s,t,1),a.renderOrder=998,i.add(a);const r=n==="capy"?"#5ee06e":n==="boss"?"#ffd25a":"#ff6b5e",o=new Dr(new ea({map:ag(r),depthTest:!1,depthWrite:!1,transparent:!0})),l=s*.06,c=Math.max(.05,s-l*2),h=Math.max(.05,t*.7);return o.center.set(0,.5),o.position.set(-c/2,0,0),o.scale.set(c,h,1),o.renderOrder=999,i.add(o),{group:i,fill:o,set(d){const f=Math.max(0,Math.min(1,d));o.scale.x=Math.max(1e-4,c*f),i.visible=f>1e-4},hide(){i.visible=!1}}}function bl(){const s=new Ut,t=j(wt(0),nt(16734842,{emissive:9048112}),.2,.2,.2,0,0,0);s.add(t);const e=new Jt(en("towerRing",()=>new hs(.62,.05,5,18)),new Le({color:16747168,transparent:!0,opacity:.7,depthWrite:!1,blending:Qe}));return e.scale.setScalar(.42),s.add(e),s}function El(){const s=new Ut,t=j(Oe(4),nt(16118502,{emissive:3814695}),.1,.42,.1,0,0,.18);t.rotation.x=Math.PI/2,s.add(t);const e=j(Je(4),nt(13617584),.035,.5,.035,0,0,-.12);e.rotation.x=Math.PI/2,s.add(e);const n=j(de(),nt(15262412),.16,.02,.14,0,0,-.34);return s.add(n),s}function rg(){const s=new Ut,t=nt(5920096,{flatShading:!0});s.add(j(Je(6),nt(4867408),.95,.3,.95,0,.15,0)),s.add(j(Je(6),t.clone(),.7,.5,.7,0,.5,0)),s.add(j(Je(6),t.clone(),.42,1.5,.42,0,1.4,0)),s.add(j(Je(6),t.clone(),.72,.28,.72,0,2.25,0));const e=j(wt(0),nt(13126254,{emissive:7213104}),.42,.6,.42,0,3,0);s.add(e);const n=en("towerRing",()=>new hs(.62,.05,5,18)),i=new Jt(n,new Le({color:16734842,transparent:!0,opacity:.55,depthWrite:!1,blending:Qe}));i.position.y=3,i.rotation.x=Math.PI/2.4,s.add(i);const a=We(1.1);return s.add(a),{group:s,crystal:e,ring:i}}let Ws=null;function og(){if(Ws)return Ws;const s=document.createElement("canvas");s.width=64,s.height=64;const t=s.getContext("2d");return t.clearRect(0,0,64,64),t.fillStyle="#8affd8",t.shadowColor="#8affd8",t.shadowBlur=10,t.fillRect(26,10,12,44),t.fillRect(10,26,44,12),Ws=new os(s),Ws}function lg(){const s=new Dr(new ea({map:og(),transparent:!0,depthWrite:!1,blending:Qe,opacity:0}));return s.scale.setScalar(.7),s}function cg(){const s=new Ut,t=j(wt(1),nt(16751946,{emissive:4858880}),.22,.16,.42,0,0,0);s.add(t);const e=j(Oe(4),nt(16761722),.16,.3,.1,0,0,-.42);e.rotation.x=-Math.PI/2,s.add(e);const n=j(de(),nt(16769200),.3,.03,.14,0,.1,.05);s.add(n);const i=new Jt(en("disc",()=>new Jn(1,24)),new Le({color:9109464,transparent:!0,opacity:.3,depthWrite:!1,blending:Qe}));return i.rotation.x=-Math.PI/2,i.position.y=-.1,i.scale.setScalar(.8),s.add(i),s}function hg(){const s=new je({color:16777215,flatShading:!0}),t={uTime:{value:0}};return s.onBeforeCompile=e=>{e.uniforms.uTime=t.uTime,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 iOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
          float swayPhase = uTime * 1.7 + iOrigin.x * 0.35 + iOrigin.z * 0.27;
          float bendAmt = smoothstep(0.0, 0.55, position.y);
          transformed.x += sin(swayPhase) * 0.16 * bendAmt;
          transformed.z += cos(swayPhase * 0.83) * 0.10 * bendAmt;
        #endif`)},s.userData.windUniforms=t,s}function ug(){const s=en("disc",()=>new Jn(1,36)),t=new Jt(s,new Le({color:8315040,transparent:!0,opacity:.07,depthWrite:!1,blending:Qe}));return t.rotation.x=-Math.PI/2,t.position.y=.06,t.renderOrder=4,t}const Ve=44,It={x:20,z:-16,r:7.5},Nr=It.r*1.25,dg=4,fg=9;function Ga(s,t,e=0){return Math.hypot(s-It.x,t-It.z)<It.r+e}class pg{group=new Ut;clouds=[];grassMat=null;grassInst=null;flowerInst=null;baseGrassCount=0;baseFlowerCount=0;water=null;waterGlow=null;time=0;dayT=.22;sun=null;hemi=null;skyUniforms=null;fireflies=null;fireflyData=[];fireflyPos=null;healPluses=[];constructor(t){t.add(this.group);const e={uTop:{value:new bt(6142438)},uMid:{value:new bt(10475496)},uBot:{value:new bt(14217972)}};this.skyUniforms=e;const n=new Jt(new cs(180,16,12),new cn({uniforms:e,side:be,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vPos; void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uBot; varying vec3 vPos;
          void main() { float h = normalize(vPos).y * 0.5 + 0.5;
            vec3 c = h < 0.5 ? mix(uBot, uMid, h * 2.0) : mix(uMid, uTop, (h - 0.5) * 2.0);
            gl_FragColor = vec4(c, 1.0); }`}));n.renderOrder=-10,t.add(n),t.fog=new Yr(10475496,60,130);const i=new Rm(13626111,6197066,1.15);this.hemi=i,t.add(i);const a=new gl(16773848,1.8);a.position.set(35,60,22),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.left=-55,a.shadow.camera.right=55,a.shadow.camera.top=55,a.shadow.camera.bottom=-55,a.shadow.camera.near=10,a.shadow.camera.far=160,a.shadow.bias=-5e-4,this.sun=a,t.add(a),t.add(a.target);const r=new gl(12575743,.35);r.position.set(-30,25,-15),t.add(r);const o=new Lm(16761710,.6,20,1.5);o.position.set(It.x,2.5,It.z),t.add(o);const l=new Jn(90,56),c=new Jt(l,new je({color:16777215,map:mg()}));c.receiveShadow=!0,c.rotation.x=-Math.PI/2,this.group.add(c);const h=new as(Ve-1.2,Ve,64),d=new Jt(h,new je({color:6923076}));d.rotation.x=-Math.PI/2,d.position.y=.015,this.group.add(d);const f=new Jt(new Jn(It.r+1.3,28),new je({color:14271354}));f.rotation.x=-Math.PI/2,f.position.set(It.x,.02,It.z),this.group.add(f);const m=new Jt(new Jn(It.r,28),new je({color:4892876,emissive:667197}));m.rotation.x=-Math.PI/2,m.position.set(It.x,.05,It.z),this.group.add(m),this.water=m;const g=new Jt(new as(It.r-.5,It.r+.9,40),new Le({color:9109464,transparent:!0,opacity:.35,depthWrite:!1,blending:Qe,side:ke}));g.rotation.x=-Math.PI/2,g.position.set(It.x,.09,It.z),g.renderOrder=4,this.group.add(g),this.waterGlow=g;for(let p=0;p<14;p++){const u=lg(),b=Math.random()*Math.PI*2,M=Math.sqrt(Math.random())*(It.r-1),x={s:u,t:Math.random()*3,life:2.6+Math.random()*1.2,x:It.x+Math.cos(b)*M,z:It.z+Math.sin(b)*M,drift:(Math.random()-.5)*.4};u.position.set(x.x,.4,x.z),this.group.add(u),this.healPluses.push(x)}this.scatterGrass(),this.scatterFlowers(),this.spawnFireflies();const v=26;for(let p=0;p<v;p++){const u=p/v*Math.PI*2+Math.random()*.2,b=Ve+3+Math.random()*9,M=Math.cos(u)*b,x=Math.sin(u)*b;if(Math.hypot(M-It.x,x-It.z)<It.r+3)continue;const L=Qm(.8+Math.random()*.7);L.position.set(M,0,x),L.rotation.y=Math.random()*Math.PI,L.traverse(A=>{A.isMesh&&(A.castShadow=!0)}),this.group.add(L)}for(let p=0;p<12;p++){const u=Math.random()*Math.PI*2,b=Ve+2+Math.random()*10,M=Math.cos(u)*b,x=Math.sin(u)*b;if(Math.hypot(M-It.x,x-It.z)<It.r+2.5)continue;const L=tg(.7+Math.random()*1.1);L.position.set(M,0,x),L.traverse(A=>{A.isMesh&&(A.castShadow=!0)}),this.group.add(L)}for(let p=0;p<9;p++){const u=Math.random()*Math.PI*2,b=It.r+1.6+Math.random()*1.6,M=eg();M.position.set(It.x+Math.cos(u)*b,0,It.z+Math.sin(u)*b),M.rotation.y=Math.random()*Math.PI,M.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),this.group.add(M)}for(let p=0;p<9;p++){const u=ng();u.position.set((Math.random()-.5)*90,4.5+Math.random()*3,(Math.random()-.5)*90);const b=1+Math.random()*1.4;u.scale.setScalar(b),this.clouds.push(u),this.group.add(u)}}scatterGrass(){const e=new ra(.1,.62,4);e.translate(0,.31,0);const n=hg();this.grassMat=n;const i=new za(e,n,2600);this.grassInst=i,this.baseGrassCount=2600;const a=new Kt,r=new zi,o=new tn,l=new bt;let c=0,h=0;for(;c<2600&&h<2600*4;){h++;const d=Math.random()*Math.PI*2,f=Math.sqrt(Math.random())*(Ve+6),m=Math.cos(d)*f,g=Math.sin(d)*f;if(Math.hypot(m-It.x,g-It.z)<It.r+1)continue;o.set((Math.random()-.5)*.35,Math.random()*Math.PI,(Math.random()-.5)*.35),r.setFromEuler(o);const v=.7+Math.random()*1;a.compose(new T(m,0,g),r,new T(v,v*(.8+Math.random()*.6),v)),i.setMatrixAt(c,a);const p=.78+Math.random()*.5;Math.random()<.12?l.setRGB(.45*p,.66*p,.22*p):l.setRGB(.33*p,.64*p,.24*p),i.setColorAt(c,l),c++}i.count=c,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),this.group.add(i)}scatterFlowers(){const e=new ls(.14,0);e.translate(0,.22,0);const n=new je({color:16777215,flatShading:!0}),i=new za(e,n,120);this.flowerInst=i,this.baseFlowerCount=120;const a=new Kt,r=new bt,o=[16769126,16748467,16777215,11771391,16755550],l=[];let c=0,h=0;for(;c<120&&h<120*4;){h++;const d=Math.random()*Math.PI*2,f=Math.sqrt(Math.random())*Ve,m=Math.cos(d)*f,g=Math.sin(d)*f;Math.hypot(m-It.x,g-It.z)<It.r+1||(a.makeTranslation(m,0,g),i.setMatrixAt(c,a),r.set(o[Math.floor(Math.random()*o.length)]),i.setColorAt(c,r),l.push({x:m,z:g}),c++)}if(i.count=c,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),this.group.add(i),l.length){const d=new ei(.02,.02,.22,5);d.translate(0,.11,0);const f=new za(d,new je({color:5152319,flatShading:!0}),l.length);l.forEach((m,g)=>f.setMatrixAt(g,new Kt().makeTranslation(m.x,0,m.z))),f.instanceMatrix.needsUpdate=!0,this.group.add(f)}}setQuality(t){const e=[1,.85,.6,.4][Math.min(3,t)];this.grassInst&&(this.grassInst.count=Math.max(1,Math.floor(this.baseGrassCount*e))),this.flowerInst&&(this.flowerInst.count=Math.max(1,Math.floor(this.baseFlowerCount*e))),this.clouds.forEach((n,i)=>{n.visible=t<2||i%2===0}),this.sun&&(this.sun.castShadow=t===0)}spawnFireflies(){this.fireflyPos=new Float32Array(42*3);for(let a=0;a<42;a++){const r=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*(Ve-4);this.fireflyData.push({x:Math.cos(r)*o,z:Math.sin(r)*o,phase:Math.random()*Math.PI*2}),this.fireflyPos[a*3+1]=.6}const e=new ye;e.setAttribute("position",new xe(this.fireflyPos,3));const n=new pc({size:.5,color:16769674,transparent:!0,opacity:.2,blending:Qe,depthWrite:!1,sizeAttenuation:!0}),i=new mc(e,n);i.frustumCulled=!1,i.renderOrder=9,this.fireflies=i,this.group.add(i)}tmpColor=new bt;updateDayNight(t){this.dayT=(this.dayT+t/120)%1;const n=this.dayT*Math.PI*2,i=Math.sin(n),a=Math.max(0,Math.min(1,(i+.15)/.5));this.sun&&(this.sun.position.set(Math.cos(n)*60,Math.max(25,i*55+10),25),this.sun.intensity=.5+a*1.4,this.tmpColor.setHex(16773848),i<.45&&a>.05&&this.tmpColor.lerp(new bt(16757370),1-a*.5),a<=.05&&this.tmpColor.setHex(10336511),this.sun.color.copy(this.tmpColor)),this.hemi&&(this.hemi.intensity=.8+a*.35,this.hemi.color.setHex(13626111).lerp(new bt(9414856),1-a),this.hemi.groundColor.setHex(6197066).lerp(new bt(2767394),1-a)),this.skyUniforms&&(this.skyUniforms.uTop.value.setHex(6142438).lerp(new bt(1847117),1-a),this.skyUniforms.uMid.value.setHex(10475496).lerp(new bt(2901088),1-a),this.skyUniforms.uBot.value.setHex(14217972).lerp(new bt(2373706),1-a));const r=this.group.parent;return r?.fog&&r.fog.color.setHex(10475496).lerp(new bt(1845823),1-a),a}update(t){this.time+=t;const e=this.updateDayNight(t);if(this.fireflies&&this.fireflyPos){const n=this.fireflies.material;n.opacity=.08+(1-e)*.75,this.fireflyData.forEach((i,a)=>{this.fireflyPos[a*3]=i.x+Math.sin(this.time*.35+i.phase)*1.4,this.fireflyPos[a*3+1]=.6+Math.sin(this.time*.7+i.phase*1.7)*.4+.4,this.fireflyPos[a*3+2]=i.z+Math.cos(this.time*.3+i.phase)*1.4}),this.fireflies.geometry.getAttribute("position").needsUpdate=!0}for(const n of this.clouds)n.position.x+=t*1.2,n.position.x>55&&(n.position.x=-55);if(this.grassMat){const n=this.grassMat.userData.windUniforms;n?.uTime&&(n.uTime.value=this.time)}this.water&&this.water.material.emissive.setRGB(.04+Math.sin(this.time*1.3)*.02,.18+Math.sin(this.time*1.7)*.03,.24+Math.sin(this.time*1.1)*.03),this.waterGlow&&(this.waterGlow.material.opacity=.28+Math.sin(this.time*2.4)*.14,this.waterGlow.scale.setScalar(1+Math.sin(this.time*2.4)*.02));for(const n of this.healPluses){n.t+=t;const i=n.t/n.life;if(i>=1){n.t=0,n.life=2.6+Math.random()*1.2;const r=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*(It.r-1);n.x=It.x+Math.cos(r)*o,n.z=It.z+Math.sin(r)*o,n.drift=(Math.random()-.5)*.4}const a=i<.2?i/.2:i>.7?(1-i)/.3:1;n.s.material.opacity=a*.85,n.s.position.set(n.x+n.drift*i,.4+i*2.2,n.z),n.s.scale.setScalar(.55+a*.35)}}}function mg(){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");e.fillStyle="#77b34d",e.fillRect(0,0,512,512);for(let i=0;i<260;i++){const a=Math.random()*512,r=Math.random()*512,o=14+Math.random()*42,l=Math.random()<.35,c=e.createRadialGradient(a,r,0,a,r,o);c.addColorStop(0,l?"rgba(140,180,80,0.20)":"rgba(90,150,60,0.20)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.beginPath(),e.arc(a,r,o,0,Math.PI*2),e.fill()}for(let i=0;i<900;i++)e.fillStyle=Math.random()<.5?"rgba(60,120,40,0.12)":"rgba(170,210,110,0.10)",e.fillRect(Math.random()*512,Math.random()*512,2,2);const n=new os(t);return n.colorSpace=Re,n}function gg(s,t,e){let n=(t-s)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),s+n*e}const _g={maxHp:100,speed:9.5,dashCooldown:2,dashDuration:.22,dashDamage:30,dashRange:1,magnetRadius:3.2,auraRadius:4.2,auraDamage:12,auraCooldown:1.15,fruitValue:1,contactInvuln:.6,regenRate:0,thorns:0,secondWind:!1,auraStun:0,luckyChance:0,melonLove:!1,zenMaestro:!1,pawVortex:!1,totemBreaker:!1,sharpEye:!1};class Tl{rig;stats;hp;pos=new T(0,0,0);vel=new T;yaw=0;radius=1.15;bar;dashTimer=0;dashCdTimer=0;invulnTimer=0;dashDir=new T(0,0,1);slippery=!1;secondWindUsed=!1;secondWindTriggered=!1;damageReduce=0;walkPhase=0;squash=0;blinkTimer=2+Math.random()*3;blinkT=0;time=0;bus;constructor(t,e="classic",n){this.bus=t,this.rig=Hm(e),this.rig.group.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),this.stats=n??{..._g},this.hp=this.stats.maxHp,this.bar=Jr(1.7,.26,2.75,"capy"),this.bar.set(1),this.rig.group.add(this.bar.group)}updateBar(){this.bar.set(this.hp/this.stats.maxHp)}get dashing(){return this.dashTimer>0}get invulnerable(){return this.invulnTimer>0||this.dashTimer>0}get dashCooldownFraction(){return Math.max(0,this.dashCdTimer/this.stats.dashCooldown)}tryDash(t){if(this.dashCdTimer>0||this.dashTimer>0)return!1;this.dashTimer=this.stats.dashDuration,this.dashCdTimer=this.stats.dashCooldown;const e=new T(t.x,0,t.y);return this.dashDir.copy(e.lengthSq()>.01?e.normalize():this.lastFlatDir()),this.squash=-.55,this.bus.emit("capybara:dash",this.pos,this.dashDir),!0}lastFlatDir(){const t=new T(this.vel.x,0,this.vel.z);return t.lengthSq()>.01?t.normalize():new T(0,0,1)}takeHit(t,e){return this.invulnerable?!1:(t*=1-this.damageReduce,this.stats.secondWind&&!this.secondWindUsed&&this.hp-t<=0?(this.secondWindUsed=!0,this.secondWindTriggered=!0,this.hp=30,this.invulnTimer=1,this.squash=1,this.bus.emit("capybara:secondWind",this.pos,0),!0):(this.hp=Math.max(0,this.hp-t),this.invulnTimer=this.stats.contactInvuln,this.squash=.8,e&&this.vel.addScaledVector(e,9),this.bus.emit("capybara:hurt",this.pos,t),!0))}heal(t){this.hp=Math.min(this.stats.maxHp,this.hp+t)}update(t,e,n){this.time+=t;const i=this.stats;this.dashTimer=Math.max(0,this.dashTimer-t),this.dashCdTimer=Math.max(0,this.dashCdTimer-t),this.invulnTimer=Math.max(0,this.invulnTimer-t);const a=i.speed*(this.dashing?3.1*i.dashRange:1);let r,o;this.dashing?(r=this.dashDir.x*a,o=this.dashDir.z*a):(r=e.x*a,o=e.y*a);const l=this.slippery?1-Math.pow(.02,t):1-Math.pow(5e-7,t);this.vel.x+=(r-this.vel.x)*l,this.vel.z+=(o-this.vel.z)*l,this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t;const c=Math.hypot(this.pos.x,this.pos.z),h=Ve-1.4;if(c>h){const M=h/c;this.pos.x*=M,this.pos.z*=M}this.rig.group.position.set(this.pos.x,0,this.pos.z),n&&n.copy(this.pos);const d=Math.hypot(this.vel.x,this.vel.z);if(d>.6){const M=Math.atan2(this.vel.x,this.vel.z);this.yaw=gg(this.yaw,M,Math.min(1,t*9))}this.rig.group.rotation.y=this.yaw,this.bar.group.rotation.y=-this.yaw,this.squash+=(0-this.squash)*Math.min(1,t*7);const f=this.squash,m=1+Math.sin(this.time*2.1)*.015;this.rig.body.scale.set(1.05*(1+f*.16),.78*(1-f*.26)*m,1.42*(1+f*.1));const g=Math.min(1,d/i.speed);this.walkPhase+=d*t*1.9;const v=Math.sin(this.walkPhase)*.65*g,p=this.rig.legs.map(M=>M.pivot);for(let M=0;M<4;M++){const x=M%2===0?1:-1;p[M]&&(p[M].rotation.x=v*x*(M<2?1:-1)*-1)}const u=Math.abs(Math.sin(this.walkPhase))*.09*g;this.rig.group.position.y=u;const b=Math.min(.16,d*.012)+(this.dashing?.14:0);if(this.rig.group.rotation.x+=(b-this.rig.group.rotation.x)*Math.min(1,t*8),this.rig.headGroup.rotation.y=Math.sin(this.time*.7)*.08,this.rig.headGroup.rotation.x=Math.sin(this.walkPhase*2)*.04*g,this.blinkTimer-=t,this.blinkTimer<=0&&(this.blinkTimer=2.2+Math.random()*3.4,this.blinkT=.14),this.blinkT>0){this.blinkT-=t;for(const M of this.rig.eyes)M.scale.y=.012}else for(const M of this.rig.eyes)M.scale.y=.075;this.invulnTimer>0&&!this.dashing?this.rig.group.visible=Math.floor(this.time*14)%2===0:this.rig.group.visible=!0}dispose(t){t.remove(this.rig.group)}get dashReadiness(){return 1-Math.max(0,Math.min(1,this.dashCdTimer/this.stats.dashCooldown))}}const vg={goose:{hp:26,speed:5,radius:.85,damage:10,xp:2,score:15},mosquito:{hp:9,speed:6.4,radius:.5,damage:5,xp:1,score:8},croc:{hp:380,speed:3.4,radius:2.2,damage:26,xp:30,score:400},snapper:{hp:70,speed:3,radius:1.05,damage:16,xp:4,score:30},wasp:{hp:12,speed:7.6,radius:.5,damage:18,xp:2,score:18},leech:{hp:34,speed:4.2,radius:.75,damage:8,xp:3,score:22},duck:{hp:20,speed:4.6,radius:.8,damage:8,xp:2,score:16},hedgehog:{hp:60,speed:3.6,radius:.95,damage:14,xp:4,score:26}},xg=2,Al=15,yg=3.2,Mg=2.8,Sg=13,wg=2.4,bg=12,Cl=4.5,Eg=2.2;class Tg{type;rig;stats;hp=0;pos=new T;vel=new T;kb=new T;alive=!1;attackCd=0;wobblePhase=Math.random()*Math.PI*2;yaw=0;crocState="chase";crocTimer=0;lungeDir=new T(0,0,1);lungeHit=!1;onLungeStart=null;onTelegraphStart=null;shootCd=1.5+Math.random()*2;onShoot=null;stunTimer=0;slowMul=1;hedgeState="walk";hedgeTimer=0;orbitDir=Math.random()<.5?1:-1;bar;barHeight;get lunging(){return this.type==="croc"&&this.crocState==="lunge"}flashMats=[];flashT=0;squash=0;time=0;hpScale=1;constructor(t){this.type=t,this.rig=t==="goose"?Vm():t==="mosquito"?qm():t==="croc"?Xm():t==="snapper"?$m():t==="wasp"?Ym():t==="leech"?Km():t==="duck"?Gm():Wm(),this.stats={...vg[t]},this.rig.group.visible=!1,this.collectMaterials();const e=t==="croc",n={goose:1.5,mosquito:1,croc:3.4,snapper:1.6,wasp:1,leech:1.3,duck:1.4,hedgehog:1.5},i={mosquito:2,goose:2.3,croc:3.4,snapper:2,wasp:1.7,leech:1.9,duck:2.2,hedgehog:1.8};this.barHeight=i[t],this.bar=Jr(e?3.4:n[t],e?.34:.22,this.barHeight,e?"boss":"enemy"),this.bar.group.visible=!1,this.rig.group.add(this.bar.group)}snapState="walk";snapTimer=0;chargeDir=new T(0,0,1);isMini=!1;onSplit=null;onExplode=null;onDrain=null;get hpFraction(){return this.stats.hp*this.hpScale>0?this.hp/(this.stats.hp*this.hpScale):0}get maxHp(){return this.stats.hp*this.hpScale}collectMaterials(){this.rig.group.traverse(t=>{const e=t;if(e.isMesh){const n=e.material;n&&n.emissive&&this.flashMats.push({m:n,base:n.emissive.clone()})}})}spawn(t,e=1,n=1,i=!1,a=!1){this.hpScale=e,this.isMini=a;const r=a?.55:1;this.hp=this.stats.hp*e*(a?.5:1),this.alive=!0,this.pos.copy(t),this.pos.y=this.type==="mosquito"||this.type==="wasp"?1.3+Math.random()*.5:0,this.vel.set(0,0,0),this.kb.set(0,0,0),this.attackCd=.5,this.stunTimer=0,this.slowMul=1,this.crocState="chase",this.crocTimer=1+Math.random(),this.lungeHit=!1,this.flashT=0,this.squash=0,this.shootCd=1.2+Math.random()*2.2,this.ranged=i,this.snapState="walk",this.hedgeState="walk",this.hedgeTimer=0,this.snapTimer=1+Math.random()*1.5,this.rig.group.visible=!0,this.rig.group.position.copy(this.pos),this.rig.group.rotation.set(0,0,0),this.rig.group.scale.setScalar(r),this.baseScale=r,this.speedScale=n,this.bar.set(this.hpFraction),this.bar.group.visible=!0}ranged=!1;baseScale=1;speedScale=1;despawn(){this.alive=!1,this.rig.group.visible=!1,this.bar.group.visible=!1,this.onShoot=null,this.onLungeStart=null,this.onTelegraphStart=null}get isBoss(){return this.type==="croc"}takeDamage(t,e,n=6,i){if(!this.alive)return!1;let a=t;if(this.type==="hedgehog"&&this.hedgeState==="curl"&&(a=t*.1),this.type==="snapper"&&i&&i.lengthSq()>.001&&new T(Math.sin(this.yaw),0,Math.cos(this.yaw)).dot(i.clone().setY(0).normalize())>.35&&(a=t*.35),this.hp-=a,this.flashT=.12,this.squash=this.isBoss?.25:.7,e){const r=this.isBoss||this.type==="snapper"?n*.25:n;this.kb.addScaledVector(e,r)}return this.type==="croc"&&this.crocState==="lunge"&&this.hp<this.stats.hp*this.hpScale*.5&&(this.crocState="recover",this.crocTimer=.8),this.bar.set(this.hpFraction),this.hp<=0}update(t,e,n,i){if(!this.alive)return;this.time+=t,this.attackCd=Math.max(0,this.attackCd-t);const a=new T().subVectors(e,this.pos);a.y=0;const r=a.length();r>.001&&a.divideScalar(r);let o=new T;const l=this.stunTimer>0;if(l&&(this.stunTimer-=t),!l)if(this.type==="croc")o.copy(this.updateCroc(t,a,r));else if(this.type==="snapper")o.copy(this.updateSnapper(t,a,r));else if(this.type==="wasp")o.copy(this.updateWasp(t,a,r));else if(this.type==="leech")o.copy(this.updateLeech(t,a,r));else if(this.type==="hedgehog")if(this.hedgeState==="curl")this.hedgeTimer-=t,this.hedgeTimer<=0&&r>Cl+1&&this.uncurl();else{const d=this.stats.speed*this.speedScale*this.slowMul;o.addScaledVector(a,1),o.lengthSq()>.001&&o.normalize().multiplyScalar(d),r<Cl&&this.curlUp()}else if(this.type==="duck")o.copy(this.updateDuck(t,a,r));else{const d=this.stats.speed*this.speedScale*this.slowMul;this.wobblePhase+=t*(this.type==="mosquito"?9:5);const f=this.type==="mosquito"?.9:.35,m=new T(-a.z,0,a.x);o.addScaledVector(a,1).addScaledVector(m,Math.sin(this.wobblePhase)*f),o.lengthSq()>.001&&o.normalize().multiplyScalar(d),this.type==="mosquito"&&(this.pos.y=1.2+Math.sin(this.time*6+this.wobblePhase)*.25)}this.pos.x+=(o.x+i.x)*t,this.pos.z+=(o.z+i.z)*t,this.pos.addScaledVector(this.kb,t),this.kb.multiplyScalar(Math.max(0,1-7*t));const c=Math.hypot(this.pos.x,this.pos.z),h=Ve+6;if(c>h&&(this.pos.x*=h/c,this.pos.z*=h/c),this.rig.group.position.copy(this.pos),!l&&this.ranged&&(this.type==="goose"||this.type==="duck")){this.shootCd-=t;const d=this.type==="duck",f=d?bg:Sg,m=d?wg:Mg;if(this.shootCd<=0&&r>4&&r<f){this.shootCd=m*(.75+Math.random()*.5);const g=a.clone();this.onShoot?.(this.pos.clone().setY(d?1:1.3),g)}}if(!l&&this.type==="leech"&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+2.5*t),this.bar.set(this.hpFraction)),this.type==="wasp"&&(this.pos.y=1.5+Math.sin(this.time*8+this.wobblePhase)*.2),r>.5){let f=(Math.atan2(a.x,a.z)-this.yaw)%(Math.PI*2);f>Math.PI&&(f-=Math.PI*2),f<-Math.PI&&(f+=Math.PI*2),this.yaw+=f*Math.min(1,t*6),this.rig.group.rotation.y=this.yaw}this.bar.group.rotation.y=-this.rig.group.rotation.y,this.animate(t,o),this.updateFlash(t)}updateCroc(t,e,n){const i=this.stats.speed*this.speedScale;switch(this.crocState){case"chase":return this.crocTimer-=t,n<14&&this.crocTimer<=0?(this.crocState="telegraph",this.crocTimer=.95,this.onTelegraphStart?.(this.pos),new T):e.clone().multiplyScalar(i);case"telegraph":return this.crocTimer-=t,this.yaw=Math.atan2(e.x,e.z),this.crocTimer<=0&&(this.crocState="lunge",this.crocTimer=.5,this.lungeHit=!1,this.lungeDir.copy(e),this.onLungeStart?.(this.pos,this.lungeDir)),new T;case"lunge":return this.crocTimer-=t,this.crocTimer<=0?(this.crocState="recover",this.crocTimer=1.1+Math.random()*.7,new T):this.lungeDir.clone().multiplyScalar(i*4.2);case"recover":return this.crocTimer-=t,this.crocTimer<=0&&(this.crocState="chase",this.crocTimer=1.4+Math.random()*1),new T;case"stunned":return this.crocTimer-=t,this.crocTimer<=0&&(this.crocState="chase",this.crocTimer=.8),new T}}updateSnapper(t,e,n){const i=this.stats.speed*this.speedScale;switch(this.snapState){case"walk":return this.snapTimer-=t,n<12&&this.snapTimer<=0&&(this.snapState="wind",this.snapTimer=.7,this.chargeDir.copy(e),this.onTelegraphStart?.(this.pos)),e.clone().multiplyScalar(i);case"wind":return this.snapTimer-=t,this.yaw=Math.atan2(this.chargeDir.x,this.chargeDir.z),this.snapTimer<=0&&(this.snapState="charge",this.snapTimer=.75),new T;case"charge":return this.snapTimer-=t,this.snapTimer<=0?(this.snapState="cool",this.snapTimer=1.2+Math.random()*.8,new T):this.chargeDir.clone().multiplyScalar(i*4.6);case"cool":return this.snapTimer-=t,this.snapTimer<=0&&(this.snapState="walk",this.snapTimer=1.5+Math.random()),e.clone().multiplyScalar(i*.4)}return new T}updateWasp(t,e,n){const i=this.stats.speed*this.speedScale;if(this.wobblePhase+=t*11,this.snapState==="dive"){this.snapTimer-=t;const o=Math.hypot(this.pos.x,this.pos.z)>Ve+1;if(this.snapTimer<=0||o)this.snapState="walk",this.snapTimer=1.4+Math.random();else return this.chargeDir.clone().multiplyScalar(i*1.35)}this.snapTimer-=t;const r=new T(-e.z,0,e.x).multiplyScalar(Math.sin(this.wobblePhase)*.8).add(e);return r.lengthSq()>.001&&r.normalize(),this.snapTimer<=0&&n<11&&(this.snapState="dive",this.chargeDir.copy(e),this.snapTimer=2.2,this.onTelegraphStart?.(this.pos)),r.multiplyScalar(i)}updateLeech(t,e,n){const i=this.stats.speed*this.speedScale*(this.isMini?1.25:1);this.wobblePhase+=t*6;const a=new T(-e.z,0,e.x),r=e.clone().addScaledVector(a,Math.sin(this.wobblePhase)*.4);return r.lengthSq()>.001&&r.normalize().multiplyScalar(i),r}curlUp(){this.hedgeState!=="curl"&&(this.hedgeState="curl",this.hedgeTimer=Eg)}uncurl(){this.hedgeState="walk"}updateDuck(t,e,n){Math.random()<t*.3&&(this.orbitDir*=-1);const i=this.stats.speed*this.speedScale*this.slowMul,a=new T(-e.z*this.orbitDir,0,e.x*this.orbitDir),r=new T;return n>9?r.addScaledVector(e,1):n<6&&r.addScaledVector(e,-1),r.addScaledVector(a,.9),r.lengthSq()>.001&&r.normalize().multiplyScalar(i),r}animate(t,e){const n=this.rig.anim.parts,i=e.length();this.squash+=(0-this.squash)*Math.min(1,t*9);const a=this.squash;if(this.rig.anim.kind==="goose"){this.rig.group.rotation.z=Math.sin(this.time*9)*.09*Math.min(1,i/4);const r=Math.sin(this.time*(6+i))*.35*Math.min(1,i/3);n.wingL.rotation.z=.2+r,n.wingR.rotation.z=-.2-r,this.rig.group.scale.set(1+a*.2,1-a*.3,1+a*.12)}else if(this.rig.anim.kind==="mosquito")n.wingL.rotation.z=Math.sin(this.time*60)*.9,n.wingR.rotation.z=-Math.sin(this.time*60)*.9,this.rig.group.scale.set(1+a*.25,1-a*.3,1);else if(this.rig.anim.kind==="snapper"){const r=this.snapState==="wind"?Math.sin(this.time*30)*.06:0,o=this.snapState==="charge"?.18:0;this.rig.group.rotation.x+=(o-this.rig.group.rotation.x)*Math.min(1,t*10);const l=this.baseScale;this.rig.group.scale.set(l*(1+a*.15+r),l*(1-a*.2),l*(1+a*.1))}else if(this.rig.anim.kind==="wasp"){const r=this.snapState==="dive"?.3:1;n.wingL.rotation.z=Math.sin(this.time*80)*.9*r,n.wingR.rotation.z=-Math.sin(this.time*80)*.9*r;const o=this.baseScale,l=this.snapState==="dive"?.35:0;this.rig.group.scale.set(o*(1-l*.3+a*.2),o*(1+l+a*.2),o*(1+l*.6))}else if(this.rig.anim.kind==="leech"){const r=1+Math.sin(this.time*5)*.08,o=this.baseScale;this.rig.group.scale.set(o*r*(1+a*.2),o*(2-r)*(1-a*.25),o*r)}else if(this.rig.anim.kind==="hedgehog"){const r=this.baseScale;if(this.hedgeState==="curl"){n.head.visible=!1,n.spikes.position.y=-.1;const o=Math.sin(this.time*26)*.03;this.rig.group.scale.set(r*(1.08+o),r*.72,r*(1.08+o))}else n.head.visible=!0,n.spikes.position.y=0,this.rig.group.rotation.z=Math.sin(this.time*10)*.07*Math.min(1,i/4),this.rig.group.scale.set(r*(1+a*.15),r*(1-a*.2),r*(1+a*.1))}else if(this.rig.anim.kind==="duck"){this.rig.group.rotation.z=Math.sin(this.time*8)*.1*Math.min(1,i/4);const r=Math.sin(this.time*(5+i))*.3*Math.min(1,i/3);n.wingL.rotation.z=.2+r,n.wingR.rotation.z=-.2-r,this.rig.group.scale.set(1+a*.2,1-a*.3,1+a*.12)}else{const r=this.crocState==="telegraph"?.55:this.crocState==="lunge"?.75:.06,o=n.jaw;o.position.y+=(.48-r*.35-o.position.y)*Math.min(1,t*10),o.rotation.x+=(r*.5-o.rotation.x)*Math.min(1,t*10);const l=Math.sin(this.time*(this.crocState==="lunge"?14:5))*.12;n.tail1.rotation.y=l,n.tail2.rotation.y=l*1.6,n.tail3.rotation.y=l*2.2;const c=this.crocState==="telegraph"?Math.sin(this.time*22)*.04:0;this.rig.group.scale.set(1+a*.15,1-a*.2+c,1+a*.1);const h=Math.sin(this.time*6)*.5*Math.min(1,i/3);this.rig.group.traverse(d=>{const f=d.pivot;f&&(f.rotation.x=h*(f.position.z>0?1:-1))})}}updateFlash(t){if(this.flashT>0){this.flashT-=t;const e=Math.max(0,this.flashT/.12);for(const n of this.flashMats)n.m.emissive.setRGB(n.base.r+(1-n.base.r)*e,n.base.g+(1-n.base.g)*e,n.base.b+(1-n.base.b)*e)}else for(const e of this.flashMats)e.m.emissive.copy(e.base)}dispose(){}}const Ag={orange:{value:1,heal:2,harmony:8},melon:{value:5,heal:7,harmony:26},xp:{value:1,heal:0,harmony:0}};class Cg{kind;group;pos=new T;alive=!1;def;magnetized=!1;spin=Math.random()*Math.PI*2;popT=0;baseY;constructor(t){if(this.kind=t,this.def=Ag[t],this.group=t==="orange"?jm():t==="melon"?Zm():Jm(),t!=="xp"){const e=We(t==="melon"?.55:.4);this.group.add(e)}this.baseY=t==="xp"?.55:t==="melon"?.5:.42,this.group.visible=!1}spawn(t,e=!0){this.alive=!0,this.magnetized=!1,this.pos.copy(t),this.pos.y=this.baseY,this.popT=e?.35:0,this.group.visible=!0,this.group.position.copy(this.pos),this.group.scale.setScalar(e?.01:1)}despawn(){this.alive=!1,this.group.visible=!1}update(t,e,n,i,a){if(!this.alive)return!1;this.spin+=t*3;const r=new T().subVectors(e,this.pos),o=r.length();if(!this.magnetized&&o<n&&(this.magnetized=!0),this.magnetized){const l=a*(1+(n-Math.min(o,n))/n*1.5);this.pos.addScaledVector(r.normalize(),Math.min(l*t,o))}else this.pos.y=this.baseY+Math.sin(this.spin*1.4)*.12;if(this.popT>0){this.popT-=t;const l=1-Math.max(0,this.popT)/.35,c=l<.7?l/.7*1.25:1.25-(l-.7)/.3*.25;this.group.scale.setScalar(Math.max(.01,c))}return this.group.position.copy(this.pos),this.group.rotation.y=this.spin,o<i}}const Rl={hp:110,maxHp:110,radius:1.15,shotDamage:12,fireCooldown:2.2,range:20,score:80,xp:8};class Rg{rig;bar;state;pos=new T;alive=!1;hp=0;pulseTimer=0;time=Math.random()*10;flashT=0;flashMats=[];crystalBaseY=3;onFire=null;onBroken=null;constructor(){this.rig=rg(),this.state={...Rl},this.bar=Jr(2,.26,4.1,"enemy"),this.bar.group.visible=!1,this.rig.group.add(this.bar.group),this.rig.group.visible=!1,this.rig.group.traverse(t=>{const e=t;if(e.isMesh){const n=e.material;n&&n.emissive&&this.flashMats.push({m:n,base:n.emissive.clone()})}})}get hpFraction(){return this.state.maxHp>0?this.hp/this.state.maxHp:0}spawn(t,e=1){this.alive=!0,this.pos.copy(t),this.state.maxHp=Math.round(Rl.maxHp*e),this.state.hp=this.state.maxHp,this.hp=this.state.hp,this.pulseTimer=.8+Math.random()*.8,this.flashT=0,this.rig.group.visible=!0,this.rig.group.position.copy(this.pos),this.rig.group.rotation.y=Math.random()*Math.PI*2,this.bar.group.rotation.y=-this.rig.group.rotation.y,this.bar.set(1),this.bar.group.visible=!0}despawn(){this.alive=!1,this.rig.group.visible=!1,this.bar.group.visible=!1,this.onFire=null,this.onBroken=null}takeDamage(t){return this.alive?(this.hp-=t,this.flashT=.12,this.bar.set(this.hpFraction),this.hp<=0?(this.alive=!1,!0):!1):!1}update(t){if(this.alive)if(this.time+=t,this.rig.crystal.position.y=this.crystalBaseY+Math.sin(this.time*2.2)*.14,this.rig.crystal.rotation.y+=t*1.6,this.rig.ring.rotation.z+=t*.9,this.rig.ring.material.opacity=.4+Math.sin(this.time*3)*.18,this.flashT>0){this.flashT-=t;const e=Math.max(0,this.flashT/.12);for(const n of this.flashMats)n.m.emissive.setRGB(n.base.r+(1-n.base.r)*e,n.base.g+(1-n.base.g)*e,n.base.b+(1-n.base.b)*e)}else for(const e of this.flashMats)e.m.emissive.copy(e.base)}}const Pg=26;class Lg{layer;pool=[];v=new T;constructor(){this.layer=document.getElementById("float-layer");for(let t=0;t<Pg;t++){const e=document.createElement("div");e.className="float-text",e.style.display="none",this.layer.appendChild(e),this.pool.push({el:e,world:new T,age:0,ttl:1,active:!1,drift:0})}}spawn(t,e,n="#ffd76e",i=1){let a=this.pool.find(r=>!r.active);a||(a=this.pool.reduce((r,o)=>r.age>o.age?r:o)),a.active=!0,a.age=0,a.ttl=.95,a.world.copy(t),a.world.y+=1.2,a.drift=(Math.random()-.5)*30,a.el.textContent=e,a.el.style.color=n,a.el.style.fontSize=`${Math.round(17*i)}px`,a.el.style.display="block",a.el.classList.remove("anim"),a.el.offsetWidth,a.el.classList.add("anim")}update(t,e,n,i){for(const a of this.pool){if(!a.active)continue;if(a.age+=i,a.age>=a.ttl){a.active=!1,a.el.style.display="none";continue}if(this.v.copy(a.world).project(t),this.v.z>1){a.el.style.display="none";continue}a.el.style.display="block";const r=(this.v.x*.5+.5)*e+a.drift*(a.age/a.ttl),o=(-this.v.y*.5+.5)*n;a.el.style.left=`${r}px`,a.el.style.top=`${o}px`}}clear(){for(const t of this.pool)t.active=!1,t.el.style.display="none"}}const Dg=`
  attribute float size;
  attribute float alpha;
  attribute vec3 customColor;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vAlpha = alpha;
    vColor = customColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * (240.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`,Ig=`
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.18, d) * vAlpha;
    gl_FragColor = vec4(vColor, a);
  }
`,Wn=1400;class Ug{points;geo;mat;pool=[];active=[];posArr;colArr;sizeArr;alphaArr;tmpColor=new bt;tmpColor2=new bt;constructor(t){this.geo=new ye,this.posArr=new Float32Array(Wn*3),this.colArr=new Float32Array(Wn*3),this.sizeArr=new Float32Array(Wn),this.alphaArr=new Float32Array(Wn),this.geo.setAttribute("position",new xe(this.posArr,3)),this.geo.setAttribute("customColor",new xe(this.colArr,3)),this.geo.setAttribute("size",new xe(this.sizeArr,1)),this.geo.setAttribute("alpha",new xe(this.alphaArr,1)),this.geo.setDrawRange(0,0),this.geo.boundingSphere=new ii(new T,1e4),this.mat=new cn({vertexShader:Dg,fragmentShader:Ig,transparent:!0,depthWrite:!1,blending:Qe}),this.points=new mc(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=10,t.add(this.points);for(let e=0;e<Wn;e++)this.pool.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,r:1,g:1,b:1,size:1,life:0,maxLife:1,gravity:0,drag:0})}burst(t,e={}){const n=e.count??12,i=e.speed??6,a=e.speedVar??i*.5,r=e.up??2,o=e.size??.5,l=e.sizeVar??o*.4,c=e.life??.6,h=e.lifeVar??c*.4,d=e.gravity??-9,f=e.drag??1.5,m=e.spread??.3;this.tmpColor.set(e.color??16766830);const g=e.color2!==void 0;g&&this.tmpColor2.set(e.color2);for(let v=0;v<n&&!(this.active.length>=Wn);v++){const p=this.pool.pop(),u=Math.random()*Math.PI*2,b=Math.acos(2*Math.random()-1),M=Math.sin(b)*Math.cos(u),x=Math.abs(Math.cos(b))*.8+.2,L=Math.sin(b)*Math.sin(u),A=i+(Math.random()-.5)*2*a;p.x=t.x+(Math.random()-.5)*m*2,p.y=Math.max(.15,t.y)+(Math.random()-.5)*m,p.z=t.z+(Math.random()-.5)*m*2,p.vx=M*A,p.vy=x*A*.7+r,p.vz=L*A;const C=g&&Math.random()<.5?this.tmpColor2:this.tmpColor;p.r=C.r,p.g=C.g,p.b=C.b,p.size=Math.max(.05,o+(Math.random()-.5)*2*l),p.maxLife=Math.max(.05,c+(Math.random()-.5)*2*h),p.life=p.maxLife,p.gravity=d,p.drag=f,this.active.push(p)}}burstDir(t,e,n={}){const i=n.count??10,a=n.speed??7;this.tmpColor.set(n.color??16777215);for(let r=0;r<i&&!(this.active.length>=Wn);r++){const o=this.pool.pop(),l=a*(.6+Math.random()*.7);o.x=t.x,o.y=Math.max(.2,t.y),o.z=t.z,o.vx=e.x*l+(Math.random()-.5)*3,o.vy=Math.abs(e.y)*l*.4+2+Math.random()*2,o.vz=e.z*l+(Math.random()-.5)*3,o.r=this.tmpColor.r,o.g=this.tmpColor.g,o.b=this.tmpColor.b,o.size=(n.size??.45)*(.7+Math.random()*.6),o.maxLife=(n.life??.5)*(.7+Math.random()*.6),o.life=o.maxLife,o.gravity=n.gravity??-12,o.drag=n.drag??2,this.active.push(o)}}update(t){if(t<=0)return;const e=this.active;for(let i=e.length-1;i>=0;i--){const a=e[i];if(a.life-=t,a.life<=0){e[i]=e[e.length-1],e.pop(),this.pool.push(a);continue}a.vy+=a.gravity*t;const r=Math.max(0,1-a.drag*t);a.vx*=r,a.vy*=r,a.vz*=r,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<.05&&a.vy<0&&(a.y=.05,a.vy*=-.3,a.vx*=.7,a.vz*=.7)}const n=e.length;for(let i=0;i<n;i++){const a=e[i],r=a.life/a.maxLife;this.posArr[i*3]=a.x,this.posArr[i*3+1]=a.y,this.posArr[i*3+2]=a.z,this.colArr[i*3]=a.r,this.colArr[i*3+1]=a.g,this.colArr[i*3+2]=a.b,this.sizeArr[i]=a.size*(.5+.5*r),this.alphaArr[i]=Math.min(1,r*2.2)}this.geo.setDrawRange(0,n),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.customColor.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0,this.geo.attributes.alpha.needsUpdate=!0}clear(){for(;this.active.length;)this.pool.push(this.active.pop());this.geo.setDrawRange(0,0)}}class Ng{layer;flashEl;vignetteEl;vignetteTimeout=null;constructor(){this.layer=document.getElementById("fx-layer"),this.flashEl=document.createElement("div"),this.flashEl.className="fx-flash",this.flashEl.style.background="#fff",this.layer.appendChild(this.flashEl),this.vignetteEl=document.createElement("div"),this.vignetteEl.className="fx-vignette",this.layer.appendChild(this.vignetteEl)}flash(t="#ffffff",e=.55,n=220){this.flashEl.style.background=t,this.flashEl.style.transition="none",this.flashEl.style.opacity=String(e),requestAnimationFrame(()=>{this.flashEl.style.transition=`opacity ${n}ms ease-out`,this.flashEl.style.opacity="0"})}damageVignette(t=1){this.vignetteEl.style.opacity=String(Math.min(1,t)),this.vignetteTimeout&&clearTimeout(this.vignetteTimeout),this.vignetteTimeout=setTimeout(()=>{this.vignetteEl.style.opacity="0"},140)}clear(){this.flashEl.style.opacity="0",this.vignetteEl.style.opacity="0"}}const Qr={version:1,bestScore:0,bestTime:0,bestWave:0,oranges:0,runs:0,ownedSkins:["classic"],seenHints:[],equippedSkin:"classic",ownedPerks:[],ownedSkills:[],dailyBest:{},dailyStreak:0,lastDailyKey:"",settings:{lang:"ru",sfx:!0,music:!0,haptics:!0}},kg=520;class xc{isTelegram;_rotated=!1;_side="right";_compact=!1;listeners=[];sideCandidate=null;sideCandidateSince=0;permissionRequested=!1;constructor(t){this.isTelegram=t,this.bind(),this.sync()}get rotated(){return this._rotated}get side(){return this._side}get angle(){return this._side==="left"?90:-90}get compact(){return this._compact}logicalSize(){return this._rotated?{width:window.innerHeight,height:window.innerWidth}:{width:window.innerWidth,height:window.innerHeight}}onChange(t){this.listeners.push(t)}setTelegram(t){t!==this.isTelegram&&(this.isTelegram=t,this.sync())}sync=()=>{const t=window.innerWidth,e=window.innerHeight,n=e>t,i=this.isTelegram&&n,a=i?e:t,r=i?t:e,o=a>r&&r<=kg,l=i!==this._rotated||o!==this._compact;this._rotated=i,this._compact=o,document.body.classList.toggle("rotated",i),document.body.classList.toggle("landscape-compact",o),this.applyGeometry(),l&&this.emit()};applyGeometry(){const t=document.getElementById("app");if(!t)return;const e=document.getElementById("ui-root"),n=window.innerWidth,i=window.innerHeight;this._rotated?(t.style.width=`${i}px`,t.style.height=`${n}px`,t.style.transformOrigin="0 0",this._side==="left"?t.style.transform=`translate(${n}px, 0px) rotate(90deg)`:t.style.transform=`translate(0px, ${i}px) rotate(-90deg)`,e&&(e.style.width=`${i}px`,e.style.height=`${n}px`)):(t.style.width="",t.style.height="",t.style.transform="",t.style.transformOrigin="",e&&(e.style.width="",e.style.height=""))}emit(){for(const t of this.listeners)t()}bind(){window.addEventListener("resize",this.sync),window.addEventListener("orientationchange",this.sync);try{screen.orientation?.addEventListener?.("change",this.sync)}catch{}window.addEventListener("deviceorientation",this.onDeviceOrientation,{passive:!0}),window.addEventListener("deviceorientationabsolute",this.onDeviceOrientation,{passive:!0}),window.addEventListener("pointerdown",this.requestSensorPermission,{capture:!0,passive:!0}),window.addEventListener("touchstart",this.requestSensorPermission,{capture:!0,passive:!0})}requestSensorPermission=()=>{if(!this.isTelegram||this.permissionRequested)return;this.permissionRequested=!0;const t=window.DeviceOrientationEvent;if(t&&typeof t.requestPermission=="function")try{Promise.resolve(t.requestPermission()).then(e=>{e==="granted"&&this.resetSensorState()}).catch(()=>{})}catch{}};resetSensorState(){this.sideCandidate=null,this.sideCandidateSince=0}onDeviceOrientation=t=>{if(!this.isTelegram)return;const e=t.gamma;if(e==null||!Number.isFinite(e))return;if(Math.abs(e)<40){this.resetSensorState();return}const n=e<0?"left":"right";if(n===this._side){this.resetSensorState();return}const i=performance.now();if(this.sideCandidate!==n){this.sideCandidate=n,this.sideCandidateSince=i;return}i-this.sideCandidateSince<120||(this.resetSensorState(),this._side=n,this._rotated&&(this.applyGeometry(),this.emit()))}}const Fg={loading:"Загружаем дзен…",title:"CAPYBARA",title2:"ZEN",subtitle:"Капибара не воюет с хаосом. Капибара его… не замечает. Собирай апельсины, излучай дзен и переживи волны крокодилов.",play:"ИГРАТЬ",settings:"Настройки",skins:"Капибара",best:"Рекорд: {score} · волна {wave}",best_none:"Рекордов пока нет",oranges:"🍊 {n}",addHome:"На главный экран",hud_wave:"ВОЛНА {n}",hud_wavename:"Волна {n}",phase_intro:"ЗНАКОМСТВО",phase_chill:"ПЕРЕДЫШКА",phase_warning:"ХАОС…",phase_wave:"ХАОС",phase_chase:"ПОГОНЯ!",hint_move:"WASD / стик — движение · Пробел / 💨 — дэш",hint_mobile:"Стик слева — движение · 💨 — рывок",banner_wave:"ХАОС ПРИБЛИЖАЕТСЯ",banner_chase:"ЯРОСТЬ ГРОМА",banner_croc_dead:"ГРОМ ПОВЕРЖЕН!",banner_zenburst:"ВСЕЛЕНСКИЙ ДЗЕН!",banner_wave_cleared:"ВОЛНА ОТБИТА",banner_secondwind:"💗 ВТОРОЙ ШАНС!",banner_event_swarm:"🦟 РОЕНИЕ!",banner_event_rain:"🌧️ ДОЖДЬ!",banner_event_festival:"🎪 ФЕСТИВАЛЬ!",banner_urgent:"⏳ НОВАЯ ВОЛНА НЕ ЖДЁТ!",max_aura:"🌀 Аура уже на максимуме — это 1.25× пруда",banner_grom_close:"ГРОМ БЛИЗКО…",banner_tower:"ДЗЕН-БАШНЯ ВОЗВЕДЕНА",banner_pond:"ПУДУХА ЦЕБИТ ДЗЕН",lvlup:"УРОВЕНЬ ДЗЕНА {n}",pick_upgrade:"Выбери просветление",upgrade_lv:"ур. {n}",set_title:"Настройки",set_sfx:"Звуки",set_music:"Музыка",set_haptics:"Вибрация",set_lang:"Язык",set_reset_hints:"Сбросить подсказки",set_stickrot:"Поворот стика",set_debug:"Диагностика",hint_ok:"ОК",hints_reset:"Подсказки сброшены — покажем в следующий раз",hint_next:"Далее",hint_go:"Погнали!",hint_intro_aura_title:"🌀 Аура покоя",hint_intro_aura_desc:"Капибара не сражается — она излучает дзен. Враги внутри кольца получают урон с каждым импульсом. Аура ещё и сбивает на лету перья, кряки и ядра тотемов. Держи хаос в круге.",hint_intro_dash_title:"💨 Рывок",hint_intro_dash_desc:"Кнопка 💨 (или Space) — рывок с неуязвимостью. Таранит врагов и крушит тотемы хаоса. Клавиша E — выбранный навык.",hint_intro_pond_title:"🍃 Пруд",hint_intro_pond_desc:"В пруду капибара отдыхает и лечится. Забегай туда, когда ранен — но помни: Гром тоже умеет плавать.",hint_tower_title:"🗼 Тотем хаоса",hint_tower_desc:"Чужеродный тотем прорастает прямо в твоём дзен-поле и плюётся ядрами, пока стоит. Рывок бьёт по тотемам вдвое больнее ауры. Снеси его — и волна твой.",hint_enemy_goose_title:"🪿 Гусь — агент хаоса",hint_enemy_goose_desc:"Стреляет перьями, когда подберётся поближе. Аура сбивает перья на подлёте — не бойся подходить.",hint_enemy_mosquito_title:"🦟 Комар",hint_enemy_mosquito_desc:"Мелкий, быстрый, назойливый. Опасен стаей, поодиночке — всего лишь назойлив.",hint_enemy_croc_title:"🐊 Гром",hint_enemy_croc_desc:"Огромный крокодил хаоса, приходит в погони каждую 3-ю волну. Лечится в пруду — не давай ему туда зайти.",hint_enemy_snapper_title:"🐢 Снаппер",hint_enemy_snapper_desc:"Бронированный: урон в лоб отражается! Заходи сбоку или сзади и следи за его разгоном.",hint_enemy_wasp_title:"🐝 Оса-камикадзе",hint_enemy_wasp_desc:"Кружит и пикирует, взрываясь при контакте. Умирает — тоже взрывается. Держи дистанцию.",hint_enemy_leech_title:"🩸 Пиявка",hint_enemy_leech_desc:"Вампир: лечится, пока пьёт твою кровь, и делится надвое при смерти. Убивай быстро.",hint_enemy_duck_title:"🦆 Утка-стрелок",hint_enemy_duck_desc:"Держит дистанцию и плюёт кряками на бегу. Аура сбивает кряки на лету — подходи ближе.",hint_enemy_hedgehog_title:"🦔 Ёж-циник",hint_enemy_hedgehog_desc:"Сворачивается в колючий шар: дэш отскакивает, урон ×0.1. Пульс ауры распрямляет его — бей аугой!",close:"Закрыть",skins_title:"Гардероб",skin_equipped:"Надето",skin_equip:"Надеть",skin_buy:"Купить",skin_owned:"Куплено",perks_title:"Наследие предков",not_enough:"Не хватает апельсинов!",bought:"Куплено! 🍊",equipped:"Надето!",go_title:"ХАОС ПОБЕДИЛ…",go_subtitle:"…но дзен остаётся. Попробуй ещё раз!",go_score:"ОЧКИ",go_time:"Время",go_wave:"Волна",go_fruits:"Фрукты",go_kills:"Отбито хаоса",go_combo:"Макс. комбо",go_newrecord:"НОВЫЙ РЕКОРД!",go_earned:"+{n} 🍊 в копилку",go_retry:"ЕЩЁ РАЗ",go_menu:"В меню",go_share:"Поделиться",share_text:"🍊 Капибара: Дзен — мой счёт {score}, волна {wave}! Сможешь больше?",pause_title:"Пауза",pause_resume:"Продолжить",pause_restart:"Заново",pause_fs:"⛶ На весь экран",pause_menu:"В меню",up_auraRadius_name:"Широкий дзен",up_auraRadius_desc:"Радиус ауры покоя +22%",up_auraDamage_name:"Крепкий покой",up_auraDamage_desc:"Сила ауры +30%",up_auraSpeed_name:"Быстрый пульс",up_auraSpeed_desc:"Аура пульсирует на 15% быстрее",up_moveSpeed_name:"Лёгкие лапы",up_moveSpeed_desc:"Скорость бега +10%",up_dashCd_name:"Скользкий побег",up_dashCd_desc:"Перезарядка рывка −20%",up_dashDamage_name:"Таранный рывок",up_dashDamage_desc:"Урон рывка +35%",up_dashRange_name:"Длинный полёт",up_dashRange_desc:"Дальность рывка +25%",up_magnet_name:"Фруктовый магнит",up_magnet_desc:"Радиус собирали +40%",up_maxHp_name:"Густая шерсть",up_maxHp_desc:"+25 к макс. здоровью и лечение",up_fruitValue_name:"Сладкоежка",up_fruitValue_desc:"Ценность фруктов +1",up_regen_name:"Внутреннее спокойствие",up_regen_desc:"Регенерирует 1 HP каждые 4с",up_thorns_name:"Шипы",up_thorns_desc:"50% урона касания возвращается обидчику",up_secondWind_name:"Второй шанс",up_secondWind_desc:"Раз в волну смертельный удар не убивает: остаётесь с 30 HP",up_staticField_name:"Статичное поле",up_staticField_desc:"Аура оглушает комаров и ос на 0.8с",up_luckyOrange_name:"Счастливый апельсин",up_luckyOrange_desc:"Шанс 12%: фрукт стоит ×3",badge_mech:"МЕХАНИКА",badge_skill:"НАВЫК",pick_skill:"Выбери навык!",pick_skill_sub:"Один на забег. прокачивай картами. Клавиша E или кнопка — применить.",skill_zenwave_name:"Дзен-волна",skill_zenwave_desc:"Огромная медленная волна: 4× урон ауры, оглушение и откидывание. На 3 ур.: +10 HP",skill_vortex_name:"Оранжевый вихрь",skill_vortex_desc:"Апельсин-бумеранг: 1.5× урон рывка. 2 ур.: ×2 урон. 3 ур.: два вихря",skill_puddle_name:"Ледяная дорожка",skill_puddle_desc:"Скольжение на 12 единиц с лужей: замедляет врагов на 50%. 3 ур.: 70% + поджог",skill_shield_name:"Грязевой щит",skill_shield_desc:"3с: −70% входящего урона, атакующие получают 60% обратно. КД 16/14/12с",skill_breath_name:"Большой вдох",skill_breath_desc:"1.2с неуязвимости, притягивает всех врагов, гармония ×2. КД 18/16/14с",up_thickSkin_name:"Толстая шкура",up_thickSkin_desc:"Неуязвимость после касания 0.6с → 1.2с",up_melonLove_name:"Любит арбузы",up_melonLove_desc:"Арбузов больше (30%), каждый даёт +2🍊",up_zenMaestro_name:"Дзен-маэстро",up_zenMaestro_desc:"Гармония +30%; дзен-взрыв лечит 30 в радиусе 18",up_pawVortex_name:"Вихрь лап",up_pawVortex_desc:"Дэш отбрасывает врагов прочь",up_totemBreaker_name:"Тотемобор",up_totemBreaker_desc:"Урон тотемам хаоса ×1.5",up_sharpEye_name:"Зоркий глаз",up_sharpEye_desc:"Опыт +15% — драфты быстрее",shop_skills:"Навыки",shop_need_oranges:"Не хватает апельсинов 🍊",pause_build:"Твой билд",menu_daily:"Ежедневный дзен",daily_new:"🏆 НОВЫЙ РЕКОРД ДНЯ!",daily_record:"Рекорд дня: {n}",daily_streak:"🔥 Серия: {n} дн.",tut_fruit:"Собери апельсин 🍊",tut_dash:"Дэш! 💨 (Space / кнопка)",tut_wave1:"Отбей первую волну",tut_skill:"Выбери навык на 3-м уровне",resonance_zen:"☯ РЕЗОНАНС ДЗЕНА: аура +25% урона!",resonance_dash:"💨 РЕЗОНАНС ДЭША: урон рывка +25%!",resonance_harvest:"🍊 РЕЗОНАНС УРОЖАЯ: фрукты +25%!",resonance_vitality:"🛡️ РЕЗОНАНС ВЫЖИВАНИЯ: неуязвимость 1.2с!",tip_wave1:"💡 Следующий раз: дэшнись в тотемы и держись ауры.",tip_noskill:"💡 Следующий раз: выбери навык на 3-м уровне.",tip_zenwave:"💡 Следующий раз: Дзен-волна + Статичное поле.",tip_vortex:"💡 Следующий раз: Вихрь + Фруктовый магнит.",tip_puddle:"💡 Следующий раз: Ледяная дорожка + Вихрь лап.",tip_shield:"💡 Следующий раз: Щит + Шипы.",tip_breath:"💡 Следующий раз: Большой вдох + Дзен-маэстро.",tip_default:"💡 Следующий раз: собери резонанс из 3+ карточек одного тега.",skin_classic:"Классика",skin_orange:"Апельсин на голове",skin_towel:"Онсэн-полотенце",skin_crown:"Корона дзен",skin_rocker:"Рокер",perk_speed:"Быстрые лапы",perk_speed_desc:"+8% скорости навсегда",perk_magnet:"Магнит души",perk_magnet_desc:"+30% радиус сбора",perk_hp:"Мудрость предков",perk_hp_desc:"+25 к здоровью",perk_harvest:"Щедрый урожай",perk_harvest_desc:"+1 ценность фруктов",perk_aura:"Дзен крови",perk_aura_desc:"+25% сила ауры",perk_dashDamage:"Удар кометы",perk_dashDamage_desc:"+30% урона рывка навсегда",perk_dashRange:"Прыжок через реку",perk_dashRange_desc:"+20% дальности рывка навсегда"},Og={loading:"Loading zen…",title:"CAPYBARA",title2:"ZEN",subtitle:"A capybara never fights chaos. It simply… declines to notice it. Collect oranges, radiate zen and survive the crocodile waves.",play:"PLAY",settings:"Settings",skins:"Capybara",best:"Best: {score} · wave {wave}",best_none:"No records yet",oranges:"🍊 {n}",addHome:"Add to home screen",hud_wave:"WAVE {n}",hud_wavename:"Wave {n}",phase_intro:"HELLO",phase_chill:"CHILL",phase_warning:"CHAOS…",phase_wave:"CHAOS",phase_chase:"CHASE!",hint_move:"WASD / stick — move · Space / 💨 — dash",hint_mobile:"Left stick — move · 💨 — dash",banner_wave:"CHAOS APPROACHES",banner_chase:"GROM'S RAGE",banner_croc_dead:"GROM DEFEATED!",banner_zenburst:"COSMIC ZEN!",banner_wave_cleared:"WAVE CLEARED",banner_secondwind:"💗 SECOND WIND!",banner_event_swarm:"🦟 SWARM!",banner_event_rain:"🌧️ RAIN!",banner_event_festival:"🎪 FESTIVAL!",banner_urgent:"⏳ THE NEXT WAVE DOESN’T WAIT!",max_aura:"🌀 Aura is maxed — that is 1.25x the pond",banner_grom_close:"GROM IS CLOSE…",banner_tower:"ZEN TOWER RAISED",banner_pond:"THE KOI FEED YOUR ZEN",lvlup:"ZEN LEVEL {n}",pick_upgrade:"Choose your enlightenment",upgrade_lv:"lv {n}",set_title:"Settings",set_sfx:"Sound FX",set_music:"Music",set_haptics:"Vibration",set_lang:"Language",set_reset_hints:"Reset hints",set_stickrot:"Stick rotation",set_debug:"Diagnostics",hint_ok:"OK",hints_reset:"Hints reset — we will show them next time",hint_next:"Next",hint_go:"Let’s go!",hint_intro_aura_title:"🌀 Aura of Calm",hint_intro_aura_desc:"The capybara doesn’t fight — it radiates zen. Enemies inside the ring take damage with every pulse. It also swats feathers, quacks and tower bolts mid-air. Keep the chaos in the circle.",hint_intro_dash_title:"💨 Dash",hint_intro_dash_desc:"The 💨 button (or Space) is an i-frame dash. It rams enemies and smashes chaos totems. Press E for your chosen skill.",hint_intro_pond_title:"🍃 The Pond",hint_intro_pond_desc:"The capybara heals while resting in the pond. Dive in when hurt — but remember: Grom can swim too.",hint_tower_title:"🗼 Chaos totem",hint_tower_desc:"An alien totem sprouts right into your zen field and spits bolts while it stands. Dashes hit totems twice as hard as the aura. Smash it to own the wave.",hint_enemy_goose_title:"🪿 Goose — agent of chaos",hint_enemy_goose_desc:"Shoots feathers when it gets close. Your aura swats feathers mid-air — don’t be afraid to approach.",hint_enemy_mosquito_title:"🦟 Mosquito",hint_enemy_mosquito_desc:"Small, fast, annoying. Dangerous in a swarm, alone just a nuisance.",hint_enemy_croc_title:"🐊 Grom",hint_enemy_croc_desc:"A giant chaos crocodile, comes hunting every 3rd wave. Heals in the pond — don’t let him get in.",hint_enemy_snapper_title:"🐢 Snapper",hint_enemy_snapper_desc:"Armoured: frontal damage reflects! Flank it and watch for its charge.",hint_enemy_wasp_title:"🐝 Kamikaze wasp",hint_enemy_wasp_desc:"Orbits and dives, exploding on contact. It explodes on death too. Keep your distance.",hint_enemy_leech_title:"🩸 Leech",hint_enemy_leech_desc:"A vampire: heals while draining you and splits in two when killed. Kill it fast.",hint_enemy_duck_title:"🦆 Quack-shooter duck",hint_enemy_duck_desc:"Keeps its distance and spits quacks while moving. The aura swats quacks mid-air — get close.",hint_enemy_hedgehog_title:"🦔 Hedgehog cynic",hint_enemy_hedgehog_desc:"Curls into a spike ball: dash bounces off, damage x0.1. An aura pulse uncurls it — pop it with the aura!",close:"Close",skins_title:"Wardrobe",skin_equipped:"Equipped",skin_equip:"Equip",skin_buy:"Buy",skin_owned:"Owned",perks_title:"Ancestral legacy",not_enough:"Not enough oranges!",bought:"Purchased! 🍊",equipped:"Equipped!",go_title:"CHAOS WON…",go_subtitle:"…but zen remains. Try again!",go_score:"SCORE",go_time:"Time",go_wave:"Wave",go_fruits:"Fruits",go_kills:"Chaos repelled",go_combo:"Max combo",go_newrecord:"NEW RECORD!",go_earned:"+{n} 🍊 to your stash",go_retry:"AGAIN",go_menu:"Menu",go_share:"Share",share_text:"🍊 Capybara Zen — my score is {score}, wave {wave}! Can you beat it?",pause_title:"Paused",pause_resume:"Resume",pause_restart:"Restart",pause_fs:"⛶ Fullscreen",pause_menu:"Menu",up_auraRadius_name:"Wide Zen",up_auraRadius_desc:"Peace aura radius +22%",up_auraDamage_name:"Solid Peace",up_auraDamage_desc:"Aura power +30%",up_auraSpeed_name:"Quick Pulse",up_auraSpeed_desc:"Aura pulses 15% faster",up_moveSpeed_name:"Light Paws",up_moveSpeed_desc:"Run speed +10%",up_dashCd_name:"Slippery Escape",up_dashCd_desc:"Dash cooldown −20%",up_dashDamage_name:"Ramming Dash",up_dashDamage_desc:"Dash damage +35%",up_dashRange_name:"Long Flight",up_dashRange_desc:"Dash range +25%",up_magnet_name:"Fruit Magnet",up_magnet_desc:"Pickup radius +40%",up_maxHp_name:"Thick Fur",up_maxHp_desc:"+25 max HP and a heal",up_fruitValue_name:"Sweet Tooth",up_fruitValue_desc:"Fruit value +1",up_regen_name:"Inner Calm",up_regen_desc:"Regenerate 1 HP every 4s",up_thorns_name:"Thorns",up_thorns_desc:"Reflect 50% of contact damage back",up_secondWind_name:"Second Wind",up_secondWind_desc:"Once per wave, a fatal hit leaves you at 30 HP",up_staticField_name:"Static Field",up_staticField_desc:"Aura stuns mosquitoes and wasps for 0.8s",up_luckyOrange_name:"Lucky Orange",up_luckyOrange_desc:"12% chance a fruit is worth x3",badge_mech:"MECHANIC",badge_skill:"SKILL",pick_skill:"Pick a skill!",pick_skill_sub:"One per run. Level it with cards. Press E or the button to cast.",skill_zenwave_name:"Zen Wave",skill_zenwave_desc:"A huge slow wave: 4x aura damage, stun + knockback. Lv3: heal 10",skill_vortex_name:"Orange Vortex",skill_vortex_desc:"Boomerang orange: 1.5x dash damage. Lv2: double damage. Lv3: two vortexes",skill_puddle_name:"Ice Trail",skill_puddle_desc:"Slide 12 units, leaving a puddle that slows enemies 50%. Lv3: 70% + burn",skill_shield_name:"Mud Shield",skill_shield_desc:"3s: -70% incoming damage, attackers eat 60% back. CD 16/14/12s",skill_breath_name:"Big Breath",skill_breath_desc:"1.2s invulnerability, pulls every enemy in, harmony x2. CD 18/16/14s",up_thickSkin_name:"Thick Skin",up_thickSkin_desc:"Post-touch invulnerability 0.6s → 1.2s",up_melonLove_name:"Melon Love",up_melonLove_desc:"More melons (30%), each worth +2🍊",up_zenMaestro_name:"Zen Maestro",up_zenMaestro_desc:"Harmony +30%; zen burst heals 30 in R18",up_pawVortex_name:"Paw Vortex",up_pawVortex_desc:"Dash knocks enemies flying",up_totemBreaker_name:"Totem Breaker",up_totemBreaker_desc:"Damage to chaos totems x1.5",up_sharpEye_name:"Sharp Eye",up_sharpEye_desc:"XP +15% — faster drafts",shop_skills:"Skills",shop_need_oranges:"Not enough oranges 🍊",pause_build:"Your build",menu_daily:"Daily Zen",daily_new:"🏆 NEW DAILY RECORD!",daily_record:"Daily best: {n}",daily_streak:"🔥 Streak: {n} days",tut_fruit:"Collect an orange 🍊",tut_dash:"Dash! 💨 (Space / button)",tut_wave1:"Defend the first wave",tut_skill:"Pick a skill at level 3",resonance_zen:"☯ ZEN RESONANCE: aura +25% damage!",resonance_dash:"💨 DASH RESONANCE: dash damage +25%!",resonance_harvest:"🍊 HARVEST RESONANCE: fruit +25%!",resonance_vitality:"🛡️ VITALITY RESONANCE: invulnerability 1.2s!",tip_wave1:"💡 Next time: dash into totems and stay in your aura.",tip_noskill:"💡 Next time: pick a skill at level 3.",tip_zenwave:"💡 Next time: Zen Wave + Static Field.",tip_vortex:"💡 Next time: Vortex + Fruit Magnet.",tip_puddle:"💡 Next time: Ice Trail + Paw Vortex.",tip_shield:"💡 Next time: Shield + Thorns.",tip_breath:"💡 Next time: Big Breath + Zen Maestro.",tip_default:"💡 Next time: build a resonance from 3+ cards of one tag.",skin_classic:"Classic",skin_orange:"Orange on Head",skin_towel:"Onsen Towel",skin_crown:"Zen Crown",skin_rocker:"Rocker",perk_speed:"Swift Paws",perk_speed_desc:"+8% speed forever",perk_magnet:"Soul Magnet",perk_magnet_desc:"+30% pickup radius",perk_hp:"Ancestral Wisdom",perk_hp_desc:"+25 HP",perk_harvest:"Generous Harvest",perk_harvest_desc:"+1 fruit value",perk_aura:"Zen Blood",perk_aura_desc:"+25% aura power",perk_dashDamage:"Comet Strike",perk_dashDamage_desc:"+30% dash damage forever",perk_dashRange:"River Leap",perk_dashRange_desc:"+20% dash range forever"},Pl={ru:Fg,en:Og};let to="ru";const Zs=[];function kr(s){to=s;for(const t of Zs)t()}function Ti(){return to}function Bg(s){return Zs.push(s),()=>{const t=Zs.indexOf(s);t>=0&&Zs.splice(t,1)}}function it(s,t){let e=Pl[to][s]??Pl.en[s]??s;if(t)for(const[n,i]of Object.entries(t))e=e.replaceAll(`{${n}}`,String(i));return e}const Ll={intro:"phase_intro",chill:"phase_chill",warning:"phase_warning",wave:"phase_wave",chase:"phase_chase"};class zg{game;uiRoot;hud=null;menu=null;overlay=null;banner=null;toastEl=null;toastTimer=null;hpBar;hpFill;xpFill;harmonyBar;harmonyFill;waveLabel;timerLabel;phaseLabel;scoreLabel;comboLabel;orangeLabel;hintEl=null;hintTimer=null;lastScore=0;lastCombo=0;dashWrap;dashFill;dashLabel;dashReady=!0;constructor(t){this.game=t,this.uiRoot=document.getElementById("ui-root"),Bg(()=>this.refreshTexts())}showMenu(){this.hideOverlay(),this.hideHud(),this.menu&&this.menu.remove();const t=document.createElement("div");t.className="menu-screen",this.game.save,t.innerHTML=`
      <div class="menu-lang">
        <button class="lang-btn ${Ti()==="ru"?"active":""}" data-lang="ru">RU</button>
        <button class="lang-btn ${Ti()==="en"?"active":""}" data-lang="en">EN</button>
        <button class="fs-btn" data-act="fs" title="Fullscreen">⛶</button>
      </div>
      <div class="menu-info">
        <div class="game-title" data-i18n-skip>CAPYBARA<br>ZEN</div>
        <div class="game-subtitle" data-k="subtitle"></div>
        <div class="menu-oranges" data-k-oranges></div>
        <div class="menu-best" data-k-best></div>
      </div>
      <div class="menu-buttons">
        <button class="btn big" data-act="play" data-k="play"></button>
        <button class="btn secondary" data-act="daily" data-k="menu_daily"></button>
        <div class="row">
          <button class="btn secondary" data-act="skins" data-k="skins"></button>
          <button class="btn secondary" data-act="settings" data-k="settings"></button>
        </div>
        <div class="row">
          ${this.game.platform.isTelegram()?'<button class="btn secondary" data-act="home" data-k="addHome"></button>':""}
        </div>
      </div>
    `,this.uiRoot.appendChild(t),this.menu=t;const e=t.querySelector(".game-title");if(e){let n=null;const i=()=>{n&&(clearTimeout(n),n=null)};e.addEventListener("pointerdown",()=>{n=setTimeout(()=>{n=null,this.game.toggleDebug(),this.game.uiClick()},900)}),e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("pointerleave",i)}t.querySelectorAll(".lang-btn").forEach(n=>{n.addEventListener("click",()=>{const i=n.dataset.lang;kr(i),this.game.save.settings.lang=i,this.game.persist(),this.game.uiClick()})}),t.querySelector('[data-act="fs"]')?.addEventListener("click",()=>{this.game.toggleFullscreen()}),t.querySelector('[data-act="play"]')?.addEventListener("click",()=>{this.game.startRun()}),t.querySelector('[data-act="daily"]')?.addEventListener("click",()=>{this.game.startRun(!0)}),t.querySelector('[data-act="skins"]')?.addEventListener("click",()=>{this.game.uiClick(),this.showSkins()}),t.querySelector('[data-act="settings"]')?.addEventListener("click",()=>{this.game.uiClick(),this.showSettings()}),t.querySelector('[data-act="home"]')?.addEventListener("click",()=>{this.game.uiClick(),this.game.platform.addToHomeScreen()}),this.refreshTexts(t)}hideMenu(){this.menu?.remove(),this.menu=null}showHud(){this.hud&&this.hud.remove();const t=document.createElement("div");t.className="hud",t.innerHTML=`
      <div class="hud-top">
        <div class="hud-left">
          <div class="bar bar-hp"><div class="bar-fill"></div><div class="bar-label" data-hp-label></div></div>
          <div class="bar bar-xp"><div class="bar-fill"></div></div>
          <div class="bar bar-harmony"><div class="bar-fill"></div><div class="bar-label" data-harmony-label>☯</div></div>
          <div class="hud-chips" data-chips></div>
        </div>
        <div class="hud-center">
          <div class="hud-wave" data-wave></div>
          <div class="hud-timer" data-timer>0:00</div>
          <div class="hud-phase" data-phase></div>
          <div class="hud-tutorial" data-tutorial></div>
        </div>
        <div class="hud-right">
          <div class="hud-score" data-score>0</div>
          <div class="hud-combo" data-combo></div>
          <div class="hud-oranges" data-oranges></div>
        </div>
      </div>
      <div class="hud-dash" data-dash-wrap>
        <div class="hud-dash-label" data-dash-label>💨</div>
        <div class="hud-dash-bar"><div class="hud-dash-fill" data-dash-fill></div></div>
      </div>
      </div>
      <button class="hud-pause-btn" data-act="pause">⏸</button>
      <div class="hud-hints" data-hints></div>
    `,this.uiRoot.appendChild(t),this.hud=t,this.hpBar=t.querySelector(".bar-hp"),this.hpFill=t.querySelector(".bar-hp .bar-fill"),this.xpFill=t.querySelector(".bar-xp .bar-fill"),this.harmonyBar=t.querySelector(".bar-harmony"),this.harmonyFill=t.querySelector(".bar-harmony .bar-fill"),this.waveLabel=t.querySelector("[data-wave]"),this.timerLabel=t.querySelector("[data-timer]"),this.phaseLabel=t.querySelector("[data-phase]"),this.tutorialEl=t.querySelector("[data-tutorial]"),this.scoreLabel=t.querySelector("[data-score]"),this.comboLabel=t.querySelector("[data-combo]"),this.orangeLabel=t.querySelector("[data-oranges]"),this.dashWrap=t.querySelector("[data-dash-wrap]"),this.chipsEl=t.querySelector("[data-chips]"),this.dashFill=t.querySelector("[data-dash-fill]"),this.dashLabel=t.querySelector("[data-dash-label]"),t.querySelector('[data-act="pause"]')?.addEventListener("click",()=>{this.game.togglePause()}),this.hintEl=t.querySelector("[data-hints]"),this.refreshTexts(t),this.hintTimer&&clearTimeout(this.hintTimer),this.hintTimer=setTimeout(()=>{this.hintEl&&(this.hintEl.style.opacity="0")},7e3)}chipsEl;lastHudMs=0;buildChipsHtml(){const t=this.game,e=[];for(const[n,i]of Object.entries(t.upgradeLevels)){if(n.startsWith("skill:"))continue;const a=Zn.find(r=>r.id===n);a&&e.push(`<span class="hud-chip" title="${it(`up_${n}_name`)}">${a.icon}${i>1?`<span class="lv">Lv${i}</span>`:""}</span>`)}return t.runSkill&&e.push(`<span class="hud-chip" title="${it(`skill_${t.runSkill}_name`)}">${Ln(t.runSkill).icon}<span class="lv">Lv${t.skillLevel}</span></span>`),e.length?`<div class="hud-chips" style="justify-content:center;max-width:none;margin-bottom:10px">${e.join("")}</div>`:""}setBuildChips(t){this.chipsEl&&(this.chipsEl.innerHTML=t.map(e=>`<span class="hud-chip">${e.icon}${e.lv&&e.lv>1?`<span class="lv">Lv${e.lv}</span>`:""}</span>`).join(""))}showSkillPick(){const e=Nm(this.game.save.ownedSkills).map(i=>`
        <div class="upgrade-card tag-${i.tag}" data-skill="${i.id}">
          <span class="icon">${i.icon}</span>
          <div class="name">${it(`skill_${i.id}_name`)}</div>
          <div class="desc">${it(`skill_${i.id}_desc`)}</div>
          <div class="card-badge">${it("badge_skill")}</div>
        </div>`).join("");this.makeOverlay(`
      <div class="panel modal">
        <h2 class="upgrade-title">☯ ${it("pick_skill",{n:this.game.level})}</h2>
        <div class="upgrade-sub">${it("pick_skill_sub")}</div>
        <div class="card-row">${e}</div>
      </div>
    `).querySelectorAll(".upgrade-card").forEach(i=>{i.addEventListener("click",()=>{this.game.applySkill(i.dataset.skill),this.game.uiClick()})})}hideHud(){this.hud?.remove(),this.hud=null}updateHud(t,e){if(!this.hud)return;const n=performance.now();if(n-this.lastHudMs<100)return;this.lastHudMs=n;const i=Math.max(0,t.hp/t.maxHp);this.hpFill.style.transform=`scaleX(${i})`,this.hpBar.classList.toggle("low",i<.32);const a=this.hud.querySelector("[data-hp-label]");a.textContent=`${Math.ceil(t.hp)}`,this.xpFill.style.transform=`scaleX(${Math.min(1,t.xp/t.xpNeeded)})`,this.harmonyFill.style.transform=`scaleX(${Math.min(1,t.harmony/100)})`,this.harmonyBar.classList.toggle("full",t.harmony>=100),this.waveLabel.textContent=t.wave>0?it("hud_wave",{n:t.wave}):"—";const r=Math.floor(t.time/60),o=Math.floor(t.time%60);this.timerLabel.textContent=`${r}:${String(o).padStart(2,"0")}`,this.phaseLabel.textContent=it(Ll[t.phaseKey]??t.phaseKey),this.phaseLabel.classList.toggle("chase",t.phaseKey==="chase"),t.score!==this.lastScore&&(this.scoreLabel.textContent=String(t.score),t.score>this.lastScore&&(this.scoreLabel.classList.remove("bump"),this.scoreLabel.offsetWidth,this.scoreLabel.classList.add("bump")),this.lastScore=t.score),t.combo>=2?(this.comboLabel.textContent=`x${t.combo} COMBO`,this.comboLabel.classList.add("show"),t.combo!==this.lastCombo&&(this.comboLabel.classList.remove("bump"),this.comboLabel.offsetWidth,this.comboLabel.classList.add("bump"))):this.comboLabel.classList.remove("show"),this.lastCombo=t.combo,this.orangeLabel.textContent=it("oranges",{n:t.runOranges}),this.game.input.setDashCooldown(e);const l=e<=0;this.dashFill.style.transform=`scaleX(${1-e})`,this.dashWrap.classList.toggle("charging",!l),l!==this.dashReady&&(this.dashReady=l,this.dashLabel.classList.toggle("ready",l),l&&(this.dashLabel.classList.remove("bump"),this.dashLabel.offsetWidth,this.dashLabel.classList.add("bump")))}showBanner(t,e=!1){this.banner?.remove();const n=document.createElement("div");n.className=`wave-banner${e?" danger":""}`,n.textContent=t,document.getElementById("app").appendChild(n),this.banner=n,n.offsetWidth,n.classList.add("show"),setTimeout(()=>{this.banner===n&&(n.remove(),this.banner=null)},2300)}clearOverlay(){this.overlay?.remove(),this.overlay=null}makeOverlay(t){this.clearOverlay();const e=document.createElement("div");return e.className="screen-overlay",e.innerHTML=t,this.uiRoot.appendChild(e),this.overlay=e,e}showUpgrade(t,e){const n=t.map(a=>{const r=a.kind==="skill",o=r?a.id.split(":")[1]:a.id,l=r?parseInt(a.id.split(":")[2],10):(this.game.upgradeLevels[a.id]??0)+1,c=it(r?`skill_${o}_name`:`up_${a.id}_name`),h=it(r?`skill_${o}_desc`:`up_${a.id}_desc`),d=a.kind==="mechanic"?it("badge_mech"):r?it("badge_skill"):"";return`
        <div class="upgrade-card tag-${a.tag}" data-up="${a.id}">
          <span class="icon">${a.icon}</span>
          <div class="name">${c}</div>
          <div class="desc">${h}</div>
          <div class="lvl">${it("upgrade_lv",{n:l})}</div>
          ${d?`<div class="card-badge">${d}</div>`:""}
        </div>`}).join("");this.makeOverlay(`
      <div class="panel modal">
        <h2 class="upgrade-title">☯ ${it("lvlup",{n:e})}</h2>
        <div class="upgrade-sub">${it("pick_upgrade")}</div>
        <div class="card-row">${n}</div>
      </div>
    `).querySelectorAll(".upgrade-card").forEach(a=>{a.addEventListener("click",()=>{this.game.applyUpgrade(a.dataset.up),this.game.uiClick()})})}showBlockingHint(t,e){const n=this.makeOverlay(`
      <div class="panel modal hint-modal">
        <div class="hint-title big">${it(`hint_${t}_title`)}</div>
        <div class="hint-desc">${it(`hint_${t}_desc`)}</div>
        <div class="btn-row"><button class="btn" data-act="hintok" data-k="hint_ok"></button></div>
      </div>
    `);n.querySelector('[data-act="hintok"]')?.addEventListener("click",()=>{this.game.uiClick(),this.clearOverlay(),e()}),this.refreshTexts(n)}showTutorial(t,e){let n=0;const i=()=>{const a=t[n],r=n===t.length-1,o=this.makeOverlay(`
        <div class="panel modal hint-modal">
          <div class="hint-title big">${it(`hint_${a}_title`)}</div>
          <div class="hint-desc">${it(`hint_${a}_desc`)}</div>
          <div class="btn-row"><button class="btn" data-act="next" data-k="${r?"hint_go":"hint_next"}"></button></div>
        </div>
      `);o.querySelector('[data-act="next"]')?.addEventListener("click",()=>{this.game.uiClick(),n++,n<t.length?i():(this.clearOverlay(),e())}),this.refreshTexts(o)};i()}showSettings(){const t=this.game.save.settings,e=this.makeOverlay(`
      <div class="panel modal">
        <h2 data-k="set_title"></h2>
        <div class="setting-row"><span data-k="set_sfx"></span><button class="toggle ${t.sfx?"on":""}" data-t="sfx"></button></div>
        <div class="setting-row"><span data-k="set_music"></span><button class="toggle ${t.music?"on":""}" data-t="music"></button></div>
        <div class="setting-row"><span data-k="set_haptics"></span><button class="toggle ${t.haptics?"on":""}" data-t="haptics"></button></div>
        <div class="setting-row"><span data-k="set_lang"></span>
          <span>
            <button class="lang-btn ${Ti()==="ru"?"active":""}" data-lang="ru">RU</button>
            <button class="lang-btn ${Ti()==="en"?"active":""}" data-lang="en">EN</button>
          </span>
        </div>
        <div class="btn-row">
          <button class="btn secondary" data-act="stickrot" id="stickrot-btn"></button>
          <button class="btn secondary" data-act="debug" data-k="set_debug"></button>
        </div>
        <div class="btn-row">
          <button class="btn secondary" data-act="reset_hints" data-k="set_reset_hints"></button>
          <button class="btn" data-act="close" data-k="close"></button>
        </div>
      </div>
    `),n=e.querySelector('[data-act="stickrot"]'),i=()=>{n.textContent=`${it("set_stickrot")}: ${(this.game.save.settings.stickRot??0)*90}°`};i(),n.addEventListener("click",()=>{this.game.cycleStickRot(),this.game.uiClick(),i()}),e.querySelector('[data-act="debug"]')?.addEventListener("click",()=>{this.game.toggleDebug(),this.game.uiClick()}),e.querySelector('[data-act="reset_hints"]')?.addEventListener("click",()=>{this.game.resetHints(),this.clearOverlay(),this.showSettings()}),e.querySelectorAll(".toggle").forEach(a=>{a.addEventListener("click",()=>{const r=a.dataset.t,o=this.game.save.settings[r];this.game.save.settings[r]=!o,a.classList.toggle("on"),this.game.applySettings(),this.game.persist(),this.game.uiClick()})}),e.querySelectorAll(".lang-btn").forEach(a=>{a.addEventListener("click",()=>{kr(a.dataset.lang),this.game.save.settings.lang=Ti(),this.game.persist(),this.game.uiClick(),this.showSettings()})}),e.querySelector('[data-act="close"]')?.addEventListener("click",()=>{this.game.uiClick(),this.clearOverlay(),this.game.state==="menu"&&this.showMenu()}),this.refreshTexts(e)}showSkins(){const t=this.game.save,e=_c.map(r=>{const o=t.ownedSkins.includes(r.id),l=t.equippedSkin===r.id;return`
        <div class="skin-card ${l?"equipped":""} ${o?"":"locked"}" data-skin="${r.id}">
          <span class="preview">${r.icon}</span>
          <div class="name">${it(`skin_${r.id}`)}</div>
          <div class="price ${o?"free":""}">
            ${l?it("skin_equipped"):o?it("skin_equip"):`${r.price} 🍊`}
          </div>
        </div>`}).join(""),n=Ur.map(r=>{const o=t.ownedPerks.includes(r.id);return`
        <div class="skin-card ${o?"equipped":"locked"}" data-perk="${r.id}">
          <span class="preview">${r.icon}</span>
          <div class="name">${it(`${r.id}_name`)}</div>
          <div class="desc" style="font-size:11px;color:var(--text-dim);margin-top:4px">${it(`${r.id}_desc`)}</div>
          <div class="price ${o?"free":""}">${o?it("skin_owned"):`${r.price} 🍊`}</div>
        </div>`}).join(""),i=oa.filter(r=>r.shop).map(r=>{const o=t.ownedSkills.includes(r.id);return`
        <div class="skin-card ${o?"equipped":"locked"}" data-skillbuy="${r.id}">
          <span class="preview">${r.icon}</span>
          <div class="name">${it(`skill_${r.id}_name`)}</div>
          <div class="desc" style="font-size:11px;color:var(--text-dim);margin-top:4px">${it(`skill_${r.id}_desc`)}</div>
          <div class="price ${o?"free":""}">${o?it("skin_owned"):`${r.shop} 🍊`}</div>
        </div>`}).join(""),a=this.makeOverlay(`
      <div class="panel modal">
        <h2 data-k="skins_title"></h2>
        <div class="menu-oranges" style="text-align:center;margin-bottom:12px">${it("oranges",{n:t.oranges})}</div>
        <div class="skin-grid">${e}</div>
        <h2 style="margin-top:18px" data-k="perks_title"></h2>
        <div class="skin-grid">${n}</div>
        <h2 style="margin-top:18px" data-k="shop_skills"></h2>
        <div class="skin-grid">${i}</div>
        <div class="btn-row"><button class="btn" data-act="close" data-k="close"></button></div>
      </div>
    `);a.querySelectorAll("[data-skin]").forEach(r=>{r.addEventListener("click",()=>{this.game.handleSkinClick(r.dataset.skin)})}),a.querySelectorAll("[data-perk]").forEach(r=>{r.addEventListener("click",()=>{this.game.handlePerkClick(r.dataset.perk)})}),a.querySelectorAll("[data-skillbuy]").forEach(r=>{r.addEventListener("click",()=>{this.game.buySkill(r.dataset.skillbuy)})}),a.querySelector('[data-act="close"]')?.addEventListener("click",()=>{this.game.uiClick(),this.clearOverlay(),this.game.state==="menu"&&this.showMenu()}),this.refreshTexts(a)}showPause(){const t=this.game,e=[];for(const[i,a]of Object.entries(t.upgradeLevels)){if(i.startsWith("skill:"))continue;const r=Zn.find(o=>o.id===i);r&&e.push(`<span class="hud-chip" title="${it(`up_${i}_name`)}">${r.icon}${a>1?`<span class="lv">Lv${a}</span>`:""}</span>`)}t.runSkill&&e.push(`<span class="hud-chip" title="${it(`skill_${t.runSkill}_name`)}">${Ln(t.runSkill).icon}<span class="lv">Lv${t.skillLevel}</span></span>`);const n=this.makeOverlay(`
      <div class="panel modal" style="max-width:380px">
        <h2 data-k="pause_title"></h2>
        ${e.length?`<div class="upgrade-sub" data-k="pause_build"></div><div class="hud-chips" style="justify-content:center;max-width:none">${e.join("")}</div>`:""}
        <div class="btn-row" style="flex-direction:column;align-items:stretch">
          <button class="btn" data-act="resume" data-k="pause_resume"></button>
          <button class="btn secondary" data-act="restart" data-k="pause_restart"></button>
          <button class="btn secondary" data-act="fs" data-k="pause_fs"></button>
          <button class="btn secondary" data-act="menu" data-k="pause_menu"></button>
        </div>
      </div>
    `);n.querySelector('[data-act="resume"]')?.addEventListener("click",()=>{this.game.togglePause()}),n.querySelector('[data-act="fs"]')?.addEventListener("click",()=>{this.game.toggleFullscreen()}),n.querySelector('[data-act="restart"]')?.addEventListener("click",()=>{this.game.bankRunOranges(),this.game.startRun()}),n.querySelector('[data-act="menu"]')?.addEventListener("click",()=>{this.game.bankRunOranges(),this.game.goToMenu()}),this.refreshTexts(n)}hideOverlay(){this.clearOverlay()}tutorialEl;setTutorialStep(t){this.tutorialEl&&(t?(this.tutorialEl.textContent="🎯 "+it(t),this.tutorialEl.style.display=""):(this.tutorialEl.textContent="",this.tutorialEl.style.display="none"))}showGameOver(t){const e=`${Math.floor(t.time/60)}:${String(Math.floor(t.time%60)).padStart(2,"0")}`,n=this.makeOverlay(`
      <div class="panel modal" style="max-width:460px">
        <h2 data-k="go_title"></h2>
        <div class="upgrade-sub" data-k="go_subtitle" style="margin-bottom:8px"></div>
        ${t.newRecord?'<div class="go-newrecord" data-k="go_newrecord"></div>':""}
        ${t.daily?`<div class="go-newrecord" style="${t.dailyNew?"":"opacity:0.75"}">${t.dailyNew?it("daily_new"):it("daily_record",{n:t.dailyBest??t.score})}</div>`:""}
        ${t.daily&&(t.dailyStreak??0)>1?`<div class="go-newrecord" style="opacity:0.85">${it("daily_streak",{n:t.dailyStreak})}</div>`:""}
        ${t.tip?`<div class="upgrade-sub" style="margin-bottom:8px">${t.tip}</div>`:""}
        ${this.buildChipsHtml()}
        <div class="go-score-final">${t.score}</div>
        <div class="upgrade-sub" style="margin-bottom:2px" data-k="go_score"></div>
        <div class="go-stats">
          <div class="go-stat"><span data-k="go_time"></span><span class="v">${e}</span></div>
          <div class="go-stat"><span data-k="go_wave"></span><span class="v">${t.wave}</span></div>
          <div class="go-stat"><span data-k="go_fruits"></span><span class="v">${t.fruits}</span></div>
          <div class="go-stat"><span data-k="go_kills"></span><span class="v">${t.kills}</span></div>
          <div class="go-stat"><span data-k="go_combo"></span><span class="v">x${t.maxCombo}</span></div>
          <div class="go-stat"><span>${it("oranges",{n:this.game.save.oranges})}</span></div>
        </div>
        <div class="go-earned">${it("go_earned",{n:t.orangesEarned})}</div>
        <div class="btn-row">
          <button class="btn" data-act="retry" data-k="go_retry"></button>
          <button class="btn secondary" data-act="share" data-k="go_share"></button>
          <button class="btn secondary" data-act="menu" data-k="go_menu"></button>
        </div>
      </div>
    `);n.querySelector('[data-act="retry"]')?.addEventListener("click",()=>{this.game.startRun()}),n.querySelector('[data-act="share"]')?.addEventListener("click",()=>{this.game.shareRun()}),n.querySelector('[data-act="menu"]')?.addEventListener("click",()=>{this.game.goToMenu()}),this.refreshTexts(n)}toast(t){this.toastEl?.remove();const e=document.createElement("div");e.className="toast",e.textContent=t,document.getElementById("app").appendChild(e),this.toastEl=e,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{e.remove(),this.toastEl===e&&(this.toastEl=null)},1800)}refreshTexts(t){if((t??document).querySelectorAll("[data-k]").forEach(n=>{n.textContent=it(n.dataset.k)}),this.hud){const n=this.hud.querySelector("[data-hp-label]");if(n&&(n.textContent=`${Math.ceil(this.game.capybara?.hp??0)}`),this.phaseLabel.textContent=it(Ll[this.game.phaseKey]??this.game.phaseKey),this.hintEl){const i=window.matchMedia?.("(pointer: coarse)").matches;this.hintEl.textContent=it(i?"hint_mobile":"hint_move")}}if(this.menu){const n=this.menu.querySelector("[data-k-best]"),i=this.menu.querySelector("[data-k-oranges]"),a=this.game.save.bestScore;n.textContent=a>0?it("best",{score:a,wave:this.game.save.bestWave}):it("best_none"),i.textContent=it("oranges",{n:this.game.save.oranges}),this.menu.querySelectorAll(".lang-btn").forEach(r=>{r.classList.toggle("active",r.dataset.lang===Ti())})}}}function Dl(s){s.auraRadius>Nr&&(s.auraRadius=Nr)}const Hg=50,Vg=2.5,Gg=["swarm","rain","festival"],Il=["tut_fruit","tut_dash","tut_wave1","tut_skill"];class Wg{renderer;scene=new Em;rig;world;enemyGroup=new Ut;pickupGroup=new Ut;ringGroup=new Ut;towerGroup=new Ut;shotGroup=new Ut;platform;save=structuredClone(Qr);saveDirtyTimer=null;bus=new Fm;input;time=new Bm;particles;floatText;screenFx;sfx=new Im;music=new Ci;ui;capybara=null;menuCapybara=null;enemies=[];enemyPools={goose:[],mosquito:[],croc:[],snapper:[],wasp:[],leech:[],duck:[],hedgehog:[]};pickups=[];pickupPools={orange:[],melon:[],xp:[]};towers=[];towerPool=[];shots=[];shotPool=[];kois=[];rings=[];ringPool=[];auraDisc;camTarget=new T;state="menu";phase="intro";phaseKey="intro";phaseTimer=0;wave=0;runTime=0;get arenaR(){return this.arenaRadius()}score=0;combo=0;comboTimer=0;maxCombo=0;harmony=0;xp=0;xpNeeded=7;level=1;kills=0;fruits=0;runOranges=0;upgradeLevels={};pendingLevelUps=0;stats={maxHp:100,speed:9.5,dashCooldown:2,dashDuration:.22,magnetRadius:3.2,auraRadius:4.2,auraDamage:12,auraCooldown:1.15,fruitValue:1,contactInvuln:.6,regenRate:0,dashDamage:30,dashRange:1,thorns:0,secondWind:!1,auraStun:0,luckyChance:0,melonLove:!1,zenMaestro:!1,pawVortex:!1,totemBreaker:!1,sharpEye:!1};regenAccum=0;runSkill=null;skillLevel=0;skillCdTimer=0;mechanicOffered=!1;vortices=[];puddles=[];puddleDash=null;sepScratch=new T;barTimer=0;shieldTimer=0;breathTimer=0;shieldMesh=null;waveBudget=0;eventWave=null;pendingEvent=null;eventCount=0;dailyMode=!1;dailyNewRecord=!1;rng=null;tutorialActive=!1;tutorialStep=0;threatPool=[];threatTmp=new T;resonanceNotified=new Set;waveSpawned=0;tutorialHold=!1;hintHold=!1;hintQueue=[];spawnTimer=0;waveTowersSpawned=0;audioInited=!1;fruitTimer=0;towerTimer=0;chaseSpawnTimer=0;chaseTimer=0;dying=!1;deathTimer=0;auraTimer=.6;fpsEma=60;perfCheckTimer=0;qualityTier=0;particleScale=1;lastFrame=0;rafId=0;orientation;constructor(t,e,n){this.platform=e,this.orientation=n??new xc(e.name==="telegram"),this.orientation.onChange(()=>{this.input?.invalidateTransform(),this.resize()}),this.renderer=new bm({canvas:t,antialias:!0,powerPreference:"default"}),this.renderer.toneMapping=kl,this.renderer.toneMappingExposure=1.06,this.renderer.outputColorSpace=Re,this.renderer.shadowMap.type=Nl,this.renderer.shadowMap.enabled=!0;const{width:i,height:a}=this.orientation.logicalSize();this.rig=new km(i/a),this.scene.add(this.enemyGroup,this.pickupGroup,this.ringGroup,this.towerGroup,this.shotGroup),this.auraDisc=ug(),this.auraDisc.visible=!1,window.addEventListener("resize",()=>{this.orientation.sync(),this.resize()})}async boot(){const e=await this.platform.saveAdapter().load();e&&(this.save=e),kr(this.save.settings.lang||this.platform.detectLang()),this.input=new Om,this.bootStickRot(),this.particles=new Ug(this.scene),this.floatText=new Lg,this.screenFx=new Ng,this.world=new pg(this.scene),this.scene.add(this.auraDisc),this.ui=new zg(this),this.applySettings(),this.bus.on("capybara:dash",(l,c)=>{this.sfx.dash(),this.rig.addFovKick(5),this.rig.addTrauma(.12),this.platform.haptic("light"),this.particles.burst(l.clone().setY(.2),{count:Math.round(10*this.particleScale),color:14272931,speed:3,up:1.5,size:.5,life:.4,gravity:-4,drag:3}),this.dashTowerHits.clear(),this.dashHits.clear()}),this.bus.on("capybara:hurt",l=>{this.screenFx.damageVignette(.95),this.rig.addTrauma(.5),this.sfx.hurt(),this.platform.haptic("heavy"),this.particles.burst(l.clone().setY(1),{count:10,color:16739166,speed:5,size:.4,life:.4})}),this.setupMenuScene(),this.ui.showMenu(),this.orientation.sync(),this.input.rotated=this.orientation.rotated,this.resize(),this.applyQualityTier();const n=()=>{this.audioInited||(this.audioInited=!0,this.sfx.init(),this.music.init(this.sfx.context,this.sfx.noiseBuffer),this.music.setEnabled(this.save.settings.music),this.music.setIntensity(0)),this.sfx.resume(),this.music.resume();try{const l=screen.orientation;l?.lock&&!document.fullscreenElement&&l.lock("landscape").catch(()=>{})}catch{}};window.addEventListener("pointerdown",n,{capture:!0}),window.addEventListener("keydown",n,{capture:!0}),window.addEventListener("touchstart",n,{passive:!0,capture:!0}),document.addEventListener("visibilitychange",()=>{document.hidden?this.state==="playing"&&this.togglePause():(this.sfx.resume(),this.music.resume())}),window.addEventListener("focus",()=>{this.sfx.resume(),this.music.resume()}),window.setInterval(()=>{this.sfx.resume(),this.music.resume()},2e3);const i=window.matchMedia?.("(orientation: portrait) and (pointer: coarse)"),a=()=>{i?.matches&&!this.orientation.rotated&&this.state==="playing"&&this.togglePause()};i?.addEventListener?.("change",a),this.orientation.sync(),a(),window.addEventListener("keydown",l=>{l.code==="KeyF"&&!l.repeat&&!l.metaKey&&!l.ctrlKey&&!l.altKey&&this.toggleFullscreen()}),this.lastFrame=performance.now();const r=1e3/60,o=l=>{this.rafId=requestAnimationFrame(o);const c=l-this.lastFrame;if(c<r-.5)return;const h=Math.min(.05,c/1e3);this.lastFrame=l,this.state!=="gameover"&&(this.update(h),this.state!=="paused"&&this.renderer.render(this.scene,this.rig.camera))};this.rafId=requestAnimationFrame(o)}resize(){this.orientation.sync();const{width:t,height:e}=this.orientation.logicalSize();this.input&&(this.input.rotated=this.orientation.rotated,this.input.invalidateTransform());const n=document.documentElement.style;n.setProperty("--lw",`${t}px`),n.setProperty("--lh",`${e}px`);const i=window.Telegram?.WebApp?.safeAreaInset?.top??0,a=this.orientation.rotated?Math.min(96,Math.max(56,Math.ceil(i)||56)):0,r=this.orientation.rotated&&this.orientation.side==="left"?a:0,o=this.orientation.rotated&&this.orientation.side==="right"?a:0;n.setProperty("--chrome-left",`${r}px`),n.setProperty("--chrome-right",`${o}px`),this.renderer.setSize(t,e,!1),this.rig.resize(t/e);const l=e<560||Math.min(t,e)<480;this.rig.setZoom(l?.78:1)}setupMenuScene(){this.clearEntities(),this.menuCapybara=new Tl(this.bus,this.save.equippedSkin,{...this.stats}),this.menuCapybara.pos.set(0,0,0),this.menuCapybara.hp=this.menuCapybara.stats.maxHp,this.scene.add(this.menuCapybara.rig.group),this.music?.setIntensity?.(0)}goToMenu(){this.state="menu",this.dying=!1,this.clearThreatIndicators(),this.ui.hideOverlay(),this.ui.hideHud(),this.clearEntities(),this.setupMenuScene(),this.ui.showMenu(),this.music.setIntensity(0),this.screenFx.clear()}startRun(t=!1){this.dailyMode=t,this.dailyNewRecord=!1,this.rng=t?xl(vl(zs())):null,this.ui.hideOverlay(),this.ui.hideMenu(),this.capybara&&(this.capybara.rig.group.parent?.remove(this.capybara.rig.group),this.capybara=null),this.menuCapybara?.rig.group.parent?.remove(this.menuCapybara.rig.group),this.menuCapybara=null,this.clearEntities(),this.runTime=0,this.score=0,this.combo=0,this.comboTimer=0,this.maxCombo=0,this.harmony=0,this.xp=0,this.xpNeeded=7,this.level=1,this.kills=0,this.fruits=0,this.runOranges=0,this.upgradeLevels={},this.pendingLevelUps=0,this.wave=0,this.waveBudget=0,this.waveSpawned=0,this.regenAccum=0,this.runSkill=null,this.skillLevel=0,this.skillCdTimer=0,this.mechanicOffered=!1,this.puddleDash=null,this.eventCount=0,this.tutorialActive=this.save.runs===0,this.tutorialStep=0,this.resonanceNotified=new Set,this.clearThreatIndicators(),this.clearSkillEntities(),this.input.setSkillIcon(null),this.ui.setBuildChips([]),this.input.setSkillCooldown(0),this.dying=!1,this.deathTimer=0,this.time.reset(),this.screenFx.clear(),this.particles.clear(),this.floatText.clear();const e={maxHp:100,speed:9.5,dashCooldown:2,dashDuration:.22,magnetRadius:3.2,auraRadius:4.2,auraDamage:12,auraCooldown:1.15,fruitValue:1,contactInvuln:.6,regenRate:0,dashDamage:30,dashRange:1,thorns:0,secondWind:!1,auraStun:0,luckyChance:0,melonLove:!1,zenMaestro:!1,pawVortex:!1,totemBreaker:!1,sharpEye:!1};for(const a of Ur)this.save.ownedPerks.includes(a.id)&&a.apply(e);Dl(e),this.stats=e,this.capybara=new Tl(this.bus,this.save.equippedSkin,this.stats),this.capybara.hp=this.stats.maxHp,this.capybara.updateBar(),this.scene.add(this.capybara.rig.group),this.auraDisc.visible=!0,this.spawnKoi(),this.spawnKoi(),this.towerTimer=0,this.rig.follow(this.capybara.pos,new T,.016,!0),this.state="playing",this.phase="intro",this.phaseTimer=7,this.ui.showHud(),this.ui.setTutorialStep(this.tutorialActive?Il[0]:null),this.sfx.uiClick();const i=["intro_aura","intro_dash","intro_pond"].filter(a=>!this.save.seenHints.includes(a));if(i.length){for(const a of i)this.save.seenHints.push(a);this.persist(),this.tutorialHold=!0,this.ui.showTutorial(i,()=>{this.tutorialHold=!1})}this.music.setIntensity(.12),this.save.runs++,this.persist()}clearEntities(){for(const t of this.enemies)t.despawn();this.enemies.length=0;for(const t of this.pickups)t.despawn();this.pickups.length=0;for(const t of this.towers)t.despawn(),this.towerPool.push(t);this.towers.length=0;for(const t of this.shots)t.alive=!1,t.mesh.visible=!1,this.shotPool.push(t);this.shots.length=0;for(const t of this.kois)this.towerGroup.remove(t.mesh);this.kois.length=0;for(const t of this.rings)t.mesh.visible=!1,this.ringPool.push(t.mesh);this.rings.length=0}togglePause(){this.state==="playing"?(this.state="paused",this.ui.showPause(),this.sfx.uiClick()):this.state==="paused"&&(this.state="playing",this.ui.hideOverlay(),this.sfx.uiClick())}applyUpgrade(t){if(t.startsWith("skill:")){this.applySkillLevel();return}const e=Um(t),n=this.stats.auraRadius;e.apply(this.stats),Dl(this.stats),t==="auraRadius"&&n>=Nr-.001&&this.toast(it("max_aura")),t==="maxHp"&&this.capybara?.heal(25),t==="secondWind"&&this.capybara&&(this.capybara.secondWindUsed=!1),this.upgradeLevels[t]=(this.upgradeLevels[t]??0)+1,this.pendingLevelUps=Math.max(0,this.pendingLevelUps-1),this.capybara&&(this.particles.burst(this.capybara.pos.clone().setY(1.5),{count:Math.round(26*this.particleScale),color:16766830,color2:8315009,speed:7,up:5,size:.55,life:.9,gravity:-7}),this.rig.addFovKick(6)),this.sfx.levelUp(),this.platform.hapticNotify("success"),e.kind==="mechanic"&&this.toast(`${e.icon} ${it(`up_${t}_name`)}`),this.checkResonances(),this.refreshBuildChips(),this.pendingLevelUps>0?this.ui.showUpgrade(this.pickUpgrades(),this.level):(this.ui.hideOverlay(),this.state="playing")}applySkill(t){this.runSkill=t,this.skillLevel=1,this.skillCdTimer=0,this.pendingLevelUps=Math.max(0,this.pendingLevelUps-1);const e=Ln(t);this.input.setSkillIcon(e.icon),this.tutorialActive&&this.tutorialStep===3&&this.tutorialAdvance(),this.sfx.levelUp(),this.platform.hapticNotify("success"),this.capybara&&(this.particles.burst(this.capybara.pos.clone().setY(1.5),{count:Math.round(30*this.particleScale),color:8308991,color2:16769674,speed:8,up:5,size:.55,life:.9,gravity:-7}),this.rig.addFovKick(7)),this.toast(`${e.icon} ${it(`skill_${t}_name`)}`),this.refreshBuildChips(),this.pendingLevelUps>0?this.ui.showUpgrade(this.pickUpgrades(),this.level):(this.ui.hideOverlay(),this.state="playing")}applySkillLevel(){this.runSkill&&(this.skillLevel=Math.min(3,this.skillLevel+1),this.pendingLevelUps=Math.max(0,this.pendingLevelUps-1),this.sfx.levelUp(),this.platform.hapticNotify("success"),this.capybara&&this.particles.burst(this.capybara.pos.clone().setY(1.5),{count:Math.round(22*this.particleScale),color:8308991,color2:16777215,speed:6,up:4,size:.5,life:.8,gravity:-7}),this.refreshBuildChips(),this.pendingLevelUps>0?this.ui.showUpgrade(this.pickUpgrades(),this.level):(this.ui.hideOverlay(),this.state="playing"))}pickUpgrades(){const t=Zn.filter(l=>(this.upgradeLevels[l.id]??0)<l.maxStacks),e=[],n=l=>{if(!l.length)return null;const c=Math.floor(this.rand()*l.length),h=l.splice(c,1)[0],d=t.indexOf(h);return d>=0&&t.splice(d,1),e.push(h),h},i=()=>{for(;e.length<3&&t.length;)n(t)},a=this.rand(),r=["zen","dash","harvest","vitality"];if(a<.6){const l=r[Math.floor(this.rand()*r.length)];let c=0;for(;e.length<2&&c++<24&&n(t.filter(h=>h.tag===l)););i()}else if(a<.85){const l=[...r].sort(()=>this.rand()-.5);for(const c of l){if(e.length>=3)break;n(t.filter(h=>h.tag===c))}i()}else i();if(!this.mechanicOffered&&this.level>=4&&e.length){const l=Zn.filter(c=>c.kind==="mechanic"&&(this.upgradeLevels[c.id]??0)<c.maxStacks&&!e.includes(c));if(l.length){const c=l[Math.floor(this.rand()*l.length)];e[e.length-1]=c}}e.some(l=>l.kind==="mechanic")&&(this.mechanicOffered=!0);const o=this.makeSkillCard();if(o&&(this.level===5||this.level===7||this.rand()<.25)){const l=e.findIndex(c=>c.kind!=="skill");e[l>=0?l:0]=o}return e}makeSkillCard(){if(!this.runSkill||this.skillLevel>=3)return null;const t=Ln(this.runSkill);return{id:`skill:${t.id}:${this.skillLevel+1}`,icon:t.icon,kind:"skill",tag:t.tag,maxStacks:3,apply:()=>{}}}refreshBuildChips(){const t=[];for(const[n,i]of Object.entries(this.upgradeLevels)){if(n.startsWith("skill:"))continue;const a=Zn.find(r=>r.id===n);a&&t.push({icon:a.icon,lv:i>1?i:void 0})}this.runSkill&&t.push({icon:Ln(this.runSkill).icon,lv:this.skillLevel});const e={zen:"☯",dash:"💨",harvest:"🍊",vitality:"🛡️"};for(const n of["zen","dash","harvest","vitality"])this.resonanceActive(n)&&t.push({icon:e[n],lv:void 0});this.ui.setBuildChips(t)}checkLevelUp(){for(;this.xp>=this.xpNeeded;)this.xp-=this.xpNeeded,this.level++,this.xpNeeded=4+this.level*3,this.pendingLevelUps++;this.pendingLevelUps>0&&this.state==="playing"&&(this.state="upgrade",this.level>=3&&!this.runSkill?this.ui.showSkillPick():this.ui.showUpgrade(this.pickUpgrades(),this.level))}handleSkinClick(t){const e=_c.find(i=>i.id===t);if(!e)return;if(this.save.ownedSkins.includes(t))this.save.equippedSkin=t,this.toast(it("equipped")),this.sfx.uiClick();else if(this.save.oranges>=e.price)this.save.oranges-=e.price,this.save.ownedSkins.push(t),this.save.equippedSkin=t,this.toast(it("bought")),this.sfx.buy(),this.platform.hapticNotify("success");else{this.toast(it("not_enough")),this.sfx.error();return}this.persist(),this.ui.showSkins()}seedDaily(){this.rng=xl(vl(zs()))}rand(){return this.rng?this.rng():Math.random()}dateKeyOf(t){return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}recordDaily(){const t=zs(),e=this.save.dailyBest[t]??0;this.score>e&&(this.save.dailyBest[t]=this.score,this.dailyNewRecord=!0);const n=this.dateKeyOf(new Date(Date.now()-864e5));this.save.lastDailyKey===n?this.save.dailyStreak++:this.save.lastDailyKey!==t&&(this.save.dailyStreak=1),this.save.lastDailyKey=t}resonanceCount(t){let e=0;for(const[n,i]of Object.entries(this.upgradeLevels)){if(n.startsWith("skill:"))continue;const a=Zn.find(r=>r.id===n);a&&a.tag===t&&(e+=i)}return e}resonanceActive(t){return this.resonanceCount(t)>=3}checkResonances(){for(const t of["zen","dash","harvest","vitality"])this.resonanceActive(t)&&!this.resonanceNotified.has(t)&&(this.resonanceNotified.add(t),this.toast(it("resonance_"+t)),this.sfx.levelUp());this.resonanceActive("vitality")&&this.stats.contactInvuln<1.2&&(this.stats.contactInvuln=1.2)}dashDamage(){return this.stats.dashDamage*(this.resonanceActive("dash")?1.25:1)}tutorialAdvance(){this.tutorialActive&&(this.tutorialStep++,this.tutorialStep>=4?(this.tutorialActive=!1,this.ui.setTutorialStep(null)):this.ui.setTutorialStep(Il[this.tutorialStep]))}ensureThreatPool(){if(this.threatPool.length)return this.threatPool;const t=document.getElementById("threat-layer");if(!t)return this.threatPool;for(let e=0;e<8;e++){const n=document.createElement("div");n.className="threat-arrow",n.style.display="none",t.appendChild(n),this.threatPool.push(n)}return this.threatPool}clearThreatIndicators(){for(const t of this.threatPool)t.style.display="none"}updateThreatIndicators(){const t=this.capybara,e=this.ensureThreatPool();if(!t||this.state!=="playing"||!e.length){this.clearThreatIndicators();return}const n=document.getElementById("app"),i=n?.clientWidth??window.innerWidth,a=n?.clientHeight??window.innerHeight,r=[],o=(c,h)=>{r.push({pos:c,icon:h,dist:Math.hypot(c.x-t.pos.x,c.z-t.pos.z)})};for(const c of this.enemies)c.alive&&(c.type==="wasp"?o(c.pos,"🐝"):c.type==="croc"?o(c.pos,"🐊"):c.type==="snapper"?o(c.pos,"🐢"):c.type==="duck"&&o(c.pos,"🦆"));for(const c of this.towers)c.alive&&o(c.pos,"🗼");for(const c of this.shots)c.alive&&o(c.pos,"💥");r.sort((c,h)=>c.dist-h.dist);let l=0;for(const c of r){if(l>=e.length)break;const h=this.threatTmp.copy(c.pos).project(this.rig.camera);if(h.z>1||Math.abs(h.x)<=.9&&Math.abs(h.y)<=.88)continue;const d=Math.max(-.92,Math.min(.92,h.x)),f=Math.max(-.88,Math.min(.88,h.y)),m=e[l++];m.textContent=c.icon,m.style.display="",m.style.left=`${((d*.5+.5)*i).toFixed(1)}px`,m.style.top=`${((-f*.5+.5)*a).toFixed(1)}px`}for(let c=l;c<e.length;c++)e[c].style.display="none"}buySkill(t){const e=Ln(t);if(!(!e.shop||this.save.ownedSkills.includes(t))){if(this.save.oranges<e.shop){this.toast(it("shop_need_oranges")),this.sfx.error();return}this.save.oranges-=e.shop,this.save.ownedSkills.push(t),this.persist(),this.sfx.buy(),this.platform.hapticNotify("success"),this.toast(`${e.icon} ${it(`skill_${t}_name`)}`)}}handlePerkClick(t){const e=Ur.find(n=>n.id===t);if(e){if(this.save.ownedPerks.includes(t)){this.sfx.uiClick();return}if(this.save.oranges>=e.price)this.save.oranges-=e.price,this.save.ownedPerks.push(t),this.toast(it("bought")),this.sfx.buy(),this.platform.hapticNotify("success");else{this.toast(it("not_enough")),this.sfx.error();return}this.persist(),this.ui.showSkins()}}toast(t){this.ui.toast(t)}applySettings(){this.sfx.setEnabled(this.save.settings.sfx),this.music.setEnabled(this.save.settings.music);const t=this.platform;typeof t.setHapticsEnabled=="function"&&t.setHapticsEnabled(this.save.settings.haptics)}async persist(){this.saveDirtyTimer&&clearTimeout(this.saveDirtyTimer),this.saveDirtyTimer=setTimeout(()=>{this.platform.saveAdapter().save(this.save)},300)}bankRunOranges(){this.runOranges>0&&(this.save.oranges+=this.runOranges,this.runOranges=0,this.persist())}async shareRun(){const t=it("share_text",{score:this.score,wave:Math.max(1,this.wave)});window.Telegram?.WebApp,await this.platform.share(t)||this.toast(t),this.sfx.uiClick()}uiClick(){this.sfx.uiClick()}toggleFullscreen(){this.platform.toggleFullscreen(),this.sfx.uiClick()}acquireEnemy(t){let e=this.enemyPools[t].pop();return e||(e=new Tg(t),this.enemyGroup.add(e.rig.group)),e}waspDetonated=!1;spawnEnemy(t,e,n=!1){const i=this.capybara;if(!i)return;let a=0,r=0;if(e)a=e.x,r=e.z;else for(let h=0;h<8;h++){const d=Math.random()*Math.PI*2,f=this.arenaRadius()+3+Math.random()*3;if(a=Math.cos(d)*f,r=Math.sin(d)*f,Math.hypot(a-i.pos.x,r-i.pos.z)>13)break}const o=this.difficulty(),l=this.acquireEnemy(t);t==="wasp"&&(this.waspDetonated=!1);const c=t==="goose"&&this.wave>=xg||t==="duck";l.spawn(new T(a,0,r),o.hp,o.speed,c,n),c&&t==="duck"?l.onShoot=(h,d)=>this.fireQuack(h,d):c&&(l.onShoot=(h,d)=>this.fireFeather(h,d)),l.onTelegraphStart=h=>{this.floatText.spawn(h,"❗","#ff6b5e",t==="croc"?1.6:1.2),t==="croc"?this.sfx.crocRoar():this.sfx.hit(),this.rig.addTrauma(t==="croc"?.25:.12)},l.onLungeStart=(h,d)=>{this.sfx.crocLunge(),this.particles.burst(h.clone().setY(.5),{count:Math.round(14*this.particleScale),color:10336394,speed:6,up:2,size:.6,life:.5})},this.enemies.push(l),this.particles.burst(new T(a,.5,r),{count:Math.round(8*this.particleScale),color:8952234,speed:3,up:1,size:.45,life:.4,gravity:-2}),n||this.maybeEnemyHint(t)}maybeEnemyHint(t){this.queueHint(`enemy_${t}`)}queueHint(t){this.save.seenHints.includes(t)||(this.save.seenHints.push(t),this.persist(),this.hintQueue.push(t),this.hintHold||this.pumpHints())}pumpHints(){const t=this.hintQueue.shift();if(!t){this.hintHold=!1;return}this.hintHold=!0,this.ui.showBlockingHint(t,()=>this.pumpHints())}debugEl=null;debugTimer=null;toggleDebug(){if(this.debugEl){this.debugEl.remove(),this.debugEl=null,this.debugTimer&&clearInterval(this.debugTimer),this.debugTimer=null;return}const t=document.createElement("div");t.style.cssText="position:fixed;left:4px;top:4px;z-index:9999;background:rgba(0,0,0,.85);color:#0f0;font:12px monospace;padding:8px;white-space:pre;pointer-events:none;max-width:90vw;",document.body.appendChild(t),this.debugEl=t;const e=i=>{const a=document.querySelector(i);if(!a)return`${i}: —`;const r=a.getBoundingClientRect();return`${i} ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}×${Math.round(r.height)}`},n=()=>{const i=window.visualViewport,a=document.getElementById("app"),r=a?getComputedStyle(a):null;t.textContent=[`inner ${innerWidth}×${innerHeight} vv ${i?Math.round(i.width)+"×"+Math.round(i.height):"—"} dpr ${devicePixelRatio}`,`rotated ${document.body.classList.contains("rotated")} side ${this.orientation.side} angle ${this.orientation.angle} compact ${this.orientation.compact}`,`transform ${r?r.transform:"—"} ${r?r.transformOrigin:""}`,e("#app"),e("#ui-root"),e(".menu-screen"),e("#game-canvas"),`lw ${getComputedStyle(document.documentElement).getPropertyValue("--lw").trim()}`,`fps ${this.fpsEma.toFixed(0)} tier ${this.qualityTier} pr ${this.renderer.getPixelRatio().toFixed(2)}`,`draws ${this.renderer.info.render.calls} tris ${this.renderer.info.render.triangles} geo ${this.renderer.info.memory.geometries}`].join(`
`)};n(),this.debugTimer=setInterval(n,500)}cycleStickRot(){const t=((this.save.settings.stickRot??0)+1)%4;this.save.settings.stickRot=t,this.input.stickRot=t,this.persist()}bootStickRot(){this.input.stickRot=this.save.settings.stickRot??0}resetHints(){this.save.seenHints=[],this.persist(),this.toast(it("hints_reset"))}eventForWave(t){return t<4||t%4!==0||t%3===0?null:Gg[this.eventCount%3]}pickWaveEnemy(){const t=this.wave;if(this.eventWave==="swarm"||t===2)return"mosquito";const e=[{type:"mosquito",w:30},{type:"goose",w:t>=2?22+Math.min(18,t):0},{type:"snapper",w:t>=3?10+Math.min(10,t-2):0},{type:"wasp",w:t>=5?8+Math.min(8,t-4):0},{type:"leech",w:t>=7?8+Math.min(8,t-6):0},{type:"duck",w:t>=4?12+Math.min(10,t-3):0},{type:"hedgehog",w:t>=5?10+Math.min(10,t-4):0}];if(t>=4&&this.rand()<.18){const a=e.filter(l=>l.w>0),r=a.reduce((l,c)=>l+c.w,0);let o=this.rand()*r;for(const l of a)if(o-=l.w,o<=0){const c=3+Math.floor(this.rand()*3);for(let h=1;h<c&&this.waveSpawned+h<this.waveBudget;h++)this.spawnEnemy(l.type);return this.waveSpawned+=c-1,l.type}}const n=e.reduce((a,r)=>a+r.w,0);let i=this.rand()*n;for(const a of e)if(i-=a.w,i<=0)return a.type;return"mosquito"}difficulty(){const t=Math.max(0,this.wave-1),e=(1+t*.14)*Math.pow(1.035,t),n=Math.min(1.7,1+t*.028+Math.pow(1.012,t)*.02);return{hp:e,speed:n}}acquirePickup(t){let e=this.pickupPools[t].pop();return e||(e=new Cg(t),this.pickupGroup.add(e.group)),e}spawnPickup(t,e,n=!0){const i=this.acquirePickup(t);i.spawn(e,n),this.pickups.push(i)}arenaRadius(){return Math.min(Ve+14,Ve+Math.max(0,this.wave-1)*1.6)}randomFieldPos(t=!0){const e=this.arenaRadius()-6;for(let n=0;n<12;n++){const i=Math.random()*Math.PI*2,a=Math.sqrt(Math.random())*e,r=Math.cos(i)*a,o=Math.sin(i)*a;if(t&&Ga(r,o,2))continue;let l=!1;for(const c of this.towers)if(c.alive&&Math.hypot(r-c.pos.x,o-c.pos.z)<3){l=!0;break}if(!l)return new T(r,0,o)}return new T(0,0,0)}acquireTower(){let t=this.towerPool.pop();return t||(t=new Rg,this.towerGroup.add(t.rig.group)),t}spawnTower(){const t=this.capybara;if(!t)return;this.queueHint("tower");const e=1+Math.max(0,this.wave-1)*.18,n=this.wave===1?.8:1,i=this.acquireTower();let a=this.randomFieldPos();for(let r=0;r<8;r++){const o=Math.hypot(a.x-t.pos.x,a.z-t.pos.z);if(o>9&&o<this.arenaRadius()-8)break;a=this.randomFieldPos()}i.spawn(a,e*n),i.onFire=(r,o)=>this.fireTowerBolt(r,o),this.towers.push(i),this.particles.burst(a.clone().setY(1.2),{count:Math.round(18*this.particleScale),color:16734842,color2:13126254,speed:5,up:4,size:.5,life:.7,gravity:-5}),this.floatText.spawn(a,"⚠","#ff5a7a",1.3)}dashTowerHits=new Set;dashHits=new Set;damageTower(t,e){if(!t.alive)return;this.stats.totemBreaker&&(e*=1.5);const n=t.takeDamage(e);this.particles.burst(t.pos.clone().setY(1.6),{count:Math.round(6*this.particleScale),color:16734842,speed:4,up:2,size:.35,life:.35}),this.sfx.hit(),n&&this.onTowerBroken(t,t.pos.clone())}onTowerBroken(t,e){const n=this.towers.indexOf(t);n>=0&&this.towers.splice(n,1),this.addScore(t.state.score),this.xp+=t.state.xp,this.harmony=Math.min(100,this.harmony+10),this.runOranges+=2,this.checkLevelUp(),this.floatText.spawn(e,`+${t.state.score}`,"#ffd76e",1.4),this.particles.burst(e.clone().setY(1.6),{count:Math.round(40*this.particleScale),color:5920096,color2:16734842,speed:9,up:6,size:.55,life:.9,gravity:-8}),this.time.hitStop(.04),this.rig.addTrauma(.35),this.sfx.eatBig(),this.platform.hapticNotify("success");for(let i=0;i<2;i++)this.spawnPickup(i===0?"melon":"orange",e.clone().add(new T((Math.random()-.5)*3,0,(Math.random()-.5)*3)));t.despawn(),this.towerPool.push(t)}acquireShot(t){let e=this.shotPool.pop();if(e){if(e.mesh.__kind!==t){this.shotGroup.remove(e.mesh);const n=t==="bolt"?bl():t==="quack"?Ml():El();n.__kind=t,e.mesh=n,this.shotGroup.add(n)}}else{const n=t==="bolt"?bl():t==="quack"?Ml():El();n.__kind=t,e={mesh:n,pos:new T,vel:new T,life:0,damage:0,alive:!1,kind:t},this.shotGroup.add(n)}return e.kind=t,e}fireTowerBolt(t,e){const n=this.acquireShot("bolt");n.alive=!0,n.mesh.visible=!0,n.pos.copy(t),n.pos.y=2.4;const i=e.clone().setY(0);i.lengthSq()<.001&&i.set(0,0,1),i.normalize();const a=this.capybara;if(a){const r=a.pos.clone().sub(n.pos),o=Math.min(1,r.length()/26);i.addScaledVector(a.vel.clone().setY(0).normalize(),o*.3).normalize()}n.vel.copy(i).multiplyScalar(11),n.life=3,n.damage=12+Math.max(0,this.wave-1)*.6,n.mesh.position.copy(n.pos),this.shots.push(n),this.sfx.error()}fireFeather(t,e){const n=this.acquireShot("feather");n.alive=!0,n.mesh.visible=!0,n.pos.copy(t),n.pos.y=1.25;const i=e.clone().setY(0);i.lengthSq()<.001&&i.set(0,0,1),i.normalize();const a=this.capybara;if(a){const r=a.pos.clone().sub(n.pos),o=Math.min(1,r.length()/(Al*1.4));i.addScaledVector(a.vel.clone().setY(0).normalize(),o*.35).normalize()}n.vel.copy(i).multiplyScalar(Al),n.life=yg,n.damage=7+Math.max(0,this.wave-1)*.8,n.mesh.position.copy(n.pos),n.mesh.rotation.y=Math.atan2(i.x,i.z),this.shots.push(n),this.sfx.hit(),this.particles.burst(n.pos.clone(),{count:Math.round(4*this.particleScale),color:15789538,speed:2,up:1,size:.28,life:.25})}fireQuack(t,e){const n=this.acquireShot("quack");n.alive=!0,n.mesh.visible=!0,n.pos.copy(t),n.pos.y=1;const i=e.clone().setY(0);i.lengthSq()<.001&&i.set(0,0,1),i.normalize(),n.vel.copy(i).multiplyScalar(12),n.life=3,n.damage=5+Math.max(0,this.wave-1)*.6,n.mesh.position.copy(n.pos),n.mesh.rotation.y=Math.atan2(i.x,i.z),this.shots.push(n),this.sfx.hit()}updateShots(t){const e=this.capybara;if(e)for(let n=this.shots.length-1;n>=0;n--){const i=this.shots[n];i.life-=t,i.pos.addScaledVector(i.vel,t),i.mesh.position.copy(i.pos),i.mesh.rotation.z+=t*9;let a=i.life<=0||Math.hypot(i.pos.x,i.pos.z)>this.arenaRadius()+8;if(!a&&!e.invulnerable){const r=i.pos.x-e.pos.x,o=i.pos.z-e.pos.z,l=e.radius+.35;if(r*r+o*o<l*l){a=!0;const c=i.vel.clone().setY(0).normalize().multiplyScalar(-1);e.takeHit(i.damage,c.multiplyScalar(.6))&&(this.screenFx.damageVignette(.6),e.hp<=0&&this.startDying())}}if(!a&&i.kind!=="bolt"){for(const r of this.towers)if(r.alive&&Math.hypot(i.pos.x-r.pos.x,i.pos.z-r.pos.z)<r.state.radius+.3){a=!0,this.particles.burst(i.pos.clone(),{count:5,color:13617584,speed:3,size:.3,life:.3});break}}a&&(i.alive=!1,i.mesh.visible=!1,this.shots.splice(n,1),this.shotPool.push(i))}}spawnKoi(){if(this.kois.length>=3)return;const t=cg();this.towerGroup.add(t),this.kois.push({mesh:t,pos:new T(It.x,.18,It.z),angle:Math.random()*Math.PI*2,speed:.5+Math.random()*.4,cooldown:0})}updateKois(t){this.capybara;for(const e of this.kois){e.angle+=t*e.speed;const n=It.r*.62;e.pos.set(It.x+Math.cos(e.angle)*n,.18+Math.sin(this.runTime*2+e.angle)*.04,It.z+Math.sin(e.angle)*n),e.mesh.position.copy(e.pos),e.mesh.rotation.y=-e.angle-Math.PI/2,e.cooldown=Math.max(0,e.cooldown-t)}}spawnFruit(){const t=this.stats.melonLove||this.eventWave==="festival"?.3:.18,e=Math.random()<t?"melon":"orange";this.spawnPickup(e,this.randomFieldPos())}setPhase(t,e){this.phase=t,this.phaseKey=t,this.phaseTimer=e}updatePhases(t){if(this.capybara)switch(this.phaseTimer-=t,this.phase){case"intro":{this.fruitTimer-=t,this.fruitTimer<=0&&this.countFruits()<6&&(this.fruitTimer=.9,this.spawnFruit()),this.phaseTimer<=0&&(this.wave=1,this.setPhase("warning",2.3),this.ui.showBanner(it("banner_wave"),!0),this.sfx.waveStart(),this.music.setIntensity(.5));break}case"chill":{this.fruitTimer-=t,this.fruitTimer<=0&&this.countFruits()<(this.eventWave==="festival"?16:11)&&(this.fruitTimer=.8,this.spawnFruit()),this.phaseTimer<=0&&(this.pendingEvent=this.eventForWave(this.wave),this.setPhase("warning",2.3),this.ui.showBanner(it("banner_wave"),!0),this.sfx.waveStart(),this.music.setIntensity(.55));break}case"warning":{this.phaseTimer<=0&&(this.wave%3===0?(this.eventWave=null,this.pendingEvent=null,this.setPhase("chase",60),this.chaseTimer=60,this.chaseSpawnTimer=3,this.ui.showBanner(it("banner_chase"),!0),this.sfx.crocRoar(),this.rig.addTrauma(.6),this.spawnEnemy("croc"),this.music.setIntensity(1)):(this.setPhase("wave",Hg),this.waveBudget=this.wave===1?0:10+this.wave*6,this.waveSpawned=0,this.waveTowersSpawned=0,this.spawnTimer=.2,this.towerTimer=2.5,this.eventWave=this.pendingEvent,this.eventWave&&(this.eventCount++,this.eventWave==="swarm"&&(this.waveBudget=Math.round(this.waveBudget*1.6)),this.ui.showBanner(it("banner_event_"+this.eventWave),!0),this.eventWave==="rain"&&this.capybara&&(this.capybara.slippery=!0,document.body.classList.add("event-rain"))),this.music.setIntensity(Math.min(.95,.35+this.wave*.07))));break}case"wave":{this.spawnTimer-=t;const n=this.enemies.length,i=40+this.wave*4;if(this.spawnTimer<=0&&this.waveSpawned<this.waveBudget&&n<i){const o=1.35-this.wave*.06;this.spawnTimer=Math.max(this.eventWave==="swarm"?.18:.3,o*(this.eventWave==="swarm"?.55:1));const l=1+Math.floor(Math.random()*Math.min(4,1+this.wave/2.5));for(let c=0;c<l&&this.waveSpawned<this.waveBudget;c++)this.spawnEnemy(this.pickWaveEnemy()),this.waveSpawned++}this.towerTimer-=t,this.towerTimer<=0&&this.waveTowersSpawned<this.towersWanted()&&this.towers.length<8&&(this.towerTimer=6,this.waveTowersSpawned++,this.spawnTower());const a=this.phaseTimer<=0,r=this.waveSpawned>=this.waveBudget&&n===0&&this.waveTowersSpawned>=this.towersWanted()&&this.towers.length===0;(a||r)&&(a&&!r&&this.ui.showBanner(it("banner_urgent"),!0),this.waveCleared());break}case"chase":{if(this.chaseSpawnTimer-=t,this.chaseSpawnTimer<=0&&this.enemies.length<20){this.chaseSpawnTimer=5;for(let i=0;i<2;i++)this.spawnEnemy("goose");for(let i=0;i<3;i++)this.spawnEnemy("mosquito")}const n=this.enemies.some(i=>i.type==="croc");this.chaseTimer-=t,(!n&&this.enemies.length===0||this.chaseTimer<=0)&&this.waveCleared();break}}}countFruits(){let t=0;for(const e of this.pickups)e.alive&&(e.kind==="orange"||e.kind==="melon")&&t++;return t}towersWanted(){return Math.min(5,1+Math.floor(Math.max(0,this.wave-1)/2))}waveCleared(){const t=this.wave;this.tutorialActive&&this.tutorialStep===2&&t===1&&this.tutorialAdvance(),this.addScore(this.wave*20),this.runOranges+=5,this.ui.showBanner(it("banner_wave_cleared")),this.sfx.waveClear(),this.capybara&&(this.capybara.secondWindUsed=!1),this.eventWave=null,this.pendingEvent=null,this.capybara&&(this.capybara.slippery=!1),document.body.classList.remove("event-rain"),this.wave++,this.setPhase("chill",11),this.towerTimer=1.2,this.music.setIntensity(.12)}updateAura(t){const e=this.capybara;if(!e||(this.auraDisc.position.set(e.pos.x,.06,e.pos.z),this.auraDisc.scale.setScalar(e.stats.auraRadius),this.auraDisc.material.opacity=.05+Math.sin(this.runTime*3)*.02,this.auraTimer-=t,this.auraTimer>0))return;this.auraTimer=e.stats.auraCooldown,this.spawnRing(e.pos,e.stats.auraRadius,.3,10354632,.55);const n=e.stats.auraRadius,i=e.stats.auraDamage*(this.resonanceActive("zen")?1.25:1);let a=!1;for(const r of[...this.enemies]){const o=r.pos.x-e.pos.x,l=r.pos.z-e.pos.z;if(Math.hypot(o,l)>n+r.stats.radius)continue;const h=new T(o,0,l).normalize();r.type==="hedgehog"&&r.hedgeState==="curl"&&r.uncurl(),this.damageEnemy(r,i,h),e.stats.auraStun>0&&(r.type==="mosquito"||r.type==="wasp")&&(r.stunTimer=Math.max(r.stunTimer,e.stats.auraStun),this.particles.burst(r.pos.clone(),{count:3,color:16773800,speed:2.5,up:2,size:.25,life:.3,gravity:-1})),a=!0}for(let r=this.shots.length-1;r>=0;r--){const o=this.shots[r];Math.hypot(o.pos.x-e.pos.x,o.pos.z-e.pos.z)>n+.4||(o.alive=!1,o.mesh.visible=!1,this.shots.splice(r,1),this.shotPool.push(o),this.particles.burst(o.pos.clone(),{count:Math.round(4*this.particleScale),color:o.kind==="bolt"?16734842:o.kind==="quack"?10147824:15789538,speed:3,up:1.5,size:.3,life:.3,gravity:-2}))}for(const r of[...this.towers]){if(!r.alive)continue;const o=r.pos.x-e.pos.x,l=r.pos.z-e.pos.z;Math.hypot(o,l)>n+r.state.radius||(this.damageTower(r,i),a=!0)}this.sfx.pulse(),a&&this.platform.haptic("light")}spawnRing(t,e,n,i,a){let r=this.ringPool.pop();r||(r=ig(),this.ringGroup.add(r)),r.visible=!0,r.position.set(t.x,.1,t.z),r.material.color.set(i),r.material.opacity=a,this.rings.push({mesh:r,t:0,dur:n,fromR:.4,toR:e,color:new bt(i)})}updateRings(t){for(let e=this.rings.length-1;e>=0;e--){const n=this.rings[e];n.t+=t;const i=Math.min(1,n.t/n.dur),a=1-(1-i)*(1-i),r=n.fromR+(n.toR-n.fromR)*a;n.mesh.scale.setScalar(r),n.mesh.material.opacity=Math.max(0,(1-i)*.55),i>=1&&(n.mesh.visible=!1,this.ringPool.push(n.mesh),this.rings.splice(e,1))}}damageEnemy(t,e,n){const i=this.capybara?new T().subVectors(t.pos,this.capybara.pos).normalize():void 0,a=t.takeDamage(e,n,7,i),r=t.pos.clone();r.y=t.type==="mosquito"?t.pos.y:.8,this.particles.burstDir(r,n,{count:Math.round(6*this.particleScale),color:t.type==="goose"?16777215:t.type==="croc"?8368233:10259711,speed:5,size:.35,life:.35}),this.sfx.hit(),a&&this.killEnemy(t,n)}killEnemy(t,e){const n=this.enemies.indexOf(t);n>=0&&this.enemies.splice(n,1),t.despawn(),this.enemyPools[t.type].push(t),this.kills++,this.combo++,this.comboTimer=Vg,this.combo>this.maxCombo&&(this.maxCombo=this.combo),this.combo>=5&&this.combo%5===0&&this.capybara&&this.floatText.spawn(this.capybara.pos,`x${this.combo}!`,"#ffb347",1.35),this.addScore(t.stats.score);const i=t.type==="goose"?15789538:t.type==="croc"?7319391:9406153;if(this.particles.burst(t.pos.clone().setY(t.type==="mosquito"?t.pos.y:.8),{count:Math.round((t.isBoss?60:16)*this.particleScale),color:i,color2:16766830,speed:t.isBoss?11:6.5,up:3.5,size:t.isBoss?.7:.45,life:t.isBoss?1:.55}),this.floatText.spawn(t.pos,`+${t.stats.score}`,"#ffe9a8",t.isBoss?1.6:1),this.spawnPickup("xp",t.pos.clone().setY(0)),t.type==="wasp"&&!this.waspDetonated&&this.capybara&&!this.dying){const a=t.pos.clone();if(this.particles.burst(a.clone().setY(1.5),{count:Math.round(18*this.particleScale),color:16106776,color2:16739133,speed:8,up:3,size:.45,life:.5,gravity:-4}),this.sfx.hit(),this.rig.addTrauma(.2),Math.hypot(this.capybara.pos.x-a.x,this.capybara.pos.z-a.z)<3.2&&!this.capybara.invulnerable){const o=new T(this.capybara.pos.x-a.x,0,this.capybara.pos.z-a.z).normalize();this.capybara.takeHit(t.stats.damage*.8,o.multiplyScalar(1.2))&&(this.screenFx.damageVignette(.5),this.capybara.hp<=0&&this.startDying())}}if(t.type==="leech"&&!t.isMini)for(const a of[-1,1]){const r=new T(a*1.1,0,(Math.random()-.5)*.8);this.spawnEnemy("leech",t.pos.clone().add(r),!0)}if(t.isBoss){this.time.hitStop(.09),this.time.slowMo(.3,.7),this.rig.addTrauma(.8),this.screenFx.flash("#fff3d6",.5,350),this.sfx.bossDown(),this.platform.hapticNotify("success"),this.ui.showBanner(it("banner_croc_dead"));for(let a=0;a<6;a++){const r=new T((Math.random()-.5)*4,0,(Math.random()-.5)*4);this.spawnPickup(a===0?"melon":"orange",t.pos.clone().add(r))}}else this.time.hitStop(.028),this.rig.addTrauma(.1),Math.random()<.1&&this.spawnPickup("orange",t.pos.clone())}addScore(t){const e=1+Math.max(0,this.combo-1)*.1;this.score+=Math.round(t*e)}zenBurst(){const t=this.capybara;if(!t)return;this.harmony=0;const e=this.stats.zenMaestro?18:15;this.spawnRing(t.pos,e,.55,16769674,.8),this.spawnRing(t.pos,e*.7,.4,16777215,.6),this.screenFx.flash("#fffbe8",.6,300),this.rig.addTrauma(.65),this.rig.addFovKick(8),this.time.hitStop(.05),this.sfx.zenBurst(),this.platform.haptic("heavy"),this.platform.hapticNotify("success"),this.ui.showBanner(it("banner_zenburst")),t.heal(this.stats.zenMaestro?30:15),this.particles.burst(t.pos.clone().setY(1),{count:Math.round(50*this.particleScale),color:16769674,color2:10354632,speed:12,up:6,size:.6,life:1,gravity:-6});for(const n of[...this.enemies])if(Math.hypot(n.pos.x-t.pos.x,n.pos.z-t.pos.z)<e+n.stats.radius){const a=new T(n.pos.x-t.pos.x,0,n.pos.z-t.pos.z).normalize();this.damageEnemy(n,t.stats.auraDamage*3,a)}for(const n of[...this.towers]){if(!n.alive)continue;Math.hypot(n.pos.x-t.pos.x,n.pos.z-t.pos.z)<e+n.state.radius&&this.damageTower(n,t.stats.auraDamage*3)}this.addScore(50)}useSkill(){if(this.state!=="playing"||this.dying||!this.runSkill||this.skillCdTimer>0||this.puddleDash)return;const t=Ln(this.runSkill);this.skillCdTimer=_l(t,this.skillLevel),this.input.setSkillCooldown(1),this.runSkill==="zenwave"?this.castZenWave(this.skillLevel):this.runSkill==="vortex"?this.castVortex(this.skillLevel):this.runSkill==="shield"?this.castShield(this.skillLevel):this.runSkill==="breath"?this.castBreath(this.skillLevel):this.castPuddle(this.skillLevel),this.platform.haptic("medium")}castZenWave(t){const e=this.capybara,n=[9,11,13][t-1],i=e.stats.auraDamage*4;this.spawnRing(e.pos,n,.5,10354632,.85),this.spawnRing(e.pos,n*.72,.4,16777215,.6),this.screenFx.flash("#eaffef",.45,220),this.rig.addTrauma(.5),this.rig.addFovKick(6),this.time.hitStop(.04),this.sfx.zenBurst();for(const a of[...this.enemies]){if(!a.alive)continue;const r=a.pos.x-e.pos.x,o=a.pos.z-e.pos.z;if(Math.hypot(r,o)>n+a.stats.radius)continue;const l=new T(r,0,o).normalize();a.stunTimer=Math.max(a.stunTimer,a.isBoss?.4:.8),a.isBoss||a.kb.addScaledVector(l,10),this.damageEnemy(a,i,l),this.particles.burst(a.pos.clone().setY(1.2),{count:5,color:16769674,speed:3,up:3.5,size:.3,life:.4,gravity:-2})}for(const a of[...this.towers])a.alive&&Math.hypot(a.pos.x-e.pos.x,a.pos.z-e.pos.z)<n+a.state.radius&&this.damageTower(a,i*.75);t>=3&&e.heal(10)}castVortex(t){const e=this.capybara,n=new T(this.input.move.x,0,this.input.move.y);n.lengthSq()<.01&&n.set(Math.sin(e.yaw),0,Math.cos(e.yaw)),n.normalize();const i=t>=3?2:1,a=t>=3?10:8,r=e.stats.dashDamage*1.5*(t>=2?2:1),o=i===1?[0]:[-.45,.45];for(const l of o){const c=n.clone().applyAxisAngle(new T(0,1,0),l),h=new Ut,d=new Jt(new ls(.42,1),new je({color:16754238,flatShading:!0,emissive:5580800}));h.add(d);const f=new Jt(new ei(.05,.07,.16,5),new je({color:7049021,flatShading:!0}));f.position.y=.46,h.add(f),h.position.copy(e.pos).setY(1.1),this.scene.add(h),this.vortices.push({mesh:h,t:0,dur:a/14*2,from:e.pos.clone(),dir:c,range:a,dmg:r,hits:new Set})}this.sfx.dash(),this.particles.burst(e.pos.clone().setY(1.2),{count:10,color:16754238,color2:16769674,speed:4,up:2,size:.35,life:.35,gravity:-3})}castPuddle(t){const e=this.capybara,n=new T(this.input.move.x,0,this.input.move.y);n.lengthSq()<.01&&n.set(Math.sin(e.yaw),0,Math.cos(e.yaw)),n.normalize();const i=e.pos.clone(),a=i.clone().addScaledVector(n,12),r=Math.hypot(a.x,a.z),o=this.arenaRadius()-2;if(r>o){const l=o/r;a.x*=l,a.z*=l}a.y=0,this.puddleDash={t:0,dur:.25,from:i,to:a,level:t},e.invulnTimer=Math.max(e.invulnTimer,.3),this.sfx.dash(),this.particles.burst(i.clone().setY(.6),{count:14,color:8308991,speed:5,up:2,size:.4,life:.4,gravity:-3})}castShield(t){const e=this.capybara;this.shieldTimer=3,this.spawnRing(e.pos,2.2,.4,8308991,.7),this.sfx.pulse(),this.floatText.spawn(e.pos.clone().setY(2),"🛡️","#7ec8ff",1.2)}castBreath(t){const e=this.capybara;this.breathTimer=1.2,e.invulnTimer=Math.max(e.invulnTimer,1.2),this.spawnRing(e.pos,8,.5,10354632,.6),this.sfx.zenBurst(),this.floatText.spawn(e.pos.clone().setY(2.2),"🌬️","#9dffc8",1.2)}ensureShieldMesh(){this.shieldMesh||(this.shieldMesh=new Jt(new cs(1,12,10),new Le({color:8308991,transparent:!0,opacity:.22,depthWrite:!1})),this.scene.add(this.shieldMesh))}spawnPuddle(t,e){const n=e>=3?3.5:3,i=new Jt(new ei(n,n,.06,22),new Le({color:7189465,transparent:!0,opacity:.5,depthWrite:!1}));i.position.set(t.x,.06,t.z),this.scene.add(i),this.puddles.push({mesh:i,pos:t.clone(),r:n,life:4,slow:e>=3?.3:.5,burn:e>=3?4:0}),this.spawnRing(t,n,.35,8308991,.6)}clearSkillEntities(){for(const t of this.vortices)this.scene.remove(t.mesh);this.vortices.length=0;for(const t of this.puddles)this.scene.remove(t.mesh);this.puddles.length=0,this.shieldTimer=0,this.breathTimer=0,this.shieldMesh&&(this.shieldMesh.visible=!1)}updateSkills(t){this.skillCdTimer=Math.max(0,this.skillCdTimer-t),this.shieldTimer=Math.max(0,this.shieldTimer-t);const e=this.breathTimer>0;if(this.breathTimer=Math.max(0,this.breathTimer-t),this.shieldTimer>0&&this.capybara?(this.ensureShieldMesh(),this.shieldMesh.visible=!0,this.shieldMesh.position.copy(this.capybara.pos).setY(1.1),this.shieldMesh.scale.setScalar(1.6+Math.sin(this.shieldTimer*10)*.06)):this.shieldMesh&&(this.shieldMesh.visible=!1),e&&this.capybara)for(const n of[...this.enemies]){const i=this.capybara.pos.x-n.pos.x,a=this.capybara.pos.z-n.pos.z,r=Math.hypot(i,a);r>.5&&(n.pos.x+=i/r*4*t,n.pos.z+=a/r*4*t)}for(let n=this.vortices.length-1;n>=0;n--){const i=this.vortices[n];i.t+=t;const a=i.t/i.dur,r=new T;if(a<.5)r.copy(i.from).addScaledVector(i.dir,a*2*i.range);else{r.copy(i.from).addScaledVector(i.dir,(1-(a-.5)*2)*i.range);for(let o=this.pickups.length-1;o>=0;o--){const l=this.pickups[o];l.kind!=="xp"&&Math.hypot(l.pos.x-r.x,l.pos.z-r.z)<1.9&&(this.collectPickup(l),l.despawn(),this.pickups.splice(o,1),this.pickupPools[l.kind].push(l))}}if(i.mesh.position.set(r.x,1.1+Math.sin(i.t*14)*.12,r.z),i.mesh.rotation.y+=t*12,a<.55){for(const o of[...this.enemies])if(!(!o.alive||i.hits.has(o))&&Math.hypot(o.pos.x-r.x,o.pos.z-r.z)<o.stats.radius+1){i.hits.add(o);const l=new T(o.pos.x-r.x,0,o.pos.z-r.z).normalize();this.damageEnemy(o,i.dmg,l)}}i.t>=i.dur&&(this.scene.remove(i.mesh),this.vortices.splice(n,1))}for(let n=this.puddles.length-1;n>=0;n--){const i=this.puddles[n];if(i.life-=t,i.mesh.material.opacity=.5*Math.min(1,i.life/.6),i.life<=0){this.scene.remove(i.mesh),this.puddles.splice(n,1);continue}if(i.burn>0){for(const a of[...this.enemies])if(a.alive&&!(Math.hypot(a.pos.x-i.pos.x,a.pos.z-i.pos.z)>=i.r+a.stats.radius*.5))if(a.hp-=i.burn*t,a.bar.set(a.hpFraction),a.hp<=0){const r=new T(a.pos.x-this.capybara.pos.x,0,a.pos.z-this.capybara.pos.z).normalize();this.killEnemy(a,r)}else Math.random()<t*3&&this.particles.burst(a.pos.clone().setY(.6),{count:2,color:8308991,speed:2,up:2,size:.25,life:.3,gravity:-2})}}}updateTowers(t){const e=this.capybara;for(const n of this.towers){if(n.update(t),!e||!n.alive)continue;const i=Math.hypot(n.pos.x-e.pos.x,n.pos.z-e.pos.z);n.pulseTimer-=t,n.pulseTimer<=0&&i>2.5&&i<n.state.range&&(n.pulseTimer=n.state.fireCooldown*(.8+Math.random()*.4),n.onFire?.(n.pos.clone().setY(2.4),new T().subVectors(e.pos,n.pos)))}}updatePond(t){const e=this.capybara;if(!(!e||this.dying)&&Ga(e.pos.x,e.pos.z,.2)){e.hp<e.stats.maxHp&&(e.heal(dg*t),Math.random()<t*6&&this.particles.burst(e.pos.clone().setY(.3),{count:Math.round(2*this.particleScale),color:9109464,speed:1.5,up:2.5,size:.35,life:.6,gravity:-3}));for(const n of this.enemies)n.isBoss&&Ga(n.pos.x,n.pos.z)&&(n.hp=Math.min(n.maxHp,n.hp+fg*t),n.bar.set(n.hpFraction))}}updateContacts(){const t=this.capybara;if(!(!t||this.dying))for(const e of this.enemies){if(e.attackCd>0)continue;const n=e.pos.x-t.pos.x,i=e.pos.z-t.pos.z,a=e.stats.radius+t.radius;if(n*n+i*i>a*a)continue;const r=new T(-n,0,-i).normalize();if(e.type==="wasp"){e.attackCd=99,this.waspDetonated=!0,!t.invulnerable&&t.takeHit(e.stats.damage,r.multiplyScalar(1.3))&&this.screenFx.damageVignette(.5),this.particles.burst(e.pos.clone().setY(1.5),{count:Math.round(18*this.particleScale),color:16106776,color2:16739133,speed:8,up:3,size:.45,life:.5,gravity:-4}),this.sfx.hit(),this.rig.addTrauma(.3),this.killEnemy(e,r),t.hp<=0&&this.startDying();continue}const o=e.type==="leech",l=t.hp;e.attackCd=.9;const c=e.isBoss&&e.crocState==="lunge"?1.35:e.type==="hedgehog"&&e.hedgeState==="curl"?1.6:1,h=e.stats.damage*c,d=t.takeHit(h,r.clone().multiplyScalar(e.isBoss?1.6:1));if(d&&t.stats.thorns>0&&e.alive&&this.damageEnemy(e,h*t.stats.thorns,r.clone().negate()),d&&this.shieldTimer>0&&e.alive&&this.damageEnemy(e,h*.6,r.clone().negate()),d&&o){const f=Math.min(l-t.hp,l);e.hp=Math.min(e.maxHp,e.hp+f*.7),e.bar.set(e.hpFraction),this.particles.burst(e.pos.clone().setY(1),{count:Math.round(5*this.particleScale),color:11889317,speed:3,up:2,size:.3,life:.4,gravity:-3})}d&&e.isBoss&&e.crocState==="lunge"&&(this.time.hitStop(.05),this.rig.addTrauma(.7)),t.hp<=0&&this.startDying()}}startDying(){const t=this.capybara;!t||this.dying||(this.dying=!0,this.deathTimer=1.15,this.time.slowMo(.22,1),t.rig.group.visible=!1,this.auraDisc.visible=!1,this.particles.burst(t.pos.clone().setY(1),{count:Math.round(46*this.particleScale),color:10120005,color2:16766830,speed:9,up:5,size:.6,life:.9}),this.screenFx.damageVignette(1),this.screenFx.flash("#ff8d7a",.35,500),this.rig.addTrauma(.9),this.sfx.gameOver(),this.platform.hapticNotify("error"),this.music.setIntensity(0))}finalizeGameOver(){this.state="gameover",this.clearThreatIndicators();const t=this.score>this.save.bestScore;t&&(this.save.bestScore=this.score),this.runTime>this.save.bestTime&&(this.save.bestTime=this.runTime),this.wave>this.save.bestWave&&(this.save.bestWave=this.wave),this.save.oranges+=this.runOranges,this.dailyMode&&this.recordDaily(),this.persist(),this.ui.showGameOver({score:this.score,time:this.runTime,wave:Math.max(1,this.wave),fruits:this.fruits,kills:this.kills,maxCombo:this.maxCombo,newRecord:t,orangesEarned:this.runOranges,daily:this.dailyMode,dailyBest:this.save.dailyBest[zs()]??this.score,dailyNew:this.dailyNewRecord,dailyStreak:this.dailyMode?this.save.dailyStreak:void 0,tip:this.resultTip()})}resultTip(){if(this.wave<=2)return it("tip_wave1");if(!this.runSkill)return it("tip_noskill");switch(this.runSkill){case"zenwave":return it("tip_zenwave");case"vortex":return it("tip_vortex");case"puddle":return it("tip_puddle");case"shield":return it("tip_shield");case"breath":return it("tip_breath");default:return it("tip_default")}}update(t){const e=t>0?1/t:60;this.fpsEma+=(e-this.fpsEma)*.05,this.perfCheckTimer-=t,this.perfCheckTimer<=0&&(this.perfCheckTimer=2.5,this.fpsEma<50&&this.qualityTier<3&&(this.qualityTier++,this.applyQualityTier())),this.input.update();const n=this.time.update(t);switch(this.state){case"menu":this.updateMenu(t);break;case"playing":this.updatePlaying(n,t);break;case"gameover":this.particles.update(t*.4),this.world.update(t),this.floatText.update(this.rig.camera,window.innerWidth,window.innerHeight,t);break;case"upgrade":break;case"paused":this.input.consumePause()&&this.togglePause();break}this.music.update()}applyQualityTier(){const t=window.devicePixelRatio||1,e=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,n=Math.min(e?1.5:2,t),i=[n,n,1.5,1];this.renderer.setPixelRatio(i[this.qualityTier]),this.particleScale=[1,.7,.5,.35][this.qualityTier],this.rig.setShakeEnabled(this.qualityTier<3),this.renderer.shadowMap.enabled=this.qualityTier===0,this.renderer.shadowMap.needsUpdate=!0,this.world?.setQuality(this.qualityTier)}updateMenu(t){const e=this.menuCapybara;e&&(e.update(t,new Rt(0,0)),this.rig.menuOrbit(e.pos,t)),this.world.update(t),this.particles.update(t),this.floatText.update(this.rig.camera,window.innerWidth,window.innerHeight,t),this.input.consumePause(),this.input.consumeDash()}updatePlaying(t,e){const n=this.capybara;if(n){if(this.tutorialHold||this.hintHold){this.clearThreatIndicators();return}if(this.input.consumePause()){this.togglePause();return}if(this.dying){if(this.deathTimer-=e,this.deathTimer<=0){this.finalizeGameOver();return}}else{if(this.runTime+=t,this.input.consumeDash()&&n.tryDash(this.input.move)&&this.tutorialActive&&this.tutorialStep===1&&this.tutorialAdvance(),this.input.consumeSkill()&&this.useSkill(),n.secondWindTriggered&&(n.secondWindTriggered=!1,this.ui.showBanner(it("banner_secondwind")),this.spawnRing(n.pos,6,.45,16751280,.7),this.screenFx.flash("#ffd7e0",.5,250),this.rig.addTrauma(.4),this.sfx.zenBurst(),this.floatText.spawn(n.pos.clone().setY(2.2),"💗","#ff9ab0",1.4)),n.damageReduce=this.shieldTimer>0?.7:0,this.puddleDash){const i=this.puddleDash;i.t+=t;const a=Math.min(1,i.t/i.dur);n.pos.lerpVectors(i.from,i.to,a),n.invulnTimer=Math.max(n.invulnTimer,.05),a>=1&&(this.spawnPuddle(i.to,i.level),i.level>=2&&this.spawnPuddle(i.from,i.level),this.puddleDash=null)}if(n.dashing&&Math.random()<.7&&this.particles.burst(n.pos.clone().setY(.2),{count:Math.round(2*this.particleScale),color:14272931,speed:1.5,up:1,size:.4,life:.3,gravity:-3}),n.update(t,this.input.move,this.camTarget),n.dashing){for(const i of[...this.enemies]){if(!i.alive||this.dashHits.has(i))continue;if(Math.hypot(i.pos.x-n.pos.x,i.pos.z-n.pos.z)<i.stats.radius+n.radius+.3){if(this.dashHits.add(i),i.type==="hedgehog"&&i.hedgeState==="curl"){this.sfx.hit(),this.rig.addTrauma(.15),this.particles.burst(i.pos.clone().setY(.8),{count:6,color:14272931,speed:4,up:2,size:.3,life:.3,gravity:-3}),this.floatText.spawn(i.pos,"clang!","#d9c9a3",.9);continue}this.damageEnemy(i,this.dashDamage(),n.dashDir),this.stats.pawVortex&&i.alive&&i.kb.addScaledVector(n.dashDir,6),this.time.hitStop(.03),this.rig.addTrauma(.2)}}for(const i of[...this.towers]){if(!i.alive||this.dashTowerHits.has(i))continue;Math.hypot(i.pos.x-n.pos.x,i.pos.z-n.pos.z)<i.state.radius+n.radius+.4&&(this.dashTowerHits.add(i),this.damageTower(i,this.dashDamage()),this.time.hitStop(.03),this.rig.addTrauma(.25))}}if(this.stats.regenRate>0&&n.hp<n.stats.maxHp&&(this.regenAccum+=this.stats.regenRate*t,this.regenAccum>=1)){const i=Math.floor(this.regenAccum);this.regenAccum-=i,n.heal(i)}n.hp<=0&&!this.dying&&this.startDying(),this.updatePhases(t),this.updateAura(t),this.updateSkills(t),this.runSkill&&this.input.setSkillCooldown(this.skillCdTimer/_l(Ln(this.runSkill),this.skillLevel)),this.updateEnemies(t),this.updateTowers(t),this.updateShots(t),this.updateKois(t),this.updatePond(t),this.updateContacts(),this.updatePickups(t),this.barTimer-=t,this.barTimer<=0&&(this.barTimer=.1,n.updateBar()),this.combo>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.combo=0)),this.harmony>=100&&this.zenBurst()}this.rig.follow(n.pos,n.vel,e,!1,this.arenaRadius()),this.updateThreatIndicators(),this.particles.update(t),this.updateRings(t),this.world.update(e),this.floatText.update(this.rig.camera,window.innerWidth,window.innerHeight,e),this.ui.updateHud({hp:n.hp,maxHp:n.stats.maxHp,xp:this.xp,xpNeeded:this.xpNeeded,level:this.level,harmony:this.harmony,score:this.score,combo:this.combo,wave:this.wave,phaseKey:this.phaseKey,time:this.runTime,runOranges:this.runOranges},n.dashCooldownFraction)}}updateEnemies(t){const e=this.capybara,n=this.enemies;for(let i=0;i<n.length;i++){const a=n[i];for(let r=i+1;r<n.length;r++){const o=n[r],l=o.pos.x-a.pos.x,c=o.pos.z-a.pos.z,h=(a.stats.radius+o.stats.radius)*.9,d=l*l+c*c;if(d<h*h&&d>1e-4){const f=Math.sqrt(d),m=(h-f)*.5,g=l/f,v=c/f;a.isBoss||(a.pos.x-=g*m,a.pos.z-=v*m),o.isBoss||(o.pos.x+=g*m,o.pos.z+=v*m)}}}for(const i of n){i.slowMul=1;for(const a of this.puddles)if(Math.hypot(i.pos.x-a.pos.x,i.pos.z-a.pos.z)<a.r+i.stats.radius*.5){i.slowMul=Math.min(i.slowMul,a.slow);break}}for(const i of n)i.update(t,e.pos,e.radius,this.sepScratch)}updatePickups(t){const e=this.capybara,n=e.stats.magnetRadius;for(let i=this.pickups.length-1;i>=0;i--){const a=this.pickups[i];a.update(t,e.pos,n,e.radius+.4,14)&&(this.collectPickup(a),a.despawn(),this.pickups.splice(i,1),this.pickupPools[a.kind].push(a))}}collectPickup(t){const e=this.capybara;if(t.kind==="xp"){this.xp+=t.def.value*(this.stats.sharpEye?1.15:1),this.particles.burst(t.pos.clone(),{count:4,color:12123998,speed:2.5,up:1.5,size:.3,life:.3,gravity:-2}),this.checkLevelUp();return}this.fruits++,this.tutorialActive&&this.tutorialStep===0&&this.tutorialAdvance();const n=this.stats.luckyChance>0&&Math.random()<this.stats.luckyChance,i=this.eventWave==="festival";let a=t.def.value*(n?3:1)*(i?2:1);this.resonanceActive("harvest")&&(a*=1.25),t.kind==="melon"&&this.stats.melonLove&&(a+=2),this.runOranges+=a,this.harmony=Math.min(100,this.harmony+t.def.harmony*(this.stats.zenMaestro?1.3:1)*(this.breathTimer>0?2:1)),e.heal(t.def.heal),this.addScore(10*this.stats.fruitValue*t.def.value*(i?2:1)*(this.resonanceActive("harvest")?1.25:1)),this.particles.burst(t.pos.clone(),{count:Math.round((t.kind==="melon"?22:12)*this.particleScale),color:t.kind==="melon"?6280030:16754238,color2:16769674,speed:5,up:3,size:.4,life:.5}),this.floatText.spawn(t.pos,`+${a*this.stats.fruitValue}🍊`,t.kind==="melon"?"#8fe08a":"#ffc36e",t.kind==="melon"?1.3:1),n&&(this.floatText.spawn(t.pos.clone().setY(t.pos.y+.9),"×3 🍀","#8fe08a",1.2),this.rig.addTrauma(.08)),i&&this.floatText.spawn(t.pos.clone().setY(t.pos.y+1.5),"×2 🎪","#ffc36e",1.1),t.kind==="melon"?(this.sfx.eatBig(),this.rig.addTrauma(.12),this.time.hitStop(.02)):this.sfx.pickup(this.combo),this.platform.haptic("soft")}}const na="***";function yc(s,t){return!t||typeof t!="object"?structuredClone(s):{...s,...t,settings:{...s.settings,...t.settings??{}},ownedSkins:Array.isArray(t.ownedSkins)?t.ownedSkins:s.ownedSkins,ownedPerks:Array.isArray(t.ownedPerks)?t.ownedPerks:s.ownedPerks,ownedSkills:Array.isArray(t.ownedSkills)?t.ownedSkills:s.ownedSkills,dailyBest:t.dailyBest&&typeof t.dailyBest=="object"?{...s.dailyBest,...t.dailyBest}:s.dailyBest,dailyStreak:typeof t.dailyStreak=="number"?t.dailyStreak:s.dailyStreak,lastDailyKey:typeof t.lastDailyKey=="string"?t.lastDailyKey:s.lastDailyKey,seenHints:Array.isArray(t.seenHints)?t.seenHints:s.seenHints}}class Mc{async load(){try{const t=localStorage.getItem(na);return t?yc(Qr,JSON.parse(t)):null}catch{return null}}async save(t){try{localStorage.setItem(na,JSON.stringify(t))}catch{}}}class qg{tg;local=new Mc;constructor(t){this.tg=t}cloudGet(t){return new Promise(e=>{try{this.tg.CloudStorage.getItem(t,(n,i)=>e(i))}catch{e(null)}})}cloudSet(t,e){return new Promise(n=>{try{this.tg.CloudStorage.setItem(t,e,()=>n())}catch{n()}})}async load(){const[t,e]=await Promise.all([this.cloudGet(na),this.local.load()]);let n=null;if(t)try{n=yc(Qr,JSON.parse(t))}catch{}let i=n??e;return n&&e&&(i=e.runs>=n.runs?e:n,i.settings=e.settings),i}async save(t){await this.local.save(t),await this.cloudSet(na,JSON.stringify(t))}}class Xg{name="browser";hapticsEnabled=!0;constructor(t=!0){this.hapticsEnabled=t}setHapticsEnabled(t){this.hapticsEnabled=t}async init(){}detectLang(){const t=(navigator.language||"en").toLowerCase();return t.startsWith("ru")||t.startsWith("uk")||t.startsWith("be")||t.startsWith("kk")?"ru":"en"}userName(){return null}haptic(t){if(this.hapticsEnabled)try{navigator.vibrate?.(12)}catch{}}hapticNotify(t){if(this.hapticsEnabled)try{t==="success"?navigator.vibrate?.([15,40,15]):t==="error"?navigator.vibrate?.([40,30,40]):navigator.vibrate?.(25)}catch{}}async share(t){try{return navigator.share?(await navigator.share({text:t}),!0):(await navigator.clipboard.writeText(t),!0)}catch{return!1}}addToHomeScreen(){}isTelegram(){return!1}toggleFullscreen(){const t=document;if(t.fullscreenElement)try{t.exitFullscreen?.()?.catch?.(()=>{})}catch{t.webkitExitFullscreen?.()}else{const e=t.documentElement;try{e.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>e.webkitRequestFullscreen?.()),e.requestFullscreen||e.webkitRequestFullscreen?.()}catch{}}}isFullscreen(){return!!(document.fullscreenElement??document.webkitFullscreenElement)}saveAdapter(){return new Mc}applyTheme(){}}const $g="https://t.me/capydzen_game_bot/game";function Yg(){if(window.Telegram?.WebApp)return!0;const s=location.search+location.hash;return/tgWebApp/i.test(s)||/Telegram/i.test(navigator.userAgent)}function Kg(s=2e3){return new Promise(t=>{if(window.Telegram?.WebApp){t(window.Telegram.WebApp);return}const e=a=>{clearTimeout(n),t(a??null)},n=setTimeout(()=>e(null),s),i=document.createElement("script");i.src="https://telegram.org/js/telegram-web-app.js",i.onload=()=>e(window.Telegram?.WebApp),i.onerror=()=>e(null),document.head.appendChild(i)})}class jg{name="telegram";tg;hapticsEnabled=!0;lang;constructor(t,e=!0){this.tg=t,this.hapticsEnabled=e;const n=String(t?.initDataUnsafe?.user?.language_code??"").toLowerCase();this.lang=n.startsWith("ru")||n.startsWith("uk")||n.startsWith("be")||n.startsWith("kk")?"ru":"en"}async init(){const t=this.tg;try{t.ready(),t.expand(),t.disableVerticalSwipes?.();const e=()=>{try{t.lockOrientation?.("landscape")}catch{}};try{const n=t.requestFullscreen?.({immersive:!0});Promise.resolve(n).then(e).catch(()=>{})}catch{}e(),t.onEvent?.("fullscreenChanged",e),this.applyTheme(),t.onEvent?.("safeAreaChanged",()=>this.applySafeArea()),this.applySafeArea()}catch(e){console.warn("[tg] init failed",e)}}applySafeArea(){const t=this.tg.safeAreaInset??this.tg.contentSafeAreaInset;if(!t)return;const e=document.documentElement.style,n=i=>{const a=Number(i);return`${Number.isFinite(a)?Math.max(0,a):0}px`};e.setProperty("--safe-top",n(t.top)),e.setProperty("--safe-bottom",n(t.bottom)),e.setProperty("--safe-left",n(t.left)),e.setProperty("--safe-right",n(t.right))}detectLang(){return this.lang}userName(){const t=this.tg?.initDataUnsafe?.user;return t?t.first_name??null:null}setHapticsEnabled(t){this.hapticsEnabled=t}haptic(t){if(this.hapticsEnabled)try{this.tg.HapticFeedback?.impactOccurred(t)}catch{}}hapticNotify(t){if(this.hapticsEnabled)try{this.tg.HapticFeedback?.notificationOccurred(t)}catch{}}async share(t){const i=`https://t.me/share/url?url=${encodeURIComponent($g)}&text=${encodeURIComponent(t)}`;try{return this.tg.openTelegramLink?(this.tg.openTelegramLink(i),!0):(window.open(i,"_blank"),!0)}catch{try{return navigator.clipboard?.writeText(t),!0}catch{return!1}}}addToHomeScreen(){try{this.tg.addToHomeScreen?.()}catch{}}isTelegram(){return!0}toggleFullscreen(){try{const t=this.tg.requestFullscreen?.({immersive:!0});Promise.resolve(t).then(()=>{try{this.tg.lockOrientation?.("landscape")}catch{}}).catch(()=>{})}catch{}try{this.tg.expand?.()}catch{}try{this.tg.lockOrientation?.("landscape")}catch{}}isFullscreen(){return!0}saveAdapter(){return new qg(this.tg)}applyTheme(){try{const t=this.tg.themeParams??{},e=document.documentElement.style;t.accent_text_color&&e.setProperty("--accent",t.accent_text_color),t.button_color&&e.setProperty("--accent2",t.button_color),e.setProperty("--tg-color-scheme",this.tg.colorScheme==="light"?"light":"dark"),this.tg.setHeaderColor?.("#16281a"),this.tg.setBackgroundColor?.("#16281a")}catch{}}}async function Zg(){const s=document.getElementById("game-canvas"),t=Yg(),e=new xc(t);let n=new Xg,i=null;t&&(i=await Kg(2500),i&&typeof i.ready=="function"&&(n=new jg(i)));const a=n.isTelegram();e.setTelegram(a),await n.init();const r=new Wg(s,n,e);await r.boot(),window.__game=r;const o=document.getElementById("loading-screen");o&&(o.classList.add("fade"),setTimeout(()=>o.remove(),600)),window.addEventListener("contextmenu",l=>l.preventDefault()),a&&(i.onEvent?.("deactivated",()=>{r.state==="playing"&&r.togglePause()}),i.onEvent?.("fullscreenChanged",()=>r.resize()))}Zg().catch(s=>{console.error("Boot failed:",s);const t=document.getElementById("loading-text");t&&(t.textContent=String(s))});
