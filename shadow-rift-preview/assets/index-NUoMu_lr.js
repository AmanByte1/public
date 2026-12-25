(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function gx(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var B0={exports:{}},Vu={},z0={exports:{}},lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Do=Symbol.for("react.element"),_x=Symbol.for("react.portal"),vx=Symbol.for("react.fragment"),yx=Symbol.for("react.strict_mode"),xx=Symbol.for("react.profiler"),Sx=Symbol.for("react.provider"),Mx=Symbol.for("react.context"),Ex=Symbol.for("react.forward_ref"),Tx=Symbol.for("react.suspense"),wx=Symbol.for("react.memo"),Ax=Symbol.for("react.lazy"),Wp=Symbol.iterator;function bx(n){return n===null||typeof n!="object"?null:(n=Wp&&n[Wp]||n["@@iterator"],typeof n=="function"?n:null)}var H0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},G0=Object.assign,V0={};function da(n,e,t){this.props=n,this.context=e,this.refs=V0,this.updater=t||H0}da.prototype.isReactComponent={};da.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};da.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function W0(){}W0.prototype=da.prototype;function ch(n,e,t){this.props=n,this.context=e,this.refs=V0,this.updater=t||H0}var fh=ch.prototype=new W0;fh.constructor=ch;G0(fh,da.prototype);fh.isPureReactComponent=!0;var Xp=Array.isArray,X0=Object.prototype.hasOwnProperty,dh={current:null},j0={key:!0,ref:!0,__self:!0,__source:!0};function K0(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)X0.call(e,i)&&!j0.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Do,type:n,key:s,ref:a,props:r,_owner:dh.current}}function Rx(n,e){return{$$typeof:Do,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function hh(n){return typeof n=="object"&&n!==null&&n.$$typeof===Do}function Cx(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var jp=/\/+/g;function mc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Cx(""+n.key):e.toString(36)}function kl(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case Do:case _x:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+mc(a,0):i,Xp(r)?(t="",n!=null&&(t=n.replace(jp,"$&/")+"/"),kl(r,e,t,"",function(u){return u})):r!=null&&(hh(r)&&(r=Rx(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(jp,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Xp(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+mc(s,o);a+=kl(s,e,t,l,r)}else if(l=bx(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+mc(s,o++),a+=kl(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Vo(n,e,t){if(n==null)return n;var i=[],r=0;return kl(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Lx(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var yn={current:null},Bl={transition:null},Px={ReactCurrentDispatcher:yn,ReactCurrentBatchConfig:Bl,ReactCurrentOwner:dh};function q0(){throw Error("act(...) is not supported in production builds of React.")}lt.Children={map:Vo,forEach:function(n,e,t){Vo(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Vo(n,function(){e++}),e},toArray:function(n){return Vo(n,function(e){return e})||[]},only:function(n){if(!hh(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};lt.Component=da;lt.Fragment=vx;lt.Profiler=xx;lt.PureComponent=ch;lt.StrictMode=yx;lt.Suspense=Tx;lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Px;lt.act=q0;lt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=G0({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=dh.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)X0.call(e,l)&&!j0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:Do,type:n.type,key:r,ref:s,props:i,_owner:a}};lt.createContext=function(n){return n={$$typeof:Mx,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Sx,_context:n},n.Consumer=n};lt.createElement=K0;lt.createFactory=function(n){var e=K0.bind(null,n);return e.type=n,e};lt.createRef=function(){return{current:null}};lt.forwardRef=function(n){return{$$typeof:Ex,render:n}};lt.isValidElement=hh;lt.lazy=function(n){return{$$typeof:Ax,_payload:{_status:-1,_result:n},_init:Lx}};lt.memo=function(n,e){return{$$typeof:wx,type:n,compare:e===void 0?null:e}};lt.startTransition=function(n){var e=Bl.transition;Bl.transition={};try{n()}finally{Bl.transition=e}};lt.unstable_act=q0;lt.useCallback=function(n,e){return yn.current.useCallback(n,e)};lt.useContext=function(n){return yn.current.useContext(n)};lt.useDebugValue=function(){};lt.useDeferredValue=function(n){return yn.current.useDeferredValue(n)};lt.useEffect=function(n,e){return yn.current.useEffect(n,e)};lt.useId=function(){return yn.current.useId()};lt.useImperativeHandle=function(n,e,t){return yn.current.useImperativeHandle(n,e,t)};lt.useInsertionEffect=function(n,e){return yn.current.useInsertionEffect(n,e)};lt.useLayoutEffect=function(n,e){return yn.current.useLayoutEffect(n,e)};lt.useMemo=function(n,e){return yn.current.useMemo(n,e)};lt.useReducer=function(n,e,t){return yn.current.useReducer(n,e,t)};lt.useRef=function(n){return yn.current.useRef(n)};lt.useState=function(n){return yn.current.useState(n)};lt.useSyncExternalStore=function(n,e,t){return yn.current.useSyncExternalStore(n,e,t)};lt.useTransition=function(){return yn.current.useTransition()};lt.version="18.3.1";z0.exports=lt;var q=z0.exports;const wf=gx(q);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nx=q,Ix=Symbol.for("react.element"),Dx=Symbol.for("react.fragment"),Ux=Object.prototype.hasOwnProperty,Fx=Nx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ox={key:!0,ref:!0,__self:!0,__source:!0};function Y0(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)Ux.call(e,i)&&!Ox.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Ix,type:n,key:s,ref:a,props:r,_owner:Fx.current}}Vu.Fragment=Dx;Vu.jsx=Y0;Vu.jsxs=Y0;B0.exports=Vu;var C=B0.exports,Af={},$0={exports:{}},kn={},Z0={exports:{}},J0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(B,F){var z=B.length;B.push(F);e:for(;0<z;){var re=z-1>>>1,le=B[re];if(0<r(le,F))B[re]=F,B[z]=le,z=re;else break e}}function t(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var F=B[0],z=B.pop();if(z!==F){B[0]=z;e:for(var re=0,le=B.length,Pe=le>>>1;re<Pe;){var Z=2*(re+1)-1,ye=B[Z],me=Z+1,Ae=B[me];if(0>r(ye,z))me<le&&0>r(Ae,ye)?(B[re]=Ae,B[me]=z,re=me):(B[re]=ye,B[Z]=z,re=Z);else if(me<le&&0>r(Ae,z))B[re]=Ae,B[me]=z,re=me;else break e}}return F}function r(B,F){var z=B.sortIndex-F.sortIndex;return z!==0?z:B.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],u=[],c=1,d=null,f=3,p=!1,m=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(B){for(var F=t(u);F!==null;){if(F.callback===null)i(u);else if(F.startTime<=B)i(u),F.sortIndex=F.expirationTime,e(l,F);else break;F=t(u)}}function S(B){if(y=!1,x(B),!m)if(t(l)!==null)m=!0,te(T);else{var F=t(u);F!==null&&k(S,F.startTime-B)}}function T(B,F){m=!1,y&&(y=!1,h(M),M=-1),p=!0;var z=f;try{for(x(F),d=t(l);d!==null&&(!(d.expirationTime>F)||B&&!D());){var re=d.callback;if(typeof re=="function"){d.callback=null,f=d.priorityLevel;var le=re(d.expirationTime<=F);F=n.unstable_now(),typeof le=="function"?d.callback=le:d===t(l)&&i(l),x(F)}else i(l);d=t(l)}if(d!==null)var Pe=!0;else{var Z=t(u);Z!==null&&k(S,Z.startTime-F),Pe=!1}return Pe}finally{d=null,f=z,p=!1}}var w=!1,_=null,M=-1,P=5,b=-1;function D(){return!(n.unstable_now()-b<P)}function O(){if(_!==null){var B=n.unstable_now();b=B;var F=!0;try{F=_(!0,B)}finally{F?N():(w=!1,_=null)}}else w=!1}var N;if(typeof v=="function")N=function(){v(O)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,V=W.port2;W.port1.onmessage=O,N=function(){V.postMessage(null)}}else N=function(){g(O,0)};function te(B){_=B,w||(w=!0,N())}function k(B,F){M=g(function(){B(n.unstable_now())},F)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(B){B.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,te(T))},n.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<B?Math.floor(1e3/B):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(B){switch(f){case 1:case 2:case 3:var F=3;break;default:F=f}var z=f;f=F;try{return B()}finally{f=z}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(B,F){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var z=f;f=B;try{return F()}finally{f=z}},n.unstable_scheduleCallback=function(B,F,z){var re=n.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?re+z:re):z=re,B){case 1:var le=-1;break;case 2:le=250;break;case 5:le=1073741823;break;case 4:le=1e4;break;default:le=5e3}return le=z+le,B={id:c++,callback:F,priorityLevel:B,startTime:z,expirationTime:le,sortIndex:-1},z>re?(B.sortIndex=z,e(u,B),t(l)===null&&B===t(u)&&(y?(h(M),M=-1):y=!0,k(S,z-re))):(B.sortIndex=le,e(l,B),m||p||(m=!0,te(T))),B},n.unstable_shouldYield=D,n.unstable_wrapCallback=function(B){var F=f;return function(){var z=f;f=F;try{return B.apply(this,arguments)}finally{f=z}}}})(J0);Z0.exports=J0;var kx=Z0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bx=q,Fn=kx;function _e(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Q0=new Set,oo={};function cs(n,e){Qs(n,e),Qs(n+"Capture",e)}function Qs(n,e){for(oo[n]=e,n=0;n<e.length;n++)Q0.add(e[n])}var Ji=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bf=Object.prototype.hasOwnProperty,zx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Kp={},qp={};function Hx(n){return bf.call(qp,n)?!0:bf.call(Kp,n)?!1:zx.test(n)?qp[n]=!0:(Kp[n]=!0,!1)}function Gx(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function Vx(n,e,t,i){if(e===null||typeof e>"u"||Gx(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function xn(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var rn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){rn[n]=new xn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];rn[e]=new xn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){rn[n]=new xn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){rn[n]=new xn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){rn[n]=new xn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){rn[n]=new xn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){rn[n]=new xn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){rn[n]=new xn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){rn[n]=new xn(n,5,!1,n.toLowerCase(),null,!1,!1)});var ph=/[\-:]([a-z])/g;function mh(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(ph,mh);rn[e]=new xn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(ph,mh);rn[e]=new xn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(ph,mh);rn[e]=new xn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){rn[n]=new xn(n,1,!1,n.toLowerCase(),null,!1,!1)});rn.xlinkHref=new xn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){rn[n]=new xn(n,1,!1,n.toLowerCase(),null,!0,!0)});function gh(n,e,t,i){var r=rn.hasOwnProperty(e)?rn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Vx(e,t,r,i)&&(t=null),i||r===null?Hx(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var ir=Bx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Wo=Symbol.for("react.element"),Ls=Symbol.for("react.portal"),Ps=Symbol.for("react.fragment"),_h=Symbol.for("react.strict_mode"),Rf=Symbol.for("react.profiler"),e_=Symbol.for("react.provider"),t_=Symbol.for("react.context"),vh=Symbol.for("react.forward_ref"),Cf=Symbol.for("react.suspense"),Lf=Symbol.for("react.suspense_list"),yh=Symbol.for("react.memo"),dr=Symbol.for("react.lazy"),n_=Symbol.for("react.offscreen"),Yp=Symbol.iterator;function Ma(n){return n===null||typeof n!="object"?null:(n=Yp&&n[Yp]||n["@@iterator"],typeof n=="function"?n:null)}var It=Object.assign,gc;function Ha(n){if(gc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);gc=e&&e[1]||""}return`
`+gc+n}var _c=!1;function vc(n,e){if(!n||_c)return"";_c=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{_c=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Ha(n):""}function Wx(n){switch(n.tag){case 5:return Ha(n.type);case 16:return Ha("Lazy");case 13:return Ha("Suspense");case 19:return Ha("SuspenseList");case 0:case 2:case 15:return n=vc(n.type,!1),n;case 11:return n=vc(n.type.render,!1),n;case 1:return n=vc(n.type,!0),n;default:return""}}function Pf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Ps:return"Fragment";case Ls:return"Portal";case Rf:return"Profiler";case _h:return"StrictMode";case Cf:return"Suspense";case Lf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case t_:return(n.displayName||"Context")+".Consumer";case e_:return(n._context.displayName||"Context")+".Provider";case vh:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case yh:return e=n.displayName||null,e!==null?e:Pf(n.type)||"Memo";case dr:e=n._payload,n=n._init;try{return Pf(n(e))}catch{}}return null}function Xx(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Pf(e);case 8:return e===_h?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Lr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function i_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function jx(n){var e=i_(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Xo(n){n._valueTracker||(n._valueTracker=jx(n))}function r_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=i_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function su(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Nf(n,e){var t=e.checked;return It({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function $p(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Lr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function s_(n,e){e=e.checked,e!=null&&gh(n,"checked",e,!1)}function If(n,e){s_(n,e);var t=Lr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Df(n,e.type,t):e.hasOwnProperty("defaultValue")&&Df(n,e.type,Lr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Zp(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Df(n,e,t){(e!=="number"||su(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Ga=Array.isArray;function Ws(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Lr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Uf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(_e(91));return It({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Jp(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(_e(92));if(Ga(t)){if(1<t.length)throw Error(_e(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Lr(t)}}function a_(n,e){var t=Lr(e.value),i=Lr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Qp(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function o_(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ff(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?o_(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var jo,l_=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(jo=jo||document.createElement("div"),jo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=jo.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function lo(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var qa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Kx=["Webkit","ms","Moz","O"];Object.keys(qa).forEach(function(n){Kx.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),qa[e]=qa[n]})});function u_(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||qa.hasOwnProperty(n)&&qa[n]?(""+e).trim():e+"px"}function c_(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=u_(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var qx=It({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Of(n,e){if(e){if(qx[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(_e(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(_e(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(_e(61))}if(e.style!=null&&typeof e.style!="object")throw Error(_e(62))}}function kf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Bf=null;function xh(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var zf=null,Xs=null,js=null;function em(n){if(n=Oo(n)){if(typeof zf!="function")throw Error(_e(280));var e=n.stateNode;e&&(e=qu(e),zf(n.stateNode,n.type,e))}}function f_(n){Xs?js?js.push(n):js=[n]:Xs=n}function d_(){if(Xs){var n=Xs,e=js;if(js=Xs=null,em(n),e)for(n=0;n<e.length;n++)em(e[n])}}function h_(n,e){return n(e)}function p_(){}var yc=!1;function m_(n,e,t){if(yc)return n(e,t);yc=!0;try{return h_(n,e,t)}finally{yc=!1,(Xs!==null||js!==null)&&(p_(),d_())}}function uo(n,e){var t=n.stateNode;if(t===null)return null;var i=qu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(_e(231,e,typeof t));return t}var Hf=!1;if(Ji)try{var Ea={};Object.defineProperty(Ea,"passive",{get:function(){Hf=!0}}),window.addEventListener("test",Ea,Ea),window.removeEventListener("test",Ea,Ea)}catch{Hf=!1}function Yx(n,e,t,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Ya=!1,au=null,ou=!1,Gf=null,$x={onError:function(n){Ya=!0,au=n}};function Zx(n,e,t,i,r,s,a,o,l){Ya=!1,au=null,Yx.apply($x,arguments)}function Jx(n,e,t,i,r,s,a,o,l){if(Zx.apply(this,arguments),Ya){if(Ya){var u=au;Ya=!1,au=null}else throw Error(_e(198));ou||(ou=!0,Gf=u)}}function fs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function g_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function tm(n){if(fs(n)!==n)throw Error(_e(188))}function Qx(n){var e=n.alternate;if(!e){if(e=fs(n),e===null)throw Error(_e(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return tm(r),n;if(s===i)return tm(r),e;s=s.sibling}throw Error(_e(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(_e(189))}}if(t.alternate!==i)throw Error(_e(190))}if(t.tag!==3)throw Error(_e(188));return t.stateNode.current===t?n:e}function __(n){return n=Qx(n),n!==null?v_(n):null}function v_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=v_(n);if(e!==null)return e;n=n.sibling}return null}var y_=Fn.unstable_scheduleCallback,nm=Fn.unstable_cancelCallback,eS=Fn.unstable_shouldYield,tS=Fn.unstable_requestPaint,kt=Fn.unstable_now,nS=Fn.unstable_getCurrentPriorityLevel,Sh=Fn.unstable_ImmediatePriority,x_=Fn.unstable_UserBlockingPriority,lu=Fn.unstable_NormalPriority,iS=Fn.unstable_LowPriority,S_=Fn.unstable_IdlePriority,Wu=null,bi=null;function rS(n){if(bi&&typeof bi.onCommitFiberRoot=="function")try{bi.onCommitFiberRoot(Wu,n,void 0,(n.current.flags&128)===128)}catch{}}var li=Math.clz32?Math.clz32:oS,sS=Math.log,aS=Math.LN2;function oS(n){return n>>>=0,n===0?32:31-(sS(n)/aS|0)|0}var Ko=64,qo=4194304;function Va(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function uu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=Va(o):(s&=a,s!==0&&(i=Va(s)))}else a=t&~r,a!==0?i=Va(a):s!==0&&(i=Va(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-li(e),r=1<<t,i|=n[t],e&=~r;return i}function lS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-li(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=lS(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function Vf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function M_(){var n=Ko;return Ko<<=1,!(Ko&4194240)&&(Ko=64),n}function xc(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Uo(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-li(e),n[e]=t}function cS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-li(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Mh(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-li(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var St=0;function E_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var T_,Eh,w_,A_,b_,Wf=!1,Yo=[],Mr=null,Er=null,Tr=null,co=new Map,fo=new Map,gr=[],fS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function im(n,e){switch(n){case"focusin":case"focusout":Mr=null;break;case"dragenter":case"dragleave":Er=null;break;case"mouseover":case"mouseout":Tr=null;break;case"pointerover":case"pointerout":co.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":fo.delete(e.pointerId)}}function Ta(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Oo(e),e!==null&&Eh(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function dS(n,e,t,i,r){switch(e){case"focusin":return Mr=Ta(Mr,n,e,t,i,r),!0;case"dragenter":return Er=Ta(Er,n,e,t,i,r),!0;case"mouseover":return Tr=Ta(Tr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return co.set(s,Ta(co.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,fo.set(s,Ta(fo.get(s)||null,n,e,t,i,r)),!0}return!1}function R_(n){var e=Zr(n.target);if(e!==null){var t=fs(e);if(t!==null){if(e=t.tag,e===13){if(e=g_(t),e!==null){n.blockedOn=e,b_(n.priority,function(){w_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function zl(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Xf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Bf=i,t.target.dispatchEvent(i),Bf=null}else return e=Oo(t),e!==null&&Eh(e),n.blockedOn=t,!1;e.shift()}return!0}function rm(n,e,t){zl(n)&&t.delete(e)}function hS(){Wf=!1,Mr!==null&&zl(Mr)&&(Mr=null),Er!==null&&zl(Er)&&(Er=null),Tr!==null&&zl(Tr)&&(Tr=null),co.forEach(rm),fo.forEach(rm)}function wa(n,e){n.blockedOn===e&&(n.blockedOn=null,Wf||(Wf=!0,Fn.unstable_scheduleCallback(Fn.unstable_NormalPriority,hS)))}function ho(n){function e(r){return wa(r,n)}if(0<Yo.length){wa(Yo[0],n);for(var t=1;t<Yo.length;t++){var i=Yo[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Mr!==null&&wa(Mr,n),Er!==null&&wa(Er,n),Tr!==null&&wa(Tr,n),co.forEach(e),fo.forEach(e),t=0;t<gr.length;t++)i=gr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<gr.length&&(t=gr[0],t.blockedOn===null);)R_(t),t.blockedOn===null&&gr.shift()}var Ks=ir.ReactCurrentBatchConfig,cu=!0;function pS(n,e,t,i){var r=St,s=Ks.transition;Ks.transition=null;try{St=1,Th(n,e,t,i)}finally{St=r,Ks.transition=s}}function mS(n,e,t,i){var r=St,s=Ks.transition;Ks.transition=null;try{St=4,Th(n,e,t,i)}finally{St=r,Ks.transition=s}}function Th(n,e,t,i){if(cu){var r=Xf(n,e,t,i);if(r===null)Lc(n,e,i,fu,t),im(n,i);else if(dS(r,n,e,t,i))i.stopPropagation();else if(im(n,i),e&4&&-1<fS.indexOf(n)){for(;r!==null;){var s=Oo(r);if(s!==null&&T_(s),s=Xf(n,e,t,i),s===null&&Lc(n,e,i,fu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Lc(n,e,i,null,t)}}var fu=null;function Xf(n,e,t,i){if(fu=null,n=xh(i),n=Zr(n),n!==null)if(e=fs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=g_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return fu=n,null}function C_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(nS()){case Sh:return 1;case x_:return 4;case lu:case iS:return 16;case S_:return 536870912;default:return 16}default:return 16}}var xr=null,wh=null,Hl=null;function L_(){if(Hl)return Hl;var n,e=wh,t=e.length,i,r="value"in xr?xr.value:xr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return Hl=r.slice(n,1<i?1-i:void 0)}function Gl(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function $o(){return!0}function sm(){return!1}function Bn(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?$o:sm,this.isPropagationStopped=sm,this}return It(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=$o)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=$o)},persist:function(){},isPersistent:$o}),e}var ha={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ah=Bn(ha),Fo=It({},ha,{view:0,detail:0}),gS=Bn(Fo),Sc,Mc,Aa,Xu=It({},Fo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bh,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Aa&&(Aa&&n.type==="mousemove"?(Sc=n.screenX-Aa.screenX,Mc=n.screenY-Aa.screenY):Mc=Sc=0,Aa=n),Sc)},movementY:function(n){return"movementY"in n?n.movementY:Mc}}),am=Bn(Xu),_S=It({},Xu,{dataTransfer:0}),vS=Bn(_S),yS=It({},Fo,{relatedTarget:0}),Ec=Bn(yS),xS=It({},ha,{animationName:0,elapsedTime:0,pseudoElement:0}),SS=Bn(xS),MS=It({},ha,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),ES=Bn(MS),TS=It({},ha,{data:0}),om=Bn(TS),wS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},AS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function RS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=bS[n])?!!e[n]:!1}function bh(){return RS}var CS=It({},Fo,{key:function(n){if(n.key){var e=wS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Gl(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?AS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bh,charCode:function(n){return n.type==="keypress"?Gl(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Gl(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),LS=Bn(CS),PS=It({},Xu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lm=Bn(PS),NS=It({},Fo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bh}),IS=Bn(NS),DS=It({},ha,{propertyName:0,elapsedTime:0,pseudoElement:0}),US=Bn(DS),FS=It({},Xu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),OS=Bn(FS),kS=[9,13,27,32],Rh=Ji&&"CompositionEvent"in window,$a=null;Ji&&"documentMode"in document&&($a=document.documentMode);var BS=Ji&&"TextEvent"in window&&!$a,P_=Ji&&(!Rh||$a&&8<$a&&11>=$a),um=" ",cm=!1;function N_(n,e){switch(n){case"keyup":return kS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function I_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ns=!1;function zS(n,e){switch(n){case"compositionend":return I_(e);case"keypress":return e.which!==32?null:(cm=!0,um);case"textInput":return n=e.data,n===um&&cm?null:n;default:return null}}function HS(n,e){if(Ns)return n==="compositionend"||!Rh&&N_(n,e)?(n=L_(),Hl=wh=xr=null,Ns=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return P_&&e.locale!=="ko"?null:e.data;default:return null}}var GS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!GS[n.type]:e==="textarea"}function D_(n,e,t,i){f_(i),e=du(e,"onChange"),0<e.length&&(t=new Ah("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Za=null,po=null;function VS(n){X_(n,0)}function ju(n){var e=Us(n);if(r_(e))return n}function WS(n,e){if(n==="change")return e}var U_=!1;if(Ji){var Tc;if(Ji){var wc="oninput"in document;if(!wc){var dm=document.createElement("div");dm.setAttribute("oninput","return;"),wc=typeof dm.oninput=="function"}Tc=wc}else Tc=!1;U_=Tc&&(!document.documentMode||9<document.documentMode)}function hm(){Za&&(Za.detachEvent("onpropertychange",F_),po=Za=null)}function F_(n){if(n.propertyName==="value"&&ju(po)){var e=[];D_(e,po,n,xh(n)),m_(VS,e)}}function XS(n,e,t){n==="focusin"?(hm(),Za=e,po=t,Za.attachEvent("onpropertychange",F_)):n==="focusout"&&hm()}function jS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return ju(po)}function KS(n,e){if(n==="click")return ju(e)}function qS(n,e){if(n==="input"||n==="change")return ju(e)}function YS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var fi=typeof Object.is=="function"?Object.is:YS;function mo(n,e){if(fi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!bf.call(e,r)||!fi(n[r],e[r]))return!1}return!0}function pm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function mm(n,e){var t=pm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=pm(t)}}function O_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?O_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function k_(){for(var n=window,e=su();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=su(n.document)}return e}function Ch(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function $S(n){var e=k_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&O_(t.ownerDocument.documentElement,t)){if(i!==null&&Ch(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=mm(t,s);var a=mm(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ZS=Ji&&"documentMode"in document&&11>=document.documentMode,Is=null,jf=null,Ja=null,Kf=!1;function gm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Kf||Is==null||Is!==su(i)||(i=Is,"selectionStart"in i&&Ch(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ja&&mo(Ja,i)||(Ja=i,i=du(jf,"onSelect"),0<i.length&&(e=new Ah("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Is)))}function Zo(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Ds={animationend:Zo("Animation","AnimationEnd"),animationiteration:Zo("Animation","AnimationIteration"),animationstart:Zo("Animation","AnimationStart"),transitionend:Zo("Transition","TransitionEnd")},Ac={},B_={};Ji&&(B_=document.createElement("div").style,"AnimationEvent"in window||(delete Ds.animationend.animation,delete Ds.animationiteration.animation,delete Ds.animationstart.animation),"TransitionEvent"in window||delete Ds.transitionend.transition);function Ku(n){if(Ac[n])return Ac[n];if(!Ds[n])return n;var e=Ds[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in B_)return Ac[n]=e[t];return n}var z_=Ku("animationend"),H_=Ku("animationiteration"),G_=Ku("animationstart"),V_=Ku("transitionend"),W_=new Map,_m="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Or(n,e){W_.set(n,e),cs(e,[n])}for(var bc=0;bc<_m.length;bc++){var Rc=_m[bc],JS=Rc.toLowerCase(),QS=Rc[0].toUpperCase()+Rc.slice(1);Or(JS,"on"+QS)}Or(z_,"onAnimationEnd");Or(H_,"onAnimationIteration");Or(G_,"onAnimationStart");Or("dblclick","onDoubleClick");Or("focusin","onFocus");Or("focusout","onBlur");Or(V_,"onTransitionEnd");Qs("onMouseEnter",["mouseout","mouseover"]);Qs("onMouseLeave",["mouseout","mouseover"]);Qs("onPointerEnter",["pointerout","pointerover"]);Qs("onPointerLeave",["pointerout","pointerover"]);cs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));cs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));cs("onBeforeInput",["compositionend","keypress","textInput","paste"]);cs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));cs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));cs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),eM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Wa));function vm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,Jx(i,e,void 0,n),n.currentTarget=null}function X_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;vm(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;vm(r,o,u),s=l}}}if(ou)throw n=Gf,ou=!1,Gf=null,n}function bt(n,e){var t=e[Jf];t===void 0&&(t=e[Jf]=new Set);var i=n+"__bubble";t.has(i)||(j_(e,n,2,!1),t.add(i))}function Cc(n,e,t){var i=0;e&&(i|=4),j_(t,n,i,e)}var Jo="_reactListening"+Math.random().toString(36).slice(2);function go(n){if(!n[Jo]){n[Jo]=!0,Q0.forEach(function(t){t!=="selectionchange"&&(eM.has(t)||Cc(t,!1,n),Cc(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Jo]||(e[Jo]=!0,Cc("selectionchange",!1,e))}}function j_(n,e,t,i){switch(C_(e)){case 1:var r=pS;break;case 4:r=mS;break;default:r=Th}t=r.bind(null,e,t,n),r=void 0,!Hf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Lc(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Zr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}m_(function(){var u=s,c=xh(t),d=[];e:{var f=W_.get(n);if(f!==void 0){var p=Ah,m=n;switch(n){case"keypress":if(Gl(t)===0)break e;case"keydown":case"keyup":p=LS;break;case"focusin":m="focus",p=Ec;break;case"focusout":m="blur",p=Ec;break;case"beforeblur":case"afterblur":p=Ec;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=vS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=IS;break;case z_:case H_:case G_:p=SS;break;case V_:p=US;break;case"scroll":p=gS;break;case"wheel":p=OS;break;case"copy":case"cut":case"paste":p=ES;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=lm}var y=(e&4)!==0,g=!y&&n==="scroll",h=y?f!==null?f+"Capture":null:f;y=[];for(var v=u,x;v!==null;){x=v;var S=x.stateNode;if(x.tag===5&&S!==null&&(x=S,h!==null&&(S=uo(v,h),S!=null&&y.push(_o(v,S,x)))),g)break;v=v.return}0<y.length&&(f=new p(f,m,null,t,c),d.push({event:f,listeners:y}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==Bf&&(m=t.relatedTarget||t.fromElement)&&(Zr(m)||m[Qi]))break e;if((p||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=u,m=m?Zr(m):null,m!==null&&(g=fs(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(y=am,S="onMouseLeave",h="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(y=lm,S="onPointerLeave",h="onPointerEnter",v="pointer"),g=p==null?f:Us(p),x=m==null?f:Us(m),f=new y(S,v+"leave",p,t,c),f.target=g,f.relatedTarget=x,S=null,Zr(c)===u&&(y=new y(h,v+"enter",m,t,c),y.target=x,y.relatedTarget=g,S=y),g=S,p&&m)t:{for(y=p,h=m,v=0,x=y;x;x=hs(x))v++;for(x=0,S=h;S;S=hs(S))x++;for(;0<v-x;)y=hs(y),v--;for(;0<x-v;)h=hs(h),x--;for(;v--;){if(y===h||h!==null&&y===h.alternate)break t;y=hs(y),h=hs(h)}y=null}else y=null;p!==null&&ym(d,f,p,y,!1),m!==null&&g!==null&&ym(d,g,m,y,!0)}}e:{if(f=u?Us(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var T=WS;else if(fm(f))if(U_)T=qS;else{T=jS;var w=XS}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(T=KS);if(T&&(T=T(n,u))){D_(d,T,t,c);break e}w&&w(n,f,u),n==="focusout"&&(w=f._wrapperState)&&w.controlled&&f.type==="number"&&Df(f,"number",f.value)}switch(w=u?Us(u):window,n){case"focusin":(fm(w)||w.contentEditable==="true")&&(Is=w,jf=u,Ja=null);break;case"focusout":Ja=jf=Is=null;break;case"mousedown":Kf=!0;break;case"contextmenu":case"mouseup":case"dragend":Kf=!1,gm(d,t,c);break;case"selectionchange":if(ZS)break;case"keydown":case"keyup":gm(d,t,c)}var _;if(Rh)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Ns?N_(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(P_&&t.locale!=="ko"&&(Ns||M!=="onCompositionStart"?M==="onCompositionEnd"&&Ns&&(_=L_()):(xr=c,wh="value"in xr?xr.value:xr.textContent,Ns=!0)),w=du(u,M),0<w.length&&(M=new om(M,n,null,t,c),d.push({event:M,listeners:w}),_?M.data=_:(_=I_(t),_!==null&&(M.data=_)))),(_=BS?zS(n,t):HS(n,t))&&(u=du(u,"onBeforeInput"),0<u.length&&(c=new om("onBeforeInput","beforeinput",null,t,c),d.push({event:c,listeners:u}),c.data=_))}X_(d,e)})}function _o(n,e,t){return{instance:n,listener:e,currentTarget:t}}function du(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=uo(n,t),s!=null&&i.unshift(_o(n,s,r)),s=uo(n,e),s!=null&&i.push(_o(n,s,r))),n=n.return}return i}function hs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function ym(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=uo(t,s),l!=null&&a.unshift(_o(t,l,o))):r||(l=uo(t,s),l!=null&&a.push(_o(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var tM=/\r\n?/g,nM=/\u0000|\uFFFD/g;function xm(n){return(typeof n=="string"?n:""+n).replace(tM,`
`).replace(nM,"")}function Qo(n,e,t){if(e=xm(e),xm(n)!==e&&t)throw Error(_e(425))}function hu(){}var qf=null,Yf=null;function $f(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Zf=typeof setTimeout=="function"?setTimeout:void 0,iM=typeof clearTimeout=="function"?clearTimeout:void 0,Sm=typeof Promise=="function"?Promise:void 0,rM=typeof queueMicrotask=="function"?queueMicrotask:typeof Sm<"u"?function(n){return Sm.resolve(null).then(n).catch(sM)}:Zf;function sM(n){setTimeout(function(){throw n})}function Pc(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),ho(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);ho(e)}function wr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Mm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var pa=Math.random().toString(36).slice(2),Ti="__reactFiber$"+pa,vo="__reactProps$"+pa,Qi="__reactContainer$"+pa,Jf="__reactEvents$"+pa,aM="__reactListeners$"+pa,oM="__reactHandles$"+pa;function Zr(n){var e=n[Ti];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Qi]||t[Ti]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Mm(n);n!==null;){if(t=n[Ti])return t;n=Mm(n)}return e}n=t,t=n.parentNode}return null}function Oo(n){return n=n[Ti]||n[Qi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Us(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(_e(33))}function qu(n){return n[vo]||null}var Qf=[],Fs=-1;function kr(n){return{current:n}}function Rt(n){0>Fs||(n.current=Qf[Fs],Qf[Fs]=null,Fs--)}function wt(n,e){Fs++,Qf[Fs]=n.current,n.current=e}var Pr={},hn=kr(Pr),En=kr(!1),ns=Pr;function ea(n,e){var t=n.type.contextTypes;if(!t)return Pr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Tn(n){return n=n.childContextTypes,n!=null}function pu(){Rt(En),Rt(hn)}function Em(n,e,t){if(hn.current!==Pr)throw Error(_e(168));wt(hn,e),wt(En,t)}function K_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(_e(108,Xx(n)||"Unknown",r));return It({},t,i)}function mu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Pr,ns=hn.current,wt(hn,n),wt(En,En.current),!0}function Tm(n,e,t){var i=n.stateNode;if(!i)throw Error(_e(169));t?(n=K_(n,e,ns),i.__reactInternalMemoizedMergedChildContext=n,Rt(En),Rt(hn),wt(hn,n)):Rt(En),wt(En,t)}var Vi=null,Yu=!1,Nc=!1;function q_(n){Vi===null?Vi=[n]:Vi.push(n)}function lM(n){Yu=!0,q_(n)}function Br(){if(!Nc&&Vi!==null){Nc=!0;var n=0,e=St;try{var t=Vi;for(St=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Vi=null,Yu=!1}catch(r){throw Vi!==null&&(Vi=Vi.slice(n+1)),y_(Sh,Br),r}finally{St=e,Nc=!1}}return null}var Os=[],ks=0,gu=null,_u=0,Gn=[],Vn=0,is=null,Xi=1,ji="";function Yr(n,e){Os[ks++]=_u,Os[ks++]=gu,gu=n,_u=e}function Y_(n,e,t){Gn[Vn++]=Xi,Gn[Vn++]=ji,Gn[Vn++]=is,is=n;var i=Xi;n=ji;var r=32-li(i)-1;i&=~(1<<r),t+=1;var s=32-li(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Xi=1<<32-li(e)+r|t<<r|i,ji=s+n}else Xi=1<<s|t<<r|i,ji=n}function Lh(n){n.return!==null&&(Yr(n,1),Y_(n,1,0))}function Ph(n){for(;n===gu;)gu=Os[--ks],Os[ks]=null,_u=Os[--ks],Os[ks]=null;for(;n===is;)is=Gn[--Vn],Gn[Vn]=null,ji=Gn[--Vn],Gn[Vn]=null,Xi=Gn[--Vn],Gn[Vn]=null}var Un=null,Dn=null,Lt=!1,ri=null;function $_(n,e){var t=Wn(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function wm(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Un=n,Dn=wr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Un=n,Dn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=is!==null?{id:Xi,overflow:ji}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Wn(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Un=n,Dn=null,!0):!1;default:return!1}}function ed(n){return(n.mode&1)!==0&&(n.flags&128)===0}function td(n){if(Lt){var e=Dn;if(e){var t=e;if(!wm(n,e)){if(ed(n))throw Error(_e(418));e=wr(t.nextSibling);var i=Un;e&&wm(n,e)?$_(i,t):(n.flags=n.flags&-4097|2,Lt=!1,Un=n)}}else{if(ed(n))throw Error(_e(418));n.flags=n.flags&-4097|2,Lt=!1,Un=n}}}function Am(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Un=n}function el(n){if(n!==Un)return!1;if(!Lt)return Am(n),Lt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!$f(n.type,n.memoizedProps)),e&&(e=Dn)){if(ed(n))throw Z_(),Error(_e(418));for(;e;)$_(n,e),e=wr(e.nextSibling)}if(Am(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(_e(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Dn=wr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Dn=null}}else Dn=Un?wr(n.stateNode.nextSibling):null;return!0}function Z_(){for(var n=Dn;n;)n=wr(n.nextSibling)}function ta(){Dn=Un=null,Lt=!1}function Nh(n){ri===null?ri=[n]:ri.push(n)}var uM=ir.ReactCurrentBatchConfig;function ba(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(_e(309));var i=t.stateNode}if(!i)throw Error(_e(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(_e(284));if(!t._owner)throw Error(_e(290,n))}return n}function tl(n,e){throw n=Object.prototype.toString.call(e),Error(_e(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function bm(n){var e=n._init;return e(n._payload)}function J_(n){function e(h,v){if(n){var x=h.deletions;x===null?(h.deletions=[v],h.flags|=16):x.push(v)}}function t(h,v){if(!n)return null;for(;v!==null;)e(h,v),v=v.sibling;return null}function i(h,v){for(h=new Map;v!==null;)v.key!==null?h.set(v.key,v):h.set(v.index,v),v=v.sibling;return h}function r(h,v){return h=Cr(h,v),h.index=0,h.sibling=null,h}function s(h,v,x){return h.index=x,n?(x=h.alternate,x!==null?(x=x.index,x<v?(h.flags|=2,v):x):(h.flags|=2,v)):(h.flags|=1048576,v)}function a(h){return n&&h.alternate===null&&(h.flags|=2),h}function o(h,v,x,S){return v===null||v.tag!==6?(v=Bc(x,h.mode,S),v.return=h,v):(v=r(v,x),v.return=h,v)}function l(h,v,x,S){var T=x.type;return T===Ps?c(h,v,x.props.children,S,x.key):v!==null&&(v.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===dr&&bm(T)===v.type)?(S=r(v,x.props),S.ref=ba(h,v,x),S.return=h,S):(S=Yl(x.type,x.key,x.props,null,h.mode,S),S.ref=ba(h,v,x),S.return=h,S)}function u(h,v,x,S){return v===null||v.tag!==4||v.stateNode.containerInfo!==x.containerInfo||v.stateNode.implementation!==x.implementation?(v=zc(x,h.mode,S),v.return=h,v):(v=r(v,x.children||[]),v.return=h,v)}function c(h,v,x,S,T){return v===null||v.tag!==7?(v=ts(x,h.mode,S,T),v.return=h,v):(v=r(v,x),v.return=h,v)}function d(h,v,x){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Bc(""+v,h.mode,x),v.return=h,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Wo:return x=Yl(v.type,v.key,v.props,null,h.mode,x),x.ref=ba(h,null,v),x.return=h,x;case Ls:return v=zc(v,h.mode,x),v.return=h,v;case dr:var S=v._init;return d(h,S(v._payload),x)}if(Ga(v)||Ma(v))return v=ts(v,h.mode,x,null),v.return=h,v;tl(h,v)}return null}function f(h,v,x,S){var T=v!==null?v.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return T!==null?null:o(h,v,""+x,S);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Wo:return x.key===T?l(h,v,x,S):null;case Ls:return x.key===T?u(h,v,x,S):null;case dr:return T=x._init,f(h,v,T(x._payload),S)}if(Ga(x)||Ma(x))return T!==null?null:c(h,v,x,S,null);tl(h,x)}return null}function p(h,v,x,S,T){if(typeof S=="string"&&S!==""||typeof S=="number")return h=h.get(x)||null,o(v,h,""+S,T);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Wo:return h=h.get(S.key===null?x:S.key)||null,l(v,h,S,T);case Ls:return h=h.get(S.key===null?x:S.key)||null,u(v,h,S,T);case dr:var w=S._init;return p(h,v,x,w(S._payload),T)}if(Ga(S)||Ma(S))return h=h.get(x)||null,c(v,h,S,T,null);tl(v,S)}return null}function m(h,v,x,S){for(var T=null,w=null,_=v,M=v=0,P=null;_!==null&&M<x.length;M++){_.index>M?(P=_,_=null):P=_.sibling;var b=f(h,_,x[M],S);if(b===null){_===null&&(_=P);break}n&&_&&b.alternate===null&&e(h,_),v=s(b,v,M),w===null?T=b:w.sibling=b,w=b,_=P}if(M===x.length)return t(h,_),Lt&&Yr(h,M),T;if(_===null){for(;M<x.length;M++)_=d(h,x[M],S),_!==null&&(v=s(_,v,M),w===null?T=_:w.sibling=_,w=_);return Lt&&Yr(h,M),T}for(_=i(h,_);M<x.length;M++)P=p(_,h,M,x[M],S),P!==null&&(n&&P.alternate!==null&&_.delete(P.key===null?M:P.key),v=s(P,v,M),w===null?T=P:w.sibling=P,w=P);return n&&_.forEach(function(D){return e(h,D)}),Lt&&Yr(h,M),T}function y(h,v,x,S){var T=Ma(x);if(typeof T!="function")throw Error(_e(150));if(x=T.call(x),x==null)throw Error(_e(151));for(var w=T=null,_=v,M=v=0,P=null,b=x.next();_!==null&&!b.done;M++,b=x.next()){_.index>M?(P=_,_=null):P=_.sibling;var D=f(h,_,b.value,S);if(D===null){_===null&&(_=P);break}n&&_&&D.alternate===null&&e(h,_),v=s(D,v,M),w===null?T=D:w.sibling=D,w=D,_=P}if(b.done)return t(h,_),Lt&&Yr(h,M),T;if(_===null){for(;!b.done;M++,b=x.next())b=d(h,b.value,S),b!==null&&(v=s(b,v,M),w===null?T=b:w.sibling=b,w=b);return Lt&&Yr(h,M),T}for(_=i(h,_);!b.done;M++,b=x.next())b=p(_,h,M,b.value,S),b!==null&&(n&&b.alternate!==null&&_.delete(b.key===null?M:b.key),v=s(b,v,M),w===null?T=b:w.sibling=b,w=b);return n&&_.forEach(function(O){return e(h,O)}),Lt&&Yr(h,M),T}function g(h,v,x,S){if(typeof x=="object"&&x!==null&&x.type===Ps&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Wo:e:{for(var T=x.key,w=v;w!==null;){if(w.key===T){if(T=x.type,T===Ps){if(w.tag===7){t(h,w.sibling),v=r(w,x.props.children),v.return=h,h=v;break e}}else if(w.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===dr&&bm(T)===w.type){t(h,w.sibling),v=r(w,x.props),v.ref=ba(h,w,x),v.return=h,h=v;break e}t(h,w);break}else e(h,w);w=w.sibling}x.type===Ps?(v=ts(x.props.children,h.mode,S,x.key),v.return=h,h=v):(S=Yl(x.type,x.key,x.props,null,h.mode,S),S.ref=ba(h,v,x),S.return=h,h=S)}return a(h);case Ls:e:{for(w=x.key;v!==null;){if(v.key===w)if(v.tag===4&&v.stateNode.containerInfo===x.containerInfo&&v.stateNode.implementation===x.implementation){t(h,v.sibling),v=r(v,x.children||[]),v.return=h,h=v;break e}else{t(h,v);break}else e(h,v);v=v.sibling}v=zc(x,h.mode,S),v.return=h,h=v}return a(h);case dr:return w=x._init,g(h,v,w(x._payload),S)}if(Ga(x))return m(h,v,x,S);if(Ma(x))return y(h,v,x,S);tl(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,v!==null&&v.tag===6?(t(h,v.sibling),v=r(v,x),v.return=h,h=v):(t(h,v),v=Bc(x,h.mode,S),v.return=h,h=v),a(h)):t(h,v)}return g}var na=J_(!0),Q_=J_(!1),vu=kr(null),yu=null,Bs=null,Ih=null;function Dh(){Ih=Bs=yu=null}function Uh(n){var e=vu.current;Rt(vu),n._currentValue=e}function nd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function qs(n,e){yu=n,Ih=Bs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Mn=!0),n.firstContext=null)}function Kn(n){var e=n._currentValue;if(Ih!==n)if(n={context:n,memoizedValue:e,next:null},Bs===null){if(yu===null)throw Error(_e(308));Bs=n,yu.dependencies={lanes:0,firstContext:n}}else Bs=Bs.next=n;return e}var Jr=null;function Fh(n){Jr===null?Jr=[n]:Jr.push(n)}function ev(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Fh(e)):(t.next=r.next,r.next=t),e.interleaved=t,er(n,i)}function er(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var hr=!1;function Oh(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function tv(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Yi(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Ar(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,ht&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,er(n,t)}return r=i.interleaved,r===null?(e.next=e,Fh(i)):(e.next=r.next,r.next=e),i.interleaved=e,er(n,t)}function Vl(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Mh(n,t)}}function Rm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function xu(n,e,t,i){var r=n.updateQueue;hr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var c=n.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==a&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;a=0,c=u=l=null,o=s;do{var f=o.lane,p=o.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=n,y=o;switch(f=e,p=t,y.tag){case 1:if(m=y.payload,typeof m=="function"){d=m.call(p,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=y.payload,f=typeof m=="function"?m.call(p,d,f):m,f==null)break e;d=It({},d,f);break e;case 2:hr=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[o]:f.push(o))}else p={eventTime:p,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=p,l=d):c=c.next=p,a|=f;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=d),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ss|=a,n.lanes=a,n.memoizedState=d}}function Cm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(_e(191,r));r.call(i)}}}var ko={},Ri=kr(ko),yo=kr(ko),xo=kr(ko);function Qr(n){if(n===ko)throw Error(_e(174));return n}function kh(n,e){switch(wt(xo,e),wt(yo,n),wt(Ri,ko),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Ff(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Ff(e,n)}Rt(Ri),wt(Ri,e)}function ia(){Rt(Ri),Rt(yo),Rt(xo)}function nv(n){Qr(xo.current);var e=Qr(Ri.current),t=Ff(e,n.type);e!==t&&(wt(yo,n),wt(Ri,t))}function Bh(n){yo.current===n&&(Rt(Ri),Rt(yo))}var Pt=kr(0);function Su(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ic=[];function zh(){for(var n=0;n<Ic.length;n++)Ic[n]._workInProgressVersionPrimary=null;Ic.length=0}var Wl=ir.ReactCurrentDispatcher,Dc=ir.ReactCurrentBatchConfig,rs=0,Nt=null,Xt=null,$t=null,Mu=!1,Qa=!1,So=0,cM=0;function on(){throw Error(_e(321))}function Hh(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!fi(n[t],e[t]))return!1;return!0}function Gh(n,e,t,i,r,s){if(rs=s,Nt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Wl.current=n===null||n.memoizedState===null?pM:mM,n=t(i,r),Qa){s=0;do{if(Qa=!1,So=0,25<=s)throw Error(_e(301));s+=1,$t=Xt=null,e.updateQueue=null,Wl.current=gM,n=t(i,r)}while(Qa)}if(Wl.current=Eu,e=Xt!==null&&Xt.next!==null,rs=0,$t=Xt=Nt=null,Mu=!1,e)throw Error(_e(300));return n}function Vh(){var n=So!==0;return So=0,n}function Si(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $t===null?Nt.memoizedState=$t=n:$t=$t.next=n,$t}function qn(){if(Xt===null){var n=Nt.alternate;n=n!==null?n.memoizedState:null}else n=Xt.next;var e=$t===null?Nt.memoizedState:$t.next;if(e!==null)$t=e,Xt=n;else{if(n===null)throw Error(_e(310));Xt=n,n={memoizedState:Xt.memoizedState,baseState:Xt.baseState,baseQueue:Xt.baseQueue,queue:Xt.queue,next:null},$t===null?Nt.memoizedState=$t=n:$t=$t.next=n}return $t}function Mo(n,e){return typeof e=="function"?e(n):e}function Uc(n){var e=qn(),t=e.queue;if(t===null)throw Error(_e(311));t.lastRenderedReducer=n;var i=Xt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var c=u.lane;if((rs&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var d={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=d,a=i):l=l.next=d,Nt.lanes|=c,ss|=c}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,fi(i,e.memoizedState)||(Mn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Nt.lanes|=s,ss|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Fc(n){var e=qn(),t=e.queue;if(t===null)throw Error(_e(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);fi(s,e.memoizedState)||(Mn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function iv(){}function rv(n,e){var t=Nt,i=qn(),r=e(),s=!fi(i.memoizedState,r);if(s&&(i.memoizedState=r,Mn=!0),i=i.queue,Wh(ov.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||$t!==null&&$t.memoizedState.tag&1){if(t.flags|=2048,Eo(9,av.bind(null,t,i,r,e),void 0,null),Jt===null)throw Error(_e(349));rs&30||sv(t,e,r)}return r}function sv(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Nt.updateQueue,e===null?(e={lastEffect:null,stores:null},Nt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function av(n,e,t,i){e.value=t,e.getSnapshot=i,lv(e)&&uv(n)}function ov(n,e,t){return t(function(){lv(e)&&uv(n)})}function lv(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!fi(n,t)}catch{return!0}}function uv(n){var e=er(n,1);e!==null&&ui(e,n,1,-1)}function Lm(n){var e=Si();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Mo,lastRenderedState:n},e.queue=n,n=n.dispatch=hM.bind(null,Nt,n),[e.memoizedState,n]}function Eo(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Nt.updateQueue,e===null?(e={lastEffect:null,stores:null},Nt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function cv(){return qn().memoizedState}function Xl(n,e,t,i){var r=Si();Nt.flags|=n,r.memoizedState=Eo(1|e,t,void 0,i===void 0?null:i)}function $u(n,e,t,i){var r=qn();i=i===void 0?null:i;var s=void 0;if(Xt!==null){var a=Xt.memoizedState;if(s=a.destroy,i!==null&&Hh(i,a.deps)){r.memoizedState=Eo(e,t,s,i);return}}Nt.flags|=n,r.memoizedState=Eo(1|e,t,s,i)}function Pm(n,e){return Xl(8390656,8,n,e)}function Wh(n,e){return $u(2048,8,n,e)}function fv(n,e){return $u(4,2,n,e)}function dv(n,e){return $u(4,4,n,e)}function hv(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function pv(n,e,t){return t=t!=null?t.concat([n]):null,$u(4,4,hv.bind(null,e,n),t)}function Xh(){}function mv(n,e){var t=qn();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Hh(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function gv(n,e){var t=qn();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Hh(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function _v(n,e,t){return rs&21?(fi(t,e)||(t=M_(),Nt.lanes|=t,ss|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Mn=!0),n.memoizedState=t)}function fM(n,e){var t=St;St=t!==0&&4>t?t:4,n(!0);var i=Dc.transition;Dc.transition={};try{n(!1),e()}finally{St=t,Dc.transition=i}}function vv(){return qn().memoizedState}function dM(n,e,t){var i=Rr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},yv(n))xv(e,t);else if(t=ev(n,e,t,i),t!==null){var r=vn();ui(t,n,i,r),Sv(t,e,i)}}function hM(n,e,t){var i=Rr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(yv(n))xv(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,fi(o,a)){var l=e.interleaved;l===null?(r.next=r,Fh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=ev(n,e,r,i),t!==null&&(r=vn(),ui(t,n,i,r),Sv(t,e,i))}}function yv(n){var e=n.alternate;return n===Nt||e!==null&&e===Nt}function xv(n,e){Qa=Mu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Sv(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Mh(n,t)}}var Eu={readContext:Kn,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useInsertionEffect:on,useLayoutEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useMutableSource:on,useSyncExternalStore:on,useId:on,unstable_isNewReconciler:!1},pM={readContext:Kn,useCallback:function(n,e){return Si().memoizedState=[n,e===void 0?null:e],n},useContext:Kn,useEffect:Pm,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Xl(4194308,4,hv.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Xl(4194308,4,n,e)},useInsertionEffect:function(n,e){return Xl(4,2,n,e)},useMemo:function(n,e){var t=Si();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Si();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=dM.bind(null,Nt,n),[i.memoizedState,n]},useRef:function(n){var e=Si();return n={current:n},e.memoizedState=n},useState:Lm,useDebugValue:Xh,useDeferredValue:function(n){return Si().memoizedState=n},useTransition:function(){var n=Lm(!1),e=n[0];return n=fM.bind(null,n[1]),Si().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Nt,r=Si();if(Lt){if(t===void 0)throw Error(_e(407));t=t()}else{if(t=e(),Jt===null)throw Error(_e(349));rs&30||sv(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Pm(ov.bind(null,i,s,n),[n]),i.flags|=2048,Eo(9,av.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Si(),e=Jt.identifierPrefix;if(Lt){var t=ji,i=Xi;t=(i&~(1<<32-li(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=So++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=cM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},mM={readContext:Kn,useCallback:mv,useContext:Kn,useEffect:Wh,useImperativeHandle:pv,useInsertionEffect:fv,useLayoutEffect:dv,useMemo:gv,useReducer:Uc,useRef:cv,useState:function(){return Uc(Mo)},useDebugValue:Xh,useDeferredValue:function(n){var e=qn();return _v(e,Xt.memoizedState,n)},useTransition:function(){var n=Uc(Mo)[0],e=qn().memoizedState;return[n,e]},useMutableSource:iv,useSyncExternalStore:rv,useId:vv,unstable_isNewReconciler:!1},gM={readContext:Kn,useCallback:mv,useContext:Kn,useEffect:Wh,useImperativeHandle:pv,useInsertionEffect:fv,useLayoutEffect:dv,useMemo:gv,useReducer:Fc,useRef:cv,useState:function(){return Fc(Mo)},useDebugValue:Xh,useDeferredValue:function(n){var e=qn();return Xt===null?e.memoizedState=n:_v(e,Xt.memoizedState,n)},useTransition:function(){var n=Fc(Mo)[0],e=qn().memoizedState;return[n,e]},useMutableSource:iv,useSyncExternalStore:rv,useId:vv,unstable_isNewReconciler:!1};function ni(n,e){if(n&&n.defaultProps){e=It({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function id(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:It({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Zu={isMounted:function(n){return(n=n._reactInternals)?fs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=vn(),r=Rr(n),s=Yi(i,r);s.payload=e,t!=null&&(s.callback=t),e=Ar(n,s,r),e!==null&&(ui(e,n,r,i),Vl(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=vn(),r=Rr(n),s=Yi(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Ar(n,s,r),e!==null&&(ui(e,n,r,i),Vl(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=vn(),i=Rr(n),r=Yi(t,i);r.tag=2,e!=null&&(r.callback=e),e=Ar(n,r,i),e!==null&&(ui(e,n,i,t),Vl(e,n,i))}};function Nm(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!mo(t,i)||!mo(r,s):!0}function Mv(n,e,t){var i=!1,r=Pr,s=e.contextType;return typeof s=="object"&&s!==null?s=Kn(s):(r=Tn(e)?ns:hn.current,i=e.contextTypes,s=(i=i!=null)?ea(n,r):Pr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Zu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Im(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Zu.enqueueReplaceState(e,e.state,null)}function rd(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Oh(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Kn(s):(s=Tn(e)?ns:hn.current,r.context=ea(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(id(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Zu.enqueueReplaceState(r,r.state,null),xu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function ra(n,e){try{var t="",i=e;do t+=Wx(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Oc(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function sd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var _M=typeof WeakMap=="function"?WeakMap:Map;function Ev(n,e,t){t=Yi(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){wu||(wu=!0,md=i),sd(n,e)},t}function Tv(n,e,t){t=Yi(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){sd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){sd(n,e),typeof i!="function"&&(br===null?br=new Set([this]):br.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function Dm(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new _M;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=PM.bind(null,n,e,t),e.then(n,n))}function Um(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Fm(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Yi(-1,1),e.tag=2,Ar(t,e,1))),t.lanes|=1),n)}var vM=ir.ReactCurrentOwner,Mn=!1;function _n(n,e,t,i){e.child=n===null?Q_(e,null,t,i):na(e,n.child,t,i)}function Om(n,e,t,i,r){t=t.render;var s=e.ref;return qs(e,r),i=Gh(n,e,t,i,s,r),t=Vh(),n!==null&&!Mn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,tr(n,e,r)):(Lt&&t&&Lh(e),e.flags|=1,_n(n,e,i,r),e.child)}function km(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Qh(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,wv(n,e,s,i,r)):(n=Yl(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:mo,t(a,i)&&n.ref===e.ref)return tr(n,e,r)}return e.flags|=1,n=Cr(s,i),n.ref=e.ref,n.return=e,e.child=n}function wv(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(mo(s,i)&&n.ref===e.ref)if(Mn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Mn=!0);else return e.lanes=n.lanes,tr(n,e,r)}return ad(n,e,t,i,r)}function Av(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},wt(Hs,Ln),Ln|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,wt(Hs,Ln),Ln|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,wt(Hs,Ln),Ln|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,wt(Hs,Ln),Ln|=i;return _n(n,e,r,t),e.child}function bv(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function ad(n,e,t,i,r){var s=Tn(t)?ns:hn.current;return s=ea(e,s),qs(e,r),t=Gh(n,e,t,i,s,r),i=Vh(),n!==null&&!Mn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,tr(n,e,r)):(Lt&&i&&Lh(e),e.flags|=1,_n(n,e,t,r),e.child)}function Bm(n,e,t,i,r){if(Tn(t)){var s=!0;mu(e)}else s=!1;if(qs(e,r),e.stateNode===null)jl(n,e),Mv(e,t,i),rd(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=t.contextType;typeof u=="object"&&u!==null?u=Kn(u):(u=Tn(t)?ns:hn.current,u=ea(e,u));var c=t.getDerivedStateFromProps,d=typeof c=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&Im(e,a,i,u),hr=!1;var f=e.memoizedState;a.state=f,xu(e,i,a,r),l=e.memoizedState,o!==i||f!==l||En.current||hr?(typeof c=="function"&&(id(e,t,c,i),l=e.memoizedState),(o=hr||Nm(e,t,o,i,f,l,u))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,tv(n,e),o=e.memoizedProps,u=e.type===e.elementType?o:ni(e.type,o),a.props=u,d=e.pendingProps,f=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=Kn(l):(l=Tn(t)?ns:hn.current,l=ea(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==d||f!==l)&&Im(e,a,i,l),hr=!1,f=e.memoizedState,a.state=f,xu(e,i,a,r);var m=e.memoizedState;o!==d||f!==m||En.current||hr?(typeof p=="function"&&(id(e,t,p,i),m=e.memoizedState),(u=hr||Nm(e,t,u,i,f,m,l)||!1)?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return od(n,e,t,i,s,r)}function od(n,e,t,i,r,s){bv(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Tm(e,t,!1),tr(n,e,s);i=e.stateNode,vM.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=na(e,n.child,null,s),e.child=na(e,null,o,s)):_n(n,e,o,s),e.memoizedState=i.state,r&&Tm(e,t,!0),e.child}function Rv(n){var e=n.stateNode;e.pendingContext?Em(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Em(n,e.context,!1),kh(n,e.containerInfo)}function zm(n,e,t,i,r){return ta(),Nh(r),e.flags|=256,_n(n,e,t,i),e.child}var ld={dehydrated:null,treeContext:null,retryLane:0};function ud(n){return{baseLanes:n,cachePool:null,transitions:null}}function Cv(n,e,t){var i=e.pendingProps,r=Pt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),wt(Pt,r&1),n===null)return td(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=ec(a,i,0,null),n=ts(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=ud(t),e.memoizedState=ld,n):jh(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return yM(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Cr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Cr(o,s):(s=ts(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?ud(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=ld,i}return s=n.child,n=s.sibling,i=Cr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function jh(n,e){return e=ec({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function nl(n,e,t,i){return i!==null&&Nh(i),na(e,n.child,null,t),n=jh(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function yM(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=Oc(Error(_e(422))),nl(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=ec({mode:"visible",children:i.children},r,0,null),s=ts(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&na(e,n.child,null,a),e.child.memoizedState=ud(a),e.memoizedState=ld,s);if(!(e.mode&1))return nl(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(_e(419)),i=Oc(s,i,void 0),nl(n,e,a,i)}if(o=(a&n.childLanes)!==0,Mn||o){if(i=Jt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,er(n,r),ui(i,n,r,-1))}return Jh(),i=Oc(Error(_e(421))),nl(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=NM.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Dn=wr(r.nextSibling),Un=e,Lt=!0,ri=null,n!==null&&(Gn[Vn++]=Xi,Gn[Vn++]=ji,Gn[Vn++]=is,Xi=n.id,ji=n.overflow,is=e),e=jh(e,i.children),e.flags|=4096,e)}function Hm(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),nd(n.return,e,t)}function kc(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Lv(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(_n(n,e,i.children,t),i=Pt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Hm(n,t,e);else if(n.tag===19)Hm(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(wt(Pt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Su(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),kc(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Su(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}kc(e,!0,t,null,s);break;case"together":kc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function jl(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function tr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ss|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(_e(153));if(e.child!==null){for(n=e.child,t=Cr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Cr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function xM(n,e,t){switch(e.tag){case 3:Rv(e),ta();break;case 5:nv(e);break;case 1:Tn(e.type)&&mu(e);break;case 4:kh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;wt(vu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(wt(Pt,Pt.current&1),e.flags|=128,null):t&e.child.childLanes?Cv(n,e,t):(wt(Pt,Pt.current&1),n=tr(n,e,t),n!==null?n.sibling:null);wt(Pt,Pt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Lv(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),wt(Pt,Pt.current),i)break;return null;case 22:case 23:return e.lanes=0,Av(n,e,t)}return tr(n,e,t)}var Pv,cd,Nv,Iv;Pv=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};cd=function(){};Nv=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Qr(Ri.current);var s=null;switch(t){case"input":r=Nf(n,r),i=Nf(n,i),s=[];break;case"select":r=It({},r,{value:void 0}),i=It({},i,{value:void 0}),s=[];break;case"textarea":r=Uf(n,r),i=Uf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=hu)}Of(t,i);var a;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(oo.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(oo.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&bt("scroll",n),s||o===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Iv=function(n,e,t,i){t!==i&&(e.flags|=4)};function Ra(n,e){if(!Lt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function ln(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function SM(n,e,t){var i=e.pendingProps;switch(Ph(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ln(e),null;case 1:return Tn(e.type)&&pu(),ln(e),null;case 3:return i=e.stateNode,ia(),Rt(En),Rt(hn),zh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(el(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ri!==null&&(vd(ri),ri=null))),cd(n,e),ln(e),null;case 5:Bh(e);var r=Qr(xo.current);if(t=e.type,n!==null&&e.stateNode!=null)Nv(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(_e(166));return ln(e),null}if(n=Qr(Ri.current),el(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Ti]=e,i[vo]=s,n=(e.mode&1)!==0,t){case"dialog":bt("cancel",i),bt("close",i);break;case"iframe":case"object":case"embed":bt("load",i);break;case"video":case"audio":for(r=0;r<Wa.length;r++)bt(Wa[r],i);break;case"source":bt("error",i);break;case"img":case"image":case"link":bt("error",i),bt("load",i);break;case"details":bt("toggle",i);break;case"input":$p(i,s),bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},bt("invalid",i);break;case"textarea":Jp(i,s),bt("invalid",i)}Of(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Qo(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Qo(i.textContent,o,n),r=["children",""+o]):oo.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&bt("scroll",i)}switch(t){case"input":Xo(i),Zp(i,s,!0);break;case"textarea":Xo(i),Qp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=hu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=o_(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[Ti]=e,n[vo]=i,Pv(n,e,!1,!1),e.stateNode=n;e:{switch(a=kf(t,i),t){case"dialog":bt("cancel",n),bt("close",n),r=i;break;case"iframe":case"object":case"embed":bt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Wa.length;r++)bt(Wa[r],n);r=i;break;case"source":bt("error",n),r=i;break;case"img":case"image":case"link":bt("error",n),bt("load",n),r=i;break;case"details":bt("toggle",n),r=i;break;case"input":$p(n,i),r=Nf(n,i),bt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=It({},i,{value:void 0}),bt("invalid",n);break;case"textarea":Jp(n,i),r=Uf(n,i),bt("invalid",n);break;default:r=i}Of(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?c_(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&l_(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&lo(n,l):typeof l=="number"&&lo(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(oo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&bt("scroll",n):l!=null&&gh(n,s,l,a))}switch(t){case"input":Xo(n),Zp(n,i,!1);break;case"textarea":Xo(n),Qp(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Lr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Ws(n,!!i.multiple,s,!1):i.defaultValue!=null&&Ws(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=hu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return ln(e),null;case 6:if(n&&e.stateNode!=null)Iv(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(_e(166));if(t=Qr(xo.current),Qr(Ri.current),el(e)){if(i=e.stateNode,t=e.memoizedProps,i[Ti]=e,(s=i.nodeValue!==t)&&(n=Un,n!==null))switch(n.tag){case 3:Qo(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Qo(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Ti]=e,e.stateNode=i}return ln(e),null;case 13:if(Rt(Pt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Lt&&Dn!==null&&e.mode&1&&!(e.flags&128))Z_(),ta(),e.flags|=98560,s=!1;else if(s=el(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(_e(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(_e(317));s[Ti]=e}else ta(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;ln(e),s=!1}else ri!==null&&(vd(ri),ri=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Pt.current&1?jt===0&&(jt=3):Jh())),e.updateQueue!==null&&(e.flags|=4),ln(e),null);case 4:return ia(),cd(n,e),n===null&&go(e.stateNode.containerInfo),ln(e),null;case 10:return Uh(e.type._context),ln(e),null;case 17:return Tn(e.type)&&pu(),ln(e),null;case 19:if(Rt(Pt),s=e.memoizedState,s===null)return ln(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ra(s,!1);else{if(jt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=Su(n),a!==null){for(e.flags|=128,Ra(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return wt(Pt,Pt.current&1|2),e.child}n=n.sibling}s.tail!==null&&kt()>sa&&(e.flags|=128,i=!0,Ra(s,!1),e.lanes=4194304)}else{if(!i)if(n=Su(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Ra(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Lt)return ln(e),null}else 2*kt()-s.renderingStartTime>sa&&t!==1073741824&&(e.flags|=128,i=!0,Ra(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=kt(),e.sibling=null,t=Pt.current,wt(Pt,i?t&1|2:t&1),e):(ln(e),null);case 22:case 23:return Zh(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Ln&1073741824&&(ln(e),e.subtreeFlags&6&&(e.flags|=8192)):ln(e),null;case 24:return null;case 25:return null}throw Error(_e(156,e.tag))}function MM(n,e){switch(Ph(e),e.tag){case 1:return Tn(e.type)&&pu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ia(),Rt(En),Rt(hn),zh(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Bh(e),null;case 13:if(Rt(Pt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(_e(340));ta()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Rt(Pt),null;case 4:return ia(),null;case 10:return Uh(e.type._context),null;case 22:case 23:return Zh(),null;case 24:return null;default:return null}}var il=!1,dn=!1,EM=typeof WeakSet=="function"?WeakSet:Set,Ce=null;function zs(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Ot(n,e,i)}else t.current=null}function fd(n,e,t){try{t()}catch(i){Ot(n,e,i)}}var Gm=!1;function TM(n,e){if(qf=cu,n=k_(),Ch(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,u=0,c=0,d=n,f=null;t:for(;;){for(var p;d!==t||r!==0&&d.nodeType!==3||(o=a+r),d!==s||i!==0&&d.nodeType!==3||(l=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(p=d.firstChild)!==null;)f=d,d=p;for(;;){if(d===n)break t;if(f===t&&++u===r&&(o=a),f===s&&++c===i&&(l=a),(p=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=p}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Yf={focusedElem:n,selectionRange:t},cu=!1,Ce=e;Ce!==null;)if(e=Ce,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ce=n;else for(;Ce!==null;){e=Ce;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var y=m.memoizedProps,g=m.memoizedState,h=e.stateNode,v=h.getSnapshotBeforeUpdate(e.elementType===e.type?y:ni(e.type,y),g);h.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_e(163))}}catch(S){Ot(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,Ce=n;break}Ce=e.return}return m=Gm,Gm=!1,m}function eo(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&fd(e,t,s)}r=r.next}while(r!==i)}}function Ju(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function dd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Dv(n){var e=n.alternate;e!==null&&(n.alternate=null,Dv(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Ti],delete e[vo],delete e[Jf],delete e[aM],delete e[oM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Uv(n){return n.tag===5||n.tag===3||n.tag===4}function Vm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Uv(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function hd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=hu));else if(i!==4&&(n=n.child,n!==null))for(hd(n,e,t),n=n.sibling;n!==null;)hd(n,e,t),n=n.sibling}function pd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(pd(n,e,t),n=n.sibling;n!==null;)pd(n,e,t),n=n.sibling}var en=null,ii=!1;function sr(n,e,t){for(t=t.child;t!==null;)Fv(n,e,t),t=t.sibling}function Fv(n,e,t){if(bi&&typeof bi.onCommitFiberUnmount=="function")try{bi.onCommitFiberUnmount(Wu,t)}catch{}switch(t.tag){case 5:dn||zs(t,e);case 6:var i=en,r=ii;en=null,sr(n,e,t),en=i,ii=r,en!==null&&(ii?(n=en,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):en.removeChild(t.stateNode));break;case 18:en!==null&&(ii?(n=en,t=t.stateNode,n.nodeType===8?Pc(n.parentNode,t):n.nodeType===1&&Pc(n,t),ho(n)):Pc(en,t.stateNode));break;case 4:i=en,r=ii,en=t.stateNode.containerInfo,ii=!0,sr(n,e,t),en=i,ii=r;break;case 0:case 11:case 14:case 15:if(!dn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&fd(t,e,a),r=r.next}while(r!==i)}sr(n,e,t);break;case 1:if(!dn&&(zs(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){Ot(t,e,o)}sr(n,e,t);break;case 21:sr(n,e,t);break;case 22:t.mode&1?(dn=(i=dn)||t.memoizedState!==null,sr(n,e,t),dn=i):sr(n,e,t);break;default:sr(n,e,t)}}function Wm(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new EM),e.forEach(function(i){var r=IM.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Zn(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:en=o.stateNode,ii=!1;break e;case 3:en=o.stateNode.containerInfo,ii=!0;break e;case 4:en=o.stateNode.containerInfo,ii=!0;break e}o=o.return}if(en===null)throw Error(_e(160));Fv(s,a,r),en=null,ii=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Ot(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Ov(e,n),e=e.sibling}function Ov(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Zn(e,n),_i(n),i&4){try{eo(3,n,n.return),Ju(3,n)}catch(y){Ot(n,n.return,y)}try{eo(5,n,n.return)}catch(y){Ot(n,n.return,y)}}break;case 1:Zn(e,n),_i(n),i&512&&t!==null&&zs(t,t.return);break;case 5:if(Zn(e,n),_i(n),i&512&&t!==null&&zs(t,t.return),n.flags&32){var r=n.stateNode;try{lo(r,"")}catch(y){Ot(n,n.return,y)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&s_(r,s),kf(o,a);var u=kf(o,s);for(a=0;a<l.length;a+=2){var c=l[a],d=l[a+1];c==="style"?c_(r,d):c==="dangerouslySetInnerHTML"?l_(r,d):c==="children"?lo(r,d):gh(r,c,d,u)}switch(o){case"input":If(r,s);break;case"textarea":a_(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Ws(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?Ws(r,!!s.multiple,s.defaultValue,!0):Ws(r,!!s.multiple,s.multiple?[]:"",!1))}r[vo]=s}catch(y){Ot(n,n.return,y)}}break;case 6:if(Zn(e,n),_i(n),i&4){if(n.stateNode===null)throw Error(_e(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(y){Ot(n,n.return,y)}}break;case 3:if(Zn(e,n),_i(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{ho(e.containerInfo)}catch(y){Ot(n,n.return,y)}break;case 4:Zn(e,n),_i(n);break;case 13:Zn(e,n),_i(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Yh=kt())),i&4&&Wm(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(dn=(u=dn)||c,Zn(e,n),dn=u):Zn(e,n),_i(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Ce=n,c=n.child;c!==null;){for(d=Ce=c;Ce!==null;){switch(f=Ce,p=f.child,f.tag){case 0:case 11:case 14:case 15:eo(4,f,f.return);break;case 1:zs(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(y){Ot(i,t,y)}}break;case 5:zs(f,f.return);break;case 22:if(f.memoizedState!==null){jm(d);continue}}p!==null?(p.return=f,Ce=p):jm(d)}c=c.sibling}e:for(c=null,d=n;;){if(d.tag===5){if(c===null){c=d;try{r=d.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=d.stateNode,l=d.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=u_("display",a))}catch(y){Ot(n,n.return,y)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(y){Ot(n,n.return,y)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:Zn(e,n),_i(n),i&4&&Wm(n);break;case 21:break;default:Zn(e,n),_i(n)}}function _i(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Uv(t)){var i=t;break e}t=t.return}throw Error(_e(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(lo(r,""),i.flags&=-33);var s=Vm(n);pd(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Vm(n);hd(n,o,a);break;default:throw Error(_e(161))}}catch(l){Ot(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function wM(n,e,t){Ce=n,kv(n)}function kv(n,e,t){for(var i=(n.mode&1)!==0;Ce!==null;){var r=Ce,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||il;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||dn;o=il;var u=dn;if(il=a,(dn=l)&&!u)for(Ce=r;Ce!==null;)a=Ce,l=a.child,a.tag===22&&a.memoizedState!==null?Km(r):l!==null?(l.return=a,Ce=l):Km(r);for(;s!==null;)Ce=s,kv(s),s=s.sibling;Ce=r,il=o,dn=u}Xm(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ce=s):Xm(n)}}function Xm(n){for(;Ce!==null;){var e=Ce;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:dn||Ju(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!dn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:ni(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Cm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Cm(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&ho(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_e(163))}dn||e.flags&512&&dd(e)}catch(f){Ot(e,e.return,f)}}if(e===n){Ce=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ce=t;break}Ce=e.return}}function jm(n){for(;Ce!==null;){var e=Ce;if(e===n){Ce=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ce=t;break}Ce=e.return}}function Km(n){for(;Ce!==null;){var e=Ce;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Ju(4,e)}catch(l){Ot(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ot(e,r,l)}}var s=e.return;try{dd(e)}catch(l){Ot(e,s,l)}break;case 5:var a=e.return;try{dd(e)}catch(l){Ot(e,a,l)}}}catch(l){Ot(e,e.return,l)}if(e===n){Ce=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ce=o;break}Ce=e.return}}var AM=Math.ceil,Tu=ir.ReactCurrentDispatcher,Kh=ir.ReactCurrentOwner,Xn=ir.ReactCurrentBatchConfig,ht=0,Jt=null,Gt=null,nn=0,Ln=0,Hs=kr(0),jt=0,To=null,ss=0,Qu=0,qh=0,to=null,Sn=null,Yh=0,sa=1/0,Gi=null,wu=!1,md=null,br=null,rl=!1,Sr=null,Au=0,no=0,gd=null,Kl=-1,ql=0;function vn(){return ht&6?kt():Kl!==-1?Kl:Kl=kt()}function Rr(n){return n.mode&1?ht&2&&nn!==0?nn&-nn:uM.transition!==null?(ql===0&&(ql=M_()),ql):(n=St,n!==0||(n=window.event,n=n===void 0?16:C_(n.type)),n):1}function ui(n,e,t,i){if(50<no)throw no=0,gd=null,Error(_e(185));Uo(n,t,i),(!(ht&2)||n!==Jt)&&(n===Jt&&(!(ht&2)&&(Qu|=t),jt===4&&_r(n,nn)),wn(n,i),t===1&&ht===0&&!(e.mode&1)&&(sa=kt()+500,Yu&&Br()))}function wn(n,e){var t=n.callbackNode;uS(n,e);var i=uu(n,n===Jt?nn:0);if(i===0)t!==null&&nm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&nm(t),e===1)n.tag===0?lM(qm.bind(null,n)):q_(qm.bind(null,n)),rM(function(){!(ht&6)&&Br()}),t=null;else{switch(E_(i)){case 1:t=Sh;break;case 4:t=x_;break;case 16:t=lu;break;case 536870912:t=S_;break;default:t=lu}t=jv(t,Bv.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Bv(n,e){if(Kl=-1,ql=0,ht&6)throw Error(_e(327));var t=n.callbackNode;if(Ys()&&n.callbackNode!==t)return null;var i=uu(n,n===Jt?nn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=bu(n,i);else{e=i;var r=ht;ht|=2;var s=Hv();(Jt!==n||nn!==e)&&(Gi=null,sa=kt()+500,es(n,e));do try{CM();break}catch(o){zv(n,o)}while(!0);Dh(),Tu.current=s,ht=r,Gt!==null?e=0:(Jt=null,nn=0,e=jt)}if(e!==0){if(e===2&&(r=Vf(n),r!==0&&(i=r,e=_d(n,r))),e===1)throw t=To,es(n,0),_r(n,i),wn(n,kt()),t;if(e===6)_r(n,i);else{if(r=n.current.alternate,!(i&30)&&!bM(r)&&(e=bu(n,i),e===2&&(s=Vf(n),s!==0&&(i=s,e=_d(n,s))),e===1))throw t=To,es(n,0),_r(n,i),wn(n,kt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(_e(345));case 2:$r(n,Sn,Gi);break;case 3:if(_r(n,i),(i&130023424)===i&&(e=Yh+500-kt(),10<e)){if(uu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){vn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Zf($r.bind(null,n,Sn,Gi),e);break}$r(n,Sn,Gi);break;case 4:if(_r(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-li(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=kt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*AM(i/1960))-i,10<i){n.timeoutHandle=Zf($r.bind(null,n,Sn,Gi),i);break}$r(n,Sn,Gi);break;case 5:$r(n,Sn,Gi);break;default:throw Error(_e(329))}}}return wn(n,kt()),n.callbackNode===t?Bv.bind(null,n):null}function _d(n,e){var t=to;return n.current.memoizedState.isDehydrated&&(es(n,e).flags|=256),n=bu(n,e),n!==2&&(e=Sn,Sn=t,e!==null&&vd(e)),n}function vd(n){Sn===null?Sn=n:Sn.push.apply(Sn,n)}function bM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!fi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function _r(n,e){for(e&=~qh,e&=~Qu,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-li(e),i=1<<t;n[t]=-1,e&=~i}}function qm(n){if(ht&6)throw Error(_e(327));Ys();var e=uu(n,0);if(!(e&1))return wn(n,kt()),null;var t=bu(n,e);if(n.tag!==0&&t===2){var i=Vf(n);i!==0&&(e=i,t=_d(n,i))}if(t===1)throw t=To,es(n,0),_r(n,e),wn(n,kt()),t;if(t===6)throw Error(_e(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,$r(n,Sn,Gi),wn(n,kt()),null}function $h(n,e){var t=ht;ht|=1;try{return n(e)}finally{ht=t,ht===0&&(sa=kt()+500,Yu&&Br())}}function as(n){Sr!==null&&Sr.tag===0&&!(ht&6)&&Ys();var e=ht;ht|=1;var t=Xn.transition,i=St;try{if(Xn.transition=null,St=1,n)return n()}finally{St=i,Xn.transition=t,ht=e,!(ht&6)&&Br()}}function Zh(){Ln=Hs.current,Rt(Hs)}function es(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,iM(t)),Gt!==null)for(t=Gt.return;t!==null;){var i=t;switch(Ph(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&pu();break;case 3:ia(),Rt(En),Rt(hn),zh();break;case 5:Bh(i);break;case 4:ia();break;case 13:Rt(Pt);break;case 19:Rt(Pt);break;case 10:Uh(i.type._context);break;case 22:case 23:Zh()}t=t.return}if(Jt=n,Gt=n=Cr(n.current,null),nn=Ln=e,jt=0,To=null,qh=Qu=ss=0,Sn=to=null,Jr!==null){for(e=0;e<Jr.length;e++)if(t=Jr[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}Jr=null}return n}function zv(n,e){do{var t=Gt;try{if(Dh(),Wl.current=Eu,Mu){for(var i=Nt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Mu=!1}if(rs=0,$t=Xt=Nt=null,Qa=!1,So=0,Kh.current=null,t===null||t.return===null){jt=1,To=e,Gt=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=nn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=o,d=c.tag;if(!(c.mode&1)&&(d===0||d===11||d===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=Um(a);if(p!==null){p.flags&=-257,Fm(p,a,o,s,e),p.mode&1&&Dm(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var y=new Set;y.add(l),e.updateQueue=y}else m.add(l);break e}else{if(!(e&1)){Dm(s,u,e),Jh();break e}l=Error(_e(426))}}else if(Lt&&o.mode&1){var g=Um(a);if(g!==null){!(g.flags&65536)&&(g.flags|=256),Fm(g,a,o,s,e),Nh(ra(l,o));break e}}s=l=ra(l,o),jt!==4&&(jt=2),to===null?to=[s]:to.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=Ev(s,l,e);Rm(s,h);break e;case 1:o=l;var v=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(br===null||!br.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=Tv(s,o,e);Rm(s,S);break e}}s=s.return}while(s!==null)}Vv(t)}catch(T){e=T,Gt===t&&t!==null&&(Gt=t=t.return);continue}break}while(!0)}function Hv(){var n=Tu.current;return Tu.current=Eu,n===null?Eu:n}function Jh(){(jt===0||jt===3||jt===2)&&(jt=4),Jt===null||!(ss&268435455)&&!(Qu&268435455)||_r(Jt,nn)}function bu(n,e){var t=ht;ht|=2;var i=Hv();(Jt!==n||nn!==e)&&(Gi=null,es(n,e));do try{RM();break}catch(r){zv(n,r)}while(!0);if(Dh(),ht=t,Tu.current=i,Gt!==null)throw Error(_e(261));return Jt=null,nn=0,jt}function RM(){for(;Gt!==null;)Gv(Gt)}function CM(){for(;Gt!==null&&!eS();)Gv(Gt)}function Gv(n){var e=Xv(n.alternate,n,Ln);n.memoizedProps=n.pendingProps,e===null?Vv(n):Gt=e,Kh.current=null}function Vv(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=MM(t,e),t!==null){t.flags&=32767,Gt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{jt=6,Gt=null;return}}else if(t=SM(t,e,Ln),t!==null){Gt=t;return}if(e=e.sibling,e!==null){Gt=e;return}Gt=e=n}while(e!==null);jt===0&&(jt=5)}function $r(n,e,t){var i=St,r=Xn.transition;try{Xn.transition=null,St=1,LM(n,e,t,i)}finally{Xn.transition=r,St=i}return null}function LM(n,e,t,i){do Ys();while(Sr!==null);if(ht&6)throw Error(_e(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(_e(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(cS(n,s),n===Jt&&(Gt=Jt=null,nn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||rl||(rl=!0,jv(lu,function(){return Ys(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Xn.transition,Xn.transition=null;var a=St;St=1;var o=ht;ht|=4,Kh.current=null,TM(n,t),Ov(t,n),$S(Yf),cu=!!qf,Yf=qf=null,n.current=t,wM(t),tS(),ht=o,St=a,Xn.transition=s}else n.current=t;if(rl&&(rl=!1,Sr=n,Au=r),s=n.pendingLanes,s===0&&(br=null),rS(t.stateNode),wn(n,kt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(wu)throw wu=!1,n=md,md=null,n;return Au&1&&n.tag!==0&&Ys(),s=n.pendingLanes,s&1?n===gd?no++:(no=0,gd=n):no=0,Br(),null}function Ys(){if(Sr!==null){var n=E_(Au),e=Xn.transition,t=St;try{if(Xn.transition=null,St=16>n?16:n,Sr===null)var i=!1;else{if(n=Sr,Sr=null,Au=0,ht&6)throw Error(_e(331));var r=ht;for(ht|=4,Ce=n.current;Ce!==null;){var s=Ce,a=s.child;if(Ce.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(Ce=u;Ce!==null;){var c=Ce;switch(c.tag){case 0:case 11:case 15:eo(8,c,s)}var d=c.child;if(d!==null)d.return=c,Ce=d;else for(;Ce!==null;){c=Ce;var f=c.sibling,p=c.return;if(Dv(c),c===u){Ce=null;break}if(f!==null){f.return=p,Ce=f;break}Ce=p}}}var m=s.alternate;if(m!==null){var y=m.child;if(y!==null){m.child=null;do{var g=y.sibling;y.sibling=null,y=g}while(y!==null)}}Ce=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ce=a;else e:for(;Ce!==null;){if(s=Ce,s.flags&2048)switch(s.tag){case 0:case 11:case 15:eo(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Ce=h;break e}Ce=s.return}}var v=n.current;for(Ce=v;Ce!==null;){a=Ce;var x=a.child;if(a.subtreeFlags&2064&&x!==null)x.return=a,Ce=x;else e:for(a=v;Ce!==null;){if(o=Ce,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Ju(9,o)}}catch(T){Ot(o,o.return,T)}if(o===a){Ce=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,Ce=S;break e}Ce=o.return}}if(ht=r,Br(),bi&&typeof bi.onPostCommitFiberRoot=="function")try{bi.onPostCommitFiberRoot(Wu,n)}catch{}i=!0}return i}finally{St=t,Xn.transition=e}}return!1}function Ym(n,e,t){e=ra(t,e),e=Ev(n,e,1),n=Ar(n,e,1),e=vn(),n!==null&&(Uo(n,1,e),wn(n,e))}function Ot(n,e,t){if(n.tag===3)Ym(n,n,t);else for(;e!==null;){if(e.tag===3){Ym(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(br===null||!br.has(i))){n=ra(t,n),n=Tv(e,n,1),e=Ar(e,n,1),n=vn(),e!==null&&(Uo(e,1,n),wn(e,n));break}}e=e.return}}function PM(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=vn(),n.pingedLanes|=n.suspendedLanes&t,Jt===n&&(nn&t)===t&&(jt===4||jt===3&&(nn&130023424)===nn&&500>kt()-Yh?es(n,0):qh|=t),wn(n,e)}function Wv(n,e){e===0&&(n.mode&1?(e=qo,qo<<=1,!(qo&130023424)&&(qo=4194304)):e=1);var t=vn();n=er(n,e),n!==null&&(Uo(n,e,t),wn(n,t))}function NM(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Wv(n,t)}function IM(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(_e(314))}i!==null&&i.delete(e),Wv(n,t)}var Xv;Xv=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||En.current)Mn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Mn=!1,xM(n,e,t);Mn=!!(n.flags&131072)}else Mn=!1,Lt&&e.flags&1048576&&Y_(e,_u,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;jl(n,e),n=e.pendingProps;var r=ea(e,hn.current);qs(e,t),r=Gh(null,e,i,n,r,t);var s=Vh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Tn(i)?(s=!0,mu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Oh(e),r.updater=Zu,e.stateNode=r,r._reactInternals=e,rd(e,i,n,t),e=od(null,e,i,!0,s,t)):(e.tag=0,Lt&&s&&Lh(e),_n(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(jl(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=UM(i),n=ni(i,n),r){case 0:e=ad(null,e,i,n,t);break e;case 1:e=Bm(null,e,i,n,t);break e;case 11:e=Om(null,e,i,n,t);break e;case 14:e=km(null,e,i,ni(i.type,n),t);break e}throw Error(_e(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ni(i,r),ad(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ni(i,r),Bm(n,e,i,r,t);case 3:e:{if(Rv(e),n===null)throw Error(_e(387));i=e.pendingProps,s=e.memoizedState,r=s.element,tv(n,e),xu(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ra(Error(_e(423)),e),e=zm(n,e,i,t,r);break e}else if(i!==r){r=ra(Error(_e(424)),e),e=zm(n,e,i,t,r);break e}else for(Dn=wr(e.stateNode.containerInfo.firstChild),Un=e,Lt=!0,ri=null,t=Q_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(ta(),i===r){e=tr(n,e,t);break e}_n(n,e,i,t)}e=e.child}return e;case 5:return nv(e),n===null&&td(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,$f(i,r)?a=null:s!==null&&$f(i,s)&&(e.flags|=32),bv(n,e),_n(n,e,a,t),e.child;case 6:return n===null&&td(e),null;case 13:return Cv(n,e,t);case 4:return kh(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=na(e,null,i,t):_n(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ni(i,r),Om(n,e,i,r,t);case 7:return _n(n,e,e.pendingProps,t),e.child;case 8:return _n(n,e,e.pendingProps.children,t),e.child;case 12:return _n(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,wt(vu,i._currentValue),i._currentValue=a,s!==null)if(fi(s.value,a)){if(s.children===r.children&&!En.current){e=tr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Yi(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),nd(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(_e(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),nd(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}_n(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,qs(e,t),r=Kn(r),i=i(r),e.flags|=1,_n(n,e,i,t),e.child;case 14:return i=e.type,r=ni(i,e.pendingProps),r=ni(i.type,r),km(n,e,i,r,t);case 15:return wv(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ni(i,r),jl(n,e),e.tag=1,Tn(i)?(n=!0,mu(e)):n=!1,qs(e,t),Mv(e,i,r),rd(e,i,r,t),od(null,e,i,!0,n,t);case 19:return Lv(n,e,t);case 22:return Av(n,e,t)}throw Error(_e(156,e.tag))};function jv(n,e){return y_(n,e)}function DM(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(n,e,t,i){return new DM(n,e,t,i)}function Qh(n){return n=n.prototype,!(!n||!n.isReactComponent)}function UM(n){if(typeof n=="function")return Qh(n)?1:0;if(n!=null){if(n=n.$$typeof,n===vh)return 11;if(n===yh)return 14}return 2}function Cr(n,e){var t=n.alternate;return t===null?(t=Wn(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Yl(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")Qh(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case Ps:return ts(t.children,r,s,e);case _h:a=8,r|=8;break;case Rf:return n=Wn(12,t,e,r|2),n.elementType=Rf,n.lanes=s,n;case Cf:return n=Wn(13,t,e,r),n.elementType=Cf,n.lanes=s,n;case Lf:return n=Wn(19,t,e,r),n.elementType=Lf,n.lanes=s,n;case n_:return ec(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case e_:a=10;break e;case t_:a=9;break e;case vh:a=11;break e;case yh:a=14;break e;case dr:a=16,i=null;break e}throw Error(_e(130,n==null?n:typeof n,""))}return e=Wn(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ts(n,e,t,i){return n=Wn(7,n,i,e),n.lanes=t,n}function ec(n,e,t,i){return n=Wn(22,n,i,e),n.elementType=n_,n.lanes=t,n.stateNode={isHidden:!1},n}function Bc(n,e,t){return n=Wn(6,n,null,e),n.lanes=t,n}function zc(n,e,t){return e=Wn(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function FM(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xc(0),this.expirationTimes=xc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function ep(n,e,t,i,r,s,a,o,l){return n=new FM(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Wn(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Oh(s),n}function OM(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ls,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Kv(n){if(!n)return Pr;n=n._reactInternals;e:{if(fs(n)!==n||n.tag!==1)throw Error(_e(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Tn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(_e(171))}if(n.tag===1){var t=n.type;if(Tn(t))return K_(n,t,e)}return e}function qv(n,e,t,i,r,s,a,o,l){return n=ep(t,i,!0,n,r,s,a,o,l),n.context=Kv(null),t=n.current,i=vn(),r=Rr(t),s=Yi(i,r),s.callback=e??null,Ar(t,s,r),n.current.lanes=r,Uo(n,r,i),wn(n,i),n}function tc(n,e,t,i){var r=e.current,s=vn(),a=Rr(r);return t=Kv(t),e.context===null?e.context=t:e.pendingContext=t,e=Yi(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Ar(r,e,a),n!==null&&(ui(n,r,a,s),Vl(n,r,a)),a}function Ru(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function $m(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function tp(n,e){$m(n,e),(n=n.alternate)&&$m(n,e)}function kM(){return null}var Yv=typeof reportError=="function"?reportError:function(n){console.error(n)};function np(n){this._internalRoot=n}nc.prototype.render=np.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(_e(409));tc(n,e,null,null)};nc.prototype.unmount=np.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;as(function(){tc(null,n,null,null)}),e[Qi]=null}};function nc(n){this._internalRoot=n}nc.prototype.unstable_scheduleHydration=function(n){if(n){var e=A_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<gr.length&&e!==0&&e<gr[t].priority;t++);gr.splice(t,0,n),t===0&&R_(n)}};function ip(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ic(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Zm(){}function BM(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Ru(a);s.call(u)}}var a=qv(e,i,n,0,null,!1,!1,"",Zm);return n._reactRootContainer=a,n[Qi]=a.current,go(n.nodeType===8?n.parentNode:n),as(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=Ru(l);o.call(u)}}var l=ep(n,0,!1,null,null,!1,!1,"",Zm);return n._reactRootContainer=l,n[Qi]=l.current,go(n.nodeType===8?n.parentNode:n),as(function(){tc(e,l,t,i)}),l}function rc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Ru(a);o.call(l)}}tc(e,a,n,r)}else a=BM(t,e,n,r,i);return Ru(a)}T_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Va(e.pendingLanes);t!==0&&(Mh(e,t|1),wn(e,kt()),!(ht&6)&&(sa=kt()+500,Br()))}break;case 13:as(function(){var i=er(n,1);if(i!==null){var r=vn();ui(i,n,1,r)}}),tp(n,1)}};Eh=function(n){if(n.tag===13){var e=er(n,134217728);if(e!==null){var t=vn();ui(e,n,134217728,t)}tp(n,134217728)}};w_=function(n){if(n.tag===13){var e=Rr(n),t=er(n,e);if(t!==null){var i=vn();ui(t,n,e,i)}tp(n,e)}};A_=function(){return St};b_=function(n,e){var t=St;try{return St=n,e()}finally{St=t}};zf=function(n,e,t){switch(e){case"input":if(If(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=qu(i);if(!r)throw Error(_e(90));r_(i),If(i,r)}}}break;case"textarea":a_(n,t);break;case"select":e=t.value,e!=null&&Ws(n,!!t.multiple,e,!1)}};h_=$h;p_=as;var zM={usingClientEntryPoint:!1,Events:[Oo,Us,qu,f_,d_,$h]},Ca={findFiberByHostInstance:Zr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},HM={bundleType:Ca.bundleType,version:Ca.version,rendererPackageName:Ca.rendererPackageName,rendererConfig:Ca.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ir.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=__(n),n===null?null:n.stateNode},findFiberByHostInstance:Ca.findFiberByHostInstance||kM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sl.isDisabled&&sl.supportsFiber)try{Wu=sl.inject(HM),bi=sl}catch{}}kn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=zM;kn.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ip(e))throw Error(_e(200));return OM(n,e,null,t)};kn.createRoot=function(n,e){if(!ip(n))throw Error(_e(299));var t=!1,i="",r=Yv;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=ep(n,1,!1,null,null,t,!1,i,r),n[Qi]=e.current,go(n.nodeType===8?n.parentNode:n),new np(e)};kn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(_e(188)):(n=Object.keys(n).join(","),Error(_e(268,n)));return n=__(e),n=n===null?null:n.stateNode,n};kn.flushSync=function(n){return as(n)};kn.hydrate=function(n,e,t){if(!ic(e))throw Error(_e(200));return rc(null,n,e,!0,t)};kn.hydrateRoot=function(n,e,t){if(!ip(n))throw Error(_e(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=Yv;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=qv(e,null,n,1,t??null,r,!1,s,a),n[Qi]=e.current,go(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new nc(e)};kn.render=function(n,e,t){if(!ic(e))throw Error(_e(200));return rc(null,n,e,!1,t)};kn.unmountComponentAtNode=function(n){if(!ic(n))throw Error(_e(40));return n._reactRootContainer?(as(function(){rc(null,null,n,!1,function(){n._reactRootContainer=null,n[Qi]=null})}),!0):!1};kn.unstable_batchedUpdates=$h;kn.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!ic(t))throw Error(_e(200));if(n==null||n._reactInternals===void 0)throw Error(_e(38));return rc(n,e,t,!1,i)};kn.version="18.3.1-next-f1338f8080-20240426";function $v(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($v)}catch(n){console.error(n)}}$v(),$0.exports=kn;var GM=$0.exports,Jm=GM;Af.createRoot=Jm.createRoot,Af.hydrateRoot=Jm.hydrateRoot;const Zv="shadow_rift_preview_players",Jv="shadow_rift_preview_matches",Cu="shadow_rift_preview_session";function Bo(){try{const n=localStorage.getItem(Zv);return n?JSON.parse(n):{}}catch{return{}}}function Qv(n){localStorage.setItem(Zv,JSON.stringify(n))}function ey(){try{const n=localStorage.getItem(Jv);return n?JSON.parse(n):[]}catch{return[]}}function VM(n){localStorage.setItem(Jv,JSON.stringify(n))}function ty(n){return n>=1500?"Diamond":n>=1e3?"Platinum":n>=600?"Gold":n>=250?"Silver":"Bronze"}function ny(n){return{username:n,stats:{wins:0,losses:0,draws:0,totalMatches:0,totalRounds:0,totalDmgDealt:0,totalDmgTaken:0,bestCombo:0,superMoves:0,knockouts:0,winStreak:0,bestWinStreak:0,punchesThrown:0,kicksThrown:0,blocksUsed:0},achievements:[],rank:{points:100,tier:"Bronze"},createdAt:new Date().toISOString(),lastSeen:new Date().toISOString()}}async function WM(n){const e=n.trim();if(!e||e.length<2)throw new Error("Username must be at least 2 characters");const t=Bo();let i=!1,r=t[e];return r||(r=ny(e),t[e]=r,Qv(t),i=!0),localStorage.setItem(Cu,e),{success:!0,player:r,isNew:i,session:{loginTime:new Date().toISOString()}}}async function XM(){const n=localStorage.getItem(Cu);if(!n)return{loggedIn:!1};const t=Bo()[n];return t?{loggedIn:!0,username:n,player:t,sessionId:"local-session-"+n,loginTime:new Date().toISOString()}:(localStorage.removeItem(Cu),{loggedIn:!1})}async function jM(){return localStorage.removeItem(Cu),{success:!0}}async function iy(n){const t=Bo()[n];if(!t)throw new Error("Player not found");return{player:t}}async function KM(n,e=20){return{matches:ey().filter(r=>r.username===n).sort((r,s)=>new Date(s.createdAt)-new Date(r.createdAt)).slice(0,e)}}async function qM(n=20){const e=Bo(),t=Object.values(e||{}).filter(i=>i&&typeof i.username=="string").map(i=>{var u,c;const r=i.stats||{},s=Number(((u=i.rank)==null?void 0:u.points)??100),a=Number(r.wins??0),o=Number(r.losses??0),l=Number(r.totalMatches??0);return{username:i.username,points:Number.isFinite(s)?s:100,tier:typeof((c=i.rank)==null?void 0:c.tier)=="string"?i.rank.tier:ty(s),wins:a,losses:o,winStreak:Number(r.winStreak??0),winRate:l>0?Math.round(a/l*100):0}});return t.sort((i,r)=>r.points-i.points||r.wins-i.wins||i.username.localeCompare(r.username)),{leaderboard:t.slice(0,n).map((i,r)=>({...i,rank:r+1}))}}async function YM(n){const{username:e,result:t,playerRoundWins:i,aiRoundWins:r,rounds:s,stats:a,duration:o}=n;if(!e)throw new Error("Username required for saving match");const l=Bo();let u=l[e]||ny(e);const c=u.rank.points??100;let d=0;t==="win"?d=35:t==="loss"?d=-20:d=10;const f=Math.max(0,c+d),p=ty(f);u.rank.points=f,u.rank.tier=p,u.stats.totalMatches+=1,u.stats.totalRounds+=i+r,u.stats.totalDmgDealt+=(a==null?void 0:a.dmgDealt)||0,u.stats.totalDmgTaken+=(a==null?void 0:a.dmgTaken)||0,((a==null?void 0:a.bestCombo)||0)>u.stats.bestCombo&&(u.stats.bestCombo=a.bestCombo),a!=null&&a.superMovesUsed&&(u.stats.superMoves+=a.superMovesUsed),a!=null&&a.punchesThrown&&(u.stats.punchesThrown+=a.punchesThrown),a!=null&&a.kicksThrown&&(u.stats.kicksThrown+=a.kicksThrown),a!=null&&a.blocksUsed&&(u.stats.blocksUsed+=a.blocksUsed),t==="win"?(u.stats.wins+=1,u.stats.winStreak+=1,u.stats.winStreak>u.stats.bestWinStreak&&(u.stats.bestWinStreak=u.stats.winStreak),a!=null&&a.wasKO&&(u.stats.knockouts+=1)):t==="loss"?(u.stats.losses+=1,u.stats.winStreak=0):u.stats.draws+=1,u.lastSeen=new Date().toISOString(),l[e]=u,Qv(l);const m={id:"match_"+Date.now(),username:e,result:t,playerRoundWins:i,aiRoundWins:r,rounds:s||[],stats:a||{},pointsBefore:c,pointsAfter:f,duration:o||0,createdAt:new Date().toISOString()},y=ey();return y.unshift(m),VM(y.slice(0,100)),{success:!0,match:m,player:u,pointsBefore:c,pointsAfter:f,newTier:p,newAchievements:[]}}const ry=q.createContext(null);function $M({children:n}){const[e,t]=q.useState(null),[i,r]=q.useState(!0),[s,a]=q.useState(null),[o,l]=q.useState(!1),[u,c]=q.useState(null);q.useEffect(()=>{async function y(){try{const g=await XM();g.loggedIn&&g.player&&(t(g.player),c({id:g.sessionId,loginTime:g.loginTime}),console.log(`✅ Session restored for: ${g.username}`))}catch(g){console.warn("Backend offline — session check failed:",g.message),l(!0)}finally{r(!1)}}y()},[]);const d=q.useCallback(async y=>{var g;r(!0),a(null);try{const h=await WM(y);return t(h.player),l(!1),c({loginTime:(g=h.session)==null?void 0:g.loginTime}),{player:h.player,isNew:h.isNew}}catch(h){if(h.message.includes("fetch")||h.message.includes("Failed")){l(!0);const v={username:y,stats:{},achievements:[],rank:{points:0,tier:"Bronze"}};return t(v),{player:v,isNew:!0,offline:!0}}throw a(h.message),h}finally{r(!1)}},[]),f=q.useCallback(async()=>{try{await jM()}catch(y){console.warn("Logout error:",y.message)}finally{t(null),c(null),l(!1)}},[]),p=q.useCallback(async()=>{if(!(!(e!=null&&e.username)||o))try{const y=await iy(e.username);t(y.player)}catch{}},[e,o]),m=q.useCallback(y=>{t(g=>g&&{...g,...y,stats:{...g.stats||{},...y.stats||{}},rank:{...g.rank||{},...y.rank||{}}})},[]);return C.jsx(ry.Provider,{value:{player:e,loading:i,error:s,offline:o,sessionInfo:u,login:d,logout:f,refreshPlayer:p,updatePlayerLocally:m,isLoggedIn:!!e},children:n})}function sc(){const n=q.useContext(ry);if(!n)throw new Error("usePlayer must be used inside PlayerProvider");return n}function ZM({onLogin:n,mobile:e}){const{login:t,loading:i,error:r,offline:s}=sc(),[a,o]=q.useState(""),[l,u]=q.useState("");async function c(d){d.preventDefault(),u("");const f=a.trim();if(f.length<2){u("At least 2 characters needed");return}if(f.length>16){u("Maximum 16 characters");return}if(!/^[a-zA-Z0-9_]+$/.test(f)){u("Only letters, numbers and _ allowed");return}try{const p=await t(f);n(p)}catch(p){u(p.message||"Could not connect — try again")}}return C.jsx("div",{className:"screen login-screen",children:C.jsxs("div",{className:"login-box",children:[C.jsx("div",{className:"title-logo",style:{fontSize:"clamp(1.8rem,5vw,3.5rem)",marginBottom:".3rem"},children:"Shadow Rift"}),C.jsx("div",{className:"title-sub",style:{marginBottom:"2rem"},children:"Enter Your Fighter Name"}),s&&C.jsx("div",{style:{color:"#ff6600",fontSize:".8rem",marginBottom:"1rem",background:"rgba(255,100,0,.1)",border:"1px solid rgba(255,100,0,.3)",borderRadius:"6px",padding:".5rem 1rem",textAlign:"center"},children:"⚠ Backend offline — playing without saving stats"}),C.jsxs("form",{onSubmit:c,className:"login-form",children:[C.jsx("input",{className:"name-input",type:"text",placeholder:"Your fighter name…",value:a,onChange:d=>o(d.target.value),maxLength:16,autoFocus:!e,autoComplete:"off",spellCheck:!1,disabled:i}),(l||r)&&C.jsx("div",{className:"login-error",children:l||r}),C.jsx("button",{className:"neon-btn",type:"submit",disabled:i,children:i?"Connecting…":"Enter the Arena"}),C.jsxs("p",{className:"login-hint",children:["Letters, numbers and _ only · 2–16 chars",C.jsx("br",{}),"Your progress is saved automatically"]})]}),C.jsx("div",{style:{marginTop:"2rem",color:"rgba(255,255,255,0.15)",fontSize:".65rem",letterSpacing:".08em",textAlign:"center"},children:"FIGHTER PROFILE STORED ON THIS DEVICE"})]})})}function JM({avatarRendererRef:n}){const e=q.useRef(null),t=q.useRef(null);return q.useEffect(()=>{const i=n.current;if(!i)return;let r,s=!1,a=0;function o(){var u;if(s)return;const l={state:"idle",aTime:0,facing:1,x:160,y:355,H:236,scale:1};for(const[c,d,f]of[[e,"street",1],[t,"monsoon",-1]]){const p=(u=c.current)==null?void 0:u.getContext("2d");p&&(p.clearRect(0,0,320,384),i.draw(p,{...l,facing:f},d))}++a<500&&(!i.models.street||!i.models.monsoon)&&(r=requestAnimationFrame(o))}return r=requestAnimationFrame(o),()=>{s=!0,cancelAnimationFrame(r)}},[n]),C.jsxs("div",{className:"roster","aria-label":"Current fighters",children:[C.jsxs("article",{className:"roster-card roster-left",children:[C.jsx("div",{className:"roster-badge",children:"01 / PLAYER"}),C.jsx("canvas",{ref:e,width:"320",height:"384","aria-label":"Street Champion 3D preview"}),C.jsxs("div",{className:"roster-name",children:["STREET ",C.jsx("b",{children:"CHAMPION"}),C.jsx("span",{children:"THE CHALLENGER"})]})]}),C.jsx("span",{className:"versus",children:"VS"}),C.jsxs("article",{className:"roster-card roster-right",children:[C.jsx("div",{className:"roster-badge",children:"02 / OPPONENT"}),C.jsx("canvas",{ref:t,width:"320",height:"384","aria-label":"Monsoon Rival 3D preview"}),C.jsxs("div",{className:"roster-name",children:["MONSOON ",C.jsx("b",{children:"RIVAL"}),C.jsx("span",{children:"THE CONTENDER"})]})]})]})}function QM({onStart:n,onTouchStart:e,onLeaderboard:t,onProfile:i,onLogout:r,avatarRendererRef:s,mobile:a,onFullscreen:o}){const{player:l}=sc();return C.jsxs("main",{className:"screen title-screen premium-title",children:[C.jsxs("header",{className:"premium-top",children:[C.jsx("span",{className:"edition",children:"SR // ARENA"}),C.jsx("span",{className:"local-status",children:"LOCAL PLAY"}),C.jsx("span",{className:"player-ticket",children:(l==null?void 0:l.username)||"Fighter"})]}),C.jsxs("div",{className:"premium-layout",children:[C.jsxs("section",{className:"entry-panel",children:[C.jsx("span",{className:"eyebrow",children:"MOTION FIGHTER / REDESIGN PREVIEW"}),C.jsxs("h1",{children:["SHADOW",C.jsx("br",{}),C.jsx("strong",{children:"RIFT"})]}),C.jsx("p",{className:"arena-tagline",children:"Step inside the arena. Your moves tell the story."}),C.jsxs("div",{className:"entry-actions",children:[C.jsxs("button",{className:"entry-primary",onClick:n,children:["PLAY WITH CAMERA ",C.jsx("span",{children:"›"})]}),C.jsxs("button",{className:"entry-secondary",onClick:e,children:["PLAY WITH TOUCH CONTROLS ",C.jsx("span",{children:"›"})]})]}),C.jsx("p",{className:"privacy-note",children:"Camera mode is optional. Pose processing stays on this device. Clear space before playing."})]}),C.jsxs("section",{className:"roster-section",children:[C.jsxs("div",{className:"roster-heading",children:[C.jsx("span",{children:"01 // FIGHTER MATCHUP"}),C.jsx("span",{children:"BEST OF THREE"})]}),C.jsx(JM,{avatarRendererRef:s})]})]}),C.jsxs("footer",{className:"premium-footer",children:[C.jsxs("nav",{children:[C.jsx("button",{onClick:t,children:"Leaderboard"}),C.jsx("button",{onClick:i,children:"My Profile"}),C.jsx("button",{onClick:r,children:"Logout"}),a&&C.jsx("button",{onClick:o,"aria-label":"Fullscreen landscape",children:"Fullscreen ⛶"})]}),C.jsxs("div",{className:"footer-legal",children:[C.jsx("a",{href:"./characters/credits.html",children:"Fighter asset credits"})," · ",C.jsx("a",{href:"./privacy.html",children:"Privacy policy"})]})]})]})}function eE({result:n,matchSave:e,onPlayAgain:t,onLeaderboard:i,onProfile:r,onMenu:s}){var m,y,g,h;const{playerWins:a,aiWins:o}=n,l=a>o,u=a===o,c=l?"VICTORY":u?"DRAW":"DEFEATED",d=l?"#00c8ff":u?"#ffd700":"#ff2d55",f=e?(e.pointsAfter??((m=e.match)==null?void 0:m.pointsAfter)??0)-(e.pointsBefore??((y=e.match)==null?void 0:y.pointsBefore)??0):0,p=(e==null?void 0:e.newAchievements)||[];return C.jsxs("div",{className:"db-screen result-screen",children:[C.jsx("button",{className:"outline-btn result-menu",onClick:s,children:"Main Menu"}),C.jsx("div",{className:"result-title",style:{color:d,textShadow:`0 0 40px ${d}`},children:c}),C.jsxs("div",{className:"result-score",children:[a," — ",o]}),e&&C.jsxs("div",{className:"result-pts",children:[C.jsxs("span",{style:{color:f>=0?"#00ff88":"#ff2d55"},children:[f>=0?"+":"",f," pts"]}),C.jsxs("span",{className:"result-tier",children:[" → ",e.newTier??((h=(g=e.player)==null?void 0:g.rank)==null?void 0:h.tier)??"Bronze"]})]}),p.length>0&&C.jsxs("div",{className:"new-ach-section",children:[C.jsx("div",{className:"new-ach-title",children:"🎉 Achievement Unlocked!"}),p.map(v=>C.jsxs("div",{className:"new-ach-item",children:[v.icon," ",C.jsx("strong",{children:v.name})," — ",v.description]},v.id))]}),C.jsxs("div",{className:"result-actions",children:[C.jsx("button",{className:"neon-btn",onClick:t,children:"Play Again"}),C.jsx("button",{className:"outline-btn",onClick:i,children:"Leaderboard"}),C.jsx("button",{className:"outline-btn",onClick:r,children:"My Profile"})]})]})}function tE({countdown:n}){return C.jsxs("div",{className:"calib-overlay",children:[C.jsx("h2",{children:"Stand Facing Camera"}),C.jsx("div",{className:"calib-countdown",children:n}),C.jsx("p",{children:"Full upper body visible · Arms relaxed at sides"})]})}const Qm={Diamond:"#00c8ff",Platinum:"#e5e4e2",Gold:"#ffd700",Silver:"#c0c0c0",Bronze:"#cd7f32"},eg={Diamond:"💎",Platinum:"🏆",Gold:"🥇",Silver:"🥈",Bronze:"🥉"};function nE({currentUsername:n,onClose:e}){const[t,i]=q.useState([]),[r,s]=q.useState(!0),[a,o]=q.useState(null),[l,u]=q.useState(!1),[c,d]=q.useState(null),f=q.useCallback(async(m=!1)=>{m||s(!0),u(!0);try{const y=await qM(20);i(Array.isArray(y.leaderboard)?y.leaderboard:[]),d(new Date),o(null)}catch{o("Could not load leaderboard")}finally{s(!1),u(!1)}},[]);q.useEffect(()=>{f(!1)},[f]),q.useEffect(()=>{const m=setInterval(()=>f(!0),1e4);return()=>clearInterval(m)},[f]);const p=t.find(m=>m.username===n);return C.jsx("div",{className:"db-screen",children:C.jsxs("div",{className:"db-panel",children:[C.jsxs("div",{className:"db-header",children:[C.jsx("h1",{className:"db-title",children:"🏆 Leaderboard"}),C.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".8rem"},children:[C.jsx("button",{className:"refresh-btn",onClick:()=>f(!1),disabled:l,title:"Refresh",children:l?"⟳":"↻"}),C.jsx("button",{className:"close-btn","aria-label":"Back to previous screen",onClick:e,children:"✕"})]})]}),C.jsxs("div",{className:"live-indicator",children:[C.jsx("span",{className:"live-dot"}),"ON THIS DEVICE",c&&C.jsxs("span",{style:{color:"rgba(255,255,255,0.25)",marginLeft:".5rem",fontSize:".6rem"},children:["· Updated ",c.toLocaleTimeString()]}),C.jsx("span",{style:{color:"rgba(255,255,255,0.2)",marginLeft:".5rem",fontSize:".6rem"},children:"· Auto-refreshes every 10s"})]}),p&&C.jsxs("div",{style:{background:"rgba(0,200,255,0.07)",border:"1px solid rgba(0,200,255,0.2)",borderRadius:"8px",padding:".6rem 1rem",marginBottom:"1rem",fontSize:".82rem",display:"flex",gap:"1.2rem",flexWrap:"wrap"},children:[C.jsxs("span",{style:{color:"#00c8ff",fontWeight:700},children:["You — #",p.rank]}),C.jsxs("span",{style:{color:Qm[p.tier]},children:[eg[p.tier]," ",p.tier]}),C.jsxs("span",{style:{color:"#ffd700"},children:[p.points," pts"]}),C.jsxs("span",{style:{color:"#fff6"},children:[p.wins,"W / ",p.losses,"L · ",p.winRate,"%"]})]}),r&&C.jsx("div",{className:"db-loading",children:"Loading…"}),a&&C.jsx("div",{className:"db-error",children:a}),!r&&!a&&C.jsx("div",{className:"lb-table-wrap",children:C.jsxs("table",{className:"lb-table",children:[C.jsx("thead",{children:C.jsxs("tr",{children:[C.jsx("th",{children:"#"}),C.jsx("th",{children:"Player"}),C.jsx("th",{children:"Tier"}),C.jsx("th",{children:"Points"}),C.jsx("th",{children:"W"}),C.jsx("th",{children:"L"}),C.jsx("th",{children:"Win%"}),C.jsx("th",{children:"Streak"})]})}),C.jsxs("tbody",{children:[t.map(m=>{const y=m.username===n;return C.jsxs("tr",{className:y?"lb-me":"",children:[C.jsx("td",{className:"lb-rank",children:m.rank<=3?["🥇","🥈","🥉"][m.rank-1]:m.rank}),C.jsxs("td",{className:"lb-name",children:[m.username,y&&C.jsx("span",{className:"lb-you",children:" ← you"})]}),C.jsxs("td",{style:{color:Qm[m.tier]},children:[eg[m.tier]," ",m.tier]}),C.jsx("td",{className:"lb-pts",children:m.points}),C.jsx("td",{style:{color:"#00c8ff"},children:m.wins}),C.jsx("td",{style:{color:"#ff2d55"},children:m.losses}),C.jsxs("td",{children:[m.winRate,"%"]}),C.jsx("td",{children:m.winStreak>0?C.jsxs("span",{style:{color:"#ff6600"},children:["🔥",m.winStreak]}):m.winStreak})]},m.username)}),t.length===0&&C.jsx("tr",{children:C.jsx("td",{colSpan:"8",className:"lb-empty",children:"No players yet — be the first!"})})]})]})})]})})}const tg={Diamond:"#00c8ff",Platinum:"#e5e4e2",Gold:"#ffd700",Silver:"#c0c0c0",Bronze:"#cd7f32"};function ar({label:n,value:e,color:t,prev:i}){const r=i!==void 0&&e!==i&&e>i;return C.jsxs("div",{className:"stat-box",style:r?{borderColor:"#00ff88"}:{},children:[C.jsxs("div",{className:"stat-val",style:{color:t||"#fff"},children:[e,r&&C.jsx("span",{style:{fontSize:".55rem",color:"#00ff88",marginLeft:".3rem",verticalAlign:"middle"},children:"▲"})]}),C.jsx("div",{className:"stat-label",children:n})]})}function iE({match:n}){var o;const e=n.result==="win"?"#00c8ff":n.result==="loss"?"#ff2d55":"#ffd700",t=n.result==="win"?"WIN":n.result==="loss"?"LOSS":"DRAW",i=`${n.playerRoundWins}-${n.aiRoundWins}`,r=(n.pointsAfter||0)-(n.pointsBefore||0),s=new Date(n.createdAt).toLocaleDateString(),a=new Date(n.createdAt).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});return C.jsxs("div",{className:"match-row",children:[C.jsx("span",{className:"match-result",style:{color:e},children:t}),C.jsx("span",{className:"match-score",children:i}),C.jsxs("span",{className:"match-combo",children:["Combo: ",((o=n.stats)==null?void 0:o.bestCombo)||0]}),C.jsxs("span",{className:"match-pts",style:{color:r>=0?"#00ff88":"#ff2d55"},children:[r>=0?"+":"",r," pts"]}),C.jsxs("span",{className:"match-date",children:[s," ",a]})]})}function rE({onClose:n,onLogout:e}){var O;const{player:t,updatePlayerLocally:i,logout:r}=sc(),s=wf.useRef(i),a=wf.useRef(t==null?void 0:t.username);q.useEffect(()=>{s.current=i},[i]),q.useEffect(()=>{a.current=t==null?void 0:t.username},[t==null?void 0:t.username]);const[o,l]=q.useState(null),[u,c]=q.useState(null),[d,f]=q.useState([]),[p,m]=q.useState(!0),[y,g]=q.useState(null),[h,v]=q.useState(!1),[x,S]=q.useState(!1),T=q.useCallback(async(N=!1)=>{const W=a.current;if(W){N||m(!0),v(!0);try{const[V,te]=await Promise.all([iy(W),KM(W,15)]);l(k=>(k&&c(k.stats),V.player)),f(te.matches||[]),g(new Date),s.current(V.player)}catch(V){console.warn("Profile refresh failed:",V.message)}finally{m(!1),v(!1)}}},[]);q.useEffect(()=>{T(!1)},[T]),q.useEffect(()=>{const N=setInterval(()=>T(!0),5e3);return()=>clearInterval(N)},[T]);const w=q.useCallback(async()=>{S(!0);try{await r(),e&&e()}catch(N){console.warn("Logout error:",N.message),S(!1)}},[r,e]),_=o||t,M=(_==null?void 0:_.stats)||{},P=(_==null?void 0:_.rank)||{},b=u||{},D=M.totalMatches>0?Math.round(M.wins/M.totalMatches*100):0;return C.jsx("div",{className:"db-screen",children:C.jsxs("div",{className:"db-panel profile-panel",children:[C.jsxs("div",{className:"db-header",children:[C.jsxs("h1",{className:"db-title",children:["👤 ",_==null?void 0:_.username]}),C.jsxs("div",{style:{display:"flex",alignItems:"center",gap:".6rem"},children:[C.jsx("button",{className:"refresh-btn",onClick:()=>T(!1),disabled:h,title:"Refresh now",children:h?"⟳":"↻"}),C.jsx("button",{className:"close-btn","aria-label":"Back to previous screen",onClick:n,children:"✕"})]})]}),C.jsxs("div",{className:"live-indicator",children:[C.jsx("span",{className:"live-dot"}),"ON THIS DEVICE",y&&C.jsxs("span",{style:{color:"rgba(255,255,255,0.25)",marginLeft:".5rem",fontSize:".6rem"},children:["· Updated ",y.toLocaleTimeString()]}),C.jsx("span",{style:{color:"rgba(255,255,255,0.2)",marginLeft:".5rem",fontSize:".6rem"},children:"· Auto-refreshes every 5s"})]}),p&&!o&&C.jsx("div",{className:"db-loading",children:"Fetching latest data…"}),_&&C.jsxs(C.Fragment,{children:[C.jsxs("div",{className:"rank-badge",style:{borderColor:tg[P.tier]||"#fff"},children:[C.jsx("span",{style:{color:tg[P.tier]},children:P.tier||"Bronze"}),C.jsxs("span",{className:"rank-pts",children:[P.points||0," pts"]})]}),C.jsxs("div",{className:"stats-grid",children:[C.jsx(ar,{label:"Wins",value:M.wins||0,prev:b.wins,color:"#00c8ff"}),C.jsx(ar,{label:"Losses",value:M.losses||0,prev:b.losses,color:"#ff2d55"}),C.jsx(ar,{label:"Draws",value:M.draws||0,prev:b.draws,color:"#ffd700"}),C.jsx(ar,{label:"Win Rate",value:`${D}%`,prev:`${D}%`,color:"#00ff88"}),C.jsx(ar,{label:"Best Combo",value:M.bestCombo||0,prev:b.bestCombo,color:"#ffd700"}),C.jsx(ar,{label:"Win Streak",value:M.bestWinStreak||0,prev:b.bestWinStreak,color:"#ff6600"}),C.jsx(ar,{label:"KOs",value:M.knockouts||0,prev:b.knockouts,color:"#ff2d55"}),C.jsx(ar,{label:"Super Moves",value:M.superMoves||0,prev:b.superMoves,color:"#aa00ff"})]}),((O=_.achievements)==null?void 0:O.length)>0&&C.jsxs("div",{className:"ach-section",children:[C.jsxs("h3",{className:"section-title",children:["Achievements (",_.achievements.length,")"]}),C.jsx("div",{className:"ach-grid",children:_.achievements.map(N=>C.jsxs("div",{className:"ach-badge",title:N.description,children:[C.jsx("span",{className:"ach-icon",children:N.icon}),C.jsx("span",{className:"ach-name",children:N.name})]},N.id))})]}),C.jsxs("div",{className:"history-section",children:[C.jsxs("h3",{className:"section-title",children:["Recent Matches",h&&C.jsx("span",{style:{color:"rgba(255,255,255,0.25)",fontSize:".6rem",marginLeft:".5rem"},children:"refreshing…"})]}),!p&&d.length===0&&C.jsx("div",{className:"lb-empty",children:"No matches yet — go fight!"}),d.map(N=>C.jsx(iE,{match:N},N.id||N._id))]}),C.jsx("div",{style:{marginTop:"1.5rem",paddingTop:"1rem",borderTop:"1px solid rgba(255,255,255,0.06)",display:"flex",justifyContent:"center"},children:C.jsx("button",{onClick:w,disabled:x,className:"logout-btn",children:x?"⏳ Logging out…":"🚪 Logout"})})]})]})})}function sE({text:n,color:e}){const t=q.useRef(null);return q.useEffect(()=>{if(!n||!t.current)return;t.current.classList.remove("show"),t.current.offsetWidth,t.current.classList.add("show");const i=setTimeout(()=>{var r;return(r=t.current)==null?void 0:r.classList.remove("show")},750);return()=>clearTimeout(i)},[n]),C.jsx("div",{ref:t,className:"action-banner",style:{color:e||"#ffffff"},children:n})}function ng({count:n,max:e}){return C.jsx("div",{className:"power-row",children:Array.from({length:e},(t,i)=>C.jsx("div",{className:`power-pip${i<n?" active":""}`},i))})}function aE({playerHp:n,playerPower:e,aiHp:t,aiPower:i,timer:r,round:s}){const a=r<=10;return C.jsxs("div",{className:"hud",children:[C.jsxs("div",{className:"fighter-hud left",children:[C.jsx("div",{className:"fighter-name",children:"YOU - STREET CHAMPION"}),C.jsx("div",{className:"health-track",children:C.jsx("div",{className:"health-bar",style:{width:`${n}%`}})}),C.jsx(ng,{count:e,max:5})]}),C.jsxs("div",{className:"centre-hud",children:[C.jsxs("div",{className:"round-label",children:["Round ",s]}),C.jsx("div",{className:`timer${a?" urgent":""}`,children:r})]}),C.jsxs("div",{className:"fighter-hud right",children:[C.jsx("div",{className:"fighter-name",children:"MONSOON RIVAL - AI"}),C.jsx("div",{className:"health-track",children:C.jsx("div",{className:"health-bar",style:{width:`${t}%`}})}),C.jsx(ng,{count:i,max:5})]})]})}function oE({poseStatus:n,poseAction:e,pipVideoRef:t,cameraActive:i}){return C.jsxs("div",{className:"bottom-hud",children:[C.jsxs("div",{children:[C.jsx("div",{className:"pose-status",children:n}),C.jsx("div",{className:"pose-action",children:e})]}),C.jsxs("div",{className:"pip-cam",style:{display:i?void 0:"none"},children:[C.jsx("video",{id:"pip-video",ref:t,autoPlay:!0,playsInline:!0,muted:!0,className:"pip-video"}),C.jsx("div",{className:"pip-label",children:"LIVE"})]})]})}const lE=()=>C.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:C.jsx("polyline",{points:"15,18 9,12 15,6"})}),uE=()=>C.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:C.jsx("polyline",{points:"9,18 15,12 9,6"})}),cE=()=>C.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:[C.jsx("path",{d:"M9 12l-4 4M18 3l-9 9M13 8l3-3M16 11l2-2"}),C.jsx("circle",{cx:"6",cy:"18",r:"2"})]}),fE=()=>C.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:C.jsx("path",{d:"M4 20l6-6M14 4l-4 8 6 4"})}),dE=()=>C.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:[C.jsx("rect",{x:"3",y:"6",width:"18",height:"13",rx:"2"}),C.jsx("path",{d:"M3 10h18"})]}),hE=()=>C.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",children:C.jsx("polygon",{points:"12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"})});function pE({onAction:n,onMoveStart:e,onMoveEnd:t,superReady:i}){const r=q.useCallback(l=>u=>{var c,d;u.preventDefault(),(d=(c=u.currentTarget).setPointerCapture)==null||d.call(c,u.pointerId),e==null||e(l)},[e]),s=q.useCallback(l=>u=>{u.preventDefault(),t==null||t(l)},[t]),a=q.useCallback(l=>u=>{u.preventDefault(),n==null||n(l)},[n]),o=q.useCallback(l=>u=>{u.detail===0&&(n==null||n(l))},[n]);return C.jsxs("div",{className:"ctrl-buttons",children:[C.jsxs("button",{className:"ctrl-btn move","aria-label":"Move left",onPointerDown:r("left"),onPointerUp:s("left"),onPointerCancel:s("left"),onLostPointerCapture:s("left"),children:[C.jsx(lE,{})," Move"]}),C.jsxs("button",{className:"ctrl-btn punch",onPointerDown:a("punch"),onClick:o("punch"),children:[C.jsx(cE,{})," Punch"]}),C.jsxs("button",{className:"ctrl-btn kick",onPointerDown:a("kick"),onClick:o("kick"),children:[C.jsx(fE,{})," Kick"]}),C.jsxs("button",{className:"ctrl-btn block","aria-label":"Block",onPointerDown:r("block"),onPointerUp:s("block"),onPointerCancel:s("block"),onLostPointerCapture:s("block"),onClick:o("block"),children:[C.jsx(dE,{})," Block"]}),C.jsxs("button",{className:"ctrl-btn move","aria-label":"Move right",onPointerDown:r("right"),onPointerUp:s("right"),onPointerCancel:s("right"),onLostPointerCapture:s("right"),children:[C.jsx(uE,{})," Move"]}),C.jsxs("button",{className:`ctrl-btn super${i?"":" locked"}`,onPointerDown:i?a("special"):void 0,onClick:i?o("special"):void 0,children:[C.jsx(hE,{})," SUPER"]})]})}let mE=0;function gE(){const[n,e]=q.useState([]),t=q.useCallback((i,r,s,a)=>{const o=++mE;e(l=>[...l,{id:o,x:i,y:r,dmg:s,color:a}]),setTimeout(()=>{e(l=>l.filter(u=>u.id!==o))},900)},[]);return{numbers:n,showDamage:t}}function _E({numbers:n}){return C.jsx(C.Fragment,{children:n.map(e=>C.jsxs("div",{className:"dmg-num",style:{left:e.x-18,top:e.y-60,fontSize:e.dmg>20?"1.8rem":"1.3rem",color:e.color,textShadow:`0 0 10px ${e.color}`},children:["-",e.dmg]},e.id))})}const sy=[["spine","hipCenter","shoulderCenter"],["upperarm_L","lShldr","lElbow"],["upperarm_R","rShldr","rElbow"],["forearm_L","lElbow","lWrist"],["forearm_R","rElbow","rWrist"],["thigh_L","lHip","lKnee"],["thigh_R","rHip","rKnee"],["shin_L","lKnee","lAnkle"],["shin_R","rKnee","rAnkle"],["hand_L","lWrist","lIndex"],["hand_R","rWrist","rIndex"],["foot_L","lAnkle","lFoot"],["foot_R","rAnkle","rFoot"]];function ct(n,e=.55){return!!n&&[n.x,n.y,n.z??0].every(Number.isFinite)&&(n.visibility??1)>=e}function Nr(n,e){return!ct(n)||!ct(e)?null:{x:(n.x+e.x)/2,y:(n.y+e.y)/2,z:((n.z??0)+(e.z??0))/2,visibility:Math.min(n.visibility??1,e.visibility??1)}}function vE(n){if(!n)return[];const e=s=>s?{...s,hipCenter:Nr(s.lHip,s.rHip),shoulderCenter:Nr(s.lShldr,s.rShldr)}:{},t=e(n),i=e(n.world),r=Number.isFinite(n.aspect)?Math.max(.6,Math.min(2.4,n.aspect)):1;return sy.flatMap(([s,a,o])=>{const l=i[a],u=i[o],c=ct(l)&&ct(u),d=c?l:t[a],f=c?u:t[o];if(!ct(d)||!ct(f))return[];const p=c?1:r,m=[(d.x-f.x)*p,d.y-f.y,((d.z??0)-(f.z??0))*p],y=Math.hypot(...m);return y>.005?[[s,m.map(g=>g/y)]]:[]})}function yE(n,e={},t=0,i=150){const r=Object.fromEntries(vE(n)),s={},a={};for(const[o]of sy)r[o]?(s[o]={vector:r[o],at:t},a[o]=r[o]):e[o]&&t-e[o].at<=i&&(s[o]=e[o],a[o]=e[o].vector);return{resolved:a,next:s}}function xE(n){const e=Nr(n.lShldr,n.rShldr),t=Nr(n.lHip,n.rHip),i=e&&t?e.x*.65+t.x*.35+(e.x-t.x)*.3:(e==null?void 0:e.x)??(t==null?void 0:t.x);return Number.isFinite(i)?Math.max(0,Math.min(1,1-i)):null}function SE(n,e,t=350){return n&&Number.isFinite(n.sampleTime)&&e-n.sampleTime<=t?n:null}const Hc=(n,e,t)=>Math.max(e,Math.min(t,n));function ME(n){if(!n||![n.lShldr,n.rShldr,n.lHip,n.rHip].every(d=>ct(d)))return{yaw:0,roll:0,pitch:0,valid:!1};const e=n.world&&[n.world.lShldr,n.world.rShldr,n.world.lHip,n.world.rHip].every(d=>ct(d)),t=e?n.world:n,i=e?1:Number.isFinite(n.aspect)?Math.max(.6,Math.min(2.4,n.aspect)):1,r=Nr(t.lShldr,t.rShldr),s=Nr(t.lHip,t.rHip),a=Math.max(.08,Math.abs(t.lShldr.x-t.rShldr.x)*i),o=Math.max(.1,Math.abs(s.y-r.y)),l=Hc(Math.atan2(((t.rShldr.z??0)-(t.lShldr.z??0))*i,a),-.62,.62),u=Hc(Math.atan2((r.x-s.x)*i,o)*.68+Math.atan2(t.lShldr.y-t.rShldr.y,a)*.32,-.36,.36),c=Hc(Math.atan2(((r.z??0)-(s.z??0))*i,o)*.55,-.29,.29);return{yaw:l,roll:u,pitch:c,valid:!0}}function EE(n,e){const t=e.action+":"+(e.side||""),i=["punch","kick","special"].includes(e.action);return{key:t,action:i?n!==null&&n!==t?e.action:null:e.action}}function TE(n,e){if(!n||!ct(n.lShldr)||!ct(n.rShldr))return{action:"idle",side:null};const i=n.world&&[n.world.lShldr,n.world.rShldr,n.world.lElbow,n.world.rElbow,n.world.lWrist,n.world.rWrist].every(c=>ct(c))?n.world:n,r=Nr(i.lShldr,i.rShldr),s=Nr(i.lHip,i.rHip),a=Math.max(.09,Math.abs(i.lShldr.x-i.rShldr.x)),o=c=>{const d=i[c+"Shldr"],f=i[c+"Elbow"],p=i[c+"Wrist"];if(![d,f,p].every(_=>ct(_)))return{extended:!1,guard:!1,strength:0};const m=[f.x-d.x,f.y-d.y,(f.z??0)-(d.z??0)],y=[p.x-f.x,p.y-f.y,(p.z??0)-(f.z??0)],g=Math.hypot(...m)*Math.hypot(...y),h=g>1e-4?m.reduce((_,M,P)=>_+M*y[P],0)/g:0,v=(d.z??0)-(p.z??0),x=Math.hypot(p.x-d.x,p.y-d.y,v),S=p.y<r.y+a*.38,T=S&&h>.3&&x>a*.62&&(v>a*.18||Math.abs(p.x-d.x)>a*.38&&Math.abs(p.y-d.y)<a*.44),w=S&&!T&&p.y>r.y-a*.75&&Math.abs(p.x-r.x)<a*.67&&p.y<r.y+a*.2;return{extended:T,guard:w,strength:x+Math.max(0,v),aboveNose:ct(i.nose)&&p.y<i.nose.y-a*.13}},l=o("l"),u=o("r");if(l.aboveNose&&u.aboveNose)return{action:"special",side:null};if(l.guard&&u.guard)return{action:"block",side:null};if(s){const c=ct(i.lKnee)&&i.lKnee.y<s.y-a*.18,d=ct(i.rKnee)&&i.rKnee.y<s.y-a*.18;if(c||d)return{action:"kick",side:c?"L":"R"}}return l.extended||u.extended?{action:"punch",side:l.extended&&(!u.extended||l.strength>=u.strength)?"L":"R"}:ct(n.nose)&&Number.isFinite(e==null?void 0:e.noseY)&&n.nose.y>e.noseY+a*.52?{action:"duck",side:null}:{action:"idle",side:null}}function ay(n){return Math.max(30,n*.105)}function ig(n){return n.attacking&&n.aTime>=(n.state==="special"?.17:n.attackMove==="kick"?.12:.085)&&n.aTime<=(n.state==="special"?.53:n.attackMove==="kick"?.37:.29)}function rg(n,e,t){return Math.abs(n.x-e.x)<ay(t)&&Math.abs(n.y-e.y)<100}const aa=(n,e,t)=>Math.max(e,Math.min(t,n)),oy=(n,e,t)=>n<e?Math.min(e,n+t):Math.max(e,n-t);function ly(n,e){return Math.min(e*.53,Math.max(85,n.H*2.15))}function wE(n,e,t,i){const r=ly(n,t),s=Number.isFinite(e)?e-n.x:0,a=Math.abs(s)<Math.max(3,t*.007)?0:aa(s*5.2,-r,r),o=Number.isFinite(n.vx)?n.vx:0,l=a===0||o*a<0?12:7.5;return oy(o,a,r*l*i)}function AE(n,e,t,i,r){const s=Math.min(r*.055,r*.18),a=Math.min(r*.074,Math.max(15,(n.H+e.H)*.23)),o=t<=i?n:e,l=o===n?e:n,u=o===n?t:i,c=o===n?i:t;o.x=aa(o.x,s,r-s),l.x=aa(l.x,s,r-s);const d=a-(l.x-o.x);if(d>0){const f=Math.max(0,o.x-u),p=Math.max(0,c-l.x),m=f+p,y=m>1e-6?f/m:.5;o.x-=d*y,l.x+=d*(1-y),o.x<s&&(l.x+=s-o.x,o.x=s),l.x>r-s&&(o.x-=l.x-(r-s),l.x=r-s),o.vx>0&&(o.vx=0),l.vx<0&&(l.vx=0)}return o.facing=1,l.facing=-1,a}function sg(n,e,t,i){const r=n.footwork||(n.footwork={phase:0,amount:0,direction:n.facing||1,speed:0}),s=Math.abs(e)/Math.max(.001,t),a=ly(n,i),o=["walk","idle"].includes(n.state),l=o?aa(s/a,0,1):0;return r.amount=oy(r.amount,l,t*(l>r.amount?9:12)),Math.abs(e)>.08&&o&&(r.direction=Math.sign(e),r.phase=(r.phase+Math.abs(e)/Math.max(18,n.H*.56)*Math.PI*2)%(Math.PI*2)),r.speed=s,r}function ag(n){const e=n.footwork||{phase:0,amount:0,direction:n.facing},t=e.amount,i=e.phase,r=e.direction||1,s=(l,u)=>{const c=Math.sin(l),d=Math.max(0,Math.cos(l));return{thigh:[u*.12+r*c*t*.6,-1+d*t*.13,u*.12],shin:[-r*c*t*.26,-1+d*t*.12,-u*.12-d*t*.34],foot:[r*.76,-.16+d*t*.18,.32]}},a=s(i,-1),o=s(i+Math.PI,1);return{thigh_L:a.thigh,shin_L:a.shin,foot_L:a.foot,thigh_R:o.thigh,shin_R:o.shin,foot_R:o.foot}}function rp(n,e=.34){const t=aa(n/e,0,1),i=r=>r*r*(3-2*r);return t<.16?-.22*i(t/.16):t<.39?-.22+1.22*i((t-.16)/.23):t<.53?1-.13*i((t-.39)/.14):.87*(1-i((t-.53)/.47))}function bE(n,e=.44){const t=aa(n/e,0,1),i=r=>r*r*(3-2*r);return{chamber:t<.24?i(t/.24):t<.58?1-i((t-.24)/.34)*.38:Math.max(0,.62*(1-i((t-.58)/.42))),extension:t<.24?0:t<.47?i((t-.24)/.23):t<.6?1:1-i((t-.6)/.4)}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sp="188",RE=0,og=1,CE=2,$l=1,LE=2,Xa=3,Ir=0,An=1,wi=2,$s=0,io=1,lg=2,ug=3,cg=4,PE=5,Cs=100,NE=101,IE=102,DE=103,UE=104,FE=200,OE=201,kE=202,BE=203,uy=204,cy=205,zE=206,HE=207,GE=208,VE=209,WE=210,XE=211,jE=212,KE=213,qE=214,yd=0,xd=1,Sd=2,wo=3,Md=4,Ed=5,Td=6,wd=7,fy=0,YE=1,$E=2,$i=0,dy=1,hy=2,py=3,ap=4,my=5,gy=6,_y=7,fg="attached",ZE="detached",vy=300,Dr=301,os=302,Zl=303,Jl=304,oa=1e3,Ai=1001,Lu=1002,Ct=1003,Ql=1004,Ad=1005,tn=1006,yy=1007,Ur=1008,Nn=1009,xy=1010,Sy=1011,Ao=1012,op=1013,Pi=1014,In=1015,Ni=1016,lp=1017,up=1018,la=1020,My=35902,Ey=35899,Ty=1021,wy=1022,si=1023,nr=1026,Wi=1027,cp=1028,fp=1029,ls=1030,dp=1031,hp=1033,eu=33776,tu=33777,nu=33778,iu=33779,bd=35840,Rd=35841,Cd=35842,Ld=35843,Pd=36196,Nd=37492,Id=37496,Dd=37488,Ud=37489,Pu=37490,Fd=37491,Od=37808,kd=37809,Bd=37810,zd=37811,Hd=37812,Gd=37813,Vd=37814,Wd=37815,Xd=37816,jd=37817,Kd=37818,qd=37819,Yd=37820,$d=37821,Zd=36492,Jd=36494,Qd=36495,eh=36283,th=36284,Nu=36285,nh=36286,bo=2300,Ro=2301,Gc=2302,dg=2303,hg=2400,pg=2401,mg=2402,JE=2500,QE=0,Ay=1,ih=2,eT=3200,rh=0,tT=1,vr="",Zt="srgb",On="srgb-linear",Iu="linear",yt="srgb",Vc=7680,nT=519,iT=512,rT=513,sT=514,by=515,aT=516,oT=517,Ry=518,Cy=519,Ly=35044,gg="300 es",ai=2e3,Co=2001;function lT(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function uT(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cT(){const n=Lo("canvas");return n.style.display="block",n}const _g={};function Du(...n){const e="THREE."+n.shift();console.log(e,...n)}function Py(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Be(...n){n=Py(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Xe(...n){n=Py(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function oi(...n){const e=n.join(" ");e in _g||(_g[e]=!0,Be(...n))}function fT(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const dT={[yd]:yd,[Sd]:Td,[Md]:Md,[wo]:Ed,[xd]:xd,[Td]:Sd,[wd]:wd,[Ed]:wo};class ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vg=1234567;const ro=Math.PI/180,ua=180/Math.PI;function Ii(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function pp(n,e){return(n%e+e)%e}function hT(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function pT(n,e,t){return n!==e?(t-n)/(e-n):0}function so(n,e,t){return(1-t)*n+t*e}function mT(n,e,t,i){return so(n,e,1-Math.exp(-t*i))}function gT(n,e=1){return e-Math.abs(pp(n,e*2)-e)}function _T(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function vT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function yT(n,e){return n+Math.floor(Math.random()*(e-n+1))}function xT(n,e){return n+Math.random()*(e-n)}function ST(n){return n*(.5-Math.random())}function MT(n){n!==void 0&&(vg=n);let e=vg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ET(n){return n*ro}function TT(n){return n*ua}function wT(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function AT(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Uu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function bT(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),u=s((e+i)/2),c=a((e+i)/2),d=s((e-i)/2),f=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(o*c,l*d,l*f,o*u);break;case"YZY":n.set(l*f,o*c,l*d,o*u);break;case"ZXZ":n.set(l*d,l*f,o*c,o*u);break;case"XZX":n.set(o*c,l*m,l*p,o*u);break;case"YXY":n.set(l*p,o*c,l*m,o*u);break;case"ZYZ":n.set(l*m,l*p,o*c,o*u);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ac(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function gp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const RT={DEG2RAD:ro,RAD2DEG:ua,generateUUID:Ii,clamp:at,euclideanModulo:pp,mapLinear:hT,inverseLerp:pT,lerp:so,damp:mT,pingpong:gT,smoothstep:_T,smootherstep:vT,randInt:yT,randFloat:xT,randFloatSpread:ST,seededRandom:MT,degToRad:ET,radToDeg:TT,isPowerOfTwo:wT,ceilPowerOfTwo:AT,floorPowerOfTwo:Uu,setQuaternionFromProperEuler:bT,normalize:gp,denormalize:mp},Cp=class Cp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cp.prototype.isVector2=!0;let tt=Cp;class bn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3],f=s[a+0],p=s[a+1],m=s[a+2],y=s[a+3];if(d!==y||l!==f||u!==p||c!==m){let g=l*f+u*p+c*m+d*y;g<0&&(f=-f,p=-p,m=-m,y=-y,g=-g);let h=1-o;if(g<.9995){const v=Math.acos(g),x=Math.sin(v);h=Math.sin(h*v)/x,o=Math.sin(o*v)/x,l=l*h+f*o,u=u*h+p*o,c=c*h+m*o,d=d*h+y*o}else{l=l*h+f*o,u=u*h+p*o,c=c*h+m*o,d=d*h+y*o;const v=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=v,u*=v,c*=v,d*=v}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],c=i[r+3],d=s[a],f=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+c*d+l*p-u*f,e[t+1]=l*m+c*f+u*d-o*p,e[t+2]=u*m+c*p+o*f-l*d,e[t+3]=c*m-o*d-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(r/2),d=o(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=f*c*d+u*p*m,this._y=u*p*d-f*c*m,this._z=u*c*m+f*p*d,this._w=u*c*d-f*p*m;break;case"YXZ":this._x=f*c*d+u*p*m,this._y=u*p*d-f*c*m,this._z=u*c*m-f*p*d,this._w=u*c*d+f*p*m;break;case"ZXY":this._x=f*c*d-u*p*m,this._y=u*p*d+f*c*m,this._z=u*c*m+f*p*d,this._w=u*c*d-f*p*m;break;case"ZYX":this._x=f*c*d-u*p*m,this._y=u*p*d+f*c*m,this._z=u*c*m-f*p*d,this._w=u*c*d+f*p*m;break;case"YZX":this._x=f*c*d+u*p*m,this._y=u*p*d+f*c*m,this._z=u*c*m-f*p*d,this._w=u*c*d-f*p*m;break;case"XZY":this._x=f*c*d-u*p*m,this._y=u*p*d-f*c*m,this._z=u*c*m+f*p*d,this._w=u*c*d+f*p*m;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],u=t[2],c=t[6],d=t[10],f=i+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(a-r)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(c-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+u)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-u)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+a*o+r*u-s*l,this._y=r*c+a*l+s*o-i*u,this._z=s*c+a*u+i*l-r*o,this._w=a*c-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Lp=class Lp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),c=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*u+a*d-o*c,this.y=i+l*c+o*u-s*d,this.z=r+l*d+s*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lp.prototype.isVector3=!0;let G=Lp;const Wc=new G,yg=new bn,Pp=class Pp{constructor(e,t,i,r,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u)}set(e,t,i,r,s,a,o,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],d=i[7],f=i[2],p=i[5],m=i[8],y=r[0],g=r[3],h=r[6],v=r[1],x=r[4],S=r[7],T=r[2],w=r[5],_=r[8];return s[0]=a*y+o*v+l*T,s[3]=a*g+o*x+l*w,s[6]=a*h+o*S+l*_,s[1]=u*y+c*v+d*T,s[4]=u*g+c*x+d*w,s[7]=u*h+c*S+d*_,s[2]=f*y+p*v+m*T,s[5]=f*g+p*x+m*w,s[8]=f*h+p*S+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*a*c-t*o*u-i*s*c+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],d=c*a-o*u,f=o*l-c*s,p=u*s-a*l,m=t*d+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=d*y,e[1]=(r*u-c*i)*y,e[2]=(o*i-r*a)*y,e[3]=f*y,e[4]=(c*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=p*y,e[7]=(i*l-u*t)*y,e[8]=(a*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pp.prototype.isMatrix3=!0;let Ke=Pp;const Xc=new Ke,xg=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sg=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function CT(){const n={enabled:!0,workingColorSpace:On,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===yt&&(r.r=Zi(r.r),r.g=Zi(r.g),r.b=Zi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(r.r=Zs(r.r),r.g=Zs(r.g),r.b=Zs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vr?Iu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[On]:{primaries:e,whitePoint:i,transfer:Iu,toXYZ:xg,fromXYZ:Sg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:xg,fromXYZ:Sg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}const ot=CT();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ps;class LT{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ps===void 0&&(ps=Lo("canvas")),ps.width=e.width,ps.height=e.height;const r=ps.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Lo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Zi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zi(t[i]/255)*255):t[i]=Zi(t[i]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let PT=0;class _p{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:PT++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(jc(r[a].image)):s.push(jc(r[a]))}else s=jc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function jc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?LT.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}let NT=0;const Kc=new G;class Qt extends ds{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,i=Ai,r=Ai,s=tn,a=Ur,o=si,l=Nn,u=Qt.DEFAULT_ANISOTROPY,c=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:NT++}),this.uuid=Ii(),this.name="",this.source=new _p(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oa:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case Lu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oa:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case Lu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=vy;Qt.DEFAULT_ANISOTROPY=1;const Np=class Np{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=at(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],d=l[8],f=l[1],p=l[5],m=l[9],y=l[2],g=l[6],h=l[10];if(Math.abs(c-f)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(u+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(u+1)/2,S=(p+1)/2,T=(h+1)/2,w=(c+f)/4,_=(d+y)/4,M=(m+g)/4;return x>S&&x>T?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=_/i):S>T?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=M/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=_/s,r=M/s),this.set(i,r,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-y)/v,this.z=(f-c)/v,this.w=Math.acos((u+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Np.prototype.isVector4=!0;let gt=Np;class IT extends ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Qt({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new _p(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends IT{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ny extends Qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class DT extends Qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Gu=class Gu{constructor(e,t,i,r,s,a,o,l,u,c,d,f,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u,c,d,f,p,m,y,g)}set(e,t,i,r,s,a,o,l,u,c,d,f,p,m,y,g){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=u,h[6]=c,h[10]=d,h[14]=f,h[3]=p,h[7]=m,h[11]=y,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ms.setFromMatrixColumn(e,0).length(),s=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*c,p=a*d,m=o*c,y=o*d;t[0]=l*c,t[4]=-l*d,t[8]=u,t[1]=p+m*u,t[5]=f-y*u,t[9]=-o*l,t[2]=y-f*u,t[6]=m+p*u,t[10]=a*l}else if(e.order==="YXZ"){const f=l*c,p=l*d,m=u*c,y=u*d;t[0]=f+y*o,t[4]=m*o-p,t[8]=a*u,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=p*o-m,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*c,p=l*d,m=u*c,y=u*d;t[0]=f-y*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*c,t[9]=y-f*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*c,p=a*d,m=o*c,y=o*d;t[0]=l*c,t[4]=m*u-p,t[8]=f*u+y,t[1]=l*d,t[5]=y*u+f,t[9]=p*u-m,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*u,m=o*l,y=o*u;t[0]=l*c,t[4]=y-f*d,t[8]=m*d+p,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-u*c,t[6]=p*d+m,t[10]=f-y*d}else if(e.order==="XZY"){const f=a*l,p=a*u,m=o*l,y=o*u;t[0]=l*c,t[4]=-d,t[8]=u*c,t[1]=f*d+y,t[5]=a*c,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*c,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(UT,e,FT)}lookAt(e,t,i){const r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),or.crossVectors(i,Rn),or.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),or.crossVectors(i,Rn)),or.normalize(),al.crossVectors(Rn,or),r[0]=or.x,r[4]=al.x,r[8]=Rn.x,r[1]=or.y,r[5]=al.y,r[9]=Rn.y,r[2]=or.z,r[6]=al.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],d=i[5],f=i[9],p=i[13],m=i[2],y=i[6],g=i[10],h=i[14],v=i[3],x=i[7],S=i[11],T=i[15],w=r[0],_=r[4],M=r[8],P=r[12],b=r[1],D=r[5],O=r[9],N=r[13],W=r[2],V=r[6],te=r[10],k=r[14],B=r[3],F=r[7],z=r[11],re=r[15];return s[0]=a*w+o*b+l*W+u*B,s[4]=a*_+o*D+l*V+u*F,s[8]=a*M+o*O+l*te+u*z,s[12]=a*P+o*N+l*k+u*re,s[1]=c*w+d*b+f*W+p*B,s[5]=c*_+d*D+f*V+p*F,s[9]=c*M+d*O+f*te+p*z,s[13]=c*P+d*N+f*k+p*re,s[2]=m*w+y*b+g*W+h*B,s[6]=m*_+y*D+g*V+h*F,s[10]=m*M+y*O+g*te+h*z,s[14]=m*P+y*N+g*k+h*re,s[3]=v*w+x*b+S*W+T*B,s[7]=v*_+x*D+S*V+T*F,s[11]=v*M+x*O+S*te+T*z,s[15]=v*P+x*N+S*k+T*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],d=e[6],f=e[10],p=e[14],m=e[3],y=e[7],g=e[11],h=e[15],v=l*p-u*f,x=o*p-u*d,S=o*f-l*d,T=a*p-u*c,w=a*f-l*c,_=a*d-o*c;return t*(y*v-g*x+h*S)-i*(m*v-g*T+h*w)+r*(m*x-y*T+h*_)-s*(m*S-y*w+g*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],c=e[10];return t*(a*c-o*u)-i*(s*c-o*l)+r*(s*u-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],d=e[9],f=e[10],p=e[11],m=e[12],y=e[13],g=e[14],h=e[15],v=t*o-i*a,x=t*l-r*a,S=t*u-s*a,T=i*l-r*o,w=i*u-s*o,_=r*u-s*l,M=c*y-d*m,P=c*g-f*m,b=c*h-p*m,D=d*g-f*y,O=d*h-p*y,N=f*h-p*g,W=v*N-x*O+S*D+T*b-w*P+_*M;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/W;return e[0]=(o*N-l*O+u*D)*V,e[1]=(r*O-i*N-s*D)*V,e[2]=(y*_-g*w+h*T)*V,e[3]=(f*w-d*_-p*T)*V,e[4]=(l*b-a*N-u*P)*V,e[5]=(t*N-r*b+s*P)*V,e[6]=(g*S-m*_-h*x)*V,e[7]=(c*_-f*S+p*x)*V,e[8]=(a*O-o*b+u*M)*V,e[9]=(i*b-t*O-s*M)*V,e[10]=(m*w-y*S+h*v)*V,e[11]=(d*S-c*w-p*v)*V,e[12]=(o*P-a*D-l*M)*V,e[13]=(t*D-i*P+r*M)*V,e[14]=(y*x-m*T-g*v)*V,e[15]=(c*T-d*x+f*v)*V,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,c=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,c*o+i,c*l-r*a,0,u*l-r*o,c*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,u=s+s,c=a+a,d=o+o,f=s*u,p=s*c,m=s*d,y=a*c,g=a*d,h=o*d,v=l*u,x=l*c,S=l*d,T=i.x,w=i.y,_=i.z;return r[0]=(1-(y+h))*T,r[1]=(p+S)*T,r[2]=(m-x)*T,r[3]=0,r[4]=(p-S)*w,r[5]=(1-(f+h))*w,r[6]=(g+v)*w,r[7]=0,r[8]=(m+x)*_,r[9]=(g-v)*_,r[10]=(1-(f+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ms.set(r[0],r[1],r[2]).length();const o=ms.set(r[4],r[5],r[6]).length(),l=ms.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Jn.copy(this);const u=1/a,c=1/o,d=1/l;return Jn.elements[0]*=u,Jn.elements[1]*=u,Jn.elements[2]*=u,Jn.elements[4]*=c,Jn.elements[5]*=c,Jn.elements[6]*=c,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,t.setFromRotationMatrix(Jn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=ai,l=!1){const u=this.elements,c=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let m,y;if(l)m=s/(a-s),y=a*s/(a-s);else if(o===ai)m=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===Co)m=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=d,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=ai,l=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,y;if(l)m=1/(a-s),y=a/(a-s);else if(o===ai)m=-2/(a-s),y=-(a+s)/(a-s);else if(o===Co)m=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=d,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Gu.prototype.isMatrix4=!0;let nt=Gu;const ms=new G,Jn=new nt,UT=new G(0,0,0),FT=new G(1,1,1),or=new G,al=new G,Rn=new G,Mg=new nt,Eg=new bn;class Fr{constructor(e=0,t=0,i=0,r=Fr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],c=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eg.setFromEuler(this),this.setFromQuaternion(Eg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fr.DEFAULT_ORDER="XYZ";class Iy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let OT=0;const Tg=new G,gs=new bn,Fi=new nt,ol=new G,La=new G,kT=new G,BT=new bn,wg=new G(1,0,0),Ag=new G(0,1,0),bg=new G(0,0,1),Rg={type:"added"},zT={type:"removed"},_s={type:"childadded",child:null},qc={type:"childremoved",child:null};let Yc=!0,$c=!0;class Vt extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:OT++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new G,t=new Fr,i=new bn,r=new G(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new Ke}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=Yc,this.matrixWorldAutoUpdate=$c,this.matrixWorldNeedsUpdate=!1,this.layers=new Iy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(wg,e)}rotateY(e){return this.rotateOnAxis(Ag,e)}rotateZ(e){return this.rotateOnAxis(bg,e)}translateOnAxis(e,t){return Tg.copy(e).applyQuaternion(this.quaternion),this.position.add(Tg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wg,e)}translateY(e){return this.translateOnAxis(Ag,e)}translateZ(e){return this.translateOnAxis(bg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ol.copy(e):ol.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(La,ol,this.up):Fi.lookAt(ol,La,this.up),this.quaternion.setFromRotationMatrix(Fi),r&&(Fi.extractRotation(r.matrixWorld),gs.setFromRotationMatrix(Fi),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rg),_s.child=e,this.dispatchEvent(_s),_s.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zT),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rg),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,kT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,BT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const u in o){const c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c=e}}Vt.DEFAULT_UP=new G(0,1,0);class Ki extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const HT={type:"move"};class Zc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const y of e.hand.values()){const g=t.getJointPose(y,i),h=this._getHandJoint(u,y);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],f=c.position.distanceTo(d.position),p=.02,m=.005;u.inputState.pinching&&f>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(HT)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ki;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Dy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Jc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=pp(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Jc(a,s,e+1/3),this.g=Jc(a,s,e),this.b=Jc(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=Dy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return ot.workingToColorSpace(cn.copy(this),e),Math.round(at(cn.r*255,0,255))*65536+Math.round(at(cn.g*255,0,255))*256+Math.round(at(cn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(cn.copy(this),t);const i=cn.r,r=cn.g,s=cn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const c=(o+a)/2;if(o===a)l=0,u=0;else{const d=a-o;switch(u=c<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Zt){ot.workingToColorSpace(cn.copy(this),e);const t=cn.r,i=cn.g,r=cn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(Vr),Qn.s===0&&(Qn.h=Vr.h),Vr.s===0&&(Vr.h=Qn.h);const i=so(Qn.h,Vr.h,t),r=so(Qn.s,Vr.s,t),s=so(Qn.l,Vr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new je;je.NAMES=Dy;class GT extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fr,this.environmentIntensity=1,this.environmentRotation=new Fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ei=new G,Oi=new G,Qc=new G,ki=new G,vs=new G,ys=new G,Cg=new G,ef=new G,tf=new G,nf=new G,rf=new gt,sf=new gt,af=new gt;class yr{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ei.subVectors(e,t),r.cross(ei);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ei.subVectors(r,t),Oi.subVectors(i,t),Qc.subVectors(e,t);const a=ei.dot(ei),o=ei.dot(Oi),l=ei.dot(Qc),u=Oi.dot(Oi),c=Oi.dot(Qc),d=a*u-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,p=(u*l-o*c)*f,m=(a*c-o*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return rf.setScalar(0),sf.setScalar(0),af.setScalar(0),rf.fromBufferAttribute(e,t),sf.fromBufferAttribute(e,i),af.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(rf,s.x),a.addScaledVector(sf,s.y),a.addScaledVector(af,s.z),a}static isFrontFacing(e,t,i,r){return ei.subVectors(i,t),Oi.subVectors(e,t),ei.cross(Oi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ei.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return yr.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return yr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;vs.subVectors(r,i),ys.subVectors(s,i),ef.subVectors(e,i);const l=vs.dot(ef),u=ys.dot(ef);if(l<=0&&u<=0)return t.copy(i);tf.subVectors(e,r);const c=vs.dot(tf),d=ys.dot(tf);if(c>=0&&d<=c)return t.copy(r);const f=l*d-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),t.copy(i).addScaledVector(vs,a);nf.subVectors(e,s);const p=vs.dot(nf),m=ys.dot(nf);if(m>=0&&p<=m)return t.copy(s);const y=p*u-l*m;if(y<=0&&u>=0&&m<=0)return o=u/(u-m),t.copy(i).addScaledVector(ys,o);const g=c*m-p*d;if(g<=0&&d-c>=0&&p-m>=0)return Cg.subVectors(s,r),o=(d-c)/(d-c+(p-m)),t.copy(r).addScaledVector(Cg,o);const h=1/(g+y+f);return a=y*h,o=f*h,t.copy(i).addScaledVector(vs,a).addScaledVector(ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Di{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(s,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ll.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ll.copy(i.boundingBox)),ll.applyMatrix4(e.matrixWorld),this.union(ll)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Pa),ul.subVectors(this.max,Pa),xs.subVectors(e.a,Pa),Ss.subVectors(e.b,Pa),Ms.subVectors(e.c,Pa),!of(VT,xs,Ss,Ms,ul)))return!1;lr.subVectors(Ss,xs),ur.subVectors(Ms,Ss),Wr.subVectors(xs,Ms);let t=[0,-lr.z,lr.y,0,-ur.z,ur.y,0,-Wr.z,Wr.y,lr.z,0,-lr.x,ur.z,0,-ur.x,Wr.z,0,-Wr.x,-lr.y,lr.x,0,-ur.y,ur.x,0,-Wr.y,Wr.x,0];return of(t,xs,Ss,Ms,ul)?(cl.crossVectors(lr,ur),t=[cl.x,cl.y,cl.z],of(t,xs,Ss,Ms,ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bi=[new G,new G,new G,new G,new G,new G,new G,new G],ti=new G,ll=new Di,xs=new G,Ss=new G,Ms=new G,lr=new G,ur=new G,Wr=new G,Pa=new G,ul=new G,cl=new G,Xr=new G,VT=[1,0,0,0,1,0,0,0,1];function of(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Xr.fromArray(n,s);const o=r.x*Math.abs(Xr.x)+r.y*Math.abs(Xr.y)+r.z*Math.abs(Xr.z),l=e.dot(Xr),u=t.dot(Xr),c=i.dot(Xr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}const zt=new G,fl=new tt;let WT=0;class jn extends ds{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:WT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ly,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?ac(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fl.fromBufferAttribute(this,t),fl.applyMatrix3(e),this.setXY(t,fl.x,fl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mp(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):gp(e,this.array)}}class Uy extends jn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Fy extends jn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ci extends jn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const XT=new Di,Na=new G,lf=new G;class Ui{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):XT.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);const t=Na.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Na,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(lf)),this.expandByPoint(Na.copy(e.center).sub(lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let jT=0;const zn=new nt,uf=new Vt,Es=new G,Cn=new Di,Ia=new Di,vi=new G,dl=new G,hl=new G;class hi extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jT++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lT(e)?Fy:Uy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return uf.lookAt(e),uf.updateMatrix(),this.applyMatrix4(uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ci(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(dl.addVectors(this.boundingBox.min,Cn.min),hl.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(dl),this.boundingBox.expandByPoint(hl)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ia.setFromBufferAttribute(o),this.morphTargetsRelative?(dl.addVectors(Cn.min,Ia.min),hl.addVectors(Cn.max,Ia.max),Cn.expandByPoint(dl),Cn.expandByPoint(hl)):(Cn.expandByPoint(Ia.min),Cn.expandByPoint(Ia.max))}Cn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)vi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(vi));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)vi.fromBufferAttribute(o,u),l&&(Es.fromBufferAttribute(e,u),vi.add(Es)),r=Math.max(r,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new jn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new G,l[P]=new G;const c=new G,d=new G,f=new G,p=new tt,m=new tt,y=new tt,g=new G,h=new G;function v(P,b,D){u[P]=u[b]=u[D]=1,c.fromBufferAttribute(i,P),d.fromBufferAttribute(i,b),f.fromBufferAttribute(i,D),p.fromBufferAttribute(s,P),m.fromBufferAttribute(s,b),y.fromBufferAttribute(s,D),d.sub(c),f.sub(c),m.sub(p),y.sub(p);const O=1/(m.x*y.y-y.x*m.y);isFinite(O)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(O),h.copy(f).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(O),o[P].add(g),o[b].add(g),o[D].add(g),l[P].add(h),l[b].add(h),l[D].add(h))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,b=x.length;P<b;++P){const D=x[P],O=D.start,N=D.count;for(let W=O,V=Math.min(e.count,O+N);W<V;W+=3)v(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const S=new G,T=new G,w=new G,_=new G;function M(P){w.fromBufferAttribute(r,P),_.copy(w);const b=o[P];S.copy(b),S.sub(w.multiplyScalar(w.dot(b))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),T.crossVectors(_,b);const O=T.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,O)}for(let P=0,b=i.count;P<b;++P)u[P]&&M(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new jn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new G,s=new G,a=new G,o=new G,l=new G,u=new G,c=new G,d=new G;if(e)for(let f=0,p=e.count;f<p;f+=3){const m=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),c.subVectors(a,s),d.subVectors(r,s),c.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,g),o.add(c),l.add(c),u.add(c),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,s),d.subVectors(r,s),c.cross(d),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(o,l){const u=o.array,c=o.itemSize,d=o.normalized,f=new u.constructor(l.length*c);let p=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*c;for(let h=0;h<c;h++)f[m++]=u[p++]}return new jn(f,c,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hi,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);t.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let c=0,d=u.length;c<d;c++){const f=u[c],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let d=0,f=u.length;d<f;d++){const p=u[d];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],d=s[u];for(let f=0,p=d.length;f<p;f++)c.push(d[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,c=a.length;u<c;u++){const d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class KT{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ly,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Lg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Lg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Lg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ii()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const mn=new G;class vp{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?ac(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Du("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new jn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new vp(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Du("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mp(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):gp(e,this.data.array)}}const cf=new G,qT=new G,YT=new Ke;class pr{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=cf.subVectors(i,t).cross(qT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(cf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||YT.getNormalMatrix(e),r=this.coplanarPoint(cf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $T=0;class Li extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$T++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=io,this.side=Ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uy,this.blendDst=cy,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nT,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vc,this.stencilZFail=Vc,this.stencilZPass=Vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new pr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const zi=new G,ff=new G,pl=new G,ml=new G;class oc{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ff.copy(e).add(t).multiplyScalar(.5),pl.copy(t).sub(e).normalize(),ml.copy(this.origin).sub(ff);const s=e.distanceTo(t)*.5,a=-this.direction.dot(pl),o=ml.dot(this.direction),l=-ml.dot(pl),u=ml.lengthSq(),c=Math.abs(1-a*a);let d,f,p,m;if(c>0)if(d=a*l-o,f=a*o-l,m=s*c,d>=0)if(f>=-m)if(f<=m){const y=1/c;d*=y,f*=y,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+u}else f=s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+u;else f=-s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+u;else f<=-m?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+u):f<=m?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+u);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ff).addScaledVector(pl,f),p}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);const i=zi.dot(this.direction),r=zi.dot(zi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,d=e.x-a.x,f=e.y-a.y,p=e.z-a.z,m=t.x-a.x,y=t.y-a.y,g=t.z-a.z,h=i.x-a.x,v=i.y-a.y,x=i.z-a.z,S=Math.abs(l),T=Math.abs(u),w=Math.abs(c);let _,M,P,b,D,O,N,W,V,te,k,B;if(S>=T&&S>=w?(P=l,O=d,V=m,B=h,l>=0?(_=u,M=c,b=f,D=p,N=y,W=g,te=v,k=x):(_=c,M=u,b=p,D=f,N=g,W=y,te=x,k=v)):T>=w?(P=u,O=f,V=y,B=v,u>=0?(_=c,M=l,b=p,D=d,N=g,W=m,te=x,k=h):(_=l,M=c,b=d,D=p,N=m,W=g,te=h,k=x)):(P=c,O=p,V=g,B=x,c>=0?(_=l,M=u,b=d,D=f,N=m,W=y,te=h,k=v):(_=u,M=l,b=f,D=d,N=y,W=m,te=v,k=h)),P===0)return null;const F=_/P,z=M/P,re=1/P,le=b-F*O,Pe=D-z*O,Z=N-F*V,ye=W-z*V,me=te-F*B,Ae=k-z*B,ce=me*ye-Ae*Z,ze=le*Ae-Pe*me,_t=Z*Pe-ye*le;if(r){if(ce<0||ze<0||_t<0)return null}else if((ce<0||ze<0||_t<0)&&(ce>0||ze>0||_t>0))return null;const fe=ce+ze+_t;if(fe===0)return null;const Oe=re*(ce*O+ze*V+_t*B);return(fe>0?Oe<0:Oe>0)?null:this.at(Oe/fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gs extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fr,this.combine=fy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pg=new nt,jr=new oc,gl=new Ui,Ng=new G,_l=new G,vl=new G,yl=new G,Ig=new G,Dg=new G,Ug=new G,xl=new tt,Sl=new tt,Ml=new tt,df=new gt,El=new gt,Fg=new G,Tl=new G;class di extends Vt{constructor(e=new hi,t=new Gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(a&&l){El.setScalar(0);for(let u=0,c=a.length;u<c;u++){const d=l[u];d!==0&&(df.fromBufferAttribute(a[u],t),o?El.addScaledVector(df,d):El.addScaledVector(df.sub(i),d))}i.add(El)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),jr.copy(e.ray).recast(e.near),!(gl.containsPoint(jr.origin)===!1&&(jr.intersectSphere(gl,Ng)===null||jr.origin.distanceToSquared(Ng)>(e.far-e.near)**2))&&(Pg.copy(s).invert(),jr.copy(e.ray).applyMatrix4(Pg),!(i.boundingBox!==null&&jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){const g=f[m],h=a[g.materialIndex],v=Math.max(g.start,p.start),x=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let S=v,T=x;S<T;S+=3){const w=o.getX(S),_=o.getX(S+1),M=o.getX(S+2);r=wl(this,h,e,i,u,c,d,w,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=m,h=y;g<h;g+=3){const v=o.getX(g),x=o.getX(g+1),S=o.getX(g+2);r=wl(this,a,e,i,u,c,d,v,x,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){const g=f[m],h=a[g.materialIndex],v=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=v,T=x;S<T;S+=3){const w=S,_=S+1,M=S+2;r=wl(this,h,e,i,u,c,d,w,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,h=y;g<h;g+=3){const v=g,x=g+1,S=g+2;r=wl(this,a,e,i,u,c,d,v,x,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function ZT(n,e,t,i,r,s,a,o){let l;if(e.side===An?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ir,o),l===null)return null;Tl.copy(o),Tl.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Tl);return u<t.near||u>t.far?null:{distance:u,point:Tl.clone(),object:n}}function wl(n,e,t,i,r,s,a,o,l,u){n.getVertexAttribute("position",o,_l),n.getVertexAttribute("position",l,vl),n.getVertexAttribute("position",u,yl);const c=ZT(n,e,t,i,_l,vl,yl,Fg);if(c){const d=new G;yr.getBarycoord(Fg,_l,vl,yl,d),r&&(n.getVertexAttribute("uv",o,xl),n.getVertexAttribute("uv",l,Sl),n.getVertexAttribute("uv",u,Ml),c.uv=new tt().addScaledVector(xl,d.x).addScaledVector(Sl,d.y).addScaledVector(Ml,d.z)),s&&(n.getVertexAttribute("uv1",o,xl),n.getVertexAttribute("uv1",l,Sl),n.getVertexAttribute("uv1",u,Ml),c.uv1=new tt().addScaledVector(xl,d.x).addScaledVector(Sl,d.y).addScaledVector(Ml,d.z)),a&&(n.getVertexAttribute("normal",o,Ig),n.getVertexAttribute("normal",l,Dg),n.getVertexAttribute("normal",u,Ug),c.normal=new G().addScaledVector(Ig,d.x).addScaledVector(Dg,d.y).addScaledVector(Ug,d.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a:o,b:l,c:u,normal:new G,materialIndex:0};yr.getNormal(_l,vl,yl,f.normal),c.face=f,c.barycoord=d}return c}const Da=new gt,Og=new gt,kg=new gt,Bg=new gt,Ua=new gt,Al=new G,hf=new Ui,zg=new nt,pf=new oc;class JT extends di{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fg,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Di),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Al),this.boundingBox.expandByPoint(Al)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ui),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Al),this.boundingSphere.expandByPoint(Al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hf.copy(this.boundingSphere),hf.applyMatrix4(r),e.ray.intersectsSphere(hf)!==!1&&(zg.copy(r).invert(),pf.copy(e.ray).applyMatrix4(zg),!(this.boundingBox!==null&&pf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pf)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Ua.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Ua),i.x=Ua.x,i.y=Ua.y,i.z=Ua.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new gt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fg?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ZE?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,r=this.geometry;Og.fromBufferAttribute(r.attributes.skinIndex,e),kg.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Da.copy(t),t.set(0,0,0,0)):(Da.set(t.x,t.y,t.z,1),t.set(0,0,0)),Da.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const a=kg.getComponent(s);if(a!==0){const o=Og.getComponent(s);Bg.copy(Da).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(Bg,a)}}return t.isVector4&&(t.w=Da.w),t.applyMatrix4(this.bindMatrixInverse)}}class Oy extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class yp extends Qt{constructor(e=null,t=1,i=1,r,s,a,o,l,u=Ct,c=Ct,d,f){super(null,a,o,l,u,c,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hg=new nt,QT=new nt;class xp{constructor(e=[],t=[]){this.uuid=Ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new nt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:QT;Hg.multiplyMatrices(o,t[s]),Hg.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new xp(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new yp(t,e,e,si,In);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const s=e.bones[i];let a=t[s];a===void 0&&(Be("Skeleton: No bone found with UUID:",s),a=new Oy),this.bones.push(a),this.boneInverses.push(new nt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const a=t[r];e.bones.push(a.uuid);const o=i[r];e.boneInverses.push(o.toArray())}return e}}class Fu extends jn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ts=new nt,Gg=new nt,bl=[],Vg=new Di,ew=new nt,Fa=new di,Oa=new Ui;class tw extends di{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ew)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ts),Vg.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Vg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ts),Oa.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(Oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(i),e.ray.intersectsSphere(Oa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ts),Gg.multiplyMatrices(i,Ts),Fa.matrixWorld=Gg,Fa.raycast(e,bl);for(let a=0,o=bl.length;a<o;a++){const l=bl[a];l.instanceId=s,l.object=this,t.push(l)}bl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new yp(new Float32Array(r*this.count),r,this.count,cp,In));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Kr=new Ui,nw=new tt(.5,.5),Rl=new G;class Po{constructor(e=new pr,t=new pr,i=new pr,r=new pr,s=new pr,a=new pr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],c=s[4],d=s[5],f=s[6],p=s[7],m=s[8],y=s[9],g=s[10],h=s[11],v=s[12],x=s[13],S=s[14],T=s[15];if(r[0].setComponents(u-a,p-c,h-m,T-v).normalize(),r[1].setComponents(u+a,p+c,h+m,T+v).normalize(),r[2].setComponents(u+o,p+d,h+y,T+x).normalize(),r[3].setComponents(u-o,p-d,h-y,T-x).normalize(),i)r[4].setComponents(l,f,g,S).normalize(),r[5].setComponents(u-l,p-f,h-g,T-S).normalize();else if(r[4].setComponents(u-l,p-f,h-g,T-S).normalize(),t===ai)r[5].setComponents(u+l,p+f,h+g,T+S).normalize();else if(t===Co)r[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){Kr.center.set(0,0,0);const t=nw.distanceTo(e.center);return Kr.radius=.7071067811865476+t,Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Rl.x=r.normal.x>0?e.max.x:e.min.x,Rl.y=r.normal.y>0?e.max.y:e.min.y,Rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Wg=new nt;class Sp{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Wg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Po),i[r].setFromProjectionMatrix(Wg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Po),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Sp().copy(this)}}class ky extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ou=new G,ku=new G,Xg=new nt,ka=new oc,Cl=new Ui,mf=new G,jg=new G;class Mp extends Vt{constructor(e=new hi,t=new ky){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ou.fromBufferAttribute(t,r-1),ku.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ou.distanceTo(ku);e.setAttribute("lineDistance",new ci(i,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=s,e.ray.intersectsSphere(Cl)===!1)return;Xg.copy(r).invert(),ka.copy(e.ray).applyMatrix4(Xg);const o=s/r.getMaxScaleOnAxis(),l=o*o,u=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){const p=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let y=p,g=m-1;y<g;y+=u){const h=c.getX(y),v=c.getX(y+1),x=Ll(this,e,ka,l,h,v,y);x&&t.push(x)}if(this.isLineLoop){const y=c.getX(m-1),g=c.getX(p),h=Ll(this,e,ka,l,y,g,m-1);h&&t.push(h)}}else{const p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let y=p,g=m-1;y<g;y+=u){const h=Ll(this,e,ka,l,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){const y=Ll(this,e,ka,l,m-1,p,m-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ll(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Ou.fromBufferAttribute(o,r),ku.fromBufferAttribute(o,s),t.distanceSqToSegment(Ou,ku,mf,jg)>i)return;mf.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(mf);if(!(u<e.near||u>e.far))return{distance:u,point:jg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Kg=new G,qg=new G;class iw extends Mp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Kg.fromBufferAttribute(t,r),qg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Kg.distanceTo(qg);e.setAttribute("lineDistance",new ci(i,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class rw extends Mp{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class By extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yg=new nt,sh=new oc,Pl=new Ui,Nl=new G;class sw extends Vt{constructor(e=new hi,t=new By){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(r),Pl.radius+=s,e.ray.intersectsSphere(Pl)===!1)return;Yg.copy(r).invert(),sh.copy(e.ray).applyMatrix4(Yg);const o=s/r.getMaxScaleOnAxis(),l=o*o,u=i.index,d=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=f,y=p;m<y;m++){const g=u.getX(m);Nl.fromBufferAttribute(d,g),$g(Nl,g,l,r,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=f,y=p;m<y;m++)Nl.fromBufferAttribute(d,m),$g(Nl,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function $g(n,e,t,i,r,s,a){const o=sh.distanceSqToPoint(n);if(o<t){const l=new G;sh.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class zy extends Qt{constructor(e=[],t=Dr,i,r,s,a,o,l,u,c){super(e,t,i,r,s,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ca extends Qt{constructor(e,t,i=Pi,r,s,a,o=Ct,l=Ct,u,c=nr,d=1){if(c!==nr&&c!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,a,o,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _p(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Hy extends ca{constructor(e,t=Pi,i=Dr,r,s,a=Ct,o=Ct,l,u=nr){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,r,s,a,o,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Gy extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zo extends hi{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],c=[],d=[];let f=0,p=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ci(u,3)),this.setAttribute("normal",new ci(c,3)),this.setAttribute("uv",new ci(d,2));function m(y,g,h,v,x,S,T,w,_,M,P){const b=S/_,D=T/M,O=S/2,N=T/2,W=w/2,V=_+1,te=M+1;let k=0,B=0;const F=new G;for(let z=0;z<te;z++){const re=z*D-N;for(let le=0;le<V;le++){const Pe=le*b-O;F[y]=Pe*v,F[g]=re*x,F[h]=W,u.push(F.x,F.y,F.z),F[y]=0,F[g]=0,F[h]=w>0?1:-1,c.push(F.x,F.y,F.z),d.push(le/_),d.push(1-z/M),k+=1}}for(let z=0;z<M;z++)for(let re=0;re<_;re++){const le=f+re+V*z,Pe=f+re+V*(z+1),Z=f+(re+1)+V*(z+1),ye=f+(re+1)+V*z;l.push(le,Pe,ye),l.push(Pe,Z,ye),B+=6}o.addGroup(p,B,P),p+=B,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class lc extends hi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),u=o+1,c=l+1,d=e/o,f=t/l,p=[],m=[],y=[],g=[];for(let h=0;h<c;h++){const v=h*f-a;for(let x=0;x<u;x++){const S=x*d-s;m.push(S,-v,0),y.push(0,0,1),g.push(x/o),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<o;v++){const x=v+u*h,S=v+u*(h+1),T=v+1+u*(h+1),w=v+1+u*h;p.push(x,S,w),p.push(S,T,w)}this.setIndex(p),this.setAttribute("position",new ci(m,3)),this.setAttribute("normal",new ci(y,3)),this.setAttribute("uv",new ci(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lc(e.width,e.height,e.widthSegments,e.heightSegments)}}function fa(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Zg(r))r.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Zg(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function gn(n){const e={};for(let t=0;t<n.length;t++){const i=fa(n[t]);for(const r in i)e[r]=i[r]}return e}function Zg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function aw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const ow={clone:fa,merge:gn};var lw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class us extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lw,this.fragmentShader=uw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fa(e.uniforms),this.uniformsGroups=aw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new je().setHex(r.value);break;case"v2":this.uniforms[i].value=new tt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new G().fromArray(r.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(r.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class cw extends us{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ep extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pi extends Ep{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class fw extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dw extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function mr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ja(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function hw(n){function e(r,s){return n[r]-n[s]}const t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function Jg(n,e,t){const i=n.length,r=new n.constructor(i);for(let s=0,a=0;a!==i;++s){const o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=n[o+l]}return r}function pw(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=n[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=n[r++];while(s!==void 0)}class ma{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break t}a=t.length;break n}if(!(e>=s)){const o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break t}a=i,i=0;break n}break e}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class mw extends ma{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hg,endingEnd:hg}}intervalChanged_(e,t,i){const r=this.parameterPositions;let s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pg:s=e,o=2*t-i;break;case mg:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case pg:a=e,l=2*i-t;break;case mg:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}const u=(i-t)*.5,c=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-i),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-t)/(r-t),y=m*m,g=y*m,h=-f*g+2*f*y-f*m,v=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,x=(-1-p)*g+(1.5+p)*y+.5*m,S=p*g-p*y;for(let T=0;T!==o;++T)s[T]=h*a[c+T]+v*a[u+T]+x*a[l+T]+S*a[d+T];return s}}class gw extends ma{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(i-t)/(r-t),d=1-c;for(let f=0;f!==o;++f)s[f]=a[u+f]*d+a[l+f]*c;return s}}class _w extends ma{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class vw extends ma{interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this.inTangents,d=this.outTangents;if(!c||!d){const m=(i-t)/(r-t),y=1-m;for(let g=0;g!==o;++g)s[g]=a[u+g]*y+a[l+g]*m;return s}const f=o*2,p=e-1;for(let m=0;m!==o;++m){const y=a[u+m],g=a[l+m],h=p*f+m*2,v=d[h],x=d[h+1],S=e*f+m*2,T=c[S],w=c[S+1],_=xw(i,t,v,T,r);s[m]=Wy(_,y,x,w,g)}return s}}function Wy(n,e,t,i,r){const s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function yw(n,e,t,i,r){const s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function xw(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){const o=Wy(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;const l=yw(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}class mi{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ja(e.settings)&&(i.settings={inTangents:mr(e.settings.inTangents,Array),outTangents:mr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _w(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gw(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mw(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new vw(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bo:t=this.InterpolantFactoryMethodDiscrete;break;case Ro:t=this.InterpolantFactoryMethodLinear;break;case Gc:t=this.InterpolantFactoryMethodSmooth;break;case dg:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return Gc;case this.InterpolantFactoryMethodBezier:return dg}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ja(this.settings)&&(Qg(this.settings.inTangents,e),Qg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ja(this.settings)&&(e0(this.settings.inTangents,e),e0(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,r=i.length;let s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,r=this.values,s=i.length;s===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&uT(r))for(let o=0,l=r.length;o!==l;++o){const u=r[o];if(isNaN(u)){Xe("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Gc,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(r)l=!0;else{const d=o*i,f=d-i,p=d+i;for(let m=0;m!==i;++m){const y=t[d+m];if(y!==t[f+m]||y!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,u=0;u!==i;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,ja(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}}function Qg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function e0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Ro;class ga extends mi{constructor(e,t,i){super(e,t,i)}}ga.prototype.ValueTypeName="bool";ga.prototype.ValueBufferType=Array;ga.prototype.DefaultInterpolation=bo;ga.prototype.InterpolantFactoryMethodLinear=void 0;ga.prototype.InterpolantFactoryMethodSmooth=void 0;class Xy extends mi{constructor(e,t,i,r){super(e,t,i,r)}}Xy.prototype.ValueTypeName="color";class No extends mi{constructor(e,t,i,r){super(e,t,i,r)}}No.prototype.ValueTypeName="number";class Sw extends ma{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t);let u=e*o;for(let c=u+o;u!==c;u+=4)bn.slerpFlat(s,0,a,u-o,a,u,l);return s}}class Io extends mi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Sw(this.times,this.values,this.getValueSize(),e)}}Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;class _a extends mi{constructor(e,t,i){super(e,t,i)}}_a.prototype.ValueTypeName="string";_a.prototype.ValueBufferType=Array;_a.prototype.DefaultInterpolation=bo;_a.prototype.InterpolantFactoryMethodLinear=void 0;_a.prototype.InterpolantFactoryMethodSmooth=void 0;class Bu extends mi{constructor(e,t,i,r){super(e,t,i,r)}}Bu.prototype.ValueTypeName="vector";class Mw{constructor(e="",t=-1,i=[],r=JE){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Tw(i[a]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=i.length;s!==a;++s)t.push(mi.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],u=[];l.push((o+s-1)%s,o,(o+1)%s),u.push(0,1,0);const c=hw(l);l=Jg(l,1,c),u=Jg(u,1,c),!r&&l[0]===0&&(l.push(s),u.push(u[0])),a.push(new No(".morphTargetInfluences["+t[o].name+"]",l,u).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const u=e[o],c=u.name.match(s);if(c&&c.length>1){const d=c[1];let f=r[d];f||(r[d]=f=[]),f.push(u)}}const a=[];for(const o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return a}resetDuration(){const e=this.tracks;let t=0;for(let i=0,r=e.length;i!==r;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Ew(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return No;case"vector":case"vector2":case"vector3":case"vector4":return Bu;case"color":return Xy;case"quaternion":return Io;case"bool":case"boolean":return ga;case"string":return _a}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Tw(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Ew(n.type);if(n.times===void 0){const i=[],r=[];pw(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),ja(n.settings)&&(t.settings={inTangents:mr(n.settings.inTangents,Float32Array),outTangents:mr(n.settings.outTangents,Float32Array)}),t}const qi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(t0(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!t0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function t0(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class ww{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return u.push(c,d),this},this.removeHandler=function(c){const d=u.indexOf(c);return d!==-1&&u.splice(d,2),this},this.getHandler=function(c){for(let d=0,f=u.length;d<f;d+=2){const p=u[d],m=u[d+1];if(p.global&&(p.lastIndex=0),p.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Aw=new ww;class va{constructor(e){this.manager=e!==void 0?e:Aw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}va.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hi={};class bw extends Error{constructor(e,t){super(e),this.response=t}}class jy extends va{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=qi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:i,onError:r});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;const c=Hi[e],d=u.body.getReader(),f=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),p=f?parseInt(f):0,m=p!==0;let y=0;const g=new ReadableStream({start(h){v();function v(){d.read().then(({done:x,value:S})=>{if(x)h.close();else{y+=S.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:p});for(let w=0,_=c.length;w<_;w++){const M=c[w];M.onProgress&&M.onProgress(T)}h.enqueue(S),v()}},x=>{h.error(x)})}}});return new Response(g)}else throw new bw(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(l){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return u.json();default:if(o==="")return u.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return u.arrayBuffer().then(m=>p.decode(m))}}}).then(u=>{qi.add(`file:${e}`,u);const c=Hi[e];delete Hi[e];for(let d=0,f=c.length;d<f;d++){const p=c[d];p.onLoad&&p.onLoad(u)}}).catch(u=>{const c=Hi[e];if(c===void 0)throw this.manager.itemError(e),u;delete Hi[e];for(let d=0,f=c.length;d<f;d++){const p=c[d];p.onError&&p.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ws=new WeakMap;class Rw extends va{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=qi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=ws.get(a);d===void 0&&(d=[],ws.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=Lo("img");function l(){c(),t&&t(this);const d=ws.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onLoad&&p.onLoad(this)}ws.delete(this),s.manager.itemEnd(e)}function u(d){c(),r&&r(d),qi.remove(`image:${e}`);const f=ws.get(this)||[];for(let p=0;p<f.length;p++){const m=f[p];m.onError&&m.onError(d)}ws.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qi.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Cw extends va{constructor(e){super(e)}load(e,t,i,r){const s=new Qt,a=new Rw(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class uc extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Lw extends uc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const gf=new nt,n0=new G,i0=new G;class Tp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Po,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;n0.setFromMatrixPosition(e.matrixWorld),t.position.copy(n0),i0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(i0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Co||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Il=new G,Dl=new bn,yi=new G;class Ky extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Il,Dl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Dl,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Il,Dl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Dl,yi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const cr=new G,r0=new tt,s0=new tt;class Pn extends Ky{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,r0,s0),t.subVectors(s0,r0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ro*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Pw extends Tp{constructor(){super(new Pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=ua*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Nw extends uc{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Pw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Iw extends Tp{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}}class Dw extends uc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Iw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class cc extends Ky{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Uw extends Tp{constructor(){super(new cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ah extends uc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Uw}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ao{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const _f=new WeakMap;class Fw extends va{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=qi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(u=>{_f.has(a)===!0?(r&&r(_f.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(u),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(u){return qi.add(`image-bitmap:${e}`,u),t&&t(u),s.manager.itemEnd(e),u}).catch(function(u){r&&r(u),_f.set(l,u),qi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});qi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const As=-90,bs=1;class wp extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Pn(As,bs,e,t);r.layers=this.layers,this.add(r);const s=new Pn(As,bs,e,t);s.layers=this.layers,this.add(s);const a=new Pn(As,bs,e,t);a.layers=this.layers,this.add(a);const o=new Pn(As,bs,e,t);o.layers=this.layers,this.add(o);const l=new Pn(As,bs,e,t);l.layers=this.layers,this.add(l);const u=new Pn(As,bs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const u of t)this.remove(u);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,c]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Ow extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Ap="\\[\\]\\.:\\/",kw=new RegExp("["+Ap+"]","g"),bp="[^"+Ap+"]",Bw="[^"+Ap.replace("\\.","")+"]",zw=/((?:WC+[\/:])*)/.source.replace("WC",bp),Hw=/(WCOD+)?/.source.replace("WCOD",Bw),Gw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bp),Vw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bp),Ww=new RegExp("^"+zw+Hw+Gw+Vw+"$"),Xw=["material","materials","bones","map"],Ul=["__proto__","constructor","prototype"];class jw{constructor(e,t,i){const r=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class xt{constructor(e,t,i){this.path=t,this.parsedPath=i||xt.parseTrackName(t),this.node=xt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new xt.Composite(e,t,i):new xt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kw,"")}static parseTrackName(e){const t=Ww.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=i.nodeName.substring(r+1);Xw.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=xt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ul.includes(i)||Ul.includes(t.objectIndex)||Ul.includes(r)||Ul.includes(s)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}const a=e[r];if(a===void 0){const u=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}xt.Composite=jw;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function a0(n,e,t,i){const r=Kw(i);switch(t){case Ty:return n*e;case cp:return n*e/r.components*r.byteLength;case fp:return n*e/r.components*r.byteLength;case ls:return n*e*2/r.components*r.byteLength;case dp:return n*e*2/r.components*r.byteLength;case wy:return n*e*3/r.components*r.byteLength;case si:return n*e*4/r.components*r.byteLength;case hp:return n*e*4/r.components*r.byteLength;case eu:case tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nu:case iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rd:case Ld:return Math.max(n,16)*Math.max(e,8)/4;case bd:case Cd:return Math.max(n,8)*Math.max(e,8)/2;case Pd:case Nd:case Dd:case Ud:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Id:case Pu:case Fd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Od:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Vd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case qd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case $d:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zd:case Jd:case Qd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case eh:case th:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nu:case nh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kw(n){switch(n){case Nn:case xy:return{byteLength:1,components:1};case Ao:case Sy:case Ni:return{byteLength:2,components:1};case lp:case up:return{byteLength:2,components:4};case Pi:case op:case In:return{byteLength:4,components:1};case My:case Ey:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sp}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qy(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function qw(n){const e=new WeakMap;function t(l,u){const c=l.array,d=l.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(u,p),n.bufferData(u,c,d),l.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,u,c){const d=u.array,f=u.updateRanges;if(n.bindBuffer(c,l),f.length===0)n.bufferSubData(c,0,d);else{f.sort(r);let p=0;for(let m=1;m<f.length;m++){const y=f[p],g=f[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,y=f.length;m<y;m++){const g=f[m];n.bufferSubData(c,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(l,u){return l.start-u.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=e.get(l);u&&(n.deleteBuffer(u.buffer),e.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=e.get(l);if(c===void 0)e.set(l,t(l,u));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,u),c.version=l.version}}return{get:s,remove:a,update:o}}var Yw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$w=`#ifdef USE_ALPHAHASH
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
#endif`,Zw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,n1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i1=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,r1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l1=`#ifdef USE_IRIDESCENCE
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
#endif`,u1=`#ifdef USE_BUMPMAP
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
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,v1=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,y1=`vec3 transformedNormal = objectNormal;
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
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T1="gl_FragColor = linearToOutputTexel( gl_FragColor );",w1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,P1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,z1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,H1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,j1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,K1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,q1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rA=`#if defined( USE_POINTS_UV )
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
#endif`,sA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lA=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cA=`#ifdef USE_MORPHTARGETS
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
#endif`,fA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_A=`#ifdef USE_NORMALMAP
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
#endif`,vA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,SA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,TA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,LA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,PA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,NA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,IA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,DA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UA=`#ifdef USE_SKINNING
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
#endif`,FA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OA=`#ifdef USE_SKINNING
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
#endif`,kA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GA=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,VA=`#ifdef USE_TRANSMISSION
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
#endif`,WA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,XA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,jA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,KA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YA=`uniform sampler2D t2D;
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
}`,$A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eb=`#include <common>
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
}`,tb=`#if DEPTH_PACKING == 3200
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
}`,nb=`#define DISTANCE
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
}`,ib=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ab=`uniform float scale;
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
}`,ob=`uniform vec3 diffuse;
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
}`,lb=`#include <common>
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
}`,ub=`uniform vec3 diffuse;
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
}`,cb=`#define LAMBERT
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
}`,fb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,db=`#define MATCAP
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
}`,hb=`#define MATCAP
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
}`,pb=`#define NORMAL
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
}`,mb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gb=`#define PHONG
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
}`,_b=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,vb=`#define STANDARD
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
}`,yb=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,xb=`#define TOON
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
}`,Sb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Mb=`uniform float size;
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
}`,Eb=`uniform vec3 diffuse;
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
}`,Tb=`#include <common>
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
}`,wb=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Ab=`uniform float rotation;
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
}`,bb=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Yw,alphahash_pars_fragment:$w,alphamap_fragment:Zw,alphamap_pars_fragment:Jw,alphatest_fragment:Qw,alphatest_pars_fragment:e1,aomap_fragment:t1,aomap_pars_fragment:n1,batching_pars_vertex:i1,batching_vertex:r1,begin_vertex:s1,beginnormal_vertex:a1,bsdfs:o1,iridescence_fragment:l1,bumpmap_pars_fragment:u1,clipping_planes_fragment:c1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:d1,clipping_planes_vertex:h1,color_fragment:p1,color_pars_fragment:m1,color_pars_vertex:g1,color_vertex:_1,common:v1,defaultnormal_vertex:y1,displacementmap_pars_vertex:x1,displacementmap_vertex:S1,emissivemap_fragment:M1,emissivemap_pars_fragment:E1,colorspace_fragment:T1,colorspace_pars_fragment:w1,envmap_fragment:A1,envmap_common_pars_fragment:b1,envmap_pars_fragment:R1,envmap_pars_vertex:C1,envmap_physical_pars_fragment:z1,envmap_vertex:L1,fog_vertex:P1,fog_pars_vertex:N1,fog_fragment:I1,fog_pars_fragment:D1,gradientmap_pars_fragment:U1,lightmap_pars_fragment:F1,lights_lambert_fragment:O1,lights_lambert_pars_fragment:k1,lights_pars_begin:B1,lights_toon_fragment:H1,lights_toon_pars_fragment:G1,lights_phong_fragment:V1,lights_phong_pars_fragment:W1,lights_physical_fragment:X1,lights_physical_pars_fragment:j1,lights_fragment_begin:K1,lights_fragment_maps:q1,lights_fragment_end:Y1,lightprobes_pars_fragment:$1,logdepthbuf_fragment:Z1,logdepthbuf_pars_fragment:J1,logdepthbuf_pars_vertex:Q1,logdepthbuf_vertex:eA,map_fragment:tA,map_pars_fragment:nA,map_particle_fragment:iA,map_particle_pars_fragment:rA,metalnessmap_fragment:sA,metalnessmap_pars_fragment:aA,morphinstance_vertex:oA,morphcolor_vertex:lA,morphnormal_vertex:uA,morphtarget_pars_vertex:cA,morphtarget_vertex:fA,normal_fragment_begin:dA,normal_fragment_maps:hA,normal_pars_fragment:pA,normal_pars_vertex:mA,normal_vertex:gA,normalmap_pars_fragment:_A,clearcoat_normal_fragment_begin:vA,clearcoat_normal_fragment_maps:yA,clearcoat_pars_fragment:xA,iridescence_pars_fragment:SA,opaque_fragment:MA,packing:EA,premultiplied_alpha_fragment:TA,project_vertex:wA,dithering_fragment:AA,dithering_pars_fragment:bA,roughnessmap_fragment:RA,roughnessmap_pars_fragment:CA,shadowmap_pars_fragment:LA,shadowmap_pars_vertex:PA,shadowmap_vertex:NA,shadowmask_pars_fragment:IA,skinbase_vertex:DA,skinning_pars_vertex:UA,skinning_vertex:FA,skinnormal_vertex:OA,specularmap_fragment:kA,specularmap_pars_fragment:BA,tonemapping_fragment:zA,tonemapping_pars_fragment:HA,transmission_fragment:GA,transmission_pars_fragment:VA,uv_pars_fragment:WA,uv_pars_vertex:XA,uv_vertex:jA,worldpos_vertex:KA,background_vert:qA,background_frag:YA,backgroundCube_vert:$A,backgroundCube_frag:ZA,cube_vert:JA,cube_frag:QA,depth_vert:eb,depth_frag:tb,distance_vert:nb,distance_frag:ib,equirect_vert:rb,equirect_frag:sb,linedashed_vert:ab,linedashed_frag:ob,meshbasic_vert:lb,meshbasic_frag:ub,meshlambert_vert:cb,meshlambert_frag:fb,meshmatcap_vert:db,meshmatcap_frag:hb,meshnormal_vert:pb,meshnormal_frag:mb,meshphong_vert:gb,meshphong_frag:_b,meshphysical_vert:vb,meshphysical_frag:yb,meshtoon_vert:xb,meshtoon_frag:Sb,points_vert:Mb,points_frag:Eb,shadow_vert:Tb,shadow_frag:wb,sprite_vert:Ab,sprite_frag:bb};class Rp extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new zy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zo(5,5,5),s=new us({name:"CubemapFromEquirect",uniforms:fa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:$s});s.uniforms.tEquirect.value=t;const a=new di(r,s),o=t.minFilter;return t.minFilter===Ur&&(t.minFilter=tn),new wp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Yy{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wp(1,10,null),this._boxMesh=new di(new zo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Dr||e.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=l0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function zu(n,e,t){return new Rp(n,{minFilter:Ur,generateMipmaps:e,type:Ni,colorSpace:On,depthBuffer:t})}function ya(n,e,t){return new us({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:An,blending:$s,depthTest:!1,depthWrite:!1})}function o0(n){return ya(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function l0(n){return ya(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Rb=256,u0=256,Cb=512;class Lb{constructor(e){this._cubeMapGenerator=new Yy(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Uu(6/s),16),Rb),o=Math.min(2*a,u0),l=2/o,u=2/a,c=Math.max(Math.sqrt(Math.max(s*s-u*u/3-l*l/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=zu(a,!1,!1),i.texture.minFilter=tn);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Pb());const f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,r=e.mapping===Dr||e.mapping===os?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Uu(r),u0),Cb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zu(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Pb(){return ya("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const we={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ei={basic:{uniforms:gn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:gn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:gn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:gn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:gn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new je(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:gn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:gn([we.points,we.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:gn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:gn([we.common,we.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:gn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:gn([we.sprite,we.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:gn([we.common,we.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:gn([we.lights,we.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Ei.physical={uniforms:gn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const Fl={r:0,b:0,g:0},Nb=new nt,$y=new Ke;$y.set(-1,0,0,0,1,0,0,0,1);function Ib(n,e,t,i,r,s){const a=new je(0);let o=r===!0?0:1,l,u,c=null,d=0,f=null,p=new WeakMap,m=null;function y(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){const _=w.mapping;(_===Dr||_===os||_===Zl||_===Jl)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(T):w=e.get(w)}return w}function g(T){const w=T.background;let _=p.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(T,_));const M=T.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==M){const P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Lb(n)),_.renderTarget=m.fromTexture(w,M,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function h(T){let w=!1;const _=y(T);_===null?x(a,o):_&&_.isColor&&(x(_,1),w=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(T,w){const _=y(w);_&&_.isCubeTexture?(u===void 0&&(u=new di(new zo(1,1,1),new us({name:"BackgroundCubeMaterial",uniforms:fa(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,P,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Nb.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply($y),u.material.toneMapped=ot.getTransfer(_.colorSpace)!==yt,(c!==_||d!==_.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=_,d=_.version,f=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new di(new lc(2,2),new us({name:"BackgroundMaterial",uniforms:fa(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ot.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||d!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=_,d=_.version,f=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function x(T,w){T.getRGB(Fl,Vy(n)),t.buffers.color.setClear(Fl.r,Fl.g,Fl.b,w,s)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,x(a,o)},render:h,addToRenderList:v,dispose:S}}function Db(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(D,O,N,W,V){let te=!1;const k=d(D,W,N,O);s!==k&&(s=k,u(s.object)),te=p(D,W,N,V),te&&m(D,W,N,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,S(D,O,N,W),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function u(D){return n.bindVertexArray(D)}function c(D){return n.deleteVertexArray(D)}function d(D,O,N,W){const V=W.wireframe===!0;let te=i[O.id];te===void 0&&(te={},i[O.id]=te);const k=D.isInstancedMesh===!0?D.id:0;let B=te[k];B===void 0&&(B={},te[k]=B);let F=B[N.id];F===void 0&&(F={},B[N.id]=F);let z=F[V];return z===void 0&&(z=f(l()),F[V]=z),z}function f(D){const O=[],N=[],W=[];for(let V=0;V<t;V++)O[V]=0,N[V]=0,W[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:W,object:D,attributes:{},index:null}}function p(D,O,N,W){const V=s.attributes,te=O.attributes;let k=0;const B=N.getAttributes();for(const F in B)if(B[F].location>=0){const re=V[F];let le=te[F];if(le===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(le=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(le=D.instanceColor)),re===void 0||re.attribute!==le||le&&re.data!==le.data)return!0;k++}return s.attributesNum!==k||s.index!==W}function m(D,O,N,W){const V={},te=O.attributes;let k=0;const B=N.getAttributes();for(const F in B)if(B[F].location>=0){let re=te[F];re===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(re=D.instanceColor));const le={};le.attribute=re,re&&re.data&&(le.data=re.data),V[F]=le,k++}s.attributes=V,s.attributesNum=k,s.index=W}function y(){const D=s.newAttributes;for(let O=0,N=D.length;O<N;O++)D[O]=0}function g(D){h(D,0)}function h(D,O){const N=s.newAttributes,W=s.enabledAttributes,V=s.attributeDivisors;N[D]=1,W[D]===0&&(n.enableVertexAttribArray(D),W[D]=1),V[D]!==O&&(n.vertexAttribDivisor(D,O),V[D]=O)}function v(){const D=s.newAttributes,O=s.enabledAttributes;for(let N=0,W=O.length;N<W;N++)O[N]!==D[N]&&(n.disableVertexAttribArray(N),O[N]=0)}function x(D,O,N,W,V,te,k){k===!0?n.vertexAttribIPointer(D,O,N,V,te):n.vertexAttribPointer(D,O,N,W,V,te)}function S(D,O,N,W){y();const V=W.attributes,te=N.getAttributes(),k=O.defaultAttributeValues;for(const B in te){const F=te[B];if(F.location>=0){let z=V[B];if(z===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(z=D.instanceColor)),z!==void 0){const re=z.normalized,le=z.itemSize,Pe=e.get(z);if(Pe===void 0)continue;const Z=Pe.buffer,ye=Pe.type,me=Pe.bytesPerElement,Ae=ye===n.INT||ye===n.UNSIGNED_INT||z.gpuType===op;if(z.isInterleavedBufferAttribute){const ce=z.data,ze=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,_t=z.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let fe=0;fe<F.locationSize;fe++)h(F.location+fe,ce.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let fe=0;fe<F.locationSize;fe++)g(F.location+fe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let fe=0;fe<F.locationSize;fe++)x(F.location+fe,le/F.locationSize,ye,re,ze*me,(_t+le/F.locationSize*fe)*me,Ae)}else{if(z.isInstancedBufferAttribute){for(let ce=0;ce<F.locationSize;ce++)h(F.location+ce,z.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ce=0;ce<F.locationSize;ce++)g(F.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ce=0;ce<F.locationSize;ce++)x(F.location+ce,le/F.locationSize,ye,re,le*me,le/F.locationSize*ce*me,Ae)}}else if(k!==void 0){const re=k[B];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(F.location,re);break;case 3:n.vertexAttrib3fv(F.location,re);break;case 4:n.vertexAttrib4fv(F.location,re);break;default:n.vertexAttrib1fv(F.location,re)}}}}v()}function T(){P();for(const D in i){const O=i[D];for(const N in O){const W=O[N];for(const V in W){const te=W[V];for(const k in te)c(te[k].object),delete te[k];delete W[V]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;const O=i[D.id];for(const N in O){const W=O[N];for(const V in W){const te=W[V];for(const k in te)c(te[k].object),delete te[k];delete W[V]}}delete i[D.id]}function _(D){for(const O in i){const N=i[O];for(const W in N){const V=N[W];if(V[D.id]===void 0)continue;const te=V[D.id];for(const k in te)c(te[k].object),delete te[k];delete V[D.id]}}}function M(D){for(const O in i){const N=i[O],W=D.isInstancedMesh===!0?D.id:0,V=N[W];if(V!==void 0){for(const te in V){const k=V[te];for(const B in k)c(k[B].object),delete k[B];delete V[te]}delete N[W],Object.keys(N).length===0&&delete i[O]}}}function P(){b(),a=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function Ub(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Fb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==si&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const M=_===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Nn&&_!==In&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Be("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:S,maxSamples:T,samples:w}}function Ob(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new pr,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=c(d,f,0)},this.setState=function(d,f,p){const m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,h=n.get(d);if(!r||m===null||m.length===0||s&&!g)s?c(null):u();else{const v=s?0:i,x=v*4;let S=h.clippingState||null;l.value=S,S=c(m,f,x,p);for(let T=0;T!==x;++T)S[T]=t[T];h.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,f,p,m){const y=d!==null?d.length:0;let g=null;if(y!==0){if(g=l.value,m!==!0||g===null){const h=p+y*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<h)&&(g=new Float32Array(h));for(let x=0,S=p;x!==y;++x,S+=4)a.copy(d[x]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}const c0=256,kb=3,Bb=20,Zy=256,Jy=16,zb=3,Hb=new G,Gb=new je;class Hu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yy(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Hb}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Gb));const g=new wp(i,r,c);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(c0,Uu(e))}_fromTexture(e,t){e.mapping===Dr||e.mapping===os?this._setSize(e.image.length===0?c0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=zu(e,!1,!1),i=Math.log2(e)-kb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vb(),this._integrationMaterial=Wb());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Jy);for(let a=0;a<=i;a++){const o=Hu.lodToRoughness(a,i);if(a>i-zb)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Zy*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xb());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function Vb(){return ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wb(){return ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xb(){return ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?a(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===Zl||p===Jl)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const y=new Rp(m.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",u),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,m=p===Zl||p===Jl,y=p===Dr||p===os;if(m||y){let g=t.get(f);const h=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new Hu(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return m&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Hu(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",c),g.texture):null}}}return f}function o(f,p){return p===Zl?f.mapping=Dr:p===Jl&&(f.mapping=os),f}function l(f){let p=0;const m=6;for(let y=0;y<m;y++)f[y]!==void 0&&p++;return p===m}function u(f){const p=f.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(f){const p=f.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function Kb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&oi("WebGLRenderer: "+i+" extension not supported."),r}}}function qb(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const y=s.get(m);y&&(e.remove(y),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function c(m){const y=m.attributes;for(const g in y)e.update(y[g],n.ARRAY_BUFFER)}function d(m){const y=m.index,g=m.attributes.position;let h=0;if(g===void 0)return;const v=y!==null?y.count:g.count-1,x=g.count>=65535?Fy:Uy,S=new x(Math.ceil(v/3)*6,1),T=S.array;if(y!==null){const _=y.array;h=y.version;for(let M=0,P=0;M<v;M+=3){const b=_[M+0],D=_[M+1],O=_[M+2];T[P++]=b,T[P++]=D,T[P++]=D,T[P++]=O,T[P++]=O,T[P++]=b}}else{h=g.version;for(let _=0,M=0;_<v;_+=3){const P=_+0,b=_+1,D=_+2;T[M++]=P,T[M++]=b,T[M++]=b,T[M++]=D,T[M++]=D,T[M++]=P}}S.version=h;const w=s.get(m);w&&e.remove(w),s.set(m,S)}function f(m){const y=s.get(m);if(y){const g=m.index;g!==null&&y.version<g.version&&d(m)}else d(m);return s.get(m)}function p(){for(const m in r){const y=r[m].deref();y!==void 0&&l(y)}}return{get:u,update:c,getWireframeAttribute:f,dispose:p}}function Yb(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),t.update(f,i,1)}function u(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,d*a,p),t.update(f,i,p))}function c(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,p);let y=0;for(let g=0;g<p;g++)y+=f[g];t.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function $b(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Zb(n,e,t){const i=new WeakMap,r=new gt;function s(a,o,l){const u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let b=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var p=b;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let S=0;m===!0&&(S=1),y===!0&&(S=2),g===!0&&(S=3);let T=o.attributes.position.count*S,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const _=new Float32Array(T*w*4*d),M=new Ny(_,T,w,d);M.type=In,M.needsUpdate=!0;const P=S*4;for(let D=0;D<d;D++){const O=h[D],N=v[D],W=x[D],V=T*w*4*D;for(let te=0;te<O.count;te++){const k=te*P;m===!0&&(r.fromBufferAttribute(O,te),_[V+k+0]=r.x,_[V+k+1]=r.y,_[V+k+2]=r.z,_[V+k+3]=0),y===!0&&(r.fromBufferAttribute(N,te),_[V+k+4]=r.x,_[V+k+5]=r.y,_[V+k+6]=r.z,_[V+k+7]=0),g===!0&&(r.fromBufferAttribute(W,te),_[V+k+8]=r.x,_[V+k+9]=r.y,_[V+k+10]=r.z,_[V+k+11]=W.itemSize===4?r.w:1)}}f={count:d,texture:M,size:new tt(T,w)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<u.length;g++)m+=u[g];const y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Jb(n,e,t,i,r){let s=new WeakMap;function a(u){const c=r.render.frame,d=u.geometry,f=e.get(u,d);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}const Qb={[dy]:"LINEAR_TONE_MAPPING",[hy]:"REINHARD_TONE_MAPPING",[py]:"CINEON_TONE_MAPPING",[ap]:"ACES_FILMIC_TONE_MAPPING",[gy]:"AGX_TONE_MAPPING",[_y]:"NEUTRAL_TONE_MAPPING",[my]:"CUSTOM_TONE_MAPPING"};function eR(n,e,t,i,r,s){const a=new Ci(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const c=new hi;c.setAttribute("position",new ci([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ci([0,2,0,0,2,0],2));const d=new cw({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new di(c,d),p=new cc(-1,1,1,-1,0,1);let m=null,y=null,g=!1,h,v=null,x=[],S=!1,T=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let M=0;M<x.length;M++){const P=x[M];P.setSize&&P.setSize(w,_)}},this.setEffects=function(w){x=w,S=x.length>0&&x[0].isRenderPass===!0;const _=a.width,M=a.height;x.length>0&&o===null&&(o=new Ci(_,M,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new Ci(_,M,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));const P=r===!0&&x.some(b=>b.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&u===null&&(u=new ca(_,M),s===!0&&(u.format=Wi,u.type=la)),a.dispose(),a.depthTexture=P?u:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let b=0;b<x.length;b++){const D=x[b];D.setSize&&D.setSize(_,M),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(u)}},this.begin=function(w,_){if(g||w.toneMapping===$i&&x.length===0)return!1;if(v=_,_!==null){const M=_.width,P=_.height;(a.width!==M||a.height!==P)&&this.setSize(M,P)}return S===!1&&w.setRenderTarget(a),h=w.toneMapping,w.toneMapping=$i,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=h,g=!0;const _=performance.now(),M=(_-T)/1e3;T=_;let P=a,b=o;for(let D=0;D<x.length;D++){const O=x[D];O.enabled!==!1&&(O.render(w,b,P,M),O.needsSwap!==!1&&(P=b,b=b===o?l:o))}if(m!==w.outputColorSpace||y!==w.toneMapping){m=w.outputColorSpace,y=w.toneMapping,d.defines={},ot.getTransfer(m)===yt&&(d.defines.SRGB_TRANSFER="");const D=Qb[y];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(v),w.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),c.dispose(),d.dispose()}}const Qy=new Qt,ex=new ca(1,1),tx=new Hy(1),nx=new Ny,ix=new DT,rx=new zy,f0=[],d0=[],h0=new Float32Array(16),p0=new Float32Array(9),m0=new Float32Array(4);function xa(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=f0[r];if(s===void 0&&(s=new Float32Array(r),f0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fc(n,e){let t=d0[e];t===void 0&&(t=new Int32Array(e),d0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tR(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function iR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function rR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function sR(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Kt(t,i))return;m0.set(i),n.uniformMatrix2fv(this.addr,!1,m0),qt(t,i)}}function aR(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Kt(t,i))return;p0.set(i),n.uniformMatrix3fv(this.addr,!1,p0),qt(t,i)}}function oR(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Kt(t,i))return;h0.set(i),n.uniformMatrix4fv(this.addr,!1,h0),qt(t,i)}}function lR(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function uR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function cR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function fR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function dR(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function pR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function mR(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function dc(n){return n.version===0&&(n.compareFunction=Cy,n.needsUpdate=!0),n}function gR(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=dc(ex):s=Qy,t.setTexture2D(e||s,r)}function _R(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ix,r)}function vR(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=dc(tx):s=rx,t.setTextureCube(e||s,r)}function yR(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||nx,r)}function xR(n){switch(n){case 5126:return tR;case 35664:return nR;case 35665:return iR;case 35666:return rR;case 35674:return sR;case 35675:return aR;case 35676:return oR;case 5124:case 35670:return lR;case 35667:case 35671:return uR;case 35668:case 35672:return cR;case 35669:case 35673:return fR;case 5125:return dR;case 36294:return hR;case 36295:return pR;case 36296:return mR;case 35678:case 36198:case 36298:case 36306:case 35682:return gR;case 35679:case 36299:case 36307:return _R;case 35680:case 36300:case 36308:case 36293:return vR;case 36289:case 36303:case 36311:case 36292:return yR}}function SR(n,e){n.uniform1fv(this.addr,e)}function MR(n,e){const t=xa(e,this.size,2);n.uniform2fv(this.addr,t)}function ER(n,e){const t=xa(e,this.size,3);n.uniform3fv(this.addr,t)}function TR(n,e){const t=xa(e,this.size,4);n.uniform4fv(this.addr,t)}function wR(n,e){const t=xa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function AR(n,e){const t=xa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function bR(n,e){const t=xa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function RR(n,e){n.uniform1iv(this.addr,e)}function CR(n,e){n.uniform2iv(this.addr,e)}function LR(n,e){n.uniform3iv(this.addr,e)}function PR(n,e){n.uniform4iv(this.addr,e)}function NR(n,e){n.uniform1uiv(this.addr,e)}function IR(n,e){n.uniform2uiv(this.addr,e)}function DR(n,e){n.uniform3uiv(this.addr,e)}function UR(n,e){n.uniform4uiv(this.addr,e)}function FR(n,e,t){const i=this.cache,r=e.length,s=fc(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=dc(ex):a=Qy;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function OR(n,e,t){const i=this.cache,r=e.length,s=fc(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ix,s[a])}function kR(n,e,t){const i=this.cache,r=e.length,s=fc(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=dc(tx):a=rx;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function BR(n,e,t){const i=this.cache,r=e.length,s=fc(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||nx,s[a])}function zR(n){switch(n){case 5126:return SR;case 35664:return MR;case 35665:return ER;case 35666:return TR;case 35674:return wR;case 35675:return AR;case 35676:return bR;case 5124:case 35670:return RR;case 35667:case 35671:return CR;case 35668:case 35672:return LR;case 35669:case 35673:return PR;case 5125:return NR;case 36294:return IR;case 36295:return DR;case 36296:return UR;case 35678:case 36198:case 36298:case 36306:case 35682:return FR;case 35679:case 36299:case 36307:return OR;case 35680:case 36300:case 36308:case 36293:return kR;case 36289:case 36303:case 36311:case 36292:return BR}}class HR{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=xR(t.type)}}class GR{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zR(t.type)}}class VR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const vf=/(\w+)(\])?(\[|\.)?/g;function g0(n,e){n.seq.push(e),n.map[e.id]=e}function WR(n,e,t){const i=n.name,r=i.length;for(vf.lastIndex=0;;){const s=vf.exec(i),a=vf.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){g0(t,u===void 0?new HR(o,n,e):new GR(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new VR(o),g0(t,d)),t=d}}}class ru{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);WR(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function _0(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const XR=37297;let jR=0;function KR(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const v0=new Ke;function qR(n){ot._getMatrix(v0,ot.workingColorSpace,n);const e=`mat3( ${v0.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Iu:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function y0(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+KR(n.getShaderSource(e),o)}else return s}function YR(n,e){const t=qR(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const $R={[dy]:"Linear",[hy]:"Reinhard",[py]:"Cineon",[ap]:"ACESFilmic",[gy]:"AgX",[_y]:"Neutral",[my]:"Custom"};function ZR(n,e){const t=$R[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ol=new G;function JR(){ot.getLuminanceCoefficients(Ol);const n=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QR(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function eC(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tC(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ka(n){return n!==""}function x0(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function S0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nC=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(n){return n.replace(nC,iC)}function iC(n,e){const t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return oh(t)}const rC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function M0(n){return n.replace(rC,sC)}function sC(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function E0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const aC={[$l]:"SHADOWMAP_TYPE_PCF",[Xa]:"SHADOWMAP_TYPE_VSM"};function oC(n){return aC[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lC={[os]:"ENVMAP_MODE_REFRACTION"};function uC(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lC[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cC={[fy]:"ENVMAP_BLENDING_MULTIPLY",[YE]:"ENVMAP_BLENDING_MIX",[$E]:"ENVMAP_BLENDING_ADD"};function fC(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cC[n.combine]||"ENVMAP_BLENDING_NONE"}function dC(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=oC(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=uC(t),d=fC(t),f=QR(t),p=eC(s),m=r.createProgram();let y,g,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ka).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ka).join(`
`),g.length>0&&(g+=`
`)):(y=[E0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),g=[E0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?et.tonemapping_pars_fragment:"",t.toneMapping!==$i?ZR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,YR("linearToOutputTexel",t.outputColorSpace),JR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),a=oh(a),a=x0(a,t),a=S0(a,t),o=oh(o),o=x0(o,t),o=S0(o,t),a=M0(a),o=M0(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===gg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=h+y+a,x=h+g+o,S=_0(r,r.VERTEX_SHADER,v),T=_0(r,r.FRAGMENT_SHADER,x);r.attachShader(m,S),r.attachShader(m,T),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(b){if(n.debug.checkShaderErrors){const D=r.getProgramInfoLog(m)||"",O=r.getShaderInfoLog(S)||"",N=r.getShaderInfoLog(T)||"",W=D.trim(),V=O.trim(),te=N.trim();let k=!0,B=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,S,T);else{const F=y0(r,S,"vertex"),z=y0(r,T,"fragment");Xe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+W+`
`+F+`
`+z)}else W!==""?Be("WebGLProgram: Program Info Log:",W):(V===""||te==="")&&(B=!1);B&&(b.diagnostics={runnable:k,programLog:W,vertexShader:{log:V,prefix:y},fragmentShader:{log:te,prefix:g}})}r.deleteShader(S),r.deleteShader(T),_=new ru(r,m),M=tC(r,m)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,XR)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jR++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}let hC=0;class pC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new mC(e),t.set(e,i)),i}}class mC{constructor(e){this.id=hC++,this.code=e,this.usedTimes=0}}function gC(n){return n===ls||n===Pu||n===Nu}function _C(n,e,t,i,r,s){const a=new Iy,o=new pC,l=new Set,u=[],c=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,P,b,D,O){const N=b.fog,W=D.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,te=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||V,te),B=f[_.type];let F=i.precision;_.precision!==null&&(F=i.getMaxPrecision(_.precision),F!==_.precision&&Be("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));const z=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,re=z!==void 0?z.length:0;let le=0;W.morphAttributes.position!==void 0&&(le=1),W.morphAttributes.normal!==void 0&&(le=2),W.morphAttributes.color!==void 0&&(le=3);let Pe,Z,ye,me;if(B){const Te=Ei[B];Pe=Te.vertexShader,Z=Te.fragmentShader}else{Pe=_.vertexShader,Z=_.fragmentShader;const Te=o.getVertexShaderStage(_),Qe=o.getFragmentShaderStage(_);o.update(_,Te,Qe),ye=Te.id,me=Qe.id}const Ae=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),ze=D.isInstancedMesh===!0,_t=D.isBatchedMesh===!0,fe=!!_.map,Oe=!!_.matcap,qe=!!k,ne=qe&&k.isPMREMTexture===!0,de=!!_.aoMap,pe=!!_.lightMap,Re=!!_.bumpMap&&_.wireframe===!1,De=!!_.normalMap,Ze=!!_.displacementMap,Je=!!_.emissiveMap,rt=!!_.metalnessMap,vt=!!_.roughnessMap,ft=_.anisotropy>0,I=_.clearcoat>0,Ut=_.diffuseRoughness>0,Le=_.dispersion>0,Ye=_.retroreflectivity>0,ve=_.iridescence>0,pt=_.sheen>0,Ue=_.transmission>0,He=ft&&!!_.anisotropyMap,R=I&&!!_.clearcoatMap,E=I&&!!_.clearcoatNormalMap,H=I&&!!_.clearcoatRoughnessMap,se=Ut&&!!_.diffuseRoughnessMap,ee=ve&&!!_.iridescenceMap,he=ve&&!!_.iridescenceThicknessMap,xe=pt&&!!_.sheenColorMap,Q=pt&&!!_.sheenRoughnessMap,Y=!!_.specularMap,K=!!_.specularColorMap,ue=!!_.specularIntensityMap,L=Ue&&!!_.transmissionMap,$=Ue&&!!_.thicknessMap,ae=!!_.gradientMap,ie=!!_.alphaMap,ge=_.alphaTest>0,Se=!!_.alphaHash,Ve=!!_.extensions;let oe=$i;_.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(oe=n.toneMapping);const $e=ne?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ke={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:Pe,fragmentShader:Z,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:_t,batchingColor:_t&&D._colorsTexture!==null,instancing:ze,instancingColor:ze&&D.instanceColor!==null,instancingMorph:ze&&D.morphTexture!==null,outputColorSpace:Ae===null?n.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:fe,matcap:Oe,envMap:qe,envMapMode:qe&&k.mapping,envMapPMREM:ne,envMapMaxLod:ne?$e.length-1:null,envMapSize:ne?$e[0].width:null,aoMap:de,lightMap:pe,bumpMap:Re,normalMap:De,displacementMap:Ze,emissiveMap:Je,normalMapObjectSpace:De&&_.normalMapType===tT,normalMapTangentSpace:De&&_.normalMapType===rh,packedNormalMap:De&&_.normalMapType===rh&&gC(_.normalMap.format),metalnessMap:rt,roughnessMap:vt,anisotropy:ft,anisotropyMap:He,clearcoat:I,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Ut,diffuseRoughnessMap:se,dispersion:Le,retroreflection:Ye,iridescence:ve,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:pt,sheenColorMap:xe,sheenRoughnessMap:Q,specularMap:Y,specularColorMap:K,specularIntensityMap:ue,transmission:Ue,transmissionMap:L,thicknessMap:$,gradientMap:ae,opaque:_.transparent===!1&&_.blending===io&&_.alphaToCoverage===!1,alphaMap:ie,alphaTest:ge,alphaHash:Se,combine:_.combine,mapUv:fe&&p(_.map.channel),aoMapUv:de&&p(_.aoMap.channel),lightMapUv:pe&&p(_.lightMap.channel),bumpMapUv:Re&&p(_.bumpMap.channel),normalMapUv:De&&p(_.normalMap.channel),displacementMapUv:Ze&&p(_.displacementMap.channel),emissiveMapUv:Je&&p(_.emissiveMap.channel),metalnessMapUv:rt&&p(_.metalnessMap.channel),roughnessMapUv:vt&&p(_.roughnessMap.channel),anisotropyMapUv:He&&p(_.anisotropyMap.channel),clearcoatMapUv:R&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(_.sheenRoughnessMap.channel),specularMapUv:Y&&p(_.specularMap.channel),specularColorMapUv:K&&p(_.specularColorMap.channel),specularIntensityMapUv:ue&&p(_.specularIntensityMap.channel),transmissionMapUv:L&&p(_.transmissionMap.channel),thicknessMapUv:$&&p(_.thicknessMap.channel),alphaMapUv:ie&&p(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(De||ft),vertexNormals:!!W.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!W.attributes.uv&&(fe||ie),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||W.attributes.normal===void 0&&De===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:le,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:fe&&_.map.isVideoTexture===!0&&ot.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:Je&&_.emissiveMap.isVideoTexture===!0&&ot.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===wi,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ve&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&_.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function y(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(M,_),h(M,_)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function h(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const M=f[_.type];let P;if(M){const b=Ei[M];P=ow.clone(b.uniforms)}else P=_.uniforms;return P}function x(_,M){let P=c.get(M);return P!==void 0?++P.usedTimes:(P=new dC(n,M,_,r),u.push(P),c.set(M,P)),P}function S(_){if(--_.usedTimes===0){const M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:x,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:w}}function vC(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function yC(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function T0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function w0(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,m,y,g,h){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:h},n[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=m,v.materialVariant=a(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=g,v.group=h),e++,v}function l(f,p,m,y,g,h,v){v.reversedDepth===!0&&(g=-g);const x=o(f,p,m,y,g,h);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):t.push(x)}function u(f,p,m,y,g,h){const v=o(f,p,m,y,g,h);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function c(f,p){t.length>1&&t.sort(f||yC),i.length>1&&i.sort(p||T0),r.length>1&&r.sort(p||T0)}function d(){for(let f=e,p=n.length;f<p;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:d,sort:c}}function xC(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new w0,n.set(i,[a])):r>=s.length?(a=new w0,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function SC(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new je};break;case"SpotLight":t={position:new G,direction:new G,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function MC(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let EC=0;function TC(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wC(n){const e=new SC,t=MC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new G,s=new nt,a=new nt;function o(u){let c=0,d=0,f=0,p=0,m=0,y=0,g=0,h=0,v=0,x=0,S=0,T=0,w=0,_=0,M=0,P=0;u.sort(TC);for(let D=0,O=u.length;D<O;D++){const N=u[D],W=N.color,V=N.intensity,te=N.distance;let k=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ls?k=N.shadow.map.texture:k=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=W.r*V,d+=W.g*V,f+=W.b*V;else if(N.isSunLight){const B=e.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const F=N.shadow,z=t.get(N);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[m]=z,i.sunShadowMap[m]=k;const re=F.getViewportCount();for(let le=0;le<re;le++)i.sunShadowMatrix[y+le]=F.getMatrix(le),i.sunShadowCascade[y+le]=F._cascadeData[le];y+=re,m++}i.sun[p]=B,p++}else if(N.isDirectionalLight){const B=e.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const F=N.shadow,z=t.get(N);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,i.directionalShadow[g]=z,i.directionalShadowMap[g]=k,i.directionalShadowMatrix[g]=N.shadow.matrix,T++}i.directional[g]=B,g++}else if(N.isSpotLight){const B=e.get(N);B.position.setFromMatrixPosition(N.matrixWorld),B.color.copy(W).multiplyScalar(V),B.distance=te,B.coneCos=Math.cos(N.angle),B.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),B.decay=N.decay,i.spot[v]=B;const F=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,F.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[v]=F.matrix,N.castShadow){const z=t.get(N);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=k,_++}v++}else if(N.isRectAreaLight){const B=e.get(N);B.color.copy(W).multiplyScalar(V),B.halfWidth.set(N.width*.5,0,0),B.halfHeight.set(0,N.height*.5,0),i.rectArea[x]=B,x++}else if(N.isPointLight){const B=e.get(N);if(B.color.copy(N.color).multiplyScalar(N.intensity),B.distance=N.distance,B.decay=N.decay,N.castShadow){const F=N.shadow,z=t.get(N);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,i.pointShadow[h]=z,i.pointShadowMap[h]=k,i.pointShadowMatrix[h]=N.shadow.matrix,w++}i.point[h]=B,h++}else if(N.isHemisphereLight){const B=e.get(N);B.skyColor.copy(N.color).multiplyScalar(V),B.groundColor.copy(N.groundColor).multiplyScalar(V),i.hemi[S]=B,S++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=f;const b=i.hash;(b.sunLength!==p||b.directionalLength!==g||b.pointLength!==h||b.spotLength!==v||b.rectAreaLength!==x||b.hemiLength!==S||b.numSunShadows!==m||b.numDirectionalShadows!==T||b.numPointShadows!==w||b.numSpotShadows!==_||b.numSpotMaps!==M)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=x,i.point.length=h,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,b.sunLength=p,b.directionalLength=g,b.pointLength=h,b.spotLength=v,b.rectAreaLength=x,b.hemiLength=S,b.numSunShadows=m,b.numDirectionalShadows=T,b.numPointShadows=w,b.numSpotShadows=_,b.numSpotMaps=M,i.version=EC++)}function l(u,c){let d=0,f=0,p=0,m=0,y=0,g=0;const h=c.matrixWorldInverse;for(let v=0,x=u.length;v<x;v++){const S=u[v];if(S.isSunLight){const T=i.sun[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(h),d++}else if(S.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(h),f++}else if(S.isSpotLight){const T=i.spot[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(h),m++}else if(S.isRectAreaLight){const T=i.rectArea[y];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(h),a.identity(),s.copy(S.matrixWorld),s.premultiply(h),a.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){const T=i.point[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(h),g++}}}return{setup:o,setupView:l,state:i}}function A0(n){const e=new wC(n),t=[],i=[],r=[];function s(d){c.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function AC(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new A0(n),e.set(r,[o])):s>=a.length?(o=new A0(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const bC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,CC=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],LC=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],b0=new nt,Ba=new G,yf=new G;function PC(n,e,t){let i=new Po;const r=new tt,s=new tt,a=new gt,o=new fw,l=new dw,u={},c=t.maxTextureSize,d={[Ir]:An,[An]:Ir,[wi]:wi},f=new us({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:bC,fragmentShader:RC}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new hi;m.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new di(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let h=this.type;this.render=function(w,_,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===LE&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$l);const P=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending($s),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const N=h!==this.type;N&&_.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(V=>V.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,V=w.length;W<V;W++){const te=w[W],k=te.shadow;if(k===void 0){Be("WebGLShadowMap:",te,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const B=k.getFrameExtents();r.multiply(B),s.copy(k.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/B.x),r.x=s.x*B.x,k.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/B.y),r.y=s.y*B.y,k.mapSize.y=s.y));const F=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=F,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Xa){if(te.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ci(r.x,r.y,{format:ls,type:Ni,minFilter:tn,magFilter:tn,generateMipmaps:!1}),k.map.texture.name=te.name+".shadowMap",k.map.depthTexture=new ca(r.x,r.y,In),k.map.depthTexture.name=te.name+".shadowMapDepth",k.map.depthTexture.format=nr,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ct,k.map.depthTexture.magFilter=Ct}else te.isPointLight?(k.map=new Rp(r.x),k.map.depthTexture=new Hy(r.x,Pi)):(k.map=new Ci(r.x,r.y),k.map.depthTexture=new ca(r.x,r.y,Pi)),k.map.depthTexture.name=te.name+".shadowMap",k.map.depthTexture.format=nr,this.type===$l?(k.map.depthTexture.compareFunction=F?Ry:by,k.map.depthTexture.minFilter=tn,k.map.depthTexture.magFilter=tn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ct,k.map.depthTexture.magFilter=Ct);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();te.isPointLight!==!0&&k.updateMatrices(te,M);const re=k.camera.layers.mask&4294967294?k.camera.layers:M.layers;for(let le=0;le<z;le++){const Pe=k.getCamera(le);if(te.isPointLight){const Z=k.camera,ye=k.matrix,me=te.distance||Z.far;me!==Z.far&&(Z.far=me,Z.updateProjectionMatrix()),Ba.setFromMatrixPosition(te.matrixWorld),Z.position.copy(Ba),yf.copy(Z.position),yf.add(CC[le]),Z.up.copy(LC[le]),Z.lookAt(yf),Z.updateMatrixWorld(),ye.makeTranslation(-Ba.x,-Ba.y,-Ba.z),b0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(b0,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,le),n.clear();else{le===0&&(n.setRenderTarget(k.map),n.clear());const Z=k.getViewport(le);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),O.viewport(a)}i=k.getFrustum(le),S(_,M,Pe,te,re,this.type)}k.isPointLightShadow!==!0&&this.type===Xa&&v(k,M),k.needsUpdate=!1}h=this.type,g.needsUpdate=!1,n.setRenderTarget(P,b,D)};function v(w,_){const M=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ci(r.x,r.y,{format:ls,type:Ni}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,M,f,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,M,p,y,null)}function x(w,_,M,P){let b=null;const D=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)b=D;else if(b=M.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const O=b.uuid,N=_.uuid;let W=u[O];W===void 0&&(W={},u[O]=W);let V=W[N];V===void 0&&(V=b.clone(),W[N]=V,_.addEventListener("dispose",T)),b=V}if(b.visible=_.visible,b.wireframe=_.wireframe,P===Xa?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:d[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=n.properties.get(b);O.light=M}return b}function S(w,_,M,P,b,D){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Xa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const W=e.update(w),V=w.material;if(Array.isArray(V)){const te=W.groups;for(let k=0,B=te.length;k<B;k++){const F=te[k],z=V[F.materialIndex];if(z&&z.visible){const re=x(w,z,P,D);w.onBeforeShadow(n,w,_,M,W,re,F),n.renderBufferDirect(M,null,W,re,w,F),w.onAfterShadow(n,w,_,M,W,re,F)}}}else if(V.visible){const te=x(w,V,P,D);w.onBeforeShadow(n,w,_,M,W,te,null),n.renderBufferDirect(M,null,W,te,w,null),w.onAfterShadow(n,w,_,M,W,te,null)}}const N=w.children;for(let W=0,V=N.length;W<V;W++)S(N[W],_,M,P,b,D)}function T(w){w.target.removeEventListener("dispose",T);for(const M in u){const P=u[M],b=w.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}function NC(n,e){function t(){let L=!1;const $=new gt;let ae=null;const ie=new gt(0,0,0,0);return{setMask:function(ge){ae!==ge&&!L&&(n.colorMask(ge,ge,ge,ge),ae=ge)},setLocked:function(ge){L=ge},setClear:function(ge,Se,Ve,oe,$e){$e===!0&&(ge*=oe,Se*=oe,Ve*=oe),$.set(ge,Se,Ve,oe),ie.equals($)===!1&&(n.clearColor(ge,Se,Ve,oe),ie.copy($))},reset:function(){L=!1,ae=null,ie.set(-1,0,0,0)}}}function i(){let L=!1,$=!1,ae=null,ie=null,ge=null;return{setReversed:function(Se){if($!==Se){const Ve=e.get("EXT_clip_control");Se?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),$=Se;const oe=ge;ge=null,this.setClear(oe)}},getReversed:function(){return $},setTest:function(Se){Se?ce(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(Se){ae!==Se&&!L&&(n.depthMask(Se),ae=Se)},setFunc:function(Se){if($&&(Se=dT[Se]),ie!==Se){switch(Se){case yd:n.depthFunc(n.NEVER);break;case xd:n.depthFunc(n.ALWAYS);break;case Sd:n.depthFunc(n.LESS);break;case wo:n.depthFunc(n.LEQUAL);break;case Md:n.depthFunc(n.EQUAL);break;case Ed:n.depthFunc(n.GEQUAL);break;case Td:n.depthFunc(n.GREATER);break;case wd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=Se}},setLocked:function(Se){L=Se},setClear:function(Se){ge!==Se&&(ge=Se,$&&(Se=1-Se),n.clearDepth(Se))},reset:function(){L=!1,ae=null,ie=null,ge=null,$=!1}}}function r(){let L=!1,$=null,ae=null,ie=null,ge=null,Se=null,Ve=null,oe=null,$e=null;return{setTest:function(ke){L||(ke?ce(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(ke){$!==ke&&!L&&(n.stencilMask(ke),$=ke)},setFunc:function(ke,Te,Qe){(ae!==ke||ie!==Te||ge!==Qe)&&(n.stencilFunc(ke,Te,Qe),ae=ke,ie=Te,ge=Qe)},setOp:function(ke,Te,Qe){(Se!==ke||Ve!==Te||oe!==Qe)&&(n.stencilOp(ke,Te,Qe),Se=ke,Ve=Te,oe=Qe)},setLocked:function(ke){L=ke},setClear:function(ke){$e!==ke&&(n.clearStencil(ke),$e=ke)},reset:function(){L=!1,$=null,ae=null,ie=null,ge=null,Se=null,Ve=null,oe=null,$e=null}}}const s=new t,a=new i,o=new r;let l={};const u=new WeakMap;let c={},d={},f={},p=new WeakMap,m=[],y=null,g=!1,h=null,v=null,x=null,S=null,T=null,w=null,_=null,M=new je(0,0,0),P=0,b=!1,D=null,O=null,N=null,W=null,V=null;const te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,B=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=B>=1):F.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=B>=2);let z=null,re={};const le=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),Z=new gt().fromArray(le),ye=new gt().fromArray(Pe);function me(L,$,ae,ie){const ge=new Uint8Array(4),Se=n.createTexture();n.bindTexture(L,Se),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<ae;Ve++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D($+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return Se}const Ae={};Ae[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(wo),De(!1),Ze(og),ce(n.CULL_FACE),pe($s);function ce(L){c[L]!==!0&&(n.enable(L),c[L]=!0)}function ze(L){c[L]!==!1&&(n.disable(L),c[L]=!1)}function _t(L,$){return L===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===$&&f[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),f[n.DRAW_FRAMEBUFFER]=$,f[n.READ_FRAMEBUFFER]=$,!0):f[L]===$?!1:(n.bindFramebuffer(L,$),f[L]=$,!0)}function fe(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),f[L]||null}function Oe(L,$){let ae=m,ie=!1;if(L){ae=p.get($),ae===void 0&&(ae=[],p.set($,ae));const ge=L.textures;if(ae.length!==ge.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Ve=ge.length;Se<Ve;Se++)ae[Se]=n.COLOR_ATTACHMENT0+Se;ae.length=ge.length,ie=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,ie=!0);ie&&n.drawBuffers(ae)}function qe(L){return y!==L?(n.useProgram(L),y=L,!0):!1}const ne={[Cs]:n.FUNC_ADD,[NE]:n.FUNC_SUBTRACT,[IE]:n.FUNC_REVERSE_SUBTRACT};ne[DE]=n.MIN,ne[UE]=n.MAX;const de={[FE]:n.ZERO,[OE]:n.ONE,[kE]:n.SRC_COLOR,[uy]:n.SRC_ALPHA,[WE]:n.SRC_ALPHA_SATURATE,[GE]:n.DST_COLOR,[zE]:n.DST_ALPHA,[BE]:n.ONE_MINUS_SRC_COLOR,[cy]:n.ONE_MINUS_SRC_ALPHA,[VE]:n.ONE_MINUS_DST_COLOR,[HE]:n.ONE_MINUS_DST_ALPHA,[XE]:n.CONSTANT_COLOR,[jE]:n.ONE_MINUS_CONSTANT_COLOR,[KE]:n.CONSTANT_ALPHA,[qE]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(L,$,ae,ie,ge,Se,Ve,oe,$e,ke){if(L===$s){g===!0&&(ze(n.BLEND),g=!1);return}if(g===!1&&(ce(n.BLEND),g=!0),L!==PE){if(L!==h||ke!==b){if((v!==Cs||T!==Cs)&&(n.blendEquation(n.FUNC_ADD),v=Cs,T=Cs),ke)switch(L){case io:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lg:n.blendFunc(n.ONE,n.ONE);break;case ug:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xe("WebGLState: Invalid blending: ",L);break}else switch(L){case io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lg:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ug:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cg:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",L);break}x=null,S=null,w=null,_=null,M.set(0,0,0),P=0,h=L,b=ke}return}ge=ge||$,Se=Se||ae,Ve=Ve||ie,($!==v||ge!==T)&&(n.blendEquationSeparate(ne[$],ne[ge]),v=$,T=ge),(ae!==x||ie!==S||Se!==w||Ve!==_)&&(n.blendFuncSeparate(de[ae],de[ie],de[Se],de[Ve]),x=ae,S=ie,w=Se,_=Ve),(oe.equals(M)===!1||$e!==P)&&(n.blendColor(oe.r,oe.g,oe.b,$e),M.copy(oe),P=$e),h=L,b=!1}function Re(L,$){L.side===wi?ze(n.CULL_FACE):ce(n.CULL_FACE);let ae=L.side===An;$&&(ae=!ae),De(ae),L.blending===io&&L.transparent===!1?pe($s):pe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);const ie=L.stencilWrite;o.setTest(ie),ie&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),rt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(L){D!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),D=L)}function Ze(L){L!==RE?(ce(n.CULL_FACE),L!==O&&(L===og?n.cullFace(n.BACK):L===CE?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),O=L}function Je(L){L!==N&&(k&&n.lineWidth(L),N=L)}function rt(L,$,ae){L?(ce(n.POLYGON_OFFSET_FILL),(W!==$||V!==ae)&&(W=$,V=ae,a.getReversed()&&($=-$,ae=-ae),n.polygonOffset($,ae))):ze(n.POLYGON_OFFSET_FILL)}function vt(L){L?ce(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function ft(L){L===void 0&&(L=n.TEXTURE0+te-1),z!==L&&(n.activeTexture(L),z=L)}function I(L,$,ae){ae===void 0&&(z===null?ae=n.TEXTURE0+te-1:ae=z);let ie=re[ae];ie===void 0&&(ie={type:void 0,texture:void 0},re[ae]=ie),(ie.type!==L||ie.texture!==$)&&(z!==ae&&(n.activeTexture(ae),z=ae),n.bindTexture(L,$||Ae[L]),ie.type=L,ie.texture=$)}function Ut(){const L=re[z];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Le(){try{n.compressedTexImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function Ye(){try{n.compressedTexImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function ve(){try{n.texSubImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function pt(){try{n.texSubImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function Ue(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function R(){try{n.texStorage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function E(){try{n.texStorage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function H(){try{n.texImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function se(){try{n.texImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function ee(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function he(L,$){d[L]!==$&&(n.pixelStorei(L,$),d[L]=$)}function xe(L){Z.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function Q(L){ye.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ye.copy(L))}function Y(L,$){let ae=u.get($);ae===void 0&&(ae=new WeakMap,u.set($,ae));let ie=ae.get(L);ie===void 0&&(ie=n.getUniformBlockIndex($,L.name),n.uniformBlockBinding($,ie,ie),ae.set(L,ie))}function K(L,$,ae){const ge=u.get($).get(L);l[ge]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,ae),l[ge]=ae)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},d={},z=null,re={},f={},l={},p=new WeakMap,m=[],y=null,g=!1,h=null,v=null,x=null,S=null,T=null,w=null,_=null,M=new je(0,0,0),P=0,b=!1,D=null,O=null,N=null,W=null,V=null,Z.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ce,disable:ze,bindFramebuffer:_t,getBoundFramebuffer:fe,drawBuffers:Oe,useProgram:qe,setBlending:pe,setMaterial:Re,setFlipSided:De,setCullFace:Ze,setLineWidth:Je,setPolygonOffset:rt,setScissorTest:vt,activeTexture:ft,bindTexture:I,unbindTexture:Ut,compressedTexImage2D:Le,compressedTexImage3D:Ye,texImage2D:H,texImage3D:se,pixelStorei:he,getParameter:ee,updateUBOMapping:Y,uniformBlockBinding:K,texStorage2D:R,texStorage3D:E,texSubImage2D:ve,texSubImage3D:pt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:He,scissor:xe,viewport:Q,reset:ue}}function IC(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new tt,c=new WeakMap,d=new Set;let f;const p=new WeakMap,m=new Set,y=new FinalizationRegistry(R=>m.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(R,E){return g?new OffscreenCanvas(R,E):Lo("canvas")}function v(R,E,H){let se=1;const ee=He(R);if((ee.width>H||ee.height>H)&&(se=H/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const he=Math.floor(se*ee.width),xe=Math.floor(se*ee.height);f===void 0&&(f=h(he,xe));const Q=E?h(he,xe):f;return Q.width=he,Q.height=xe,Q.getContext("2d").drawImage(R,0,0,he,xe),Be("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+xe+")."),Q}else return"data"in R&&Be("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function x(R){return R.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,E,H,se,ee,he=!1){if(R!==null){if(n[R]!==void 0)return n[R];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe;se&&(xe=e.get("EXT_texture_norm16"),xe||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8),H===n.UNSIGNED_SHORT&&xe&&(Q=xe.R16_EXT),H===n.SHORT&&xe&&(Q=xe.R16_SNORM_EXT)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),E===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8),H===n.UNSIGNED_SHORT&&xe&&(Q=xe.RG16_EXT),H===n.SHORT&&xe&&(Q=xe.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),E===n.RGB&&(H===n.UNSIGNED_SHORT&&xe&&(Q=xe.RGB16_EXT),H===n.SHORT&&xe&&(Q=xe.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),E===n.RGBA){const Y=he?Iu:ot.getTransfer(ee);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=Y===yt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&xe&&(Q=xe.RGBA16_EXT),H===n.SHORT&&xe&&(Q=xe.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(R,E){let H;return R?E===null||E===Pi||E===la?H=n.DEPTH24_STENCIL8:E===In?H=n.DEPTH32F_STENCIL8:E===Ao&&(H=n.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Pi||E===la?H=n.DEPTH_COMPONENT24:E===In?H=n.DEPTH_COMPONENT32F:E===Ao&&(H=n.DEPTH_COMPONENT16),H}function M(R,E){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ct&&R.minFilter!==tn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function P(R){const E=new WeakRef(R);i.get(R).__ref=E,m.add(E),y.register(R,E,E)}function b(R){const E=i.get(R).__ref;E!==void 0&&(m.delete(E),y.unregister(E))}function D(R){N(R.target)}function O(R){W(R.target)}function N(R){R.removeEventListener("dispose",D),b(R),te(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&d.delete(R)}function W(R){R.removeEventListener("dispose",O),b(R),B(R)}function V(){for(const R of m){const E=R.deref();E!==void 0&&(E.isRenderTarget===!0?W(E):N(E))}m.clear(),d.clear()}function te(R){const E=i.get(R);if(E.__webglInit===void 0)return;const H=R.source,se=p.get(H);if(se){const ee=se[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&k(R),Object.keys(se).length===0&&p.delete(H)}i.remove(R)}function k(R){const E=i.get(R);n.deleteTexture(E.__webglTexture);const H=R.source,se=p.get(H);delete se[E.__cacheKey],a.memory.textures--}function B(R){const E=i.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();const H=R.depthTexture;if(H&&H.renderTarget===R&&N(H),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let he=0;he<E.__webglFramebuffer[ee].length;he++)n.deleteFramebuffer(E.__webglFramebuffer[ee][he]);else n.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)n.deleteFramebuffer(E.__webglFramebuffer[ee]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const se=R.textures;for(let ee=0,he=se.length;ee<he;ee++){const xe=i.get(se[ee]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(se[ee])}i.remove(R)}let F=0;function z(){F=0}function re(){return F}function le(R){F=R}function Pe(){const R=F;return R>=r.maxTextures&&Be("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,R}function Z(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function ye(R,E){const H=i.get(R);if(R.isVideoTexture&&pt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){const se=R.image;if(se===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(H,R,E);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function me(R,E){const H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){pe(H,R,E);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function Ae(R,E){const H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){pe(H,R,E);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function ce(R,E){const H=i.get(R);if(R.version>0&&H.__version!==R.version){Re(H,R,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}const ze={[oa]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[Lu]:n.MIRRORED_REPEAT},_t={[Ct]:n.NEAREST,[Ql]:n.NEAREST_MIPMAP_NEAREST,[Ad]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[yy]:n.LINEAR_MIPMAP_NEAREST,[Ur]:n.LINEAR_MIPMAP_LINEAR},fe={[iT]:n.NEVER,[Cy]:n.ALWAYS,[rT]:n.LESS,[by]:n.LEQUAL,[sT]:n.EQUAL,[Ry]:n.GEQUAL,[aT]:n.GREATER,[oT]:n.NOTEQUAL};function Oe(R,E){let H=E.magFilter,se=E.minFilter;if(E.type===In&&E.format!==nr&&E.format!==Wi&&e.has("OES_texture_float_linear")===!1&&((H!==Ct||se!==Ct&&se!==Ql)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ct,se=se!==Ct&&se!==tn&&E.mipmaps.length>0?Ql:Ct),n.texParameteri(R,n.TEXTURE_WRAP_S,ze[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ze[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ze[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,_t[H]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,_t[se]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,fe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ct||E.minFilter!==Ad&&E.minFilter!==Ur||E.type===In&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function qe(R,E){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",D),P(E));const se=E.source;let ee=p.get(se);ee===void 0&&(ee={},p.set(se,ee));const he=Z(E);if(he!==R.__cacheKey){ee[he]===void 0&&(ee[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[he].usedTimes++;const xe=ee[R.__cacheKey];xe!==void 0&&(ee[R.__cacheKey].usedTimes--,xe.usedTimes===0&&k(E)),R.__cacheKey=he,R.__webglTexture=ee[he].texture}return H}function ne(R,E,H){return Math.floor(Math.floor(R/H)/E)}function de(R,E,H,se){const he=R.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,H,se,E.data);else{he.sort((ue,L)=>ue.start-L.start);let xe=0;for(let ue=1;ue<he.length;ue++){const L=he[xe],$=he[ue],ae=L.start+L.count,ie=ne($.start,E.width,4),ge=ne(L.start,E.width,4);$.start<=ae+1&&ie===ge&&ne($.start+$.count-1,E.width,4)===ie?L.count=Math.max(L.count,$.start+$.count-L.start):(++xe,he[xe]=$)}he.length=xe+1;const Q=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),K=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ue=0,L=he.length;ue<L;ue++){const $=he[ue],ae=Math.floor($.start/4),ie=Math.ceil($.count/4),ge=ae%E.width,Se=Math.floor(ae/E.width),Ve=ie,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,ge,Se,Ve,oe,H,se,E.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,K)}}function pe(R,E,H){let se=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=n.TEXTURE_3D);const ee=qe(R,E),he=E.source;t.bindTexture(se,R.__webglTexture,n.TEXTURE0+H);const xe=i.get(he);if(he.version!==xe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const oe=ot.getPrimaries(ot.workingColorSpace),$e=E.colorSpace===vr?null:ot.getPrimaries(E.colorSpace),ke=E.colorSpace===vr||oe===$e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Y=v(E.image,!1,r.maxTextureSize);Y=Ue(E,Y);const K=s.convert(E.format,E.colorSpace),ue=s.convert(E.type);let L=w(E.internalFormat,K,ue,E.normalized,E.colorSpace,E.isVideoTexture);Oe(se,E);let $;const ae=E.mipmaps,ie=E.isVideoTexture!==!0,ge=xe.__version===void 0||ee===!0,Se=he.dataReady,Ve=M(E,Y);if(E.isDepthTexture)L=_(E.format===Wi,E.type),ge&&(ie?t.texStorage2D(n.TEXTURE_2D,1,L,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,L,Y.width,Y.height,0,K,ue,null));else if(E.isDataTexture)if(ae.length>0){ie&&ge&&t.texStorage2D(n.TEXTURE_2D,Ve,L,ae[0].width,ae[0].height);for(let oe=0,$e=ae.length;oe<$e;oe++)$=ae[oe],ie?Se&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,K,ue,$.data):t.texImage2D(n.TEXTURE_2D,oe,L,$.width,$.height,0,K,ue,$.data);E.generateMipmaps=!1}else ie?(ge&&t.texStorage2D(n.TEXTURE_2D,Ve,L,Y.width,Y.height),Se&&de(E,Y,K,ue)):t.texImage2D(n.TEXTURE_2D,0,L,Y.width,Y.height,0,K,ue,Y.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ie&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,L,ae[0].width,ae[0].height,Y.depth);for(let oe=0,$e=ae.length;oe<$e;oe++)if($=ae[oe],E.format!==si)if(K!==null)if(ie){if(Se)if(E.layerUpdates.size>0){const ke=a0($.width,$.height,E.format,E.type);for(const Te of E.layerUpdates){const Qe=$.data.subarray(Te*ke/$.data.BYTES_PER_ELEMENT,(Te+1)*ke/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Te,$.width,$.height,1,K,Qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Y.depth,K,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,L,$.width,$.height,Y.depth,0,$.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Y.depth,K,ue,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,L,$.width,$.height,Y.depth,0,K,ue,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ie&&ge&&t.texStorage2D(n.TEXTURE_2D,Ve,L,ae[0].width,ae[0].height);for(let oe=0,$e=ae.length;oe<$e;oe++)$=ae[oe],E.format!==si?K!==null?ie?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,K,$.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,L,$.width,$.height,0,$.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?Se&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,K,ue,$.data):t.texImage2D(n.TEXTURE_2D,oe,L,$.width,$.height,0,K,ue,$.data)}else if(E.isDataArrayTexture)if(ie){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,L,Y.width,Y.height,Y.depth),Se)if(E.layerUpdates.size>0){const oe=a0(Y.width,Y.height,E.format,E.type);for(const $e of E.layerUpdates){const ke=Y.data.subarray($e*oe/Y.data.BYTES_PER_ELEMENT,($e+1)*oe/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$e,Y.width,Y.height,1,K,ue,ke)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,K,ue,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,Y.width,Y.height,Y.depth,0,K,ue,Y.data);else if(E.isData3DTexture)ie?(ge&&t.texStorage3D(n.TEXTURE_3D,Ve,L,Y.width,Y.height,Y.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,K,ue,Y.data)):t.texImage3D(n.TEXTURE_3D,0,L,Y.width,Y.height,Y.depth,0,K,ue,Y.data);else if(E.isFramebufferTexture){if(ge)if(ie)t.texStorage2D(n.TEXTURE_2D,Ve,L,Y.width,Y.height);else{let oe=Y.width,$e=Y.height;for(let ke=0;ke<Ve;ke++)t.texImage2D(n.TEXTURE_2D,ke,L,oe,$e,0,K,ue,null),oe>>=1,$e>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const oe=n.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==oe){oe.appendChild(Y),d.add(E),oe.onpaint=Qe=>{const Bt=Qe.changedElements;for(const Yn of d)Bt.includes(Yn.image)&&(Yn.needsUpdate=!0)},oe.requestPaint();return}let $e;try{$e=oe.getElementImageDefaultSize(Y)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;oe.requestPaint();return}const ke=Math.ceil($e.width),Te=Math.ceil($e.height);if(ke===0||Te===0)return;(ge||R.__width!==ke||R.__height!==Te)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ke,Te,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=ke,R.__height=Te),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:ke,height:Te}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ie&&ge){const oe=He(ae[0]);t.texStorage2D(n.TEXTURE_2D,Ve,L,oe.width,oe.height)}for(let oe=0,$e=ae.length;oe<$e;oe++)$=ae[oe],ie?Se&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,K,ue,$):t.texImage2D(n.TEXTURE_2D,oe,L,K,ue,$);E.generateMipmaps=!1}else if(ie){if(ge){const oe=He(Y);t.texStorage2D(n.TEXTURE_2D,Ve,L,oe.width,oe.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,K,ue,Y)}else t.texImage2D(n.TEXTURE_2D,0,L,K,ue,Y);x(E)&&E.mipmapsAutoUpdate===!0&&S(se),xe.__version=he.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Re(R,E,H){if(E.image.length!==6)return;const se=qe(R,E),ee=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);const he=i.get(ee);if(ee.version!==he.__version||se===!0){t.activeTexture(n.TEXTURE0+H);const xe=ot.getPrimaries(ot.workingColorSpace),Q=E.colorSpace===vr?null:ot.getPrimaries(E.colorSpace),Y=E.colorSpace===vr||xe===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const K=E.isCompressedTexture||E.image[0].isCompressedTexture,ue=E.image[0]&&E.image[0].isDataTexture,L=[];for(let Te=0;Te<6;Te++)!K&&!ue?L[Te]=v(E.image[Te],!0,r.maxCubemapSize):L[Te]=ue?E.image[Te].image:E.image[Te],L[Te]=Ue(E,L[Te]);const $=L[0],ae=s.convert(E.format,E.colorSpace),ie=s.convert(E.type);let ge=w(E.internalFormat,ae,ie,E.normalized,E.colorSpace);const Se=E.isVideoTexture!==!0,Ve=he.__version===void 0||se===!0,oe=ee.dataReady;let $e=M(E,$);Oe(n.TEXTURE_CUBE_MAP,E);let ke;if(E.isDepthTexture){if(ge=_(E.format===Wi,E.type),Ve)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,$.width,$.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ge,$.width,$.height,0,ae,ie,null)}else if(K){Se&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,ge,$.width,$.height);for(let Te=0;Te<6;Te++){ke=L[Te].mipmaps;for(let Qe=0;Qe<ke.length;Qe++){const Bt=ke[Qe];E.format!==si?ae!==null?Se?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,0,0,Bt.width,Bt.height,ae,Bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,ge,Bt.width,Bt.height,0,Bt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,0,0,Bt.width,Bt.height,ae,ie,Bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe,ge,Bt.width,Bt.height,0,ae,ie,Bt.data)}}}else{if(ke=E.mipmaps,Se&&Ve){ke.length>0&&$e++;const Te=He(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,ge,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(ue){Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,L[Te].width,L[Te].height,ae,ie,L[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ge,L[Te].width,L[Te].height,0,ae,ie,L[Te].data);for(let Qe=0;Qe<ke.length;Qe++){const Yn=ke[Qe].image[Te].image;Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,0,0,Yn.width,Yn.height,ae,ie,Yn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,ge,Yn.width,Yn.height,0,ae,ie,Yn.data)}}else{Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ae,ie,L[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ge,ae,ie,L[Te]);for(let Qe=0;Qe<ke.length;Qe++){const Bt=ke[Qe];Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,0,0,ae,ie,Bt.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Qe+1,ge,ae,ie,Bt.image[Te])}}}x(E)&&E.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),he.__version=ee.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function De(R,E,H,se,ee,he){const xe=s.convert(H.format,H.colorSpace),Q=s.convert(H.type),Y=w(H.internalFormat,xe,Q,H.normalized,H.colorSpace),K=i.get(E),ue=i.get(H);if(ue.__renderTarget=E,!K.__hasExternalTextures){const L=Math.max(1,E.width>>he),$=Math.max(1,E.height>>he);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,Y,L,$,E.depth,0,xe,Q,null):t.texImage2D(ee,he,Y,L,$,0,xe,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ve(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,ue.__webglTexture,0,Ye(E)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,ue.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(R,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){const se=E.depthTexture,ee=se&&se.isDepthTexture?se.type:null,he=_(E.stencilBuffer,ee),xe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(E),he,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(E),he,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,he,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,R)}else{const se=E.textures;for(let ee=0;ee<se.length;ee++){const he=se[ee],xe=s.convert(he.format,he.colorSpace),Q=s.convert(he.type),Y=w(he.internalFormat,xe,Q,he.normalized,he.colorSpace);ve(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(E),Y,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(E),Y,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Y,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Je(R,E,H){const se=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(E.depthTexture);ee.__renderTarget=E;const he=se?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||he.width!==E.width||he.height!==E.height)&&(he.width=E.width,he.height=E.height,E.depthTexture.needsUpdate=!0),se?ce(E.depthTexture,0):ye(E.depthTexture,0);const xe=ee.__webglTexture,Q=Ye(E),Y=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,K=E.depthTexture.format===Wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===nr)ve(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Y,xe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,K,Y,xe,0);else if(E.depthTexture.format===Wi)ve(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Y,xe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,K,Y,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(R){const E=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const se=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),se){const ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=se}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let se=0;se<6;se++)Je(E.__webglFramebuffer[se],R,se);else R.texture.mipmaps.length>0?Je(E.__webglFramebuffer[0],R,0):Je(E.__webglFramebuffer,R,0);else if(H){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]===void 0)E.__webglDepthbuffer[se]=n.createRenderbuffer(),Ze(E.__webglDepthbuffer[se],R,!1);else{const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ze(E.__webglDepthbuffer,R,!1);else{const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(R,E,H){const se=i.get(R);E!==void 0&&De(se.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&rt(R)}function ft(R){const E=R.texture,H=i.get(R),se=i.get(E);R.addEventListener("dispose",O),P(R);const ee=R.textures,he=R.isWebGLCubeRenderTarget===!0,xe=ee.length>1;if(xe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=E.version,a.memory.textures++),he){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let Y=0;Y<E.mipmaps.length;Y++)H.__webglFramebuffer[Q][Y]=n.createFramebuffer()}else H.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)H.__webglFramebuffer[Q]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(xe)for(let Q=0,Y=ee.length;Q<Y;Q++){const K=i.get(ee[Q]);K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ve(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<ee.length;Q++){const Y=ee[Q];H.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);const K=s.convert(Y.format,Y.colorSpace),ue=s.convert(Y.type),L=w(Y.internalFormat,K,ue,Y.normalized,Y.colorSpace,R.isXRRenderTarget===!0),$=Ye(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,L,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)De(H.__webglFramebuffer[Q][Y],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Y);else De(H.__webglFramebuffer[Q],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);x(E)?S(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let Q=0,Y=ee.length;Q<Y;Q++){const K=ee[Q],ue=i.get(K);let L=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,ue.__webglTexture),Oe(L,K),De(H.__webglFramebuffer,R,K,n.COLOR_ATTACHMENT0+Q,L,0),x(K)&&S(L)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,se.__webglTexture),Oe(Q,E),E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)De(H.__webglFramebuffer[Y],R,E,n.COLOR_ATTACHMENT0,Q,Y);else De(H.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,Q,0);x(E)?S(Q):E.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&rt(R)}function I(R){const E=R.textures;for(let H=0,se=E.length;H<se;H++){const ee=E[H];if(x(ee)&&ee.mipmapsAutoUpdate===!0){const he=T(R),xe=i.get(ee).__webglTexture;t.bindTexture(he,xe),S(he),t.unbindTexture()}}}const Ut=[];function Le(R){if(R.samples>0){if(ve(R)===!1){const E=R.textures,H=R.width,se=R.height;let ee=n.COLOR_BUFFER_BIT;const he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(R),Q=E.length>1;if(Q)for(let K=0;K<E.length;K++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let K=0;K<E.length;K++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[K]);const ue=i.get(E[K]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,H,se,0,0,H,se,ee,n.NEAREST),l===!0&&(Ut.length=0,Ut.push(n.COLOR_ATTACHMENT0+K),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ut.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let K=0;K<E.length;K++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,xe.__webglColorRenderbuffer[K]);const ue=i.get(E[K]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ye(R){return Math.min(r.maxSamples,R.samples)}function ve(R){const E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pt(R){const E=a.render.frame;c.get(R)!==E&&(c.set(R,E),R.update())}function Ue(R,E){const H=R.colorSpace,se=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==On&&H!==vr&&(ot.getTransfer(H)===yt?(se!==si||ee!==Nn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",H)),E}function He(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=Pe,this.resetTextureUnits=z,this.getTextureUnits=re,this.setTextureUnits=le,this.setTexture2D=ye,this.setTexture2DArray=me,this.setTexture3D=Ae,this.setTextureCube=ce,this.rebindTextures=vt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=De,this.useMultisampledRTT=ve,this.dispose=V}function DC(n,e){function t(i,r=vr){let s;const a=ot.getTransfer(r);if(i===Nn)return n.UNSIGNED_BYTE;if(i===lp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===up)return n.UNSIGNED_SHORT_5_5_5_1;if(i===My)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ey)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xy)return n.BYTE;if(i===Sy)return n.SHORT;if(i===Ao)return n.UNSIGNED_SHORT;if(i===op)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===In)return n.FLOAT;if(i===Ni)return n.HALF_FLOAT;if(i===Ty)return n.ALPHA;if(i===wy)return n.RGB;if(i===si)return n.RGBA;if(i===nr)return n.DEPTH_COMPONENT;if(i===Wi)return n.DEPTH_STENCIL;if(i===cp)return n.RED;if(i===fp)return n.RED_INTEGER;if(i===ls)return n.RG;if(i===dp)return n.RG_INTEGER;if(i===hp)return n.RGBA_INTEGER;if(i===eu||i===tu||i===nu||i===iu)if(a===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===eu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===eu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===iu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bd||i===Rd||i===Cd||i===Ld)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===bd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ld)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pd||i===Nd||i===Id||i===Dd||i===Ud||i===Pu||i===Fd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Pd||i===Nd)return a===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Id)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dd)return s.COMPRESSED_R11_EAC;if(i===Ud)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Pu)return s.COMPRESSED_RG11_EAC;if(i===Fd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Od||i===kd||i===Bd||i===zd||i===Hd||i===Gd||i===Vd||i===Wd||i===Xd||i===jd||i===Kd||i===qd||i===Yd||i===$d)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Od)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yd)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$d)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zd||i===Jd||i===Qd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Zd)return a===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===eh||i===th||i===Nu||i===nh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===eh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===th)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===la?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const UC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FC=`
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

}`;class OC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Gy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new us({vertexShader:UC,fragmentShader:FC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new di(new lc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kC extends ds{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,c=null,d=null,f=null,p=null,m=null;const y=typeof XRWebGLBinding<"u",g=new OC,h={},v=t.getContextAttributes();let x=null,S=null;const T=[],w=[],_=new tt;let M=null,P=null;const b=new Pn;b.viewport=new gt;const D=new Pn;D.viewport=new gt;const O=[b,D],N=new Ow;let W=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ye=T[Z];return ye===void 0&&(ye=new Zc,T[Z]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Z){let ye=T[Z];return ye===void 0&&(ye=new Zc,T[Z]=ye),ye.getGripSpace()},this.getHand=function(Z){let ye=T[Z];return ye===void 0&&(ye=new Zc,T[Z]=ye),ye.getHandSpace()};function te(Z){const ye=w.indexOf(Z.inputSource);if(ye===-1)return;const me=T[ye];me!==void 0&&(me.update(Z.inputSource,Z.frame,u||a),me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){r.removeEventListener("select",te),r.removeEventListener("selectstart",te),r.removeEventListener("selectend",te),r.removeEventListener("squeeze",te),r.removeEventListener("squeezestart",te),r.removeEventListener("squeezeend",te),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",B);for(let Z=0;Z<T.length;Z++){const ye=w[Z];ye!==null&&(w[Z]=null,T[Z].disconnect(ye))}W=null,V=null,g.reset();for(const Z in h)delete h[Z];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),P!==null){const Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",te),r.addEventListener("selectstart",te),r.addEventListener("selectend",te),r.addEventListener("squeeze",te),r.addEventListener("squeezestart",te),r.addEventListener("squeezeend",te),r.addEventListener("end",k),r.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ae=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=v.stencil?Wi:nr,Ae=v.stencil?la:Pi);const ze={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(ze),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Ci(f.textureWidth,f.textureHeight,{format:si,type:Nn,depthTexture:new ca(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ci(p.framebufferWidth,p.framebufferHeight,{format:si,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(Z){for(let ye=0;ye<Z.removed.length;ye++){const me=Z.removed[ye],Ae=w.indexOf(me);Ae>=0&&(w[Ae]=null,T[Ae].disconnect(me))}for(let ye=0;ye<Z.added.length;ye++){const me=Z.added[ye];let Ae=w.indexOf(me);if(Ae===-1){for(let ze=0;ze<T.length;ze++)if(ze>=w.length){w.push(me),Ae=ze;break}else if(w[ze]===null){w[ze]=me,Ae=ze;break}if(Ae===-1)break}const ce=T[Ae];ce&&ce.connect(me)}}function F(Z,ye){ye===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ye.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ye=Z.near,me=Z.far;g.texture!==null&&(g.depthNear>0&&(ye=g.depthNear),g.depthFar>0&&(me=g.depthFar)),N.near=D.near=b.near=ye,N.far=D.far=b.far=me,(W!==N.near||V!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),W=N.near,V=N.far),N.layers.mask=Z.layers.mask|6,b.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;const Ae=Z.parent,ce=N.cameras;F(N,Ae);for(let ze=0;ze<ce.length;ze++)F(ce[ze],Ae);N.projectionMatrix.copy(b.projectionMatrix),N.projectionMatrixInverse.copy(b.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),z(Z,N,Ae)};function z(Z,ye,me){me===null?Z.matrix.copy(ye.matrixWorld):(Z.matrix.copy(me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ye.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ye.projectionMatrix),Z.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ua*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Z){return h[Z]};let re=null;function le(Z,ye){if(c=ye.getViewerPose(u||a),m=ye,c!==null){const me=c.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Ae=!1;me.length!==N.cameras.length&&(N.cameras.length=0,Ae=!0);for(let fe=0;fe<me.length;fe++){const Oe=me[fe];let qe=null;if(p!==null)qe=p.getViewport(Oe);else{const de=d.getViewSubImage(f,Oe);qe=de.viewport,fe===0&&(e.setRenderTargetTextures(S,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(S))}let ne=O[fe];ne===void 0&&(ne=new Pn,ne.layers.enable(fe),ne.viewport=new gt,O[fe]=ne),ne.matrix.fromArray(Oe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Oe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(qe.x,qe.y,qe.width,qe.height),fe===0&&(N.matrix.copy(ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ae===!0&&N.cameras.push(ne)}const ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();const fe=d.getDepthInformation(me[0]);fe&&fe.isValid&&fe.texture&&g.init(fe,r.renderState)}if(ce&&ce.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let fe=0;fe<me.length;fe++){const Oe=me[fe].camera;if(Oe){let qe=h[Oe];qe||(qe=new Gy,h[Oe]=qe);const ne=d.getCameraImage(Oe);qe.sourceTexture=ne}}}}for(let me=0;me<T.length;me++){const Ae=w[me],ce=T[me];Ae!==null&&ce!==void 0&&ce.update(Ae,ye,u||a)}re&&re(Z,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),m=null}const Pe=new qy;Pe.setAnimationLoop(le),this.setAnimationLoop=function(Z){re=Z},this.dispose=function(){}}}const BC=new nt,sx=new Ke;sx.set(-1,0,0,0,1,0,0,0,1);function zC(n,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,Vy(n)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,v,x,S){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(g,h):h.isMeshLambertMaterial?(s(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(g,h),d(g,h)):h.isMeshPhongMaterial?(s(g,h),c(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(g,h),f(g,h),h.isMeshPhysicalMaterial&&p(g,h,S)):h.isMeshMatcapMaterial?(s(g,h),m(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),y(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(a(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?l(g,h,v,x):h.isSpriteMaterial?u(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===An&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===An&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const v=e.get(h),x=v.envMap,S=v.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(BC.makeRotationFromEuler(S)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(sx),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function a(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,v,x){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*v,g.scale.value=x*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function d(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function f(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,v){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===An&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,h){h.matcap&&(g.matcap.value=h.matcap)}function y(g,h){const v=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function HC(n,e,t,i){let r={},s={};function a(v,x){const S=x.program;i.uniformBlockBinding(v,S,r[v.id])}function o(v,x){let S=r[v.id];S===void 0&&(m(v),S=l(v),r[v.id]=S,v.addEventListener("dispose",g));const T=x.program;i.updateUBOMapping(v,T);const w=e.render.frame;s[v.id]!==w&&(u(v),s[v.id]=w)}function l(v){const x=n.createBuffer(),S=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function u(v){const x=r[v.id],S=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,_=S.length;w<_;w++){const M=S[w];if(Array.isArray(M))for(let P=0,b=M.length;P<b;P++)c(M[P],w,P,T);else c(M,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(v,x,S,T){if(f(v,x,S,T)===!0){const w=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let P=0;P<_.length;P++){const b=_[P],D=y(b,!0);d(b,v.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function d(v,x,S){typeof v=="number"||typeof v=="boolean"?x[S]=v:v.isMatrix3?(x[S]=v.elements[0],x[S+1]=v.elements[1],x[S+2]=v.elements[2],x[S+3]=0,x[S+4]=v.elements[3],x[S+5]=v.elements[4],x[S+6]=v.elements[5],x[S+7]=0,x[S+8]=v.elements[6],x[S+9]=v.elements[7],x[S+10]=v.elements[8],x[S+11]=0):ArrayBuffer.isView(v)?x.set(v.subarray(0,x.length-S),S):v.toArray(x,S)}function f(v,x,S,T){const w=v.value,_=x+"_"+S;if(Array.isArray(w)){T[_]===void 0&&(T[_]=[]);const M=T[_];let P=!1;for(let b=0;b<w.length;b++)p(w[b],M,b)===!0&&(P=!0);return P}return p(w,T,_)}function p(v,x,S){if(x[S]===void 0)return typeof v=="number"||typeof v=="boolean"?x[S]=v:ArrayBuffer.isView(v)?x[S]=v.slice():x[S]=v.clone(),!0;{const T=x[S];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return x[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){const x=v.uniforms;let S=0;const T=16;for(let _=0,M=x.length;_<M;_++){const P=Array.isArray(x[_])?x[_]:[x[_]];for(let b=0,D=P.length;b<D;b++){const O=P[b],N=Array.isArray(O.value)?O.value:[O.value],W=Array.isArray(x[_])||Array.isArray(O.value);let V=S;for(let k=0,B=N.length;k<B;k++){const F=N[k],z=y(F,W),re=S%T,le=re%z.boundary,Pe=re+le;S+=le,Pe!==0&&T-Pe<z.storage&&(S+=T-Pe),k===0&&(V=S),S+=z.storage}const te=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new te((S-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}const w=S%T;return w>0&&(S+=T-w),v.__size=S,v.__cache={},this}function y(v,x){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",v),x===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){const x=v.target;x.removeEventListener("dispose",g),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function h(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:h}}const GC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xi=null;function VC(){return xi===null&&(xi=new yp(GC,16,16,ls,Ni),xi.name="DFG_LUT",xi.minFilter=tn,xi.magFilter=tn,xi.wrapS=Ai,xi.wrapT=Ai,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}class WC{constructor(e={}){const{canvas:t=cT(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Nn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const y=p,g=new Set([hp,dp,fp]),h=new Set([Nn,Pi,Ao,la,lp,up]),v=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,w=null;const _=[],M=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let D=!1,O=null,N=null,W=null,V=null;this._outputColorSpace=Zt;let te=0,k=0,B=null,F=-1,z=null;const re=new gt,le=new gt;let Pe=null;const Z=new je(0);let ye=0,me=t.width,Ae=t.height,ce=1,ze=null,_t=null;const fe=new gt(0,0,me,Ae),Oe=new gt(0,0,me,Ae);let qe=!1;const ne=new Po,de=new Sp;let pe=!1,Re=!1;const De=new nt,Ze=new G,Je=new gt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function ft(){return B===null?ce:1}let I=i;function Ut(A,U){return t.getContext(A,U)}let Le,Ye,ve,pt,Ue,He,R,E,H,se,ee,he,xe,Q,Y,K,ue,L,$,ae,ie,ge,Se;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sp}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Te,!1),I===null){const U="webgl2";if(I=Ut(U,A),I===null)throw Ut(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(A){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Xe("WebGLRenderer: "+A.message),A}function Ve(){Le=new Kb(I),Le.init(),ie=new DC(I,Le),Ye=new Fb(I,Le,e,ie),ve=new NC(I,Le),Ye.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),N=I.createFramebuffer(),W=I.createFramebuffer(),V=I.createFramebuffer(),pt=new $b(I),Ue=new vC,He=new IC(I,Le,ve,Ue,Ye,ie,pt),R=new jb(b),E=new qw(I),ge=new Db(I,E),H=new qb(I,E,pt,ge),se=new Jb(I,H,E,ge,pt),L=new Zb(I,Ye,He),Y=new Ob(Ue),ee=new _C(b,R,Le,Ye,ge,Y),he=new zC(b,Ue),xe=new xC,Q=new AC(Le),ue=new Ib(b,R,ve,se,m,l),K=new PC(b,se,Ye),Se=new HC(I,pt,Ye,ve),$=new Ub(I,Le,pt),ae=new Yb(I,Le,pt),pt.programs=ee.programs,b.capabilities=Ye,b.extensions=Le,b.properties=Ue,b.renderLists=xe,b.shadowMap=K,b.state=ve,b.info=pt}y!==Nn&&(P=new eR(y,t.width,t.height,o,r,s));const oe=new kC(b,I);this.xr=oe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=Le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(A){A===void 0||A===ce||(ce=A,this.setSize(me,Ae,!1))},this.getSize=function(A){return A.set(me,Ae)},this.setSize=function(A,U,J=!0){if(oe.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}me=A,Ae=U,t.width=Math.floor(A*ce),t.height=Math.floor(U*ce),J===!0&&(t.style.width=A+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(me*ce,Ae*ce).floor()},this.setDrawingBufferSize=function(A,U,J){me=A,Ae=U,ce=J,t.width=Math.floor(A*J),t.height=Math.floor(U*J),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(y===Nn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(re)},this.getViewport=function(A){return A.copy(fe)},this.setViewport=function(A,U,J,X){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,U,J,X),ve.viewport(re.copy(fe).multiplyScalar(ft()).round())},this.getScissor=function(A){return A.copy(Oe)},this.setScissor=function(A,U,J,X){A.isVector4?Oe.set(A.x,A.y,A.z,A.w):Oe.set(A,U,J,X),ve.scissor(le.copy(Oe).multiplyScalar(ft()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(A){ve.setScissorTest(qe=A)},this.setOpaqueSort=function(A){ze=A},this.setTransparentSort=function(A){_t=A},this.getClearColor=function(A){return A.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,J=!0){let X=0;if(A){let j=!1;if(B!==null){const Me=B.texture.format;j=g.has(Me)}if(j){const Me=B.texture.type,Ne=h.has(Me),Ee=ue.getClearColor(),be=ue.getClearAlpha(),Ge=Ee.r,We=Ee.g,ut=Ee.b;Ne?(v[0]=Ge,v[1]=We,v[2]=ut,v[3]=be,I.clearBufferuiv(I.COLOR,0,v)):(x[0]=Ge,x[1]=We,x[2]=ut,x[3]=be,I.clearBufferiv(I.COLOR,0,x))}else X|=I.COLOR_BUFFER_BIT}U&&(X|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),P!==null&&P.dispose(),ue.dispose(),xe.dispose(),Q.dispose(),He.dispose(),Ue.dispose(),R.dispose(),se.dispose(),H.dispose(),ge.dispose(),Se.dispose(),ee.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Dp),oe.removeEventListener("sessionend",Up),zr.stop()};function $e(A){A.preventDefault(),Du("WebGLRenderer: Context Lost."),D=!0}function ke(){Du("WebGLRenderer: Context Restored."),D=!1;const A=pt.autoReset,U=K.enabled,J=K.autoUpdate,X=K.needsUpdate,j=K.type;Ve(),pt.autoReset=A,K.enabled=U,K.autoUpdate=J,K.needsUpdate=X,K.type=j}function Te(A){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qe(A){const U=A.target;U.removeEventListener("dispose",Qe),Bt(U)}function Bt(A){Yn(A),Ue.remove(A)}function Yn(A){const U=Ue.get(A).programs;U!==void 0&&(U.forEach(function(J){ee.releaseProgram(J)}),(A.isShaderMaterial||A.isNodeMaterial)&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,J,X,j,Me){U===null&&(U=rt);const Ne=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ee=hx(A,U,J,X,j);ve.setMaterial(X,Ne);let be=J.index,Ge=1;if(X.wireframe===!0){if(be=H.getWireframeAttribute(J),be===void 0)return;Ge=2}const We=J.drawRange,ut=J.attributes.position;let Fe=We.start*Ge,st=(We.start+We.count)*Ge;Me!==null&&(Fe=Math.max(Fe,Me.start*Ge),st=Math.min(st,(Me.start+Me.count)*Ge)),be!==null?(Fe=Math.max(Fe,0),st=Math.min(st,be.count)):ut!=null&&(Fe=Math.max(Fe,0),st=Math.min(st,ut.count));const Ft=st-Fe;if(Ft<0||Ft===1/0)return;ge.setup(j,X,Ee,J,be);let Tt,Mt=$;if(be!==null&&(Tt=E.get(be),Mt=ae,Mt.setIndex(Tt)),j.isMesh)X.wireframe===!0?(ve.setLineWidth(X.wireframeLinewidth*ft()),Mt.setMode(I.LINES)):Mt.setMode(I.TRIANGLES);else if(j.isLine){let sn=X.linewidth;sn===void 0&&(sn=1),ve.setLineWidth(sn*ft()),j.isLineSegments?Mt.setMode(I.LINES):j.isLineLoop?Mt.setMode(I.LINE_LOOP):Mt.setMode(I.LINE_STRIP)}else j.isPoints?Mt.setMode(I.POINTS):j.isSprite&&Mt.setMode(I.TRIANGLES);if(j.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Mt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const sn=j._multiDrawStarts,Ie=j._multiDrawCounts,pn=j._multiDrawCount,mt=be?E.get(be).bytesPerElement:1,Hr=Ue.get(X).currentProgram.getUniforms();for(let an=0;an<pn;an++)Hr.setValue(I,"_gl_DrawID",an),Mt.render(sn[an]/mt,Ie[an])}else if(j.isInstancedMesh)Mt.renderInstances(Fe,Ft,j.count);else if(J.isInstancedBufferGeometry){const sn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ie=Math.min(J.instanceCount,sn);Mt.renderInstances(Fe,Ft,Ie)}else Mt.render(Fe,Ft)};function Ip(A,U,J,X){O!==null&&A.isNodeMaterial&&O.setObject(X,A),pe===!0&&Y.setState(A,J,!1),A.transparent===!0&&A.side===wi&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,Sa(A,U,X),A.side=Ir,A.needsUpdate=!0,Sa(A,U,X),A.side=wi):Sa(A,U,X)}this.compile=function(A,U,J=null){J===null&&(J=A),O!==null&&O.renderStart(A,U,J),w=Q.get(J),w.init(U),M.push(w),J.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),A!==J&&A.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Re=this.localClippingEnabled,pe=Y.init(this.clippingPlanes,Re),pe===!0&&Y.setGlobalState(this.clippingPlanes,U),O!==null&&K.render(w.state.shadowsArray,J,U);const X=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Me=j.material;if(Me)if(Array.isArray(Me))for(let Ne=0;Ne<Me.length;Ne++){const Ee=Me[Ne];Ip(Ee,J,U,j),X.add(Ee)}else Ip(Me,J,U,j),X.add(Me)}),w=M.pop(),O!==null&&O.renderEnd(),X},this.compileAsync=function(A,U,J=null){const X=this.compile(A,U,J);return new Promise(j=>{function Me(){if(X.forEach(function(Ne){const be=Ue.get(Ne).currentProgram;(be===void 0||be.isReady())&&X.delete(Ne)}),X.size===0){j(A);return}setTimeout(Me,10)}Le.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let hc=null;function fx(A){hc&&hc(A)}function Dp(){zr.stop()}function Up(){zr.start()}const zr=new qy;zr.setAnimationLoop(fx),typeof self<"u"&&zr.setContext(self),this.setAnimationLoop=function(A){hc=A,oe.setAnimationLoop(A),A===null?zr.stop():zr.start()},oe.addEventListener("sessionstart",Dp),oe.addEventListener("sessionend",Up),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(A,U);const J=oe.enabled===!0&&oe.isPresenting===!0,X=P!==null&&(B===null||J)&&P.begin(b,B);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(U),U=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,U,B),w=Q.get(A,M.length),w.init(U),w.state.textureUnits=He.getTextureUnits(),M.push(w),De.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?de.setFromArrayCamera(U):ne.setFromProjectionMatrix(De,ai,U.reversedDepth),Re=this.localClippingEnabled,pe=Y.init(this.clippingPlanes,Re),T=xe.get(A,_.length),T.init(),_.push(T),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Ne=b.xr.getDepthSensingMesh();Ne!==null&&pc(Ne,U,-1/0,b.sortObjects)}pc(A,U,0,b.sortObjects),T.finish(),O!==null&&O.updateLights(w.state.lightsArray),b.sortObjects===!0&&T.sort(ze,_t),vt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,vt&&ue.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),pe===!0&&Y.beginShadows();const j=w.state.shadowsArray;if(K.render(j,A,U),pe===!0&&Y.endShadows(),(X&&P.hasRenderPass())===!1){const Ne=T.opaque,Ee=T.transmissive;if(w.setupLights(),U.isArrayCamera){const be=U.cameras;if(Ee.length>0)for(let Ge=0,We=be.length;Ge<We;Ge++){const ut=be[Ge];Op(Ne,Ee,A,ut)}vt&&ue.render(A);for(let Ge=0,We=be.length;Ge<We;Ge++){const ut=be[Ge];Fp(T,A,ut,ut.viewport)}}else Ee.length>0&&Op(Ne,Ee,A,U),vt&&ue.render(A),Fp(T,A,U)}B!==null&&k===0&&(He.updateMultisampleRenderTarget(B),He.updateRenderTargetMipmap(B)),X&&P.end(b),A.isScene===!0&&A.onAfterRender(b,A,U),ge.resetDefaultState(),F=-1,z=null,M.pop(),M.length>0?(w=M[M.length-1],He.setTextureUnits(w.state.textureUnits),pe===!0&&Y.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,O!==null&&O.renderEnd()};function pc(A,U,J,X){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Ne=U.isArrayCamera?de:ne;if(!A.frustumCulled||A.intersectsFrustum(Ne)){X&&Je.setFromMatrixPosition(A.matrixWorld).applyMatrix4(De);const Ee=se.update(A),be=A.material;be.visible&&T.push(A,Ee,be,J,Je.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){const Ne=U.isArrayCamera?de:ne;if(!A.frustumCulled||A.intersectsFrustum(Ne)){const Ee=se.update(A),be=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Je.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Je.copy(Ee.boundingSphere.center)),Je.applyMatrix4(A.matrixWorld).applyMatrix4(De)),Array.isArray(be)){const Ge=Ee.groups;for(let We=0,ut=Ge.length;We<ut;We++){const Fe=Ge[We],st=be[Fe.materialIndex];st&&st.visible&&T.push(A,Ee,st,J,Je.z,Fe,U)}}else be.visible&&T.push(A,Ee,be,J,Je.z,null,U)}}}const Me=A.children;for(let Ne=0,Ee=Me.length;Ne<Ee;Ne++)pc(Me[Ne],U,J,X)}function Fp(A,U,J,X){const{opaque:j,transmissive:Me,transparent:Ne}=A;w.setupLightsView(J),pe===!0&&Y.setGlobalState(b.clippingPlanes,J),X&&ve.viewport(re.copy(X)),j.length>0&&Ho(j,U,J),Me.length>0&&Ho(Me,U,J),Ne.length>0&&Ho(Ne,U,J),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Op(A,U,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){const Fe=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new Ci(1,1,{generateMipmaps:!0,type:Fe?Ni:Nn,minFilter:Ur,samples:Math.max(4,Ye.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const Me=w.state.transmissionRenderTarget[X.id],Ne=X.viewport||re;Me.setSize(Ne.z*b.transmissionResolutionScale,Ne.w*b.transmissionResolutionScale);const Ee=b.getRenderTarget(),be=b.getActiveCubeFace(),Ge=b.getActiveMipmapLevel();b.setRenderTarget(Me),b.getClearColor(Z),ye=b.getClearAlpha(),ye<1&&b.setClearColor(16777215,.5),b.clear(),vt&&ue.render(J);const We=b.toneMapping;b.toneMapping=$i;const ut=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),pe===!0&&Y.setGlobalState(b.clippingPlanes,X),Ho(A,J,X),He.updateMultisampleRenderTarget(Me),He.updateRenderTargetMipmap(Me),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let st=0,Ft=U.length;st<Ft;st++){const Tt=U[st],{object:Mt,geometry:sn,material:Ie,group:pn}=Tt;if(Ie.side===wi&&Mt.layers.test(X.layers)){const mt=Ie.side;Ie.side=An,Ie.needsUpdate=!0,kp(Mt,J,X,sn,Ie,pn),Ie.side=mt,Ie.needsUpdate=!0,Fe=!0}}Fe===!0&&(He.updateMultisampleRenderTarget(Me),He.updateRenderTargetMipmap(Me))}b.setRenderTarget(Ee,be,Ge),b.setClearColor(Z,ye),ut!==void 0&&(X.viewport=ut),b.toneMapping=We}function Ho(A,U,J){const X=U.isScene===!0?U.overrideMaterial:null;for(let j=0,Me=A.length;j<Me;j++){const Ne=A[j],{object:Ee,geometry:be,group:Ge}=Ne;let We=Ne.material;We.allowOverride===!0&&X!==null&&(We=X),Ee.layers.test(J.layers)&&kp(Ee,U,J,be,We,Ge)}}function kp(A,U,J,X,j,Me){O!==null&&j.isNodeMaterial&&O.setObject(A,j),A.onBeforeRender(b,U,J,X,j,Me),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(b,U,J,X,A,Me),j.transparent===!0&&j.side===wi&&j.forceSinglePass===!1?(j.side=An,j.needsUpdate=!0,b.renderBufferDirect(J,U,X,j,A,Me),j.side=Ir,j.needsUpdate=!0,b.renderBufferDirect(J,U,X,j,A,Me),j.side=wi):b.renderBufferDirect(J,U,X,j,A,Me),A.onAfterRender(b,U,J,X,j,Me)}function Bp(A){let U=0;for(const J of A)J.texture!==null&&U++;return U}function Sa(A,U,J){U.isScene!==!0&&(U=rt);const X=Ue.get(A),j=w.state.lights,Me=w.state.shadowsArray,Ne=j.state.version,Ee=ee.getParameters(A,j.state,Me,U,J,w.state.lightProbeGridArray),be=ee.getProgramCacheKey(Ee);let Ge=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;const We=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=R.get(A.envMap||X.environment,We),X.envMapRotation=X.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",Qe),Ge=new Map,X.programs=Ge,X.programVariants=new Map);let ut=Ge.get(be);if(ut!==void 0){if(X.currentProgram===ut&&X.lightsStateVersion===Ne)return Hp(A,Ee),ut}else Ee.uniforms=ee.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,J,Ee),A.onBeforeCompile(Ee,b),ut=ee.acquireProgram(Ee,be),Ge.set(be,ut),X.uniforms=Ee.uniforms;const Fe=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=Y.uniform),Hp(A,Ee),X.needsLights=mx(A),X.lightsStateVersion=Ne,X.needsLights&&(Fe.ambientLightColor.value=j.state.ambient,Fe.sunLights.value=j.state.sun,Fe.sunLightShadows.value=j.state.sunShadow,Fe.directionalLights.value=j.state.directional,Fe.directionalLightShadows.value=j.state.directionalShadow,Fe.spotLights.value=j.state.spot,Fe.spotLightShadows.value=j.state.spotShadow,Fe.rectAreaLights.value=j.state.rectArea,Fe.ltc_1.value=j.state.rectAreaLTC1,Fe.ltc_2.value=j.state.rectAreaLTC2,Fe.pointLights.value=j.state.point,Fe.pointLightShadows.value=j.state.pointShadow,Fe.hemisphereLights.value=j.state.hemi,Fe.sunShadowMatrix.value=j.state.sunShadowMatrix,Fe.sunShadowCascade.value=j.state.sunShadowCascade,Fe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Fe.spotLightMatrix.value=j.state.spotLightMatrix,Fe.spotLightMap.value=j.state.spotLightMap,Fe.pointShadowMatrix.value=j.state.pointShadowMatrix),X.numLightProbeGrids=Bp(w.state.lightProbeGridArray),X.currentProgram=ut,X.uniformsList=null,ut}function dx(A,U,J,X,j){const Me=Ue.get(A),Ne=Me.currentProgram.id+","+X+","+j;let Ee=Me.programVariants.get(Ne);return Ee===void 0?(Ee=Sa(A,U,J),Me.programVariants.set(Ne,Ee)):(Me.currentProgram=Ee,Me.uniformsList=null,Me.outputColorSpace=X,Me.toneMapping=j),Ee}function zp(A){if(A.uniformsList===null){const U=A.currentProgram.getUniforms();A.uniformsList=ru.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Hp(A,U){const J=Ue.get(A);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function hx(A,U,J,X,j){U.isScene!==!0&&(U=rt),He.resetTextureUnits();const Me=U.fog,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,Ee=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ot.workingColorSpace,be=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ge=R.get(X.envMap||Ne,be),We=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ut=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Fe=!!J.morphAttributes.position,st=!!J.morphAttributes.normal,Ft=!!J.morphAttributes.color;let Tt=$i;X.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Tt=b.toneMapping);const Mt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,sn=Mt!==void 0?Mt.length:0,Ie=Ue.get(X),pn=w.state.lights;if(pe===!0&&(Re===!0||A!==z)){const At=A===z&&X.id===F;Y.setState(X,A,At)}let mt=!1,Hr=!1;X.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==pn.state.version||j.isBatchedMesh&&Ie.batching===!1||!j.isBatchedMesh&&Ie.batching===!0||j.isBatchedMesh&&Ie.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ie.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ie.instancing===!1||!j.isInstancedMesh&&Ie.instancing===!0||j.isSkinnedMesh&&Ie.skinning===!1||!j.isSkinnedMesh&&Ie.skinning===!0||j.isInstancedMesh&&Ie.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ie.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ie.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ie.instancingMorph===!1&&j.morphTexture!==null||Ie.envMap!==Ge||X.fog===!0&&Ie.fog!==Me||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Y.numPlanes||Ie.numIntersection!==Y.numIntersection)||Ie.vertexAlphas!==We||Ie.vertexTangents!==ut||Ie.morphTargets!==Fe||Ie.morphNormals!==st||Ie.morphColors!==Ft||Ie.morphTargetsCount!==sn||Ie.numLightProbeGrids!==Bp(w.state.lightProbeGridArray)?mt=!0:(Ie.outputColorSpace!==Ee||Ie.toneMapping!==Tt)&&(Hr=!0):(mt=!0,Ie.__version=X.version);let an=Ie.currentProgram;(mt===!0||Hr===!0)&&(an=Hr===!0?dx(X,U,j,Ee,Tt):Sa(X,U,j),O&&X.isNodeMaterial&&O.onUpdateProgram(X,an,Ie));let Go=!1,rr=!1,Gr=!1;const dt=an.getUniforms(),Yt=Ie.uniforms;if(ve.useProgram(an.program)&&(Go=!0,rr=!0,Gr=!0),X.id!==F&&(F=X.id,rr=!0),Go||z!==A){ve.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(I,"projectionMatrix",A.projectionMatrix),dt.setValue(I,"viewMatrix",A.matrixWorldInverse);const Wt=dt.map.cameraPosition;Wt!==void 0&&Wt.setValue(I,Ze.setFromMatrixPosition(A.matrixWorld)),Ye.logarithmicDepthBuffer&&dt.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&dt.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,rr=!0,Gr=!0)}if(Ie.needsLights&&(pn.state.sunShadowMap.length>0&&dt.setValue(I,"sunShadowMap",pn.state.sunShadowMap,He),pn.state.directionalShadowMap.length>0&&dt.setValue(I,"directionalShadowMap",pn.state.directionalShadowMap,He),pn.state.spotShadowMap.length>0&&dt.setValue(I,"spotShadowMap",pn.state.spotShadowMap,He),pn.state.pointShadowMap.length>0&&dt.setValue(I,"pointShadowMap",pn.state.pointShadowMap,He)),j.isSkinnedMesh){dt.setOptional(I,j,"bindMatrix"),dt.setOptional(I,j,"bindMatrixInverse");const At=j.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),dt.setValue(I,"boneTexture",At.boneTexture,He))}j.isBatchedMesh&&(dt.setOptional(I,j,"batchingTexture"),dt.setValue(I,"batchingTexture",j._matricesTexture,He),dt.setOptional(I,j,"batchingIdTexture"),dt.setValue(I,"batchingIdTexture",j._indirectTexture,He),dt.setOptional(I,j,"batchingColorTexture"),j._colorsTexture!==null&&dt.setValue(I,"batchingColorTexture",j._colorsTexture,He));const $n=J.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&L.update(j,J,an),(rr||Ie.receiveShadow!==j.receiveShadow)&&(Ie.receiveShadow=j.receiveShadow,dt.setValue(I,"receiveShadow",j.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(Yt.envMapIntensity.value=U.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=VC()),rr){if(dt.setValue(I,"toneMappingExposure",b.toneMappingExposure),Ie.needsLights&&px(Yt,Gr),Me&&X.fog===!0&&he.refreshFogUniforms(Yt,Me),he.refreshMaterialUniforms(Yt,X,ce,Ae,w.state.transmissionRenderTarget[A.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const At=S;let Wt=0;for(const gi of w.state.lightProbeGridArray)gi.texture!==null&&(At.textures[Wt]=gi.texture,At.min[Wt]=gi.boundingBox.min,At.max[Wt]=gi.boundingBox.max,At.resolution[Wt]=gi.resolution,At.intensity[Wt]=gi.intensity,Wt++);for(const gi in At)At[gi].length=Wt;Yt.probesSH.value=At.textures,Yt.probesMin.value=At.min,Yt.probesMax.value=At.max,Yt.probesResolution.value=At.resolution,Yt.probesIntensity.value=At.intensity}ru.upload(I,zp(Ie),Yt,He)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ru.upload(I,zp(Ie),Yt,He),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&dt.setValue(I,"center",j.center),dt.setValue(I,"modelViewMatrix",j.modelViewMatrix),dt.setValue(I,"normalMatrix",j.normalMatrix),dt.setValue(I,"modelMatrix",j.matrixWorld),X.uniformsGroups!==void 0){const At=X.uniformsGroups;for(let Wt=0,gi=At.length;Wt<gi;Wt++){const Vp=At[Wt];Se.update(Vp,an),Se.bind(Vp,an)}}return an}function px(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function mx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,U,J){const X=Ue.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ue.get(A.texture).__webglTexture=U,Ue.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){const J=Ue.get(A);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,J=0){B=A,te=U,k=J;let X=null,j=!1,Me=!1;if(A){const Ee=Ue.get(A);if(Ee.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(I.FRAMEBUFFER,Ee.__webglFramebuffer),re.copy(A.viewport),le.copy(A.scissor),Pe=A.scissorTest,ve.viewport(re),ve.scissor(le),ve.setScissorTest(Pe),F=-1;return}else if(Ee.__webglFramebuffer===void 0)He.setupRenderTarget(A);else if(Ee.__hasExternalTextures)He.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const We=A.depthTexture;if(Ee.__boundDepthTexture!==We){if(We!==null&&Ue.has(We)&&(A.width!==We.image.width||A.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(A)}}const be=A.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Me=!0);const Ge=Ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[U])?X=Ge[U][J]:X=Ge[U],j=!0):A.samples>0&&He.useMultisampledRTT(A)===!1?X=Ue.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?X=Ge[J]:X=Ge,re.copy(A.viewport),le.copy(A.scissor),Pe=A.scissorTest}else re.copy(fe).multiplyScalar(ce).round(),le.copy(Oe).multiplyScalar(ce).round(),Pe=qe;if(J!==0&&(X=N),ve.bindFramebuffer(I.FRAMEBUFFER,X)&&ve.drawBuffers(A,X),ve.viewport(re),ve.scissor(le),ve.setScissorTest(Pe),j){const Ee=Ue.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ee.__webglTexture,J)}else if(Me){const Ee=U;for(let be=0;be<A.textures.length;be++){const Ge=Ue.get(A.textures[be]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+be,Ge.__webglTexture,J,Ee)}}else if(A!==null&&J!==0){const Ee=Ue.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ee.__webglTexture,J)}F=-1};function Gp(A){const U=Ue.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Ye.textureFormatReadable(A.format),U.__typeReadable=Ye.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,J,X,j,Me,Ne,Ee=0){if(!(A&&A.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(be=be[Ne]),Array.isArray(be)&&(be=be[0]),be){const Ge=ve.getBoundFramebuffer(I.READ_FRAMEBUFFER);ve.bindFramebuffer(I.READ_FRAMEBUFFER,be);try{const We=A.textures[Ee],ut=We.format,Fe=We.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ee);const st=Gp(We);if(st.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-X&&J>=0&&J<=A.height-j&&I.readPixels(U,J,X,j,ie.convert(ut),ie.convert(Fe),Me)}finally{ve.bindFramebuffer(I.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,U,J,X,j,Me,Ne,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(be=be[Ne]),Array.isArray(be)&&(be=be[0]),be)if(U>=0&&U<=A.width-X&&J>=0&&J<=A.height-j){const Ge=ve.getBoundFramebuffer(I.READ_FRAMEBUFFER);ve.bindFramebuffer(I.READ_FRAMEBUFFER,be);const We=A.textures[Ee],ut=We.format,Fe=We.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ee);const st=Gp(We);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ft=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ft),I.bufferData(I.PIXEL_PACK_BUFFER,Me.byteLength,I.STREAM_READ),I.readPixels(U,J,X,j,ie.convert(ut),ie.convert(Fe),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(I.READ_FRAMEBUFFER,Ge);const Tt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await fT(I,Tt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ft),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Me),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Ft),I.deleteSync(Tt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,J=0){const X=Math.pow(2,-J),j=Math.floor(A.image.width*X),Me=Math.floor(A.image.height*X),Ne=U!==null?U.x:0,Ee=U!==null?U.y:0;He.setTexture2D(A,0),ve.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,Ne,Ee,j,Me),ve.unbindTexture()},this.copyTextureToTexture=function(A,U,J=null,X=null,j=0,Me=0){let Ne,Ee,be,Ge,We,ut,Fe,st,Ft;const Tt=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(J!==null)Ne=J.max.x-J.min.x,Ee=J.max.y-J.min.y,be=J.isBox3?J.max.z-J.min.z:1,Ge=J.min.x,We=J.min.y,ut=J.isBox3?J.min.z:0;else{const dt=Math.pow(2,-j);Ne=Math.floor(A.width*dt),Ee=Math.floor(A.height*dt),A.isDataArrayTexture?be=Tt.depth:A.isData3DTexture?be=Math.floor(Tt.depth*dt):be=1,Ge=0,We=0,ut=0}X!==null?(Fe=X.x,st=X.y,Ft=X.z):(Fe=0,st=0,Ft=0);const Mt=ie.convert(U.format),sn=ie.convert(U.type);let Ie;U.isData3DTexture?(He.setTexture3D(U,0),Ie=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(He.setTexture2DArray(U,0),Ie=I.TEXTURE_2D_ARRAY):(He.setTexture2D(U,0),Ie=I.TEXTURE_2D),ve.activeTexture(I.TEXTURE0),ve.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),ve.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ve.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const pn=ve.getParameter(I.UNPACK_ROW_LENGTH),mt=ve.getParameter(I.UNPACK_IMAGE_HEIGHT),Hr=ve.getParameter(I.UNPACK_SKIP_PIXELS),an=ve.getParameter(I.UNPACK_SKIP_ROWS),Go=ve.getParameter(I.UNPACK_SKIP_IMAGES);ve.pixelStorei(I.UNPACK_ROW_LENGTH,Tt.width),ve.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Tt.height),ve.pixelStorei(I.UNPACK_SKIP_PIXELS,Ge),ve.pixelStorei(I.UNPACK_SKIP_ROWS,We),ve.pixelStorei(I.UNPACK_SKIP_IMAGES,ut);const rr=A.isDataArrayTexture||A.isData3DTexture,Gr=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){const dt=Ue.get(A),Yt=Ue.get(U),$n=Ue.get(dt.__renderTarget),At=Ue.get(Yt.__renderTarget);ve.bindFramebuffer(I.READ_FRAMEBUFFER,$n.__webglFramebuffer),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Wt=0;Wt<be;Wt++)rr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,j,ut+Wt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ue.get(U).__webglTexture,Me,Ft+Wt)),I.blitFramebuffer(Ge,We,Ge+Ne,We+Ee,Fe,st,Fe+Ne,st+Ee,I.DEPTH_BUFFER_BIT,I.NEAREST);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||Ue.has(A)){const dt=Ue.get(A),Yt=Ue.get(U);ve.bindFramebuffer(I.READ_FRAMEBUFFER,W),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,V);for(let $n=0;$n<be;$n++)rr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.__webglTexture,j,ut+$n):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,dt.__webglTexture,j),Gr?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,Me,Ft+$n):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yt.__webglTexture,Me),j!==0?I.blitFramebuffer(Ge,We,Ge+Ne,We+Ee,Fe,st,Fe+Ne,st+Ee,I.COLOR_BUFFER_BIT,I.NEAREST):Gr?I.copyTexSubImage3D(Ie,Me,Fe,st,Ft+$n,Ge,We,Ne,Ee):I.copyTexSubImage2D(Ie,Me,Fe,st,Ge,We,Ne,Ee);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Gr?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Ie,Me,Fe,st,Ft,Ne,Ee,be,Mt,sn,Tt.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Ie,Me,Fe,st,Ft,Tt.width,Tt.height,be,Mt,Tt.data):I.texSubImage3D(Ie,Me,Fe,st,Ft,Ne,Ee,be,Mt,sn,Tt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Me,Fe,st,Ne,Ee,Mt,sn,Tt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Me,Fe,st,Tt.width,Tt.height,Mt,Tt.data):I.texSubImage2D(I.TEXTURE_2D,Me,Fe,st,Ne,Ee,Mt,sn,Tt);ve.pixelStorei(I.UNPACK_ROW_LENGTH,pn),ve.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt),ve.pixelStorei(I.UNPACK_SKIP_PIXELS,Hr),ve.pixelStorei(I.UNPACK_SKIP_ROWS,an),ve.pixelStorei(I.UNPACK_SKIP_IMAGES,Go),Me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&I.generateMipmap(Ie),ve.unbindTexture()},this.initRenderTarget=function(A){Ue.get(A).__webglFramebuffer===void 0&&He.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?He.setTextureCube(A,0):A.isData3DTexture?He.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?He.setTexture2DArray(A,0):He.setTexture2D(A,0),ve.unbindTexture()},this.resetState=function(){te=0,k=0,B=null,ve.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const XC=new Float64Array(1);new Int32Array(XC.buffer);function R0(n,e){if(e===QE)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ih||e===Ay){let t=n.getIndex();if(t===null){const s=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,r=[];if(e===ih)for(let s=1;s<=i;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function jC(n){const e=new Map,t=new Map,i=n.clone();return ax(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;const s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function ax(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)ax(n.children[i],e.children[i],t)}class KC extends va{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new JC(t)}),this.register(function(t){return new QC(t)}),this.register(function(t){return new e2(t)}),this.register(function(t){return new u2(t)}),this.register(function(t){return new c2(t)}),this.register(function(t){return new f2(t)}),this.register(function(t){return new n2(t)}),this.register(function(t){return new i2(t)}),this.register(function(t){return new r2(t)}),this.register(function(t){return new s2(t)}),this.register(function(t){return new ZC(t)}),this.register(function(t){return new a2(t)}),this.register(function(t){return new t2(t)}),this.register(function(t){return new l2(t)}),this.register(function(t){return new o2(t)}),this.register(function(t){return new YC(t)}),this.register(function(t){return new C0(t,it.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new C0(t,it.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new d2(t)})}load(e,t,i,r){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const u=ao.extractUrlBase(e);a=ao.resolveURL(u,this.path)}else a=ao.extractUrlBase(e);this.manager.itemStart(e);const o=function(u){r?r(u):console.error(u),s.manager.itemError(e),s.manager.itemEnd(e)},l=new jy(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(u){try{s.parse(u,a,function(c){t(c),s.manager.itemEnd(e)},o)}catch(c){o(c)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ox){try{a[it.KHR_BINARY_GLTF]=new h2(e)}catch(d){r&&r(d);return}s=JSON.parse(a[it.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const u=new A2(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const d=this.pluginCallbacks[c](u);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let c=0;c<s.extensionsUsed.length;++c){const d=s.extensionsUsed[c],f=s.extensionsRequired||[];switch(d){case it.KHR_MATERIALS_UNLIT:a[d]=new $C;break;case it.KHR_DRACO_MESH_COMPRESSION:a[d]=new p2(s,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:a[d]=new m2;break;case it.KHR_MESH_QUANTIZATION:a[d]=new g2;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}u.setExtensions(a),u.setPlugins(o),u.parse(i,r)}parseAsync(e,t){const i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}}function qC(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Dt(n,e,t){const i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class YC{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let r=t.cache.get(i);if(r)return r;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let u;const c=new je(16777215);l.color!==void 0&&c.setRGB(l.color[0],l.color[1],l.color[2],On);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":u=new ah(c),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Dw(c),u.distance=d;break;case"spot":u=new Nw(c),u.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,u.angle=l.spot.outerConeAngle,u.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return u.position.set(0,0,0),Mi(u,l),l.intensity!==void 0&&(u.intensity=l.intensity),u.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(u),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class $C{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Gs}extendParams(e,t,i){const r=[];e.color=new je(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],On),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,Zt))}return Promise.all(r)}}class ZC{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Dt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class JC{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(s,s)}return Promise.all(r)}}class QC{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}}class e2{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const i=Dt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class t2{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}}class n2{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];if(t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],On)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Zt)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}}class i2{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}}class r2{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const s=i.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(s[0],s[1],s[2],On),Promise.all(r)}}class s2{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const i=Dt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class a2{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const s=i.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(s[0],s[1],s[2],On),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Zt)),Promise.all(r)}}class o2{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}}class l2{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const i=Dt(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}}class u2{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class c2{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let l=i.textureLoader;if(o.uri){const u=i.options.manager.getHandler(o.uri);u!==null&&(l=u)}return i.loadTextureImage(e,a.source,l)}}class f2{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let l=i.textureLoader;if(o.uri){const u=i.options.manager.getHandler(o.uri);u!==null&&(l=u)}return i.loadTextureImage(e,a.source,l)}}class C0{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=r.byteOffset||0,u=r.byteLength||0,c=r.count,d=r.byteStride,f=new Uint8Array(o,l,u);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(c,d,f,r.mode,r.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(c*d);return a.decodeGltfBuffer(new Uint8Array(p),c,d,f,r.mode,r.filter),p})})}else return null}}class d2{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const u of r.primitives)if(u.mode!==Hn.TRIANGLES&&u.mode!==Hn.TRIANGLE_STRIP&&u.mode!==Hn.TRIANGLE_FAN&&u.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const u in a)o.push(this.parser.getDependency("accessor",a[u]).then(c=>(l[u]=c,l[u])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(u=>{const c=u.pop(),d=c.isGroup?c.children:[c],f=u[0].count,p=[];for(const m of d){const y=new nt,g=new G,h=new bn,v=new G(1,1,1),x=new tw(m.geometry,m.material,f);for(let T=0;T<f;T++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&h.fromBufferAttribute(l.ROTATION,T),l.SCALE&&v.fromBufferAttribute(l.SCALE,T),x.setMatrixAt(T,y.compose(g,h,v));let S=null;for(const T in l)if(T==="_COLOR_0"){const w=l[T];x.instanceColor=new Fu(w.array,w.itemSize,w.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(S===null){const _=x.geometry;S=new hi,S.name=_.name;for(const M in _.attributes)S.setAttribute(M,_.attributes[M]);for(const M in _.morphAttributes)S.morphAttributes[M]=_.morphAttributes[M];_.index!==null&&S.setIndex(_.index),S.morphTargetsRelative=_.morphTargetsRelative;for(const M of _.groups)S.addGroup(M.start,M.count,M.materialIndex);_.boundingBox!==null&&(S.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(S.boundingSphere=_.boundingSphere.clone()),S.drawRange.start=_.drawRange.start,S.drawRange.count=_.drawRange.count,S.userData=Object.assign({},_.userData),x.geometry=S}const w=l[T];S.setAttribute(T,new Fu(w.array,w.itemSize,w.normalized))}Vt.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),p.push(x)}return c.isGroup?(c.clear(),c.add(...p),c):p[0]}))}}const ox="glTF",za=12,L0={JSON:1313821514,BIN:5130562};class h2{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,za),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ox)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-za,s=new DataView(e,za);let a=0;for(;a<r;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===L0.JSON){const u=new Uint8Array(e,za+a,o);this.content=i.decode(u)}else if(l===L0.BIN){const u=za+a;this.body=e.slice(u,u+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class p2{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},u={};for(const c in a){const d=lh[c]||c.toLowerCase();o[d]=a[c]}for(const c in e.attributes){const d=lh[c]||c.toLowerCase();if(a[c]!==void 0){const f=i.accessors[e.attributes[c]],p=Js[f.componentType];u[d]=p.name,l[d]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(c){return new Promise(function(d,f){r.decodeDracoFile(c,function(p){for(const m in p.attributes){const y=p.attributes[m],g=l[m];g!==void 0&&(y.normalized=g)}d(p)},o,u,On,f)})})}}class m2{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class g2{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class lx extends ma{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,u=o*3,c=r-t,d=(i-t)/c,f=d*d,p=f*d,m=e*u,y=m-u,g=-2*p+3*f,h=p-f,v=1-g,x=h-f+d;for(let S=0;S!==o;S++){const T=a[y+S+o],w=a[y+S+l]*c,_=a[m+S+o],M=a[m+S]*c;s[S]=v*T+x*w+g*_+h*M}return s}}const _2=new bn;class v2 extends lx{interpolate_(e,t,i,r){const s=super.interpolate_(e,t,i,r);return _2.fromArray(s).normalize().toArray(s),s}}const Hn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},P0={9728:Ct,9729:tn,9984:Ql,9985:yy,9986:Ad,9987:Ur},N0={33071:Ai,33648:Lu,10497:oa},xf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},y2={CUBICSPLINE:void 0,LINEAR:Ro,STEP:bo},Sf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function x2(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ep({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ir})),n.DefaultMaterial}function qr(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Mi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function S2(n,e,t){let i=!1,r=!1,s=!1;for(let u=0,c=e.length;u<c;u++){const d=e[u];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);const a=[],o=[],l=[];for(let u=0,c=e.length;u<c;u++){const d=e[u];if(i){const f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;a.push(f)}if(r){const f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;o.push(f)}if(s){const f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(u){const c=u[0],d=u[1],f=u[2];return i&&(n.morphAttributes.position=c),r&&(n.morphAttributes.normal=d),s&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function M2(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function E2(n){let e;const t=n.extensions&&n.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Mf(t.attributes):e=n.indices+":"+Mf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Mf(n.targets[i]);return e}function Mf(n){let e="";const t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function uh(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function T2(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const w2=new nt;class A2{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qC,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&a<98?(this.textureLoader=new Cw(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Fw(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jy(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return qr(s,o,r),Mi(o,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const r=i.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[u,c]of a.children.entries())s(c,o.children[u])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=e(t[i]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,a){i.load(ao.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){const t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const a=xf[r.type],o=Js[r.componentType],l=r.normalized===!0,u=new o(r.count*a);return Promise.resolve(new jn(u,a,l))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=xf[r.type],u=Js[r.componentType],c=u.BYTES_PER_ELEMENT,d=c*l,f=r.byteOffset||0,p=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0;let y,g;if(p&&p!==d){const h=Math.floor(f/p),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+h+":"+r.count;let x=t.cache.get(v);x||(y=new u(o,h*p,r.count*p/c),x=new KT(y,p/c),t.cache.add(v,x)),g=new vp(x,l,f%p/c,m)}else o===null?y=new u(r.count*l):y=new u(o,f,r.count*l),g=new jn(y,l,m);if(r.sparse!==void 0){const h=xf.SCALAR,v=Js[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,S=r.sparse.values.byteOffset||0,T=new v(a[1],x,r.sparse.count*h),w=new u(a[2],S,r.sparse.count*l);o!==null&&(g=new jn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,M=T.length;_<M;_++){const P=T[_];if(g.setX(P,w[_*l]),l>=2&&g.setY(P,w[_*l+1]),l>=3&&g.setZ(P,w[_*l+2]),l>=4&&g.setW(P,w[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){const r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const u=this.loadImageSource(t,i).then(function(c){c.flipY=!1,c.name=a.name||o.name||"",c.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(c.name=o.uri);const f=(s.samplers||{})[a.sampler]||{};return c.magFilter=P0[f.magFilter]||tn,c.minFilter=P0[f.minFilter]||Ur,c.wrapS=N0[f.wrapS]||oa,c.wrapT=N0[f.wrapT]||oa,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==Ct&&c.minFilter!==tn,r.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[l]=u,u}loadImageSource(e,t){const i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=r.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",u=!1,c;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,m){t.parse(f,p,m)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(f){u=!0;const p=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");c=Promise.resolve(l).then(function(f){return new Promise(function(p,m){let y=p;t.isImageBitmapLoader===!0&&(y=function(g){const h=new Qt(g);h.needsUpdate=!0,p(h)}),t.load(ao.resolveURL(f,s.path),y,void 0,m)})})}const d=c.then(function(f){return u===!0&&o.revokeObjectURL(l),Mi(f,a),f.userData.mimeType=a.mimeType||T2(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=d,d}assignTexture(e,t,i,r){const s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[it.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new By,Li.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new ky,Li.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(r||s||a){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Ep}loadMaterial(e){const t=this,i=this.json,r=this.extensions,s=i.materials[e];let a;const o={},l=s.extensions||{},u=[];if(l[it.KHR_MATERIALS_UNLIT]){const d=r[it.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),u.push(d.extendParams(o,s,t))}else{const d=s.pbrMetallicRoughness||{};if(o.color=new je(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],On),o.opacity=f[3]}d.baseColorTexture!==void 0&&u.push(t.assignTexture(o,"map",d.baseColorTexture,Zt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),u.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=wi);const c=s.alphaMode||Sf.OPAQUE;if(c===Sf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,c===Sf.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Gs&&(u.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new tt(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==Gs&&(u.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Gs){const d=s.emissiveFactor;o.emissive=new je().setRGB(d[0],d[1],d[2],On)}return s.emissiveTexture!==void 0&&a!==Gs&&u.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Zt)),Promise.all(u).then(function(){const d=new a(o);return s.name&&(d.name=s.name),Mi(d,s),t.associations.set(d,{materials:e}),s.extensions&&qr(r,d,s),d})}createUniqueName(e){const t=xt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){const i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){const t=this,i=this.extensions,r=this.primitiveCache;function s(o){return i[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return I0(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const u=e[o],c=E2(u),d=r[c];if(d)a.push(d.promise);else{let f;u.extensions&&u.extensions[it.KHR_DRACO_MESH_COMPRESSION]?f=s(u):f=I0(new hi,u,t),u.mode===Hn.TRIANGLE_STRIP?f=f.then(p=>R0(p,Ay)):u.mode===Hn.TRIANGLE_FAN&&(f=f.then(p=>R0(p,ih))),r[c]={primitive:u,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,r=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,u=a.length;l<u;l++){const c=a[l].material===void 0?x2(this.cache):this.getDependency("material",a[l].material);o.push(c)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const u=l.slice(0,l.length-1),c=l[l.length-1],d=[];for(let p=0,m=c.length;p<m;p++){const y=c[p],g=a[p];let h;const v=u[p];if(g.mode===Hn.TRIANGLES||g.mode===Hn.TRIANGLE_STRIP||g.mode===Hn.TRIANGLE_FAN||g.mode===void 0){const x=s.isSkinnedMesh===!0,S=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");x&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),h=x&&S?new JT(y,v):new di(y,v),h.isSkinnedMesh===!0&&h.normalizeSkinWeights()}else if(g.mode===Hn.LINES)h=new iw(y,v);else if(g.mode===Hn.LINE_STRIP)h=new Mp(y,v);else if(g.mode===Hn.LINE_LOOP)h=new rw(y,v);else if(g.mode===Hn.POINTS)h=new sw(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(h.geometry.morphAttributes).length>0&&M2(h,s),h.name=t.createUniqueName(s.name||"mesh_"+e),Mi(h,s),g.extensions&&qr(r,h,g),t.assignFinalMaterial(h),d.push(h)}for(let p=0,m=d.length;p<m;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&qr(r,d[0],s),d[0];const f=new Ki;s.extensions&&qr(r,f,s),t.associations.set(f,{meshes:e});for(let p=0,m=d.length;p<m;p++)f.add(d[p]);return f})}loadCamera(e){let t;const i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Pn(RT.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new cc(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Mi(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const s=r.pop(),a=r,o=[],l=[];for(let u=0,c=a.length;u<c;u++){const d=a[u];if(d){o.push(d);const f=new nt;s!==null&&f.fromArray(s.array,u*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new xp(o,l)})}loadAnimation(e){const t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],u=[],c=[];for(let d=0,f=r.channels.length;d<f;d++){const p=r.channels[d],m=r.samplers[p.sampler],y=p.target,g=y.node,h=r.parameters!==void 0?r.parameters[m.input]:m.input,v=r.parameters!==void 0?r.parameters[m.output]:m.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",h)),l.push(this.getDependency("accessor",v)),u.push(m),c.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(u),Promise.all(c)]).then(function(d){const f=d[0],p=d[1],m=d[2],y=d[3],g=d[4],h=[];for(let x=0,S=f.length;x<S;x++){const T=f[x],w=p[x],_=m[x],M=y[x],P=g[x];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const b=i._createAnimationTracks(T,w,_,M,P);if(b)for(let D=0;D<b.length;D++)h.push(b[D])}const v=new Mw(s,void 0,h);return Mi(v,r),v})}createNodeMesh(e){const t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){const a=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,u=r.weights.length;l<u;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){const t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=r.children||[];for(let u=0,c=o.length;u<c;u++)a.push(i.getDependency("node",o[u]));const l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(u){const c=u[0],d=u[1],f=u[2];f!==null&&c.traverse(function(p){p.isSkinnedMesh&&p.bind(f,w2)});for(let p=0,m=d.length;p<m;p++)c.add(d[p]);if(c.userData.pivot!==void 0&&d.length>0){const p=c.userData.pivot,m=d[0];c.pivot=new G().fromArray(p),c.position.x-=p[0],c.position.y-=p[1],c.position.z-=p[2],m.position.set(0,0,0),delete c.userData.pivot}return c})}_loadNodeShallow(e){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(u){return r._getNodeRef(r.cameraCache,s.camera,u)})),r._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(e)}).forEach(function(u){o.push(u)}),this.nodeCache[e]=Promise.all(o).then(function(u){let c;if(s.isBone===!0?c=new Oy:u.length>1?c=new Ki:u.length===1?c=u[0]:c=new Vt,c!==u[0])for(let d=0,f=u.length;d<f;d++)c.add(u[d]);if(s.name&&(c.userData.name=s.name,c.name=a),Mi(c,s),s.extensions&&qr(i,c,s),s.matrix!==void 0){const d=new nt;d.fromArray(s.matrix),c.applyMatrix4(d)}else s.translation!==void 0&&c.position.fromArray(s.translation),s.rotation!==void 0&&c.quaternion.fromArray(s.rotation),s.scale!==void 0&&c.scale.fromArray(s.scale);if(!r.associations.has(c))r.associations.set(c,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const d=r.associations.get(c);r.associations.set(c,{...d})}return r.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],r=this,s=new Ki;i.name&&(s.name=r.createUniqueName(i.name)),Mi(s,i),i.extensions&&qr(t,s,i);const a=i.nodes||[],o=[];for(let l=0,u=a.length;l<u;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let c=0,d=l.length;c<d;c++){const f=l[c];f.parent!==null?s.add(jC(f)):s.add(f)}const u=c=>{const d=new Map;for(const[f,p]of r.associations)(f instanceof Li||f instanceof Qt)&&d.set(f,p);return c.traverse(f=>{const p=r.associations.get(f);p!=null&&d.set(f,p)}),d};return r.associations=u(s),s})}_createAnimationTracks(e,t,i,r,s){const a=[],o=e.name?e.name:e.uuid,l=[];function u(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}fr[s.path]===fr.weights?(u(e),e.isGroup&&e.children.forEach(u)):l.push(o);let c;switch(fr[s.path]){case fr.weights:c=No;break;case fr.rotation:c=Io;break;case fr.translation:case fr.scale:c=Bu;break;default:switch(i.itemSize){case 1:c=No;break;case 2:case 3:default:c=Bu;break}break}const d=r.interpolation!==void 0?y2[r.interpolation]:Ro,f=this._getArrayFromAccessor(i);for(let p=0,m=l.length;p<m;p++){const y=new c(l[p]+"."+fr[s.path],t.array,f,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=uh(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const r=this instanceof Io?v2:lx;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function b2(n,e,t){const i=e.attributes,r=new Di;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,u=o.max;if(l!==void 0&&u!==void 0){if(r.set(new G(l[0],l[1],l[2]),new G(u[0],u[1],u[2])),o.normalized){const c=uh(Js[o.componentType]);r.min.multiplyScalar(c),r.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new G,l=new G;for(let u=0,c=s.length;u<c;u++){const d=s[u];if(d.POSITION!==void 0){const f=t.json.accessors[d.POSITION],p=f.min,m=f.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),f.normalized){const y=uh(Js[f.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;const a=new Ui;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=a}function I0(n,e,t){const i=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(const a in i){const o=lh[a]||a.toLowerCase();o in n.attributes||r.push(s(i[a],o))}if(e.indices!==void 0&&!n.index){const a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(a)}return ot.workingColorSpace!==On&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Mi(n,e),b2(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?S2(n,e.targets,t):n})}const R2={street:"Street_Champion_Rigged.glb",monsoon:"Monsoon_Rival_Rigged.glb"},D0={spine:"spine_01",head:"Head",upperarm_L:"upperarm_r",upperarm_R:"upperarm_l",forearm_L:"lowerarm_r",forearm_R:"lowerarm_l",thigh_L:"thigh_r",thigh_R:"thigh_l",shin_L:"calf_r",shin_R:"calf_l",hand_L:"hand_r",hand_R:"hand_l",foot_L:"foot_r",foot_R:"foot_l"},C2={spine:"spine_02",upperarm_L:"lowerarm_r",upperarm_R:"lowerarm_l",forearm_L:"hand_r",forearm_R:"hand_l",thigh_L:"calf_r",thigh_R:"calf_l",shin_L:"foot_r",shin_R:"foot_l",hand_L:"middle_01_r",hand_R:"middle_01_l",foot_L:"ball_r",foot_R:"ball_l"},L2=new KC,P2=new G(1,0,0),N2=new G(0,1,0),I2=new G(0,0,1),U0=new bn,F0=new bn;class D2{constructor(){this.models={},this.frames={},this.disposed=!1;try{this.renderer=new WC({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(1),this.renderer.setSize(320,384,!1),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=Zt,this.renderer.toneMapping=ap,this.renderer.toneMappingExposure=1.2,this.scene=new GT,this.camera=new cc(-.98,.98,1.19,-1.19,.1,20),this.camera.position.set(0,1.02,5),this.camera.lookAt(0,1.02,0),this.scene.add(new Lw(15662068,5857642,2));const e=new ah(16772051,2.1);e.position.set(3,5,4),this.scene.add(e);const t=new ah(9033949,1.5);t.position.set(-3,2,-4),this.scene.add(t);for(const[i,r]of Object.entries(R2))this.load(i,r)}catch(e){console.warn("Optional 3D preview disabled",e)}}load(e,t){L2.load("./characters/"+t,i=>{var m,y,g;if(this.disposed){i.scene.traverse(h=>{var v;(v=h.geometry)==null||v.dispose()});return}const r=i.scene;r.updateMatrixWorld(!0);const s={};r.traverse(h=>{h.isBone&&(s[h.name]={bone:h,rest:h.quaternion.clone()})});const a={};for(const[h,v]of Object.entries(D0)){const x=s[v];if(!x)continue;const S=(m=s[C2[h]])==null?void 0:m.bone,T=(S==null?void 0:S.parent)===x.bone?S.position.clone().normalize():new G(0,1,0);x.localAxis=T,x.restDir=T.clone().applyQuaternion(x.rest).normalize(),a[h]=x}if(Object.keys(a).length!==Object.keys(D0).length){console.warn("Missing pose rig channels",e);return}const o=new Di().setFromObject(r,!0),l=o.getSize(new G),u=o.getCenter(new G),c=new Ki;c.add(r),r.position.x-=u.x,r.position.y-=o.min.y,r.position.z-=u.z,c.scale.setScalar(1.9/Math.max(.01,l.y));const d=new Ki;d.add(c),d.visible=!1,this.scene.add(d),r.traverse(h=>{h.isSkinnedMesh&&(h.frustumCulled=!1)}),d.updateWorldMatrix(!0,!0);const f={L:(y=s.ball_r)==null?void 0:y.bone,R:(g=s.ball_l)==null?void 0:g.bone},p=Math.min(...Object.values(f).filter(Boolean).map(h=>h.getWorldPosition(new G).y));this.models[e]={key:e,outer:d,bones:a,allBones:s,footBones:f,floorY:p}},void 0,i=>console.warn("Character load fallback",e,i))}setBone(e,t,i=0,r=0,s=0){const a=e[t];a&&(U0.setFromAxisAngle(P2,i),F0.setFromAxisAngle(I2,r),a.bone.quaternion.copy(a.rest).multiply(U0).multiply(F0).multiply(new bn().setFromAxisAngle(N2,s)))}setDirection(e,t,i,r=!1,s=1){const a=e.bones[t];if(!a)return!1;const o=new G(...i);r||o.applyQuaternion(e.outer.quaternion);const l=a.bone.parent;l.updateWorldMatrix(!0,!1),o.applyQuaternion(l.getWorldQuaternion(new bn).invert()).normalize();const u=new bn().setFromUnitVectors(a.restDir,o).multiply(a.rest);if(r){a.lastPose||(a.lastPose=a.bone.quaternion.clone());const c=a.lastPose.angleTo(u);a.lastPose.slerp(u,c>.4?.88:.7),a.bone.quaternion.copy(a.lastPose)}else a.bone.quaternion.copy(u);return!0}mirrorPose(e,t){const i=performance.now(),{resolved:r,next:s}=yE(t,e.heldDirections||{},i);e.heldDirections=s;let a=!1;for(const[o,l]of Object.entries(e.bones))r[o]?a=this.setDirection(e,o,r[o],!0)||a:l.lastPose&&(l.lastPose.slerp(l.bone.quaternion,.3),l.bone.quaternion.copy(l.lastPose));if(t!=null&&t.nose&&(t.nose.visibility??1)>=.55){const o=l=>Math.max(-.6,Math.min(.6,Number.isFinite(l)?l:0));this.setBone(e.bones,"head",o(t.headNod),o(-t.headTilt),o(-t.headTurn))}return a}groundPose(e,t){if(!Number.isFinite(e.floorY))return;const i=ct(t==null?void 0:t.lAnkle),r=ct(t==null?void 0:t.rAnkle);e.outer.updateWorldMatrix(!0,!0);const s=i||r?[i&&e.footBones.L,r&&e.footBones.R].filter(Boolean):Object.values(e.footBones).filter(Boolean);if(!s.length)return;const a=Math.min(...s.map(l=>l.getWorldPosition(new G).y)),o=Math.max(-.24,Math.min(.24,e.floorY-a));e.floorOffset=(e.floorOffset||0)+(o-(e.floorOffset||0))*.45,e.outer.position.y+=e.floorOffset}pose(e,t){var d,f;const i=e.bones,r=t.aTime||0,s=t.state,a=!!t.pose||!!e.orientation;for(const{bone:p,rest:m}of Object.values(e.allBones))p.quaternion.copy(m);const o=Math.sin(((d=t.footwork)==null?void 0:d.phase)||0),l=((f=t.footwork)==null?void 0:f.amount)||0,u=s==="attack"?t.attackMove==="kick"?Math.sin(Math.min(1,r/.44)*Math.PI):rp(r):s==="special"?Math.sin(Math.min(1,r/.62)*Math.PI):0;e.outer.position.set(0,l>.04?Math.abs(o)*.043*l:Math.sin(r*3)*.012,0),e.outer.rotation.set(0,t.facing*.36,s==="hurt"?-.08*t.facing:s==="knockdown"?-.5*t.facing:0),e.outer.rotation.y+=u*.3*t.facing,e.outer.scale.setScalar(1),!a&&s==="attack"&&(e.outer.rotation.z=-u*.11*t.facing,e.outer.position.x=u*.085*t.facing);const c=(p,m)=>this.setDirection(e,p,m);if(c("spine",[0,1,.035]),c("upperarm_L",[-.32,-.92,.23]),c("upperarm_R",[.32,-.92,.23]),c("forearm_L",[-.18,-.64,.57]),c("forearm_R",[.18,-.64,.57]),!a&&["idle","walk","attack","block"].includes(s)&&(c("upperarm_L",[-.33,-.49,.78]),c("upperarm_R",[.33,-.49,.78]),c("forearm_L",[.24,.86,.3]),c("forearm_R",[-.24,.86,.3]),c("thigh_L",[-.12,-1,.14]),c("thigh_R",[.12,-1,-.18]),c("shin_L",[.08,-1,-.18]),c("shin_R",[-.08,-1,.15])),!["dead","victory","knockdown"].includes(s))for(const[p,m]of Object.entries(ag(t)))c(p,m);if(!a||["dead","victory"].includes(s))if(s==="walk")c("upperarm_L",[-.33,-.49,.78]),c("upperarm_R",[.33,-.49,.78]),c("forearm_L",[.24,.86,.3]),c("forearm_R",[-.24,.86,.3]);else if(s==="attack"&&t.attackMove==="kick"){const p=t.attackSide||(t.facing===1?"R":"L"),m=p==="R"?1:-1,y=p==="L"?"R":"L",{chamber:g,extension:h}=bE(r);c("spine",[-t.facing*g*.19,1,.04]),c("thigh_"+p,[m*(.12+g*.85+h*.42),-1+g*.83+h*.14,.18]),c("shin_"+p,[m*(-g*.55+h*1.55),-1+h*.91,g*.28]),c("foot_"+p,[m*.92,-.14,.18]),c("thigh_"+y,[-m*.18,-1,.13]),c("shin_"+y,[m*.07,-1,-.1]),c("upperarm_"+p,[m*.3,-.44,.79]),c("forearm_"+p,[-m*.23,.88,.27]),c("upperarm_"+y,[-m*.38,-.43,.72]),c("forearm_"+y,[m*.3,.84,.25])}else if(s==="attack"||s==="special"){const p=t.attackSide||(t.facing===1?"R":"L"),m=p==="R"?1:-1,y=p==="L"?"R":"L",g=Math.max(0,u),h=Math.max(0,-u);c("spine",[t.facing*u*.22,1,.035]),c("upperarm_"+p,[m*(.25+g*.9-h*.5),-.49+g*.4,.72-g*.44]),c("forearm_"+p,[m*(-.24+g*1.24),.86-g*.79,.3+h*.2-g*.22]),c("upperarm_"+y,[-m*.3,-.45,.8]),c("forearm_"+y,[m*.28,.86,.3]),c("thigh_"+p,[m*.3,-1,.12]),c("shin_"+p,[-m*.16,-1,-.12])}else s==="hurt"||s==="knockdown"?(c("spine",[-t.facing*.28,1,-.18]),c("upperarm_L",[-.65,-.35,-.25]),c("upperarm_R",[.65,-.35,-.25])):s==="block"?(c("upperarm_L",[-.25,-.42,.85]),c("upperarm_R",[.25,-.42,.85]),c("forearm_L",[.28,.88,.25]),c("forearm_R",[-.28,.88,.25])):s==="victory"?(c("upperarm_L",[-.56,.8,0]),c("upperarm_R",[.56,.8,0]),c("forearm_L",[-.12,.95,0]),c("forearm_R",[.12,.95,0]),e.outer.position.y+=Math.max(0,Math.sin(r*4))*.08):s==="dead"&&(e.outer.rotation.z=-1.1*t.facing);if(t.pose&&!["dead","victory"].includes(s)){const p=ME(t.pose),m=e.orientation||(e.orientation={yaw:0,roll:0,pitch:0});e.lossFrames=0;for(const y of["yaw","roll","pitch"])m[y]+=(p[y]-m[y])*.32;if(e.outer.rotation.set(m.pitch,m.yaw,m.roll),e.outer.position.y=ct(t.pose.lAnkle)||ct(t.pose.rAnkle)?0:Math.abs(o)*.035*l-Math.max(0,Math.min(.15,(t.pose.torsoY||0)*.2)),!["dead","victory","knockdown"].includes(s))for(const[y,g]of Object.entries(ag(t)))c(y,g);this.mirrorPose(e,t.pose),this.groundPose(e,t.pose);return}if(e.orientation&&!["dead","victory"].includes(s)){const p=e.orientation;for(const m of["yaw","roll","pitch"])p[m]*=.58;if(e.outer.rotation.set(p.pitch,p.yaw,p.roll),e.floorOffset=(e.floorOffset||0)*.58,e.outer.position.y+=e.floorOffset,e.heldDirections={},this.mirrorPose(e,null),e.lossFrames=(e.lossFrames||0)+1,e.lossFrames<12)return}e.orientation=null,e.heldDirections={};for(const p of Object.values(i))p.lastPose=null;["dead","victory","knockdown"].includes(s)?e.floorOffset=0:this.groundPose(e,null)}draw(e,t,i){const r=this.models[i];if(!this.renderer||!r)return!1;const s=t.invTimer>0&&Math.floor(Date.now()/65)%2===0;try{for(const c of Object.values(this.models))c.outer.visible=!1;r.outer.visible=!0,this.pose(r,t);let a=this.frames[i];if(!a){const c=document.createElement("canvas");c.width=320,c.height=384,a=this.frames[i]={canvas:c,at:-1/0}}const o=performance.now();if(o-a.at>(t.pose?30:41)||a.state!==t.state||a.facing!==t.facing){this.renderer.render(this.scene,this.camera);const c=a.canvas.getContext("2d");c.clearRect(0,0,320,384),c.drawImage(this.renderer.domElement,0,0),a.at=o,a.state=t.state,a.facing=t.facing}const l=t.H*1.48,u=l*320/384;return e.save(),s&&(e.globalAlpha=.68),e.fillStyle="rgba(0,0,0,.25)",e.beginPath(),e.ellipse(t.x,t.y+3,40*t.scale,7*t.scale,0,0,Math.PI*2),e.fill(),e.drawImage(a.canvas,t.x-u/2,t.y-l*.92,u,l),e.restore(),!0}catch(a){return console.warn("3D draw fallback",a),!1}}dispose(){var e;this.disposed=!0;for(const{outer:t}of Object.values(this.models))t.traverse(i=>{var r;if((r=i.geometry)==null||r.dispose(),i.material)for(const s of Array.isArray(i.material)?i.material:[i.material]){for(const a of Object.values(s))a!=null&&a.isTexture&&a.dispose();s.dispose()}});(e=this.renderer)==null||e.dispose()}}function Et(n,e,t,i,r,s,a){a&&(n.fillStyle=a),n.beginPath(),n.moveTo(e+s,t),n.lineTo(e+i-s,t),n.arcTo(e+i,t,e+i,t+s,s),n.lineTo(e+i,t+r-s),n.arcTo(e+i,t+r,e+i-s,t+r,s),n.lineTo(e+s,t+r),n.arcTo(e,t+r,e,t+r-s,s),n.lineTo(e,t+s),n.arcTo(e,t,e+s,t,s),n.closePath(),n.fill()}class U2{constructor(){this.particles=[]}spawn(e,t,i,r,s={}){for(let a=0;a<i;a++){const o=Math.random()*Math.PI*2,l=(s.spd||5)*(.5+Math.random());this.particles.push({x:e,y:t,vx:Math.cos(o)*l+(s.vx||0),vy:Math.sin(o)*l+(s.vy||-2),life:1,decay:.022+Math.random()*.03,r:(s.r||4)*(.5+Math.random()),color:r})}}tick(e,t,i,r){e.clearRect(0,0,t,i);for(let s=this.particles.length-1;s>=0;s--){const a=this.particles[s];if(a.x+=a.vx*r*60,a.y+=a.vy*r*60,a.vy+=.15*r*60,a.life-=a.decay*r*60,a.life<=0){this.particles.splice(s,1);continue}e.save(),e.globalAlpha=a.life,e.fillStyle=a.color,e.shadowBlur=8,e.shadowColor=a.color,e.beginPath(),e.arc(a.x,a.y,a.r*a.life,0,Math.PI*2),e.fill(),e.restore()}}}class F2{constructor(){this.waves=[]}add(e,t,i){this.waves.push({x:e,y:t,r:0,life:1,color:i})}draw(e){for(let t=this.waves.length-1;t>=0;t--){const i=this.waves[t];if(i.r+=5,i.life-=.07,i.life<=0){this.waves.splice(t,1);continue}e.save(),e.globalAlpha=i.life*.6,e.strokeStyle=i.color,e.lineWidth=3,e.shadowBlur=10,e.shadowColor=i.color,e.beginPath(),e.arc(i.x,i.y,i.r,0,Math.PI*2),e.stroke(),e.restore()}}}class O2{constructor(){this.time=0,this.cached=null,this.size=""}build(e,t,i){const r=document.createElement("canvas");r.width=e,r.height=t;const s=r.getContext("2d"),a=(f,p,m,y,g)=>{const h=s.createLinearGradient(f,p,m,y);for(const[v,x]of g)h.addColorStop(v,x);return h},o=(f,p)=>{s.fillStyle=p,s.beginPath(),f.forEach(([m,y],g)=>g?s.lineTo(m,y):s.moveTo(m,y)),s.closePath(),s.fill()},l=(f,p,m,y,g,h=1)=>{s.strokeStyle=g,s.lineWidth=h,s.beginPath(),s.moveTo(f,p),s.lineTo(m,y),s.stroke()};s.fillStyle=a(0,0,e,t,[[0,"#11222a"],[.55,"#17232a"],[1,"#10151c"]]),s.fillRect(0,0,e,t);const u=i*.77;s.fillStyle=a(0,0,0,u,[[0,"#102b36"],[.7,"#6c6761"],[1,"#bd987d"]]),s.fillRect(e*.12,t*.08,e*.76,u-t*.08);for(let f=0;f<22;f++){const p=e*.115+f*e*.0359,m=u*(.16+f*37%13/36),y=e*.024;s.fillStyle=f%3?"#263741":"#33424a",s.fillRect(p,u-m,y,m);for(let g=0;g<5;g++)for(let h=0;h<2;h++)(f+g+h)%3!==0&&(s.fillStyle="#bcbbaa66",s.fillRect(p+y*(.2+h*.4),u-m+m*(.12+g*.13),y*.12,Math.max(1,t*.003)))}o([[0,0],[e,0],[e,t*.11],[0,t*.11]],"#1e2a31");for(let f=0;f<7;f++){const p=e*(.09+f*.1367);s.fillStyle="#1c2c33",s.fillRect(p-e*.016,t*.1,e*.032,u),l(p-e*.011,t*.11,p-e*.011,u,"#678083",2),s.fillStyle="#30434a",s.fillRect(p-e*.024,u-t*.025,e*.048,t*.04)}l(e*.06,u,e*.94,u,"#b1c0b6",4),l(e*.06,u+t*.012,e*.94,u+t*.012,"#3ba99a",2),o([[0,0],[e*.11,t*.12],[e*.11,u],[0,i]],"#111c22"),o([[e,0],[e*.89,t*.12],[e*.89,u],[e,i]],"#111c22");for(const f of[e*.03,e*.94])s.fillStyle="#2e3f43",s.fillRect(f,t*.17,e*.028,t*.42),s.fillStyle="#57d8bc",s.fillRect(f+e*.006,t*.2,e*.003,t*.16);o([[0,i*.86],[e,i*.86],[e,t],[0,t]],a(0,i,0,t,[[0,"#273839"],[.55,"#1b292d"],[1,"#121c24"]]));const c=[e*.5,i*.43],d=i*.86;for(let f=-12;f<=12;f++){const p=e*.5+f*e*.11;l(c[0]+(p-c[0])*.28,d,p,t,"#4c777b55",1)}for(let f=0;f<6;f++){const p=d+(t-d)*(f*f/25);l(0,p,e,p,"#758b8455",2)}o([[e*.09,i*.89],[e*.91,i*.89],[e*.99,i*1.025],[e*.01,i*1.025]],"#1b3f43"),o([[e*.095,i*.895],[e*.905,i*.895],[e*.97,i*1.015],[e*.03,i*1.015]],a(0,i*.895,0,i*1.015,[[0,"#4d6866"],[1,"#293f42"]])),l(e*.03,i*1.015,e*.97,i*1.015,"#63dbc1",3),l(e*.095,i*.895,e*.905,i*.895,"#dfad87",2);for(let f=0;f<16;f++){const p=e*(.04+f*.061);l(p,i*1.035,p+e*.022,i*1.035,"#abc8bcaa",2)}return s.save(),s.globalAlpha=.5,s.fillStyle="#88b9ad",s.font="800 "+Math.max(12,e*.018)+"px system-ui",s.textAlign="center",s.fillText("MERIDIAN // 01",e*.5,i*.96),s.restore(),r}draw(e,t,i,r,s){this.time+=s;const a=t+"x"+i+":"+r;(!this.cached||a!==this.size)&&(this.cached=this.build(t,i,r),this.size=a),e.clearRect(0,0,t,i),e.drawImage(this.cached,0,0),e.save();for(let o=0;o<11;o++){let l=(this.time*.043+o*.183)%1;e.globalAlpha=Math.sin(l*Math.PI)*.19,e.fillStyle=o%2?"#b1eadd":"#facea0",e.beginPath(),e.arc(t*(.12+o*.077)+Math.sin(l*8+o)*10,r*(.75-l*.55),1.1,0,Math.PI*2),e.fill()}e.restore()}}class ux{constructor(e){this.x=e.x||0,this.y=0,this.vx=0,this.vy=0,this.hp=100,this.maxHp=100,this.power=0,this.maxPower=5,this.facing=e.facing||1,this.state="idle",this.stTimer=0,this.aTime=0,this.invTimer=0,this.atkCooldown=0,this.hitLanded=!1,this.attackMove="punch",this.combo=0,this.comboT=0,this.scale=1,this.name=e.name||"",this._GY=e.GY||0}setState(e,t=0){this.state===e&&e!=="idle"||(this.state=e,this.stTimer=t,this.aTime=0,this.hitLanded=!1)}get attacking(){return this.state==="attack"||this.state==="special"}tick(e,t,i){this._GY=i,this.stTimer=Math.max(0,this.stTimer-e),this.invTimer=Math.max(0,this.invTimer-e),this.atkCooldown=Math.max(0,this.atkCooldown-e),this.comboT=Math.max(0,this.comboT-e),this.comboT===0&&(this.combo=0),this.aTime+=e,this.stTimer===0&&!["idle","walk","victory","dead"].includes(this.state)&&this.setState("idle"),this.y<i&&(this.vy+=900*e,this.y+=this.vy*e,this.y>=i&&(this.y=i,this.vy=0,this.state==="knockdown"&&this.setState("idle",.4))),this.x+=this.vx*e,this.state!=="walk"&&(this.vx*=.8),(this.state==="idle"||this.state==="walk")&&(this.facing=t.x>this.x?1:-1)}takeHit(e,t,i,r){if(this.invTimer>0||this.state==="dead"||i&&i.hitLanded)return!1;let s=e,a=!1;return this.state==="block"&&t!=="special"&&(s=Math.max(1,Math.floor(e*.1)),a=!0,r&&r(this.x,this.y-this.H*.5,6,"#aaaaff",{spd:3})),this.hp=Math.max(0,this.hp-s),this.invTimer=.5,i&&(i.hitLanded=!0),!a&&s>4&&(this.setState(t==="special"?"knockdown":"hurt",t==="special"?.65:.22),t==="special"&&(this.vx=this.facing>0?-260:260,this.vy=-170)),{dmg:s,blocked:a}}get H(){return this.scale*240}draw(e){this.invTimer>0&&Math.floor(Date.now()/65)%2===0||(e.save(),e.translate(this.x,this.y),e.scale(this.facing*this.scale,this.scale),this.drawBody(e),e.restore(),e.save(),e.globalAlpha=.22,e.fillStyle="#000",e.beginPath(),e.ellipse(this.x,this.y+3,40*this.scale,7*this.scale,0,0,Math.PI*2),e.fill(),e.restore())}drawBody(e){}}function k2(n,e){return Math.atan2(e.y-n.y,1-e.x-(1-n.x))}function Vs(n,e){return k2(n,e)-Math.PI/2}function Rs(n,e,t){return Vs(e,t)-Vs(n,e)}const Ht=(n,e,t)=>Math.max(e,Math.min(t,n)),Ef=(n,e,t)=>n+(e-n)*t;class B2 extends ux{constructor(e){super(e),this.pose=null,this.sp={}}applyPose(e){this.pose=e}sa(e,t,i=.18){return this.sp[e]=this.sp[e]!==void 0?this.sp[e]*(1-i)+t*i:t,this.sp[e]}drawBody(e){var ze,_t;const t=this.aTime,i=this.state,r=this.pose,s=i==="idle"?Math.sin(t*2.6)*4:0;let a=.55,o=-.55,l=.3,u=-.3,c=.12,d=-.12,f=.25,p=.25,m=-.15,y=-.15,g=0,h=0,v=0,x=0,S=0,T=0,w=0,_=0,M=0,P=0;if(r){const{lShldr:fe,rShldr:Oe,lElbow:qe,rElbow:ne,lWrist:de,rWrist:pe,lHip:Re,rHip:De,lKnee:Ze,rKnee:Je,lAnkle:rt,rAnkle:vt,lFoot:ft,rFoot:I,headTilt:Ut,headTurn:Le,headNod:Ye,neckLean:ve,shldrTilt:pt,spineLean:Ue,bodyTwist:He,shldrShrug:R,weightShift:E,torsoY:H}=r;a=this.sa("rUA",Ht(Vs(Oe,ne),-2.2,2.2)),o=this.sa("lUA",Ht(Vs(fe,qe),-2.2,2.2)),l=this.sa("rLA",Ht(Rs(Oe,ne,pe),-2.4,2.4)),u=this.sa("lLA",Ht(Rs(fe,qe,de),-2.4,2.4));const se=this.footwork||{phase:0,amount:0,direction:1},ee=Math.sin(se.phase)*se.amount*se.direction*this.facing,he=.12-ee*.55,xe=-.12+ee*.55,Q=.25+Math.max(0,ee)*.55,Y=.25+Math.max(0,-ee)*.55;c=this.sa("rUL",[De,Je].every(K=>ct(K))?Ht(Vs(De,Je),-1.7,1.7):he,.4),d=this.sa("lUL",[Re,Ze].every(K=>ct(K))?Ht(Vs(Re,Ze),-1.7,1.7):xe,.4),f=this.sa("rLL",[De,Je,vt].every(K=>ct(K))?Ht(Rs(De,Je,vt),0,2.4):Q,.4),p=this.sa("lLL",[Re,Ze,rt].every(K=>ct(K))?Ht(Rs(Re,Ze,rt),0,2.4):Y,.4),m=this.sa("rFt",[Je,vt,I].every(K=>ct(K))?Ht(Rs(Je,vt,I),-1.2,.8):-.15),y=this.sa("lFt",[Ze,rt,ft].every(K=>ct(K))?Ht(Rs(Ze,rt,ft),-1.2,.8):-.15),g=this.sa("hTl",Ht(Ut||0,-.6,.6)),h=this.sa("hTu",Ht(Le||0,-.8,.8)),v=this.sa("hNd",Ht(Ye||0,-.5,.5)),x=this.sa("nLn",Ht(ve||0,-.4,.6)),S=this.sa("spLn",Ht(Ue||0,-.5,.5)),T=this.sa("bTw",Ht(He||0,-.4,.4)),w=this.sa("sTl",Ht(pt||0,-.3,.3)),_=this.sa("sSh",Ht(R||0,-.1,.4)),M=this.sa("wSh",Ht(E||0,-.3,.3)),P=this.sa("tSq",Ht(H||0,-.1,.5))}else if(i==="attack"){const fe=rp(t);a=this.sa("rUA",Ef(.55,-1.35,fe)),l=this.sa("rLA",Ef(.3,-.9,fe)),o=this.sa("lUA",Ef(-.55,.7,fe*.4)),S=this.sa("spLn",fe*.15),w=this.sa("sTl",fe*.1),c=this.sa("rUL",fe*.2)}else if(i==="special")a=this.sa("rUA",-1.65),l=this.sa("rLA",-.5),o=this.sa("lUA",-1.65),u=this.sa("lLA",.5),v=this.sa("hNd",-.3),_=this.sa("sSh",.25);else if(i==="block")a=this.sa("rUA",-.8),l=this.sa("rLA",-1.3),o=this.sa("lUA",-.8),u=this.sa("lLA",1.3),S=this.sa("spLn",-.1),v=this.sa("hNd",.1);else if(i==="hurt")a=this.sa("rUA",1.1),o=this.sa("lUA",.9),S=this.sa("spLn",.2),v=this.sa("hNd",.3);else if(i==="victory")a=this.sa("rUA",-1.8),l=this.sa("rLA",-.3),o=this.sa("lUA",-1.8),u=this.sa("lLA",.3),g=this.sa("hTl",-.2);else if(i==="idle"){const fe=Math.sin(t*1.5)*.06;a=this.sa("rUA",.55+fe),o=this.sa("lUA",-.55-fe),_=this.sa("sSh",fe*.3)}else if(i==="walk"){const fe=Math.sin(((ze=this.footwork)==null?void 0:ze.phase)||0)*(((_t=this.footwork)==null?void 0:_t.amount)||0);a=this.sa("rUA",fe*.5),o=this.sa("lUA",-fe*.5),c=this.sa("rUL",-fe*.4),d=this.sa("lUL",fe*.4),f=this.sa("rLL",Math.max(0,fe*.5)),p=this.sa("lLL",Math.max(0,-fe*.5)),M=this.sa("wSh",fe*.08)}const b=88,D=44,O=21,N=36,W=30,V=40,te=36,k=20,B=M*18;e.save(),e.translate(S*20+B*.3,s-185),e.transform(1-Math.abs(T)*.08,0,T*.12,1,0,0),e.scale(1,1-P*.15);const F=(fe,Oe,qe,ne,de)=>{e.save(),e.translate(fe*11+B*fe*.4,b/2-6+P*10),e.save(),e.rotate(Oe);const pe=e.createLinearGradient(0,0,9,V);pe.addColorStop(0,"#0d2f6a"),pe.addColorStop(1,"#071840"),Et(e,-9,0,18,V,6,pe),e.fillStyle="#1a5fa820",Et(e,-8,5,16,V-16,4),e.strokeStyle="#00c8ff22",e.lineWidth=1,e.beginPath(),e.moveTo(-7,8),e.lineTo(-7,V-10),e.stroke(),e.translate(0,V),e.save(),e.rotate(qe);const Re=e.createLinearGradient(0,0,8,te);Re.addColorStop(0,"#091e4a"),Re.addColorStop(1,"#040e28"),Et(e,-8,0,16,te,5,Re),e.fillStyle="#1a5fa820",Et(e,-7,5,14,te-14,3),e.translate(0,te),e.save(),e.rotate(ne),e.fillStyle="#111122",Et(e,-7,-5,k+6,11,4),e.fillStyle="#0a0a18",Et(e,-8,5,k+8,5,2),e.strokeStyle="#00c8ff66",e.lineWidth=1,e.shadowBlur=4,e.shadowColor="#00c8ff",e.beginPath(),e.moveTo(2,-2),e.lineTo(k+2,-2),e.stroke(),e.shadowBlur=0,e.restore(),e.restore(),e.restore(),e.restore()};F(1,c,f,m),F(-1,d,p,y),e.save(),e.rotate(w*.15);const z=e.createLinearGradient(-D/2,-b/2,D/2,b/2);z.addColorStop(0,"#1a4a8a"),z.addColorStop(.5,"#0d2f6a"),z.addColorStop(1,"#071840"),Et(e,-D/2,-b/2,D,b,10,z);const re=e.createLinearGradient(-16,-b/2,16,0);re.addColorStop(0,"#2a7fd4"),re.addColorStop(1,"#1355a0"),Et(e,-16,-b/2+4,32,46,6,re),e.strokeStyle="#00c8ff",e.lineWidth=1.5,e.shadowBlur=8,e.shadowColor="#00c8ff",e.beginPath(),e.moveTo(0,-b/2+6),e.lineTo(0,-b/2+48),e.stroke();const le=i==="special"?24:14,Pe=i==="special"?"#ff2277":"#00c8ff";e.fillStyle=Pe,e.shadowBlur=le,e.shadowColor=Pe,e.beginPath(),e.arc(0,-b/2+24,7,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.shadowBlur=0,e.beginPath(),e.arc(0,-b/2+24,3,0,Math.PI*2),e.fill(),e.strokeStyle="#00c8ff22",e.lineWidth=1,e.beginPath(),e.moveTo(-D/2+2,-b/4),e.lineTo(-D/2+12,-b/4),e.stroke(),e.beginPath(),e.moveTo(D/2-2,-b/4),e.lineTo(D/2-12,-b/4),e.stroke(),[-1,1].forEach(fe=>{e.save(),e.translate(fe*(D/2+2),-b/2+5-_*12),e.fillStyle="#1a5fa8",e.beginPath(),e.ellipse(0,0,12,8,0,0,Math.PI*2),e.fill(),e.strokeStyle="#00c8ff55",e.lineWidth=1,e.stroke(),e.restore()}),Et(e,-D/2,b/2-13,D,13,4,"#0a1e4a");const Z=(fe,Oe,qe,ne)=>{e.save(),e.translate(fe*(D/2+2),-b/2+14-_*10),e.save(),e.rotate(Oe);const de=e.createLinearGradient(0,0,8,N);de.addColorStop(0,"#1e6ab8"),de.addColorStop(1,"#0d2f6a"),Et(e,-7,0,14,N,5,de),e.strokeStyle="#00c8ff22",e.lineWidth=1,e.beginPath(),e.moveTo(0,5),e.lineTo(0,N-5),e.stroke(),e.translate(0,N),e.save(),e.rotate(qe);const pe=e.createLinearGradient(0,0,6,W);if(pe.addColorStop(0,"#163e8a"),pe.addColorStop(1,"#091e4a"),Et(e,-6,0,12,W,4,pe),e.translate(0,W),ne)e.fillStyle="#00c8ff",e.shadowBlur=24,e.shadowColor="#00c8ff",e.beginPath(),e.arc(0,0,10,0,Math.PI*2),e.fill(),e.shadowBlur=0,e.fillStyle="#ffffff55",e.beginPath(),e.arc(-2,-2,4,0,Math.PI*2),e.fill(),e.strokeStyle="#00c8ffaa",e.lineWidth=1.5,e.shadowBlur=8,e.shadowColor="#00c8ff",e.beginPath(),e.ellipse(0,0,13,5,t*4,0,Math.PI*2),e.stroke(),e.shadowBlur=0;else{const Re=e.createRadialGradient(-2,-2,1,0,0,9);Re.addColorStop(0,"#f0c090"),Re.addColorStop(1,"#c07040"),e.fillStyle=Re,Et(e,-8,-7,16,14,5),e.strokeStyle="#a0604033",e.lineWidth=.8,[-3,0,3].forEach(De=>{e.beginPath(),e.moveTo(De,-3),e.lineTo(De,5),e.stroke()})}e.restore(),e.restore(),e.restore()};Z(1,a,l,i==="attack"||i==="special"),Z(-1,o,u,!1),e.restore(),e.save(),e.translate(x*8,-b/2-O-3),Et(e,-7,0,14,11,3,"#0d2f6a"),e.translate(0,-O-3),e.rotate(g*.4),e.transform(1,0,h*.15,1,0,0),e.translate(0,v*8),e.fillStyle="#080818",[[0,-O-22,6],[12,-O-16,5],[-12,-O-16,5],[20,-O-8,4],[-20,-O-8,4],[8,-O-24,4],[-8,-O-24,4]].forEach(([fe,Oe,qe])=>{e.beginPath(),e.moveTo(fe,Oe),e.lineTo(fe-qe,Oe+qe*3.5),e.lineTo(fe+qe,Oe+qe*3.5),e.closePath(),e.fill()}),e.fillStyle="#0a1a3a",e.beginPath(),e.arc(0,-O+4,O+3,Math.PI,Math.PI*2),e.fill();const me=e.createRadialGradient(-4,-4,2,0,0,O);me.addColorStop(0,"#f0c090"),me.addColorStop(1,"#c07040"),e.fillStyle=me,e.shadowBlur=0,e.beginPath(),e.ellipse(0,0,O-2,O,0,0,Math.PI*2),e.fill();const Ae=i==="attack"||i==="special"?"#ff2277":"#00c8ff";e.fillStyle=Ae,e.shadowBlur=14,e.shadowColor=Ae;const ce=h*3;e.beginPath(),e.ellipse(-9+ce,-6,6,4,-.15,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(9+ce,-6,6,4,.15,0,Math.PI*2),e.fill(),e.shadowBlur=0,e.fillStyle="#000",e.beginPath(),e.arc(-9+ce,-6,2.5,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(9+ce,-6,2.5,0,Math.PI*2),e.fill(),e.fillStyle="#ffffffcc",e.beginPath(),e.arc(-8+ce,-7,1,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(10+ce,-7,1,0,Math.PI*2),e.fill(),e.strokeStyle="#804030",e.lineWidth=1.5,e.lineCap="round",e.beginPath(),i==="special"||i==="attack"?(e.moveTo(-6,10),e.lineTo(6,10)):i==="hurt"?(e.moveTo(-4,12),e.quadraticCurveTo(0,9,4,12)):(e.moveTo(-5,10),e.lineTo(5,10)),e.stroke(),e.strokeStyle="#a06040",e.lineWidth=1,e.beginPath(),e.moveTo(-2,2),e.lineTo(0,5),e.lineTo(2,2),e.stroke(),e.fillStyle="#ff2d55",e.shadowBlur=6,e.shadowColor="#ff2d55",Et(e,-O+2,-12,2*(O-2),6,2,"#ff2d55"),e.shadowBlur=0,e.strokeStyle="#00c8ff22",e.lineWidth=.8,e.beginPath(),e.moveTo(-O+4,3),e.lineTo(-13,3),e.stroke(),e.beginPath(),e.moveTo(13,3),e.lineTo(O-4,3),e.stroke(),e.restore(),e.restore()}}class z2 extends ux{constructor(e){super(e),this.aiT=0,this.aiAtkCD=0}aiTick(e,t,i=100,r=Math.random){if(this.aiT=Math.max(0,this.aiT-e),this.aiAtkCD=Math.max(0,this.aiAtkCD-e),["hurt","knockdown","dead","victory","attack","special","block"].includes(this.state)){this.vx=0;return}const s=Math.abs(this.x-t.x),a=t.x>=this.x?1:-1,o=i*.84,l=i*2.05;if(this.facing=a,s>o){this.vx=a*l,this.setState("walk",.24);return}if(this.vx=0,this.state==="walk"&&this.setState("idle"),this.aiAtkCD>0||this.aiT>0)return;const u=r();t.attacking&&u<.24?(this.setState("block",.34),this.aiAtkCD=.4):this.hp/this.maxHp<.35&&this.power>=this.maxPower?(this.setState("special",.62),this.attackMove="special",this.aiAtkCD=2.5):(this.attackMove=u<.67?"punch":"kick",this.setState("attack",this.attackMove==="kick"?.46:.38),this.aiAtkCD=.85+u*.42),this.aiT=.15}drawBody(e){var V,te;const t=this.aTime,i=this.state,r=i==="idle"?Math.sin(t*3)*5:0;let s=.6,a=-.6,o=.4,l=-.4,u=.1,c=-.1,d=.2,f=.2,p=0;if(i==="attack"){const k=rp(t,.38);s=-1.3*k,o=-.9*k,a=.7+k*.3,l=.4,p=k*14}else if(i==="special")s=-1.6,o=-.4,a=-1.6,l=.4;else if(i==="block")s=-.9,o=-1.3,a=-.9,l=1.3,p=-10;else if(i==="hurt")s=1.1,a=.9,p=22;else if(i==="walk"){const k=Math.sin(((V=this.footwork)==null?void 0:V.phase)||0)*(((te=this.footwork)==null?void 0:te.amount)||0);s=k*.5,a=-k*.5,u=-k*.35,c=k*.35}const m=95,y=48,g=23,h=40,v=34,x=44,S=40;e.save(),e.translate(p,r-192),e.save();const T=.12+Math.sin(t*3)*.06;e.globalAlpha=T;const w=e.createRadialGradient(0,-m/2,10,0,-m/4,80);w.addColorStop(0,"#9900ff"),w.addColorStop(1,"transparent"),e.fillStyle=w,e.shadowBlur=0,e.beginPath(),e.ellipse(0,-m/4,60,90,0,0,Math.PI*2),e.fill(),e.globalAlpha=1,e.restore();const _=e.createLinearGradient(-y/2,-m/2,y/2,m/2);_.addColorStop(0,"#1f0030"),_.addColorStop(.5,"#120020"),_.addColorStop(1,"#070010"),Et(e,-y/2,-m/2,y,m,10,_);const M=e.createLinearGradient(-18,-m/2,18,0);M.addColorStop(0,"#3a0058"),M.addColorStop(1,"#200035"),Et(e,-18,-m/2+5,36,52,7,M),e.strokeStyle="#ff2d55",e.lineWidth=1.5,e.shadowBlur=10,e.shadowColor="#ff2d55",e.beginPath(),e.moveTo(0,-m/2+8),e.lineTo(-4,-m/2+22),e.lineTo(3,-m/2+35),e.lineTo(-2,-m/2+52),e.stroke(),e.shadowBlur=0,e.fillStyle="#ff2d55",e.shadowBlur=18,e.shadowColor="#ff2d55",e.beginPath(),e.arc(0,-m/2+28,8,0,Math.PI*2),e.fill(),e.fillStyle="#ff8888",e.shadowBlur=0,e.beginPath(),e.arc(-2,-m/2+26,3,0,Math.PI*2),e.fill(),[-1,1].forEach(k=>{e.save(),e.translate(k*(y/2+4),-m/2+4),e.fillStyle="#2a0040",e.shadowBlur=0,e.beginPath(),e.moveTo(0,-14),e.lineTo(-6,6),e.lineTo(6,6),e.closePath(),e.fill(),e.strokeStyle="#9900ff44",e.lineWidth=1,e.stroke(),e.restore()}),Et(e,-y/2,m/2-16,y,16,4,"#0f0020"),e.strokeStyle="#ff2d5544",e.lineWidth=.8,[-14,-7,0,7,14].forEach(k=>{e.beginPath(),e.moveTo(k,m/2-13),e.lineTo(k,m/2-4),e.stroke()}),e.save(),e.translate(0,-m/2-g-2),Et(e,-9,0,18,14,3,"#0f0020"),e.translate(0,-g-5),e.fillStyle="#080012",e.shadowBlur=20,e.shadowColor="#6600ff",e.beginPath(),e.moveTo(0,-g-18),e.bezierCurveTo(-g-14,-g-10,-g-18,g,-g-8,g+8),e.bezierCurveTo(-4,g+14,4,g+14,g+8,g+8),e.bezierCurveTo(g+18,g,g+14,-g-10,0,-g-18),e.closePath(),e.fill(),e.shadowBlur=0;const P=e.createRadialGradient(0,-4,2,0,0,g);P.addColorStop(0,"#1a0028"),P.addColorStop(1,"#0a0015"),e.fillStyle=P,e.shadowBlur=0,e.beginPath(),e.ellipse(0,0,g-3,g,0,0,Math.PI*2),e.fill();const b=i==="special"?"#ff8800":"#ff2d55";e.fillStyle=b,e.shadowBlur=18,e.shadowColor=b,e.save(),e.rotate(-.15),e.beginPath(),e.ellipse(-10,-8,7,4,0,0,Math.PI*2),e.fill(),e.restore(),e.save(),e.rotate(.15),e.beginPath(),e.ellipse(10,-8,7,4,0,0,Math.PI*2),e.fill(),e.restore(),e.shadowBlur=0,e.fillStyle="#220000",e.beginPath(),e.arc(-10,-8,3,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(10,-8,3,0,Math.PI*2),e.fill(),e.fillStyle="#ff8888",e.beginPath(),e.arc(-9,-9,1,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(11,-9,1,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(200,0,0,0.6)",e.lineWidth=1.5,e.lineCap="round",e.beginPath(),e.moveTo(-3,-18),e.lineTo(7,4),e.stroke(),e.strokeStyle="#440010",e.lineWidth=1.5,e.beginPath(),e.moveTo(-6,10),e.quadraticCurveTo(0,14,6,10),e.stroke(),e.save();const D=.15+Math.sin(t*4+1)*.08;e.globalAlpha=D,e.fillStyle="#9900ff",e.shadowBlur=8,e.shadowColor="#9900ff",[[-18,-12],[-20,0],[-15,10],[18,-14],[22,2],[16,12]].forEach(([k,B])=>{e.beginPath(),e.arc(k,B,2.5,0,Math.PI*2),e.fill()}),e.restore(),e.restore();const O=(k,B,F,z)=>{e.save(),e.translate(k*(y/2+3),-m/2+18),e.save(),e.rotate(B);const re=e.createLinearGradient(0,0,8,h);re.addColorStop(0,"#1f0030"),re.addColorStop(1,"#0f0020"),Et(e,-7,0,14,h,5,re),e.strokeStyle="#ff2d5533",e.lineWidth=1,e.beginPath(),e.moveTo(0,5),e.lineTo(0,h-5),e.stroke(),e.translate(k>0?3:-3,h),e.save(),e.rotate(F);const le=e.createLinearGradient(0,0,6,v);if(le.addColorStop(0,"#150022"),le.addColorStop(1,"#08000f"),Et(e,-6,0,12,v,4,le),e.translate(0,v),z){e.fillStyle="#ff2d55",e.shadowBlur=22,e.shadowColor="#ff2d55",e.beginPath(),e.arc(0,0,10,0,Math.PI*2),e.fill(),e.strokeStyle="#ff000066",e.lineWidth=1,e.shadowBlur=4;for(let Pe=0;Pe<5;Pe++){const Z=Pe/5*Math.PI*2+t*3;e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(Z)*14,Math.sin(Z)*14),e.stroke()}e.shadowBlur=0}else e.fillStyle="#1a0028",e.shadowBlur=0,Et(e,-8,-7,16,14,5),e.strokeStyle="#ff2d5533",e.lineWidth=.8,[-3,0,3].forEach(Pe=>{e.beginPath(),e.moveTo(Pe,-3),e.lineTo(Pe,5),e.stroke()});e.restore(),e.restore(),e.restore()};O(1,s,o,i==="attack"||i==="special"),O(-1,a,l,!1);const W=(k,B,F)=>{e.save(),e.translate(k*12,m/2-4),e.save(),e.rotate(B);const z=e.createLinearGradient(0,0,9,x);z.addColorStop(0,"#150020"),z.addColorStop(1,"#0a0012"),Et(e,-9,0,18,x,6,z),e.fillStyle="#2a004033",Et(e,-8,6,16,x-16,4),e.translate(0,x),e.save(),e.rotate(F);const re=e.createLinearGradient(0,0,8,S);re.addColorStop(0,"#0f0018"),re.addColorStop(1,"#060010"),Et(e,-8,0,16,S,5,re),e.fillStyle="#1a002833",Et(e,-7,5,14,S-14,3),e.translate(-4,S),e.fillStyle="#060010",Et(e,-7,-5,24,12,4),e.fillStyle="#040008",Et(e,-7,6,24,4,2),e.strokeStyle="#ff2d5544",e.lineWidth=.8,e.beginPath(),e.moveTo(0,-3),e.lineTo(16,-3),e.stroke(),e.restore(),e.restore(),e.restore()};W(1,u,d),W(-1,c,f),e.restore()}}const O0=n=>new Promise(e=>setTimeout(e,n));function H2({bgRef:n,gameRef:e,fxRef:t,onHudUpdate:i,onBanner:r,onRoundEnd:s,onDamageNumber:a,paused:o=!1}){const l=q.useRef(null),u=q.useRef(null),c=q.useRef(null),d=q.useRef(null),f=q.useRef(null),p=q.useRef(null),m=q.useRef({running:!1,round:1,pWins:0,aWins:0,lastTs:0}),y=q.useRef(null),g=q.useRef(0),h=q.useRef(0),v=q.useRef(new U2),x=q.useRef(new F2),S=q.useRef(new O2),T=q.useRef(null),w=q.useRef(60),_=q.useRef(null),M=q.useRef(o);M.current=o;const P=q.useRef(0),b=q.useRef(0),D=q.useRef(0),O=q.useRef(i),N=q.useRef(r),W=q.useRef(s),V=q.useRef(a);O.current=i,N.current=r,W.current=s,V.current=a;const te=q.useCallback(()=>{const ne=P.current,de=D.current;P.current=window.innerWidth,b.current=window.innerHeight,D.current=b.current*.72,[n,e,t].forEach(Re=>{Re.current&&(Re.current.width=P.current,Re.current.height=b.current)});const pe=Math.min(P.current,b.current)*.00128;for(const Re of[d.current,f.current])Re&&(ne>0&&(Re.x=Re.x/ne*P.current),de>0&&(Re.y=D.current-(de-Re.y)*(D.current/de)),Re.scale=pe)},[n,e,t]),k=q.useCallback(()=>{const ne=Math.min(P.current,b.current)*.00128,de=D.current,pe=new B2({x:P.current*.28,facing:1,name:"Kai",GY:de});pe.y=de,pe.scale=ne,d.current=pe;const Re=new z2({x:P.current*.72,facing:-1,name:"Shadow",GY:de});Re.y=de,Re.scale=ne,f.current=Re},[]),B=q.useCallback((ne,de,pe,Re,De)=>{v.current.spawn(ne,de,pe,Re,De)},[]),F=q.useRef(null),z=q.useRef(null),re=q.useRef(null);re.current=()=>{var pe,Re;const ne=d.current,de=f.current;if(!(!ne||!de)){if(ig(ne)&&!ne.hitLanded&&rg(ne,de,P.current)){const De=ne.state==="special"?24:12,Ze=de.takeHit(De,ne.state,ne,B);Ze&&(B(de.x,de.y-de.H*.45,ne.state==="special"?28:12,"#ffd700",{spd:ne.state==="special"?7:4}),x.current.add(de.x,de.y-de.H*.45,ne.state==="special"?"#ff2d55":"#ffd700"),g.current=Math.max(g.current,ne.state==="special"?6.7:2.5),(pe=V.current)==null||pe.call(V,de.x,de.y-de.H*.7,Ze.dmg,Ze.blocked?"#aaaaff":"#ffd700"),ne.combo++,ne.comboT=1.4,ne.power=ne.state==="special"?0:Math.min(ne.maxPower,ne.power+1),ne.combo>=2&&(y.current={n:ne.combo,t:1.2}))}if(ig(de)&&!de.hitLanded&&rg(de,ne,P.current)){const De=de.state==="special"?20:9,Ze=ne.takeHit(De,de.state,de,B);Ze&&(B(ne.x,ne.y-ne.H*.45,de.state==="special"?25:10,"#ff2d55",{spd:4}),x.current.add(ne.x,ne.y-ne.H*.45,"#ff2d55"),g.current=Math.max(g.current,2.5),(Re=V.current)==null||Re.call(V,ne.x,ne.y-ne.H*.7,Ze.dmg,Ze.blocked?"#aaaaff":"#ff2d55"),de.power=de.state==="special"?0:Math.min(de.maxPower,de.power+1))}}};const le=q.useRef(null);le.current=()=>{var Re,De;const ne=m.current,de=d.current,pe=f.current;!ne.running||!de||!pe||(de.hp<=0?(Re=F.current)==null||Re.call(F,"ai"):pe.hp<=0&&((De=F.current)==null||De.call(F,"player")))},F.current=async ne=>{var Re,De,Ze,Je,rt,vt,ft;const de=m.current,pe=h.current;de.running=!1,clearInterval(T.current),ne==="player"?(de.pWins++,(Re=N.current)==null||Re.call(N,"YOU WIN!","#00c8ff"),(De=d.current)==null||De.setState("victory")):ne==="ai"?(de.aWins++,(Ze=N.current)==null||Ze.call(N,"MONSOON RIVAL WINS!","#ff2d55"),(Je=f.current)==null||Je.setState("victory")):(rt=N.current)==null||rt.call(N,"DRAW","#ffd700"),await O0(2600),pe===h.current&&(de.pWins>=2||de.aWins>=2||de.round>=3?(vt=W.current)==null||vt.call(W,"gameover",de.pWins,de.aWins):(de.round++,(ft=z.current)==null||ft.call(z)))},z.current=async()=>{var pe,Re,De;const ne=++h.current;m.current.running=!1,clearInterval(T.current),k(),ce.current=null,me.current=null,Ae.current=null;const de=m.current;(pe=N.current)==null||pe.call(N,"ROUND "+de.round,"#ffd700"),(Re=O.current)==null||Re.call(O,{round:de.round}),await O0(1600),ne===h.current&&((De=N.current)==null||De.call(N,"FIGHT!","#fff"),de.running=!0,clearInterval(T.current),w.current=60,T.current=setInterval(()=>{var Ze,Je,rt,vt;if(!M.current&&(w.current--,(Ze=O.current)==null||Ze.call(O,{timerTick:w.current}),w.current<=0)){clearInterval(T.current);const ft=d.current,I=f.current;ft&&I&&(ft.hp>I.hp?(Je=F.current)==null||Je.call(F,"player"):I.hp>ft.hp?(rt=F.current)==null||rt.call(F,"ai"):(vt=F.current)==null||vt.call(F,"draw"))}},1e3))};const Pe=q.useRef(null);Pe.current=(ne,de)=>{var De;const pe=d.current,Re=m.current;M.current||!pe||!Re.running||pe.state==="dead"||["attack","special","hurt","knockdown"].includes(pe.state)||(ne==="special"&&pe.power>=pe.maxPower&&pe.atkCooldown<=0?(pe.attackMove="special",pe.setState("special",.62),pe.atkCooldown=1.2,(De=N.current)==null||De.call(N,"SUPER MOVE!","#ffd700"),B(pe.x,pe.y-pe.H*.5,40,"#00c8ff",{spd:6})):(ne==="punch"||ne==="kick")&&pe.atkCooldown<=0?(pe.attackMove=ne,pe.attackSide=de==="L"||de==="R"?de:null,pe.setState("attack",ne==="kick"?.44:.34),pe.atkCooldown=ne==="kick"?.66:.52):ne==="block"?pe.state!=="block"&&pe.setState("block",.12):["idle","walk"].includes(pe.state)||pe.setState("idle"))};const Z=q.useCallback((ne,de)=>{var pe;(pe=Pe.current)==null||pe.call(Pe,ne,de)},[]),ye=q.useRef(null),me=q.useRef(null),Ae=q.useRef(null),ce=q.useRef(null),ze=q.useCallback(ne=>{ye.current=ne,ne||(me.current=null,ce.current=null)},[]),_t=q.useCallback((ne,de="pose")=>{if(de==="manual"&&ne===null){Ae.current=null;return}if(M.current||!d.current||!Number.isFinite(ne))return;const pe=performance.now(),Re={fraction:Math.max(0,Math.min(1,ne)),at:pe,source:de};if(de==="manual")Ae.current=Re;else{const De=ce.current||(ce.current={camera:Re.fraction,arena:(d.current.x/P.current-.1)/.78});me.current={...Re,fraction:Math.max(0,Math.min(1,De.arena+(Re.fraction-De.camera)*1.45))}}},[]),fe=q.useCallback(()=>{var ne;(ne=z.current)==null||ne.call(z)},[]),Oe=q.useCallback(()=>{++h.current,m.current.running=!1,clearInterval(T.current),d.current=null,f.current=null,ye.current=null,me.current=null,Ae.current=null,ce.current=null},[]),qe=q.useCallback(()=>{var de;const ne=m.current;ne.pWins=0,ne.aWins=0,ne.round=1,(de=z.current)==null||de.call(z)},[]);return q.useEffect(()=>{var pe,Re,De;te(),window.addEventListener("resize",te),l.current=(pe=n.current)==null?void 0:pe.getContext("2d"),u.current=(Re=e.current)==null?void 0:Re.getContext("2d"),c.current=(De=t.current)==null?void 0:De.getContext("2d");const ne=new D2;p.current=ne;function de(Ze){var ve,pt;const Je=m.current,rt=Math.min(.05,(Ze-Je.lastTs)/1e3);if(Je.lastTs=Ze,M.current){_.current=requestAnimationFrame(de);return}g.current*=.82;const vt=g.current*(Math.random()-.5),ft=g.current*(Math.random()-.5),I=u.current,Ut=l.current;I&&(I.setTransform(1,0,0,1,vt,ft),I.clearRect(-100,-100,P.current+200,b.current+200)),Ut&&S.current.draw(Ut,P.current,b.current,D.current,rt);const Le=d.current,Ye=f.current;if(Le&&Ye&&I){const Ue=Le.x,He=Ye.x,R=SE(ye.current,performance.now());(ve=Le.applyPose)==null||ve.call(Le,R);const E=performance.now(),H=Ae.current,se=H&&E-H.at<180?H:me.current,ee=Je.running&&se&&E-se.at<350;if(["idle","walk"].includes(Le.state)){const xe=ee?P.current*.1+se.fraction*P.current*.78:null;Le.vx=wE(Le,xe,P.current,rt);const Q=Math.abs(Le.vx)>4?"walk":"idle";Le.state!==Q&&Le.setState(Q)}else["hurt","knockdown"].includes(Le.state)||(Le.vx=0);Je.running||(Le.vx=0),Je.running?Ye.aiTick(rt,Le,ay(P.current)):Ye.vx=0,Le.tick(rt,Ye,D.current),Ye.tick(rt,Le,D.current),AE(Le,Ye,Ue,He,P.current),sg(Le,Le.x-Ue,rt,P.current),sg(Ye,Ye.x-He,rt,P.current),Je.running&&(re.current(),le.current()),(pt=O.current)==null||pt.call(O,{playerHp:Le.hp,playerPower:Le.power,aiHp:Ye.hp,aiPower:Ye.power,superReady:Le.power>=Le.maxPower}),ne.draw(I,Le,"street")||Le.draw(I),ne.draw(I,Ye,"monsoon")||Ye.draw(I),x.current.draw(I),y.current&&(y.current.t-=rt,y.current.t<=0?y.current=null:(I.save(),I.globalAlpha=Math.min(1,y.current.t*1.5),I.font=`bold ${Math.min(46+y.current.n*3,70)}px Orbitron,sans-serif`,I.fillStyle="#ffd700",I.shadowBlur=22,I.shadowColor="#ffd700",I.textAlign="center",I.fillText(y.current.n+"x COMBO!",Le.x,Le.y-Le.H-12),I.restore())),I.setTransform(1,0,0,1,0,0)}c.current&&v.current.tick(c.current,P.current,b.current,rt),_.current=requestAnimationFrame(de)}return _.current=requestAnimationFrame(de),()=>{window.removeEventListener("resize",te),cancelAnimationFrame(_.current),clearInterval(T.current),ne.dispose(),p.current=null}},[]),{startRound:fe,dispatchAction:Z,movePlayer:_t,resetGame:qe,stopGame:Oe,applyPoseLandmarks:ze,avatarRendererRef:p}}function k0(){return{}}function fn(n,e,t,i=.2){return n[e]=n[e]!==void 0?n[e]*(1-i)+t*i:t,n[e]}function G2({videoRef:n,onAction:e,onMove:t,onPoseLandmarks:i,enabled:r}){const[s,a]=q.useState("Initialising…"),[o,l]=q.useState("—"),u=q.useRef(k0()),c=q.useRef(null);q.useRef(null);const d=q.useRef(null),f=q.useRef(0),p=q.useRef(null),m=q.useCallback(g=>{if(!g.poseLandmarks||g.poseLandmarks.length<33){f.current++,f.current>=3&&(a("⚠ Move into frame"),l("—"),e==null||e("idle"),p.current=null,i==null||i(null));return}f.current=0;const h=g.poseLandmarks,v=u.current,x=(Y,K,ue=.2)=>({x:fn(v,K+"x",h[Y].x,Math.max(.72,ue)),y:fn(v,K+"y",h[Y].y,Math.max(.72,ue)),z:fn(v,K+"z",h[Y].z||0,Math.max(.72,ue)),visibility:h[Y].visibility??1}),S=x(0,"n",.15),T=x(7,"lea",.15),w=x(8,"rea",.15),_=x(9,"lmo",.15),M=x(10,"rmo",.15),P=x(11,"ls",.18),b=x(12,"rs",.18),D=x(13,"le",.2),O=x(14,"re",.2),N=x(15,"lw",.22),W=x(16,"rw",.22),V=x(17,"lp",.22),te=x(18,"rp",.22),k=x(19,"li",.22),B=x(20,"ri",.22),F=x(21,"lt",.22),z=x(22,"rt",.22),re=x(23,"lh",.15),le=x(24,"rh",.15),Pe=x(25,"lk",.18),Z=x(26,"rk",.18),ye=x(27,"la",.2),me=x(28,"ra",.2),Ae=x(29,"lhe",.2),ce=x(30,"rhe",.2),ze=x(31,"lf",.2),_t=x(32,"rf",.2),fe=(P.x+b.x)/2,Oe=(P.y+b.y)/2,qe=(P.z+b.z)/2,ne=(re.x+le.x)/2,de=(re.y+le.y)/2;(_.x+M.x)/2,(_.y+M.y)/2,c.current===null&&ct(P)&&ct(b)?(c.current={shldrY:Oe,shldrX:fe,hipY:de,noseY:S.y,earDist:Math.abs(T.x-w.x)},a("✅ Calibrated — fight!")):a("📷 Pose Active ✓");const pe=c.current,Re=fn(v,"hTilt",T.y-w.y,.15)*4,De=(T.x+w.x)/2,Ze=fn(v,"hTurn",(S.x-De)*3,.15),Je=fn(v,"hNod",(S.y-((pe==null?void 0:pe.noseY)||S.y))*6,.15),rt=fn(v,"nLean",(S.z-qe)*3,.12),vt=fn(v,"sTilt",(P.y-b.y)*5,.12),ft=fn(v,"spLn",(fe-ne)*2.5,.12),I=fn(v,"bTwist",(P.z-b.z)*4,.12),Ut=fn(v,"tY",(Oe-((pe==null?void 0:pe.shldrY)||Oe))*3,.12),Le=Math.abs(1-P.x-(1-b.x)),Ye=fn(v,"shrug",(pe!=null&&pe.earDist?Le/pe.earDist-1:0)*2,.15),ve=fn(v,"wShift",(ne-fe)*3,.12),pt=g.poseWorldLandmarks,Ue={},He={nose:0,lShldr:11,rShldr:12,lElbow:13,rElbow:14,lWrist:15,rWrist:16,lIndex:19,rIndex:20,lHip:23,rHip:24,lKnee:25,rKnee:26,lAnkle:27,rAnkle:28,lFoot:31,rFoot:32};if((pt==null?void 0:pt.length)>=33)for(const[Y,K]of Object.entries(He)){const ue=pt[K];ue&&[ue.x,ue.y,ue.z].every(Number.isFinite)&&(Ue[Y]={x:fn(v,"wx"+K,ue.x,.72),y:fn(v,"wy"+K,ue.y,.72),z:fn(v,"wz"+K,ue.z,.72),visibility:Math.min(ue.visibility??1,h[K].visibility??1)})}const R=n.current,E=R!=null&&R.videoWidth&&(R!=null&&R.videoHeight)?R.videoWidth/R.videoHeight:1,se=TE({nose:S,lShldr:P,rShldr:b,lElbow:D,rElbow:O,lWrist:N,rWrist:W,lHip:re,rHip:le,lKnee:Pe,rKnee:Z,world:Ue,aspect:E},pe),ee=se.action;l(ee.toUpperCase());const he=p.current;if(he==="punch:L"&&![P,D,N].every(Y=>ct(Y))||he==="punch:R"&&![b,O,W].every(Y=>ct(Y))||he==="kick:L"&&![re,Pe].every(Y=>ct(Y))||he==="kick:R"&&![le,Z].every(Y=>ct(Y))||![P,b].every(Y=>ct(Y)))p.current=null;else{const Y=EE(he,se);p.current=Y.key,Y.action&&(e==null||e(Y.action,se.side))}const Q=xE({lShldr:P,rShldr:b,lHip:re,rHip:le});Q!==null&&(t==null||t(Q)),i==null||i({world:Ue,aspect:E,nose:S,lEar:T,rEar:w,lShldr:P,rShldr:b,lElbow:D,rElbow:O,lWrist:N,rWrist:W,lPinky:V,rPinky:te,lIndex:k,rIndex:B,lThumb:F,rThumb:z,lHip:re,rHip:le,lKnee:Pe,rKnee:Z,lAnkle:ye,rAnkle:me,lHeel:Ae,rHeel:ce,lFoot:ze,rFoot:_t,headTilt:Re,headTurn:Ze,headNod:Je,neckLean:rt,shldrTilt:vt,spineLean:ft,bodyTwist:I,torsoY:Ut,shldrShrug:Ye,weightShift:ve,midShldrY:Oe,midHipY:de,action:ee,actionSide:se.side,sampleTime:performance.now()}),y(h,ee)},[e,t,i]);function y(g,h){const v=document.getElementById("pip-video");if(!v)return;const x=v.getBoundingClientRect();if(!x.width)return;const S=document.getElementById("canvas-fx");if(!S)return;const T=S.getContext("2d"),{left:w,top:_,width:M,height:P}=x;T.clearRect(w-1,_-1,M+2,P+2);const b={punch:"#ffd700",block:"#aaaaff",kick:"#ff6600",special:"#ff2d55",idle:"#00ff88"}[h]||"#00ff88";T.save(),T.strokeStyle=b,T.lineWidth=1.5,T.shadowBlur=4,T.shadowColor=b,[[0,7],[0,8],[7,8],[11,12],[11,13],[13,15],[12,14],[14,16],[15,17],[15,19],[15,21],[16,18],[16,20],[16,22],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28],[27,29],[28,30],[29,31],[30,32]].forEach(([O,N])=>{!ct(g[O])||!ct(g[N])||(T.beginPath(),T.moveTo(w+(1-g[O].x)*M,_+g[O].y*P),T.lineTo(w+(1-g[N].x)*M,_+g[N].y*P),T.stroke())}),[0,7,8,11,12,13,14,15,16,23,24,25,26,27,28,29,30,31,32].forEach(O=>{ct(g[O])&&(T.fillStyle=b,T.beginPath(),T.arc(w+(1-g[O].x)*M,_+g[O].y*P,2,0,Math.PI*2),T.fill())}),T.restore()}return q.useEffect(()=>{if(!r||!(n!=null&&n.current)){a("Touch controls active"),i==null||i(null);return}c.current=null,u.current=k0(),f.current=0,p.current=null;const g=n.current;let h=!1,v=null,x=0;async function S(){if(a("⏳ Loading pose model…"),typeof window.Pose>"u"){a("⚠ No MediaPipe — use buttons");return}try{const T=new window.Pose({locateFile:M=>new URL("./mediapipe/"+M,window.location.href).href});if(T.setOptions({modelComplexity:1,smoothLandmarks:!0,enableSegmentation:!1,smoothSegmentation:!1,minDetectionConfidence:.5,minTrackingConfidence:.5}),T.onResults(M=>{h||m(M)}),d.current=T,v=T,a("⏳ Initialising model…"),await T.initialize(),h)return;a("📷 Full body tracking active");let w=0;async function _(M){if(!h){if(M-w>33&&g.readyState>=2){w=M;try{await T.send({image:g})}catch{h||(i==null||i(null),a("Pose unavailable - buttons active"))}}h||(x=requestAnimationFrame(_))}}x=requestAnimationFrame(_)}catch(T){console.warn("Pose init failed:",T),a("⚠ Pose unavailable — buttons active")}}return S(),()=>{var T;h=!0,cancelAnimationFrame(x),d.current===v&&(d.current=null);try{Promise.resolve((T=v==null?void 0:v.close)==null?void 0:T.call(v)).catch(()=>{})}catch{}i==null||i(null)}},[r,n,m]),{status:s,action:o}}function cx(){var e,t;return(window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0)&&Math.min(((e=window.screen)==null?void 0:e.width)||innerWidth,((t=window.screen)==null?void 0:t.height)||innerHeight)<=1024}function Tf(){const n=cx();return{mobile:n,portrait:n&&window.matchMedia("(orientation: portrait)").matches}}function V2(){const[n,e]=q.useState(Tf);q.useEffect(()=>{var s;const i=window.matchMedia("(orientation: portrait)"),r=()=>e(Tf());return window.addEventListener("resize",r),window.addEventListener("orientationchange",r),document.addEventListener("fullscreenchange",r),(s=i.addEventListener)==null||s.call(i,"change",r),r(),()=>{var a;window.removeEventListener("resize",r),window.removeEventListener("orientationchange",r),document.removeEventListener("fullscreenchange",r),(a=i.removeEventListener)==null||a.call(i,"change",r)}},[]),q.useEffect(()=>(document.documentElement.classList.toggle("mobile-arena",n.mobile),()=>document.documentElement.classList.remove("mobile-arena")),[n.mobile]);const t=q.useCallback(async()=>{var i,r;if(!cx())return!1;try{const s=document.documentElement;!document.fullscreenElement&&!document.webkitFullscreenElement&&(s.requestFullscreen?await s.requestFullscreen():s.webkitRequestFullscreen&&await s.webkitRequestFullscreen())}catch{}try{await((r=(i=window.screen.orientation)==null?void 0:i.lock)==null?void 0:r.call(i,"landscape"))}catch{}return e(Tf()),!window.matchMedia("(orientation: portrait)").matches},[]);return{...n,requestLandscape:t}}const W2=n=>new Promise(e=>setTimeout(e,n));function X2(){const{player:n,offline:e,loading:t,logout:i,refreshPlayer:r}=sc(),{mobile:s,portrait:a,requestLandscape:o}=V2(),[l,u]=q.useState("loading"),c=q.useRef(l);c.current=l;const[d,f]=q.useState(3),[p,m]=q.useState(null),[y,g]=q.useState(null),h=q.useRef(0),v=q.useRef(!1);q.useEffect(()=>{t||v.current||(v.current=!0,u(n?"title":"login"))},[t,n]);const[x,S]=q.useState(100),[T,w]=q.useState(0),[_,M]=q.useState(100),[P,b]=q.useState(0),[D,O]=q.useState(60),[N,W]=q.useState(1),[V,te]=q.useState(!1),[k,B]=q.useState(""),[F,z]=q.useState("#fff"),[re,le]=q.useState(0),Pe=q.useRef(null),Z=q.useRef(null),ye=q.useRef(null),me=q.useRef(null),Ae=q.useRef(null),ce=q.useRef(null),ze=q.useRef(0),_t=q.useRef("touch"),fe=q.useCallback(()=>{++ze.current;const K=ce.current;ce.current=null,K==null||K.getTracks().forEach(ue=>ue.stop()),ce.current=null,me.current&&(me.current.srcObject=null),Ae.current&&(Ae.current.srcObject=null),Ue(!1)},[]),Oe=q.useRef({left:!1,right:!1,block:!1}),qe=q.useRef(null),ne=q.useRef({dmgDealt:0,dmgTaken:0,bestCombo:0,superMovesUsed:0,punchesThrown:0,kicksThrown:0,blocksUsed:0,wasKO:!1,rounds:[],startTime:Date.now()}),{numbers:de,showDamage:pe}=gE(),Re=q.useRef(n),De=q.useRef(e),Ze=q.useRef(r);Re.current=n,De.current=e,Ze.current=r;const Je=q.useCallback(K=>{K.playerHp!==void 0&&S(Math.round(K.playerHp)),K.playerPower!==void 0&&w(Math.floor(K.playerPower)),K.aiHp!==void 0&&M(Math.round(K.aiHp)),K.aiPower!==void 0&&b(Math.floor(K.aiPower)),K.timerTick!==void 0&&O(K.timerTick),K.round!==void 0&&W(K.round),K.superReady!==void 0&&te(K.superReady)},[]),rt=q.useCallback((K,ue)=>{B(K),z(ue||"#fff"),le(L=>L+1)},[]),vt=q.useCallback(async(K,ue,L)=>{var oe;if(K!=="gameover")return;const $=Re.current,ae=De.current,ie=ue>L?"win":L>ue?"loss":"draw",ge=ne.current,Se=Math.round((Date.now()-ge.startTime)/1e3),Ve=h.current;if(m({playerWins:ue,aiWins:L,stats:ge}),u("result"),$!=null&&$.username&&!ae)try{const $e=await YM({username:$.username,result:ie,playerRoundWins:ue,aiRoundWins:L,rounds:ge.rounds,stats:{...ge,wasKO:ge.wasKO},duration:Se});Ve===h.current&&g($e),await((oe=Ze.current)==null?void 0:oe.call(Ze))}catch{Ve===h.current&&g(null)}},[]),{dispatchAction:ft,movePlayer:I,resetGame:Ut,stopGame:Le,applyPoseLandmarks:Ye,avatarRendererRef:ve}=H2({bgRef:Pe,gameRef:Z,fxRef:ye,paused:a,onHudUpdate:Je,onBanner:rt,onRoundEnd:vt,onDamageNumber:(K,ue,L,$)=>pe(K,ue,L,$)}),[pt,Ue]=q.useState(!1),{status:He,action:R}=G2({videoRef:me,onAction:ft,onMove:I,enabled:pt,onPoseLandmarks:Ye});q.useEffect(()=>{if(l!=="playing"||a)return;const K={KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyX:"block"},ue={KeyZ:"punch",KeyS:"kick",Space:"special"},L=ie=>{K[ie.code]?(ie.preventDefault(),Oe.current[K[ie.code]]=!0):ue[ie.code]&&!ie.repeat&&(ie.preventDefault(),ft(ue[ie.code]))},$=ie=>{K[ie.code]&&(Oe.current[K[ie.code]]=!1)},ae=()=>{Oe.current={left:!1,right:!1,block:!1}};return window.addEventListener("keydown",L),window.addEventListener("keyup",$),window.addEventListener("blur",ae),()=>{window.removeEventListener("keydown",L),window.removeEventListener("keyup",$),window.removeEventListener("blur",ae),ae()}},[l,a,ft,I]),q.useEffect(()=>{if(l!=="playing"||a)return;function K(){const ue=Oe.current;ue.left!==ue.right?I(ue.left?.1:.9,"manual"):I(null,"manual"),ue.block&&ft("block"),qe.current=requestAnimationFrame(K)}return qe.current=requestAnimationFrame(K),()=>cancelAnimationFrame(qe.current)},[l,a,ft,I]);const E=q.useCallback(async(K=!0)=>{var ae;++h.current,fe(),Le();const ue=ze.current,L=()=>ue===ze.current;m(null),g(null),S(100),M(100),O(60),W(1),w(0),b(0),te(!1),Oe.current={left:!1,right:!1,block:!1},K&&(u("calibrating"),f(3)),ne.current={dmgDealt:0,dmgTaken:0,bestCombo:0,superMovesUsed:0,punchesThrown:0,kicksThrown:0,blocksUsed:0,wasKO:!1,rounds:[],startTime:Date.now()};let $=!1;if(K){let ie;try{if(!((ae=navigator.mediaDevices)!=null&&ae.getUserMedia))throw new Error("Camera unavailable");if(ie=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:"user"},audio:!1}),!L()){ie.getTracks().forEach(ge=>ge.stop());return}ce.current=ie;for(const ge of ie.getVideoTracks())ge.addEventListener("ended",()=>{ce.current===ie&&(fe(),c.current==="calibrating"&&u("title"))},{once:!0});if(!me.current)throw new Error("Video unavailable");if(me.current.srcObject=ie,await me.current.play(),!L())return;if($=ie.getVideoTracks().some(ge=>ge.readyState==="live"),!$)throw new Error("Camera stream ended")}catch(ge){if(!L()){ie==null||ie.getTracks().forEach(Se=>Se.stop());return}ce.current=null,ie==null||ie.getTracks().forEach(Se=>Se.stop()),me.current&&(me.current.srcObject=null),$=!1,console.warn("Camera unavailable:",ge.name)}}if(L()){if(_t.current=$?"camera":"touch",$)for(let ie=3;ie>=1;ie--){if(!L())return;f(ie),await W2(1e3)}L()&&(Ue($),u("playing"),Ut())}},[Ut,fe,Le]),H=q.useCallback(K=>{s&&o(),a||E(K)},[s,a,o,E]),se=q.useCallback(()=>E(_t.current==="camera"),[E]),ee=q.useCallback(()=>{++h.current,fe(),Le(),m(null),g(null),u("title")},[fe,Le]);q.useEffect(()=>{l!=="playing"&&l!=="calibrating"&&fe(),l==="playing"&&Ae.current&&ce.current&&(Ae.current.srcObject=ce.current,Ae.current.play().catch(()=>{}))},[l,fe]),q.useEffect(()=>{const K=()=>{document.hidden&&(fe(),c.current==="calibrating"&&(Le(),u("title")))};return document.addEventListener("visibilitychange",K),window.addEventListener("pagehide",fe),()=>{var ue;document.removeEventListener("visibilitychange",K),window.removeEventListener("pagehide",fe),(ue=ce.current)==null||ue.getTracks().forEach(L=>L.stop())}},[fe,Le]);const he=q.useCallback(async()=>{await i(),v.current=!1,m(null),g(null),u("login")},[i]),xe=q.useCallback(()=>u("title"),[]),Q=q.useCallback(K=>{(K==="left"||K==="right")&&(Oe.current[K]=!0,I(K==="left"?.1:.9,"manual")),K==="block"&&(Oe.current.block=!0,ft("block"))},[I,ft]),Y=q.useCallback(K=>{K in Oe.current&&(Oe.current[K]=!1),!Oe.current.left&&!Oe.current.right&&I(null,"manual")},[I]);return C.jsxs(C.Fragment,{children:[C.jsx("div",{className:"scanlines"}),C.jsx("div",{className:"vignette"}),C.jsx("video",{ref:me,className:"webcam-hidden",playsInline:!0,muted:!0,autoPlay:!0}),C.jsx("canvas",{ref:Pe,id:"canvas-bg",className:"canvas-bg"}),C.jsx("canvas",{ref:Z,id:"canvas-game",className:"canvas-game"}),C.jsx("canvas",{ref:ye,id:"canvas-fx",className:"canvas-fx"}),l==="loading"&&C.jsx("div",{className:"screen",style:{background:"#05050f"},children:C.jsx("div",{style:{fontFamily:"Orbitron,sans-serif",color:"#ffffff22",fontSize:"1rem",letterSpacing:".3em"},children:"LOADING…"})}),l==="login"&&C.jsx(ZM,{onLogin:xe,mobile:s}),l==="title"&&C.jsx(QM,{avatarRendererRef:ve,onStart:()=>H(!0),onTouchStart:()=>H(!1),mobile:s,onFullscreen:o,onLeaderboard:()=>u("leaderboard"),onProfile:()=>u("profile"),onLogout:he}),l==="calibrating"&&C.jsx(tE,{countdown:d}),l==="playing"&&C.jsxs(C.Fragment,{children:[C.jsx(aE,{playerHp:x,playerPower:T,aiHp:_,aiPower:P,timer:D,round:N}),C.jsx(sE,{text:k,color:F},re),C.jsxs("div",{className:"preview-match-nav",children:[C.jsx("button",{onClick:ee,children:"MENU"}),C.jsx("button",{onClick:se,children:"RESTART"}),s&&C.jsx("button",{className:"match-fullscreen",onClick:o,"aria-label":"Fullscreen landscape",title:"Fullscreen",children:"⛶"})]}),C.jsx(oE,{poseStatus:He,poseAction:R,pipVideoRef:Ae,cameraActive:pt}),C.jsx(pE,{onAction:ft,onMoveStart:Q,onMoveEnd:Y,superReady:V})]}),l==="result"&&p&&C.jsx(eE,{result:p,matchSave:y,onPlayAgain:se,onMenu:ee,onLeaderboard:()=>u("leaderboard"),onProfile:()=>u("profile")}),l==="leaderboard"&&C.jsx(nE,{currentUsername:n==null?void 0:n.username,onClose:()=>u(p?"result":"title")}),l==="profile"&&n&&C.jsx(rE,{onClose:()=>u(p?"result":"title"),onLogout:he}),C.jsx(_E,{numbers:de}),a&&C.jsx("div",{className:"landscape-gate",role:"dialog","aria-modal":"true","aria-label":"Landscape game orientation",children:C.jsxs("div",{className:"landscape-card",children:[C.jsxs("svg",{className:"rotate-icon",viewBox:"0 0 64 64",fill:"none","aria-hidden":"true",children:[C.jsx("rect",{x:"22",y:"5",width:"25",height:"45",rx:"4",stroke:"currentColor",strokeWidth:"3",transform:"rotate(90 34.5 27.5)"}),C.jsx("path",{d:"M9 42a26 26 0 0 0 31 12m-8-7 8 7-10 4",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"})]}),C.jsx("span",{className:"eyebrow",children:"SHADOW RIFT // MOBILE"}),C.jsx("h2",{children:"Turn your phone sideways"}),C.jsx("p",{children:"Use landscape for the full arena and comfortable controls."}),C.jsxs("button",{onClick:o,className:"landscape-enter",children:["ENTER LANDSCAPE ",C.jsx("span",{children:"⛶"})]}),C.jsx("small",{children:"If your browser cannot rotate automatically, turn off rotation lock and rotate your phone."})]})})]})}Af.createRoot(document.getElementById("root")).render(C.jsx(wf.StrictMode,{children:C.jsx($M,{children:C.jsx(X2,{})})}));
