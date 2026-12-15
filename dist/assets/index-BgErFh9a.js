function vb(n,e){for(var t=0;t<e.length;t++){const i=e[t];if(typeof i!="string"&&!Array.isArray(i)){for(const r in i)if(r!=="default"&&!(r in n)){const s=Object.getOwnPropertyDescriptor(i,r);s&&Object.defineProperty(n,r,s.get?s:{enumerable:!0,get:()=>i[r]})}}}return Object.freeze(Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function xb(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var uv={exports:{}},mu={},dv={exports:{}},Fe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _l=Symbol.for("react.element"),yb=Symbol.for("react.portal"),bb=Symbol.for("react.fragment"),Sb=Symbol.for("react.strict_mode"),Mb=Symbol.for("react.profiler"),Rb=Symbol.for("react.provider"),Eb=Symbol.for("react.context"),wb=Symbol.for("react.forward_ref"),Tb=Symbol.for("react.suspense"),Ub=Symbol.for("react.memo"),Cb=Symbol.for("react.lazy"),Jp=Symbol.iterator;function Lb(n){return n===null||typeof n!="object"?null:(n=Jp&&n[Jp]||n["@@iterator"],typeof n=="function"?n:null)}var fv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},hv=Object.assign,pv={};function ja(n,e,t){this.props=n,this.context=e,this.refs=pv,this.updater=t||fv}ja.prototype.isReactComponent={};ja.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ja.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function mv(){}mv.prototype=ja.prototype;function Ch(n,e,t){this.props=n,this.context=e,this.refs=pv,this.updater=t||fv}var Lh=Ch.prototype=new mv;Lh.constructor=Ch;hv(Lh,ja.prototype);Lh.isPureReactComponent=!0;var em=Array.isArray,_v=Object.prototype.hasOwnProperty,Ah={current:null},gv={key:!0,ref:!0,__self:!0,__source:!0};function vv(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)_v.call(e,i)&&!gv.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:_l,type:n,key:s,ref:a,props:r,_owner:Ah.current}}function Ab(n,e){return{$$typeof:_l,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Ph(n){return typeof n=="object"&&n!==null&&n.$$typeof===_l}function Pb(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var tm=/\/+/g;function Xu(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Pb(""+n.key):e.toString(36)}function pc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case _l:case yb:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+Xu(a,0):i,em(r)?(t="",n!=null&&(t=n.replace(tm,"$&/")+"/"),pc(r,e,t,"",function(c){return c})):r!=null&&(Ph(r)&&(r=Ab(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(tm,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",em(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+Xu(s,o);a+=pc(s,e,t,l,r)}else if(l=Lb(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+Xu(s,o++),a+=pc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Ul(n,e,t){if(n==null)return n;var i=[],r=0;return pc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Db(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var sn={current:null},mc={transition:null},Fb={ReactCurrentDispatcher:sn,ReactCurrentBatchConfig:mc,ReactCurrentOwner:Ah};function xv(){throw Error("act(...) is not supported in production builds of React.")}Fe.Children={map:Ul,forEach:function(n,e,t){Ul(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Ul(n,function(){e++}),e},toArray:function(n){return Ul(n,function(e){return e})||[]},only:function(n){if(!Ph(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};Fe.Component=ja;Fe.Fragment=bb;Fe.Profiler=Mb;Fe.PureComponent=Ch;Fe.StrictMode=Sb;Fe.Suspense=Tb;Fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Fb;Fe.act=xv;Fe.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=hv({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Ah.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)_v.call(e,l)&&!gv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:_l,type:n.type,key:r,ref:s,props:i,_owner:a}};Fe.createContext=function(n){return n={$$typeof:Eb,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Rb,_context:n},n.Consumer=n};Fe.createElement=vv;Fe.createFactory=function(n){var e=vv.bind(null,n);return e.type=n,e};Fe.createRef=function(){return{current:null}};Fe.forwardRef=function(n){return{$$typeof:wb,render:n}};Fe.isValidElement=Ph;Fe.lazy=function(n){return{$$typeof:Cb,_payload:{_status:-1,_result:n},_init:Db}};Fe.memo=function(n,e){return{$$typeof:Ub,type:n,compare:e===void 0?null:e}};Fe.startTransition=function(n){var e=mc.transition;mc.transition={};try{n()}finally{mc.transition=e}};Fe.unstable_act=xv;Fe.useCallback=function(n,e){return sn.current.useCallback(n,e)};Fe.useContext=function(n){return sn.current.useContext(n)};Fe.useDebugValue=function(){};Fe.useDeferredValue=function(n){return sn.current.useDeferredValue(n)};Fe.useEffect=function(n,e){return sn.current.useEffect(n,e)};Fe.useId=function(){return sn.current.useId()};Fe.useImperativeHandle=function(n,e,t){return sn.current.useImperativeHandle(n,e,t)};Fe.useInsertionEffect=function(n,e){return sn.current.useInsertionEffect(n,e)};Fe.useLayoutEffect=function(n,e){return sn.current.useLayoutEffect(n,e)};Fe.useMemo=function(n,e){return sn.current.useMemo(n,e)};Fe.useReducer=function(n,e,t){return sn.current.useReducer(n,e,t)};Fe.useRef=function(n){return sn.current.useRef(n)};Fe.useState=function(n){return sn.current.useState(n)};Fe.useSyncExternalStore=function(n,e,t){return sn.current.useSyncExternalStore(n,e,t)};Fe.useTransition=function(){return sn.current.useTransition()};Fe.version="18.3.1";dv.exports=Fe;var z=dv.exports;const Nb=xb(z),Ib=vb({__proto__:null,default:Nb},[z]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kb=z,Ob=Symbol.for("react.element"),Bb=Symbol.for("react.fragment"),zb=Object.prototype.hasOwnProperty,Gb=kb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Hb={key:!0,ref:!0,__self:!0,__source:!0};function yv(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)zb.call(e,i)&&!Hb.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Ob,type:n,key:s,ref:a,props:r,_owner:Gb.current}}mu.Fragment=Bb;mu.jsx=yv;mu.jsxs=yv;uv.exports=mu;var y=uv.exports,bv={exports:{}},On={},Sv={exports:{}},Mv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(P,W){var H=P.length;P.push(W);e:for(;0<H;){var oe=H-1>>>1,G=P[oe];if(0<r(G,W))P[oe]=W,P[H]=G,H=oe;else break e}}function t(P){return P.length===0?null:P[0]}function i(P){if(P.length===0)return null;var W=P[0],H=P.pop();if(H!==W){P[0]=H;e:for(var oe=0,G=P.length,F=G>>>1;oe<F;){var A=2*(oe+1)-1,Y=P[A],ee=A+1,D=P[ee];if(0>r(Y,H))ee<G&&0>r(D,Y)?(P[oe]=D,P[ee]=H,oe=ee):(P[oe]=Y,P[A]=H,oe=A);else if(ee<G&&0>r(D,H))P[oe]=D,P[ee]=H,oe=ee;else break e}}return W}function r(P,W){var H=P.sortIndex-W.sortIndex;return H!==0?H:P.id-W.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],c=[],u=1,d=null,f=3,p=!1,g=!1,m=!1,_=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(P){for(var W=t(c);W!==null;){if(W.callback===null)i(c);else if(W.startTime<=P)i(c),W.sortIndex=W.expirationTime,e(l,W);else break;W=t(c)}}function S(P){if(m=!1,x(P),!g)if(t(l)!==null)g=!0,K(M);else{var W=t(c);W!==null&&X(S,W.startTime-P)}}function M(P,W){g=!1,m&&(m=!1,h(L),L=-1),p=!0;var H=f;try{for(x(W),d=t(l);d!==null&&(!(d.expirationTime>W)||P&&!$());){var oe=d.callback;if(typeof oe=="function"){d.callback=null,f=d.priorityLevel;var G=oe(d.expirationTime<=W);W=n.unstable_now(),typeof G=="function"?d.callback=G:d===t(l)&&i(l),x(W)}else i(l);d=t(l)}if(d!==null)var F=!0;else{var A=t(c);A!==null&&X(S,A.startTime-W),F=!1}return F}finally{d=null,f=H,p=!1}}var R=!1,E=null,L=-1,b=5,w=-1;function $(){return!(n.unstable_now()-w<b)}function j(){if(E!==null){var P=n.unstable_now();w=P;var W=!0;try{W=E(!0,P)}finally{W?N():(R=!1,E=null)}}else R=!1}var N;if(typeof v=="function")N=function(){v(j)};else if(typeof MessageChannel<"u"){var B=new MessageChannel,k=B.port2;B.port1.onmessage=j,N=function(){k.postMessage(null)}}else N=function(){_(j,0)};function K(P){E=P,R||(R=!0,N())}function X(P,W){L=_(function(){P(n.unstable_now())},W)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(P){P.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,K(M))},n.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<P?Math.floor(1e3/P):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(P){switch(f){case 1:case 2:case 3:var W=3;break;default:W=f}var H=f;f=W;try{return P()}finally{f=H}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(P,W){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var H=f;f=P;try{return W()}finally{f=H}},n.unstable_scheduleCallback=function(P,W,H){var oe=n.unstable_now();switch(typeof H=="object"&&H!==null?(H=H.delay,H=typeof H=="number"&&0<H?oe+H:oe):H=oe,P){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=H+G,P={id:u++,callback:W,priorityLevel:P,startTime:H,expirationTime:G,sortIndex:-1},H>oe?(P.sortIndex=H,e(c,P),t(l)===null&&P===t(c)&&(m?(h(L),L=-1):m=!0,X(S,H-oe))):(P.sortIndex=G,e(l,P),g||p||(g=!0,K(M))),P},n.unstable_shouldYield=$,n.unstable_wrapCallback=function(P){var W=f;return function(){var H=f;f=W;try{return P.apply(this,arguments)}finally{f=H}}}})(Mv);Sv.exports=Mv;var Vb=Sv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wb=z,Nn=Vb;function re(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Rv=new Set,Bo={};function Cs(n,e){Ta(n,e),Ta(n+"Capture",e)}function Ta(n,e){for(Bo[n]=e,n=0;n<e.length;n++)Rv.add(e[n])}var Xi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),df=Object.prototype.hasOwnProperty,jb=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,nm={},im={};function Xb(n){return df.call(im,n)?!0:df.call(nm,n)?!1:jb.test(n)?im[n]=!0:(nm[n]=!0,!1)}function $b(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function qb(n,e,t,i){if(e===null||typeof e>"u"||$b(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function an(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var zt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){zt[n]=new an(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];zt[e]=new an(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){zt[n]=new an(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){zt[n]=new an(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){zt[n]=new an(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){zt[n]=new an(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){zt[n]=new an(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){zt[n]=new an(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){zt[n]=new an(n,5,!1,n.toLowerCase(),null,!1,!1)});var Dh=/[\-:]([a-z])/g;function Fh(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Dh,Fh);zt[e]=new an(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Dh,Fh);zt[e]=new an(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Dh,Fh);zt[e]=new an(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){zt[n]=new an(n,1,!1,n.toLowerCase(),null,!1,!1)});zt.xlinkHref=new an("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){zt[n]=new an(n,1,!1,n.toLowerCase(),null,!0,!0)});function Nh(n,e,t,i){var r=zt.hasOwnProperty(e)?zt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(qb(e,t,r,i)&&(t=null),i||r===null?Xb(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Qi=Wb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Cl=Symbol.for("react.element"),ea=Symbol.for("react.portal"),ta=Symbol.for("react.fragment"),Ih=Symbol.for("react.strict_mode"),ff=Symbol.for("react.profiler"),Ev=Symbol.for("react.provider"),wv=Symbol.for("react.context"),kh=Symbol.for("react.forward_ref"),hf=Symbol.for("react.suspense"),pf=Symbol.for("react.suspense_list"),Oh=Symbol.for("react.memo"),or=Symbol.for("react.lazy"),Tv=Symbol.for("react.offscreen"),rm=Symbol.iterator;function to(n){return n===null||typeof n!="object"?null:(n=rm&&n[rm]||n["@@iterator"],typeof n=="function"?n:null)}var ct=Object.assign,$u;function vo(n){if($u===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);$u=e&&e[1]||""}return`
`+$u+n}var qu=!1;function Yu(n,e){if(!n||qu)return"";qu=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{qu=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?vo(n):""}function Yb(n){switch(n.tag){case 5:return vo(n.type);case 16:return vo("Lazy");case 13:return vo("Suspense");case 19:return vo("SuspenseList");case 0:case 2:case 15:return n=Yu(n.type,!1),n;case 11:return n=Yu(n.type.render,!1),n;case 1:return n=Yu(n.type,!0),n;default:return""}}function mf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ta:return"Fragment";case ea:return"Portal";case ff:return"Profiler";case Ih:return"StrictMode";case hf:return"Suspense";case pf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case wv:return(n.displayName||"Context")+".Consumer";case Ev:return(n._context.displayName||"Context")+".Provider";case kh:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Oh:return e=n.displayName||null,e!==null?e:mf(n.type)||"Memo";case or:e=n._payload,n=n._init;try{return mf(n(e))}catch{}}return null}function Kb(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return mf(e);case 8:return e===Ih?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ar(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Uv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Zb(n){var e=Uv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Ll(n){n._valueTracker||(n._valueTracker=Zb(n))}function Cv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Uv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Pc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function _f(n,e){var t=e.checked;return ct({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function sm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Ar(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Lv(n,e){e=e.checked,e!=null&&Nh(n,"checked",e,!1)}function gf(n,e){Lv(n,e);var t=Ar(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?vf(n,e.type,t):e.hasOwnProperty("defaultValue")&&vf(n,e.type,Ar(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function am(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function vf(n,e,t){(e!=="number"||Pc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var xo=Array.isArray;function ma(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Ar(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function xf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(re(91));return ct({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function om(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(re(92));if(xo(t)){if(1<t.length)throw Error(re(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Ar(t)}}function Av(n,e){var t=Ar(e.value),i=Ar(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function lm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Pv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function yf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Pv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Al,Dv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Al=Al||document.createElement("div"),Al.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Al.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function zo(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var wo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Qb=["Webkit","ms","Moz","O"];Object.keys(wo).forEach(function(n){Qb.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),wo[e]=wo[n]})});function Fv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||wo.hasOwnProperty(n)&&wo[n]?(""+e).trim():e+"px"}function Nv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Fv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var Jb=ct({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function bf(n,e){if(e){if(Jb[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(re(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(re(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(re(61))}if(e.style!=null&&typeof e.style!="object")throw Error(re(62))}}function Sf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mf=null;function Bh(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Rf=null,_a=null,ga=null;function cm(n){if(n=xl(n)){if(typeof Rf!="function")throw Error(re(280));var e=n.stateNode;e&&(e=yu(e),Rf(n.stateNode,n.type,e))}}function Iv(n){_a?ga?ga.push(n):ga=[n]:_a=n}function kv(){if(_a){var n=_a,e=ga;if(ga=_a=null,cm(n),e)for(n=0;n<e.length;n++)cm(e[n])}}function Ov(n,e){return n(e)}function Bv(){}var Ku=!1;function zv(n,e,t){if(Ku)return n(e,t);Ku=!0;try{return Ov(n,e,t)}finally{Ku=!1,(_a!==null||ga!==null)&&(Bv(),kv())}}function Go(n,e){var t=n.stateNode;if(t===null)return null;var i=yu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(re(231,e,typeof t));return t}var Ef=!1;if(Xi)try{var no={};Object.defineProperty(no,"passive",{get:function(){Ef=!0}}),window.addEventListener("test",no,no),window.removeEventListener("test",no,no)}catch{Ef=!1}function eS(n,e,t,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var To=!1,Dc=null,Fc=!1,wf=null,tS={onError:function(n){To=!0,Dc=n}};function nS(n,e,t,i,r,s,a,o,l){To=!1,Dc=null,eS.apply(tS,arguments)}function iS(n,e,t,i,r,s,a,o,l){if(nS.apply(this,arguments),To){if(To){var c=Dc;To=!1,Dc=null}else throw Error(re(198));Fc||(Fc=!0,wf=c)}}function Ls(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Gv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function um(n){if(Ls(n)!==n)throw Error(re(188))}function rS(n){var e=n.alternate;if(!e){if(e=Ls(n),e===null)throw Error(re(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return um(r),n;if(s===i)return um(r),e;s=s.sibling}throw Error(re(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(re(189))}}if(t.alternate!==i)throw Error(re(190))}if(t.tag!==3)throw Error(re(188));return t.stateNode.current===t?n:e}function Hv(n){return n=rS(n),n!==null?Vv(n):null}function Vv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Vv(n);if(e!==null)return e;n=n.sibling}return null}var Wv=Nn.unstable_scheduleCallback,dm=Nn.unstable_cancelCallback,sS=Nn.unstable_shouldYield,aS=Nn.unstable_requestPaint,gt=Nn.unstable_now,oS=Nn.unstable_getCurrentPriorityLevel,zh=Nn.unstable_ImmediatePriority,jv=Nn.unstable_UserBlockingPriority,Nc=Nn.unstable_NormalPriority,lS=Nn.unstable_LowPriority,Xv=Nn.unstable_IdlePriority,_u=null,Ei=null;function cS(n){if(Ei&&typeof Ei.onCommitFiberRoot=="function")try{Ei.onCommitFiberRoot(_u,n,void 0,(n.current.flags&128)===128)}catch{}}var fi=Math.clz32?Math.clz32:fS,uS=Math.log,dS=Math.LN2;function fS(n){return n>>>=0,n===0?32:31-(uS(n)/dS|0)|0}var Pl=64,Dl=4194304;function yo(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ic(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=yo(o):(s&=a,s!==0&&(i=yo(s)))}else a=t&~r,a!==0?i=yo(a):s!==0&&(i=yo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-fi(e),r=1<<t,i|=n[t],e&=~r;return i}function hS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-fi(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=hS(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function Tf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function $v(){var n=Pl;return Pl<<=1,!(Pl&4194240)&&(Pl=64),n}function Zu(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function gl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-fi(e),n[e]=t}function mS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-fi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Gh(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-fi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var We=0;function qv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Yv,Hh,Kv,Zv,Qv,Uf=!1,Fl=[],vr=null,xr=null,yr=null,Ho=new Map,Vo=new Map,cr=[],_S="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function fm(n,e){switch(n){case"focusin":case"focusout":vr=null;break;case"dragenter":case"dragleave":xr=null;break;case"mouseover":case"mouseout":yr=null;break;case"pointerover":case"pointerout":Ho.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Vo.delete(e.pointerId)}}function io(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=xl(e),e!==null&&Hh(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function gS(n,e,t,i,r){switch(e){case"focusin":return vr=io(vr,n,e,t,i,r),!0;case"dragenter":return xr=io(xr,n,e,t,i,r),!0;case"mouseover":return yr=io(yr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Ho.set(s,io(Ho.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Vo.set(s,io(Vo.get(s)||null,n,e,t,i,r)),!0}return!1}function Jv(n){var e=is(n.target);if(e!==null){var t=Ls(e);if(t!==null){if(e=t.tag,e===13){if(e=Gv(t),e!==null){n.blockedOn=e,Qv(n.priority,function(){Kv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function _c(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Cf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Mf=i,t.target.dispatchEvent(i),Mf=null}else return e=xl(t),e!==null&&Hh(e),n.blockedOn=t,!1;e.shift()}return!0}function hm(n,e,t){_c(n)&&t.delete(e)}function vS(){Uf=!1,vr!==null&&_c(vr)&&(vr=null),xr!==null&&_c(xr)&&(xr=null),yr!==null&&_c(yr)&&(yr=null),Ho.forEach(hm),Vo.forEach(hm)}function ro(n,e){n.blockedOn===e&&(n.blockedOn=null,Uf||(Uf=!0,Nn.unstable_scheduleCallback(Nn.unstable_NormalPriority,vS)))}function Wo(n){function e(r){return ro(r,n)}if(0<Fl.length){ro(Fl[0],n);for(var t=1;t<Fl.length;t++){var i=Fl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(vr!==null&&ro(vr,n),xr!==null&&ro(xr,n),yr!==null&&ro(yr,n),Ho.forEach(e),Vo.forEach(e),t=0;t<cr.length;t++)i=cr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<cr.length&&(t=cr[0],t.blockedOn===null);)Jv(t),t.blockedOn===null&&cr.shift()}var va=Qi.ReactCurrentBatchConfig,kc=!0;function xS(n,e,t,i){var r=We,s=va.transition;va.transition=null;try{We=1,Vh(n,e,t,i)}finally{We=r,va.transition=s}}function yS(n,e,t,i){var r=We,s=va.transition;va.transition=null;try{We=4,Vh(n,e,t,i)}finally{We=r,va.transition=s}}function Vh(n,e,t,i){if(kc){var r=Cf(n,e,t,i);if(r===null)od(n,e,i,Oc,t),fm(n,i);else if(gS(r,n,e,t,i))i.stopPropagation();else if(fm(n,i),e&4&&-1<_S.indexOf(n)){for(;r!==null;){var s=xl(r);if(s!==null&&Yv(s),s=Cf(n,e,t,i),s===null&&od(n,e,i,Oc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else od(n,e,i,null,t)}}var Oc=null;function Cf(n,e,t,i){if(Oc=null,n=Bh(i),n=is(n),n!==null)if(e=Ls(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Gv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Oc=n,null}function e0(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(oS()){case zh:return 1;case jv:return 4;case Nc:case lS:return 16;case Xv:return 536870912;default:return 16}default:return 16}}var dr=null,Wh=null,gc=null;function t0(){if(gc)return gc;var n,e=Wh,t=e.length,i,r="value"in dr?dr.value:dr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return gc=r.slice(n,1<i?1-i:void 0)}function vc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Nl(){return!0}function pm(){return!1}function Bn(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Nl:pm,this.isPropagationStopped=pm,this}return ct(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Nl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Nl)},persist:function(){},isPersistent:Nl}),e}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jh=Bn(Xa),vl=ct({},Xa,{view:0,detail:0}),bS=Bn(vl),Qu,Ju,so,gu=ct({},vl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xh,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==so&&(so&&n.type==="mousemove"?(Qu=n.screenX-so.screenX,Ju=n.screenY-so.screenY):Ju=Qu=0,so=n),Qu)},movementY:function(n){return"movementY"in n?n.movementY:Ju}}),mm=Bn(gu),SS=ct({},gu,{dataTransfer:0}),MS=Bn(SS),RS=ct({},vl,{relatedTarget:0}),ed=Bn(RS),ES=ct({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),wS=Bn(ES),TS=ct({},Xa,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),US=Bn(TS),CS=ct({},Xa,{data:0}),_m=Bn(CS),LS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},AS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},PS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function DS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=PS[n])?!!e[n]:!1}function Xh(){return DS}var FS=ct({},vl,{key:function(n){if(n.key){var e=LS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=vc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?AS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xh,charCode:function(n){return n.type==="keypress"?vc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?vc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),NS=Bn(FS),IS=ct({},gu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gm=Bn(IS),kS=ct({},vl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xh}),OS=Bn(kS),BS=ct({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),zS=Bn(BS),GS=ct({},gu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),HS=Bn(GS),VS=[9,13,27,32],$h=Xi&&"CompositionEvent"in window,Uo=null;Xi&&"documentMode"in document&&(Uo=document.documentMode);var WS=Xi&&"TextEvent"in window&&!Uo,n0=Xi&&(!$h||Uo&&8<Uo&&11>=Uo),vm=" ",xm=!1;function i0(n,e){switch(n){case"keyup":return VS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function r0(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var na=!1;function jS(n,e){switch(n){case"compositionend":return r0(e);case"keypress":return e.which!==32?null:(xm=!0,vm);case"textInput":return n=e.data,n===vm&&xm?null:n;default:return null}}function XS(n,e){if(na)return n==="compositionend"||!$h&&i0(n,e)?(n=t0(),gc=Wh=dr=null,na=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return n0&&e.locale!=="ko"?null:e.data;default:return null}}var $S={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ym(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!$S[n.type]:e==="textarea"}function s0(n,e,t,i){Iv(i),e=Bc(e,"onChange"),0<e.length&&(t=new jh("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Co=null,jo=null;function qS(n){_0(n,0)}function vu(n){var e=sa(n);if(Cv(e))return n}function YS(n,e){if(n==="change")return e}var a0=!1;if(Xi){var td;if(Xi){var nd="oninput"in document;if(!nd){var bm=document.createElement("div");bm.setAttribute("oninput","return;"),nd=typeof bm.oninput=="function"}td=nd}else td=!1;a0=td&&(!document.documentMode||9<document.documentMode)}function Sm(){Co&&(Co.detachEvent("onpropertychange",o0),jo=Co=null)}function o0(n){if(n.propertyName==="value"&&vu(jo)){var e=[];s0(e,jo,n,Bh(n)),zv(qS,e)}}function KS(n,e,t){n==="focusin"?(Sm(),Co=e,jo=t,Co.attachEvent("onpropertychange",o0)):n==="focusout"&&Sm()}function ZS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return vu(jo)}function QS(n,e){if(n==="click")return vu(e)}function JS(n,e){if(n==="input"||n==="change")return vu(e)}function eM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var pi=typeof Object.is=="function"?Object.is:eM;function Xo(n,e){if(pi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!df.call(e,r)||!pi(n[r],e[r]))return!1}return!0}function Mm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Rm(n,e){var t=Mm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Mm(t)}}function l0(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?l0(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function c0(){for(var n=window,e=Pc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Pc(n.document)}return e}function qh(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function tM(n){var e=c0(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&l0(t.ownerDocument.documentElement,t)){if(i!==null&&qh(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Rm(t,s);var a=Rm(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var nM=Xi&&"documentMode"in document&&11>=document.documentMode,ia=null,Lf=null,Lo=null,Af=!1;function Em(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Af||ia==null||ia!==Pc(i)||(i=ia,"selectionStart"in i&&qh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Lo&&Xo(Lo,i)||(Lo=i,i=Bc(Lf,"onSelect"),0<i.length&&(e=new jh("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=ia)))}function Il(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var ra={animationend:Il("Animation","AnimationEnd"),animationiteration:Il("Animation","AnimationIteration"),animationstart:Il("Animation","AnimationStart"),transitionend:Il("Transition","TransitionEnd")},id={},u0={};Xi&&(u0=document.createElement("div").style,"AnimationEvent"in window||(delete ra.animationend.animation,delete ra.animationiteration.animation,delete ra.animationstart.animation),"TransitionEvent"in window||delete ra.transitionend.transition);function xu(n){if(id[n])return id[n];if(!ra[n])return n;var e=ra[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in u0)return id[n]=e[t];return n}var d0=xu("animationend"),f0=xu("animationiteration"),h0=xu("animationstart"),p0=xu("transitionend"),m0=new Map,wm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function kr(n,e){m0.set(n,e),Cs(e,[n])}for(var rd=0;rd<wm.length;rd++){var sd=wm[rd],iM=sd.toLowerCase(),rM=sd[0].toUpperCase()+sd.slice(1);kr(iM,"on"+rM)}kr(d0,"onAnimationEnd");kr(f0,"onAnimationIteration");kr(h0,"onAnimationStart");kr("dblclick","onDoubleClick");kr("focusin","onFocus");kr("focusout","onBlur");kr(p0,"onTransitionEnd");Ta("onMouseEnter",["mouseout","mouseover"]);Ta("onMouseLeave",["mouseout","mouseover"]);Ta("onPointerEnter",["pointerout","pointerover"]);Ta("onPointerLeave",["pointerout","pointerover"]);Cs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Cs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Cs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Cs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Cs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Cs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sM=new Set("cancel close invalid load scroll toggle".split(" ").concat(bo));function Tm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,iS(i,e,void 0,n),n.currentTarget=null}function _0(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Tm(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Tm(r,o,c),s=l}}}if(Fc)throw n=wf,Fc=!1,wf=null,n}function et(n,e){var t=e[If];t===void 0&&(t=e[If]=new Set);var i=n+"__bubble";t.has(i)||(g0(e,n,2,!1),t.add(i))}function ad(n,e,t){var i=0;e&&(i|=4),g0(t,n,i,e)}var kl="_reactListening"+Math.random().toString(36).slice(2);function $o(n){if(!n[kl]){n[kl]=!0,Rv.forEach(function(t){t!=="selectionchange"&&(sM.has(t)||ad(t,!1,n),ad(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[kl]||(e[kl]=!0,ad("selectionchange",!1,e))}}function g0(n,e,t,i){switch(e0(e)){case 1:var r=xS;break;case 4:r=yS;break;default:r=Vh}t=r.bind(null,e,t,n),r=void 0,!Ef||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function od(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=is(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}zv(function(){var c=s,u=Bh(t),d=[];e:{var f=m0.get(n);if(f!==void 0){var p=jh,g=n;switch(n){case"keypress":if(vc(t)===0)break e;case"keydown":case"keyup":p=NS;break;case"focusin":g="focus",p=ed;break;case"focusout":g="blur",p=ed;break;case"beforeblur":case"afterblur":p=ed;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=mm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=MS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=OS;break;case d0:case f0:case h0:p=wS;break;case p0:p=zS;break;case"scroll":p=bS;break;case"wheel":p=HS;break;case"copy":case"cut":case"paste":p=US;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=gm}var m=(e&4)!==0,_=!m&&n==="scroll",h=m?f!==null?f+"Capture":null:f;m=[];for(var v=c,x;v!==null;){x=v;var S=x.stateNode;if(x.tag===5&&S!==null&&(x=S,h!==null&&(S=Go(v,h),S!=null&&m.push(qo(v,S,x)))),_)break;v=v.return}0<m.length&&(f=new p(f,g,null,t,u),d.push({event:f,listeners:m}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==Mf&&(g=t.relatedTarget||t.fromElement)&&(is(g)||g[$i]))break e;if((p||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=c,g=g?is(g):null,g!==null&&(_=Ls(g),g!==_||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=c),p!==g)){if(m=mm,S="onMouseLeave",h="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(m=gm,S="onPointerLeave",h="onPointerEnter",v="pointer"),_=p==null?f:sa(p),x=g==null?f:sa(g),f=new m(S,v+"leave",p,t,u),f.target=_,f.relatedTarget=x,S=null,is(u)===c&&(m=new m(h,v+"enter",g,t,u),m.target=x,m.relatedTarget=_,S=m),_=S,p&&g)t:{for(m=p,h=g,v=0,x=m;x;x=Ds(x))v++;for(x=0,S=h;S;S=Ds(S))x++;for(;0<v-x;)m=Ds(m),v--;for(;0<x-v;)h=Ds(h),x--;for(;v--;){if(m===h||h!==null&&m===h.alternate)break t;m=Ds(m),h=Ds(h)}m=null}else m=null;p!==null&&Um(d,f,p,m,!1),g!==null&&_!==null&&Um(d,_,g,m,!0)}}e:{if(f=c?sa(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var M=YS;else if(ym(f))if(a0)M=JS;else{M=ZS;var R=KS}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(M=QS);if(M&&(M=M(n,c))){s0(d,M,t,u);break e}R&&R(n,f,c),n==="focusout"&&(R=f._wrapperState)&&R.controlled&&f.type==="number"&&vf(f,"number",f.value)}switch(R=c?sa(c):window,n){case"focusin":(ym(R)||R.contentEditable==="true")&&(ia=R,Lf=c,Lo=null);break;case"focusout":Lo=Lf=ia=null;break;case"mousedown":Af=!0;break;case"contextmenu":case"mouseup":case"dragend":Af=!1,Em(d,t,u);break;case"selectionchange":if(nM)break;case"keydown":case"keyup":Em(d,t,u)}var E;if($h)e:{switch(n){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else na?i0(n,t)&&(L="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(L="onCompositionStart");L&&(n0&&t.locale!=="ko"&&(na||L!=="onCompositionStart"?L==="onCompositionEnd"&&na&&(E=t0()):(dr=u,Wh="value"in dr?dr.value:dr.textContent,na=!0)),R=Bc(c,L),0<R.length&&(L=new _m(L,n,null,t,u),d.push({event:L,listeners:R}),E?L.data=E:(E=r0(t),E!==null&&(L.data=E)))),(E=WS?jS(n,t):XS(n,t))&&(c=Bc(c,"onBeforeInput"),0<c.length&&(u=new _m("onBeforeInput","beforeinput",null,t,u),d.push({event:u,listeners:c}),u.data=E))}_0(d,e)})}function qo(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Bc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Go(n,t),s!=null&&i.unshift(qo(n,s,r)),s=Go(n,e),s!=null&&i.push(qo(n,s,r))),n=n.return}return i}function Ds(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Um(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=Go(t,s),l!=null&&a.unshift(qo(t,l,o))):r||(l=Go(t,s),l!=null&&a.push(qo(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var aM=/\r\n?/g,oM=/\u0000|\uFFFD/g;function Cm(n){return(typeof n=="string"?n:""+n).replace(aM,`
`).replace(oM,"")}function Ol(n,e,t){if(e=Cm(e),Cm(n)!==e&&t)throw Error(re(425))}function zc(){}var Pf=null,Df=null;function Ff(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Nf=typeof setTimeout=="function"?setTimeout:void 0,lM=typeof clearTimeout=="function"?clearTimeout:void 0,Lm=typeof Promise=="function"?Promise:void 0,cM=typeof queueMicrotask=="function"?queueMicrotask:typeof Lm<"u"?function(n){return Lm.resolve(null).then(n).catch(uM)}:Nf;function uM(n){setTimeout(function(){throw n})}function ld(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Wo(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Wo(e)}function br(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Am(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var $a=Math.random().toString(36).slice(2),bi="__reactFiber$"+$a,Yo="__reactProps$"+$a,$i="__reactContainer$"+$a,If="__reactEvents$"+$a,dM="__reactListeners$"+$a,fM="__reactHandles$"+$a;function is(n){var e=n[bi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[$i]||t[bi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Am(n);n!==null;){if(t=n[bi])return t;n=Am(n)}return e}n=t,t=n.parentNode}return null}function xl(n){return n=n[bi]||n[$i],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function sa(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(re(33))}function yu(n){return n[Yo]||null}var kf=[],aa=-1;function Or(n){return{current:n}}function tt(n){0>aa||(n.current=kf[aa],kf[aa]=null,aa--)}function Je(n,e){aa++,kf[aa]=n.current,n.current=e}var Pr={},Kt=Or(Pr),fn=Or(!1),bs=Pr;function Ua(n,e){var t=n.type.contextTypes;if(!t)return Pr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function hn(n){return n=n.childContextTypes,n!=null}function Gc(){tt(fn),tt(Kt)}function Pm(n,e,t){if(Kt.current!==Pr)throw Error(re(168));Je(Kt,e),Je(fn,t)}function v0(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(re(108,Kb(n)||"Unknown",r));return ct({},t,i)}function Hc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Pr,bs=Kt.current,Je(Kt,n),Je(fn,fn.current),!0}function Dm(n,e,t){var i=n.stateNode;if(!i)throw Error(re(169));t?(n=v0(n,e,bs),i.__reactInternalMemoizedMergedChildContext=n,tt(fn),tt(Kt),Je(Kt,n)):tt(fn),Je(fn,t)}var Bi=null,bu=!1,cd=!1;function x0(n){Bi===null?Bi=[n]:Bi.push(n)}function hM(n){bu=!0,x0(n)}function Br(){if(!cd&&Bi!==null){cd=!0;var n=0,e=We;try{var t=Bi;for(We=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Bi=null,bu=!1}catch(r){throw Bi!==null&&(Bi=Bi.slice(n+1)),Wv(zh,Br),r}finally{We=e,cd=!1}}return null}var oa=[],la=0,Vc=null,Wc=0,Vn=[],Wn=0,Ss=null,Hi=1,Vi="";function Zr(n,e){oa[la++]=Wc,oa[la++]=Vc,Vc=n,Wc=e}function y0(n,e,t){Vn[Wn++]=Hi,Vn[Wn++]=Vi,Vn[Wn++]=Ss,Ss=n;var i=Hi;n=Vi;var r=32-fi(i)-1;i&=~(1<<r),t+=1;var s=32-fi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Hi=1<<32-fi(e)+r|t<<r|i,Vi=s+n}else Hi=1<<s|t<<r|i,Vi=n}function Yh(n){n.return!==null&&(Zr(n,1),y0(n,1,0))}function Kh(n){for(;n===Vc;)Vc=oa[--la],oa[la]=null,Wc=oa[--la],oa[la]=null;for(;n===Ss;)Ss=Vn[--Wn],Vn[Wn]=null,Vi=Vn[--Wn],Vn[Wn]=null,Hi=Vn[--Wn],Vn[Wn]=null}var Pn=null,Cn=null,nt=!1,li=null;function b0(n,e){var t=qn(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Fm(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Pn=n,Cn=br(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Pn=n,Cn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ss!==null?{id:Hi,overflow:Vi}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=qn(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Pn=n,Cn=null,!0):!1;default:return!1}}function Of(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Bf(n){if(nt){var e=Cn;if(e){var t=e;if(!Fm(n,e)){if(Of(n))throw Error(re(418));e=br(t.nextSibling);var i=Pn;e&&Fm(n,e)?b0(i,t):(n.flags=n.flags&-4097|2,nt=!1,Pn=n)}}else{if(Of(n))throw Error(re(418));n.flags=n.flags&-4097|2,nt=!1,Pn=n}}}function Nm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Pn=n}function Bl(n){if(n!==Pn)return!1;if(!nt)return Nm(n),nt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Ff(n.type,n.memoizedProps)),e&&(e=Cn)){if(Of(n))throw S0(),Error(re(418));for(;e;)b0(n,e),e=br(e.nextSibling)}if(Nm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(re(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Cn=br(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Cn=null}}else Cn=Pn?br(n.stateNode.nextSibling):null;return!0}function S0(){for(var n=Cn;n;)n=br(n.nextSibling)}function Ca(){Cn=Pn=null,nt=!1}function Zh(n){li===null?li=[n]:li.push(n)}var pM=Qi.ReactCurrentBatchConfig;function ao(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(re(309));var i=t.stateNode}if(!i)throw Error(re(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(re(284));if(!t._owner)throw Error(re(290,n))}return n}function zl(n,e){throw n=Object.prototype.toString.call(e),Error(re(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Im(n){var e=n._init;return e(n._payload)}function M0(n){function e(h,v){if(n){var x=h.deletions;x===null?(h.deletions=[v],h.flags|=16):x.push(v)}}function t(h,v){if(!n)return null;for(;v!==null;)e(h,v),v=v.sibling;return null}function i(h,v){for(h=new Map;v!==null;)v.key!==null?h.set(v.key,v):h.set(v.index,v),v=v.sibling;return h}function r(h,v){return h=Er(h,v),h.index=0,h.sibling=null,h}function s(h,v,x){return h.index=x,n?(x=h.alternate,x!==null?(x=x.index,x<v?(h.flags|=2,v):x):(h.flags|=2,v)):(h.flags|=1048576,v)}function a(h){return n&&h.alternate===null&&(h.flags|=2),h}function o(h,v,x,S){return v===null||v.tag!==6?(v=_d(x,h.mode,S),v.return=h,v):(v=r(v,x),v.return=h,v)}function l(h,v,x,S){var M=x.type;return M===ta?u(h,v,x.props.children,S,x.key):v!==null&&(v.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===or&&Im(M)===v.type)?(S=r(v,x.props),S.ref=ao(h,v,x),S.return=h,S):(S=Ec(x.type,x.key,x.props,null,h.mode,S),S.ref=ao(h,v,x),S.return=h,S)}function c(h,v,x,S){return v===null||v.tag!==4||v.stateNode.containerInfo!==x.containerInfo||v.stateNode.implementation!==x.implementation?(v=gd(x,h.mode,S),v.return=h,v):(v=r(v,x.children||[]),v.return=h,v)}function u(h,v,x,S,M){return v===null||v.tag!==7?(v=us(x,h.mode,S,M),v.return=h,v):(v=r(v,x),v.return=h,v)}function d(h,v,x){if(typeof v=="string"&&v!==""||typeof v=="number")return v=_d(""+v,h.mode,x),v.return=h,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Cl:return x=Ec(v.type,v.key,v.props,null,h.mode,x),x.ref=ao(h,null,v),x.return=h,x;case ea:return v=gd(v,h.mode,x),v.return=h,v;case or:var S=v._init;return d(h,S(v._payload),x)}if(xo(v)||to(v))return v=us(v,h.mode,x,null),v.return=h,v;zl(h,v)}return null}function f(h,v,x,S){var M=v!==null?v.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return M!==null?null:o(h,v,""+x,S);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Cl:return x.key===M?l(h,v,x,S):null;case ea:return x.key===M?c(h,v,x,S):null;case or:return M=x._init,f(h,v,M(x._payload),S)}if(xo(x)||to(x))return M!==null?null:u(h,v,x,S,null);zl(h,x)}return null}function p(h,v,x,S,M){if(typeof S=="string"&&S!==""||typeof S=="number")return h=h.get(x)||null,o(v,h,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Cl:return h=h.get(S.key===null?x:S.key)||null,l(v,h,S,M);case ea:return h=h.get(S.key===null?x:S.key)||null,c(v,h,S,M);case or:var R=S._init;return p(h,v,x,R(S._payload),M)}if(xo(S)||to(S))return h=h.get(x)||null,u(v,h,S,M,null);zl(v,S)}return null}function g(h,v,x,S){for(var M=null,R=null,E=v,L=v=0,b=null;E!==null&&L<x.length;L++){E.index>L?(b=E,E=null):b=E.sibling;var w=f(h,E,x[L],S);if(w===null){E===null&&(E=b);break}n&&E&&w.alternate===null&&e(h,E),v=s(w,v,L),R===null?M=w:R.sibling=w,R=w,E=b}if(L===x.length)return t(h,E),nt&&Zr(h,L),M;if(E===null){for(;L<x.length;L++)E=d(h,x[L],S),E!==null&&(v=s(E,v,L),R===null?M=E:R.sibling=E,R=E);return nt&&Zr(h,L),M}for(E=i(h,E);L<x.length;L++)b=p(E,h,L,x[L],S),b!==null&&(n&&b.alternate!==null&&E.delete(b.key===null?L:b.key),v=s(b,v,L),R===null?M=b:R.sibling=b,R=b);return n&&E.forEach(function($){return e(h,$)}),nt&&Zr(h,L),M}function m(h,v,x,S){var M=to(x);if(typeof M!="function")throw Error(re(150));if(x=M.call(x),x==null)throw Error(re(151));for(var R=M=null,E=v,L=v=0,b=null,w=x.next();E!==null&&!w.done;L++,w=x.next()){E.index>L?(b=E,E=null):b=E.sibling;var $=f(h,E,w.value,S);if($===null){E===null&&(E=b);break}n&&E&&$.alternate===null&&e(h,E),v=s($,v,L),R===null?M=$:R.sibling=$,R=$,E=b}if(w.done)return t(h,E),nt&&Zr(h,L),M;if(E===null){for(;!w.done;L++,w=x.next())w=d(h,w.value,S),w!==null&&(v=s(w,v,L),R===null?M=w:R.sibling=w,R=w);return nt&&Zr(h,L),M}for(E=i(h,E);!w.done;L++,w=x.next())w=p(E,h,L,w.value,S),w!==null&&(n&&w.alternate!==null&&E.delete(w.key===null?L:w.key),v=s(w,v,L),R===null?M=w:R.sibling=w,R=w);return n&&E.forEach(function(j){return e(h,j)}),nt&&Zr(h,L),M}function _(h,v,x,S){if(typeof x=="object"&&x!==null&&x.type===ta&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Cl:e:{for(var M=x.key,R=v;R!==null;){if(R.key===M){if(M=x.type,M===ta){if(R.tag===7){t(h,R.sibling),v=r(R,x.props.children),v.return=h,h=v;break e}}else if(R.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===or&&Im(M)===R.type){t(h,R.sibling),v=r(R,x.props),v.ref=ao(h,R,x),v.return=h,h=v;break e}t(h,R);break}else e(h,R);R=R.sibling}x.type===ta?(v=us(x.props.children,h.mode,S,x.key),v.return=h,h=v):(S=Ec(x.type,x.key,x.props,null,h.mode,S),S.ref=ao(h,v,x),S.return=h,h=S)}return a(h);case ea:e:{for(R=x.key;v!==null;){if(v.key===R)if(v.tag===4&&v.stateNode.containerInfo===x.containerInfo&&v.stateNode.implementation===x.implementation){t(h,v.sibling),v=r(v,x.children||[]),v.return=h,h=v;break e}else{t(h,v);break}else e(h,v);v=v.sibling}v=gd(x,h.mode,S),v.return=h,h=v}return a(h);case or:return R=x._init,_(h,v,R(x._payload),S)}if(xo(x))return g(h,v,x,S);if(to(x))return m(h,v,x,S);zl(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,v!==null&&v.tag===6?(t(h,v.sibling),v=r(v,x),v.return=h,h=v):(t(h,v),v=_d(x,h.mode,S),v.return=h,h=v),a(h)):t(h,v)}return _}var La=M0(!0),R0=M0(!1),jc=Or(null),Xc=null,ca=null,Qh=null;function Jh(){Qh=ca=Xc=null}function ep(n){var e=jc.current;tt(jc),n._currentValue=e}function zf(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function xa(n,e){Xc=n,Qh=ca=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(dn=!0),n.firstContext=null)}function Qn(n){var e=n._currentValue;if(Qh!==n)if(n={context:n,memoizedValue:e,next:null},ca===null){if(Xc===null)throw Error(re(308));ca=n,Xc.dependencies={lanes:0,firstContext:n}}else ca=ca.next=n;return e}var rs=null;function tp(n){rs===null?rs=[n]:rs.push(n)}function E0(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,tp(e)):(t.next=r.next,r.next=t),e.interleaved=t,qi(n,i)}function qi(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var lr=!1;function np(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function w0(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Wi(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Sr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,He&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,qi(n,t)}return r=i.interleaved,r===null?(e.next=e,tp(i)):(e.next=r.next,r.next=e),i.interleaved=e,qi(n,t)}function xc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Gh(n,t)}}function km(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function $c(n,e,t,i){var r=n.updateQueue;lr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var u=n.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==a&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;a=0,u=c=l=null,o=s;do{var f=o.lane,p=o.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=n,m=o;switch(f=e,p=t,m.tag){case 1:if(g=m.payload,typeof g=="function"){d=g.call(p,d,f);break e}d=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=m.payload,f=typeof g=="function"?g.call(p,d,f):g,f==null)break e;d=ct({},d,f);break e;case 2:lr=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[o]:f.push(o))}else p={eventTime:p,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=p,l=d):u=u.next=p,a|=f;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Rs|=a,n.lanes=a,n.memoizedState=d}}function Om(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(re(191,r));r.call(i)}}}var yl={},wi=Or(yl),Ko=Or(yl),Zo=Or(yl);function ss(n){if(n===yl)throw Error(re(174));return n}function ip(n,e){switch(Je(Zo,e),Je(Ko,n),Je(wi,yl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:yf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=yf(e,n)}tt(wi),Je(wi,e)}function Aa(){tt(wi),tt(Ko),tt(Zo)}function T0(n){ss(Zo.current);var e=ss(wi.current),t=yf(e,n.type);e!==t&&(Je(Ko,n),Je(wi,t))}function rp(n){Ko.current===n&&(tt(wi),tt(Ko))}var st=Or(0);function qc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ud=[];function sp(){for(var n=0;n<ud.length;n++)ud[n]._workInProgressVersionPrimary=null;ud.length=0}var yc=Qi.ReactCurrentDispatcher,dd=Qi.ReactCurrentBatchConfig,Ms=0,lt=null,Rt=null,Pt=null,Yc=!1,Ao=!1,Qo=0,mM=0;function Ht(){throw Error(re(321))}function ap(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!pi(n[t],e[t]))return!1;return!0}function op(n,e,t,i,r,s){if(Ms=s,lt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,yc.current=n===null||n.memoizedState===null?xM:yM,n=t(i,r),Ao){s=0;do{if(Ao=!1,Qo=0,25<=s)throw Error(re(301));s+=1,Pt=Rt=null,e.updateQueue=null,yc.current=bM,n=t(i,r)}while(Ao)}if(yc.current=Kc,e=Rt!==null&&Rt.next!==null,Ms=0,Pt=Rt=lt=null,Yc=!1,e)throw Error(re(300));return n}function lp(){var n=Qo!==0;return Qo=0,n}function vi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Pt===null?lt.memoizedState=Pt=n:Pt=Pt.next=n,Pt}function Jn(){if(Rt===null){var n=lt.alternate;n=n!==null?n.memoizedState:null}else n=Rt.next;var e=Pt===null?lt.memoizedState:Pt.next;if(e!==null)Pt=e,Rt=n;else{if(n===null)throw Error(re(310));Rt=n,n={memoizedState:Rt.memoizedState,baseState:Rt.baseState,baseQueue:Rt.baseQueue,queue:Rt.queue,next:null},Pt===null?lt.memoizedState=Pt=n:Pt=Pt.next=n}return Pt}function Jo(n,e){return typeof e=="function"?e(n):e}function fd(n){var e=Jn(),t=e.queue;if(t===null)throw Error(re(311));t.lastRenderedReducer=n;var i=Rt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var u=c.lane;if((Ms&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var d={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=d,a=i):l=l.next=d,lt.lanes|=u,Rs|=u}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,pi(i,e.memoizedState)||(dn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,lt.lanes|=s,Rs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function hd(n){var e=Jn(),t=e.queue;if(t===null)throw Error(re(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);pi(s,e.memoizedState)||(dn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function U0(){}function C0(n,e){var t=lt,i=Jn(),r=e(),s=!pi(i.memoizedState,r);if(s&&(i.memoizedState=r,dn=!0),i=i.queue,cp(P0.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||Pt!==null&&Pt.memoizedState.tag&1){if(t.flags|=2048,el(9,A0.bind(null,t,i,r,e),void 0,null),Ft===null)throw Error(re(349));Ms&30||L0(t,e,r)}return r}function L0(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=lt.updateQueue,e===null?(e={lastEffect:null,stores:null},lt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function A0(n,e,t,i){e.value=t,e.getSnapshot=i,D0(e)&&F0(n)}function P0(n,e,t){return t(function(){D0(e)&&F0(n)})}function D0(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!pi(n,t)}catch{return!0}}function F0(n){var e=qi(n,1);e!==null&&hi(e,n,1,-1)}function Bm(n){var e=vi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Jo,lastRenderedState:n},e.queue=n,n=n.dispatch=vM.bind(null,lt,n),[e.memoizedState,n]}function el(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=lt.updateQueue,e===null?(e={lastEffect:null,stores:null},lt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function N0(){return Jn().memoizedState}function bc(n,e,t,i){var r=vi();lt.flags|=n,r.memoizedState=el(1|e,t,void 0,i===void 0?null:i)}function Su(n,e,t,i){var r=Jn();i=i===void 0?null:i;var s=void 0;if(Rt!==null){var a=Rt.memoizedState;if(s=a.destroy,i!==null&&ap(i,a.deps)){r.memoizedState=el(e,t,s,i);return}}lt.flags|=n,r.memoizedState=el(1|e,t,s,i)}function zm(n,e){return bc(8390656,8,n,e)}function cp(n,e){return Su(2048,8,n,e)}function I0(n,e){return Su(4,2,n,e)}function k0(n,e){return Su(4,4,n,e)}function O0(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function B0(n,e,t){return t=t!=null?t.concat([n]):null,Su(4,4,O0.bind(null,e,n),t)}function up(){}function z0(n,e){var t=Jn();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&ap(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function G0(n,e){var t=Jn();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&ap(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function H0(n,e,t){return Ms&21?(pi(t,e)||(t=$v(),lt.lanes|=t,Rs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,dn=!0),n.memoizedState=t)}function _M(n,e){var t=We;We=t!==0&&4>t?t:4,n(!0);var i=dd.transition;dd.transition={};try{n(!1),e()}finally{We=t,dd.transition=i}}function V0(){return Jn().memoizedState}function gM(n,e,t){var i=Rr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},W0(n))j0(e,t);else if(t=E0(n,e,t,i),t!==null){var r=rn();hi(t,n,i,r),X0(t,e,i)}}function vM(n,e,t){var i=Rr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(W0(n))j0(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,pi(o,a)){var l=e.interleaved;l===null?(r.next=r,tp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=E0(n,e,r,i),t!==null&&(r=rn(),hi(t,n,i,r),X0(t,e,i))}}function W0(n){var e=n.alternate;return n===lt||e!==null&&e===lt}function j0(n,e){Ao=Yc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function X0(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Gh(n,t)}}var Kc={readContext:Qn,useCallback:Ht,useContext:Ht,useEffect:Ht,useImperativeHandle:Ht,useInsertionEffect:Ht,useLayoutEffect:Ht,useMemo:Ht,useReducer:Ht,useRef:Ht,useState:Ht,useDebugValue:Ht,useDeferredValue:Ht,useTransition:Ht,useMutableSource:Ht,useSyncExternalStore:Ht,useId:Ht,unstable_isNewReconciler:!1},xM={readContext:Qn,useCallback:function(n,e){return vi().memoizedState=[n,e===void 0?null:e],n},useContext:Qn,useEffect:zm,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,bc(4194308,4,O0.bind(null,e,n),t)},useLayoutEffect:function(n,e){return bc(4194308,4,n,e)},useInsertionEffect:function(n,e){return bc(4,2,n,e)},useMemo:function(n,e){var t=vi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=vi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=gM.bind(null,lt,n),[i.memoizedState,n]},useRef:function(n){var e=vi();return n={current:n},e.memoizedState=n},useState:Bm,useDebugValue:up,useDeferredValue:function(n){return vi().memoizedState=n},useTransition:function(){var n=Bm(!1),e=n[0];return n=_M.bind(null,n[1]),vi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=lt,r=vi();if(nt){if(t===void 0)throw Error(re(407));t=t()}else{if(t=e(),Ft===null)throw Error(re(349));Ms&30||L0(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,zm(P0.bind(null,i,s,n),[n]),i.flags|=2048,el(9,A0.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=vi(),e=Ft.identifierPrefix;if(nt){var t=Vi,i=Hi;t=(i&~(1<<32-fi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Qo++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=mM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},yM={readContext:Qn,useCallback:z0,useContext:Qn,useEffect:cp,useImperativeHandle:B0,useInsertionEffect:I0,useLayoutEffect:k0,useMemo:G0,useReducer:fd,useRef:N0,useState:function(){return fd(Jo)},useDebugValue:up,useDeferredValue:function(n){var e=Jn();return H0(e,Rt.memoizedState,n)},useTransition:function(){var n=fd(Jo)[0],e=Jn().memoizedState;return[n,e]},useMutableSource:U0,useSyncExternalStore:C0,useId:V0,unstable_isNewReconciler:!1},bM={readContext:Qn,useCallback:z0,useContext:Qn,useEffect:cp,useImperativeHandle:B0,useInsertionEffect:I0,useLayoutEffect:k0,useMemo:G0,useReducer:hd,useRef:N0,useState:function(){return hd(Jo)},useDebugValue:up,useDeferredValue:function(n){var e=Jn();return Rt===null?e.memoizedState=n:H0(e,Rt.memoizedState,n)},useTransition:function(){var n=hd(Jo)[0],e=Jn().memoizedState;return[n,e]},useMutableSource:U0,useSyncExternalStore:C0,useId:V0,unstable_isNewReconciler:!1};function ai(n,e){if(n&&n.defaultProps){e=ct({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Gf(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:ct({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Mu={isMounted:function(n){return(n=n._reactInternals)?Ls(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=rn(),r=Rr(n),s=Wi(i,r);s.payload=e,t!=null&&(s.callback=t),e=Sr(n,s,r),e!==null&&(hi(e,n,r,i),xc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=rn(),r=Rr(n),s=Wi(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Sr(n,s,r),e!==null&&(hi(e,n,r,i),xc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=rn(),i=Rr(n),r=Wi(t,i);r.tag=2,e!=null&&(r.callback=e),e=Sr(n,r,i),e!==null&&(hi(e,n,i,t),xc(e,n,i))}};function Gm(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Xo(t,i)||!Xo(r,s):!0}function $0(n,e,t){var i=!1,r=Pr,s=e.contextType;return typeof s=="object"&&s!==null?s=Qn(s):(r=hn(e)?bs:Kt.current,i=e.contextTypes,s=(i=i!=null)?Ua(n,r):Pr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Mu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Hm(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Mu.enqueueReplaceState(e,e.state,null)}function Hf(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},np(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Qn(s):(s=hn(e)?bs:Kt.current,r.context=Ua(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Gf(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Mu.enqueueReplaceState(r,r.state,null),$c(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Pa(n,e){try{var t="",i=e;do t+=Yb(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function pd(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Vf(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var SM=typeof WeakMap=="function"?WeakMap:Map;function q0(n,e,t){t=Wi(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Qc||(Qc=!0,Jf=i),Vf(n,e)},t}function Y0(n,e,t){t=Wi(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Vf(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Vf(n,e),typeof i!="function"&&(Mr===null?Mr=new Set([this]):Mr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function Vm(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new SM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=IM.bind(null,n,e,t),e.then(n,n))}function Wm(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function jm(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Wi(-1,1),e.tag=2,Sr(t,e,1))),t.lanes|=1),n)}var MM=Qi.ReactCurrentOwner,dn=!1;function tn(n,e,t,i){e.child=n===null?R0(e,null,t,i):La(e,n.child,t,i)}function Xm(n,e,t,i,r){t=t.render;var s=e.ref;return xa(e,r),i=op(n,e,t,i,s,r),t=lp(),n!==null&&!dn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Yi(n,e,r)):(nt&&t&&Yh(e),e.flags|=1,tn(n,e,i,r),e.child)}function $m(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!vp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,K0(n,e,s,i,r)):(n=Ec(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:Xo,t(a,i)&&n.ref===e.ref)return Yi(n,e,r)}return e.flags|=1,n=Er(s,i),n.ref=e.ref,n.return=e,e.child=n}function K0(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Xo(s,i)&&n.ref===e.ref)if(dn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(dn=!0);else return e.lanes=n.lanes,Yi(n,e,r)}return Wf(n,e,t,i,r)}function Z0(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Je(da,wn),wn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Je(da,wn),wn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Je(da,wn),wn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Je(da,wn),wn|=i;return tn(n,e,r,t),e.child}function Q0(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Wf(n,e,t,i,r){var s=hn(t)?bs:Kt.current;return s=Ua(e,s),xa(e,r),t=op(n,e,t,i,s,r),i=lp(),n!==null&&!dn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Yi(n,e,r)):(nt&&i&&Yh(e),e.flags|=1,tn(n,e,t,r),e.child)}function qm(n,e,t,i,r){if(hn(t)){var s=!0;Hc(e)}else s=!1;if(xa(e,r),e.stateNode===null)Sc(n,e),$0(e,t,i),Hf(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=t.contextType;typeof c=="object"&&c!==null?c=Qn(c):(c=hn(t)?bs:Kt.current,c=Ua(e,c));var u=t.getDerivedStateFromProps,d=typeof u=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Hm(e,a,i,c),lr=!1;var f=e.memoizedState;a.state=f,$c(e,i,a,r),l=e.memoizedState,o!==i||f!==l||fn.current||lr?(typeof u=="function"&&(Gf(e,t,u,i),l=e.memoizedState),(o=lr||Gm(e,t,o,i,f,l,c))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,w0(n,e),o=e.memoizedProps,c=e.type===e.elementType?o:ai(e.type,o),a.props=c,d=e.pendingProps,f=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=Qn(l):(l=hn(t)?bs:Kt.current,l=Ua(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==d||f!==l)&&Hm(e,a,i,l),lr=!1,f=e.memoizedState,a.state=f,$c(e,i,a,r);var g=e.memoizedState;o!==d||f!==g||fn.current||lr?(typeof p=="function"&&(Gf(e,t,p,i),g=e.memoizedState),(c=lr||Gm(e,t,c,i,f,g,l)||!1)?(u||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,g,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,g,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),a.props=i,a.state=g,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return jf(n,e,t,i,s,r)}function jf(n,e,t,i,r,s){Q0(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Dm(e,t,!1),Yi(n,e,s);i=e.stateNode,MM.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=La(e,n.child,null,s),e.child=La(e,null,o,s)):tn(n,e,o,s),e.memoizedState=i.state,r&&Dm(e,t,!0),e.child}function J0(n){var e=n.stateNode;e.pendingContext?Pm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Pm(n,e.context,!1),ip(n,e.containerInfo)}function Ym(n,e,t,i,r){return Ca(),Zh(r),e.flags|=256,tn(n,e,t,i),e.child}var Xf={dehydrated:null,treeContext:null,retryLane:0};function $f(n){return{baseLanes:n,cachePool:null,transitions:null}}function ex(n,e,t){var i=e.pendingProps,r=st.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Je(st,r&1),n===null)return Bf(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=wu(a,i,0,null),n=us(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=$f(t),e.memoizedState=Xf,n):dp(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return RM(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Er(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Er(o,s):(s=us(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?$f(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=Xf,i}return s=n.child,n=s.sibling,i=Er(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function dp(n,e){return e=wu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Gl(n,e,t,i){return i!==null&&Zh(i),La(e,n.child,null,t),n=dp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function RM(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=pd(Error(re(422))),Gl(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=wu({mode:"visible",children:i.children},r,0,null),s=us(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&La(e,n.child,null,a),e.child.memoizedState=$f(a),e.memoizedState=Xf,s);if(!(e.mode&1))return Gl(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(re(419)),i=pd(s,i,void 0),Gl(n,e,a,i)}if(o=(a&n.childLanes)!==0,dn||o){if(i=Ft,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,qi(n,r),hi(i,n,r,-1))}return gp(),i=pd(Error(re(421))),Gl(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=kM.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Cn=br(r.nextSibling),Pn=e,nt=!0,li=null,n!==null&&(Vn[Wn++]=Hi,Vn[Wn++]=Vi,Vn[Wn++]=Ss,Hi=n.id,Vi=n.overflow,Ss=e),e=dp(e,i.children),e.flags|=4096,e)}function Km(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),zf(n.return,e,t)}function md(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function tx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(tn(n,e,i.children,t),i=st.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Km(n,t,e);else if(n.tag===19)Km(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Je(st,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&qc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),md(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&qc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}md(e,!0,t,null,s);break;case"together":md(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Sc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Yi(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Rs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(re(153));if(e.child!==null){for(n=e.child,t=Er(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Er(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function EM(n,e,t){switch(e.tag){case 3:J0(e),Ca();break;case 5:T0(e);break;case 1:hn(e.type)&&Hc(e);break;case 4:ip(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Je(jc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Je(st,st.current&1),e.flags|=128,null):t&e.child.childLanes?ex(n,e,t):(Je(st,st.current&1),n=Yi(n,e,t),n!==null?n.sibling:null);Je(st,st.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return tx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Je(st,st.current),i)break;return null;case 22:case 23:return e.lanes=0,Z0(n,e,t)}return Yi(n,e,t)}var nx,qf,ix,rx;nx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};qf=function(){};ix=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ss(wi.current);var s=null;switch(t){case"input":r=_f(n,r),i=_f(n,i),s=[];break;case"select":r=ct({},r,{value:void 0}),i=ct({},i,{value:void 0}),s=[];break;case"textarea":r=xf(n,r),i=xf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=zc)}bf(t,i);var a;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Bo.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Bo.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&et("scroll",n),s||o===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};rx=function(n,e,t,i){t!==i&&(e.flags|=4)};function oo(n,e){if(!nt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Vt(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function wM(n,e,t){var i=e.pendingProps;switch(Kh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Vt(e),null;case 1:return hn(e.type)&&Gc(),Vt(e),null;case 3:return i=e.stateNode,Aa(),tt(fn),tt(Kt),sp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Bl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,li!==null&&(nh(li),li=null))),qf(n,e),Vt(e),null;case 5:rp(e);var r=ss(Zo.current);if(t=e.type,n!==null&&e.stateNode!=null)ix(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(re(166));return Vt(e),null}if(n=ss(wi.current),Bl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[bi]=e,i[Yo]=s,n=(e.mode&1)!==0,t){case"dialog":et("cancel",i),et("close",i);break;case"iframe":case"object":case"embed":et("load",i);break;case"video":case"audio":for(r=0;r<bo.length;r++)et(bo[r],i);break;case"source":et("error",i);break;case"img":case"image":case"link":et("error",i),et("load",i);break;case"details":et("toggle",i);break;case"input":sm(i,s),et("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},et("invalid",i);break;case"textarea":om(i,s),et("invalid",i)}bf(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Ol(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Ol(i.textContent,o,n),r=["children",""+o]):Bo.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&et("scroll",i)}switch(t){case"input":Ll(i),am(i,s,!0);break;case"textarea":Ll(i),lm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=zc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Pv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[bi]=e,n[Yo]=i,nx(n,e,!1,!1),e.stateNode=n;e:{switch(a=Sf(t,i),t){case"dialog":et("cancel",n),et("close",n),r=i;break;case"iframe":case"object":case"embed":et("load",n),r=i;break;case"video":case"audio":for(r=0;r<bo.length;r++)et(bo[r],n);r=i;break;case"source":et("error",n),r=i;break;case"img":case"image":case"link":et("error",n),et("load",n),r=i;break;case"details":et("toggle",n),r=i;break;case"input":sm(n,i),r=_f(n,i),et("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=ct({},i,{value:void 0}),et("invalid",n);break;case"textarea":om(n,i),r=xf(n,i),et("invalid",n);break;default:r=i}bf(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Nv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Dv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&zo(n,l):typeof l=="number"&&zo(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Bo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&et("scroll",n):l!=null&&Nh(n,s,l,a))}switch(t){case"input":Ll(n),am(n,i,!1);break;case"textarea":Ll(n),lm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Ar(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?ma(n,!!i.multiple,s,!1):i.defaultValue!=null&&ma(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=zc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Vt(e),null;case 6:if(n&&e.stateNode!=null)rx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(re(166));if(t=ss(Zo.current),ss(wi.current),Bl(e)){if(i=e.stateNode,t=e.memoizedProps,i[bi]=e,(s=i.nodeValue!==t)&&(n=Pn,n!==null))switch(n.tag){case 3:Ol(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ol(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[bi]=e,e.stateNode=i}return Vt(e),null;case 13:if(tt(st),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(nt&&Cn!==null&&e.mode&1&&!(e.flags&128))S0(),Ca(),e.flags|=98560,s=!1;else if(s=Bl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(re(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(re(317));s[bi]=e}else Ca(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Vt(e),s=!1}else li!==null&&(nh(li),li=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||st.current&1?Et===0&&(Et=3):gp())),e.updateQueue!==null&&(e.flags|=4),Vt(e),null);case 4:return Aa(),qf(n,e),n===null&&$o(e.stateNode.containerInfo),Vt(e),null;case 10:return ep(e.type._context),Vt(e),null;case 17:return hn(e.type)&&Gc(),Vt(e),null;case 19:if(tt(st),s=e.memoizedState,s===null)return Vt(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)oo(s,!1);else{if(Et!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=qc(n),a!==null){for(e.flags|=128,oo(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Je(st,st.current&1|2),e.child}n=n.sibling}s.tail!==null&&gt()>Da&&(e.flags|=128,i=!0,oo(s,!1),e.lanes=4194304)}else{if(!i)if(n=qc(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),oo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!nt)return Vt(e),null}else 2*gt()-s.renderingStartTime>Da&&t!==1073741824&&(e.flags|=128,i=!0,oo(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=gt(),e.sibling=null,t=st.current,Je(st,i?t&1|2:t&1),e):(Vt(e),null);case 22:case 23:return _p(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?wn&1073741824&&(Vt(e),e.subtreeFlags&6&&(e.flags|=8192)):Vt(e),null;case 24:return null;case 25:return null}throw Error(re(156,e.tag))}function TM(n,e){switch(Kh(e),e.tag){case 1:return hn(e.type)&&Gc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Aa(),tt(fn),tt(Kt),sp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return rp(e),null;case 13:if(tt(st),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(re(340));Ca()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return tt(st),null;case 4:return Aa(),null;case 10:return ep(e.type._context),null;case 22:case 23:return _p(),null;case 24:return null;default:return null}}var Hl=!1,Xt=!1,UM=typeof WeakSet=="function"?WeakSet:Set,fe=null;function ua(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){dt(n,e,i)}else t.current=null}function Yf(n,e,t){try{t()}catch(i){dt(n,e,i)}}var Zm=!1;function CM(n,e){if(Pf=kc,n=c0(),qh(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,c=0,u=0,d=n,f=null;t:for(;;){for(var p;d!==t||r!==0&&d.nodeType!==3||(o=a+r),d!==s||i!==0&&d.nodeType!==3||(l=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(p=d.firstChild)!==null;)f=d,d=p;for(;;){if(d===n)break t;if(f===t&&++c===r&&(o=a),f===s&&++u===i&&(l=a),(p=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=p}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Df={focusedElem:n,selectionRange:t},kc=!1,fe=e;fe!==null;)if(e=fe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,fe=n;else for(;fe!==null;){e=fe;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var m=g.memoizedProps,_=g.memoizedState,h=e.stateNode,v=h.getSnapshotBeforeUpdate(e.elementType===e.type?m:ai(e.type,m),_);h.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(re(163))}}catch(S){dt(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,fe=n;break}fe=e.return}return g=Zm,Zm=!1,g}function Po(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Yf(e,t,s)}r=r.next}while(r!==i)}}function Ru(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Kf(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function sx(n){var e=n.alternate;e!==null&&(n.alternate=null,sx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[bi],delete e[Yo],delete e[If],delete e[dM],delete e[fM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function ax(n){return n.tag===5||n.tag===3||n.tag===4}function Qm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||ax(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Zf(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=zc));else if(i!==4&&(n=n.child,n!==null))for(Zf(n,e,t),n=n.sibling;n!==null;)Zf(n,e,t),n=n.sibling}function Qf(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Qf(n,e,t),n=n.sibling;n!==null;)Qf(n,e,t),n=n.sibling}var kt=null,oi=!1;function er(n,e,t){for(t=t.child;t!==null;)ox(n,e,t),t=t.sibling}function ox(n,e,t){if(Ei&&typeof Ei.onCommitFiberUnmount=="function")try{Ei.onCommitFiberUnmount(_u,t)}catch{}switch(t.tag){case 5:Xt||ua(t,e);case 6:var i=kt,r=oi;kt=null,er(n,e,t),kt=i,oi=r,kt!==null&&(oi?(n=kt,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):kt.removeChild(t.stateNode));break;case 18:kt!==null&&(oi?(n=kt,t=t.stateNode,n.nodeType===8?ld(n.parentNode,t):n.nodeType===1&&ld(n,t),Wo(n)):ld(kt,t.stateNode));break;case 4:i=kt,r=oi,kt=t.stateNode.containerInfo,oi=!0,er(n,e,t),kt=i,oi=r;break;case 0:case 11:case 14:case 15:if(!Xt&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Yf(t,e,a),r=r.next}while(r!==i)}er(n,e,t);break;case 1:if(!Xt&&(ua(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){dt(t,e,o)}er(n,e,t);break;case 21:er(n,e,t);break;case 22:t.mode&1?(Xt=(i=Xt)||t.memoizedState!==null,er(n,e,t),Xt=i):er(n,e,t);break;default:er(n,e,t)}}function Jm(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new UM),e.forEach(function(i){var r=OM.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function ti(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:kt=o.stateNode,oi=!1;break e;case 3:kt=o.stateNode.containerInfo,oi=!0;break e;case 4:kt=o.stateNode.containerInfo,oi=!0;break e}o=o.return}if(kt===null)throw Error(re(160));ox(s,a,r),kt=null,oi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){dt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)lx(e,n),e=e.sibling}function lx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ti(e,n),_i(n),i&4){try{Po(3,n,n.return),Ru(3,n)}catch(m){dt(n,n.return,m)}try{Po(5,n,n.return)}catch(m){dt(n,n.return,m)}}break;case 1:ti(e,n),_i(n),i&512&&t!==null&&ua(t,t.return);break;case 5:if(ti(e,n),_i(n),i&512&&t!==null&&ua(t,t.return),n.flags&32){var r=n.stateNode;try{zo(r,"")}catch(m){dt(n,n.return,m)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Lv(r,s),Sf(o,a);var c=Sf(o,s);for(a=0;a<l.length;a+=2){var u=l[a],d=l[a+1];u==="style"?Nv(r,d):u==="dangerouslySetInnerHTML"?Dv(r,d):u==="children"?zo(r,d):Nh(r,u,d,c)}switch(o){case"input":gf(r,s);break;case"textarea":Av(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?ma(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?ma(r,!!s.multiple,s.defaultValue,!0):ma(r,!!s.multiple,s.multiple?[]:"",!1))}r[Yo]=s}catch(m){dt(n,n.return,m)}}break;case 6:if(ti(e,n),_i(n),i&4){if(n.stateNode===null)throw Error(re(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(m){dt(n,n.return,m)}}break;case 3:if(ti(e,n),_i(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Wo(e.containerInfo)}catch(m){dt(n,n.return,m)}break;case 4:ti(e,n),_i(n);break;case 13:ti(e,n),_i(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(pp=gt())),i&4&&Jm(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Xt=(c=Xt)||u,ti(e,n),Xt=c):ti(e,n),_i(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(fe=n,u=n.child;u!==null;){for(d=fe=u;fe!==null;){switch(f=fe,p=f.child,f.tag){case 0:case 11:case 14:case 15:Po(4,f,f.return);break;case 1:ua(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(m){dt(i,t,m)}}break;case 5:ua(f,f.return);break;case 22:if(f.memoizedState!==null){t_(d);continue}}p!==null?(p.return=f,fe=p):t_(d)}u=u.sibling}e:for(u=null,d=n;;){if(d.tag===5){if(u===null){u=d;try{r=d.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=d.stateNode,l=d.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Fv("display",a))}catch(m){dt(n,n.return,m)}}}else if(d.tag===6){if(u===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(m){dt(n,n.return,m)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;u===d&&(u=null),d=d.return}u===d&&(u=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:ti(e,n),_i(n),i&4&&Jm(n);break;case 21:break;default:ti(e,n),_i(n)}}function _i(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(ax(t)){var i=t;break e}t=t.return}throw Error(re(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(zo(r,""),i.flags&=-33);var s=Qm(n);Qf(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Qm(n);Zf(n,o,a);break;default:throw Error(re(161))}}catch(l){dt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function LM(n,e,t){fe=n,cx(n)}function cx(n,e,t){for(var i=(n.mode&1)!==0;fe!==null;){var r=fe,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Hl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Xt;o=Hl;var c=Xt;if(Hl=a,(Xt=l)&&!c)for(fe=r;fe!==null;)a=fe,l=a.child,a.tag===22&&a.memoizedState!==null?n_(r):l!==null?(l.return=a,fe=l):n_(r);for(;s!==null;)fe=s,cx(s),s=s.sibling;fe=r,Hl=o,Xt=c}e_(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,fe=s):e_(n)}}function e_(n){for(;fe!==null;){var e=fe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Xt||Ru(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Xt)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:ai(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Om(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Om(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var d=u.dehydrated;d!==null&&Wo(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(re(163))}Xt||e.flags&512&&Kf(e)}catch(f){dt(e,e.return,f)}}if(e===n){fe=null;break}if(t=e.sibling,t!==null){t.return=e.return,fe=t;break}fe=e.return}}function t_(n){for(;fe!==null;){var e=fe;if(e===n){fe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,fe=t;break}fe=e.return}}function n_(n){for(;fe!==null;){var e=fe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Ru(4,e)}catch(l){dt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){dt(e,r,l)}}var s=e.return;try{Kf(e)}catch(l){dt(e,s,l)}break;case 5:var a=e.return;try{Kf(e)}catch(l){dt(e,a,l)}}}catch(l){dt(e,e.return,l)}if(e===n){fe=null;break}var o=e.sibling;if(o!==null){o.return=e.return,fe=o;break}fe=e.return}}var AM=Math.ceil,Zc=Qi.ReactCurrentDispatcher,fp=Qi.ReactCurrentOwner,Zn=Qi.ReactCurrentBatchConfig,He=0,Ft=null,bt=null,Ot=0,wn=0,da=Or(0),Et=0,tl=null,Rs=0,Eu=0,hp=0,Do=null,ln=null,pp=0,Da=1/0,ki=null,Qc=!1,Jf=null,Mr=null,Vl=!1,fr=null,Jc=0,Fo=0,eh=null,Mc=-1,Rc=0;function rn(){return He&6?gt():Mc!==-1?Mc:Mc=gt()}function Rr(n){return n.mode&1?He&2&&Ot!==0?Ot&-Ot:pM.transition!==null?(Rc===0&&(Rc=$v()),Rc):(n=We,n!==0||(n=window.event,n=n===void 0?16:e0(n.type)),n):1}function hi(n,e,t,i){if(50<Fo)throw Fo=0,eh=null,Error(re(185));gl(n,t,i),(!(He&2)||n!==Ft)&&(n===Ft&&(!(He&2)&&(Eu|=t),Et===4&&ur(n,Ot)),pn(n,i),t===1&&He===0&&!(e.mode&1)&&(Da=gt()+500,bu&&Br()))}function pn(n,e){var t=n.callbackNode;pS(n,e);var i=Ic(n,n===Ft?Ot:0);if(i===0)t!==null&&dm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&dm(t),e===1)n.tag===0?hM(i_.bind(null,n)):x0(i_.bind(null,n)),cM(function(){!(He&6)&&Br()}),t=null;else{switch(qv(i)){case 1:t=zh;break;case 4:t=jv;break;case 16:t=Nc;break;case 536870912:t=Xv;break;default:t=Nc}t=gx(t,ux.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function ux(n,e){if(Mc=-1,Rc=0,He&6)throw Error(re(327));var t=n.callbackNode;if(ya()&&n.callbackNode!==t)return null;var i=Ic(n,n===Ft?Ot:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=eu(n,i);else{e=i;var r=He;He|=2;var s=fx();(Ft!==n||Ot!==e)&&(ki=null,Da=gt()+500,cs(n,e));do try{FM();break}catch(o){dx(n,o)}while(!0);Jh(),Zc.current=s,He=r,bt!==null?e=0:(Ft=null,Ot=0,e=Et)}if(e!==0){if(e===2&&(r=Tf(n),r!==0&&(i=r,e=th(n,r))),e===1)throw t=tl,cs(n,0),ur(n,i),pn(n,gt()),t;if(e===6)ur(n,i);else{if(r=n.current.alternate,!(i&30)&&!PM(r)&&(e=eu(n,i),e===2&&(s=Tf(n),s!==0&&(i=s,e=th(n,s))),e===1))throw t=tl,cs(n,0),ur(n,i),pn(n,gt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(re(345));case 2:Qr(n,ln,ki);break;case 3:if(ur(n,i),(i&130023424)===i&&(e=pp+500-gt(),10<e)){if(Ic(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){rn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Nf(Qr.bind(null,n,ln,ki),e);break}Qr(n,ln,ki);break;case 4:if(ur(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-fi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*AM(i/1960))-i,10<i){n.timeoutHandle=Nf(Qr.bind(null,n,ln,ki),i);break}Qr(n,ln,ki);break;case 5:Qr(n,ln,ki);break;default:throw Error(re(329))}}}return pn(n,gt()),n.callbackNode===t?ux.bind(null,n):null}function th(n,e){var t=Do;return n.current.memoizedState.isDehydrated&&(cs(n,e).flags|=256),n=eu(n,e),n!==2&&(e=ln,ln=t,e!==null&&nh(e)),n}function nh(n){ln===null?ln=n:ln.push.apply(ln,n)}function PM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!pi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ur(n,e){for(e&=~hp,e&=~Eu,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-fi(e),i=1<<t;n[t]=-1,e&=~i}}function i_(n){if(He&6)throw Error(re(327));ya();var e=Ic(n,0);if(!(e&1))return pn(n,gt()),null;var t=eu(n,e);if(n.tag!==0&&t===2){var i=Tf(n);i!==0&&(e=i,t=th(n,i))}if(t===1)throw t=tl,cs(n,0),ur(n,e),pn(n,gt()),t;if(t===6)throw Error(re(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Qr(n,ln,ki),pn(n,gt()),null}function mp(n,e){var t=He;He|=1;try{return n(e)}finally{He=t,He===0&&(Da=gt()+500,bu&&Br())}}function Es(n){fr!==null&&fr.tag===0&&!(He&6)&&ya();var e=He;He|=1;var t=Zn.transition,i=We;try{if(Zn.transition=null,We=1,n)return n()}finally{We=i,Zn.transition=t,He=e,!(He&6)&&Br()}}function _p(){wn=da.current,tt(da)}function cs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,lM(t)),bt!==null)for(t=bt.return;t!==null;){var i=t;switch(Kh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Gc();break;case 3:Aa(),tt(fn),tt(Kt),sp();break;case 5:rp(i);break;case 4:Aa();break;case 13:tt(st);break;case 19:tt(st);break;case 10:ep(i.type._context);break;case 22:case 23:_p()}t=t.return}if(Ft=n,bt=n=Er(n.current,null),Ot=wn=e,Et=0,tl=null,hp=Eu=Rs=0,ln=Do=null,rs!==null){for(e=0;e<rs.length;e++)if(t=rs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}rs=null}return n}function dx(n,e){do{var t=bt;try{if(Jh(),yc.current=Kc,Yc){for(var i=lt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Yc=!1}if(Ms=0,Pt=Rt=lt=null,Ao=!1,Qo=0,fp.current=null,t===null||t.return===null){Et=1,tl=e,bt=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=Ot,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=o,d=u.tag;if(!(u.mode&1)&&(d===0||d===11||d===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=Wm(a);if(p!==null){p.flags&=-257,jm(p,a,o,s,e),p.mode&1&&Vm(s,c,e),e=p,l=c;var g=e.updateQueue;if(g===null){var m=new Set;m.add(l),e.updateQueue=m}else g.add(l);break e}else{if(!(e&1)){Vm(s,c,e),gp();break e}l=Error(re(426))}}else if(nt&&o.mode&1){var _=Wm(a);if(_!==null){!(_.flags&65536)&&(_.flags|=256),jm(_,a,o,s,e),Zh(Pa(l,o));break e}}s=l=Pa(l,o),Et!==4&&(Et=2),Do===null?Do=[s]:Do.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=q0(s,l,e);km(s,h);break e;case 1:o=l;var v=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Mr===null||!Mr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=Y0(s,o,e);km(s,S);break e}}s=s.return}while(s!==null)}px(t)}catch(M){e=M,bt===t&&t!==null&&(bt=t=t.return);continue}break}while(!0)}function fx(){var n=Zc.current;return Zc.current=Kc,n===null?Kc:n}function gp(){(Et===0||Et===3||Et===2)&&(Et=4),Ft===null||!(Rs&268435455)&&!(Eu&268435455)||ur(Ft,Ot)}function eu(n,e){var t=He;He|=2;var i=fx();(Ft!==n||Ot!==e)&&(ki=null,cs(n,e));do try{DM();break}catch(r){dx(n,r)}while(!0);if(Jh(),He=t,Zc.current=i,bt!==null)throw Error(re(261));return Ft=null,Ot=0,Et}function DM(){for(;bt!==null;)hx(bt)}function FM(){for(;bt!==null&&!sS();)hx(bt)}function hx(n){var e=_x(n.alternate,n,wn);n.memoizedProps=n.pendingProps,e===null?px(n):bt=e,fp.current=null}function px(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=TM(t,e),t!==null){t.flags&=32767,bt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Et=6,bt=null;return}}else if(t=wM(t,e,wn),t!==null){bt=t;return}if(e=e.sibling,e!==null){bt=e;return}bt=e=n}while(e!==null);Et===0&&(Et=5)}function Qr(n,e,t){var i=We,r=Zn.transition;try{Zn.transition=null,We=1,NM(n,e,t,i)}finally{Zn.transition=r,We=i}return null}function NM(n,e,t,i){do ya();while(fr!==null);if(He&6)throw Error(re(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(re(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(mS(n,s),n===Ft&&(bt=Ft=null,Ot=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Vl||(Vl=!0,gx(Nc,function(){return ya(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Zn.transition,Zn.transition=null;var a=We;We=1;var o=He;He|=4,fp.current=null,CM(n,t),lx(t,n),tM(Df),kc=!!Pf,Df=Pf=null,n.current=t,LM(t),aS(),He=o,We=a,Zn.transition=s}else n.current=t;if(Vl&&(Vl=!1,fr=n,Jc=r),s=n.pendingLanes,s===0&&(Mr=null),cS(t.stateNode),pn(n,gt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Qc)throw Qc=!1,n=Jf,Jf=null,n;return Jc&1&&n.tag!==0&&ya(),s=n.pendingLanes,s&1?n===eh?Fo++:(Fo=0,eh=n):Fo=0,Br(),null}function ya(){if(fr!==null){var n=qv(Jc),e=Zn.transition,t=We;try{if(Zn.transition=null,We=16>n?16:n,fr===null)var i=!1;else{if(n=fr,fr=null,Jc=0,He&6)throw Error(re(331));var r=He;for(He|=4,fe=n.current;fe!==null;){var s=fe,a=s.child;if(fe.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(fe=c;fe!==null;){var u=fe;switch(u.tag){case 0:case 11:case 15:Po(8,u,s)}var d=u.child;if(d!==null)d.return=u,fe=d;else for(;fe!==null;){u=fe;var f=u.sibling,p=u.return;if(sx(u),u===c){fe=null;break}if(f!==null){f.return=p,fe=f;break}fe=p}}}var g=s.alternate;if(g!==null){var m=g.child;if(m!==null){g.child=null;do{var _=m.sibling;m.sibling=null,m=_}while(m!==null)}}fe=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,fe=a;else e:for(;fe!==null;){if(s=fe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Po(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,fe=h;break e}fe=s.return}}var v=n.current;for(fe=v;fe!==null;){a=fe;var x=a.child;if(a.subtreeFlags&2064&&x!==null)x.return=a,fe=x;else e:for(a=v;fe!==null;){if(o=fe,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Ru(9,o)}}catch(M){dt(o,o.return,M)}if(o===a){fe=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,fe=S;break e}fe=o.return}}if(He=r,Br(),Ei&&typeof Ei.onPostCommitFiberRoot=="function")try{Ei.onPostCommitFiberRoot(_u,n)}catch{}i=!0}return i}finally{We=t,Zn.transition=e}}return!1}function r_(n,e,t){e=Pa(t,e),e=q0(n,e,1),n=Sr(n,e,1),e=rn(),n!==null&&(gl(n,1,e),pn(n,e))}function dt(n,e,t){if(n.tag===3)r_(n,n,t);else for(;e!==null;){if(e.tag===3){r_(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Mr===null||!Mr.has(i))){n=Pa(t,n),n=Y0(e,n,1),e=Sr(e,n,1),n=rn(),e!==null&&(gl(e,1,n),pn(e,n));break}}e=e.return}}function IM(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=rn(),n.pingedLanes|=n.suspendedLanes&t,Ft===n&&(Ot&t)===t&&(Et===4||Et===3&&(Ot&130023424)===Ot&&500>gt()-pp?cs(n,0):hp|=t),pn(n,e)}function mx(n,e){e===0&&(n.mode&1?(e=Dl,Dl<<=1,!(Dl&130023424)&&(Dl=4194304)):e=1);var t=rn();n=qi(n,e),n!==null&&(gl(n,e,t),pn(n,t))}function kM(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),mx(n,t)}function OM(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(re(314))}i!==null&&i.delete(e),mx(n,t)}var _x;_x=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||fn.current)dn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return dn=!1,EM(n,e,t);dn=!!(n.flags&131072)}else dn=!1,nt&&e.flags&1048576&&y0(e,Wc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Sc(n,e),n=e.pendingProps;var r=Ua(e,Kt.current);xa(e,t),r=op(null,e,i,n,r,t);var s=lp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,hn(i)?(s=!0,Hc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,np(e),r.updater=Mu,e.stateNode=r,r._reactInternals=e,Hf(e,i,n,t),e=jf(null,e,i,!0,s,t)):(e.tag=0,nt&&s&&Yh(e),tn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Sc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=zM(i),n=ai(i,n),r){case 0:e=Wf(null,e,i,n,t);break e;case 1:e=qm(null,e,i,n,t);break e;case 11:e=Xm(null,e,i,n,t);break e;case 14:e=$m(null,e,i,ai(i.type,n),t);break e}throw Error(re(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),Wf(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),qm(n,e,i,r,t);case 3:e:{if(J0(e),n===null)throw Error(re(387));i=e.pendingProps,s=e.memoizedState,r=s.element,w0(n,e),$c(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Pa(Error(re(423)),e),e=Ym(n,e,i,t,r);break e}else if(i!==r){r=Pa(Error(re(424)),e),e=Ym(n,e,i,t,r);break e}else for(Cn=br(e.stateNode.containerInfo.firstChild),Pn=e,nt=!0,li=null,t=R0(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Ca(),i===r){e=Yi(n,e,t);break e}tn(n,e,i,t)}e=e.child}return e;case 5:return T0(e),n===null&&Bf(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,Ff(i,r)?a=null:s!==null&&Ff(i,s)&&(e.flags|=32),Q0(n,e),tn(n,e,a,t),e.child;case 6:return n===null&&Bf(e),null;case 13:return ex(n,e,t);case 4:return ip(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=La(e,null,i,t):tn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),Xm(n,e,i,r,t);case 7:return tn(n,e,e.pendingProps,t),e.child;case 8:return tn(n,e,e.pendingProps.children,t),e.child;case 12:return tn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Je(jc,i._currentValue),i._currentValue=a,s!==null)if(pi(s.value,a)){if(s.children===r.children&&!fn.current){e=Yi(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Wi(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),zf(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(re(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),zf(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}tn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,xa(e,t),r=Qn(r),i=i(r),e.flags|=1,tn(n,e,i,t),e.child;case 14:return i=e.type,r=ai(i,e.pendingProps),r=ai(i.type,r),$m(n,e,i,r,t);case 15:return K0(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),Sc(n,e),e.tag=1,hn(i)?(n=!0,Hc(e)):n=!1,xa(e,t),$0(e,i,r),Hf(e,i,r,t),jf(null,e,i,!0,n,t);case 19:return tx(n,e,t);case 22:return Z0(n,e,t)}throw Error(re(156,e.tag))};function gx(n,e){return Wv(n,e)}function BM(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(n,e,t,i){return new BM(n,e,t,i)}function vp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function zM(n){if(typeof n=="function")return vp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===kh)return 11;if(n===Oh)return 14}return 2}function Er(n,e){var t=n.alternate;return t===null?(t=qn(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Ec(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")vp(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case ta:return us(t.children,r,s,e);case Ih:a=8,r|=8;break;case ff:return n=qn(12,t,e,r|2),n.elementType=ff,n.lanes=s,n;case hf:return n=qn(13,t,e,r),n.elementType=hf,n.lanes=s,n;case pf:return n=qn(19,t,e,r),n.elementType=pf,n.lanes=s,n;case Tv:return wu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Ev:a=10;break e;case wv:a=9;break e;case kh:a=11;break e;case Oh:a=14;break e;case or:a=16,i=null;break e}throw Error(re(130,n==null?n:typeof n,""))}return e=qn(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function us(n,e,t,i){return n=qn(7,n,i,e),n.lanes=t,n}function wu(n,e,t,i){return n=qn(22,n,i,e),n.elementType=Tv,n.lanes=t,n.stateNode={isHidden:!1},n}function _d(n,e,t){return n=qn(6,n,null,e),n.lanes=t,n}function gd(n,e,t){return e=qn(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function GM(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zu(0),this.expirationTimes=Zu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function xp(n,e,t,i,r,s,a,o,l){return n=new GM(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=qn(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},np(s),n}function HM(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ea,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function vx(n){if(!n)return Pr;n=n._reactInternals;e:{if(Ls(n)!==n||n.tag!==1)throw Error(re(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(hn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(re(171))}if(n.tag===1){var t=n.type;if(hn(t))return v0(n,t,e)}return e}function xx(n,e,t,i,r,s,a,o,l){return n=xp(t,i,!0,n,r,s,a,o,l),n.context=vx(null),t=n.current,i=rn(),r=Rr(t),s=Wi(i,r),s.callback=e??null,Sr(t,s,r),n.current.lanes=r,gl(n,r,i),pn(n,i),n}function Tu(n,e,t,i){var r=e.current,s=rn(),a=Rr(r);return t=vx(t),e.context===null?e.context=t:e.pendingContext=t,e=Wi(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Sr(r,e,a),n!==null&&(hi(n,r,a,s),xc(n,r,a)),a}function tu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function s_(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function yp(n,e){s_(n,e),(n=n.alternate)&&s_(n,e)}function VM(){return null}var yx=typeof reportError=="function"?reportError:function(n){console.error(n)};function bp(n){this._internalRoot=n}Uu.prototype.render=bp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(re(409));Tu(n,e,null,null)};Uu.prototype.unmount=bp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Es(function(){Tu(null,n,null,null)}),e[$i]=null}};function Uu(n){this._internalRoot=n}Uu.prototype.unstable_scheduleHydration=function(n){if(n){var e=Zv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<cr.length&&e!==0&&e<cr[t].priority;t++);cr.splice(t,0,n),t===0&&Jv(n)}};function Sp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Cu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function a_(){}function WM(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=tu(a);s.call(c)}}var a=xx(e,i,n,0,null,!1,!1,"",a_);return n._reactRootContainer=a,n[$i]=a.current,$o(n.nodeType===8?n.parentNode:n),Es(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=tu(l);o.call(c)}}var l=xp(n,0,!1,null,null,!1,!1,"",a_);return n._reactRootContainer=l,n[$i]=l.current,$o(n.nodeType===8?n.parentNode:n),Es(function(){Tu(e,l,t,i)}),l}function Lu(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=tu(a);o.call(l)}}Tu(e,a,n,r)}else a=WM(t,e,n,r,i);return tu(a)}Yv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=yo(e.pendingLanes);t!==0&&(Gh(e,t|1),pn(e,gt()),!(He&6)&&(Da=gt()+500,Br()))}break;case 13:Es(function(){var i=qi(n,1);if(i!==null){var r=rn();hi(i,n,1,r)}}),yp(n,1)}};Hh=function(n){if(n.tag===13){var e=qi(n,134217728);if(e!==null){var t=rn();hi(e,n,134217728,t)}yp(n,134217728)}};Kv=function(n){if(n.tag===13){var e=Rr(n),t=qi(n,e);if(t!==null){var i=rn();hi(t,n,e,i)}yp(n,e)}};Zv=function(){return We};Qv=function(n,e){var t=We;try{return We=n,e()}finally{We=t}};Rf=function(n,e,t){switch(e){case"input":if(gf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=yu(i);if(!r)throw Error(re(90));Cv(i),gf(i,r)}}}break;case"textarea":Av(n,t);break;case"select":e=t.value,e!=null&&ma(n,!!t.multiple,e,!1)}};Ov=mp;Bv=Es;var jM={usingClientEntryPoint:!1,Events:[xl,sa,yu,Iv,kv,mp]},lo={findFiberByHostInstance:is,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},XM={bundleType:lo.bundleType,version:lo.version,rendererPackageName:lo.rendererPackageName,rendererConfig:lo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Qi.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Hv(n),n===null?null:n.stateNode},findFiberByHostInstance:lo.findFiberByHostInstance||VM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wl.isDisabled&&Wl.supportsFiber)try{_u=Wl.inject(XM),Ei=Wl}catch{}}On.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=jM;On.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Sp(e))throw Error(re(200));return HM(n,e,null,t)};On.createRoot=function(n,e){if(!Sp(n))throw Error(re(299));var t=!1,i="",r=yx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=xp(n,1,!1,null,null,t,!1,i,r),n[$i]=e.current,$o(n.nodeType===8?n.parentNode:n),new bp(e)};On.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(re(188)):(n=Object.keys(n).join(","),Error(re(268,n)));return n=Hv(e),n=n===null?null:n.stateNode,n};On.flushSync=function(n){return Es(n)};On.hydrate=function(n,e,t){if(!Cu(e))throw Error(re(200));return Lu(null,n,e,!0,t)};On.hydrateRoot=function(n,e,t){if(!Sp(n))throw Error(re(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=yx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=xx(e,null,n,1,t??null,r,!1,s,a),n[$i]=e.current,$o(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Uu(e)};On.render=function(n,e,t){if(!Cu(e))throw Error(re(200));return Lu(null,n,e,!1,t)};On.unmountComponentAtNode=function(n){if(!Cu(n))throw Error(re(40));return n._reactRootContainer?(Es(function(){Lu(null,null,n,!1,function(){n._reactRootContainer=null,n[$i]=null})}),!0):!1};On.unstable_batchedUpdates=mp;On.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Cu(t))throw Error(re(200));if(n==null||n._reactInternals===void 0)throw Error(re(38));return Lu(n,e,t,!1,i)};On.version="18.3.1-next-f1338f8080-20240426";function bx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bx)}catch(n){console.error(n)}}bx(),bv.exports=On;var $M=bv.exports,Sx,o_=$M;Sx=o_.createRoot,o_.hydrateRoot;/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function nl(){return nl=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var i in t)({}).hasOwnProperty.call(t,i)&&(n[i]=t[i])}return n},nl.apply(null,arguments)}var hr;(function(n){n.Pop="POP",n.Push="PUSH",n.Replace="REPLACE"})(hr||(hr={}));const l_="popstate";function qM(n){n===void 0&&(n={});function e(i,r){let{pathname:s,search:a,hash:o}=i.location;return ih("",{pathname:s,search:a,hash:o},r.state&&r.state.usr||null,r.state&&r.state.key||"default")}function t(i,r){return typeof r=="string"?r:nu(r)}return KM(e,t,null,n)}function ht(n,e){if(n===!1||n===null||typeof n>"u")throw new Error(e)}function Mx(n,e){if(!n){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function YM(){return Math.random().toString(36).substr(2,8)}function c_(n,e){return{usr:n.state,key:n.key,idx:e}}function ih(n,e,t,i){return t===void 0&&(t=null),nl({pathname:typeof n=="string"?n:n.pathname,search:"",hash:""},typeof e=="string"?qa(e):e,{state:t,key:e&&e.key||i||YM()})}function nu(n){let{pathname:e="/",search:t="",hash:i=""}=n;return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),i&&i!=="#"&&(e+=i.charAt(0)==="#"?i:"#"+i),e}function qa(n){let e={};if(n){let t=n.indexOf("#");t>=0&&(e.hash=n.substr(t),n=n.substr(0,t));let i=n.indexOf("?");i>=0&&(e.search=n.substr(i),n=n.substr(0,i)),n&&(e.pathname=n)}return e}function KM(n,e,t,i){i===void 0&&(i={});let{window:r=document.defaultView,v5Compat:s=!1}=i,a=r.history,o=hr.Pop,l=null,c=u();c==null&&(c=0,a.replaceState(nl({},a.state,{idx:c}),""));function u(){return(a.state||{idx:null}).idx}function d(){o=hr.Pop;let _=u(),h=_==null?null:_-c;c=_,l&&l({action:o,location:m.location,delta:h})}function f(_,h){o=hr.Push;let v=ih(m.location,_,h);c=u()+1;let x=c_(v,c),S=m.createHref(v);try{a.pushState(x,"",S)}catch(M){if(M instanceof DOMException&&M.name==="DataCloneError")throw M;r.location.assign(S)}s&&l&&l({action:o,location:m.location,delta:1})}function p(_,h){o=hr.Replace;let v=ih(m.location,_,h);c=u();let x=c_(v,c),S=m.createHref(v);a.replaceState(x,"",S),s&&l&&l({action:o,location:m.location,delta:0})}function g(_){let h=r.location.origin!=="null"?r.location.origin:r.location.href,v=typeof _=="string"?_:nu(_);return v=v.replace(/ $/,"%20"),ht(h,"No window.location.(origin|href) available to create URL for href: "+v),new URL(v,h)}let m={get action(){return o},get location(){return n(r,a)},listen(_){if(l)throw new Error("A history only accepts one active listener");return r.addEventListener(l_,d),l=_,()=>{r.removeEventListener(l_,d),l=null}},createHref(_){return e(r,_)},createURL:g,encodeLocation(_){let h=g(_);return{pathname:h.pathname,search:h.search,hash:h.hash}},push:f,replace:p,go(_){return a.go(_)}};return m}var u_;(function(n){n.data="data",n.deferred="deferred",n.redirect="redirect",n.error="error"})(u_||(u_={}));function ZM(n,e,t){return t===void 0&&(t="/"),QM(n,e,t)}function QM(n,e,t,i){let r=typeof e=="string"?qa(e):e,s=Fa(r.pathname||"/",t);if(s==null)return null;let a=Rx(n);JM(a);let o=null,l=uR(s);for(let c=0;o==null&&c<a.length;++c)o=lR(a[c],l);return o}function Rx(n,e,t,i){e===void 0&&(e=[]),t===void 0&&(t=[]),i===void 0&&(i="");let r=(s,a,o)=>{let l={relativePath:o===void 0?s.path||"":o,caseSensitive:s.caseSensitive===!0,childrenIndex:a,route:s};l.relativePath.startsWith("/")&&(ht(l.relativePath.startsWith(i),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+i+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(i.length));let c=wr([i,l.relativePath]),u=t.concat(l);s.children&&s.children.length>0&&(ht(s.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+c+'".')),Rx(s.children,e,u,c)),!(s.path==null&&!s.index)&&e.push({path:c,score:aR(c,s.index),routesMeta:u})};return n.forEach((s,a)=>{var o;if(s.path===""||!((o=s.path)!=null&&o.includes("?")))r(s,a);else for(let l of Ex(s.path))r(s,a,l)}),e}function Ex(n){let e=n.split("/");if(e.length===0)return[];let[t,...i]=e,r=t.endsWith("?"),s=t.replace(/\?$/,"");if(i.length===0)return r?[s,""]:[s];let a=Ex(i.join("/")),o=[];return o.push(...a.map(l=>l===""?s:[s,l].join("/"))),r&&o.push(...a),o.map(l=>n.startsWith("/")&&l===""?"/":l)}function JM(n){n.sort((e,t)=>e.score!==t.score?t.score-e.score:oR(e.routesMeta.map(i=>i.childrenIndex),t.routesMeta.map(i=>i.childrenIndex)))}const eR=/^:[\w-]+$/,tR=3,nR=2,iR=1,rR=10,sR=-2,d_=n=>n==="*";function aR(n,e){let t=n.split("/"),i=t.length;return t.some(d_)&&(i+=sR),e&&(i+=nR),t.filter(r=>!d_(r)).reduce((r,s)=>r+(eR.test(s)?tR:s===""?iR:rR),i)}function oR(n,e){return n.length===e.length&&n.slice(0,-1).every((i,r)=>i===e[r])?n[n.length-1]-e[e.length-1]:0}function lR(n,e,t){let{routesMeta:i}=n,r={},s="/",a=[];for(let o=0;o<i.length;++o){let l=i[o],c=o===i.length-1,u=s==="/"?e:e.slice(s.length)||"/",d=rh({path:l.relativePath,caseSensitive:l.caseSensitive,end:c},u),f=l.route;if(!d)return null;Object.assign(r,d.params),a.push({params:r,pathname:wr([s,d.pathname]),pathnameBase:hR(wr([s,d.pathnameBase])),route:f}),d.pathnameBase!=="/"&&(s=wr([s,d.pathnameBase]))}return a}function rh(n,e){typeof n=="string"&&(n={path:n,caseSensitive:!1,end:!0});let[t,i]=cR(n.path,n.caseSensitive,n.end),r=e.match(t);if(!r)return null;let s=r[0],a=s.replace(/(.)\/+$/,"$1"),o=r.slice(1);return{params:i.reduce((c,u,d)=>{let{paramName:f,isOptional:p}=u;if(f==="*"){let m=o[d]||"";a=s.slice(0,s.length-m.length).replace(/(.)\/+$/,"$1")}const g=o[d];return p&&!g?c[f]=void 0:c[f]=(g||"").replace(/%2F/g,"/"),c},{}),pathname:s,pathnameBase:a,pattern:n}}function cR(n,e,t){e===void 0&&(e=!1),t===void 0&&(t=!0),Mx(n==="*"||!n.endsWith("*")||n.endsWith("/*"),'Route path "'+n+'" will be treated as if it were '+('"'+n.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+n.replace(/\*$/,"/*")+'".'));let i=[],r="^"+n.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(a,o,l)=>(i.push({paramName:o,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return n.endsWith("*")?(i.push({paramName:"*"}),r+=n==="*"||n==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?r+="\\/*$":n!==""&&n!=="/"&&(r+="(?:(?=\\/|$))"),[new RegExp(r,e?void 0:"i"),i]}function uR(n){try{return n.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Mx(!1,'The URL path "'+n+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),n}}function Fa(n,e){if(e==="/")return n;if(!n.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,i=n.charAt(t);return i&&i!=="/"?null:n.slice(t)||"/"}function dR(n,e){e===void 0&&(e="/");let{pathname:t,search:i="",hash:r=""}=typeof n=="string"?qa(n):n,s;return t?(t=Ux(t),t.startsWith("/")?s=f_(t.substring(1),"/"):s=f_(t,e)):s=e,{pathname:s,search:pR(i),hash:mR(r)}}function f_(n,e){let t=e.replace(/\/+$/,"").split("/");return n.split("/").forEach(r=>{r===".."?t.length>1&&t.pop():r!=="."&&t.push(r)}),t.length>1?t.join("/"):"/"}function vd(n,e,t,i){return"Cannot include a '"+n+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(i)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function fR(n){return n.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function wx(n,e){let t=fR(n);return e?t.map((i,r)=>r===t.length-1?i.pathname:i.pathnameBase):t.map(i=>i.pathnameBase)}function Tx(n,e,t,i){i===void 0&&(i=!1);let r;typeof n=="string"?r=qa(n):(r=nl({},n),ht(!r.pathname||!r.pathname.includes("?"),vd("?","pathname","search",r)),ht(!r.pathname||!r.pathname.includes("#"),vd("#","pathname","hash",r)),ht(!r.search||!r.search.includes("#"),vd("#","search","hash",r)));let s=n===""||r.pathname==="",a=s?"/":r.pathname,o;if(a==null)o=t;else{let d=e.length-1;if(!i&&a.startsWith("..")){let f=a.split("/");for(;f[0]==="..";)f.shift(),d-=1;r.pathname=f.join("/")}o=d>=0?e[d]:"/"}let l=dR(r,o),c=a&&a!=="/"&&a.endsWith("/"),u=(s||a===".")&&t.endsWith("/");return!l.pathname.endsWith("/")&&(c||u)&&(l.pathname+="/"),l}const Ux=n=>n.replace(/\/\/+/g,"/"),wr=n=>Ux(n.join("/")),hR=n=>n.replace(/\/+$/,"").replace(/^\/*/,"/"),pR=n=>!n||n==="?"?"":n.startsWith("?")?n:"?"+n,mR=n=>!n||n==="#"?"":n.startsWith("#")?n:"#"+n;function _R(n){return n!=null&&typeof n.status=="number"&&typeof n.statusText=="string"&&typeof n.internal=="boolean"&&"data"in n}const Cx=["post","put","patch","delete"];new Set(Cx);const gR=["get",...Cx];new Set(gR);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function il(){return il=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var i in t)({}).hasOwnProperty.call(t,i)&&(n[i]=t[i])}return n},il.apply(null,arguments)}const Au=z.createContext(null),Lx=z.createContext(null),zr=z.createContext(null),Pu=z.createContext(null),Gr=z.createContext({outlet:null,matches:[],isDataRoute:!1}),Ax=z.createContext(null);function vR(n,e){let{relative:t}=e===void 0?{}:e;bl()||ht(!1);let{basename:i,navigator:r}=z.useContext(zr),{hash:s,pathname:a,search:o}=Du(n,{relative:t}),l=a;return i!=="/"&&(l=a==="/"?i:wr([i,a])),r.createHref({pathname:l,search:o,hash:s})}function bl(){return z.useContext(Pu)!=null}function Ya(){return bl()||ht(!1),z.useContext(Pu).location}function Px(n){z.useContext(zr).static||z.useLayoutEffect(n)}function xR(){let{isDataRoute:n}=z.useContext(Gr);return n?FR():yR()}function yR(){bl()||ht(!1);let n=z.useContext(Au),{basename:e,future:t,navigator:i}=z.useContext(zr),{matches:r}=z.useContext(Gr),{pathname:s}=Ya(),a=JSON.stringify(wx(r,t.v7_relativeSplatPath)),o=z.useRef(!1);return Px(()=>{o.current=!0}),z.useCallback(function(c,u){if(u===void 0&&(u={}),!o.current)return;if(typeof c=="number"){i.go(c);return}let d=Tx(c,JSON.parse(a),s,u.relative==="path");n==null&&e!=="/"&&(d.pathname=d.pathname==="/"?e:wr([e,d.pathname])),(u.replace?i.replace:i.push)(d,u.state,u)},[e,i,a,s,n])}const bR=z.createContext(null);function SR(n){let e=z.useContext(Gr).outlet;return e&&z.createElement(bR.Provider,{value:n},e)}function Du(n,e){let{relative:t}=e===void 0?{}:e,{future:i}=z.useContext(zr),{matches:r}=z.useContext(Gr),{pathname:s}=Ya(),a=JSON.stringify(wx(r,i.v7_relativeSplatPath));return z.useMemo(()=>Tx(n,JSON.parse(a),s,t==="path"),[n,a,s,t])}function MR(n,e){return RR(n,e)}function RR(n,e,t,i){bl()||ht(!1);let{navigator:r}=z.useContext(zr),{matches:s}=z.useContext(Gr),a=s[s.length-1],o=a?a.params:{};a&&a.pathname;let l=a?a.pathnameBase:"/";a&&a.route;let c=Ya(),u;if(e){var d;let _=typeof e=="string"?qa(e):e;l==="/"||(d=_.pathname)!=null&&d.startsWith(l)||ht(!1),u=_}else u=c;let f=u.pathname||"/",p=f;if(l!=="/"){let _=l.replace(/^\//,"").split("/");p="/"+f.replace(/^\//,"").split("/").slice(_.length).join("/")}let g=ZM(n,{pathname:p}),m=CR(g&&g.map(_=>Object.assign({},_,{params:Object.assign({},o,_.params),pathname:wr([l,r.encodeLocation?r.encodeLocation(_.pathname).pathname:_.pathname]),pathnameBase:_.pathnameBase==="/"?l:wr([l,r.encodeLocation?r.encodeLocation(_.pathnameBase).pathname:_.pathnameBase])})),s,t,i);return e&&m?z.createElement(Pu.Provider,{value:{location:il({pathname:"/",search:"",hash:"",state:null,key:"default"},u),navigationType:hr.Pop}},m):m}function ER(){let n=DR(),e=_R(n)?n.status+" "+n.statusText:n instanceof Error?n.message:JSON.stringify(n),t=n instanceof Error?n.stack:null,r={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return z.createElement(z.Fragment,null,z.createElement("h2",null,"Unexpected Application Error!"),z.createElement("h3",{style:{fontStyle:"italic"}},e),t?z.createElement("pre",{style:r},t):null,null)}const wR=z.createElement(ER,null);class TR extends z.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?z.createElement(Gr.Provider,{value:this.props.routeContext},z.createElement(Ax.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function UR(n){let{routeContext:e,match:t,children:i}=n,r=z.useContext(Au);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),z.createElement(Gr.Provider,{value:e},i)}function CR(n,e,t,i){var r;if(e===void 0&&(e=[]),t===void 0&&(t=null),i===void 0&&(i=null),n==null){var s;if(!t)return null;if(t.errors)n=t.matches;else if((s=i)!=null&&s.v7_partialHydration&&e.length===0&&!t.initialized&&t.matches.length>0)n=t.matches;else return null}let a=n,o=(r=t)==null?void 0:r.errors;if(o!=null){let u=a.findIndex(d=>d.route.id&&(o==null?void 0:o[d.route.id])!==void 0);u>=0||ht(!1),a=a.slice(0,Math.min(a.length,u+1))}let l=!1,c=-1;if(t&&i&&i.v7_partialHydration)for(let u=0;u<a.length;u++){let d=a[u];if((d.route.HydrateFallback||d.route.hydrateFallbackElement)&&(c=u),d.route.id){let{loaderData:f,errors:p}=t,g=d.route.loader&&f[d.route.id]===void 0&&(!p||p[d.route.id]===void 0);if(d.route.lazy||g){l=!0,c>=0?a=a.slice(0,c+1):a=[a[0]];break}}}return a.reduceRight((u,d,f)=>{let p,g=!1,m=null,_=null;t&&(p=o&&d.route.id?o[d.route.id]:void 0,m=d.route.errorElement||wR,l&&(c<0&&f===0?(NR("route-fallback"),g=!0,_=null):c===f&&(g=!0,_=d.route.hydrateFallbackElement||null)));let h=e.concat(a.slice(0,f+1)),v=()=>{let x;return p?x=m:g?x=_:d.route.Component?x=z.createElement(d.route.Component,null):d.route.element?x=d.route.element:x=u,z.createElement(UR,{match:d,routeContext:{outlet:u,matches:h,isDataRoute:t!=null},children:x})};return t&&(d.route.ErrorBoundary||d.route.errorElement||f===0)?z.createElement(TR,{location:t.location,revalidation:t.revalidation,component:m,error:p,children:v(),routeContext:{outlet:null,matches:h,isDataRoute:!0}}):v()},null)}var Dx=function(n){return n.UseBlocker="useBlocker",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n}(Dx||{}),Fx=function(n){return n.UseBlocker="useBlocker",n.UseLoaderData="useLoaderData",n.UseActionData="useActionData",n.UseRouteError="useRouteError",n.UseNavigation="useNavigation",n.UseRouteLoaderData="useRouteLoaderData",n.UseMatches="useMatches",n.UseRevalidator="useRevalidator",n.UseNavigateStable="useNavigate",n.UseRouteId="useRouteId",n}(Fx||{});function LR(n){let e=z.useContext(Au);return e||ht(!1),e}function AR(n){let e=z.useContext(Lx);return e||ht(!1),e}function PR(n){let e=z.useContext(Gr);return e||ht(!1),e}function Nx(n){let e=PR(),t=e.matches[e.matches.length-1];return t.route.id||ht(!1),t.route.id}function DR(){var n;let e=z.useContext(Ax),t=AR(),i=Nx();return e!==void 0?e:(n=t.errors)==null?void 0:n[i]}function FR(){let{router:n}=LR(Dx.UseNavigateStable),e=Nx(Fx.UseNavigateStable),t=z.useRef(!1);return Px(()=>{t.current=!0}),z.useCallback(function(r,s){s===void 0&&(s={}),t.current&&(typeof r=="number"?n.navigate(r):n.navigate(r,il({fromRouteId:e},s)))},[n,e])}const h_={};function NR(n,e,t){h_[n]||(h_[n]=!0)}function IR(n,e){n==null||n.v7_startTransition,n==null||n.v7_relativeSplatPath}function kR(n){return SR(n.context)}function ar(n){ht(!1)}function OR(n){let{basename:e="/",children:t=null,location:i,navigationType:r=hr.Pop,navigator:s,static:a=!1,future:o}=n;bl()&&ht(!1);let l=e.replace(/^\/*/,"/"),c=z.useMemo(()=>({basename:l,navigator:s,static:a,future:il({v7_relativeSplatPath:!1},o)}),[l,o,s,a]);typeof i=="string"&&(i=qa(i));let{pathname:u="/",search:d="",hash:f="",state:p=null,key:g="default"}=i,m=z.useMemo(()=>{let _=Fa(u,l);return _==null?null:{location:{pathname:_,search:d,hash:f,state:p,key:g},navigationType:r}},[l,u,d,f,p,g,r]);return m==null?null:z.createElement(zr.Provider,{value:c},z.createElement(Pu.Provider,{children:t,value:m}))}function BR(n){let{children:e,location:t}=n;return MR(sh(e),t)}new Promise(()=>{});function sh(n,e){e===void 0&&(e=[]);let t=[];return z.Children.forEach(n,(i,r)=>{if(!z.isValidElement(i))return;let s=[...e,r];if(i.type===z.Fragment){t.push.apply(t,sh(i.props.children,s));return}i.type!==ar&&ht(!1),!i.props.index||!i.props.children||ht(!1);let a={id:i.props.id||s.join("-"),caseSensitive:i.props.caseSensitive,element:i.props.element,Component:i.props.Component,index:i.props.index,path:i.props.path,loader:i.props.loader,action:i.props.action,errorElement:i.props.errorElement,ErrorBoundary:i.props.ErrorBoundary,hasErrorBoundary:i.props.ErrorBoundary!=null||i.props.errorElement!=null,shouldRevalidate:i.props.shouldRevalidate,handle:i.props.handle,lazy:i.props.lazy};i.props.children&&(a.children=sh(i.props.children,s)),t.push(a)}),t}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function iu(){return iu=Object.assign?Object.assign.bind():function(n){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var i in t)({}).hasOwnProperty.call(t,i)&&(n[i]=t[i])}return n},iu.apply(null,arguments)}function Ix(n,e){if(n==null)return{};var t={};for(var i in n)if({}.hasOwnProperty.call(n,i)){if(e.indexOf(i)!==-1)continue;t[i]=n[i]}return t}function zR(n){return!!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)}function GR(n,e){return n.button===0&&(!e||e==="_self")&&!zR(n)}const HR=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],VR=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],WR="6";try{window.__reactRouterVersion=WR}catch{}const jR=z.createContext({isTransitioning:!1}),XR="startTransition",p_=Ib[XR];function $R(n){let{basename:e,children:t,future:i,window:r}=n,s=z.useRef();s.current==null&&(s.current=qM({window:r,v5Compat:!0}));let a=s.current,[o,l]=z.useState({action:a.action,location:a.location}),{v7_startTransition:c}=i||{},u=z.useCallback(d=>{c&&p_?p_(()=>l(d)):l(d)},[l,c]);return z.useLayoutEffect(()=>a.listen(u),[a,u]),z.useEffect(()=>IR(i),[i]),z.createElement(OR,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,future:i})}const qR=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",YR=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,en=z.forwardRef(function(e,t){let{onClick:i,relative:r,reloadDocument:s,replace:a,state:o,target:l,to:c,preventScrollReset:u,viewTransition:d}=e,f=Ix(e,HR),{basename:p}=z.useContext(zr),g,m=!1;if(typeof c=="string"&&YR.test(c)&&(g=c,qR))try{let x=new URL(window.location.href),S=c.startsWith("//")?new URL(x.protocol+c):new URL(c),M=Fa(S.pathname,p);S.origin===x.origin&&M!=null?c=M+S.search+S.hash:m=!0}catch{}let _=vR(c,{relative:r}),h=QR(c,{replace:a,state:o,target:l,preventScrollReset:u,relative:r,viewTransition:d});function v(x){i&&i(x),x.defaultPrevented||h(x)}return z.createElement("a",iu({},f,{href:g||_,onClick:m||s?i:v,ref:t,target:l}))}),KR=z.forwardRef(function(e,t){let{"aria-current":i="page",caseSensitive:r=!1,className:s="",end:a=!1,style:o,to:l,viewTransition:c,children:u}=e,d=Ix(e,VR),f=Du(l,{relative:d.relative}),p=Ya(),g=z.useContext(Lx),{navigator:m,basename:_}=z.useContext(zr),h=g!=null&&JR(f)&&c===!0,v=m.encodeLocation?m.encodeLocation(f).pathname:f.pathname,x=p.pathname,S=g&&g.navigation&&g.navigation.location?g.navigation.location.pathname:null;r||(x=x.toLowerCase(),S=S?S.toLowerCase():null,v=v.toLowerCase()),S&&_&&(S=Fa(S,_)||S);const M=v!=="/"&&v.endsWith("/")?v.length-1:v.length;let R=x===v||!a&&x.startsWith(v)&&x.charAt(M)==="/",E=S!=null&&(S===v||!a&&S.startsWith(v)&&S.charAt(v.length)==="/"),L={isActive:R,isPending:E,isTransitioning:h},b=R?i:void 0,w;typeof s=="function"?w=s(L):w=[s,R?"active":null,E?"pending":null,h?"transitioning":null].filter(Boolean).join(" ");let $=typeof o=="function"?o(L):o;return z.createElement(en,iu({},d,{"aria-current":b,className:w,ref:t,style:$,to:l,viewTransition:c}),typeof u=="function"?u(L):u)});var ah;(function(n){n.UseScrollRestoration="useScrollRestoration",n.UseSubmit="useSubmit",n.UseSubmitFetcher="useSubmitFetcher",n.UseFetcher="useFetcher",n.useViewTransitionState="useViewTransitionState"})(ah||(ah={}));var m_;(function(n){n.UseFetcher="useFetcher",n.UseFetchers="useFetchers",n.UseScrollRestoration="useScrollRestoration"})(m_||(m_={}));function ZR(n){let e=z.useContext(Au);return e||ht(!1),e}function QR(n,e){let{target:t,replace:i,state:r,preventScrollReset:s,relative:a,viewTransition:o}=e===void 0?{}:e,l=xR(),c=Ya(),u=Du(n,{relative:a});return z.useCallback(d=>{if(GR(d,t)){d.preventDefault();let f=i!==void 0?i:nu(c)===nu(u);l(n,{replace:f,state:r,preventScrollReset:s,relative:a,viewTransition:o})}},[c,l,u,i,r,t,n,s,a,o])}function JR(n,e){e===void 0&&(e={});let t=z.useContext(jR);t==null&&ht(!1);let{basename:i}=ZR(ah.useViewTransitionState),r=Du(n,{relative:e.relative});if(!t.isTransitioning)return!1;let s=Fa(t.currentLocation.pathname,i)||t.currentLocation.pathname,a=Fa(t.nextLocation.pathname,i)||t.nextLocation.pathname;return rh(r.pathname,a)!=null||rh(r.pathname,s)!=null}function e1(n){try{return localStorage.getItem(n)}catch{return null}}function t1(n,e){try{return localStorage.setItem(n,e),!0}catch{return!1}}const __=[{to:"/learn",label:"Learn"},{to:"/beginner",label:"Beginner"},{to:"/advanced",label:"Advanced"},{to:"/pro",label:"Pro"},{to:"/timer",label:"Timer"}];function n1(){const[n,e]=z.useState(()=>e1("cubit_theme")||"dark");return z.useEffect(()=>{document.documentElement.setAttribute("data-theme",n),t1("cubit_theme",n)},[n]),[n,e]}function i1(){const[n,e]=n1(),[t,i]=z.useState(!1),[r,s]=z.useState(!1),a=z.useRef(null),o=z.useRef(null),l=z.useRef(!1);z.useEffect(()=>{document.body.classList.toggle("nav-open",t)},[t]),z.useEffect(()=>{var m;if(t||!l.current)return;const d=(m=a.current)==null?void 0:m.querySelector(".mobile-nav__panel");if(!d){s(!1);return}let f=!1;const p=_=>{_&&(_.target!==d||_.propertyName!=="transform")||f||(f=!0,window.clearTimeout(g),d.removeEventListener("transitionend",p),s(!1))},g=window.setTimeout(()=>p(),400);return d.addEventListener("transitionend",p),()=>{window.clearTimeout(g),d.removeEventListener("transitionend",p)}},[t]),z.useEffect(()=>()=>{o.current!==null&&window.cancelAnimationFrame(o.current)},[]);function c(){t||o.current!==null||(s(!0),o.current=window.requestAnimationFrame(()=>{var f;const d=(f=a.current)==null?void 0:f.querySelector(".mobile-nav__panel");d&&d.offsetWidth,l.current=!0,i(!0),o.current=null}))}function u(){o.current!==null&&(window.cancelAnimationFrame(o.current),o.current=null,s(!1)),i(!1)}return y.jsxs(y.Fragment,{children:[y.jsx("a",{href:"#main",className:"skip-link",children:"Skip to main content"}),y.jsx("header",{className:"navbar",role:"banner",children:y.jsxs("div",{className:"container navbar__inner",children:[y.jsxs(en,{to:"/",className:"navbar__brand","aria-label":"Cubit — Home",children:[y.jsxs("svg",{className:"navbar__logo",viewBox:"0 0 32 32",fill:"none","aria-hidden":"true",width:"32",height:"32",children:[y.jsx("rect",{x:"4",y:"4",width:"24",height:"24",rx:"4",stroke:"currentColor",strokeWidth:"2"}),y.jsx("path",{d:"M4 12h24M4 20h24M12 4v24M20 4v24",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}),y.jsx("span",{className:"navbar__title",children:"Cubit"})]}),y.jsx("nav",{className:"navbar__nav",role:"navigation","aria-label":"Main navigation",children:y.jsx("ul",{className:"navbar__list",children:__.map(d=>y.jsx("li",{children:y.jsx(KR,{to:d.to,className:({isActive:f})=>"navbar__link"+(f?" navbar__link--active":""),children:d.label})},d.to))})}),y.jsxs("div",{className:"navbar__actions",children:[y.jsx("button",{className:"navbar__burger","aria-label":"Open menu","aria-expanded":t,"aria-controls":"mobileNav",onClick:c,children:y.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",width:"22",height:"22",children:y.jsx("path",{d:"M4 6h16M4 12h16M4 18h16"})})}),y.jsxs("button",{className:"theme-toggle","aria-label":"Toggle theme","aria-pressed":n==="light",onClick:()=>e(d=>d==="dark"?"light":"dark"),children:[y.jsxs("svg",{className:"theme-toggle__icon theme-toggle__icon--sun",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-hidden":"true",width:"20",height:"20",children:[y.jsx("circle",{cx:"12",cy:"12",r:"5"}),y.jsx("path",{d:"M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"})]}),y.jsx("svg",{className:"theme-toggle__icon theme-toggle__icon--moon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2","aria-hidden":"true",width:"20",height:"20",children:y.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})]})]})]})}),y.jsxs("div",{className:`mobile-nav${t?" is-open":""}`,id:"mobileNav",ref:a,hidden:!r,children:[y.jsx("div",{className:"mobile-nav__backdrop",onClick:u}),y.jsxs("nav",{className:"mobile-nav__panel",role:"dialog","aria-modal":"true","aria-label":"Menu",children:[y.jsxs("div",{className:"mobile-nav__head",children:[y.jsxs(en,{to:"/",className:"mobile-nav__brand",onClick:u,children:[y.jsxs("svg",{viewBox:"0 0 32 32",fill:"none","aria-hidden":"true",width:"24",height:"24",children:[y.jsx("rect",{x:"4",y:"4",width:"24",height:"24",rx:"4",stroke:"currentColor",strokeWidth:"2"}),y.jsx("path",{d:"M4 12h24M4 20h24M12 4v24M20 4v24",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}),y.jsx("span",{children:"Cubit"})]}),y.jsx("button",{className:"mobile-nav__close","aria-label":"Close menu",onClick:u,children:y.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",width:"22",height:"22",children:y.jsx("path",{d:"M6 6l12 12M18 6L6 18"})})})]}),y.jsxs("ul",{className:"mobile-nav__list",children:[y.jsx("li",{children:y.jsx(en,{to:"/",className:"mobile-nav__link",onClick:u,children:"Home"})}),__.map(d=>y.jsx("li",{children:y.jsx(en,{to:d.to,className:"mobile-nav__link",onClick:u,children:d.label})},d.to))]})]})]}),y.jsx("main",{id:"main",role:"main",children:y.jsx(kR,{})}),y.jsx("footer",{className:"footer",role:"contentinfo",children:y.jsxs("div",{className:"container",children:[y.jsxs("div",{className:"footer__grid",children:[y.jsxs("div",{className:"footer__brand",children:[y.jsxs(en,{to:"/",className:"footer__logo","aria-label":"Cubit — Home",children:[y.jsxs("svg",{viewBox:"0 0 32 32",fill:"none","aria-hidden":"true",width:"32",height:"32",children:[y.jsx("rect",{x:"4",y:"4",width:"24",height:"24",rx:"4",stroke:"currentColor",strokeWidth:"2"}),y.jsx("path",{d:"M4 12h24M4 20h24M12 4v24M20 4v24",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}),y.jsx("span",{children:"Cubit"})]}),y.jsx("p",{className:"footer__tagline",children:"Interactive Rubik's Cube learning for every level."})]}),y.jsxs("nav",{className:"footer__nav","aria-label":"Footer navigation",children:[y.jsxs("div",{className:"footer__nav-group",children:[y.jsx("h4",{className:"footer__nav-title caption",children:"Learn"}),y.jsxs("ul",{className:"footer__nav-list",children:[y.jsx("li",{children:y.jsx(en,{to:"/learn",className:"footer__nav-link",children:"Cube Parts & Notation"})}),y.jsx("li",{children:y.jsx(en,{to:"/beginner",className:"footer__nav-link",children:"Beginner Method"})}),y.jsx("li",{children:y.jsx(en,{to:"/advanced",className:"footer__nav-link",children:"Advanced CFOP"})}),y.jsx("li",{children:y.jsx(en,{to:"/pro",className:"footer__nav-link",children:"Pro Techniques"})})]})]}),y.jsxs("div",{className:"footer__nav-group",children:[y.jsx("h4",{className:"footer__nav-title caption",children:"Resources"}),y.jsx("ul",{className:"footer__nav-list",children:y.jsx("li",{children:y.jsx(en,{to:"/timer",className:"footer__nav-link",children:"Practice Timer"})})})]})]})]}),y.jsx("div",{className:"footer__bottom",children:y.jsx("p",{className:"footer__copyright",children:"© 2025 Cubit. Built for cubers, by cubers."})})]})})]})}/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mp="152",r1=0,g_=1,s1=2,kx=1,a1=2,Ii=3,Dr=0,mn=1,Gi=2,Tr=0,ba=1,v_=2,x_=3,y_=4,o1=5,Js=100,l1=101,c1=102,b_=103,S_=104,u1=200,d1=201,f1=202,h1=203,Ox=204,Bx=205,p1=206,m1=207,_1=208,g1=209,v1=210,x1=0,y1=1,b1=2,oh=3,S1=4,M1=5,R1=6,E1=7,Rp=0,w1=1,T1=2,ji=0,U1=1,C1=2,L1=3,A1=4,P1=5,zx=300,Na=301,Ia=302,lh=303,ch=304,Fu=306,uh=1e3,ui=1001,dh=1002,nn=1003,M_=1004,xd=1005,jn=1006,D1=1007,rl=1008,ws=1009,F1=1010,N1=1011,Gx=1012,I1=1013,as=1014,os=1015,sl=1016,k1=1017,O1=1018,Sa=1020,B1=1021,di=1023,z1=1024,G1=1025,ds=1026,ka=1027,H1=1028,V1=1029,W1=1030,j1=1031,X1=1033,yd=33776,bd=33777,Sd=33778,Md=33779,R_=35840,E_=35841,w_=35842,T_=35843,$1=36196,U_=37492,C_=37496,L_=37808,A_=37809,P_=37810,D_=37811,F_=37812,N_=37813,I_=37814,k_=37815,O_=37816,B_=37817,z_=37818,G_=37819,H_=37820,V_=37821,Rd=36492,q1=36283,W_=36284,j_=36285,X_=36286,Hx=3e3,fs=3001,Y1=3200,K1=3201,Vx=0,Z1=1,hs="",Ce="srgb",Ui="srgb-linear",Wx="display-p3",Ed=7680,Q1=519,$_=35044,q_="300 es",fh=1035;class Ka{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=Math.PI/180,hh=180/Math.PI;function Sl(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function cn(n,e,t){return Math.max(e,Math.min(t,n))}function J1(n,e){return(n%e+e)%e}function Td(n,e,t){return(1-t)*n+t*e}function Y_(n){return(n&n-1)===0&&n!==0}function eE(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jl(n,e){switch(e.constructor){case Float32Array:return n;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Sn(n,e){switch(e.constructor){case Float32Array:return n;case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class qe{constructor(e=0,t=0){qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oe{constructor(){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],g=i[8],m=r[0],_=r[3],h=r[6],v=r[1],x=r[4],S=r[7],M=r[2],R=r[5],E=r[8];return s[0]=a*m+o*v+l*M,s[3]=a*_+o*x+l*R,s[6]=a*h+o*S+l*E,s[1]=c*m+u*v+d*M,s[4]=c*_+u*x+d*R,s[7]=c*h+u*S+d*E,s[2]=f*m+p*v+g*M,s[5]=f*_+p*x+g*R,s[8]=f*h+p*S+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*s,p=c*s-a*l,g=t*d+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return e[0]=d*m,e[1]=(r*c-u*i)*m,e[2]=(o*i-r*a)*m,e[3]=f*m,e[4]=(u*t-r*l)*m,e[5]=(r*s-o*t)*m,e[6]=p*m,e[7]=(i*l-c*t)*m,e[8]=(a*t-i*s)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ud.makeScale(e,t)),this}rotate(e){return this.premultiply(Ud.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ud.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ud=new Oe;function jx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ru(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}const K_={};function No(n){n in K_||(K_[n]=!0,console.warn(n))}function Ma(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cd(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const tE=new Oe().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),nE=new Oe().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]);function iE(n){return n.convertSRGBToLinear().applyMatrix3(nE)}function rE(n){return n.applyMatrix3(tE).convertLinearToSRGB()}const sE={[Ui]:n=>n,[Ce]:n=>n.convertSRGBToLinear(),[Wx]:iE},aE={[Ui]:n=>n,[Ce]:n=>n.convertLinearToSRGB(),[Wx]:rE},ni={enabled:!0,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(n){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!n},get workingColorSpace(){return Ui},set workingColorSpace(n){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=sE[e],r=aE[t];if(i===void 0||r===void 0)throw new Error(`Unsupported color space conversion, "${e}" to "${t}".`);return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)}};let Fs;class Xx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fs===void 0&&(Fs=ru("canvas")),Fs.width=e.width,Fs.height=e.height;const i=Fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Fs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ru("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ma(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ma(t[i]/255)*255):t[i]=Ma(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}class $x{constructor(e=null){this.isSource=!0,this.uuid=Sl(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ld(r[a].image)):s.push(Ld(r[a]))}else s=Ld(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ld(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let oE=0;class Dn extends Ka{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,i=ui,r=ui,s=jn,a=rl,o=di,l=ws,c=Dn.DEFAULT_ANISOTROPY,u=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oE++}),this.uuid=Sl(),this.name="",this.source=new $x(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(No("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===fs?Ce:hs),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uh:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case dh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uh:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case dh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return No("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ce?fs:Hx}set encoding(e){No("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===fs?Ce:hs}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=zx;Dn.DEFAULT_ANISOTROPY=1;class Dt{constructor(e=0,t=0,i=0,r=1){Dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],g=l[9],m=l[2],_=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-m)<.01&&Math.abs(g-_)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+m)<.1&&Math.abs(g+_)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,S=(p+1)/2,M=(h+1)/2,R=(u+f)/4,E=(d+m)/4,L=(g+_)/4;return x>S&&x>M?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=R/i,s=E/i):S>M?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=R/r,s=L/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=E/s,r=L/s),this.set(i,r,s,t),this}let v=Math.sqrt((_-g)*(_-g)+(d-m)*(d-m)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(_-g)/v,this.y=(d-m)/v,this.z=(f-u)/v,this.w=Math.acos((c+p+h-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ts extends Ka{constructor(e=1,t=1,i={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);const r={width:e,height:t,depth:1};i.encoding!==void 0&&(No("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===fs?Ce:hs),this.texture=new Dn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.internalFormat=i.internalFormat!==void 0?i.internalFormat:null,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:jn,this.depthBuffer=i.depthBuffer!==void 0?i.depthBuffer:!0,this.stencilBuffer=i.stencilBuffer!==void 0?i.stencilBuffer:!1,this.depthTexture=i.depthTexture!==void 0?i.depthTexture:null,this.samples=i.samples!==void 0?i.samples:0}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new $x(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qx extends Dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lE extends Dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ml{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const f=s[a+0],p=s[a+1],g=s[a+2],m=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=m;return}if(d!==m||l!==f||c!==p||u!==g){let _=1-o;const h=l*f+c*p+u*g+d*m,v=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){const M=Math.sqrt(x),R=Math.atan2(M,h*v);_=Math.sin(_*R)/M,o=Math.sin(o*R)/M}const S=o*v;if(l=l*_+f*S,c=c*_+p*S,u=u*_+g*S,d=d*_+m*S,_===1-o){const M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],f=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*p-c*f,e[t+1]=l*g+u*f+c*d-o*p,e[t+2]=c*g+u*p+o*f-l*d,e[t+3]=u*g-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"YZX":this._x=f*u*d+c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d-f*p*g;break;case"XZY":this._x=f*u*d-c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,i=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Z_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Z_.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=l*t+a*r-o*i,u=l*i+o*t-s*r,d=l*r+s*i-a*t,f=-s*t-a*i-o*r;return this.x=c*l+f*-s+u*-o-d*-a,this.y=u*l+f*-a+d*-s-c*-o,this.z=d*l+f*-o+c*-a-u*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ad.copy(this).projectOnVector(e),this.sub(Ad)}reflect(e){return this.sub(Ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ad=new q,Z_=new Ml;class Rl{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){if(e.updateWorldMatrix(!1,!1),e.boundingBox!==void 0)e.boundingBox===null&&e.computeBoundingBox(),Ns.copy(e.boundingBox),Ns.applyMatrix4(e.matrixWorld),this.union(Ns);else{const r=e.geometry;if(r!==void 0)if(t&&r.attributes!==void 0&&r.attributes.position!==void 0){const s=r.attributes.position;for(let a=0,o=s.count;a<o;a++)Ai.fromBufferAttribute(s,a).applyMatrix4(e.matrixWorld),this.expandByPoint(Ai)}else r.boundingBox===null&&r.computeBoundingBox(),Ns.copy(r.boundingBox),Ns.applyMatrix4(e.matrixWorld),this.union(Ns)}const i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),Xl.subVectors(this.max,co),Is.subVectors(e.a,co),ks.subVectors(e.b,co),Os.subVectors(e.c,co),tr.subVectors(ks,Is),nr.subVectors(Os,ks),Xr.subVectors(Is,Os);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-Xr.z,Xr.y,tr.z,0,-tr.x,nr.z,0,-nr.x,Xr.z,0,-Xr.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-Xr.y,Xr.x,0];return!Pd(t,Is,ks,Os,Xl)||(t=[1,0,0,0,1,0,0,0,1],!Pd(t,Is,ks,Os,Xl))?!1:($l.crossVectors(tr,nr),t=[$l.x,$l.y,$l.z],Pd(t,Is,ks,Os,Xl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Li=[new q,new q,new q,new q,new q,new q,new q,new q],Ai=new q,Ns=new Rl,Is=new q,ks=new q,Os=new q,tr=new q,nr=new q,Xr=new q,co=new q,Xl=new q,$l=new q,$r=new q;function Pd(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){$r.fromArray(n,s);const o=r.x*Math.abs($r.x)+r.y*Math.abs($r.y)+r.z*Math.abs($r.z),l=e.dot($r),c=t.dot($r),u=i.dot($r);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const cE=new Rl,uo=new q,Dd=new q;class Ep{constructor(e=new q,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):cE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);const t=uo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(uo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(Dd)),this.expandByPoint(uo.copy(e.center).sub(Dd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pi=new q,Fd=new q,ql=new q,ir=new q,Nd=new q,Yl=new q,Id=new q;class uE{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Fd.copy(e).add(t).multiplyScalar(.5),ql.copy(t).sub(e).normalize(),ir.copy(this.origin).sub(Fd);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ql),o=ir.dot(this.direction),l=-ir.dot(ql),c=ir.lengthSq(),u=Math.abs(1-a*a);let d,f,p,g;if(u>0)if(d=a*l-o,f=a*o-l,g=s*u,d>=0)if(f>=-g)if(f<=g){const m=1/u;d*=m,f*=m,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Fd).addScaledVector(ql,f),p}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);const i=Pi.dot(this.direction),r=Pi.dot(Pi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,i,r,s){Nd.subVectors(t,e),Yl.subVectors(i,e),Id.crossVectors(Nd,Yl);let a=this.direction.dot(Id),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ir.subVectors(this.origin,e);const l=o*this.direction.dot(Yl.crossVectors(ir,Yl));if(l<0)return null;const c=o*this.direction.dot(Nd.cross(ir));if(c<0||l+c>a)return null;const u=-o*ir.dot(Id);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(){St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,i,r,s,a,o,l,c,u,d,f,p,g,m,_){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=m,h[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Bs.setFromMatrixColumn(e,0).length(),s=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*u,p=a*d,g=o*u,m=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-m*c,t[9]=-o*l,t[2]=m-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,p=l*d,g=c*u,m=c*d;t[0]=f+m*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=m+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,p=l*d,g=c*u,m=c*d;t[0]=f-m*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=m-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,p=a*d,g=o*u,m=o*d;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+m,t[1]=l*d,t[5]=m*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,g=o*l,m=o*c;t[0]=l*u,t[4]=m-f*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+g,t[10]=f-m*d}else if(e.order==="XZY"){const f=a*l,p=a*c,g=o*l,m=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+m,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=m*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dE,e,fE)}lookAt(e,t,i){const r=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),rr.crossVectors(i,Mn),rr.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),rr.crossVectors(i,Mn)),rr.normalize(),Kl.crossVectors(Mn,rr),r[0]=rr.x,r[4]=Kl.x,r[8]=Mn.x,r[1]=rr.y,r[5]=Kl.y,r[9]=Mn.y,r[2]=rr.z,r[6]=Kl.z,r[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],g=i[2],m=i[6],_=i[10],h=i[14],v=i[3],x=i[7],S=i[11],M=i[15],R=r[0],E=r[4],L=r[8],b=r[12],w=r[1],$=r[5],j=r[9],N=r[13],B=r[2],k=r[6],K=r[10],X=r[14],P=r[3],W=r[7],H=r[11],oe=r[15];return s[0]=a*R+o*w+l*B+c*P,s[4]=a*E+o*$+l*k+c*W,s[8]=a*L+o*j+l*K+c*H,s[12]=a*b+o*N+l*X+c*oe,s[1]=u*R+d*w+f*B+p*P,s[5]=u*E+d*$+f*k+p*W,s[9]=u*L+d*j+f*K+p*H,s[13]=u*b+d*N+f*X+p*oe,s[2]=g*R+m*w+_*B+h*P,s[6]=g*E+m*$+_*k+h*W,s[10]=g*L+m*j+_*K+h*H,s[14]=g*b+m*N+_*X+h*oe,s[3]=v*R+x*w+S*B+M*P,s[7]=v*E+x*$+S*k+M*W,s[11]=v*L+x*j+S*K+M*H,s[15]=v*b+x*N+S*X+M*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],m=e[7],_=e[11],h=e[15];return g*(+s*l*d-r*c*d-s*o*f+i*c*f+r*o*p-i*l*p)+m*(+t*l*p-t*c*f+s*a*f-r*a*p+r*c*u-s*l*u)+_*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*u-i*c*u)+h*(-r*o*u-t*l*d+t*o*f+r*a*d-i*a*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],m=e[13],_=e[14],h=e[15],v=d*_*c-m*f*c+m*l*p-o*_*p-d*l*h+o*f*h,x=g*f*c-u*_*c-g*l*p+a*_*p+u*l*h-a*f*h,S=u*m*c-g*d*c+g*o*p-a*m*p-u*o*h+a*d*h,M=g*d*l-u*m*l-g*o*f+a*m*f+u*o*_-a*d*_,R=t*v+i*x+r*S+s*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/R;return e[0]=v*E,e[1]=(m*f*s-d*_*s-m*r*p+i*_*p+d*r*h-i*f*h)*E,e[2]=(o*_*s-m*l*s+m*r*c-i*_*c-o*r*h+i*l*h)*E,e[3]=(d*l*s-o*f*s-d*r*c+i*f*c+o*r*p-i*l*p)*E,e[4]=x*E,e[5]=(u*_*s-g*f*s+g*r*p-t*_*p-u*r*h+t*f*h)*E,e[6]=(g*l*s-a*_*s-g*r*c+t*_*c+a*r*h-t*l*h)*E,e[7]=(a*f*s-u*l*s+u*r*c-t*f*c-a*r*p+t*l*p)*E,e[8]=S*E,e[9]=(g*d*s-u*m*s-g*i*p+t*m*p+u*i*h-t*d*h)*E,e[10]=(a*m*s-g*o*s+g*i*c-t*m*c-a*i*h+t*o*h)*E,e[11]=(u*o*s-a*d*s-u*i*c+t*d*c+a*i*p-t*o*p)*E,e[12]=M*E,e[13]=(u*m*r-g*d*r+g*i*f-t*m*f-u*i*_+t*d*_)*E,e[14]=(g*o*r-a*m*r-g*i*l+t*m*l+a*i*_-t*o*_)*E,e[15]=(a*d*r-u*o*r+u*i*l-t*d*l-a*i*f+t*o*f)*E,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,f=s*c,p=s*u,g=s*d,m=a*u,_=a*d,h=o*d,v=l*c,x=l*u,S=l*d,M=i.x,R=i.y,E=i.z;return r[0]=(1-(m+h))*M,r[1]=(p+S)*M,r[2]=(g-x)*M,r[3]=0,r[4]=(p-S)*R,r[5]=(1-(f+h))*R,r[6]=(_+v)*R,r[7]=0,r[8]=(g+x)*E,r[9]=(_-v)*E,r[10]=(1-(f+m))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Bs.set(r[0],r[1],r[2]).length();const a=Bs.set(r[4],r[5],r[6]).length(),o=Bs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ii.copy(this);const c=1/s,u=1/a,d=1/o;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,t.setFromRotationMatrix(ii),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a){const o=this.elements,l=2*s/(t-e),c=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),f=-(a+s)/(a-s),p=-2*a*s/(a-s);return o[0]=l,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=c,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=f,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,i,r,s,a){const o=this.elements,l=1/(t-e),c=1/(i-r),u=1/(a-s),d=(t+e)*l,f=(i+r)*c,p=(a+s)*u;return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-d,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-f,o[2]=0,o[6]=0,o[10]=-2*u,o[14]=-p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Bs=new q,ii=new St,dE=new q(0,0,0),fE=new q(1,1,1),rr=new q,Kl=new q,Mn=new q,Q_=new St,J_=new Ml;class Nu{constructor(e=0,t=0,i=0,r=Nu.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(cn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-cn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Q_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Q_,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return J_.setFromEuler(this),this.setFromQuaternion(J_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nu.DEFAULT_ORDER="XYZ";class Yx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hE=0;const eg=new q,zs=new Ml,Di=new St,Zl=new q,fo=new q,pE=new q,mE=new Ml,tg=new q(1,0,0),ng=new q(0,1,0),ig=new q(0,0,1),_E={type:"added"},rg={type:"removed"};class qt extends Ka{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hE++}),this.uuid=Sl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new q,t=new Nu,i=new Ml,r=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new Oe}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Yx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(tg,e)}rotateY(e){return this.rotateOnAxis(ng,e)}rotateZ(e){return this.rotateOnAxis(ig,e)}translateOnAxis(e,t){return eg.copy(e).applyQuaternion(this.quaternion),this.position.add(eg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tg,e)}translateY(e){return this.translateOnAxis(ng,e)}translateZ(e){return this.translateOnAxis(ig,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zl.copy(e):Zl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(fo,Zl,this.up):Di.lookAt(Zl,fo,this.up),this.quaternion.setFromRotationMatrix(Di),r&&(Di.extractRotation(r.matrixWorld),zs.setFromRotationMatrix(Di),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(_E)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rg)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const t=this.children[e];t.parent=null,t.dispatchEvent(rg)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t){let i=[];this[e]===t&&i.push(this);for(let r=0,s=this.children.length;r<s;r++){const a=this.children[r].getObjectsByProperty(e,t);a.length>0&&(i=i.concat(a))}return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,pE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,mE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++){const s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++){const o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}qt.DEFAULT_UP=new q(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ri=new q,Fi=new q,kd=new q,Ni=new q,Gs=new q,Hs=new q,sg=new q,Od=new q,Bd=new q,zd=new q;let Ql=!1;class ci{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ri.subVectors(e,t),r.cross(ri);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ri.subVectors(r,t),Fi.subVectors(i,t),kd.subVectors(e,t);const a=ri.dot(ri),o=ri.dot(Fi),l=ri.dot(kd),c=Fi.dot(Fi),u=Fi.dot(kd),d=a*c-o*o;if(d===0)return s.set(-2,-1,-1);const f=1/d,p=(c*l-o*u)*f,g=(a*u-o*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ni),Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getUV(e,t,i,r,s,a,o,l){return Ql===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ql=!0),this.getInterpolation(e,t,i,r,s,a,o,l)}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Ni),l.setScalar(0),l.addScaledVector(s,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l}static isFrontFacing(e,t,i,r){return ri.subVectors(i,t),Fi.subVectors(e,t),ri.cross(Fi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ri.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return Ql===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ql=!0),ci.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return ci.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Gs.subVectors(r,i),Hs.subVectors(s,i),Od.subVectors(e,i);const l=Gs.dot(Od),c=Hs.dot(Od);if(l<=0&&c<=0)return t.copy(i);Bd.subVectors(e,r);const u=Gs.dot(Bd),d=Hs.dot(Bd);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Gs,a);zd.subVectors(e,s);const p=Gs.dot(zd),g=Hs.dot(zd);if(g>=0&&p<=g)return t.copy(s);const m=p*c-l*g;if(m<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Hs,o);const _=u*g-p*d;if(_<=0&&d-u>=0&&p-g>=0)return sg.subVectors(s,r),o=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(sg,o);const h=1/(_+m+f);return a=m*h,o=f*h,t.copy(i).addScaledVector(Gs,a).addScaledVector(Hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let gE=0;class El extends Ka{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gE++}),this.uuid=Sl(),this.name="",this.type="Material",this.blending=ba,this.side=Dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Ox,this.blendDst=Bx,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=oh,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Q1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ed,this.stencilZFail=Ed,this.stencilZPass=Ed,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ba&&(i.blending=this.blending),this.side!==Dr&&(i.side=this.side),this.vertexColors&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=this.transparent),i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.stencilWrite=this.stencilWrite,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(i.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(i.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(i.wireframe=this.wireframe),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=this.flatShading),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Kx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Jl={h:0,s:0,l:0};function Gd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&i===void 0?this.set(e):this.setRGB(e,t,i)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ce){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ni.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ni.workingColorSpace){return this.r=e,this.g=t,this.b=i,ni.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ni.workingColorSpace){if(e=J1(e,1),t=cn(t,0,1),i=cn(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Gd(a,s,e+1/3),this.g=Gd(a,s,e),this.b=Gd(a,s,e-1/3)}return ni.toWorkingColorSpace(this,r),this}setStyle(e,t=Ce){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ce){const i=Kx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ma(e.r),this.g=Ma(e.g),this.b=Ma(e.b),this}copyLinearToSRGB(e){return this.r=Cd(e.r),this.g=Cd(e.g),this.b=Cd(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ce){return ni.fromWorkingColorSpace(jt.copy(this),e),Math.round(cn(jt.r*255,0,255))*65536+Math.round(cn(jt.g*255,0,255))*256+Math.round(cn(jt.b*255,0,255))}getHexString(e=Ce){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ni.workingColorSpace){ni.fromWorkingColorSpace(jt.copy(this),t);const i=jt.r,r=jt.g,s=jt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ni.workingColorSpace){return ni.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Ce){ni.fromWorkingColorSpace(jt.copy(this),e);const t=jt.r,i=jt.g,r=jt.b;return e!==Ce?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(si),si.h+=e,si.s+=t,si.l+=i,this.setHSL(si.h,si.s,si.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Jl);const i=Td(si.h,Jl.h,t),r=Td(si.s,Jl.s,t),s=Td(si.l,Jl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new Qe;Qe.NAMES=Kx;class Zx extends El{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new q,ec=new qe;class Ti{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$_,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXY(t,ec.x,ec.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jl(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jl(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jl(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jl(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),r=Sn(r,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$_&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class Qx extends Ti{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Jx extends Ti{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ps extends Ti{constructor(e,t,i){super(new Float32Array(e),t,i)}}let vE=0;const Gn=new St,Hd=new qt,Vs=new q,Rn=new Rl,ho=new Rl,At=new q;class As extends Ka{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vE++}),this.uuid=Sl(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jx(e)?Jx:Qx)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Oe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,i){return Gn.makeTranslation(e,t,i),this.applyMatrix4(Gn),this}scale(e,t,i){return Gn.makeScale(e,t,i),this.applyMatrix4(Gn),this}lookAt(e){return Hd.lookAt(e),Hd.updateMatrix(),this.applyMatrix4(Hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){const t=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ps(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ep);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ho.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Rn.min,ho.min),Rn.expandByPoint(At),At.addVectors(Rn.max,ho.max),Rn.expandByPoint(At)):(Rn.expandByPoint(ho.min),Rn.expandByPoint(ho.max))}Rn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)At.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(At));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)At.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(e,c),At.add(Vs)),r=Math.max(r,i.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=t.position.array,s=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ti(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let w=0;w<o;w++)c[w]=new q,u[w]=new q;const d=new q,f=new q,p=new q,g=new qe,m=new qe,_=new qe,h=new q,v=new q;function x(w,$,j){d.fromArray(r,w*3),f.fromArray(r,$*3),p.fromArray(r,j*3),g.fromArray(a,w*2),m.fromArray(a,$*2),_.fromArray(a,j*2),f.sub(d),p.sub(d),m.sub(g),_.sub(g);const N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(h.copy(f).multiplyScalar(_.y).addScaledVector(p,-m.y).multiplyScalar(N),v.copy(p).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(N),c[w].add(h),c[$].add(h),c[j].add(h),u[w].add(v),u[$].add(v),u[j].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let w=0,$=S.length;w<$;++w){const j=S[w],N=j.start,B=j.count;for(let k=N,K=N+B;k<K;k+=3)x(i[k+0],i[k+1],i[k+2])}const M=new q,R=new q,E=new q,L=new q;function b(w){E.fromArray(s,w*3),L.copy(E);const $=c[w];M.copy($),M.sub(E.multiplyScalar(E.dot($))).normalize(),R.crossVectors(L,$);const N=R.dot(u[w])<0?-1:1;l[w*4]=M.x,l[w*4+1]=M.y,l[w*4+2]=M.z,l[w*4+3]=N}for(let w=0,$=S.length;w<$;++w){const j=S[w],N=j.start,B=j.count;for(let k=N,K=N+B;k<K;k+=3)b(i[k+0]),b(i[k+1]),b(i[k+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ti(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new q,s=new q,a=new q,o=new q,l=new q,c=new q,u=new q,d=new q;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),m=e.getX(f+1),_=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,_),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeGeometries() instead."),this}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let p=0,g=0;for(let m=0,_=l.length;m<_;m++){o.isInterleavedBufferAttribute?p=l[m]*o.data.stride+o.offset:p=l[m]*u;for(let h=0;h<u;h++)f[g++]=c[p++]}return new Ti(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new As,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ag=new St,gi=new uE,tc=new Ep,og=new q,Ws=new q,js=new q,Xs=new q,Vd=new q,nc=new q,ic=new qe,rc=new qe,sc=new qe,lg=new q,cg=new q,ug=new q,ac=new q,oc=new q;class Mi extends qt{constructor(e=new As,t=new Zx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){nc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(Vd.fromBufferAttribute(d,e),a?nc.addScaledVector(Vd,u):nc.addScaledVector(Vd.sub(t),u))}t.add(nc)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(s),gi.copy(e.ray).recast(e.near),!(tc.containsPoint(gi.origin)===!1&&(gi.intersectSphere(tc,og)===null||gi.origin.distanceToSquared(og)>(e.far-e.near)**2))&&(ag.copy(s).invert(),gi.copy(e.ray).applyMatrix4(ag),!(i.boundingBox!==null&&gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t)))}_computeIntersections(e,t){let i;const r=this.geometry,s=this.material,a=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(s))for(let p=0,g=d.length;p<g;p++){const m=d[p],_=s[m.materialIndex],h=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=h,S=v;x<S;x+=3){const M=a.getX(x),R=a.getX(x+1),E=a.getX(x+2);i=lc(this,_,e,gi,l,c,u,M,R,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){const h=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);i=lc(this,s,e,gi,l,c,u,h,v,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(s))for(let p=0,g=d.length;p<g;p++){const m=d[p],_=s[m.materialIndex],h=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=h,S=v;x<S;x+=3){const M=x,R=x+1,E=x+2;i=lc(this,_,e,gi,l,c,u,M,R,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){const h=m,v=m+1,x=m+2;i=lc(this,s,e,gi,l,c,u,h,v,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function xE(n,e,t,i,r,s,a,o){let l;if(e.side===mn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Dr,o),l===null)return null;oc.copy(o),oc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(oc);return c<t.near||c>t.far?null:{distance:c,point:oc.clone(),object:n}}function lc(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Ws),n.getVertexPosition(l,js),n.getVertexPosition(c,Xs);const u=xE(n,e,t,i,Ws,js,Xs,ac);if(u){r&&(ic.fromBufferAttribute(r,o),rc.fromBufferAttribute(r,l),sc.fromBufferAttribute(r,c),u.uv=ci.getInterpolation(ac,Ws,js,Xs,ic,rc,sc,new qe)),s&&(ic.fromBufferAttribute(s,o),rc.fromBufferAttribute(s,l),sc.fromBufferAttribute(s,c),u.uv1=ci.getInterpolation(ac,Ws,js,Xs,ic,rc,sc,new qe),u.uv2=u.uv1),a&&(lg.fromBufferAttribute(a,o),cg.fromBufferAttribute(a,l),ug.fromBufferAttribute(a,c),u.normal=ci.getInterpolation(ac,Ws,js,Xs,lg,cg,ug,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new q,materialIndex:0};ci.getNormal(Ws,js,Xs,d.normal),u.face=d}return u}class Za extends As{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ps(c,3)),this.setAttribute("normal",new ps(u,3)),this.setAttribute("uv",new ps(d,2));function g(m,_,h,v,x,S,M,R,E,L,b){const w=S/E,$=M/L,j=S/2,N=M/2,B=R/2,k=E+1,K=L+1;let X=0,P=0;const W=new q;for(let H=0;H<K;H++){const oe=H*$-N;for(let G=0;G<k;G++){const F=G*w-j;W[m]=F*v,W[_]=oe*x,W[h]=B,c.push(W.x,W.y,W.z),W[m]=0,W[_]=0,W[h]=R>0?1:-1,u.push(W.x,W.y,W.z),d.push(G/E),d.push(1-H/L),X+=1}}for(let H=0;H<L;H++)for(let oe=0;oe<E;oe++){const G=f+oe+k*H,F=f+oe+k*(H+1),A=f+(oe+1)+k*(H+1),Y=f+(oe+1)+k*H;l.push(G,F,Y),l.push(F,A,Y),P+=6}o.addGroup(p,P,b),p+=P,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Za(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Oa(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Jt(n){const e={};for(let t=0;t<n.length;t++){const i=Oa(n[t]);for(const r in i)e[r]=i[r]}return e}function yE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ey(n){return n.getRenderTarget()===null?n.outputColorSpace:Ui}const bE={clone:Oa,merge:Jt};var SE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ME=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Us extends El{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=SE,this.fragmentShader=ME,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oa(e.uniforms),this.uniformsGroups=yE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ty extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Xn extends ty{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hh*2*Math.atan(Math.tan(wd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wd*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const $s=-90,qs=1;class RE extends qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i;const r=new Xn($s,qs,e,t);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(1,0,0),this.add(r);const s=new Xn($s,qs,e,t);s.layers=this.layers,s.up.set(0,1,0),s.lookAt(-1,0,0),this.add(s);const a=new Xn($s,qs,e,t);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(0,1,0),this.add(a);const o=new Xn($s,qs,e,t);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(0,-1,0),this.add(o);const l=new Xn($s,qs,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const c=new Xn($s,qs,e,t);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,-1),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();const i=this.renderTarget,[r,s,a,o,l,c]=this.children,u=e.getRenderTarget(),d=e.toneMapping,f=e.xr.enabled;e.toneMapping=ji,e.xr.enabled=!1;const p=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0),e.render(t,r),e.setRenderTarget(i,1),e.render(t,s),e.setRenderTarget(i,2),e.render(t,a),e.setRenderTarget(i,3),e.render(t,o),e.setRenderTarget(i,4),e.render(t,l),i.texture.generateMipmaps=p,e.setRenderTarget(i,5),e.render(t,c),e.setRenderTarget(u),e.toneMapping=d,e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}}class ny extends Dn{constructor(e,t,i,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Na,super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class EE extends Ts{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(No("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===fs?Ce:hs),this.texture=new ny(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Za(5,5,5),s=new Us({name:"CubemapFromEquirect",uniforms:Oa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Tr});s.uniforms.tEquirect.value=t;const a=new Mi(r,s),o=t.minFilter;return t.minFilter===rl&&(t.minFilter=jn),new RE(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Wd=new q,wE=new q,TE=new Oe;class Jr{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Wd.subVectors(i,t).cross(wE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Wd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||TE.getNormalMatrix(e),r=this.coplanarPoint(Wd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qr=new Ep,cc=new q;class wp{constructor(e=new Jr,t=new Jr,i=new Jr,r=new Jr,s=new Jr,a=new Jr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e){const t=this.planes,i=e.elements,r=i[0],s=i[1],a=i[2],o=i[3],l=i[4],c=i[5],u=i[6],d=i[7],f=i[8],p=i[9],g=i[10],m=i[11],_=i[12],h=i[13],v=i[14],x=i[15];return t[0].setComponents(o-r,d-l,m-f,x-_).normalize(),t[1].setComponents(o+r,d+l,m+f,x+_).normalize(),t[2].setComponents(o+s,d+c,m+p,x+h).normalize(),t[3].setComponents(o-s,d-c,m-p,x-h).normalize(),t[4].setComponents(o-a,d-u,m-g,x-v).normalize(),t[5].setComponents(o+a,d+u,m+g,x+v).normalize(),this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){return qr.center.set(0,0,0),qr.radius=.7071067811865476,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(cc.x=r.normal.x>0?e.max.x:e.min.x,cc.y=r.normal.y>0?e.max.y:e.min.y,cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function iy(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function UE(n,e){const t=e.isWebGL2,i=new WeakMap;function r(c,u){const d=c.array,f=c.usage,p=n.createBuffer();n.bindBuffer(u,p),n.bufferData(u,d,f),c.onUploadCallback();let g;if(d instanceof Float32Array)g=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=n.SHORT;else if(d instanceof Uint32Array)g=n.UNSIGNED_INT;else if(d instanceof Int32Array)g=n.INT;else if(d instanceof Int8Array)g=n.BYTE;else if(d instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version}}function s(c,u,d){const f=u.array,p=u.updateRange;n.bindBuffer(d,c),p.count===-1?n.bufferSubData(d,0,f):(t?n.bufferSubData(d,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):n.bufferSubData(d,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=i.get(c);d===void 0?i.set(c,r(c,u)):d.version<c.version&&(s(d.buffer,c,u),d.version=c.version)}return{get:a,remove:o,update:l}}class Iu extends As{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,f=t/l,p=[],g=[],m=[],_=[];for(let h=0;h<u;h++){const v=h*f-a;for(let x=0;x<c;x++){const S=x*d-s;g.push(S,-v,0),m.push(0,0,1),_.push(x/o),_.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<o;v++){const x=v+c*h,S=v+c*(h+1),M=v+1+c*(h+1),R=v+1+c*h;p.push(x,S,R),p.push(S,M,R)}this.setIndex(p),this.setAttribute("position",new ps(g,3)),this.setAttribute("normal",new ps(m,3)),this.setAttribute("uv",new ps(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Iu(e.width,e.height,e.widthSegments,e.heightSegments)}}var CE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,LE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,AE=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,PE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,DE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,FE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NE="vec3 transformed = vec3( position );",IE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,OE=`#ifdef USE_IRIDESCENCE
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
		float R21 = R12;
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
#endif`,BE=`#ifdef USE_BUMPMAP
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
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,GE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,HE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,VE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,WE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,XE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,$E=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,qE=`#define PI 3.141592653589793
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,YE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,KE=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ZE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,QE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ew=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tw="gl_FragColor = linearToOutputTexel( gl_FragColor );",nw=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iw=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,rw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sw=`#ifdef USE_ENVMAP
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
#endif`,aw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ow=`#ifdef USE_ENVMAP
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
#endif`,lw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fw=`#ifdef USE_GRADIENTMAP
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
}`,hw=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,pw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_w=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,vw=`#if defined( USE_ENVMAP )
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
#endif`,xw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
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
#endif`,Rw=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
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
	float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
	float D = D_GGX( alpha, dotNH );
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
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,Ew=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometry, directLight );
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ww=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,Uw=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cw=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lw=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Aw=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Pw=`#ifdef USE_MAP
	diffuseColor *= texture2D( map, vMapUv );
#endif`,Dw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nw=`#if defined( USE_POINTS_UV )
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
#endif`,Iw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ow=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,zw=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Gw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Hw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#ifdef USE_NORMALMAP_TANGENTSPACE
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal, vNormalMapUv );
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
vec3 geometryNormal = normal;`,Vw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ww=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$w=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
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
#endif`,qw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Yw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,eT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,oT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,uT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,fT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hT=`#ifdef USE_SKINNING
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
#endif`,pT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_T=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vT=`#ifdef USE_TRANSMISSION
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
	vec4 transmission = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmission.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
#endif`,xT=`#ifdef USE_TRANSMISSION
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
	vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return radiance;
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance * radiance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
	}
#endif`,yT=`#ifdef USE_UV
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
#endif`,bT=`#ifdef USE_UV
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
#endif`,ST=`#ifdef USE_UV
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
#endif`,MT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const RT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ET=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,wT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,UT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,LT=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,AT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,PT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,DT=`#define DISTANCE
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
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,FT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,IT=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kT=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,OT=`#include <common>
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
	#include <morphcolor_vertex>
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
}`,BT=`uniform vec3 diffuse;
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
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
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
}`,GT=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,VT=`#define MATCAP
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
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,jT=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,XT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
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
}`,$T=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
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
	#include <morphcolor_vertex>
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
}`,YT=`#define STANDARD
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
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KT=`#define TOON
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,ZT=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QT=`uniform float size;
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
}`,JT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e2=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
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
}`,t2=`uniform vec3 color;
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
	#include <encodings_fragment>
	#include <fog_fragment>
}`,n2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,i2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Ae={alphamap_fragment:CE,alphamap_pars_fragment:LE,alphatest_fragment:AE,alphatest_pars_fragment:PE,aomap_fragment:DE,aomap_pars_fragment:FE,begin_vertex:NE,beginnormal_vertex:IE,bsdfs:kE,iridescence_fragment:OE,bumpmap_pars_fragment:BE,clipping_planes_fragment:zE,clipping_planes_pars_fragment:GE,clipping_planes_pars_vertex:HE,clipping_planes_vertex:VE,color_fragment:WE,color_pars_fragment:jE,color_pars_vertex:XE,color_vertex:$E,common:qE,cube_uv_reflection_fragment:YE,defaultnormal_vertex:KE,displacementmap_pars_vertex:ZE,displacementmap_vertex:QE,emissivemap_fragment:JE,emissivemap_pars_fragment:ew,encodings_fragment:tw,encodings_pars_fragment:nw,envmap_fragment:iw,envmap_common_pars_fragment:rw,envmap_pars_fragment:sw,envmap_pars_vertex:aw,envmap_physical_pars_fragment:vw,envmap_vertex:ow,fog_vertex:lw,fog_pars_vertex:cw,fog_fragment:uw,fog_pars_fragment:dw,gradientmap_pars_fragment:fw,lightmap_fragment:hw,lightmap_pars_fragment:pw,lights_lambert_fragment:mw,lights_lambert_pars_fragment:_w,lights_pars_begin:gw,lights_toon_fragment:xw,lights_toon_pars_fragment:yw,lights_phong_fragment:bw,lights_phong_pars_fragment:Sw,lights_physical_fragment:Mw,lights_physical_pars_fragment:Rw,lights_fragment_begin:Ew,lights_fragment_maps:ww,lights_fragment_end:Tw,logdepthbuf_fragment:Uw,logdepthbuf_pars_fragment:Cw,logdepthbuf_pars_vertex:Lw,logdepthbuf_vertex:Aw,map_fragment:Pw,map_pars_fragment:Dw,map_particle_fragment:Fw,map_particle_pars_fragment:Nw,metalnessmap_fragment:Iw,metalnessmap_pars_fragment:kw,morphcolor_vertex:Ow,morphnormal_vertex:Bw,morphtarget_pars_vertex:zw,morphtarget_vertex:Gw,normal_fragment_begin:Hw,normal_fragment_maps:Vw,normal_pars_fragment:Ww,normal_pars_vertex:jw,normal_vertex:Xw,normalmap_pars_fragment:$w,clearcoat_normal_fragment_begin:qw,clearcoat_normal_fragment_maps:Yw,clearcoat_pars_fragment:Kw,iridescence_pars_fragment:Zw,output_fragment:Qw,packing:Jw,premultiplied_alpha_fragment:eT,project_vertex:tT,dithering_fragment:nT,dithering_pars_fragment:iT,roughnessmap_fragment:rT,roughnessmap_pars_fragment:sT,shadowmap_pars_fragment:aT,shadowmap_pars_vertex:oT,shadowmap_vertex:lT,shadowmask_pars_fragment:cT,skinbase_vertex:uT,skinning_pars_vertex:dT,skinning_vertex:fT,skinnormal_vertex:hT,specularmap_fragment:pT,specularmap_pars_fragment:mT,tonemapping_fragment:_T,tonemapping_pars_fragment:gT,transmission_fragment:vT,transmission_pars_fragment:xT,uv_pars_fragment:yT,uv_pars_vertex:bT,uv_vertex:ST,worldpos_vertex:MT,background_vert:RT,background_frag:ET,backgroundCube_vert:wT,backgroundCube_frag:TT,cube_vert:UT,cube_frag:CT,depth_vert:LT,depth_frag:AT,distanceRGBA_vert:PT,distanceRGBA_frag:DT,equirect_vert:FT,equirect_frag:NT,linedashed_vert:IT,linedashed_frag:kT,meshbasic_vert:OT,meshbasic_frag:BT,meshlambert_vert:zT,meshlambert_frag:GT,meshmatcap_vert:HT,meshmatcap_frag:VT,meshnormal_vert:WT,meshnormal_frag:jT,meshphong_vert:XT,meshphong_frag:$T,meshphysical_vert:qT,meshphysical_frag:YT,meshtoon_vert:KT,meshtoon_frag:ZT,points_vert:QT,points_frag:JT,shadow_vert:e2,shadow_frag:t2,sprite_vert:n2,sprite_frag:i2},ce={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaTest:{value:0}}},yi={basic:{uniforms:Jt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Jt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Jt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Jt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Jt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Jt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Jt([ce.points,ce.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Jt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Jt([ce.common,ce.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Jt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Jt([ce.sprite,ce.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:Jt([ce.common,ce.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:Jt([ce.lights,ce.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};yi.physical={uniforms:Jt([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};const uc={r:0,b:0,g:0};function r2(n,e,t,i,r,s,a){const o=new Qe(0);let l=s===!0?0:1,c,u,d=null,f=0,p=null;function g(_,h){let v=!1,x=h.isScene===!0?h.background:null;switch(x&&x.isTexture&&(x=(h.backgroundBlurriness>0?t:e).get(x)),x===null?m(o,l):x&&x.isColor&&(m(x,1),v=!0),n.xr.getEnvironmentBlendMode()){case"opaque":v=!0;break;case"additive":i.buffers.color.setClear(0,0,0,1,a),v=!0;break;case"alpha-blend":i.buffers.color.setClear(0,0,0,0,a),v=!0;break}(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Fu)?(u===void 0&&(u=new Mi(new Za(1,1,1),new Us({name:"BackgroundCubeMaterial",uniforms:Oa(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,u.material.toneMapped=x.colorSpace!==Ce,(d!==x||f!==x.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=x,f=x.version,p=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Mi(new Iu(2,2),new Us({name:"BackgroundMaterial",uniforms:Oa(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Dr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,c.material.toneMapped=x.colorSpace!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,h){_.getRGB(uc,ey(n)),i.buffers.color.setClear(uc.r,uc.g,uc.b,h,a)}return{getClearColor:function(){return o},setClearColor:function(_,h=1){o.set(_),l=h,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(o,l)},render:g}}function s2(n,e,t,i){const r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=_(null);let c=l,u=!1;function d(B,k,K,X,P){let W=!1;if(a){const H=m(X,K,k);c!==H&&(c=H,p(c.object)),W=h(B,X,K,P),W&&v(B,X,K,P)}else{const H=k.wireframe===!0;(c.geometry!==X.id||c.program!==K.id||c.wireframe!==H)&&(c.geometry=X.id,c.program=K.id,c.wireframe=H,W=!0)}P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(W||u)&&(u=!1,L(B,k,K,X),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function f(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function p(B){return i.isWebGL2?n.bindVertexArray(B):s.bindVertexArrayOES(B)}function g(B){return i.isWebGL2?n.deleteVertexArray(B):s.deleteVertexArrayOES(B)}function m(B,k,K){const X=K.wireframe===!0;let P=o[B.id];P===void 0&&(P={},o[B.id]=P);let W=P[k.id];W===void 0&&(W={},P[k.id]=W);let H=W[X];return H===void 0&&(H=_(f()),W[X]=H),H}function _(B){const k=[],K=[],X=[];for(let P=0;P<r;P++)k[P]=0,K[P]=0,X[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:K,attributeDivisors:X,object:B,attributes:{},index:null}}function h(B,k,K,X){const P=c.attributes,W=k.attributes;let H=0;const oe=K.getAttributes();for(const G in oe)if(oe[G].location>=0){const A=P[G];let Y=W[G];if(Y===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(Y=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(Y=B.instanceColor)),A===void 0||A.attribute!==Y||Y&&A.data!==Y.data)return!0;H++}return c.attributesNum!==H||c.index!==X}function v(B,k,K,X){const P={},W=k.attributes;let H=0;const oe=K.getAttributes();for(const G in oe)if(oe[G].location>=0){let A=W[G];A===void 0&&(G==="instanceMatrix"&&B.instanceMatrix&&(A=B.instanceMatrix),G==="instanceColor"&&B.instanceColor&&(A=B.instanceColor));const Y={};Y.attribute=A,A&&A.data&&(Y.data=A.data),P[G]=Y,H++}c.attributes=P,c.attributesNum=H,c.index=X}function x(){const B=c.newAttributes;for(let k=0,K=B.length;k<K;k++)B[k]=0}function S(B){M(B,0)}function M(B,k){const K=c.newAttributes,X=c.enabledAttributes,P=c.attributeDivisors;K[B]=1,X[B]===0&&(n.enableVertexAttribArray(B),X[B]=1),P[B]!==k&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](B,k),P[B]=k)}function R(){const B=c.newAttributes,k=c.enabledAttributes;for(let K=0,X=k.length;K<X;K++)k[K]!==B[K]&&(n.disableVertexAttribArray(K),k[K]=0)}function E(B,k,K,X,P,W){i.isWebGL2===!0&&(K===n.INT||K===n.UNSIGNED_INT)?n.vertexAttribIPointer(B,k,K,P,W):n.vertexAttribPointer(B,k,K,X,P,W)}function L(B,k,K,X){if(i.isWebGL2===!1&&(B.isInstancedMesh||X.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();const P=X.attributes,W=K.getAttributes(),H=k.defaultAttributeValues;for(const oe in W){const G=W[oe];if(G.location>=0){let F=P[oe];if(F===void 0&&(oe==="instanceMatrix"&&B.instanceMatrix&&(F=B.instanceMatrix),oe==="instanceColor"&&B.instanceColor&&(F=B.instanceColor)),F!==void 0){const A=F.normalized,Y=F.itemSize,ee=t.get(F);if(ee===void 0)continue;const D=ee.buffer,Me=ee.type,ye=ee.bytesPerElement;if(F.isInterleavedBufferAttribute){const le=F.data,_e=le.stride,Ue=F.offset;if(le.isInstancedInterleavedBuffer){for(let xe=0;xe<G.locationSize;xe++)M(G.location+xe,le.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let xe=0;xe<G.locationSize;xe++)S(G.location+xe);n.bindBuffer(n.ARRAY_BUFFER,D);for(let xe=0;xe<G.locationSize;xe++)E(G.location+xe,Y/G.locationSize,Me,A,_e*ye,(Ue+Y/G.locationSize*xe)*ye)}else{if(F.isInstancedBufferAttribute){for(let le=0;le<G.locationSize;le++)M(G.location+le,F.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let le=0;le<G.locationSize;le++)S(G.location+le);n.bindBuffer(n.ARRAY_BUFFER,D);for(let le=0;le<G.locationSize;le++)E(G.location+le,Y/G.locationSize,Me,A,Y*ye,Y/G.locationSize*le*ye)}}else if(H!==void 0){const A=H[oe];if(A!==void 0)switch(A.length){case 2:n.vertexAttrib2fv(G.location,A);break;case 3:n.vertexAttrib3fv(G.location,A);break;case 4:n.vertexAttrib4fv(G.location,A);break;default:n.vertexAttrib1fv(G.location,A)}}}}R()}function b(){j();for(const B in o){const k=o[B];for(const K in k){const X=k[K];for(const P in X)g(X[P].object),delete X[P];delete k[K]}delete o[B]}}function w(B){if(o[B.id]===void 0)return;const k=o[B.id];for(const K in k){const X=k[K];for(const P in X)g(X[P].object),delete X[P];delete k[K]}delete o[B.id]}function $(B){for(const k in o){const K=o[k];if(K[B.id]===void 0)continue;const X=K[B.id];for(const P in X)g(X[P].object),delete X[P];delete K[B.id]}}function j(){N(),u=!0,c!==l&&(c=l,p(c.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:j,resetDefaultState:N,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:$,initAttributes:x,enableAttribute:S,disableUnusedAttributes:R}}function a2(n,e,t,i){const r=i.isWebGL2;let s;function a(c){s=c}function o(c,u){n.drawArrays(s,c,u),t.update(u,s,1)}function l(c,u,d){if(d===0)return;let f,p;if(r)f=n,p="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[p](s,c,u,d),t.update(u,s,d)}this.setMode=a,this.render=o,this.renderInstances=l}function o2(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let o=t.precision!==void 0?t.precision:"highp";const l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),h=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,S=a||e.has("OES_texture_float"),M=x&&S,R=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:h,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:S,floatVertexTextures:M,maxSamples:R}}function l2(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Jr,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,m=d.clipIntersection,_=d.clipShadows,h=n.get(d);if(!r||g===null||g.length===0||s&&!_)s?u(null):c();else{const v=s?0:i,x=v*4;let S=h.clippingState||null;l.value=S,S=u(g,f,x,p);for(let M=0;M!==x;++M)S[M]=t[M];h.clippingState=S,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,g){const m=d!==null?d.length:0;let _=null;if(m!==0){if(_=l.value,g!==!0||_===null){const h=p+m*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<h)&&(_=new Float32Array(h));for(let x=0,S=p;x!==m;++x,S+=4)a.copy(d[x]).applyMatrix4(v,o),a.normal.toArray(_,S),_[S+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,_}}function c2(n){let e=new WeakMap;function t(a,o){return o===lh?a.mapping=Na:o===ch&&(a.mapping=Ia),a}function i(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){const o=a.mapping;if(o===lh||o===ch)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new EE(l.height/2);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class ry extends ty{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const fa=4,dg=[.125,.215,.35,.446,.526,.582],ns=20,jd=new ry,fg=new Qe;let Xd=null;const es=(1+Math.sqrt(5))/2,Ys=1/es,hg=[new q(1,1,1),new q(-1,1,1),new q(1,1,-1),new q(-1,1,-1),new q(0,es,Ys),new q(0,es,-Ys),new q(Ys,0,es),new q(-Ys,0,es),new q(es,Ys,0),new q(-es,Ys,0)];class pg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Xd=this._renderer.getRenderTarget(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_g(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xd),e.scissorTest=!1,dc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Na||e.mapping===Ia?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xd=this._renderer.getRenderTarget();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:sl,format:di,colorSpace:Ui,depthBuffer:!1},r=mg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mg(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u2(s)),this._blurMaterial=d2(s,e,t)}return r}_compileMaterial(e){const t=new Mi(this._lodPlanes[0],e);this._renderer.compile(t,jd)}_sceneToCubeUV(e,t,i,r){const o=new Xn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(fg),u.toneMapping=ji,u.autoClear=!1;const p=new Zx({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),g=new Mi(new Za,p);let m=!1;const _=e.background;_?_.isColor&&(p.color.copy(_),e.background=null,m=!0):(p.color.copy(fg),m=!0);for(let h=0;h<6;h++){const v=h%3;v===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):v===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));const x=this._cubeSize;dc(r,v*x,h>2?x:0,x,x),u.setRenderTarget(r),m&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Na||e.mapping===Ia;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_g());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Mi(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;dc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,jd)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hg[(r-1)%hg.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Mi(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ns-1),m=s/g,_=isFinite(s)?1+Math.floor(u*m):ns;_>ns&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${ns}`);const h=[];let v=0;for(let E=0;E<ns;++E){const L=E/m,b=Math.exp(-L*L/2);h.push(b),E===0?v+=b:E<_&&(v+=2*b)}for(let E=0;E<h.length;E++)h[E]=h[E]/v;f.envMap.value=e.texture,f.samples.value=_,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;const S=this._sizeLods[r],M=3*S*(r>x-fa?r-x+fa:0),R=4*(this._cubeSize-S);dc(t,M,R,3*S,2*S),l.setRenderTarget(t),l.render(d,jd)}}function u2(n){const e=[],t=[],i=[];let r=n;const s=n-fa+1+dg.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-fa?l=dg[a-n+fa-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,m=3,_=2,h=1,v=new Float32Array(m*g*p),x=new Float32Array(_*g*p),S=new Float32Array(h*g*p);for(let R=0;R<p;R++){const E=R%3*2/3-1,L=R>2?0:-1,b=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];v.set(b,m*g*R),x.set(f,_*g*R);const w=[R,R,R,R,R,R];S.set(w,h*g*R)}const M=new As;M.setAttribute("position",new Ti(v,m)),M.setAttribute("uv",new Ti(x,_)),M.setAttribute("faceIndex",new Ti(S,h)),e.push(M),r>fa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function mg(n,e,t){const i=new Ts(n,e,t);return i.texture.mapping=Fu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function dc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function d2(n,e,t){const i=new Float32Array(ns),r=new q(0,1,0);return new Us({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Tp(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function _g(){return new Us({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tp(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function gg(){return new Us({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function Tp(){return`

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
	`}function f2(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===lh||l===ch,u=l===Na||l===Ia;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=e.get(o);return t===null&&(t=new pg(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),e.set(o,d),d.texture}else{if(e.has(o))return e.get(o).texture;{const d=o.image;if(c&&d&&d.height>0||u&&d&&r(d)){t===null&&(t=new pg(n));const f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",s),f.texture}else return null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function h2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){const r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function p2(n,e,t,i){const r={},s=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const g in f)e.update(f[g],n.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const m=p[g];for(let _=0,h=m.length;_<h;_++)e.update(m[_],n.ARRAY_BUFFER)}}function c(d){const f=[],p=d.index,g=d.attributes.position;let m=0;if(p!==null){const v=p.array;m=p.version;for(let x=0,S=v.length;x<S;x+=3){const M=v[x+0],R=v[x+1],E=v[x+2];f.push(M,R,R,E,E,M)}}else{const v=g.array;m=g.version;for(let x=0,S=v.length/3-1;x<S;x+=3){const M=x+0,R=x+1,E=x+2;f.push(M,R,R,E,E,M)}}const _=new(jx(f)?Jx:Qx)(f,1);_.version=m;const h=s.get(d);h&&e.remove(h),s.set(d,_)}function u(d){const f=s.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function m2(n,e,t,i){const r=i.isWebGL2;let s;function a(f){s=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function u(f,p){n.drawElements(s,p,o,f*l),t.update(p,s,1)}function d(f,p,g){if(g===0)return;let m,_;if(r)m=n,_="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),_="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[_](s,p,o,f*l,g),t.update(p,s,g)}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=d}function _2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function g2(n,e){return n[0]-e[0]}function v2(n,e){return Math.abs(e[1])-Math.abs(n[1])}function x2(n,e,t){const i={},r=new Float32Array(8),s=new WeakMap,a=new Dt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,d){const f=c.morphTargetInfluences;if(e.isWebGL2===!0){const g=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,m=g!==void 0?g.length:0;let _=s.get(u);if(_===void 0||_.count!==m){let k=function(){N.dispose(),s.delete(u),u.removeEventListener("dispose",k)};var p=k;_!==void 0&&_.texture.dispose();const x=u.morphAttributes.position!==void 0,S=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,R=u.morphAttributes.position||[],E=u.morphAttributes.normal||[],L=u.morphAttributes.color||[];let b=0;x===!0&&(b=1),S===!0&&(b=2),M===!0&&(b=3);let w=u.attributes.position.count*b,$=1;w>e.maxTextureSize&&($=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const j=new Float32Array(w*$*4*m),N=new qx(j,w,$,m);N.type=os,N.needsUpdate=!0;const B=b*4;for(let K=0;K<m;K++){const X=R[K],P=E[K],W=L[K],H=w*$*4*K;for(let oe=0;oe<X.count;oe++){const G=oe*B;x===!0&&(a.fromBufferAttribute(X,oe),j[H+G+0]=a.x,j[H+G+1]=a.y,j[H+G+2]=a.z,j[H+G+3]=0),S===!0&&(a.fromBufferAttribute(P,oe),j[H+G+4]=a.x,j[H+G+5]=a.y,j[H+G+6]=a.z,j[H+G+7]=0),M===!0&&(a.fromBufferAttribute(W,oe),j[H+G+8]=a.x,j[H+G+9]=a.y,j[H+G+10]=a.z,j[H+G+11]=W.itemSize===4?a.w:1)}}_={count:m,texture:N,size:new qe(w,$)},s.set(u,_),u.addEventListener("dispose",k)}let h=0;for(let x=0;x<f.length;x++)h+=f[x];const v=u.morphTargetsRelative?1:1-h;d.getUniforms().setValue(n,"morphTargetBaseInfluence",v),d.getUniforms().setValue(n,"morphTargetInfluences",f),d.getUniforms().setValue(n,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{const g=f===void 0?0:f.length;let m=i[u.id];if(m===void 0||m.length!==g){m=[];for(let S=0;S<g;S++)m[S]=[S,0];i[u.id]=m}for(let S=0;S<g;S++){const M=m[S];M[0]=S,M[1]=f[S]}m.sort(v2);for(let S=0;S<8;S++)S<g&&m[S][1]?(o[S][0]=m[S][0],o[S][1]=m[S][1]):(o[S][0]=Number.MAX_SAFE_INTEGER,o[S][1]=0);o.sort(g2);const _=u.morphAttributes.position,h=u.morphAttributes.normal;let v=0;for(let S=0;S<8;S++){const M=o[S],R=M[0],E=M[1];R!==Number.MAX_SAFE_INTEGER&&E?(_&&u.getAttribute("morphTarget"+S)!==_[R]&&u.setAttribute("morphTarget"+S,_[R]),h&&u.getAttribute("morphNormal"+S)!==h[R]&&u.setAttribute("morphNormal"+S,h[R]),r[S]=E,v+=E):(_&&u.hasAttribute("morphTarget"+S)===!0&&u.deleteAttribute("morphTarget"+S),h&&u.hasAttribute("morphNormal"+S)===!0&&u.deleteAttribute("morphNormal"+S),r[S]=0)}const x=u.morphTargetsRelative?1:1-v;d.getUniforms().setValue(n,"morphTargetBaseInfluence",x),d.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function y2(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);return r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER)),d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const sy=new Dn,ay=new qx,oy=new lE,ly=new ny,vg=[],xg=[],yg=new Float32Array(16),bg=new Float32Array(9),Sg=new Float32Array(4);function Qa(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=vg[r];if(s===void 0&&(s=new Float32Array(r),vg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ku(n,e){let t=xg[e];t===void 0&&(t=new Int32Array(e),xg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function b2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function S2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2fv(this.addr,e),Tt(t,e)}}function M2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;n.uniform3fv(this.addr,e),Tt(t,e)}}function R2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4fv(this.addr,e),Tt(t,e)}}function E2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,i))return;Sg.set(i),n.uniformMatrix2fv(this.addr,!1,Sg),Tt(t,i)}}function w2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,i))return;bg.set(i),n.uniformMatrix3fv(this.addr,!1,bg),Tt(t,i)}}function T2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(wt(t,i))return;yg.set(i),n.uniformMatrix4fv(this.addr,!1,yg),Tt(t,i)}}function U2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function C2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2iv(this.addr,e),Tt(t,e)}}function L2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3iv(this.addr,e),Tt(t,e)}}function A2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4iv(this.addr,e),Tt(t,e)}}function P2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function D2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2uiv(this.addr,e),Tt(t,e)}}function F2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3uiv(this.addr,e),Tt(t,e)}}function N2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4uiv(this.addr,e),Tt(t,e)}}function I2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2D(e||sy,r)}function k2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||oy,r)}function O2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ly,r)}function B2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ay,r)}function z2(n){switch(n){case 5126:return b2;case 35664:return S2;case 35665:return M2;case 35666:return R2;case 35674:return E2;case 35675:return w2;case 35676:return T2;case 5124:case 35670:return U2;case 35667:case 35671:return C2;case 35668:case 35672:return L2;case 35669:case 35673:return A2;case 5125:return P2;case 36294:return D2;case 36295:return F2;case 36296:return N2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return k2;case 35680:case 36300:case 36308:case 36293:return O2;case 36289:case 36303:case 36311:case 36292:return B2}}function G2(n,e){n.uniform1fv(this.addr,e)}function H2(n,e){const t=Qa(e,this.size,2);n.uniform2fv(this.addr,t)}function V2(n,e){const t=Qa(e,this.size,3);n.uniform3fv(this.addr,t)}function W2(n,e){const t=Qa(e,this.size,4);n.uniform4fv(this.addr,t)}function j2(n,e){const t=Qa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function X2(n,e){const t=Qa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $2(n,e){const t=Qa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function q2(n,e){n.uniform1iv(this.addr,e)}function Y2(n,e){n.uniform2iv(this.addr,e)}function K2(n,e){n.uniform3iv(this.addr,e)}function Z2(n,e){n.uniform4iv(this.addr,e)}function Q2(n,e){n.uniform1uiv(this.addr,e)}function J2(n,e){n.uniform2uiv(this.addr,e)}function eU(n,e){n.uniform3uiv(this.addr,e)}function tU(n,e){n.uniform4uiv(this.addr,e)}function nU(n,e,t){const i=this.cache,r=e.length,s=ku(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||sy,s[a])}function iU(n,e,t){const i=this.cache,r=e.length,s=ku(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||oy,s[a])}function rU(n,e,t){const i=this.cache,r=e.length,s=ku(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ly,s[a])}function sU(n,e,t){const i=this.cache,r=e.length,s=ku(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ay,s[a])}function aU(n){switch(n){case 5126:return G2;case 35664:return H2;case 35665:return V2;case 35666:return W2;case 35674:return j2;case 35675:return X2;case 35676:return $2;case 5124:case 35670:return q2;case 35667:case 35671:return Y2;case 35668:case 35672:return K2;case 35669:case 35673:return Z2;case 5125:return Q2;case 36294:return J2;case 36295:return eU;case 36296:return tU;case 35678:case 36198:case 36298:case 36306:case 35682:return nU;case 35679:case 36299:case 36307:return iU;case 35680:case 36300:case 36308:case 36293:return rU;case 36289:case 36303:case 36311:case 36292:return sU}}class oU{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.setValue=z2(t.type)}}class lU{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.size=t.size,this.setValue=aU(t.type)}}class cU{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const $d=/(\w+)(\])?(\[|\.)?/g;function Mg(n,e){n.seq.push(e),n.map[e.id]=e}function uU(n,e,t){const i=n.name,r=i.length;for($d.lastIndex=0;;){const s=$d.exec(i),a=$d.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Mg(t,c===void 0?new oU(o,n,e):new lU(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new cU(o),Mg(t,d)),t=d}}}class wc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);uU(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Rg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}let dU=0;function fU(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function hU(n){switch(n){case Ui:return["Linear","( value )"];case Ce:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),["Linear","( value )"]}}function Eg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+fU(n.getShaderSource(e),a)}else return r}function pU(n,e){const t=hU(e);return"vec4 "+n+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function mU(n,e){let t;switch(e){case U1:t="Linear";break;case C1:t="Reinhard";break;case L1:t="OptimizedCineon";break;case A1:t="ACESFilmic";break;case P1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function _U(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(So).join(`
`)}function gU(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function vU(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function So(n){return n!==""}function wg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const xU=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(n){return n.replace(xU,yU)}function yU(n,e){const t=Ae[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return ph(t)}const bU=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ug(n){return n.replace(bU,SU)}function SU(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cg(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function MU(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kx?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===a1?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function RU(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Na:case Ia:e="ENVMAP_TYPE_CUBE";break;case Fu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function EU(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ia:e="ENVMAP_MODE_REFRACTION";break}return e}function wU(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Rp:e="ENVMAP_BLENDING_MULTIPLY";break;case w1:e="ENVMAP_BLENDING_MIX";break;case T1:e="ENVMAP_BLENDING_ADD";break}return e}function TU(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function UU(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=MU(t),c=RU(t),u=EU(t),d=wU(t),f=TU(t),p=t.isWebGL2?"":_U(t),g=gU(s),m=r.createProgram();let _,h,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=[g].filter(So).join(`
`),_.length>0&&(_+=`
`),h=[p,g].filter(So).join(`
`),h.length>0&&(h+=`
`)):(_=[Cg(t),"#define SHADER_NAME "+t.shaderName,g,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),h=[p,Cg(t),"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?Ae.tonemapping_pars_fragment:"",t.toneMapping!==ji?mU("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ae.encodings_pars_fragment,pU("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),a=ph(a),a=wg(a,t),a=Tg(a,t),o=ph(o),o=wg(o,t),o=Tg(o,t),a=Ug(a),o=Ug(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,h=["#define varying in",t.glslVersion===q_?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===q_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const x=v+_+a,S=v+h+o,M=Rg(r,r.VERTEX_SHADER,x),R=Rg(r,r.FRAGMENT_SHADER,S);if(r.attachShader(m,M),r.attachShader(m,R),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m),n.debug.checkShaderErrors){const b=r.getProgramInfoLog(m).trim(),w=r.getShaderInfoLog(M).trim(),$=r.getShaderInfoLog(R).trim();let j=!0,N=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,M,R);else{const B=Eg(r,M,"vertex"),k=Eg(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+b+`
`+B+`
`+k)}else b!==""?console.warn("THREE.WebGLProgram: Program Info Log:",b):(w===""||$==="")&&(N=!1);N&&(this.diagnostics={runnable:j,programLog:b,vertexShader:{log:w,prefix:_},fragmentShader:{log:$,prefix:h}})}r.deleteShader(M),r.deleteShader(R);let E;this.getUniforms=function(){return E===void 0&&(E=new wc(r,m)),E};let L;return this.getAttributes=function(){return L===void 0&&(L=vU(r,m)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.name=t.shaderName,this.id=dU++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}let CU=0;class LU{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new AU(e),t.set(e,i)),i}}class AU{constructor(e){this.id=CU++,this.code=e,this.usedTimes=0}}function PU(n,e,t,i,r,s,a){const o=new Yx,l=new LU,c=[],u=r.isWebGL2,d=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return b===1?"uv1":b===2?"uv2":b===3?"uv3":"uv"}function _(b,w,$,j,N){const B=j.fog,k=N.geometry,K=b.isMeshStandardMaterial?j.environment:null,X=(b.isMeshStandardMaterial?t:e).get(b.envMap||K),P=X&&X.mapping===Fu?X.image.height:null,W=g[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const H=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,oe=H!==void 0?H.length:0;let G=0;k.morphAttributes.position!==void 0&&(G=1),k.morphAttributes.normal!==void 0&&(G=2),k.morphAttributes.color!==void 0&&(G=3);let F,A,Y,ee;if(W){const Ye=yi[W];F=Ye.vertexShader,A=Ye.fragmentShader}else F=b.vertexShader,A=b.fragmentShader,l.update(b),Y=l.getVertexShaderID(b),ee=l.getFragmentShaderID(b);const D=n.getRenderTarget(),Me=N.isInstancedMesh===!0,ye=!!b.map,le=!!b.matcap,_e=!!X,Ue=!!b.aoMap,xe=!!b.lightMap,Ne=!!b.bumpMap,Ut=!!b.normalMap,It=!!b.displacementMap,Ct=!!b.emissiveMap,Mt=!!b.metalnessMap,Ve=!!b.roughnessMap,ut=b.clearcoat>0,on=b.iridescence>0,C=b.sheen>0,T=b.transmission>0,Z=ut&&!!b.clearcoatMap,se=ut&&!!b.clearcoatNormalMap,ae=ut&&!!b.clearcoatRoughnessMap,ue=on&&!!b.iridescenceMap,we=on&&!!b.iridescenceThicknessMap,pe=C&&!!b.sheenColorMap,te=C&&!!b.sheenRoughnessMap,ge=!!b.specularMap,be=!!b.specularColorMap,Re=!!b.specularIntensityMap,he=T&&!!b.transmissionMap,ve=T&&!!b.thicknessMap,ze=!!b.gradientMap,je=!!b.alphaMap,pt=b.alphaTest>0,I=!!b.extensions,Q=!!k.attributes.uv1,ie=!!k.attributes.uv2,de=!!k.attributes.uv3;return{isWebGL2:u,shaderID:W,shaderName:b.type,vertexShader:F,fragmentShader:A,defines:b.defines,customVertexShaderID:Y,customFragmentShaderID:ee,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,instancing:Me,instancingColor:Me&&N.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:D===null?n.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ui,map:ye,matcap:le,envMap:_e,envMapMode:_e&&X.mapping,envMapCubeUVHeight:P,aoMap:Ue,lightMap:xe,bumpMap:Ne,normalMap:Ut,displacementMap:f&&It,emissiveMap:Ct,normalMapObjectSpace:Ut&&b.normalMapType===Z1,normalMapTangentSpace:Ut&&b.normalMapType===Vx,metalnessMap:Mt,roughnessMap:Ve,clearcoat:ut,clearcoatMap:Z,clearcoatNormalMap:se,clearcoatRoughnessMap:ae,iridescence:on,iridescenceMap:ue,iridescenceThicknessMap:we,sheen:C,sheenColorMap:pe,sheenRoughnessMap:te,specularMap:ge,specularColorMap:be,specularIntensityMap:Re,transmission:T,transmissionMap:he,thicknessMap:ve,gradientMap:ze,opaque:b.transparent===!1&&b.blending===ba,alphaMap:je,alphaTest:pt,combine:b.combine,mapUv:ye&&m(b.map.channel),aoMapUv:Ue&&m(b.aoMap.channel),lightMapUv:xe&&m(b.lightMap.channel),bumpMapUv:Ne&&m(b.bumpMap.channel),normalMapUv:Ut&&m(b.normalMap.channel),displacementMapUv:It&&m(b.displacementMap.channel),emissiveMapUv:Ct&&m(b.emissiveMap.channel),metalnessMapUv:Mt&&m(b.metalnessMap.channel),roughnessMapUv:Ve&&m(b.roughnessMap.channel),clearcoatMapUv:Z&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:se&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:we&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:te&&m(b.sheenRoughnessMap.channel),specularMapUv:ge&&m(b.specularMap.channel),specularColorMapUv:be&&m(b.specularColorMap.channel),specularIntensityMapUv:Re&&m(b.specularIntensityMap.channel),transmissionMapUv:he&&m(b.transmissionMap.channel),thicknessMapUv:ve&&m(b.thicknessMap.channel),alphaMapUv:je&&m(b.alphaMap.channel),vertexTangents:Ut&&!!k.attributes.tangent,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:Q,vertexUv2s:ie,vertexUv3s:de,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(ye||je),fog:!!B,useFog:b.fog===!0,fogExp2:B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:G,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&$.length>0,shadowMapType:n.shadowMap.type,toneMapping:b.toneMapped?n.toneMapping:ji,useLegacyLights:n.useLegacyLights,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gi,flipSided:b.side===mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:I&&b.extensions.derivatives===!0,extensionFragDepth:I&&b.extensions.fragDepth===!0,extensionDrawBuffers:I&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:I&&b.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),customProgramCacheKey:b.customProgramCacheKey()}}function h(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const $ in b.defines)w.push($),w.push(b.defines[$]);return b.isRawShaderMaterial===!1&&(v(w,b),x(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function v(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function x(b,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),b.push(o.mask)}function S(b){const w=g[b.type];let $;if(w){const j=yi[w];$=bE.clone(j.uniforms)}else $=b.uniforms;return $}function M(b,w){let $;for(let j=0,N=c.length;j<N;j++){const B=c[j];if(B.cacheKey===w){$=B,++$.usedTimes;break}}return $===void 0&&($=new UU(n,w,b,s),c.push($)),$}function R(b){if(--b.usedTimes===0){const w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),b.destroy()}}function E(b){l.remove(b)}function L(){l.dispose()}return{getParameters:_,getProgramCacheKey:h,getUniforms:S,acquireProgram:M,releaseProgram:R,releaseShaderCache:E,programs:c,dispose:L}}function DU(){let n=new WeakMap;function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function t(s){n.delete(s)}function i(s,a,o){n.get(s)[a]=o}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function FU(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Lg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ag(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d,f,p,g,m,_){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:m,group:_},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=m,h.group=_),e++,h}function o(d,f,p,g,m,_){const h=a(d,f,p,g,m,_);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(d,f,p,g,m,_){const h=a(d,f,p,g,m,_);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||FU),i.length>1&&i.sort(f||Lg),r.length>1&&r.sort(f||Lg)}function u(){for(let d=e,f=n.length;d<f;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function NU(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Ag,n.set(i,[a])):r>=s.length?(a=new Ag,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function IU(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Qe};break;case"SpotLight":t={position:new q,direction:new q,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function kU(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let OU=0;function BU(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zU(n,e){const t=new IU,i=kU(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let u=0;u<9;u++)r.probe.push(new q);const s=new q,a=new St,o=new St;function l(u,d){let f=0,p=0,g=0;for(let $=0;$<9;$++)r.probe[$].set(0,0,0);let m=0,_=0,h=0,v=0,x=0,S=0,M=0,R=0,E=0,L=0;u.sort(BU);const b=d===!0?Math.PI:1;for(let $=0,j=u.length;$<j;$++){const N=u[$],B=N.color,k=N.intensity,K=N.distance,X=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=B.r*k*b,p+=B.g*k*b,g+=B.b*k*b;else if(N.isLightProbe)for(let P=0;P<9;P++)r.probe[P].addScaledVector(N.sh.coefficients[P],k);else if(N.isDirectionalLight){const P=t.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity*b),N.castShadow){const W=N.shadow,H=i.get(N);H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,r.directionalShadow[m]=H,r.directionalShadowMap[m]=X,r.directionalShadowMatrix[m]=N.shadow.matrix,S++}r.directional[m]=P,m++}else if(N.isSpotLight){const P=t.get(N);P.position.setFromMatrixPosition(N.matrixWorld),P.color.copy(B).multiplyScalar(k*b),P.distance=K,P.coneCos=Math.cos(N.angle),P.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),P.decay=N.decay,r.spot[h]=P;const W=N.shadow;if(N.map&&(r.spotLightMap[E]=N.map,E++,W.updateMatrices(N),N.castShadow&&L++),r.spotLightMatrix[h]=W.matrix,N.castShadow){const H=i.get(N);H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,r.spotShadow[h]=H,r.spotShadowMap[h]=X,R++}h++}else if(N.isRectAreaLight){const P=t.get(N);P.color.copy(B).multiplyScalar(k),P.halfWidth.set(N.width*.5,0,0),P.halfHeight.set(0,N.height*.5,0),r.rectArea[v]=P,v++}else if(N.isPointLight){const P=t.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity*b),P.distance=N.distance,P.decay=N.decay,N.castShadow){const W=N.shadow,H=i.get(N);H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,r.pointShadow[_]=H,r.pointShadowMap[_]=X,r.pointShadowMatrix[_]=N.shadow.matrix,M++}r.point[_]=P,_++}else if(N.isHemisphereLight){const P=t.get(N);P.skyColor.copy(N.color).multiplyScalar(k*b),P.groundColor.copy(N.groundColor).multiplyScalar(k*b),r.hemi[x]=P,x++}}v>0&&(e.isWebGL2||n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=f,r.ambient[1]=p,r.ambient[2]=g;const w=r.hash;(w.directionalLength!==m||w.pointLength!==_||w.spotLength!==h||w.rectAreaLength!==v||w.hemiLength!==x||w.numDirectionalShadows!==S||w.numPointShadows!==M||w.numSpotShadows!==R||w.numSpotMaps!==E)&&(r.directional.length=m,r.spot.length=h,r.rectArea.length=v,r.point.length=_,r.hemi.length=x,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.pointShadow.length=M,r.pointShadowMap.length=M,r.spotShadow.length=R,r.spotShadowMap.length=R,r.directionalShadowMatrix.length=S,r.pointShadowMatrix.length=M,r.spotLightMatrix.length=R+E-L,r.spotLightMap.length=E,r.numSpotLightShadowsWithMaps=L,w.directionalLength=m,w.pointLength=_,w.spotLength=h,w.rectAreaLength=v,w.hemiLength=x,w.numDirectionalShadows=S,w.numPointShadows=M,w.numSpotShadows=R,w.numSpotMaps=E,r.version=OU++)}function c(u,d){let f=0,p=0,g=0,m=0,_=0;const h=d.matrixWorldInverse;for(let v=0,x=u.length;v<x;v++){const S=u[v];if(S.isDirectionalLight){const M=r.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(h),f++}else if(S.isSpotLight){const M=r.spot[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(h),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(h),g++}else if(S.isRectAreaLight){const M=r.rectArea[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(h),o.identity(),a.copy(S.matrixWorld),a.premultiply(h),o.extractRotation(a),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){const M=r.point[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){const M=r.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(h),_++}}}return{setup:l,setupView:c,state:r}}function Pg(n,e){const t=new zU(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function a(d){i.push(d)}function o(d){r.push(d)}function l(d){t.setup(i,d)}function c(d){t.setupView(i,d)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function GU(n,e){let t=new WeakMap;function i(s,a=0){const o=t.get(s);let l;return o===void 0?(l=new Pg(n,e),t.set(s,[l])):a>=o.length?(l=new Pg(n,e),o.push(l)):l=o[a],l}function r(){t=new WeakMap}return{get:i,dispose:r}}class HU extends El{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class VU extends El{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const WU=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jU=`uniform sampler2D shadow_pass;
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
}`;function XU(n,e,t){let i=new wp;const r=new qe,s=new qe,a=new Dt,o=new HU({depthPacking:K1}),l=new VU,c={},u=t.maxTextureSize,d={[Dr]:mn,[mn]:Dr,[Gi]:Gi},f=new Us({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:WU,fragmentShader:jU}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new As;g.setAttribute("position",new Ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Mi(g,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kx;let h=this.type;this.render=function(M,R,E){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||M.length===0)return;const L=n.getRenderTarget(),b=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),$=n.state;$.setBlending(Tr),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const j=h!==Ii&&this.type===Ii,N=h===Ii&&this.type!==Ii;for(let B=0,k=M.length;B<k;B++){const K=M[B],X=K.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const P=X.getFrameExtents();if(r.multiply(P),s.copy(X.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/P.x),r.x=s.x*P.x,X.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/P.y),r.y=s.y*P.y,X.mapSize.y=s.y)),X.map===null||j===!0||N===!0){const H=this.type!==Ii?{minFilter:nn,magFilter:nn}:{};X.map!==null&&X.map.dispose(),X.map=new Ts(r.x,r.y,H),X.map.texture.name=K.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const W=X.getViewportCount();for(let H=0;H<W;H++){const oe=X.getViewport(H);a.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),$.viewport(a),X.updateMatrices(K,H),i=X.getFrustum(),S(R,E,X.camera,K,this.type)}X.isPointLightShadow!==!0&&this.type===Ii&&v(X,E),X.needsUpdate=!1}h=this.type,_.needsUpdate=!1,n.setRenderTarget(L,b,w)};function v(M,R){const E=e.update(m);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ts(r.x,r.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(R,null,E,f,m,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(R,null,E,p,m,null)}function x(M,R,E,L){let b=null;const w=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(w!==void 0)b=w;else if(b=E.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const $=b.uuid,j=R.uuid;let N=c[$];N===void 0&&(N={},c[$]=N);let B=N[j];B===void 0&&(B=b.clone(),N[j]=B),b=B}if(b.visible=R.visible,b.wireframe=R.wireframe,L===Ii?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:d[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const $=n.properties.get(b);$.light=E}return b}function S(M,R,E,L,b){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===Ii)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);const j=e.update(M),N=M.material;if(Array.isArray(N)){const B=j.groups;for(let k=0,K=B.length;k<K;k++){const X=B[k],P=N[X.materialIndex];if(P&&P.visible){const W=x(M,P,L,b);n.renderBufferDirect(E,null,j,W,M,X)}}}else if(N.visible){const B=x(M,N,L,b);n.renderBufferDirect(E,null,j,B,M,null)}}const $=M.children;for(let j=0,N=$.length;j<N;j++)S($[j],R,E,L,b)}}function $U(n,e,t){const i=t.isWebGL2;function r(){let I=!1;const Q=new Dt;let ie=null;const de=new Dt(0,0,0,0);return{setMask:function(me){ie!==me&&!I&&(n.colorMask(me,me,me,me),ie=me)},setLocked:function(me){I=me},setClear:function(me,Ye,Ke,Gt,Ji){Ji===!0&&(me*=Gt,Ye*=Gt,Ke*=Gt),Q.set(me,Ye,Ke,Gt),de.equals(Q)===!1&&(n.clearColor(me,Ye,Ke,Gt),de.copy(Q))},reset:function(){I=!1,ie=null,de.set(-1,0,0,0)}}}function s(){let I=!1,Q=null,ie=null,de=null;return{setTest:function(me){me?D(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(me){Q!==me&&!I&&(n.depthMask(me),Q=me)},setFunc:function(me){if(ie!==me){switch(me){case x1:n.depthFunc(n.NEVER);break;case y1:n.depthFunc(n.ALWAYS);break;case b1:n.depthFunc(n.LESS);break;case oh:n.depthFunc(n.LEQUAL);break;case S1:n.depthFunc(n.EQUAL);break;case M1:n.depthFunc(n.GEQUAL);break;case R1:n.depthFunc(n.GREATER);break;case E1:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=me}},setLocked:function(me){I=me},setClear:function(me){de!==me&&(n.clearDepth(me),de=me)},reset:function(){I=!1,Q=null,ie=null,de=null}}}function a(){let I=!1,Q=null,ie=null,de=null,me=null,Ye=null,Ke=null,Gt=null,Ji=null;return{setTest:function(mt){I||(mt?D(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(mt){Q!==mt&&!I&&(n.stencilMask(mt),Q=mt)},setFunc:function(mt,zn,mi){(ie!==mt||de!==zn||me!==mi)&&(n.stencilFunc(mt,zn,mi),ie=mt,de=zn,me=mi)},setOp:function(mt,zn,mi){(Ye!==mt||Ke!==zn||Gt!==mi)&&(n.stencilOp(mt,zn,mi),Ye=mt,Ke=zn,Gt=mi)},setLocked:function(mt){I=mt},setClear:function(mt){Ji!==mt&&(n.clearStencil(mt),Ji=mt)},reset:function(){I=!1,Q=null,ie=null,de=null,me=null,Ye=null,Ke=null,Gt=null,Ji=null}}}const o=new r,l=new s,c=new a,u=new WeakMap,d=new WeakMap;let f={},p={},g=new WeakMap,m=[],_=null,h=!1,v=null,x=null,S=null,M=null,R=null,E=null,L=null,b=!1,w=null,$=null,j=null,N=null,B=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,X=0;const P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(P)[1]),K=X>=1):P.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),K=X>=2);let W=null,H={};const oe=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),F=new Dt().fromArray(oe),A=new Dt().fromArray(G);function Y(I,Q,ie,de){const me=new Uint8Array(4),Ye=n.createTexture();n.bindTexture(I,Ye),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<ie;Ke++)i&&(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)?n.texImage3D(Q,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(Q+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return Ye}const ee={};ee[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ee[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),D(n.DEPTH_TEST),l.setFunc(oh),It(!1),Ct(g_),D(n.CULL_FACE),Ne(Tr);function D(I){f[I]!==!0&&(n.enable(I),f[I]=!0)}function Me(I){f[I]!==!1&&(n.disable(I),f[I]=!1)}function ye(I,Q){return p[I]!==Q?(n.bindFramebuffer(I,Q),p[I]=Q,i&&(I===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Q),I===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Q)),!0):!1}function le(I,Q){let ie=m,de=!1;if(I)if(ie=g.get(Q),ie===void 0&&(ie=[],g.set(Q,ie)),I.isWebGLMultipleRenderTargets){const me=I.texture;if(ie.length!==me.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Ye=0,Ke=me.length;Ye<Ke;Ye++)ie[Ye]=n.COLOR_ATTACHMENT0+Ye;ie.length=me.length,de=!0}}else ie[0]!==n.COLOR_ATTACHMENT0&&(ie[0]=n.COLOR_ATTACHMENT0,de=!0);else ie[0]!==n.BACK&&(ie[0]=n.BACK,de=!0);de&&(t.isWebGL2?n.drawBuffers(ie):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ie))}function _e(I){return _!==I?(n.useProgram(I),_=I,!0):!1}const Ue={[Js]:n.FUNC_ADD,[l1]:n.FUNC_SUBTRACT,[c1]:n.FUNC_REVERSE_SUBTRACT};if(i)Ue[b_]=n.MIN,Ue[S_]=n.MAX;else{const I=e.get("EXT_blend_minmax");I!==null&&(Ue[b_]=I.MIN_EXT,Ue[S_]=I.MAX_EXT)}const xe={[u1]:n.ZERO,[d1]:n.ONE,[f1]:n.SRC_COLOR,[Ox]:n.SRC_ALPHA,[v1]:n.SRC_ALPHA_SATURATE,[_1]:n.DST_COLOR,[p1]:n.DST_ALPHA,[h1]:n.ONE_MINUS_SRC_COLOR,[Bx]:n.ONE_MINUS_SRC_ALPHA,[g1]:n.ONE_MINUS_DST_COLOR,[m1]:n.ONE_MINUS_DST_ALPHA};function Ne(I,Q,ie,de,me,Ye,Ke,Gt){if(I===Tr){h===!0&&(Me(n.BLEND),h=!1);return}if(h===!1&&(D(n.BLEND),h=!0),I!==o1){if(I!==v||Gt!==b){if((x!==Js||R!==Js)&&(n.blendEquation(n.FUNC_ADD),x=Js,R=Js),Gt)switch(I){case ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case v_:n.blendFunc(n.ONE,n.ONE);break;case x_:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case y_:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case v_:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case x_:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case y_:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}S=null,M=null,E=null,L=null,v=I,b=Gt}return}me=me||Q,Ye=Ye||ie,Ke=Ke||de,(Q!==x||me!==R)&&(n.blendEquationSeparate(Ue[Q],Ue[me]),x=Q,R=me),(ie!==S||de!==M||Ye!==E||Ke!==L)&&(n.blendFuncSeparate(xe[ie],xe[de],xe[Ye],xe[Ke]),S=ie,M=de,E=Ye,L=Ke),v=I,b=!1}function Ut(I,Q){I.side===Gi?Me(n.CULL_FACE):D(n.CULL_FACE);let ie=I.side===mn;Q&&(ie=!ie),It(ie),I.blending===ba&&I.transparent===!1?Ne(Tr):Ne(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),o.setMask(I.colorWrite);const de=I.stencilWrite;c.setTest(de),de&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ve(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?D(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(I){w!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),w=I)}function Ct(I){I!==r1?(D(n.CULL_FACE),I!==$&&(I===g_?n.cullFace(n.BACK):I===s1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),$=I}function Mt(I){I!==j&&(K&&n.lineWidth(I),j=I)}function Ve(I,Q,ie){I?(D(n.POLYGON_OFFSET_FILL),(N!==Q||B!==ie)&&(n.polygonOffset(Q,ie),N=Q,B=ie)):Me(n.POLYGON_OFFSET_FILL)}function ut(I){I?D(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function on(I){I===void 0&&(I=n.TEXTURE0+k-1),W!==I&&(n.activeTexture(I),W=I)}function C(I,Q,ie){ie===void 0&&(W===null?ie=n.TEXTURE0+k-1:ie=W);let de=H[ie];de===void 0&&(de={type:void 0,texture:void 0},H[ie]=de),(de.type!==I||de.texture!==Q)&&(W!==ie&&(n.activeTexture(ie),W=ie),n.bindTexture(I,Q||ee[I]),de.type=I,de.texture=Q)}function T(){const I=H[W];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function we(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function he(I){F.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),F.copy(I))}function ve(I){A.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),A.copy(I))}function ze(I,Q){let ie=d.get(Q);ie===void 0&&(ie=new WeakMap,d.set(Q,ie));let de=ie.get(I);de===void 0&&(de=n.getUniformBlockIndex(Q,I.name),ie.set(I,de))}function je(I,Q){const de=d.get(Q).get(I);u.get(Q)!==de&&(n.uniformBlockBinding(Q,de,I.__bindingPointIndex),u.set(Q,de))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},W=null,H={},p={},g=new WeakMap,m=[],_=null,h=!1,v=null,x=null,S=null,M=null,R=null,E=null,L=null,b=!1,w=null,$=null,j=null,N=null,B=null,F.set(0,0,n.canvas.width,n.canvas.height),A.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:D,disable:Me,bindFramebuffer:ye,drawBuffers:le,useProgram:_e,setBlending:Ne,setMaterial:Ut,setFlipSided:It,setCullFace:Ct,setLineWidth:Mt,setPolygonOffset:Ve,setScissorTest:ut,activeTexture:on,bindTexture:C,unbindTexture:T,compressedTexImage2D:Z,compressedTexImage3D:se,texImage2D:be,texImage3D:Re,updateUBOMapping:ze,uniformBlockBinding:je,texStorage2D:te,texStorage3D:ge,texSubImage2D:ae,texSubImage3D:ue,compressedTexSubImage2D:we,compressedTexSubImage3D:pe,scissor:he,viewport:ve,reset:pt}}function qU(n,e,t,i,r,s,a){const o=r.isWebGL2,l=r.maxTextures,c=r.maxCubemapSize,u=r.maxTextureSize,d=r.maxSamples,f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap;let m;const _=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,T){return h?new OffscreenCanvas(C,T):ru("canvas")}function x(C,T,Z,se){let ae=1;if((C.width>se||C.height>se)&&(ae=se/Math.max(C.width,C.height)),ae<1||T===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){const ue=T?eE:Math.floor,we=ue(ae*C.width),pe=ue(ae*C.height);m===void 0&&(m=v(we,pe));const te=Z?v(we,pe):m;return te.width=we,te.height=pe,te.getContext("2d").drawImage(C,0,0,we,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+we+"x"+pe+")."),te}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function S(C){return Y_(C.width)&&Y_(C.height)}function M(C){return o?!1:C.wrapS!==ui||C.wrapT!==ui||C.minFilter!==nn&&C.minFilter!==jn}function R(C,T){return C.generateMipmaps&&T&&C.minFilter!==nn&&C.minFilter!==jn}function E(C){n.generateMipmap(C)}function L(C,T,Z,se,ae=!1){if(o===!1)return T;if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue=T;return T===n.RED&&(Z===n.FLOAT&&(ue=n.R32F),Z===n.HALF_FLOAT&&(ue=n.R16F),Z===n.UNSIGNED_BYTE&&(ue=n.R8)),T===n.RG&&(Z===n.FLOAT&&(ue=n.RG32F),Z===n.HALF_FLOAT&&(ue=n.RG16F),Z===n.UNSIGNED_BYTE&&(ue=n.RG8)),T===n.RGBA&&(Z===n.FLOAT&&(ue=n.RGBA32F),Z===n.HALF_FLOAT&&(ue=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ue=se===Ce&&ae===!1?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)),(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function b(C,T,Z){return R(C,Z)===!0||C.isFramebufferTexture&&C.minFilter!==nn&&C.minFilter!==jn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function w(C){return C===nn||C===M_||C===xd?n.NEAREST:n.LINEAR}function $(C){const T=C.target;T.removeEventListener("dispose",$),N(T),T.isVideoTexture&&g.delete(T)}function j(C){const T=C.target;T.removeEventListener("dispose",j),k(T)}function N(C){const T=i.get(C);if(T.__webglInit===void 0)return;const Z=C.source,se=_.get(Z);if(se){const ae=se[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&B(C),Object.keys(se).length===0&&_.delete(Z)}i.remove(C)}function B(C){const T=i.get(C);n.deleteTexture(T.__webglTexture);const Z=C.source,se=_.get(Z);delete se[T.__cacheKey],a.memory.textures--}function k(C){const T=C.texture,Z=i.get(C),se=i.get(T);if(se.__webglTexture!==void 0&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++)n.deleteFramebuffer(Z.__webglFramebuffer[ae]),Z.__webglDepthbuffer&&n.deleteRenderbuffer(Z.__webglDepthbuffer[ae]);else{if(n.deleteFramebuffer(Z.__webglFramebuffer),Z.__webglDepthbuffer&&n.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let ae=0;ae<Z.__webglColorRenderbuffer.length;ae++)Z.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(Z.__webglColorRenderbuffer[ae]);Z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let ae=0,ue=T.length;ae<ue;ae++){const we=i.get(T[ae]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),a.memory.textures--),i.remove(T[ae])}i.remove(T),i.remove(C)}let K=0;function X(){K=0}function P(){const C=K;return C>=l&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+l),K+=1,C}function W(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function H(C,T){const Z=i.get(C);if(C.isVideoTexture&&ut(C),C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){const se=C.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Me(Z,C,T);return}}t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function oe(C,T){const Z=i.get(C);if(C.version>0&&Z.__version!==C.version){Me(Z,C,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function G(C,T){const Z=i.get(C);if(C.version>0&&Z.__version!==C.version){Me(Z,C,T);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function F(C,T){const Z=i.get(C);if(C.version>0&&Z.__version!==C.version){ye(Z,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}const A={[uh]:n.REPEAT,[ui]:n.CLAMP_TO_EDGE,[dh]:n.MIRRORED_REPEAT},Y={[nn]:n.NEAREST,[M_]:n.NEAREST_MIPMAP_NEAREST,[xd]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[D1]:n.LINEAR_MIPMAP_NEAREST,[rl]:n.LINEAR_MIPMAP_LINEAR};function ee(C,T,Z){if(Z?(n.texParameteri(C,n.TEXTURE_WRAP_S,A[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,A[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,A[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Y[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Y[T.minFilter])):(n.texParameteri(C,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(C,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(T.wrapS!==ui||T.wrapT!==ui)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(C,n.TEXTURE_MAG_FILTER,w(T.magFilter)),n.texParameteri(C,n.TEXTURE_MIN_FILTER,w(T.minFilter)),T.minFilter!==nn&&T.minFilter!==jn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const se=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===nn||T.minFilter!==xd&&T.minFilter!==rl||T.type===os&&e.has("OES_texture_float_linear")===!1||o===!1&&T.type===sl&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||i.get(T).__currentAnisotropy)&&(n.texParameterf(C,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy)}}function D(C,T){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",$));const se=T.source;let ae=_.get(se);ae===void 0&&(ae={},_.set(se,ae));const ue=W(T);if(ue!==C.__cacheKey){ae[ue]===void 0&&(ae[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ae[ue].usedTimes++;const we=ae[C.__cacheKey];we!==void 0&&(ae[C.__cacheKey].usedTimes--,we.usedTimes===0&&B(T)),C.__cacheKey=ue,C.__webglTexture=ae[ue].texture}return Z}function Me(C,T,Z){let se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=n.TEXTURE_3D);const ae=D(C,T),ue=T.source;t.bindTexture(se,C.__webglTexture,n.TEXTURE0+Z);const we=i.get(ue);if(ue.version!==we.__version||ae===!0){t.activeTexture(n.TEXTURE0+Z),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE);const pe=M(T)&&S(T.image)===!1;let te=x(T.image,pe,!1,u);te=on(T,te);const ge=S(te)||o,be=s.convert(T.format,T.colorSpace);let Re=s.convert(T.type),he=L(T.internalFormat,be,Re,T.colorSpace);ee(se,T,ge);let ve;const ze=T.mipmaps,je=o&&T.isVideoTexture!==!0,pt=we.__version===void 0||ae===!0,I=b(T,te,ge);if(T.isDepthTexture)he=n.DEPTH_COMPONENT,o?T.type===os?he=n.DEPTH_COMPONENT32F:T.type===as?he=n.DEPTH_COMPONENT24:T.type===Sa?he=n.DEPTH24_STENCIL8:he=n.DEPTH_COMPONENT16:T.type===os&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===ds&&he===n.DEPTH_COMPONENT&&T.type!==Gx&&T.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=as,Re=s.convert(T.type)),T.format===ka&&he===n.DEPTH_COMPONENT&&(he=n.DEPTH_STENCIL,T.type!==Sa&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Sa,Re=s.convert(T.type))),pt&&(je?t.texStorage2D(n.TEXTURE_2D,1,he,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,he,te.width,te.height,0,be,Re,null));else if(T.isDataTexture)if(ze.length>0&&ge){je&&pt&&t.texStorage2D(n.TEXTURE_2D,I,he,ze[0].width,ze[0].height);for(let Q=0,ie=ze.length;Q<ie;Q++)ve=ze[Q],je?t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ve.width,ve.height,be,Re,ve.data):t.texImage2D(n.TEXTURE_2D,Q,he,ve.width,ve.height,0,be,Re,ve.data);T.generateMipmaps=!1}else je?(pt&&t.texStorage2D(n.TEXTURE_2D,I,he,te.width,te.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,te.width,te.height,be,Re,te.data)):t.texImage2D(n.TEXTURE_2D,0,he,te.width,te.height,0,be,Re,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){je&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,I,he,ze[0].width,ze[0].height,te.depth);for(let Q=0,ie=ze.length;Q<ie;Q++)ve=ze[Q],T.format!==di?be!==null?je?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ve.width,ve.height,te.depth,be,ve.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,he,ve.width,ve.height,te.depth,0,ve.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ve.width,ve.height,te.depth,be,Re,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,he,ve.width,ve.height,te.depth,0,be,Re,ve.data)}else{je&&pt&&t.texStorage2D(n.TEXTURE_2D,I,he,ze[0].width,ze[0].height);for(let Q=0,ie=ze.length;Q<ie;Q++)ve=ze[Q],T.format!==di?be!==null?je?t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,ve.width,ve.height,be,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,he,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ve.width,ve.height,be,Re,ve.data):t.texImage2D(n.TEXTURE_2D,Q,he,ve.width,ve.height,0,be,Re,ve.data)}else if(T.isDataArrayTexture)je?(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,I,he,te.width,te.height,te.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,be,Re,te.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,he,te.width,te.height,te.depth,0,be,Re,te.data);else if(T.isData3DTexture)je?(pt&&t.texStorage3D(n.TEXTURE_3D,I,he,te.width,te.height,te.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,be,Re,te.data)):t.texImage3D(n.TEXTURE_3D,0,he,te.width,te.height,te.depth,0,be,Re,te.data);else if(T.isFramebufferTexture){if(pt)if(je)t.texStorage2D(n.TEXTURE_2D,I,he,te.width,te.height);else{let Q=te.width,ie=te.height;for(let de=0;de<I;de++)t.texImage2D(n.TEXTURE_2D,de,he,Q,ie,0,be,Re,null),Q>>=1,ie>>=1}}else if(ze.length>0&&ge){je&&pt&&t.texStorage2D(n.TEXTURE_2D,I,he,ze[0].width,ze[0].height);for(let Q=0,ie=ze.length;Q<ie;Q++)ve=ze[Q],je?t.texSubImage2D(n.TEXTURE_2D,Q,0,0,be,Re,ve):t.texImage2D(n.TEXTURE_2D,Q,he,be,Re,ve);T.generateMipmaps=!1}else je?(pt&&t.texStorage2D(n.TEXTURE_2D,I,he,te.width,te.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Re,te)):t.texImage2D(n.TEXTURE_2D,0,he,be,Re,te);R(T,ge)&&E(se),we.__version=ue.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ye(C,T,Z){if(T.image.length!==6)return;const se=D(C,T),ae=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Z);const ue=i.get(ae);if(ae.version!==ue.__version||se===!0){t.activeTexture(n.TEXTURE0+Z),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE);const we=T.isCompressedTexture||T.image[0].isCompressedTexture,pe=T.image[0]&&T.image[0].isDataTexture,te=[];for(let Q=0;Q<6;Q++)!we&&!pe?te[Q]=x(T.image[Q],!1,!0,c):te[Q]=pe?T.image[Q].image:T.image[Q],te[Q]=on(T,te[Q]);const ge=te[0],be=S(ge)||o,Re=s.convert(T.format,T.colorSpace),he=s.convert(T.type),ve=L(T.internalFormat,Re,he,T.colorSpace),ze=o&&T.isVideoTexture!==!0,je=ue.__version===void 0||se===!0;let pt=b(T,ge,be);ee(n.TEXTURE_CUBE_MAP,T,be);let I;if(we){ze&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pt,ve,ge.width,ge.height);for(let Q=0;Q<6;Q++){I=te[Q].mipmaps;for(let ie=0;ie<I.length;ie++){const de=I[ie];T.format!==di?Re!==null?ze?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie,0,0,de.width,de.height,Re,de.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie,ve,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie,0,0,de.width,de.height,Re,he,de.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie,ve,de.width,de.height,0,Re,he,de.data)}}}else{I=T.mipmaps,ze&&je&&(I.length>0&&pt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,pt,ve,te[0].width,te[0].height));for(let Q=0;Q<6;Q++)if(pe){ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,te[Q].width,te[Q].height,Re,he,te[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ve,te[Q].width,te[Q].height,0,Re,he,te[Q].data);for(let ie=0;ie<I.length;ie++){const me=I[ie].image[Q].image;ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie+1,0,0,me.width,me.height,Re,he,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie+1,ve,me.width,me.height,0,Re,he,me.data)}}else{ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Re,he,te[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ve,Re,he,te[Q]);for(let ie=0;ie<I.length;ie++){const de=I[ie];ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie+1,0,0,Re,he,de.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie+1,ve,Re,he,de.image[Q])}}}R(T,be)&&E(n.TEXTURE_CUBE_MAP),ue.__version=ae.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function le(C,T,Z,se,ae){const ue=s.convert(Z.format,Z.colorSpace),we=s.convert(Z.type),pe=L(Z.internalFormat,ue,we,Z.colorSpace);i.get(T).__hasExternalTextures||(ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,0,pe,T.width,T.height,T.depth,0,ue,we,null):t.texImage2D(ae,0,pe,T.width,T.height,0,ue,we,null)),t.bindFramebuffer(n.FRAMEBUFFER,C),Ve(T)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ae,i.get(Z).__webglTexture,0,Mt(T)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ae,i.get(Z).__webglTexture,0),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(C,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer&&!T.stencilBuffer){let se=n.DEPTH_COMPONENT16;if(Z||Ve(T)){const ae=T.depthTexture;ae&&ae.isDepthTexture&&(ae.type===os?se=n.DEPTH_COMPONENT32F:ae.type===as&&(se=n.DEPTH_COMPONENT24));const ue=Mt(T);Ve(T)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,se,T.width,T.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,se,T.width,T.height)}else n.renderbufferStorage(n.RENDERBUFFER,se,T.width,T.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,C)}else if(T.depthBuffer&&T.stencilBuffer){const se=Mt(T);Z&&Ve(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,T.width,T.height):Ve(T)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,C)}else{const se=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ae=0;ae<se.length;ae++){const ue=se[ae],we=s.convert(ue.format,ue.colorSpace),pe=s.convert(ue.type),te=L(ue.internalFormat,we,pe,ue.colorSpace),ge=Mt(T);Z&&Ve(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,te,T.width,T.height):Ve(T)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,te,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);const se=i.get(T.depthTexture).__webglTexture,ae=Mt(T);if(T.depthTexture.format===ds)Ve(T)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(T.depthTexture.format===ka)Ve(T)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function xe(C){const T=i.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Ue(T.__webglFramebuffer,C)}else if(Z){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]=n.createRenderbuffer(),_e(T.__webglDepthbuffer[se],C,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=n.createRenderbuffer(),_e(T.__webglDepthbuffer,C,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(C,T,Z){const se=i.get(C);T!==void 0&&le(se.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D),Z!==void 0&&xe(C)}function Ut(C){const T=C.texture,Z=i.get(C),se=i.get(T);C.addEventListener("dispose",j),C.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=T.version,a.memory.textures++);const ae=C.isWebGLCubeRenderTarget===!0,ue=C.isWebGLMultipleRenderTargets===!0,we=S(C)||o;if(ae){Z.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)Z.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(Z.__webglFramebuffer=n.createFramebuffer(),ue)if(r.drawBuffers){const pe=C.texture;for(let te=0,ge=pe.length;te<ge;te++){const be=i.get(pe[te]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&Ve(C)===!1){const pe=ue?T:[T];Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let te=0;te<pe.length;te++){const ge=pe[te];Z.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[te]);const be=s.convert(ge.format,ge.colorSpace),Re=s.convert(ge.type),he=L(ge.internalFormat,be,Re,ge.colorSpace,C.isXRRenderTarget===!0),ve=Mt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,he,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,Z.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(Z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),ee(n.TEXTURE_CUBE_MAP,T,we);for(let pe=0;pe<6;pe++)le(Z.__webglFramebuffer[pe],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe);R(T,we)&&E(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){const pe=C.texture;for(let te=0,ge=pe.length;te<ge;te++){const be=pe[te],Re=i.get(be);t.bindTexture(n.TEXTURE_2D,Re.__webglTexture),ee(n.TEXTURE_2D,be,we),le(Z.__webglFramebuffer,C,be,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D),R(be,we)&&E(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?pe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(pe,se.__webglTexture),ee(pe,T,we),le(Z.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,pe),R(T,we)&&E(pe),t.unbindTexture()}C.depthBuffer&&xe(C)}function It(C){const T=S(C)||o,Z=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let se=0,ae=Z.length;se<ae;se++){const ue=Z[se];if(R(ue,T)){const we=C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,pe=i.get(ue).__webglTexture;t.bindTexture(we,pe),E(we),t.unbindTexture()}}}function Ct(C){if(o&&C.samples>0&&Ve(C)===!1){const T=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],Z=C.width,se=C.height;let ae=n.COLOR_BUFFER_BIT;const ue=[],we=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(C),te=C.isWebGLMultipleRenderTargets===!0;if(te)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){ue.push(n.COLOR_ATTACHMENT0+ge),C.depthBuffer&&ue.push(we);const be=pe.__ignoreDepthValues!==void 0?pe.__ignoreDepthValues:!1;if(be===!1&&(C.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),te&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ge]),be===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[we]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[we])),te){const Re=i.get(T[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,Z,se,0,0,Z,se,ae,n.NEAREST),p&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ge]);const be=i.get(T[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}}function Mt(C){return Math.min(d,C.samples)}function Ve(C){const T=i.get(C);return o&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ut(C){const T=a.render.frame;g.get(C)!==T&&(g.set(C,T),C.update())}function on(C,T){const Z=C.colorSpace,se=C.format,ae=C.type;return C.isCompressedTexture===!0||C.format===fh||Z!==Ui&&Z!==hs&&(Z===Ce?o===!1?e.has("EXT_sRGB")===!0&&se===di?(C.format=fh,C.minFilter=jn,C.generateMipmaps=!1):T=Xx.sRGBToLinear(T):(se!==di||ae!==ws)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}this.allocateTextureUnit=P,this.resetTextureUnits=X,this.setTexture2D=H,this.setTexture2DArray=oe,this.setTexture3D=G,this.setTextureCube=F,this.rebindTextures=Ne,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Ve}function YU(n,e,t){const i=t.isWebGL2;function r(s,a=hs){let o;if(s===ws)return n.UNSIGNED_BYTE;if(s===k1)return n.UNSIGNED_SHORT_4_4_4_4;if(s===O1)return n.UNSIGNED_SHORT_5_5_5_1;if(s===F1)return n.BYTE;if(s===N1)return n.SHORT;if(s===Gx)return n.UNSIGNED_SHORT;if(s===I1)return n.INT;if(s===as)return n.UNSIGNED_INT;if(s===os)return n.FLOAT;if(s===sl)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===B1)return n.ALPHA;if(s===di)return n.RGBA;if(s===z1)return n.LUMINANCE;if(s===G1)return n.LUMINANCE_ALPHA;if(s===ds)return n.DEPTH_COMPONENT;if(s===ka)return n.DEPTH_STENCIL;if(s===fh)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===H1)return n.RED;if(s===V1)return n.RED_INTEGER;if(s===W1)return n.RG;if(s===j1)return n.RG_INTEGER;if(s===X1)return n.RGBA_INTEGER;if(s===yd||s===bd||s===Sd||s===Md)if(a===Ce)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===yd)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===bd)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Sd)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Md)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===yd)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===bd)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Sd)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Md)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===R_||s===E_||s===w_||s===T_)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===R_)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===E_)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===w_)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===T_)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===$1)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===U_||s===C_)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(s===U_)return a===Ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===C_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===L_||s===A_||s===P_||s===D_||s===F_||s===N_||s===I_||s===k_||s===O_||s===B_||s===z_||s===G_||s===H_||s===V_)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(s===L_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===A_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===P_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===D_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===F_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===N_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===I_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===k_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===O_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===B_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===z_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===G_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===H_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===V_)return a===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Rd)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(s===Rd)return a===Ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(s===q1||s===W_||s===j_||s===X_)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(s===Rd)return o.COMPRESSED_RED_RGTC1_EXT;if(s===W_)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===j_)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===X_)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Sa?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}class KU extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class pr extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ZU={type:"move"};class qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const m of e.hand.values()){const _=t.getJointPose(m,i),h=this._getHandJoint(c,m);_!==null&&(h.matrix.fromArray(_.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=_.radius),h.visible=_!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ZU)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new pr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class QU extends Dn{constructor(e,t,i,r,s,a,o,l,c,u){if(u=u!==void 0?u:ds,u!==ds&&u!==ka)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ds&&(i=as),i===void 0&&u===ka&&(i=Sa),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1}}class JU extends Ka{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,g=null;const m=t.getContextAttributes();let _=null,h=null;const v=[],x=[],S=new Set,M=new Map,R=new Xn;R.layers.enable(1),R.viewport=new Dt;const E=new Xn;E.layers.enable(2),E.viewport=new Dt;const L=[R,E],b=new KU;b.layers.enable(1),b.layers.enable(2);let w=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let A=v[F];return A===void 0&&(A=new qd,v[F]=A),A.getTargetRaySpace()},this.getControllerGrip=function(F){let A=v[F];return A===void 0&&(A=new qd,v[F]=A),A.getGripSpace()},this.getHand=function(F){let A=v[F];return A===void 0&&(A=new qd,v[F]=A),A.getHandSpace()};function j(F){const A=x.indexOf(F.inputSource);if(A===-1)return;const Y=v[A];Y!==void 0&&(Y.update(F.inputSource,F.frame,c||a),Y.dispatchEvent({type:F.type,data:F.inputSource}))}function N(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",B);for(let F=0;F<v.length;F++){const A=x[F];A!==null&&(x[F]=null,v[F].disconnect(A))}w=null,$=null,e.setRenderTarget(_),p=null,f=null,d=null,r=null,h=null,G.stop(),i.isPresenting=!1,i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){s=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",N),r.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const A={antialias:r.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,A),r.updateRenderState({baseLayer:p}),h=new Ts(p.framebufferWidth,p.framebufferHeight,{format:di,type:ws,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let A=null,Y=null,ee=null;m.depth&&(ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,A=m.stencil?ka:ds,Y=m.stencil?Sa:as);const D={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(D),r.updateRenderState({layers:[f]}),h=new Ts(f.textureWidth,f.textureHeight,{format:di,type:ws,depthTexture:new QU(f.textureWidth,f.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,A),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});const Me=e.properties.get(h);Me.__ignoreDepthValues=f.ignoreDepthValues}h.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),G.setContext(r),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function B(F){for(let A=0;A<F.removed.length;A++){const Y=F.removed[A],ee=x.indexOf(Y);ee>=0&&(x[ee]=null,v[ee].disconnect(Y))}for(let A=0;A<F.added.length;A++){const Y=F.added[A];let ee=x.indexOf(Y);if(ee===-1){for(let Me=0;Me<v.length;Me++)if(Me>=x.length){x.push(Y),ee=Me;break}else if(x[Me]===null){x[Me]=Y,ee=Me;break}if(ee===-1)break}const D=v[ee];D&&D.connect(Y)}}const k=new q,K=new q;function X(F,A,Y){k.setFromMatrixPosition(A.matrixWorld),K.setFromMatrixPosition(Y.matrixWorld);const ee=k.distanceTo(K),D=A.projectionMatrix.elements,Me=Y.projectionMatrix.elements,ye=D[14]/(D[10]-1),le=D[14]/(D[10]+1),_e=(D[9]+1)/D[5],Ue=(D[9]-1)/D[5],xe=(D[8]-1)/D[0],Ne=(Me[8]+1)/Me[0],Ut=ye*xe,It=ye*Ne,Ct=ee/(-xe+Ne),Mt=Ct*-xe;A.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Mt),F.translateZ(Ct),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert();const Ve=ye+Ct,ut=le+Ct,on=Ut-Mt,C=It+(ee-Mt),T=_e*le/ut*Ve,Z=Ue*le/ut*Ve;F.projectionMatrix.makePerspective(on,C,T,Z,Ve,ut),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}function P(F,A){A===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(A.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;b.near=E.near=R.near=F.near,b.far=E.far=R.far=F.far,(w!==b.near||$!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),w=b.near,$=b.far);const A=F.parent,Y=b.cameras;P(b,A);for(let ee=0;ee<Y.length;ee++)P(Y[ee],A);Y.length===2?X(b,R,E):b.projectionMatrix.copy(R.projectionMatrix),W(F,b,A)};function W(F,A,Y){Y===null?F.matrix.copy(A.matrixWorld):(F.matrix.copy(Y.matrixWorld),F.matrix.invert(),F.matrix.multiply(A.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0);const ee=F.children;for(let D=0,Me=ee.length;D<Me;D++)ee[D].updateMatrixWorld(!0);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=hh*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.getPlanes=function(){return S};let H=null;function oe(F,A){if(u=A.getViewerPose(c||a),g=A,u!==null){const Y=u.views;p!==null&&(e.setRenderTargetFramebuffer(h,p.framebuffer),e.setRenderTarget(h));let ee=!1;Y.length!==b.cameras.length&&(b.cameras.length=0,ee=!0);for(let D=0;D<Y.length;D++){const Me=Y[D];let ye=null;if(p!==null)ye=p.getViewport(Me);else{const _e=d.getViewSubImage(f,Me);ye=_e.viewport,D===0&&(e.setRenderTargetTextures(h,_e.colorTexture,f.ignoreDepthValues?void 0:_e.depthStencilTexture),e.setRenderTarget(h))}let le=L[D];le===void 0&&(le=new Xn,le.layers.enable(D),le.viewport=new Dt,L[D]=le),le.matrix.fromArray(Me.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Me.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(ye.x,ye.y,ye.width,ye.height),D===0&&(b.matrix.copy(le.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ee===!0&&b.cameras.push(le)}}for(let Y=0;Y<v.length;Y++){const ee=x[Y],D=v[Y];ee!==null&&D!==void 0&&D.update(ee,A,c||a)}if(H&&H(F,A),A.detectedPlanes){i.dispatchEvent({type:"planesdetected",data:A.detectedPlanes});let Y=null;for(const ee of S)A.detectedPlanes.has(ee)||(Y===null&&(Y=[]),Y.push(ee));if(Y!==null)for(const ee of Y)S.delete(ee),M.delete(ee),i.dispatchEvent({type:"planeremoved",data:ee});for(const ee of A.detectedPlanes)if(!S.has(ee))S.add(ee),M.set(ee,A.lastChangedTime),i.dispatchEvent({type:"planeadded",data:ee});else{const D=M.get(ee);ee.lastChangedTime>D&&(M.set(ee,ee.lastChangedTime),i.dispatchEvent({type:"planechanged",data:ee}))}}g=null}const G=new iy;G.setAnimationLoop(oe),this.setAnimationLoop=function(F){H=F},this.dispose=function(){}}}function eC(n,e){function t(_,h){_.matrixAutoUpdate===!0&&_.updateMatrix(),h.value.copy(_.matrix)}function i(_,h){h.color.getRGB(_.fogColor.value,ey(n)),h.isFog?(_.fogNear.value=h.near,_.fogFar.value=h.far):h.isFogExp2&&(_.fogDensity.value=h.density)}function r(_,h,v,x,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(_,h):h.isMeshToonMaterial?(s(_,h),d(_,h)):h.isMeshPhongMaterial?(s(_,h),u(_,h)):h.isMeshStandardMaterial?(s(_,h),f(_,h),h.isMeshPhysicalMaterial&&p(_,h,S)):h.isMeshMatcapMaterial?(s(_,h),g(_,h)):h.isMeshDepthMaterial?s(_,h):h.isMeshDistanceMaterial?(s(_,h),m(_,h)):h.isMeshNormalMaterial?s(_,h):h.isLineBasicMaterial?(a(_,h),h.isLineDashedMaterial&&o(_,h)):h.isPointsMaterial?l(_,h,v,x):h.isSpriteMaterial?c(_,h):h.isShadowMaterial?(_.color.value.copy(h.color),_.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(_,h){_.opacity.value=h.opacity,h.color&&_.diffuse.value.copy(h.color),h.emissive&&_.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(_.map.value=h.map,t(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,t(h.alphaMap,_.alphaMapTransform)),h.bumpMap&&(_.bumpMap.value=h.bumpMap,t(h.bumpMap,_.bumpMapTransform),_.bumpScale.value=h.bumpScale,h.side===mn&&(_.bumpScale.value*=-1)),h.normalMap&&(_.normalMap.value=h.normalMap,t(h.normalMap,_.normalMapTransform),_.normalScale.value.copy(h.normalScale),h.side===mn&&_.normalScale.value.negate()),h.displacementMap&&(_.displacementMap.value=h.displacementMap,t(h.displacementMap,_.displacementMapTransform),_.displacementScale.value=h.displacementScale,_.displacementBias.value=h.displacementBias),h.emissiveMap&&(_.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,_.emissiveMapTransform)),h.specularMap&&(_.specularMap.value=h.specularMap,t(h.specularMap,_.specularMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest);const v=e.get(h).envMap;if(v&&(_.envMap.value=v,_.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=h.reflectivity,_.ior.value=h.ior,_.refractionRatio.value=h.refractionRatio),h.lightMap){_.lightMap.value=h.lightMap;const x=n.useLegacyLights===!0?Math.PI:1;_.lightMapIntensity.value=h.lightMapIntensity*x,t(h.lightMap,_.lightMapTransform)}h.aoMap&&(_.aoMap.value=h.aoMap,_.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,_.aoMapTransform))}function a(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,h.map&&(_.map.value=h.map,t(h.map,_.mapTransform))}function o(_,h){_.dashSize.value=h.dashSize,_.totalSize.value=h.dashSize+h.gapSize,_.scale.value=h.scale}function l(_,h,v,x){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.size.value=h.size*v,_.scale.value=x*.5,h.map&&(_.map.value=h.map,t(h.map,_.uvTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function c(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.rotation.value=h.rotation,h.map&&(_.map.value=h.map,t(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function u(_,h){_.specular.value.copy(h.specular),_.shininess.value=Math.max(h.shininess,1e-4)}function d(_,h){h.gradientMap&&(_.gradientMap.value=h.gradientMap)}function f(_,h){_.metalness.value=h.metalness,h.metalnessMap&&(_.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,_.metalnessMapTransform)),_.roughness.value=h.roughness,h.roughnessMap&&(_.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,_.roughnessMapTransform)),e.get(h).envMap&&(_.envMapIntensity.value=h.envMapIntensity)}function p(_,h,v){_.ior.value=h.ior,h.sheen>0&&(_.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),_.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(_.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,_.sheenColorMapTransform)),h.sheenRoughnessMap&&(_.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,_.sheenRoughnessMapTransform))),h.clearcoat>0&&(_.clearcoat.value=h.clearcoat,_.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(_.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,_.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(_.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===mn&&_.clearcoatNormalScale.value.negate())),h.iridescence>0&&(_.iridescence.value=h.iridescence,_.iridescenceIOR.value=h.iridescenceIOR,_.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(_.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,_.iridescenceMapTransform)),h.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),h.transmission>0&&(_.transmission.value=h.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(_.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,_.transmissionMapTransform)),_.thickness.value=h.thickness,h.thicknessMap&&(_.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=h.attenuationDistance,_.attenuationColor.value.copy(h.attenuationColor)),_.specularIntensity.value=h.specularIntensity,_.specularColor.value.copy(h.specularColor),h.specularColorMap&&(_.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,_.specularColorMapTransform)),h.specularIntensityMap&&(_.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,h){h.matcap&&(_.matcap.value=h.matcap)}function m(_,h){const v=e.get(h).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function tC(n,e,t,i){let r={},s={},a=[];const o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,x){const S=x.program;i.uniformBlockBinding(v,S)}function c(v,x){let S=r[v.id];S===void 0&&(g(v),S=u(v),r[v.id]=S,v.addEventListener("dispose",_));const M=x.program;i.updateUBOMapping(v,M);const R=e.render.frame;s[v.id]!==R&&(f(v),s[v.id]=R)}function u(v){const x=d();v.__bindingPointIndex=x;const S=n.createBuffer(),M=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,S),S}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=r[v.id],S=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let R=0,E=S.length;R<E;R++){const L=S[R];if(p(L,R,M)===!0){const b=L.__offset,w=Array.isArray(L.value)?L.value:[L.value];let $=0;for(let j=0;j<w.length;j++){const N=w[j],B=m(N);typeof N=="number"?(L.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,b+$,L.__data)):N.isMatrix3?(L.__data[0]=N.elements[0],L.__data[1]=N.elements[1],L.__data[2]=N.elements[2],L.__data[3]=N.elements[0],L.__data[4]=N.elements[3],L.__data[5]=N.elements[4],L.__data[6]=N.elements[5],L.__data[7]=N.elements[0],L.__data[8]=N.elements[6],L.__data[9]=N.elements[7],L.__data[10]=N.elements[8],L.__data[11]=N.elements[0]):(N.toArray(L.__data,$),$+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,b,L.__data)}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,x,S){const M=v.value;if(S[x]===void 0){if(typeof M=="number")S[x]=M;else{const R=Array.isArray(M)?M:[M],E=[];for(let L=0;L<R.length;L++)E.push(R[L].clone());S[x]=E}return!0}else if(typeof M=="number"){if(S[x]!==M)return S[x]=M,!0}else{const R=Array.isArray(S[x])?S[x]:[S[x]],E=Array.isArray(M)?M:[M];for(let L=0;L<R.length;L++){const b=R[L];if(b.equals(E[L])===!1)return b.copy(E[L]),!0}}return!1}function g(v){const x=v.uniforms;let S=0;const M=16;let R=0;for(let E=0,L=x.length;E<L;E++){const b=x[E],w={boundary:0,storage:0},$=Array.isArray(b.value)?b.value:[b.value];for(let j=0,N=$.length;j<N;j++){const B=$[j],k=m(B);w.boundary+=k.boundary,w.storage+=k.storage}if(b.__data=new Float32Array(w.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=S,E>0){R=S%M;const j=M-R;R!==0&&j-w.boundary<0&&(S+=M-R,b.__offset=S)}S+=w.storage}return R=S%M,R>0&&(S+=M-R),v.__size=S,v.__cache={},this}function m(v){const x={boundary:0,storage:0};return typeof v=="number"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function _(v){const x=v.target;x.removeEventListener("dispose",_);const S=a.indexOf(x.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function h(){for(const v in r)n.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:c,dispose:h}}function nC(){const n=ru("canvas");return n.style.display="block",n}class cy{constructor(e={}){const{canvas:t=nC(),context:i=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let p=null,g=null;const m=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputColorSpace=Ce,this.useLegacyLights=!0,this.toneMapping=ji,this.toneMappingExposure=1;const h=this;let v=!1,x=0,S=0,M=null,R=-1,E=null;const L=new Dt,b=new Dt;let w=null,$=t.width,j=t.height,N=1,B=null,k=null;const K=new Dt(0,0,$,j),X=new Dt(0,0,$,j);let P=!1;const W=new wp;let H=!1,oe=!1,G=null;const F=new St,A=new q,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ee(){return M===null?N:1}let D=i;function Me(U,V){for(let J=0;J<U.length;J++){const O=U[J],ne=t.getContext(O,V);if(ne!==null)return ne}return null}try{const U={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mp}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",je,!1),D===null){const V=["webgl2","webgl","experimental-webgl"];if(h.isWebGL1Renderer===!0&&V.shift(),D=Me(V,U),D===null)throw Me(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let ye,le,_e,Ue,xe,Ne,Ut,It,Ct,Mt,Ve,ut,on,C,T,Z,se,ae,ue,we,pe,te,ge,be;function Re(){ye=new h2(D),le=new o2(D,ye,e),ye.init(le),te=new YU(D,ye,le),_e=new $U(D,ye,le),Ue=new _2(D),xe=new DU,Ne=new qU(D,ye,_e,xe,le,te,Ue),Ut=new c2(h),It=new f2(h),Ct=new UE(D,le),ge=new s2(D,ye,Ct,le),Mt=new p2(D,Ct,Ue,ge),Ve=new y2(D,Mt,Ct,Ue),ue=new x2(D,le,Ne),Z=new l2(xe),ut=new PU(h,Ut,It,ye,le,ge,Z),on=new eC(h,xe),C=new NU,T=new GU(ye,le),ae=new r2(h,Ut,It,_e,Ve,f,l),se=new XU(h,Ve,le),be=new tC(D,Ue,le,_e),we=new a2(D,ye,Ue,le),pe=new m2(D,ye,Ue,le),Ue.programs=ut.programs,h.capabilities=le,h.extensions=ye,h.properties=xe,h.renderLists=C,h.shadowMap=se,h.state=_e,h.info=Ue}Re();const he=new JU(h,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const U=ye.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=ye.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(U){U!==void 0&&(N=U,this.setSize($,j,!1))},this.getSize=function(U){return U.set($,j)},this.setSize=function(U,V,J=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=U,j=V,t.width=Math.floor(U*N),t.height=Math.floor(V*N),J===!0&&(t.style.width=U+"px",t.style.height=V+"px"),this.setViewport(0,0,U,V)},this.getDrawingBufferSize=function(U){return U.set($*N,j*N).floor()},this.setDrawingBufferSize=function(U,V,J){$=U,j=V,N=J,t.width=Math.floor(U*J),t.height=Math.floor(V*J),this.setViewport(0,0,U,V)},this.getCurrentViewport=function(U){return U.copy(L)},this.getViewport=function(U){return U.copy(K)},this.setViewport=function(U,V,J,O){U.isVector4?K.set(U.x,U.y,U.z,U.w):K.set(U,V,J,O),_e.viewport(L.copy(K).multiplyScalar(N).floor())},this.getScissor=function(U){return U.copy(X)},this.setScissor=function(U,V,J,O){U.isVector4?X.set(U.x,U.y,U.z,U.w):X.set(U,V,J,O),_e.scissor(b.copy(X).multiplyScalar(N).floor())},this.getScissorTest=function(){return P},this.setScissorTest=function(U){_e.setScissorTest(P=U)},this.setOpaqueSort=function(U){B=U},this.setTransparentSort=function(U){k=U},this.getClearColor=function(U){return U.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(U=!0,V=!0,J=!0){let O=0;U&&(O|=D.COLOR_BUFFER_BIT),V&&(O|=D.DEPTH_BUFFER_BIT),J&&(O|=D.STENCIL_BUFFER_BIT),D.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",je,!1),C.dispose(),T.dispose(),xe.dispose(),Ut.dispose(),It.dispose(),Ve.dispose(),ge.dispose(),be.dispose(),ut.dispose(),he.dispose(),he.removeEventListener("sessionstart",me),he.removeEventListener("sessionend",Ye),G&&(G.dispose(),G=null),Ke.stop()};function ve(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;const U=Ue.autoReset,V=se.enabled,J=se.autoUpdate,O=se.needsUpdate,ne=se.type;Re(),Ue.autoReset=U,se.enabled=V,se.autoUpdate=J,se.needsUpdate=O,se.type=ne}function je(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function pt(U){const V=U.target;V.removeEventListener("dispose",pt),I(V)}function I(U){Q(U),xe.remove(U)}function Q(U){const V=xe.get(U).programs;V!==void 0&&(V.forEach(function(J){ut.releaseProgram(J)}),U.isShaderMaterial&&ut.releaseShaderCache(U))}this.renderBufferDirect=function(U,V,J,O,ne,Se){V===null&&(V=Y);const Ee=ne.isMesh&&ne.matrixWorld.determinant()<0,Te=pb(U,V,J,O,ne);_e.setMaterial(O,Ee);let Le=J.index,Pe=1;O.wireframe===!0&&(Le=Mt.getWireframeAttribute(J),Pe=2);const De=J.drawRange,Ie=J.attributes.position;let Xe=De.start*Pe,Zt=(De.start+De.count)*Pe;Se!==null&&(Xe=Math.max(Xe,Se.start*Pe),Zt=Math.min(Zt,(Se.start+Se.count)*Pe)),Le!==null?(Xe=Math.max(Xe,0),Zt=Math.min(Zt,Le.count)):Ie!=null&&(Xe=Math.max(Xe,0),Zt=Math.min(Zt,Ie.count));const ei=Zt-Xe;if(ei<0||ei===1/0)return;ge.setup(ne,O,Te,J,Le);let Vr,vt=we;if(Le!==null&&(Vr=Ct.get(Le),vt=pe,vt.setIndex(Vr)),ne.isMesh)O.wireframe===!0?(_e.setLineWidth(O.wireframeLinewidth*ee()),vt.setMode(D.LINES)):vt.setMode(D.TRIANGLES);else if(ne.isLine){let Ge=O.linewidth;Ge===void 0&&(Ge=1),_e.setLineWidth(Ge*ee()),ne.isLineSegments?vt.setMode(D.LINES):ne.isLineLoop?vt.setMode(D.LINE_LOOP):vt.setMode(D.LINE_STRIP)}else ne.isPoints?vt.setMode(D.POINTS):ne.isSprite&&vt.setMode(D.TRIANGLES);if(ne.isInstancedMesh)vt.renderInstances(Xe,ei,ne.count);else if(J.isInstancedBufferGeometry){const Ge=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Hu=Math.min(J.instanceCount,Ge);vt.renderInstances(Xe,ei,Hu)}else vt.render(Xe,ei)},this.compile=function(U,V){function J(O,ne,Se){O.transparent===!0&&O.side===Gi&&O.forceSinglePass===!1?(O.side=mn,O.needsUpdate=!0,Tl(O,ne,Se),O.side=Dr,O.needsUpdate=!0,Tl(O,ne,Se),O.side=Gi):Tl(O,ne,Se)}g=T.get(U),g.init(),_.push(g),U.traverseVisible(function(O){O.isLight&&O.layers.test(V.layers)&&(g.pushLight(O),O.castShadow&&g.pushShadow(O))}),g.setupLights(h.useLegacyLights),U.traverse(function(O){const ne=O.material;if(ne)if(Array.isArray(ne))for(let Se=0;Se<ne.length;Se++){const Ee=ne[Se];J(Ee,U,O)}else J(ne,U,O)}),_.pop(),g=null};let ie=null;function de(U){ie&&ie(U)}function me(){Ke.stop()}function Ye(){Ke.start()}const Ke=new iy;Ke.setAnimationLoop(de),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(U){ie=U,he.setAnimationLoop(U),U===null?Ke.stop():Ke.start()},he.addEventListener("sessionstart",me),he.addEventListener("sessionend",Ye),this.render=function(U,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(V),V=he.getCamera()),U.isScene===!0&&U.onBeforeRender(h,U,V,M),g=T.get(U,_.length),g.init(),_.push(g),F.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),W.setFromProjectionMatrix(F),oe=this.localClippingEnabled,H=Z.init(this.clippingPlanes,oe),p=C.get(U,m.length),p.init(),m.push(p),Gt(U,V,0,h.sortObjects),p.finish(),h.sortObjects===!0&&p.sort(B,k),H===!0&&Z.beginShadows();const J=g.state.shadowsArray;if(se.render(J,U,V),H===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset(),ae.render(p,U),g.setupLights(h.useLegacyLights),V.isArrayCamera){const O=V.cameras;for(let ne=0,Se=O.length;ne<Se;ne++){const Ee=O[ne];Ji(p,U,Ee,Ee.viewport)}}else Ji(p,U,V);M!==null&&(Ne.updateMultisampleRenderTarget(M),Ne.updateRenderTargetMipmap(M)),U.isScene===!0&&U.onAfterRender(h,U,V),ge.resetDefaultState(),R=-1,E=null,_.pop(),_.length>0?g=_[_.length-1]:g=null,m.pop(),m.length>0?p=m[m.length-1]:p=null};function Gt(U,V,J,O){if(U.visible===!1)return;if(U.layers.test(V.layers)){if(U.isGroup)J=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(V);else if(U.isLight)g.pushLight(U),U.castShadow&&g.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||W.intersectsSprite(U)){O&&A.setFromMatrixPosition(U.matrixWorld).applyMatrix4(F);const Ee=Ve.update(U),Te=U.material;Te.visible&&p.push(U,Ee,Te,J,A.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||W.intersectsObject(U))){U.isSkinnedMesh&&U.skeleton.frame!==Ue.render.frame&&(U.skeleton.update(),U.skeleton.frame=Ue.render.frame);const Ee=Ve.update(U),Te=U.material;if(O&&(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),A.copy(Ee.boundingSphere.center).applyMatrix4(U.matrixWorld).applyMatrix4(F)),Array.isArray(Te)){const Le=Ee.groups;for(let Pe=0,De=Le.length;Pe<De;Pe++){const Ie=Le[Pe],Xe=Te[Ie.materialIndex];Xe&&Xe.visible&&p.push(U,Ee,Xe,J,A.z,Ie)}}else Te.visible&&p.push(U,Ee,Te,J,A.z,null)}}const Se=U.children;for(let Ee=0,Te=Se.length;Ee<Te;Ee++)Gt(Se[Ee],V,J,O)}function Ji(U,V,J,O){const ne=U.opaque,Se=U.transmissive,Ee=U.transparent;g.setupLightsView(J),H===!0&&Z.setGlobalState(h.clippingPlanes,J),Se.length>0&&mt(ne,Se,V,J),O&&_e.viewport(L.copy(O)),ne.length>0&&zn(ne,V,J),Se.length>0&&zn(Se,V,J),Ee.length>0&&zn(Ee,V,J),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function mt(U,V,J,O){if(G===null){const Te=le.isWebGL2;G=new Ts(1024,1024,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")?sl:ws,minFilter:rl,samples:Te&&o===!0?4:0})}const ne=h.getRenderTarget();h.setRenderTarget(G),h.clear();const Se=h.toneMapping;h.toneMapping=ji,zn(U,J,O),Ne.updateMultisampleRenderTarget(G),Ne.updateRenderTargetMipmap(G);let Ee=!1;for(let Te=0,Le=V.length;Te<Le;Te++){const Pe=V[Te],De=Pe.object,Ie=Pe.geometry,Xe=Pe.material,Zt=Pe.group;if(Xe.side===Gi&&De.layers.test(O.layers)){const ei=Xe.side;Xe.side=mn,Xe.needsUpdate=!0,mi(De,J,O,Ie,Xe,Zt),Xe.side=ei,Xe.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ne.updateMultisampleRenderTarget(G),Ne.updateRenderTargetMipmap(G)),h.setRenderTarget(ne),h.toneMapping=Se}function zn(U,V,J){const O=V.isScene===!0?V.overrideMaterial:null;for(let ne=0,Se=U.length;ne<Se;ne++){const Ee=U[ne],Te=Ee.object,Le=Ee.geometry,Pe=O===null?Ee.material:O,De=Ee.group;Te.layers.test(J.layers)&&mi(Te,V,J,Le,Pe,De)}}function mi(U,V,J,O,ne,Se){U.onBeforeRender(h,V,J,O,ne,Se),U.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ne.onBeforeRender(h,V,J,O,U,Se),ne.transparent===!0&&ne.side===Gi&&ne.forceSinglePass===!1?(ne.side=mn,ne.needsUpdate=!0,h.renderBufferDirect(J,V,O,ne,U,Se),ne.side=Dr,ne.needsUpdate=!0,h.renderBufferDirect(J,V,O,ne,U,Se),ne.side=Gi):h.renderBufferDirect(J,V,O,ne,U,Se),U.onAfterRender(h,V,J,O,ne,Se)}function Tl(U,V,J){V.isScene!==!0&&(V=Y);const O=xe.get(U),ne=g.state.lights,Se=g.state.shadowsArray,Ee=ne.state.version,Te=ut.getParameters(U,ne.state,Se,V,J),Le=ut.getProgramCacheKey(Te);let Pe=O.programs;O.environment=U.isMeshStandardMaterial?V.environment:null,O.fog=V.fog,O.envMap=(U.isMeshStandardMaterial?It:Ut).get(U.envMap||O.environment),Pe===void 0&&(U.addEventListener("dispose",pt),Pe=new Map,O.programs=Pe);let De=Pe.get(Le);if(De!==void 0){if(O.currentProgram===De&&O.lightsStateVersion===Ee)return Kp(U,Te),De}else Te.uniforms=ut.getUniforms(U),U.onBuild(J,Te,h),U.onBeforeCompile(Te,h),De=ut.acquireProgram(Te,Le),Pe.set(Le,De),O.uniforms=Te.uniforms;const Ie=O.uniforms;(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ie.clippingPlanes=Z.uniform),Kp(U,Te),O.needsLights=_b(U),O.lightsStateVersion=Ee,O.needsLights&&(Ie.ambientLightColor.value=ne.state.ambient,Ie.lightProbe.value=ne.state.probe,Ie.directionalLights.value=ne.state.directional,Ie.directionalLightShadows.value=ne.state.directionalShadow,Ie.spotLights.value=ne.state.spot,Ie.spotLightShadows.value=ne.state.spotShadow,Ie.rectAreaLights.value=ne.state.rectArea,Ie.ltc_1.value=ne.state.rectAreaLTC1,Ie.ltc_2.value=ne.state.rectAreaLTC2,Ie.pointLights.value=ne.state.point,Ie.pointLightShadows.value=ne.state.pointShadow,Ie.hemisphereLights.value=ne.state.hemi,Ie.directionalShadowMap.value=ne.state.directionalShadowMap,Ie.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ie.spotShadowMap.value=ne.state.spotShadowMap,Ie.spotLightMatrix.value=ne.state.spotLightMatrix,Ie.spotLightMap.value=ne.state.spotLightMap,Ie.pointShadowMap.value=ne.state.pointShadowMap,Ie.pointShadowMatrix.value=ne.state.pointShadowMatrix);const Xe=De.getUniforms(),Zt=wc.seqWithValue(Xe.seq,Ie);return O.currentProgram=De,O.uniformsList=Zt,De}function Kp(U,V){const J=xe.get(U);J.outputColorSpace=V.outputColorSpace,J.instancing=V.instancing,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function pb(U,V,J,O,ne){V.isScene!==!0&&(V=Y),Ne.resetTextureUnits();const Se=V.fog,Ee=O.isMeshStandardMaterial?V.environment:null,Te=M===null?h.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ui,Le=(O.isMeshStandardMaterial?It:Ut).get(O.envMap||Ee),Pe=O.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,De=!!O.normalMap&&!!J.attributes.tangent,Ie=!!J.morphAttributes.position,Xe=!!J.morphAttributes.normal,Zt=!!J.morphAttributes.color,ei=O.toneMapped?h.toneMapping:ji,Vr=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,vt=Vr!==void 0?Vr.length:0,Ge=xe.get(O),Hu=g.state.lights;if(H===!0&&(oe===!0||U!==E)){const bn=U===E&&O.id===R;Z.setState(O,U,bn)}let Lt=!1;O.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Hu.state.version||Ge.outputColorSpace!==Te||ne.isInstancedMesh&&Ge.instancing===!1||!ne.isInstancedMesh&&Ge.instancing===!0||ne.isSkinnedMesh&&Ge.skinning===!1||!ne.isSkinnedMesh&&Ge.skinning===!0||Ge.envMap!==Le||O.fog===!0&&Ge.fog!==Se||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Z.numPlanes||Ge.numIntersection!==Z.numIntersection)||Ge.vertexAlphas!==Pe||Ge.vertexTangents!==De||Ge.morphTargets!==Ie||Ge.morphNormals!==Xe||Ge.morphColors!==Zt||Ge.toneMapping!==ei||le.isWebGL2===!0&&Ge.morphTargetsCount!==vt)&&(Lt=!0):(Lt=!0,Ge.__version=O.version);let Wr=Ge.currentProgram;Lt===!0&&(Wr=Tl(O,V,ne));let Zp=!1,eo=!1,Vu=!1;const Qt=Wr.getUniforms(),jr=Ge.uniforms;if(_e.useProgram(Wr.program)&&(Zp=!0,eo=!0,Vu=!0),O.id!==R&&(R=O.id,eo=!0),Zp||E!==U){if(Qt.setValue(D,"projectionMatrix",U.projectionMatrix),le.logarithmicDepthBuffer&&Qt.setValue(D,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),E!==U&&(E=U,eo=!0,Vu=!0),O.isShaderMaterial||O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshStandardMaterial||O.envMap){const bn=Qt.map.cameraPosition;bn!==void 0&&bn.setValue(D,A.setFromMatrixPosition(U.matrixWorld))}(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Qt.setValue(D,"isOrthographic",U.isOrthographicCamera===!0),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial||O.isShadowMaterial||ne.isSkinnedMesh)&&Qt.setValue(D,"viewMatrix",U.matrixWorldInverse)}if(ne.isSkinnedMesh){Qt.setOptional(D,ne,"bindMatrix"),Qt.setOptional(D,ne,"bindMatrixInverse");const bn=ne.skeleton;bn&&(le.floatVertexTextures?(bn.boneTexture===null&&bn.computeBoneTexture(),Qt.setValue(D,"boneTexture",bn.boneTexture,Ne),Qt.setValue(D,"boneTextureSize",bn.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const Wu=J.morphAttributes;if((Wu.position!==void 0||Wu.normal!==void 0||Wu.color!==void 0&&le.isWebGL2===!0)&&ue.update(ne,J,Wr),(eo||Ge.receiveShadow!==ne.receiveShadow)&&(Ge.receiveShadow=ne.receiveShadow,Qt.setValue(D,"receiveShadow",ne.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(jr.envMap.value=Le,jr.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),eo&&(Qt.setValue(D,"toneMappingExposure",h.toneMappingExposure),Ge.needsLights&&mb(jr,Vu),Se&&O.fog===!0&&on.refreshFogUniforms(jr,Se),on.refreshMaterialUniforms(jr,O,N,j,G),wc.upload(D,Ge.uniformsList,jr,Ne)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(wc.upload(D,Ge.uniformsList,jr,Ne),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Qt.setValue(D,"center",ne.center),Qt.setValue(D,"modelViewMatrix",ne.modelViewMatrix),Qt.setValue(D,"normalMatrix",ne.normalMatrix),Qt.setValue(D,"modelMatrix",ne.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const bn=O.uniformsGroups;for(let ju=0,gb=bn.length;ju<gb;ju++)if(le.isWebGL2){const Qp=bn[ju];be.update(Qp,Wr),be.bind(Qp,Wr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wr}function mb(U,V){U.ambientLightColor.needsUpdate=V,U.lightProbe.needsUpdate=V,U.directionalLights.needsUpdate=V,U.directionalLightShadows.needsUpdate=V,U.pointLights.needsUpdate=V,U.pointLightShadows.needsUpdate=V,U.spotLights.needsUpdate=V,U.spotLightShadows.needsUpdate=V,U.rectAreaLights.needsUpdate=V,U.hemisphereLights.needsUpdate=V}function _b(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(U,V,J){xe.get(U.texture).__webglTexture=V,xe.get(U.depthTexture).__webglTexture=J;const O=xe.get(U);O.__hasExternalTextures=!0,O.__hasExternalTextures&&(O.__autoAllocateDepthBuffer=J===void 0,O.__autoAllocateDepthBuffer||ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(U,V){const J=xe.get(U);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(U,V=0,J=0){M=U,x=V,S=J;let O=!0,ne=null,Se=!1,Ee=!1;if(U){const Le=xe.get(U);Le.__useDefaultFramebuffer!==void 0?(_e.bindFramebuffer(D.FRAMEBUFFER,null),O=!1):Le.__webglFramebuffer===void 0?Ne.setupRenderTarget(U):Le.__hasExternalTextures&&Ne.rebindTextures(U,xe.get(U.texture).__webglTexture,xe.get(U.depthTexture).__webglTexture);const Pe=U.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ee=!0);const De=xe.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(ne=De[V],Se=!0):le.isWebGL2&&U.samples>0&&Ne.useMultisampledRTT(U)===!1?ne=xe.get(U).__webglMultisampledFramebuffer:ne=De,L.copy(U.viewport),b.copy(U.scissor),w=U.scissorTest}else L.copy(K).multiplyScalar(N).floor(),b.copy(X).multiplyScalar(N).floor(),w=P;if(_e.bindFramebuffer(D.FRAMEBUFFER,ne)&&le.drawBuffers&&O&&_e.drawBuffers(U,ne),_e.viewport(L),_e.scissor(b),_e.setScissorTest(w),Se){const Le=xe.get(U.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Le.__webglTexture,J)}else if(Ee){const Le=xe.get(U.texture),Pe=V||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.__webglTexture,J||0,Pe)}R=-1},this.readRenderTargetPixels=function(U,V,J,O,ne,Se,Ee){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=xe.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ee!==void 0&&(Te=Te[Ee]),Te){_e.bindFramebuffer(D.FRAMEBUFFER,Te);try{const Le=U.texture,Pe=Le.format,De=Le.type;if(Pe!==di&&te.convert(Pe)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ie=De===sl&&(ye.has("EXT_color_buffer_half_float")||le.isWebGL2&&ye.has("EXT_color_buffer_float"));if(De!==ws&&te.convert(De)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(De===os&&(le.isWebGL2||ye.has("OES_texture_float")||ye.has("WEBGL_color_buffer_float")))&&!Ie){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=U.width-O&&J>=0&&J<=U.height-ne&&D.readPixels(V,J,O,ne,te.convert(Pe),te.convert(De),Se)}finally{const Le=M!==null?xe.get(M).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,Le)}}},this.copyFramebufferToTexture=function(U,V,J=0){const O=Math.pow(2,-J),ne=Math.floor(V.image.width*O),Se=Math.floor(V.image.height*O);Ne.setTexture2D(V,0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,U.x,U.y,ne,Se),_e.unbindTexture()},this.copyTextureToTexture=function(U,V,J,O=0){const ne=V.image.width,Se=V.image.height,Ee=te.convert(J.format),Te=te.convert(J.type);Ne.setTexture2D(J,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,J.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,J.unpackAlignment),V.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,O,U.x,U.y,ne,Se,Ee,Te,V.image.data):V.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,O,U.x,U.y,V.mipmaps[0].width,V.mipmaps[0].height,Ee,V.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,O,U.x,U.y,Ee,Te,V.image),O===0&&J.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),_e.unbindTexture()},this.copyTextureToTexture3D=function(U,V,J,O,ne=0){if(h.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Se=U.max.x-U.min.x+1,Ee=U.max.y-U.min.y+1,Te=U.max.z-U.min.z+1,Le=te.convert(O.format),Pe=te.convert(O.type);let De;if(O.isData3DTexture)Ne.setTexture3D(O,0),De=D.TEXTURE_3D;else if(O.isDataArrayTexture)Ne.setTexture2DArray(O,0),De=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const Ie=D.getParameter(D.UNPACK_ROW_LENGTH),Xe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Zt=D.getParameter(D.UNPACK_SKIP_PIXELS),ei=D.getParameter(D.UNPACK_SKIP_ROWS),Vr=D.getParameter(D.UNPACK_SKIP_IMAGES),vt=J.isCompressedTexture?J.mipmaps[0]:J.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,vt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,U.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,U.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,U.min.z),J.isDataTexture||J.isData3DTexture?D.texSubImage3D(De,ne,V.x,V.y,V.z,Se,Ee,Te,Le,Pe,vt.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(De,ne,V.x,V.y,V.z,Se,Ee,Te,Le,vt.data)):D.texSubImage3D(De,ne,V.x,V.y,V.z,Se,Ee,Te,Le,Pe,vt),D.pixelStorei(D.UNPACK_ROW_LENGTH,Ie),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Zt),D.pixelStorei(D.UNPACK_SKIP_ROWS,ei),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Vr),ne===0&&O.generateMipmaps&&D.generateMipmap(De),_e.unbindTexture()},this.initTexture=function(U){U.isCubeTexture?Ne.setTextureCube(U,0):U.isData3DTexture?Ne.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Ne.setTexture2DArray(U,0):Ne.setTexture2D(U,0),_e.unbindTexture()},this.resetState=function(){x=0,S=0,M=null,_e.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ce?fs:Hx}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===fs?Ce:Ui}}class iC extends cy{}iC.prototype.isWebGL1Renderer=!0;class rC extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}}class Dg extends El{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vx,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Rp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uy extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}const Yd=new St,Fg=new q,Ng=new q;class sC{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wp,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Fg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fg),Ng.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ng),t.updateMatrixWorld(),Yd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class aC extends sC{constructor(){super(new ry(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ig extends uy{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new aC}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class oC extends uy{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mp);function Oi(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function dy(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Fn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},al={duration:.5,overwrite:!1,delay:0},Up,Bt,it,Yn=1e8,$e=1/Yn,mh=Math.PI*2,lC=mh/4,cC=0,fy=Math.sqrt,uC=Math.cos,dC=Math.sin,Nt=function(e){return typeof e=="string"},ft=function(e){return typeof e=="function"},Ki=function(e){return typeof e=="number"},Cp=function(e){return typeof e>"u"},Ci=function(e){return typeof e=="object"},_n=function(e){return e!==!1},Lp=function(){return typeof window<"u"},fc=function(e){return ft(e)||Nt(e)},hy=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Yt=Array.isArray,fC=/random\([^)]+\)/g,hC=/,\s*/g,kg=/(?:-?\.?\d|\.)+/gi,py=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ha=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Kd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,my=/[+-]=-?[.\d]+/,pC=/[^,'"\[\]\s]+/gi,mC=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,at,xi,_h,Ap,In={},su={},_y,gy=function(e){return(su=Ba(e,In))&&yn},Pp=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ol=function(e,t){return!t&&console.warn(e)},vy=function(e,t){return e&&(In[e]=t)&&su&&(su[e]=t)||In},ll=function(){return 0},_C={suppressEvents:!0,isStart:!0,kill:!1},Tc={suppressEvents:!0,kill:!1},gC={suppressEvents:!0},Dp={},Ur=[],gh={},xy,Tn={},Zd={},Og=30,Uc=[],Fp="",Np=function(e){var t=e[0],i,r;if(Ci(t)||ft(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=Uc.length;r--&&!Uc[r].targetTest(t););i=Uc[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Gy(e[r],i)))||e.splice(r,1);return e},ms=function(e){return e._gsap||Np(Kn(e))[0]._gsap},yy=function(e,t,i){return(i=e[t])&&ft(i)?e[t]():Cp(i)&&e.getAttribute&&e.getAttribute(t)||i},gn=function(e,t){return(e=e.split(",")).forEach(t)||e},_t=function(e){return Math.round(e*1e5)/1e5||0},rt=function(e){return Math.round(e*1e7)/1e7||0},Ra=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},vC=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},au=function(){var e=Ur.length,t=Ur.slice(0),i,r;for(gh={},Ur.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Ip=function(e){return!!(e._initted||e._startAt||e.add)},by=function(e,t,i,r){Ur.length&&!Bt&&au(),e.render(t,i,!!(Bt&&t<0&&Ip(e))),Ur.length&&!Bt&&au()},Sy=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(pC).length<2?t:Nt(e)?e.trim():e},My=function(e){return e},kn=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},xC=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},Ba=function(e,t){for(var i in t)e[i]=t[i];return e},Bg=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Ci(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},ou=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},Io=function(e){var t=e.parent||at,i=e.keyframes?xC(Yt(e.keyframes)):kn;if(_n(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},yC=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},Ry=function(e,t,i,r,s){var a=e[r],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Ou=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,a=t._next;s?s._next=a:e[i]===t&&(e[i]=a),a?a._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},Fr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},_s=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},bC=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},vh=function(e,t,i,r){return e._startAt&&(Bt?e._startAt.revert(Tc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},SC=function n(e){return!e||e._ts&&n(e.parent)},zg=function(e){return e._repeat?za(e._tTime,e=e.duration()+e._rDelay)*e:0},za=function(e,t){var i=Math.floor(e=rt(e/t));return e&&i===e?i-1:i},lu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Bu=function(e){return e._end=rt(e._start+(e._tDur/Math.abs(e._ts||e._rts||$e)||0))},zu=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=rt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Bu(e),i._dirty||_s(i,e)),e},Ey=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=lu(e.rawTime(),t),(!t._dur||wl(0,t.totalDuration(),i)-t._tTime>$e)&&t.render(i,!0)),_s(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-$e}},Si=function(e,t,i,r){return t.parent&&Fr(t),t._start=rt((Ki(i)?i:!i&&cu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==at?Hn(e,i,t):e._time)+t._delay),t._end=rt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Ry(e,t,"_first","_last",e._sort?"_start":0),cu(t)||(e._recent=t),r||Ey(e,t),e._ts<0&&zu(e,e._tTime),e},wy=function(e,t){return(In.ScrollTrigger||Pp("scrollTrigger",t))&&In.ScrollTrigger.create(t,e)},Ty=function(e,t,i,r,s){if(Op(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!Bt&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&xy!==Un.frame)return Ur.push(e),e._lazy=[s,r],1},MC=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},cu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},RC=function(e,t,i,r){var s=e.ratio,a=t<0||!t&&(!e._start&&MC(e)&&!(!e._initted&&cu(e))||(e._ts<0||e._dp._ts<0)&&!cu(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=wl(0,e._tDur,t),u=za(l,o),e._yoyo&&u&1&&(a=1-a),u!==za(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||Bt||r||e._zTime===$e||!t&&e._zTime){if(!e._initted&&Ty(e,t,r,i,l))return;for(d=e._zTime,e._zTime=t||(i?$e:0),i||(i=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&vh(e,t,i,!0),e._onUpdate&&!i&&Ln(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&Ln(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Fr(e,1),!i&&!Bt&&(Ln(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},EC=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},Ga=function(e,t,i,r){var s=e._repeat,a=rt(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:rt(a*(s+1)+e._rDelay*s):a,o>0&&!r&&zu(e,e._tTime=e._tDur*o),e.parent&&Bu(e),i||_s(e.parent,e),e},Gg=function(e){return e instanceof un?_s(e):Ga(e,e._dur)},wC={_start:0,endTime:ll,totalDuration:ll},Hn=function n(e,t,i){var r=e.labels,s=e._recent||wC,a=e.duration()>=Yn?s.endTime(!1):e._dur,o,l,c;return Nt(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:i).totalDuration()/100:1)):o<0?(t in r||(r[t]=a),r[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&i&&(l=l/100*(Yt(i)?i[0]:i).totalDuration()),o>1?n(e,t.substr(0,o-1),i)+l:a+l)):t==null?a:+t},ko=function(e,t,i){var r=Ki(t[1]),s=(r?2:1)+(e<2?0:1),a=t[s],o,l;if(r&&(a.duration=t[1]),a.parent=i,e){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=_n(l.vars.inherit)&&l.parent;a.immediateRender=_n(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new yt(t[0],a,t[s+1])},Hr=function(e,t){return e||e===0?t(e):t},wl=function(e,t,i){return i<e?e:i>t?t:i},$t=function(e,t){return!Nt(e)||!(t=mC.exec(e))?"":t[1]},TC=function(e,t,i){return Hr(i,function(r){return wl(e,t,r)})},xh=[].slice,Uy=function(e,t){return e&&Ci(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Ci(e[0]))&&!e.nodeType&&e!==xi},UC=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return Nt(r)&&!t||Uy(r,1)?(s=i).push.apply(s,Kn(r)):i.push(r)})||i},Kn=function(e,t,i){return it&&!t&&it.selector?it.selector(e):Nt(e)&&!i&&(_h||!Ha())?xh.call((t||Ap).querySelectorAll(e),0):Yt(e)?UC(e,i):Uy(e)?xh.call(e,0):e?[e]:[]},yh=function(e){return e=Kn(e)[0]||ol("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Kn(t,i.querySelectorAll?i:i===e?ol("Invalid scope")||Ap.createElement("div"):e)}},Cy=function(e){return e.sort(function(){return .5-Math.random()})},Ly=function(e){if(ft(e))return e;var t=Ci(e)?e:{each:e},i=gs(t.ease),r=t.from||0,s=parseFloat(t.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,c=t.axis,u=r,d=r;return Nt(r)?u=d={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(u=r[0],d=r[1]),function(f,p,g){var m=(g||t).length,_=a[m],h,v,x,S,M,R,E,L,b;if(!_){if(b=t.grid==="auto"?0:(t.grid||[1,Yn])[1],!b){for(E=-Yn;E<(E=g[b++].getBoundingClientRect().left)&&b<m;);b<m&&b--}for(_=a[m]=[],h=l?Math.min(b,m)*u-.5:r%b,v=b===Yn?0:l?m*d/b-.5:r/b|0,E=0,L=Yn,R=0;R<m;R++)x=R%b-h,S=v-(R/b|0),_[R]=M=c?Math.abs(c==="y"?S:x):fy(x*x+S*S),M>E&&(E=M),M<L&&(L=M);r==="random"&&Cy(_),_.max=E-L,_.min=L,_.v=m=(parseFloat(t.amount)||parseFloat(t.each)*(b>m?m-1:c?c==="y"?m/b:b:Math.max(b,m/b))||0)*(r==="edges"?-1:1),_.b=m<0?s-m:s,_.u=$t(t.amount||t.each)||0,i=i&&m<0?GC(i):i}return m=(_[f]-_.min)/_.max||0,rt(_.b+(i?i(m):m)*_.v)+_.u}},bh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=rt(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(Ki(i)?0:$t(i))}},Ay=function(e,t){var i=Yt(e),r,s;return!i&&Ci(e)&&(r=i=e.radius||Yn,e.values?(e=Kn(e.values),(s=!Ki(e[0]))&&(r*=r)):e=bh(e.increment)),Hr(t,i?ft(e)?function(a){return s=e(a),Math.abs(s-a)<=r?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=Yn,u=0,d=e.length,f,p;d--;)s?(f=e[d].x-o,p=e[d].y-l,f=f*f+p*p):f=Math.abs(e[d]-o),f<c&&(c=f,u=d);return u=!r||c<=r?e[u]:a,s||u===a||Ki(a)?u:u+$t(a)}:bh(e))},Py=function(e,t,i,r){return Hr(Yt(e)?!t:i===!0?!!(i=0):!r,function(){return Yt(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},CC=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,a){return a(s)},r)}},LC=function(e,t){return function(i){return e(parseFloat(i))+(t||$t(i))}},AC=function(e,t,i){return Fy(e,t,0,1,i)},Dy=function(e,t,i){return Hr(i,function(r){return e[~~t(r)]})},PC=function n(e,t,i){var r=t-e;return Yt(e)?Dy(e,n(0,e.length),t):Hr(i,function(s){return(r+(s-e)%r)%r+e})},DC=function n(e,t,i){var r=t-e,s=r*2;return Yt(e)?Dy(e,n(0,e.length-1),t):Hr(i,function(a){return a=(s+(a-e)%s)%s||0,e+(a>r?s-a:a)})},cl=function(e){return e.replace(fC,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(hC);return Py(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},Fy=function(e,t,i,r,s){var a=t-e,o=r-i;return Hr(s,function(l){return i+((l-e)/a*o||0)})},FC=function n(e,t,i,r){var s=isNaN(e+t)?0:function(p){return(1-p)*e+p*t};if(!s){var a=Nt(e),o={},l,c,u,d,f;if(i===!0&&(r=1)&&(i=null),a)e={p:e},t={p:t};else if(Yt(e)&&!Yt(t)){for(u=[],d=e.length,f=d-2,c=1;c<d;c++)u.push(n(e[c-1],e[c]));d--,s=function(g){g*=d;var m=Math.min(f,~~g);return u[m](g-m)},i=t}else r||(e=Ba(Yt(e)?[]:{},e));if(!u){for(l in t)kp.call(o,e,l,"get",t[l]);s=function(g){return Gp(g,o)||(a?e.p:e)}}}return Hr(i,s)},Hg=function(e,t,i){var r=e.labels,s=Yn,a,o,l;for(a in r)o=r[a]-t,o<0==!!i&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},Ln=function(e,t,i){var r=e.vars,s=r[t],a=it,o=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,i&&Ur.length&&au(),o&&(it=o),u=l?s.apply(c,l):s.call(c),it=a,u},Mo=function(e){return Fr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Bt),e.progress()<1&&Ln(e,"onInterrupt"),e},pa,Ny=[],Iy=function(e){if(e)if(e=!e.name&&e.default||e,Lp()||e.headless){var t=e.name,i=ft(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:ll,render:Gp,add:kp,kill:ZC,modifier:KC,rawVars:0},a={targetTest:0,get:0,getSetter:zp,aliases:{},register:0};if(Ha(),e!==r){if(Tn[t])return;kn(r,kn(ou(e,s),a)),Ba(r.prototype,Ba(s,ou(e,a))),Tn[r.prop=t]=r,e.targetTest&&(Uc.push(r),Dp[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}vy(t,r),e.register&&e.register(yn,r,vn)}else Ny.push(e)},Ze=255,Ro={aqua:[0,Ze,Ze],lime:[0,Ze,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ze],navy:[0,0,128],white:[Ze,Ze,Ze],olive:[128,128,0],yellow:[Ze,Ze,0],orange:[Ze,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ze,0,0],pink:[Ze,192,203],cyan:[0,Ze,Ze],transparent:[Ze,Ze,Ze,0]},Qd=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Ze+.5|0},ky=function(e,t,i){var r=e?Ki(e)?[e>>16,e>>8&Ze,e&Ze]:0:Ro.black,s,a,o,l,c,u,d,f,p,g;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ro[e])r=Ro[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Ze,r&Ze,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Ze,e&Ze]}else if(e.substr(0,3)==="hsl"){if(r=g=e.match(kg),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,r.length>3&&(r[3]*=1),r[0]=Qd(l+1/3,s,a),r[1]=Qd(l,s,a),r[2]=Qd(l-1/3,s,a);else if(~e.indexOf("="))return r=e.match(py),i&&r.length<4&&(r[3]=1),r}else r=e.match(kg)||Ro.transparent;r=r.map(Number)}return t&&!g&&(s=r[0]/Ze,a=r[1]/Ze,o=r[2]/Ze,d=Math.max(s,a,o),f=Math.min(s,a,o),u=(d+f)/2,d===f?l=c=0:(p=d-f,c=u>.5?p/(2-d-f):p/(d+f),l=d===s?(a-o)/p+(a<o?6:0):d===a?(o-s)/p+2:(s-a)/p+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),i&&r.length<4&&(r[3]=1),r},Oy=function(e){var t=[],i=[],r=-1;return e.split(Cr).forEach(function(s){var a=s.match(ha)||[];t.push.apply(t,a),i.push(r+=a.length+1)}),t.c=i,t},Vg=function(e,t,i){var r="",s=(e+r).match(Cr),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!s)return e;if(s=s.map(function(f){return(f=ky(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(u=Oy(e),l=i.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Cr,"1").split(ha),d=c.length-1;o<d;o++)r+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(Cr),d=c.length-1;o<d;o++)r+=c[o]+s[o];return r+c[d]},Cr=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ro)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),NC=/hsl[a]?\(/,By=function(e){var t=e.join(" "),i;if(Cr.lastIndex=0,Cr.test(t))return i=NC.test(t),e[1]=Vg(e[1],i),e[0]=Vg(e[0],i,Oy(e[1])),!0},ul,Un=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,a=s,o=[],l,c,u,d,f,p,g=function m(_){var h=n()-r,v=_===!0,x,S,M,R;if((h>e||h<0)&&(i+=h-t),r+=h,M=r-i,x=M-a,(x>0||v)&&(R=++d.frame,f=M-d.time*1e3,d.time=M=M/1e3,a+=x+(x>=s?0:s-x),S=1),v||(l=c(m)),S)for(p=0;p<o.length;p++)o[p](M,f,R,_)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(_){return f/(1e3/(_||60))},wake:function(){_y&&(!_h&&Lp()&&(xi=_h=window,Ap=xi.document||{},In.gsap=yn,(xi.gsapVersions||(xi.gsapVersions=[])).push(yn.version),gy(su||xi.GreenSockGlobals||!xi.gsap&&xi||{}),Ny.forEach(Iy)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(_){return setTimeout(_,a-d.time*1e3+1|0)},ul=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ul=0,c=ll},lagSmoothing:function(_,h){e=_||1/0,t=Math.min(h||33,e)},fps:function(_){s=1e3/(_||240),a=d.time*1e3+s},add:function(_,h,v){var x=h?function(S,M,R,E){_(S,M,R,E),d.remove(x)}:_;return d.remove(_),o[v?"unshift":"push"](x),Ha(),x},remove:function(_,h){~(h=o.indexOf(_))&&o.splice(h,1)&&p>=h&&p--},_listeners:o},d}(),Ha=function(){return!ul&&Un.wake()},Be={},IC=/^[\d.\-M][\d.\-,\s]/,kC=/["']/g,OC=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,a=i.length,o,l,c;s<a;s++)l=i[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[r]=isNaN(c)?c.replace(kC,"").trim():+c,r=l.substr(o+1).trim();return t},BC=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},zC=function(e){var t=(e+"").split("("),i=Be[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[OC(t[1])]:BC(e).split(",").map(Sy)):Be._CE&&IC.test(e)?Be._CE("",e):i},GC=function(e){return function(t){return 1-e(1-t)}},gs=function(e,t){return e&&(ft(e)?e:Be[e]||zC(e))||t},Ps=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},a;return gn(e,function(o){Be[o]=In[o]=s,Be[a=o.toLowerCase()]=i;for(var l in s)Be[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Be[o+"."+l]=s[l]}),s},zy=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Jd=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),a=s/mh*(Math.asin(1/r)||0),o=function(u){return u===1?1:r*Math.pow(2,-10*u)*dC((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:zy(o);return s=mh/s,l.config=function(c,u){return n(e,c,u)},l},ef=function n(e,t){t===void 0&&(t=1.70158);var i=function(a){return a?--a*a*((t+1)*a+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:zy(i);return r.config=function(s){return n(e,s)},r};gn("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;Ps(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});Be.Linear.easeNone=Be.none=Be.Linear.easeIn;Ps("Elastic",Jd("in"),Jd("out"),Jd());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(o){return o<t?n*o*o:o<i?n*Math.pow(o-1.5/e,2)+.75:o<r?n*(o-=2.25/e)*o+.9375:n*Math.pow(o-2.625/e,2)+.984375};Ps("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Ps("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});Ps("Circ",function(n){return-(fy(1-n*n)-1)});Ps("Sine",function(n){return n===1?1:-uC(n*lC)+1});Ps("Back",ef("in"),ef("out"),ef());Be.SteppedEase=Be.steps=In.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,a=1-$e;return function(o){return((r*wl(0,a,o)|0)+s)*i}}};al.ease=Be["quad.out"];gn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return Fp+=n+","+n+"Params,"});var Gy=function(e,t){this.id=cC++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:yy,this.set=t?t.getSetter:zp},dl=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Ga(this,+t.duration,1,1),this.data=t.data,it&&(this._ctx=it,it.data.push(this)),ul||Un.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,Ga(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(Ha(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(zu(this,i),!s._dp||s.parent||Ey(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Si(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===$e||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),by(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+zg(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+zg(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?za(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-$e?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?lu(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-$e?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(wl(-Math.abs(this._delay),o,s),r!==!1),Bu(this),bC(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ha(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==$e,a;if(s)for(this._tTime-=$e,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=r+$e){s=!1;break}a=a._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=rt(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Si(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(_n(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?lu(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=gC);var r=Bt;return Bt=i,Ip(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Bt=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Gg(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,Gg(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(Hn(this,i),_n(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,_n(r)),this._dur||(this._zTime=-$e),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-$e:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-$e,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-$e)},e.eventCallback=function(i,r,s){var a=this.vars;return arguments.length>1?(r?(a[i]=r,s&&(a[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete a[i],this):a[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(a){var o=ft(i)?i:My,l=function(){var u=r.then;r.then=null,s&&s(),ft(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=u),a(o),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Mo(this)},n}();kn(dl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-$e,_prom:0,_ps:!1,_rts:1});var un=function(n){dy(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=_n(i.sortChildren),at&&Si(i.parent||at,Oi(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&wy(Oi(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,a){return ko(0,arguments,this),this},t.from=function(r,s,a){return ko(1,arguments,this),this},t.fromTo=function(r,s,a,o){return ko(2,arguments,this),this},t.set=function(r,s,a){return s.duration=0,s.parent=this,Io(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new yt(r,s,Hn(this,a),1),this},t.call=function(r,s,a){return Si(this,yt.delayedCall(0,r,s),a)},t.staggerTo=function(r,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new yt(r,a,Hn(this,l)),this},t.staggerFrom=function(r,s,a,o,l,c,u){return a.runBackwards=1,Io(a).immediateRender=_n(a.immediateRender),this.staggerTo(r,s,a,o,l,c,u)},t.staggerFromTo=function(r,s,a,o,l,c,u,d){return o.startAt=a,Io(o).immediateRender=_n(o.immediateRender),this.staggerTo(r,s,o,l,c,u,d)},t.render=function(r,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:rt(r),d=this._zTime<0!=r<0&&(this._initted||!c),f,p,g,m,_,h,v,x,S,M,R,E;if(this!==at&&u>l&&r>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,r+=this._time-o),f=u,S=this._start,x=this._ts,h=!x,d&&(c||(o=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(R=this._yoyo,_=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(_*100+r,s,a);if(f=rt(u%_),u===l?(m=this._repeat,f=c):(M=rt(u/_),m=~~M,m&&m===M&&(f=c,m--),f>c&&(f=c)),M=za(this._tTime,_),!o&&this._tTime&&M!==m&&this._tTime-M*_-this._dur<=0&&(M=m),R&&m&1&&(f=c-f,E=1),m!==M&&!this._lock){var L=R&&M&1,b=L===(R&&m&1);if(m<M&&(L=!L),o=L?0:u%c?c:u,this._lock=1,this.render(o||(E?0:rt(m*_)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Ln(this,"onRepeat"),this.vars.repeatRefresh&&!E&&(this.invalidate()._lock=1,M=m),o&&o!==this._time||h!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,o=L?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!E&&this.invalidate()),this._lock=0,!this._ts&&!h)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=EC(this,rt(o),rt(f)),v&&(u-=f-(f=v._start))),this._tTime=u,this._time=f,this._act=!!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&u&&c&&!s&&!M&&(Ln(this,"onStart"),this._tTime!==u))return this;if(f>=o&&r>=0)for(p=this._first;p;){if(g=p._next,(p._act||f>=p._start)&&p._ts&&v!==p){if(p.parent!==this)return this.render(r,s,a);if(p.render(p._ts>0?(f-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(f-p._start)*p._ts,s,a),f!==this._time||!this._ts&&!h){v=0,g&&(u+=this._zTime=-$e);break}}p=g}else{p=this._last;for(var w=r<0?r:f;p;){if(g=p._prev,(p._act||w<=p._end)&&p._ts&&v!==p){if(p.parent!==this)return this.render(r,s,a);if(p.render(p._ts>0?(w-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(w-p._start)*p._ts,s,a||Bt&&Ip(p)),f!==this._time||!this._ts&&!h){v=0,g&&(u+=this._zTime=w?-$e:$e);break}}p=g}}if(v&&!s&&(this.pause(),v.render(f>=o?0:-$e)._zTime=f>=o?1:-1,this._ts))return this._start=S,Bu(this),this.render(r,s,a);this._onUpdate&&!s&&Ln(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(S===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Fr(this,1),!s&&!(r<0&&!o)&&(u||o||!l)&&(Ln(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var a=this;if(Ki(s)||(s=Hn(this,s,r)),!(r instanceof dl)){if(Yt(r))return r.forEach(function(o){return a.add(o,s)}),this;if(Nt(r))return this.addLabel(r,s);if(ft(r))r=yt.delayedCall(0,r);else return this}return this!==r?Si(this,r,s):this},t.getChildren=function(r,s,a,o){r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-Yn);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof yt?s&&l.push(c):(a&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===r)return s[a]},t.remove=function(r){return Nt(r)?this.removeLabel(r):ft(r)?this.killTweensOf(r):(r.parent===this&&Ou(this,r),r===this._recent&&(this._recent=this._last),_s(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=rt(Un.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Hn(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,a){var o=yt.delayedCall(0,s||ll,a);return o.data="isPause",this._hasPause=1,Si(this,o,Hn(this,r))},t.removePause=function(r){var s=this._first;for(r=Hn(this,r);s;)s._start===r&&s.data==="isPause"&&Fr(s),s=s._next},t.killTweensOf=function(r,s,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)mr!==o[l]&&o[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var a=[],o=Kn(r),l=this._first,c=Ki(s),u;l;)l instanceof yt?vC(l._targets,o)&&(c?(!mr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(r,s){s=s||{};var a=this,o=Hn(a,r),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,p,g=yt.to(a,kn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||$e,onStart:function(){if(a.pause(),!p){var _=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==_&&Ga(g,_,0,1).render(g._time,!0,!0),p=1}u&&u.apply(g,d||[])}},s));return f?g.render(0):g},t.tweenFromTo=function(r,s,a){return this.tweenTo(s,kn({startAt:{time:Hn(this,r)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Hg(this,Hn(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Hg(this,Hn(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+$e)},t.shiftChildren=function(r,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(r=rt(r);o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=r);return _s(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),_s(this)},t.totalDuration=function(r){var s=0,a=this,o=a._last,l=Yn,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Si(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=rt(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;Ga(a,a===at&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(r){if(at._ts&&(by(at,lu(r,at)),xy=Un.frame),Un.frame>=Og){Og+=Fn.autoSleep||120;var s=at._first;if((!s||!s._ts)&&Fn.autoSleep&&Un._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Un.sleep()}}},e}(dl);kn(un.prototype,{_lock:0,_hasPause:0,_forcing:0});var HC=function(e,t,i,r,s,a,o){var l=new vn(this._pt,e,t,0,1,Xy,null,s),c=0,u=0,d,f,p,g,m,_,h,v;for(l.b=i,l.e=r,i+="",r+="",(h=~r.indexOf("random("))&&(r=cl(r)),a&&(v=[i,r],a(v,e,t),i=v[0],r=v[1]),f=i.match(Kd)||[];d=Kd.exec(r);)g=d[0],m=r.substring(c,d.index),p?p=(p+1)%5:m.substr(-5)==="rgba("&&(p=1),g!==f[u++]&&(_=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:m||u===1?m:",",s:_,c:g.charAt(1)==="="?Ra(_,g)-_:parseFloat(g)-_,m:p&&p<4?Math.round:0},c=Kd.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=o,(my.test(r)||h)&&(l.e=0),this._pt=l,l},kp=function(e,t,i,r,s,a,o,l,c,u){ft(r)&&(r=r(s||0,e,a));var d=e[t],f=i!=="get"?i:ft(d)?c?e[t.indexOf("set")||!ft(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,p=ft(d)?c?$C:Wy:Bp,g;if(Nt(r)&&(~r.indexOf("random(")&&(r=cl(r)),r.charAt(1)==="="&&(g=Ra(f,r)+($t(f)||0),(g||g===0)&&(r=g))),!u||f!==r||Sh)return!isNaN(f*r)&&r!==""?(g=new vn(this._pt,e,t,+f||0,r-(f||0),typeof d=="boolean"?YC:jy,0,p),c&&(g.fp=c),o&&g.modifier(o,this,e),this._pt=g):(!d&&!(t in e)&&Pp(t,r),HC.call(this,e,t,f,r,p,l||Fn.stringFilter,c))},VC=function(e,t,i,r,s){if(ft(e)&&(e=Oo(e,s,t,i,r)),!Ci(e)||e.style&&e.nodeType||Yt(e)||hy(e))return Nt(e)?Oo(e,s,t,i,r):e;var a={},o;for(o in e)a[o]=Oo(e[o],s,t,i,r);return a},Hy=function(e,t,i,r,s,a){var o,l,c,u;if(Tn[e]&&(o=new Tn[e]).init(s,o.rawVars?t[e]:VC(t[e],r,s,a,i),i,r,a)!==!1&&(i._pt=l=new vn(i._pt,s,e,0,1,o.render,o,0,o.priority),i!==pa))for(c=i._ptLookup[i._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},mr,Sh,Op=function n(e,t,i){var r=e.vars,s=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,d=r.yoyoEase,f=r.keyframes,p=r.autoRevert,g=e._dur,m=e._startAt,_=e._targets,h=e.parent,v=h&&h.data==="nested"?h.vars.targets:_,x=e._overwrite==="auto"&&!Up,S=e.timeline,M=r.easeReverse||d,R,E,L,b,w,$,j,N,B,k,K,X,P;if(S&&(!f||!s)&&(s="none"),e._ease=gs(s,al.ease),e._rEase=M&&(gs(M)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||f&&!r.stagger){if(N=_[0]?ms(_[0]).harness:0,X=N&&r[N.prop],R=ou(r,Dp),m&&(m._zTime<0&&m.progress(1),t<0&&u&&o&&!p?m.render(-1,!0):m.revert(u&&g?Tc:_C),m._lazy=0),a){if(Fr(e._startAt=yt.set(_,kn({data:"isStart",overwrite:!1,parent:h,immediateRender:!0,lazy:!m&&_n(l),startAt:null,delay:0,onUpdate:c&&function(){return Ln(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Bt||!o&&!p)&&e._startAt.revert(Tc),o&&g&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&g&&!m){if(t&&(o=!1),L=kn({overwrite:!1,data:"isFromStart",lazy:o&&!m&&_n(l),immediateRender:o,stagger:0,parent:h},R),X&&(L[N.prop]=X),Fr(e._startAt=yt.set(_,L)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Bt?e._startAt.revert(Tc):e._startAt.render(-1,!0)),e._zTime=t,!o)n(e._startAt,$e,$e);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&_n(l)||l&&!g,E=0;E<_.length;E++){if(w=_[E],j=w._gsap||Np(_)[E]._gsap,e._ptLookup[E]=k={},gh[j.id]&&Ur.length&&au(),K=v===_?E:v.indexOf(w),N&&(B=new N).init(w,X||R,e,K,v)!==!1&&(e._pt=b=new vn(e._pt,w,B.name,0,1,B.render,B,0,B.priority),B._props.forEach(function(W){k[W]=b}),B.priority&&($=1)),!N||X)for(L in R)Tn[L]&&(B=Hy(L,R,e,K,w,v))?B.priority&&($=1):k[L]=b=kp.call(e,w,L,"get",R[L],K,v,0,r.stringFilter);e._op&&e._op[E]&&e.kill(w,e._op[E]),x&&e._pt&&(mr=e,at.killTweensOf(w,k,e.globalTime(t)),P=!e.parent,mr=0),e._pt&&l&&(gh[j.id]=1)}$&&$y(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!P,f&&t<=0&&S.render(Yn,!0,!0)},WC=function(e,t,i,r,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,f,p;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,p=e._targets.length;p--;){if(u=f[p][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Sh=1,e.vars[t]="+=0",Op(e,o),Sh=0,l?ol(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(p=c.length;p--;)d=c[p],u=d._pt||d,u.s=(r||r===0)&&!s?r:u.s+(r||0)+a*u.c,u.c=i-u.s,d.e&&(d.e=_t(i)+$t(d.e)),d.b&&(d.b=u.s+$t(d.b))},jC=function(e,t){var i=e[0]?ms(e[0]).harness:0,r=i&&i.aliases,s,a,o,l;if(!r)return t;s=Ba({},t);for(a in r)if(a in s)for(l=r[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},XC=function(e,t,i,r){var s=t.ease||r||"power1.inOut",a,o;if(Yt(t))o=i[e]||(i[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},Oo=function(e,t,i,r,s){return ft(e)?e.call(t,i,r,s):Nt(e)&&~e.indexOf("random(")?cl(e):e},uu=Fp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Vy={};gn(uu+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return Vy[n]=1});uu=uu.split(",");var yt=function(n){dy(e,n);function e(i,r,s,a){var o;typeof r=="number"&&(s.duration=r,r=s,s=null),o=n.call(this,a?r:Io(r))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,p=l.overwrite,g=l.keyframes,m=l.defaults,_=l.scrollTrigger,h=r.parent||at,v=(Yt(i)||hy(i)?Ki(i[0]):"length"in r)?[i]:Kn(i),x,S,M,R,E,L,b,w;if(o._targets=v.length?Np(v):ol("GSAP target "+i+" not found. https://gsap.com",!Fn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=p,g||f||fc(c)||fc(u)){r=o.vars;var $=r.easeReverse||r.yoyoEase;if(x=o.timeline=new un({data:"nested",defaults:m||{},targets:h&&h.data==="nested"?h.vars.targets:v}),x.kill(),x.parent=x._dp=Oi(o),x._start=0,f||fc(c)||fc(u)){if(R=v.length,b=f&&Ly(f),Ci(f))for(E in f)~uu.indexOf(E)&&(w||(w={}),w[E]=f[E]);for(S=0;S<R;S++)M=ou(r,Vy),M.stagger=0,$&&(M.easeReverse=$),w&&Ba(M,w),L=v[S],M.duration=+Oo(c,Oi(o),S,L,v),M.delay=(+Oo(u,Oi(o),S,L,v)||0)-o._delay,!f&&R===1&&M.delay&&(o._delay=u=M.delay,o._start+=u,M.delay=0),x.to(L,M,b?b(S,L,v):0),x._ease=Be.none;x.duration()?c=u=0:o.timeline=0}else if(g){Io(kn(x.vars.defaults,{ease:"none"})),x._ease=gs(g.ease||r.ease||"none");var j=0,N,B,k;if(Yt(g))g.forEach(function(K){return x.to(v,K,">")}),x.duration();else{M={};for(E in g)E==="ease"||E==="easeEach"||XC(E,g[E],M,g.easeEach);for(E in M)for(N=M[E].sort(function(K,X){return K.t-X.t}),j=0,S=0;S<N.length;S++)B=N[S],k={ease:B.e,duration:(B.t-(S?N[S-1].t:0))/100*c},k[E]=B.v,x.to(v,k,j),j+=k.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||o.duration(c=x.duration())}else o.timeline=0;return p===!0&&!Up&&(mr=Oi(o),at.killTweensOf(v),mr=0),Si(h,Oi(o),s),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(d||!c&&!g&&o._start===rt(h._time)&&_n(d)&&SC(Oi(o))&&h.data!=="nested")&&(o._tTime=-$e,o.render(Math.max(0,-u)||0)),_&&wy(Oi(o),_),o}var t=e.prototype;return t.render=function(r,s,a){var o=this._time,l=this._tDur,c=this._dur,u=r<0,d=r>l-$e&&!u?l:r<$e?0:r,f,p,g,m,_,h,v,x;if(!c)RC(this,r,s,a);else if(d!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,x=this.timeline,this._repeat){if(m=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(m*100+r,s,a);if(f=rt(d%m),d===l?(g=this._repeat,f=c):(_=rt(d/m),g=~~_,g&&g===_?(f=c,g--):f>c&&(f=c)),h=this._yoyo&&g&1,h&&(f=c-f),_=za(this._tTime,m),f===o&&!a&&this._initted&&g===_)return this._tTime=d,this;g!==_&&this.vars.repeatRefresh&&!h&&!this._lock&&f!==m&&this._initted&&(this._lock=a=1,this.render(rt(m*g),!0).invalidate()._lock=0)}if(!this._initted){if(Ty(this,u?r:f,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==_))return this;if(c!==this._dur)return this.render(r,s,a)}if(this._rEase){var S=f<o;if(S!==this._inv){var M=S?o:c-o;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=M?(S?-1:1)/M:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!_&&(Ln(this,"onStart"),this._tTime!==d))return this;for(p=this._pt;p;)p.r(v,p.d),p=p._next;x&&x.render(r<0?r:x._dur*x._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&vh(this,r,s,a),Ln(this,"onUpdate")),this._repeat&&g!==_&&this.vars.onRepeat&&!s&&this.parent&&Ln(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&vh(this,r,!0,!0),(r||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Fr(this,1),!s&&!(u&&!o)&&(d||o||h)&&(Ln(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,a,o,l){ul||Un.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Op(this,c),u=this._ease(c/this._dur),WC(this,r,s,a,o,u,c,l)?this.resetTo(r,s,a,o,1):(zu(this,0),this.parent||Ry(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Mo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Bt),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,mr&&mr.vars.overwrite!==!0)._first||Mo(this),this.parent&&a!==this.timeline.totalDuration()&&Ga(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?Kn(r):o,c=this._ptLookup,u=this._pt,d,f,p,g,m,_,h;if((!s||s==="all")&&yC(o,l))return s==="all"&&(this._pt=0),Mo(this);for(d=this._op=this._op||[],s!=="all"&&(Nt(s)&&(m={},gn(s,function(v){return m[v]=1}),s=m),s=jC(o,s)),h=o.length;h--;)if(~l.indexOf(o[h])){f=c[h],s==="all"?(d[h]=s,g=f,p={}):(p=d[h]=d[h]||{},g=s);for(m in g)_=f&&f[m],_&&((!("kill"in _.d)||_.d.kill(m)===!0)&&Ou(this,_,"_pt"),delete f[m]),p!=="all"&&(p[m]=1)}return this._initted&&!this._pt&&u&&Mo(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return ko(1,arguments)},e.delayedCall=function(r,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(r,s,a){return ko(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,a){return at.killTweensOf(r,s,a)},e}(dl);kn(yt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});gn("staggerTo,staggerFrom,staggerFromTo",function(n){yt[n]=function(){var e=new un,t=xh.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var Bp=function(e,t,i){return e[t]=i},Wy=function(e,t,i){return e[t](i)},$C=function(e,t,i,r){return e[t](r.fp,i)},qC=function(e,t,i){return e.setAttribute(t,i)},zp=function(e,t){return ft(e[t])?Wy:Cp(e[t])&&e.setAttribute?qC:Bp},jy=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},YC=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Xy=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},Gp=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},KC=function(e,t,i,r){for(var s=this._pt,a;s;)a=s._next,s.p===r&&s.modifier(e,t,i),s=a},ZC=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Ou(this,t,"_pt"):t.dep||(i=1),t=r;return!i},QC=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},$y=function(e){for(var t=e._pt,i,r,s,a;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:a=t,t=i}e._pt=s},vn=function(){function n(t,i,r,s,a,o,l,c,u){this.t=i,this.s=s,this.c=a,this.p=r,this.r=o||jy,this.d=l||this,this.set=c||Bp,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=QC,this.m=i,this.mt=s,this.tween=r},n}();gn(Fp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return Dp[n]=1});In.TweenMax=In.TweenLite=yt;In.TimelineLite=In.TimelineMax=un;at=new un({sortChildren:!1,defaults:al,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Fn.stringFilter=By;var vs=[],Cc={},JC=[],Wg=0,eL=0,tf=function(e){return(Cc[e]||JC).map(function(t){return t()})},fl=function(){var e=Date.now(),t=[];e-Wg>2&&(tf("matchMediaInit"),vs.forEach(function(i){var r=i.queries,s=i.conditions,a,o,l,c;for(o in r)a=xi.matchMedia(r[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(i.revert(),l&&t.push(i))}),tf("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),Wg=e,tf("matchMedia"))},qy=function(){function n(t,i){this.selector=i&&yh(i),this.data=[],this._r=[],this.isReverted=!1,this.id=eL++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){ft(i)&&(s=r,r=i,i=ft);var a=this,o=function(){var c=it,u=a.selector,d;return c&&c!==a&&c.data.push(a),s&&(a.selector=yh(s)),it=a,d=r.apply(a,arguments),ft(d)&&a._r.push(d),it=c,a.selector=u,a.isReverted=!1,d};return a.last=o,i===ft?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},e.ignore=function(i){var r=it;it=null,i(this),it=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof yt&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof un?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof yt)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0}():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r){for(var a=vs.length;a--;)vs[a].id===this.id&&vs.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(fl):o.removeEventListener("change",fl)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n}(),tL=function(){function n(t){this.contexts=[],this.scope=t,it&&it.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){Ci(i)||(i={matches:i});var a=new qy(0,s||this.scope),o=a.conditions={},l,c,u;it&&!a.selector&&(a.selector=it.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=i;for(c in i)c==="all"?u=1:(l=xi.matchMedia(i[c]),l&&(vs.indexOf(a)<0&&vs.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(fl):l.addEventListener("change",fl),(a._mqs||(a._mqs=[])).push(l)));return u&&r(a,function(d){return a.add(null,d)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),du={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return Iy(r)})},timeline:function(e){return new un(e)},getTweensOf:function(e,t){return at.getTweensOf(e,t)},getProperty:function(e,t,i,r){Nt(e)&&(e=Kn(e)[0]);var s=ms(e||{}).get,a=i?My:Sy;return i==="native"&&(i=""),e&&(t?a((Tn[t]&&Tn[t].get||s)(e,t,i,r)):function(o,l,c){return a((Tn[o]&&Tn[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,i){if(e=Kn(e),e.length>1){var r=e.map(function(u){return yn.quickSetter(u,t,i)}),s=r.length;return function(u){for(var d=s;d--;)r[d](u)}}e=e[0]||{};var a=Tn[t],o=ms(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;pa._pt=0,d.init(e,i?u+i:u,pa,0,[e]),d.render(1,d),pa._pt&&Gp(1,pa)}:o.set(e,l);return a?c:function(u){return c(e,l,i?u+i:u,o,1)}},quickTo:function(e,t,i){var r,s=yn.to(e,kn((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return at.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=gs(e.ease,al.ease)),Bg(al,e||{})},config:function(e){return Bg(Fn,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,a=e.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!Tn[o]&&!In[o]&&ol(t+" effect requires "+o+" plugin.")}),Zd[t]=function(o,l,c){return i(Kn(o),kn(l||{},s),c)},a&&(un.prototype[t]=function(o,l,c){return this.add(Zd[t](o,Ci(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Be[e]=gs(t)},parseEase:function(e,t){return arguments.length?gs(e,t):Be},getById:function(e){return at.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new un(e),r,s;for(i.smoothChildTiming=_n(e.smoothChildTiming),at.remove(i),i._dp=0,i._time=i._tTime=at._time,r=at._first;r;)s=r._next,(t||!(!r._dur&&r instanceof yt&&r.vars.onComplete===r._targets[0]))&&Si(i,r,r._start-r._delay),r=s;return Si(at,i,0),i},context:function(e,t){return e?new qy(e,t):it},matchMedia:function(e){return new tL(e)},matchMediaRefresh:function(){return vs.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||fl()},addEventListener:function(e,t){var i=Cc[e]||(Cc[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Cc[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:PC,wrapYoyo:DC,distribute:Ly,random:Py,snap:Ay,normalize:AC,getUnit:$t,clamp:TC,splitColor:ky,toArray:Kn,selector:yh,mapRange:Fy,pipe:CC,unitize:LC,interpolate:FC,shuffle:Cy},install:gy,effects:Zd,ticker:Un,updateRoot:un.updateRoot,plugins:Tn,globalTimeline:at,core:{PropTween:vn,globals:vy,Tween:yt,Timeline:un,Animation:dl,getCache:ms,_removeLinkedListItem:Ou,reverting:function(){return Bt},context:function(e){return e&&it&&(it.data.push(e),e._ctx=it),it},suppressOverwrites:function(e){return Up=e}}};gn("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return du[n]=yt[n]});Un.add(un.updateRoot);pa=du.to({},{duration:0});var nL=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},iL=function(e,t){var i=e._targets,r,s,a;for(r in t)for(s=i.length;s--;)a=e._ptLookup[s][r],a&&(a=a.d)&&(a._pt&&(a=nL(a,r)),a&&a.modifier&&a.modifier(t[r],e,i[s],r))},nf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,a){a._onInit=function(o){var l,c;if(Nt(s)&&(l={},gn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}iL(o,s)}}}},yn=du.registerPlugin({name:"attr",init:function(e,t,i,r,s){var a,o,l;this.tween=i;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],r,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var i=t._pt;i;)Bt?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},nf("roundProps",bh),nf("modifiers"),nf("snap",Ay))||du;yt.version=un.version=yn.version="3.15.1";_y=1;Lp()&&Ha();Be.Power0;Be.Power1;Be.Power2;Be.Power3;Be.Power4;Be.Linear;Be.Quad;Be.Cubic;Be.Quart;Be.Quint;Be.Strong;Be.Elastic;Be.Back;Be.SteppedEase;Be.Bounce;Be.Sine;Be.Expo;Be.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var jg,_r,Ea,Hp,ls,Xg,Vp,rL=function(){return typeof window<"u"},Zi={},ts=180/Math.PI,wa=Math.PI/180,Ks=Math.atan2,$g=1e8,Wp=/([A-Z])/g,sL=/(left|right|width|margin|padding|x)/i,aL=/[\s,\(]\S/,Ri={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Mh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},oL=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},lL=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},cL=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},uL=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},Yy=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Ky=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},dL=function(e,t,i){return e.style[t]=i},fL=function(e,t,i){return e.style.setProperty(t,i)},hL=function(e,t,i){return e._gsap[t]=i},pL=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},mL=function(e,t,i,r,s){var a=e._gsap;a.scaleX=a.scaleY=i,a.renderTransform(s,a)},_L=function(e,t,i,r,s){var a=e._gsap;a[t]=i,a.renderTransform(s,a)},ot="transform",xn=ot+"Origin",gL=function n(e,t){var i=this,r=this.target,s=r.style,a=r._gsap;if(e in Zi&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Ri[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return i.tfm[o]=zi(r,o)}):this.tfm[e]=a.x?a[e]:zi(r,e),e===xn&&(this.tfm.zOrigin=a.zOrigin);else return Ri.transform.split(",").forEach(function(o){return n.call(i,o,t)});if(this.props.indexOf(ot)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(xn,t,"")),e=ot}(s||t)&&this.props.push(e,t,s[e])},Zy=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},vL=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Wp,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Vp(),(!s||!s.isStart)&&!i[ot]&&(Zy(i),r.zOrigin&&i[xn]&&(i[xn]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Qy=function(e,t){var i={target:e,props:[],revert:vL,save:gL};return e._gsap||yn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},Jy,Rh=function(e,t){var i=_r.createElementNS?_r.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):_r.createElement(e);return i&&i.style?i:_r.createElement(e)},An=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(Wp,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,Va(t)||t,1)||""},qg="O,Moz,ms,Ms,Webkit".split(","),Va=function(e,t,i){var r=t||ls,s=r.style,a=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(qg[a]+e in s););return a<0?null:(a===3?"ms":a>=0?qg[a]:"")+e},Eh=function(){rL()&&window.document&&(jg=window,_r=jg.document,Ea=_r.documentElement,ls=Rh("div")||{style:{}},Rh("div"),ot=Va(ot),xn=ot+"Origin",ls.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Jy=!!Va("perspective"),Vp=yn.core.reverting,Hp=1)},Yg=function(e){var t=e.ownerSVGElement,i=Rh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),Ea.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),Ea.removeChild(i),s},Kg=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},eb=function(e){var t,i;try{t=e.getBBox()}catch{t=Yg(e),i=1}return t&&(t.width||t.height)||i||(t=Yg(e)),t&&!t.width&&!t.x&&!t.y?{x:+Kg(e,["x","cx","x1"])||0,y:+Kg(e,["y","cy","y1"])||0,width:0,height:0}:t},tb=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&eb(e))},Nr=function(e,t){if(t){var i=e.style,r;t in Zi&&t!==xn&&(t=ot),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(Wp,"-$1").toLowerCase())):i.removeAttribute(t)}},gr=function(e,t,i,r,s,a){var o=new vn(e._pt,t,i,0,1,a?Ky:Yy);return e._pt=o,o.b=r,o.e=s,e._props.push(i),o},Zg={deg:1,rad:1,turn:1},xL={grid:1,flex:1},Ir=function n(e,t,i,r){var s=parseFloat(i)||0,a=(i+"").trim().substr((s+"").length)||"px",o=ls.style,l=sL.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=r==="px",p=r==="%",g,m,_,h;if(r===a||!s||Zg[r]||Zg[a])return s;if(a!=="px"&&!f&&(s=n(e,t,i,"px")),h=e.getCTM&&tb(e),(p||a==="%")&&(Zi[t]||~t.indexOf("adius")))return g=h?e.getBBox()[l?"width":"height"]:e[u],_t(p?s/g*d:s/100*g);if(o[l?"width":"height"]=d+(f?a:r),m=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,h&&(m=(e.ownerSVGElement||{}).parentNode),(!m||m===_r||!m.appendChild)&&(m=_r.body),_=m._gsap,_&&p&&_.width&&l&&_.time===Un.time&&!_.uncache)return _t(s/_.width*d);if(p&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=d+r,g=e[u],v?e.style[t]=v:Nr(e,t)}else(p||a==="%")&&!xL[An(m,"display")]&&(o.position=An(e,"position")),m===e&&(o.position="static"),m.appendChild(ls),g=ls[u],m.removeChild(ls),o.position="absolute";return l&&p&&(_=ms(m),_.time=Un.time,_.width=m[u]),_t(f?g*s/d:g&&s?d/g*s:0)},zi=function(e,t,i,r){var s;return Hp||Eh(),t in Ri&&t!=="transform"&&(t=Ri[t],~t.indexOf(",")&&(t=t.split(",")[0])),Zi[t]&&t!=="transform"?(s=pl(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:hu(An(e,xn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=fu[t]&&fu[t](e,t,i)||An(e,t)||yy(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?Ir(e,t,s,i)+i:s},yL=function(e,t,i,r){if(!i||i==="none"){var s=Va(t,e,1),a=s&&An(e,s,1);a&&a!==i?(t=s,i=a):t==="borderColor"&&(i=An(e,"borderTopColor"))}var o=new vn(this._pt,e.style,t,0,1,Xy),l=0,c=0,u,d,f,p,g,m,_,h,v,x,S,M;if(o.b=i,o.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=An(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(m=e.style[t],e.style[t]=r,r=An(e,t)||r,m?e.style[t]=m:Nr(e,t)),u=[i,r],By(u),i=u[0],r=u[1],f=i.match(ha)||[],M=r.match(ha)||[],M.length){for(;d=ha.exec(r);)_=d[0],v=r.substring(l,d.index),g?g=(g+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(g=1),_!==(m=f[c++]||"")&&(p=parseFloat(m)||0,S=m.substr((p+"").length),_.charAt(1)==="="&&(_=Ra(p,_)+S),h=parseFloat(_),x=_.substr((h+"").length),l=ha.lastIndex-x.length,x||(x=x||Fn.units[t]||S,l===r.length&&(r+=x,o.e+=x)),S!==x&&(p=Ir(e,t,m,x)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:p,c:h-p,m:g&&g<4||t==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=t==="display"&&r==="none"?Ky:Yy;return my.test(r)&&(o.e=0),this._pt=o,o},Qg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},bL=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=Qg[i]||i,t[1]=Qg[r]||r,t.join(" ")},SL=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,a=i._gsap,o,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Zi[o]&&(l=1,o=o==="transformOrigin"?xn:ot),Nr(i,o);l&&(Nr(i,ot),a&&(a.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",pl(i,1),a.uncache=1,Zy(r)))}},fu={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var a=e._pt=new vn(e._pt,t,i,0,0,SL);return a.u=r,a.pr=-10,a.tween=s,e._props.push(i),1}}},hl=[1,0,0,1,0,0],nb={},ib=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Jg=function(e){var t=An(e,ot);return ib(t)?hl:t.substr(7).match(py).map(_t)},jp=function(e,t){var i=e._gsap||ms(e),r=e.style,s=Jg(e),a,o,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?hl:s):(s===hl&&!e.offsetParent&&e!==Ea&&!i.svg&&(l=r.display,r.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Ea.appendChild(e)),s=Jg(e),l?r.display=l:Nr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Ea.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},wh=function(e,t,i,r,s,a){var o=e._gsap,l=s||jp(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,f=o.yOffset||0,p=l[0],g=l[1],m=l[2],_=l[3],h=l[4],v=l[5],x=t.split(" "),S=parseFloat(x[0])||0,M=parseFloat(x[1])||0,R,E,L,b;i?l!==hl&&(E=p*_-g*m)&&(L=S*(_/E)+M*(-m/E)+(m*v-_*h)/E,b=S*(-g/E)+M*(p/E)-(p*v-g*h)/E,S=L,M=b):(R=eb(e),S=R.x+(~x[0].indexOf("%")?S/100*R.width:S),M=R.y+(~(x[1]||x[0]).indexOf("%")?M/100*R.height:M)),r||r!==!1&&o.smooth?(h=S-c,v=M-u,o.xOffset=d+(h*p+v*m)-h,o.yOffset=f+(h*g+v*_)-v):o.xOffset=o.yOffset=0,o.xOrigin=S,o.yOrigin=M,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!i,e.style[xn]="0px 0px",a&&(gr(a,o,"xOrigin",c,S),gr(a,o,"yOrigin",u,M),gr(a,o,"xOffset",d,o.xOffset),gr(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",S+" "+M)},pl=function(e,t){var i=e._gsap||new Gy(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=An(e,xn)||"0",u,d,f,p,g,m,_,h,v,x,S,M,R,E,L,b,w,$,j,N,B,k,K,X,P,W,H,oe,G,F,A,Y;return u=d=f=m=_=h=v=x=S=0,p=g=1,i.svg=!!(e.getCTM&&tb(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[ot]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[ot]!=="none"?l[ot]:"")),r.scale=r.rotate=r.translate="none"),E=jp(e,i.svg),i.svg&&(i.uncache?(P=e.getBBox(),c=i.xOrigin-P.x+"px "+(i.yOrigin-P.y)+"px",X=""):X=!t&&e.getAttribute("data-svg-origin"),wh(e,X||c,!!X||i.originIsAbsolute,i.smooth!==!1,E)),M=i.xOrigin||0,R=i.yOrigin||0,E!==hl&&($=E[0],j=E[1],N=E[2],B=E[3],u=k=E[4],d=K=E[5],E.length===6?(p=Math.sqrt($*$+j*j),g=Math.sqrt(B*B+N*N),m=$||j?Ks(j,$)*ts:0,v=N||B?Ks(N,B)*ts+m:0,v&&(g*=Math.abs(Math.cos(v*wa))),i.svg&&(u-=M-(M*$+R*N),d-=R-(M*j+R*B))):(Y=E[6],F=E[7],H=E[8],oe=E[9],G=E[10],A=E[11],u=E[12],d=E[13],f=E[14],L=Ks(Y,G),_=L*ts,L&&(b=Math.cos(-L),w=Math.sin(-L),X=k*b+H*w,P=K*b+oe*w,W=Y*b+G*w,H=k*-w+H*b,oe=K*-w+oe*b,G=Y*-w+G*b,A=F*-w+A*b,k=X,K=P,Y=W),L=Ks(-N,G),h=L*ts,L&&(b=Math.cos(-L),w=Math.sin(-L),X=$*b-H*w,P=j*b-oe*w,W=N*b-G*w,A=B*w+A*b,$=X,j=P,N=W),L=Ks(j,$),m=L*ts,L&&(b=Math.cos(L),w=Math.sin(L),X=$*b+j*w,P=k*b+K*w,j=j*b-$*w,K=K*b-k*w,$=X,k=P),_&&Math.abs(_)+Math.abs(m)>359.9&&(_=m=0,h=180-h),p=_t(Math.sqrt($*$+j*j+N*N)),g=_t(Math.sqrt(K*K+Y*Y)),L=Ks(k,K),v=Math.abs(L)>2e-4?L*ts:0,S=A?1/(A<0?-A:A):0),i.svg&&(X=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!ib(An(e,ot)),X&&e.setAttribute("transform",X))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(p*=-1,v+=m<=0?180:-180,m+=m<=0?180:-180):(g*=-1,v+=v<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+a,i.y=d-((i.yPercent=d&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+a,i.z=f+a,i.scaleX=_t(p),i.scaleY=_t(g),i.rotation=_t(m)+o,i.rotationX=_t(_)+o,i.rotationY=_t(h)+o,i.skewX=v+o,i.skewY=x+o,i.transformPerspective=S+a,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(r[xn]=hu(c)),i.xOffset=i.yOffset=0,i.force3D=Fn.force3D,i.renderTransform=i.svg?RL:Jy?rb:ML,i.uncache=0,i},hu=function(e){return(e=e.split(" "))[0]+" "+e[1]},rf=function(e,t,i){var r=$t(t);return _t(parseFloat(t)+parseFloat(Ir(e,"x",i+"px",r)))+r},ML=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,rb(e,t)},Yr="0deg",po="0px",Kr=") ",rb=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.z,c=i.rotation,u=i.rotationY,d=i.rotationX,f=i.skewX,p=i.skewY,g=i.scaleX,m=i.scaleY,_=i.transformPerspective,h=i.force3D,v=i.target,x=i.zOrigin,S="",M=h==="auto"&&e&&e!==1||h===!0;if(x&&(d!==Yr||u!==Yr)){var R=parseFloat(u)*wa,E=Math.sin(R),L=Math.cos(R),b;R=parseFloat(d)*wa,b=Math.cos(R),a=rf(v,a,E*b*-x),o=rf(v,o,-Math.sin(R)*-x),l=rf(v,l,L*b*-x+x)}_!==po&&(S+="perspective("+_+Kr),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(M||a!==po||o!==po||l!==po)&&(S+=l!==po||M?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Kr),c!==Yr&&(S+="rotate("+c+Kr),u!==Yr&&(S+="rotateY("+u+Kr),d!==Yr&&(S+="rotateX("+d+Kr),(f!==Yr||p!==Yr)&&(S+="skew("+f+", "+p+Kr),(g!==1||m!==1)&&(S+="scale("+g+", "+m+Kr),v.style[ot]=S||"translate(0, 0)"},RL=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.rotation,c=i.skewX,u=i.skewY,d=i.scaleX,f=i.scaleY,p=i.target,g=i.xOrigin,m=i.yOrigin,_=i.xOffset,h=i.yOffset,v=i.forceCSS,x=parseFloat(a),S=parseFloat(o),M,R,E,L,b;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=wa,c*=wa,M=Math.cos(l)*d,R=Math.sin(l)*d,E=Math.sin(l-c)*-f,L=Math.cos(l-c)*f,c&&(u*=wa,b=Math.tan(c-u),b=Math.sqrt(1+b*b),E*=b,L*=b,u&&(b=Math.tan(u),b=Math.sqrt(1+b*b),M*=b,R*=b)),M=_t(M),R=_t(R),E=_t(E),L=_t(L)):(M=d,L=f,R=E=0),(x&&!~(a+"").indexOf("px")||S&&!~(o+"").indexOf("px"))&&(x=Ir(p,"x",a,"px"),S=Ir(p,"y",o,"px")),(g||m||_||h)&&(x=_t(x+g-(g*M+m*E)+_),S=_t(S+m-(g*R+m*L)+h)),(r||s)&&(b=p.getBBox(),x=_t(x+r/100*b.width),S=_t(S+s/100*b.height)),b="matrix("+M+","+R+","+E+","+L+","+x+","+S+")",p.setAttribute("transform",b),v&&(p.style[ot]=b)},EL=function(e,t,i,r,s){var a=360,o=Nt(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?ts:1),c=l-r,u=r+c+"deg",d,f;return o&&(d=s.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*$g)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*$g)%a-~~(c/a)*a)),e._pt=f=new vn(e._pt,t,i,r,c,oL),f.e=u,f.u="deg",e._props.push(i),f},ev=function(e,t){for(var i in t)e[i]=t[i];return e},wL=function(e,t,i){var r=ev({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,c,u,d,f,p,g;r.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),a[ot]=t,o=pl(i,1),Nr(i,ot),i.setAttribute("transform",c)):(c=getComputedStyle(i)[ot],a[ot]=t,o=pl(i,1),a[ot]=c);for(l in Zi)c=r[l],u=o[l],c!==u&&s.indexOf(l)<0&&(p=$t(c),g=$t(u),d=p!==g?Ir(i,l,c,g):parseFloat(c),f=parseFloat(u),e._pt=new vn(e._pt,o,l,d,f-d,Mh),e._pt.u=g||0,e._props.push(l));ev(o,r)};gn("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",a=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(o){return e<2?n+o:"border"+o+n});fu[e>1?"border"+n:n]=function(o,l,c,u,d){var f,p;if(arguments.length<4)return f=a.map(function(g){return zi(o,g,c)}),p=f.join(" "),p.split(f[0]).length===5?f[0]:p;f=(u+"").split(" "),p={},a.forEach(function(g,m){return p[g]=f[m]=f[m]||f[(m-1)/2|0]}),o.init(l,p,d)}});var sb={name:"css",register:Eh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var a=this._props,o=e.style,l=i.vars.startAt,c,u,d,f,p,g,m,_,h,v,x,S,M,R,E,L,b;Hp||Eh(),this.styles=this.styles||Qy(e),L=this.styles.props,this.tween=i;for(m in t)if(m!=="autoRound"&&(u=t[m],!(Tn[m]&&Hy(m,t,i,r,e,s)))){if(p=typeof u,g=fu[m],p==="function"&&(u=u.call(i,r,e,s),p=typeof u),p==="string"&&~u.indexOf("random(")&&(u=cl(u)),g)g(this,e,m,u,i)&&(E=1);else if(m.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(m)+"").trim(),u+="",Cr.lastIndex=0,Cr.test(c)||(_=$t(c),h=$t(u),h?_!==h&&(c=Ir(e,m,c,h)+h):_&&(u+=_)),this.add(o,"setProperty",c,u,r,s,0,0,m),a.push(m),L.push(m,0,o[m]);else if(p!=="undefined"){if(l&&m in l?(c=typeof l[m]=="function"?l[m].call(i,r,e,s):l[m],Nt(c)&&~c.indexOf("random(")&&(c=cl(c)),$t(c+"")||c==="auto"||(c+=Fn.units[m]||$t(zi(e,m))||""),(c+"").charAt(1)==="="&&(c=zi(e,m))):c=zi(e,m),f=parseFloat(c),v=p==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),m in Ri&&(m==="autoAlpha"&&(f===1&&zi(e,"visibility")==="hidden"&&d&&(f=0),L.push("visibility",0,o.visibility),gr(this,o,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),m!=="scale"&&m!=="transform"&&(m=Ri[m],~m.indexOf(",")&&(m=m.split(",")[0]))),x=m in Zi,x){if(this.styles.save(m),b=u,p==="string"&&u.substring(0,6)==="var(--"){if(u=An(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var w=e.style.perspective;e.style.perspective=u,u=An(e,"perspective"),w?e.style.perspective=w:Nr(e,"perspective")}d=parseFloat(u)}if(S||(M=e._gsap,M.renderTransform&&!t.parseTransform||pl(e,t.parseTransform),R=t.smoothOrigin!==!1&&M.smooth,S=this._pt=new vn(this._pt,o,ot,0,1,M.renderTransform,M,0,-1),S.dep=1),m==="scale")this._pt=new vn(this._pt,M,"scaleY",M.scaleY,(v?Ra(M.scaleY,v+d):d)-M.scaleY||0,Mh),this._pt.u=0,a.push("scaleY",m),m+="X";else if(m==="transformOrigin"){L.push(xn,0,o[xn]),u=bL(u),M.svg?wh(e,u,0,R,0,this):(h=parseFloat(u.split(" ")[2])||0,h!==M.zOrigin&&gr(this,M,"zOrigin",M.zOrigin,h),gr(this,o,m,hu(c),hu(u)));continue}else if(m==="svgOrigin"){wh(e,u,1,R,0,this);continue}else if(m in nb){EL(this,M,m,f,v?Ra(f,v+u):u);continue}else if(m==="smoothOrigin"){gr(this,M,"smooth",M.smooth,u);continue}else if(m==="force3D"){M[m]=u;continue}else if(m==="transform"){wL(this,u,e);continue}}else m in o||(m=Va(m)||m);if(x||(d||d===0)&&(f||f===0)&&!aL.test(u)&&m in o)_=(c+"").substr((f+"").length),d||(d=0),h=$t(u)||(m in Fn.units?Fn.units[m]:_),_!==h&&(f=Ir(e,m,c,h)),this._pt=new vn(this._pt,x?M:o,m,f,(v?Ra(f,v+d):d)-f,!x&&(h==="px"||m==="zIndex")&&t.autoRound!==!1?uL:Mh),this._pt.u=h||0,x&&b!==u?(this._pt.b=c,this._pt.e=b,this._pt.r=cL):_!==h&&h!=="%"&&(this._pt.b=c,this._pt.r=lL);else if(m in o)yL.call(this,e,m,c,v?v+u:u);else if(m in e)this.add(e,m,c||e[m],v?v+u:u,r,s);else if(m!=="parseTransform"){Pp(m,u);continue}x||(m in o?L.push(m,0,o[m]):typeof e[m]=="function"?L.push(m,2,e[m]()):L.push(m,1,c||e[m])),a.push(m)}}E&&$y(this)},render:function(e,t){if(t.tween._time||!Vp())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:zi,aliases:Ri,getSetter:function(e,t,i){var r=Ri[t];return r&&r.indexOf(",")<0&&(t=r),t in Zi&&t!==xn&&(e._gsap.x||zi(e,"x"))?i&&Xg===i?t==="scale"?pL:hL:(Xg=i||{})&&(t==="scale"?mL:_L):e.style&&!Cp(e.style[t])?dL:~t.indexOf("-")?fL:zp(e,t)},core:{_removeProperty:Nr,_getMatrix:jp}};yn.utils.checkPrefix=Va;yn.core.getStyleSaver=Qy;(function(n,e,t,i){var r=gn(n+","+e+","+t,function(s){Zi[s]=1});gn(e,function(s){Fn.units[s]="deg",nb[s]=1}),Ri[r[13]]=n+","+e,gn(i,function(s){var a=s.split(":");Ri[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");gn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){Fn.units[n]="px"});yn.registerPlugin(sb);var ab=yn.registerPlugin(sb)||yn;ab.core.Tween;const En={U:16777215,D:16766464,R:16711790,L:16739072,F:51283,B:28415},sr=1710618,TL=["R","L","U","D","F","B"],UL=3817290,tv={default:{cam:[4,4,6],group:[-.35,-.5,0]},top:{cam:[3.2,6.2,5.2],group:[-.15,-.5,0]},f2l:{cam:[3.8,2.8,6.2],group:[-.12,.5,0]},bottom:{cam:[4.2,-3.4,5.6],group:[.28,-.5,0]}},mo={U:"y",D:"y",R:"x",L:"x",F:"z",B:"z"},nv={U:1,D:-1,R:1,L:-1,F:1,B:-1},Zs={U:-1,D:1,R:-1,L:1,F:-1,B:1};function iv(n){const e=n[0],t=n.slice(1).includes("2"),i=n.slice(1).includes("'"),r=t?Math.PI:Math.PI/2,s=i?-1:1,a=(l,c,u)=>({axisVec:l,layer:c,angle:r*u*s});if("xyz".includes(e)&&e!==e.toUpperCase()){const l={x:-1,y:-1,z:-1};return[{whole:!0,axisVec:e,angle:r*s*l[e]}]}if(mo[e])return[a(mo[e],nv[e],Zs[e])];const o=e.toUpperCase();return"udrlfb".includes(e)&&mo[o]?[a(mo[o],nv[o],Zs[o]),a(mo[o],0,Zs[o])]:e==="M"?[a("x",0,Zs.L)]:e==="E"?[a("y",0,Zs.D)]:e==="S"?[a("z",0,Zs.F)]:[]}function CL(n){return n.trim().split(/\s+/).filter(Boolean).reverse().map(t=>t.includes("2")?t:t.includes("'")?t.replace("'",""):t+"'")}class Ja{constructor(e,t={}){if(this.canvas=e,this.opts={cubieSize:.95,gap:.05,rotationDuration:.35,ambient:!1,view:"default",...t},this.cubies=[],this.isAnimating=!1,this.rotationQueue=[],this.speedMultiplier=1,this._activeTween=null,this._activeSeg=null,this._initScene(),this._buildCube(),this._initControls(),this.opts.ambient&&this._startAmbient(),this._animate=this._animate.bind(this),this._onResize=this._onResize.bind(this),window.addEventListener("resize",this._onResize),this._destroyed=!1,this._visible=!0,"IntersectionObserver"in window){this._visible=!1;const i=new IntersectionObserver(r=>{r.forEach(s=>{this._visible=s.isIntersecting,s.isIntersecting&&!this._didInitialLayout&&(this._didInitialLayout=!0,this._onResize(),i.unobserve(this.canvas))}),this._visible&&this.renderer.render(this.scene,this.camera)},{rootMargin:"100px"});i.observe(this.canvas),this._observer=i}this._animate()}_initScene(){const[e,t]=this._measure();this.scene=new rC,this.camera=new Xn(45,e/t,.1,100);const i=tv[this.opts.view]||tv.default;this._viewPreset=i,this.camera.position.set(...i.cam),this.camera.lookAt(0,0,0),this.renderer=new cy({canvas:this.canvas,antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(e,t,!1),this.renderer.setClearColor(0,0);const r=new oC(16777215,.8),s=new Ig(16777215,.6);s.position.set(5,10,7);const a=new Ig(16777215,.3);a.position.set(-5,-3,-7),this.scene.add(r,s,a),this.cubeGroup=new pr,this.scene.add(this.cubeGroup),this.cubeGroup.rotation.set(...this._viewPreset.group)}_buildCube(){const e=this.opts.cubieSize,t=this.opts.gap,i=e+t,r=new Za(e,e,e),s=new Iu(e*.86,e*.86),a=e/2+.001;for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){if(o===0&&l===0&&c===0)continue;const u=this._makeMaterials(o,l,c),d=new Mi(r,u);d.position.set(o*i,l*i,c*i),d.userData={home:new q(o*i,l*i,c*i),coords:{x:o,y:l,z:c}},this.cubeGroup.add(d),this.cubies.push(d);const f=[];o===1&&f.push(0),o===-1&&f.push(1),l===1&&f.push(2),l===-1&&f.push(3),c===1&&f.push(4),c===-1&&f.push(5);for(const p of f){const g=new Mi(s,new Dg({color:En[TL[p]]})),m=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],[_,h,v]=m[p];g.position.set(_*a,h*a,v*a),_!==0?g.rotation.y=_>0?Math.PI/2:-Math.PI/2:h<0?g.rotation.x=Math.PI/2:h>0?g.rotation.x=-Math.PI/2:v<0&&(g.rotation.y=Math.PI),d.add(g),d.userData.stickers=d.userData.stickers||{},d.userData.stickers[p]=g}}}_makeMaterials(e,t,i){const r=new Dg({color:sr});return Array.from({length:6},()=>r.clone())}clearShape(){for(const e of this.cubies){const{x:t,y:i,z:r}=e.userData.coords;[t===1?En.R:sr,t===-1?En.L:sr,i===1?En.U:sr,i===-1?En.D:sr,r===1?En.F:sr,r===-1?En.B:sr].forEach((a,o)=>{e.material[o].color.setHex(sr);const l=e.userData.stickers&&e.userData.stickers[o];l&&l.material.color.setHex(a)})}}showShape(e){this.clearShape();for(const i of this.cubies){const{x:r,y:s,z:a}=i.userData.coords,o=l=>{const c=i.userData.stickers&&i.userData.stickers[l];c&&c.material.color.setHex(UL)};r===1&&o(0),r===-1&&o(1),s===1&&o(2),s===-1&&o(3),a===1&&o(4),a===-1&&o(5)}const t={R:0,L:1,U:2,D:3,F:4,B:5};for(const i of e){const r=this._findHomeCubie(i.cubie);if(r)for(const s of i.faces){const a=typeof s=="string"?s:s.face,o=typeof s=="string"?s:s.color,l=t[a],c=r.userData.stickers&&r.userData.stickers[l];l!==void 0&&c&&c.material.color.setHex(this._faceColorFor(o))}}}_findHomeCubie(e){return this.cubies.find(t=>t.userData.coords.x===e[0]&&t.userData.coords.y===e[1]&&t.userData.coords.z===e[2])}_faceColorFor(e){return{U:En.U,D:En.D,R:En.R,L:En.L,F:En.F,B:En.B,W:16777215,Y:16766464}[e]}setupCase(e,t){this.reset(),this.clearShape(),t&&t.length&&this.showShape(t);const i=CL(e);for(const r of i)this._applyMoveInstant(r);this.renderOnce()}_applyMoveInstant(e){for(const t of iv(e)){if(t.whole){this._applyWholeInstant(t.axisVec,t.angle);continue}const i=this._selectLayer(t.axisVec,t.layer),r=new pr;this.cubeGroup.add(r),i.forEach(s=>r.attach(s)),r.rotation[t.axisVec]=t.angle,r.updateMatrixWorld(!0),i.forEach(s=>{this.cubeGroup.attach(s),this._snapCubie(s)}),this.cubeGroup.remove(r)}}_applyWholeInstant(e,t){const i=new pr;this.cubeGroup.add(i),this.cubies.forEach(r=>i.attach(r)),i.rotation[e]=t,i.updateMatrixWorld(!0),this.cubies.forEach(r=>{this.cubeGroup.attach(r),this._snapCubie(r)}),this.cubeGroup.remove(i)}_snapCubie(e){const t=this.opts.cubieSize+this.opts.gap;e.position.set(Math.round(e.position.x/t),Math.round(e.position.y/t),Math.round(e.position.z/t)),e.position.multiplyScalar(t),this._snapRotation(e)}renderOnce(){this.renderer.render(this.scene,this.camera)}_initControls(){let e=!1,t=0,i=0,r=this.opts.ambient;this.canvas.style.touchAction="none";const s=c=>{e=!0,r=!1,t=c.clientX,i=c.clientY;try{this.canvas.setPointerCapture(c.pointerId)}catch{}},a=c=>{if(!e)return;const u=c.clientX-t,d=c.clientY-i;t=c.clientX,i=c.clientY,this.cubeGroup.rotation.y+=u*.01,this.cubeGroup.rotation.x+=d*.01},o=()=>{e=!1},l=()=>{e=!1};this.canvas.addEventListener("pointerdown",s),window.addEventListener("pointermove",a),window.addEventListener("pointerup",o),window.addEventListener("pointercancel",l),this.canvas.addEventListener("wheel",c=>{c.preventDefault();const u=this.camera.position.length(),d=Math.max(3,Math.min(12,u+c.deltaY*.005));this.camera.position.setLength(d)},{passive:!1}),this._autoRotate=()=>r}_startAmbient(){this._ambientActive=!0}rotateFace(e,t){this.rotationQueue.push({move:e,onComplete:t}),this._processQueue()}setSpeed(e){const t=Number(e);this.speedMultiplier=t>=.25&&t<=4?t:1}stop(){this.rotationQueue.length=0;const e=this._activeTween;if(!e)return!1;e.kill();const t=this._activeSeg;return t&&t.pivot&&(t.pivot.rotation[t.axisVec]=t.angle,t.pivot.updateMatrixWorld(!0),t.selected.forEach(i=>{this.cubeGroup.attach(i),this._snapCubie(i)}),this.cubeGroup.remove(t.pivot)),this._activeTween=null,this._activeSeg=null,this.isAnimating=!1,!0}_processQueue(){if(this.isAnimating||this.rotationQueue.length===0)return;const{move:e,onComplete:t}=this.rotationQueue.shift();this._doRotation(e,t)}_doRotation(e,t){const i=iv(e);if(i.length===0){console.warn(`CubeEngine: unsupported move "${e}" skipped`),t&&t(),this._processQueue();return}this._animateSegments(i,0,t)}_animateSegments(e,t,i){if(t>=e.length){i&&i(),this._processQueue();return}const r=e[t];this.isAnimating=!0;const s=r.whole?this.cubies.slice():this._selectLayer(r.axisVec,r.layer),a=new pr;this.cubeGroup.add(a),s.forEach(l=>a.attach(l));const o=ab.to(a.rotation,{[r.axisVec]:r.angle,duration:this.opts.rotationDuration/(this.speedMultiplier||1),ease:"power2.inOut",onComplete:()=>{s.forEach(l=>{this.cubeGroup.attach(l),this._snapCubie(l)}),this.cubeGroup.remove(a),this.isAnimating=!1,this._activeTween=null,this._activeSeg=null,this._animateSegments(e,t+1,i)}});this._activeTween=o,this._activeSeg={pivot:a,selected:s,axisVec:r.axisVec,angle:r.angle}}_selectLayer(e,t){const i=this.opts.cubieSize+this.opts.gap;if(t===0)return this.cubies.filter(s=>Math.abs(s.position[e])<i*.5);const r=t*i;return this.cubies.filter(s=>Math.abs(s.position[e]-r)<i*.5)}_snapRotation(e){const t=new St().makeRotationFromQuaternion(e.quaternion);t.elements.forEach((i,r,s)=>{s[r]=Math.round(i)}),e.quaternion.setFromRotationMatrix(t),e.rotation.setFromQuaternion(e.quaternion)}_animate(){this._destroyed||(requestAnimationFrame(this._animate),this._ambientActive&&this._autoRotate&&this._autoRotate()&&(this.cubeGroup.rotation.y+=.003),this._visible&&this.renderer.render(this.scene,this.camera))}_measure(){const e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(e&&t)return[e,t];const i=this.canvas.parentElement||this.canvas;return[i.clientWidth||300,i.clientHeight||300]}_onResize(){const[e,t]=this._measure();this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}scramble(e=20){const t=["U","D","R","L","F","B"],i=["","'","2"];for(let r=0;r<e;r++){const s=t[Math.floor(Math.random()*t.length)],a=i[Math.floor(Math.random()*i.length)];this.rotateFace(s+a)}}rotateWholeCube(e,t){this.rotationQueue.push({move:e,onComplete:t}),this._processQueue()}reset(){this.cubies.forEach(e=>{e.position.copy(e.userData.home),e.rotation.set(0,0,0)}),this.cubeGroup.rotation.set(...this._viewPreset.group)}destroy(){this._destroyed=!0,this._observer&&(this._observer.disconnect(),this._observer=null),window.removeEventListener("resize",this._onResize),this.renderer.dispose();const e=this.renderer.getContext().getExtension("WEBGL_lose_context");if(e&&e.loseContext(),this.canvas&&this.canvas.isConnected){const t=this.canvas.cloneNode(!1);this.canvas.replaceWith(t),this.canvas=t}}}function rv({options:n,onReady:e,onClick:t,className:i,style:r,ariaLabel:s}){const a=z.useRef(null),o=z.useRef(null);return z.useEffect(()=>{const l=a.current;if(!l)return;const c=new Ja(l,n);return o.current=c,e&&e(c),()=>{c.destroy(),o.current=null}},[]),y.jsx("canvas",{ref:a,className:i,style:r,"aria-label":s||"Interactive Rubik's Cube",onClick:()=>{t&&t(o.current)}})}function sf({target:n,className:e}){const[t,i]=z.useState(0),r=z.useRef(null);return z.useEffect(()=>{const s=r.current;if(!s)return;const a=new IntersectionObserver(o=>{o.forEach(l=>{if(!l.isIntersecting)return;const c=1200,u=performance.now(),d=f=>{const p=Math.min((f-u)/c,1),g=1-Math.pow(1-p,3);i(Math.floor(g*n)),p<1?requestAnimationFrame(d):i(n)};requestAnimationFrame(d),a.unobserve(s)})},{threshold:.5});return a.observe(s),()=>a.disconnect()},[n]),y.jsx("span",{ref:r,className:e,children:t})}const sv={cubieSize:.95,gap:.05,rotationDuration:.35,ambient:!0};function LL(){return y.jsxs(y.Fragment,{children:[y.jsx("section",{className:"hero section--xl","aria-labelledby":"hero-title",children:y.jsx("div",{className:"container",children:y.jsxs("div",{className:"hero__grid",children:[y.jsxs("div",{className:"hero__content",children:[y.jsx("span",{className:"hero__badge badge badge--info",children:"New: Algorithm 3D Visualizer"}),y.jsx("h1",{id:"hero-title",className:"hero__title display",children:"Master the Cube"}),y.jsx("p",{className:"hero__subtitle section__subtitle body-lg",children:"Interactive 3D cube visualizations. Real-time algorithm playback. Progressive curriculum from first solve to world-class."}),y.jsxs("div",{className:"hero__cta flex gap-4",children:[y.jsx(en,{to:"/learn",className:"btn btn--primary btn--lg",children:"Start Learning"}),y.jsx(en,{to:"/beginner",className:"btn btn--outline btn--lg",children:"Beginner Method"})]}),y.jsxs("div",{className:"hero__stats flex gap-8 mt-8",children:[y.jsxs("div",{className:"hero__stat",children:[y.jsx(sf,{target:6,className:"hero__stat-number display"}),y.jsx("span",{className:"hero__stat-label caption",children:"Steps to Solve"})]}),y.jsxs("div",{className:"hero__stat",children:[y.jsx(sf,{target:78,className:"hero__stat-number display"}),y.jsx("span",{className:"hero__stat-label caption",children:"Algorithms"})]}),y.jsxs("div",{className:"hero__stat",children:[y.jsx(sf,{target:4,className:"hero__stat-number display"}),y.jsx("span",{className:"hero__stat-label caption",children:"Skill Levels"})]})]})]}),y.jsx("div",{className:"hero__visual","aria-hidden":"true",children:y.jsxs("div",{className:"cube-canvas-wrapper",children:[y.jsx(rv,{className:"cube-canvas",ariaLabel:"Interactive 3D Rubik's Cube",options:sv,onClick:n=>n&&n.scramble(12)}),y.jsx("div",{className:"cube-canvas__overlay",children:y.jsxs("div",{className:"cube-canvas__hint",children:[y.jsx("kbd",{className:"kbd",children:"Drag"})," to rotate",y.jsx("kbd",{className:"kbd",children:"Scroll"})," to zoom"]})})]})})]})})}),y.jsx("section",{className:"features section--lg section--alt","aria-labelledby":"features-title",children:y.jsxs("div",{className:"container",children:[y.jsxs("header",{className:"section__header",children:[y.jsx("h2",{id:"features-title",className:"section__title",children:"Why Cubit?"}),y.jsx("p",{className:"section__subtitle",children:"Built for how people actually learn — visual, interactive, and progressive."})]}),y.jsxs("div",{className:"grid grid--3 stagger",children:[y.jsxs("article",{className:"feature-card card",children:[y.jsx("div",{className:"feature-card__icon","aria-hidden":"true",children:y.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",width:"28",height:"28",children:[y.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",stroke:"currentColor",strokeWidth:"1.5"}),y.jsx("path",{d:"M3 11h18M11 3v18",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}),y.jsx("h3",{className:"feature-card__title card__title",children:"Algorithm 3D Visualizer"}),y.jsx("p",{className:"feature-card__description card__description",children:"Every algorithm renders as a live 3D cube. Watch moves execute in real-time, scrub through frame-by-frame, see exactly what each turn does."})]}),y.jsxs("article",{className:"feature-card card",children:[y.jsx("div",{className:"feature-card__icon","aria-hidden":"true",children:y.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",width:"28",height:"28",children:y.jsx("path",{d:"M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",stroke:"currentColor",strokeWidth:"1.5"})})}),y.jsx("h3",{className:"feature-card__title card__title",children:"Progressive Curriculum"}),y.jsx("p",{className:"feature-card__description card__description",children:"Four structured levels: Cube Parts & Notation → Beginner (6 steps) → Advanced CFOP (F2L/OLL/PLL) → Pro (OH, BLD, Finger Tricks)."})]}),y.jsxs("article",{className:"feature-card card",children:[y.jsx("div",{className:"feature-card__icon","aria-hidden":"true",children:y.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",width:"28",height:"28",children:[y.jsx("circle",{cx:"12",cy:"12",r:"10",stroke:"currentColor",strokeWidth:"1.5"}),y.jsx("path",{d:"M12 6v6l4 2",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})}),y.jsx("h3",{className:"feature-card__title card__title",children:"Smart Playback Controls"}),y.jsx("p",{className:"feature-card__description card__description",children:"Adjust speed (0.5×–2×), step forward/back, loop sections, auto-pause on complex triggers. Notation highlights sync with cube animation."})]})]})]})}),y.jsx("section",{className:"curriculum section--lg","aria-labelledby":"curriculum-title",children:y.jsxs("div",{className:"container",children:[y.jsxs("header",{className:"section__header",children:[y.jsx("h2",{id:"curriculum-title",className:"section__title",children:"Learning Path"}),y.jsx("p",{className:"section__subtitle",children:"Choose your starting point or follow the complete journey."})]}),y.jsx("div",{className:"grid grid--4 stagger",children:[{to:"/learn",num:"01",title:"Learn",desc:"Cube anatomy, notation reference, interactive 3D scene, practice drills."},{to:"/beginner",num:"02",title:"Beginner",desc:"6-step layer-by-layer method. Daisy → White Cross → Corners → Second Layer → Yellow Cross → PLL."},{to:"/advanced",num:"03",title:"Advanced",desc:"Full CFOP: Cross optimization, 42 F2L cases, 57 OLL, 21 PLL. Algorithm library with 3D preview."},{to:"/pro",num:"04",title:"Pro",desc:"Finger tricks, One-Handed, Blindfolded (3-Style), COLL/ZBLL, competition prep."}].map(n=>y.jsxs(en,{to:n.to,className:"curriculum-card card",children:[y.jsx("span",{className:"curriculum-card__number caption",children:n.num}),y.jsx("h3",{className:"curriculum-card__title card__title",children:n.title}),y.jsx("p",{className:"curriculum-card__description card__description",children:n.desc}),y.jsx("span",{className:"curriculum-card__arrow","aria-hidden":"true",children:y.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",width:"20",height:"20",children:y.jsx("path",{d:"M5 12h14M12 5l7 7-7 7"})})})]},n.to))})]})}),y.jsx("section",{className:"cta section--xl section--alt","aria-labelledby":"cta-title",children:y.jsx("div",{className:"container",children:y.jsxs("div",{className:"cta-card card",children:[y.jsxs("div",{className:"cta-card__content",children:[y.jsx("h2",{id:"cta-title",className:"cta-card__title",children:"Ready for your first solve?"}),y.jsx("p",{className:"cta-card__description",children:"Start with the fundamentals — cube parts, notation, and your first algorithm — all with interactive 3D guidance."}),y.jsx(en,{to:"/learn",className:"btn btn--primary btn--lg",children:"Begin Learning Free"})]}),y.jsx("div",{className:"cta-card__visual","aria-hidden":"true",children:y.jsx(rv,{className:"cta-cube-canvas",ariaLabel:"Animated Rubik's Cube",options:{...sv},onReady:n=>{n._autoRotate=()=>(n._ambientActive&&(n.cubeGroup.rotation.y+=.001),!1)}})})]})})})]})}const AL=`
    <section class="hero section--lg" aria-labelledby="learn-hero-title">
      <div class="container">
        <div class="hero__content">
          <span class="hero__badge badge badge--info">Start Here</span>
          <h1 id="learn-hero-title" class="hero__title display">Learn the Cube</h1>
          <p class="hero__subtitle section__subtitle body-lg">Master the fundamentals — cube anatomy, standard notation, and your first moves — all with an interactive 3D cube.</p>
          <nav class="progress-nav" aria-label="Learning progress">
            <a href="/learn" class="progress-nav__item progress-nav__item--current" aria-current="step">
              <span class="progress-nav__number">01</span>
              <span class="progress-nav__label">Learn</span>
            </a>
            <a href="/beginner" class="progress-nav__item">
              <span class="progress-nav__number">02</span>
              <span class="progress-nav__label">Beginner</span>
            </a>
            <a href="/advanced" class="progress-nav__item">
              <span class="progress-nav__number">03</span>
              <span class="progress-nav__label">Advanced</span>
            </a>
            <a href="/pro" class="progress-nav__item">
              <span class="progress-nav__number">04</span>
              <span class="progress-nav__label">Pro</span>
            </a>
          </nav>
        </div>
      </div>
    </section>

    <section class="section--lg" aria-labelledby="cube-parts-title">
      <div class="container">
        <header class="section__header">
          <h2 id="cube-parts-title" class="section__title">Cube Anatomy</h2>
          <p class="section__subtitle">Understand the pieces before you turn.</p>
        </header>
        <div class="grid grid--3 stagger">
          <article class="part-card card">
            <div class="part-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="28" height="28">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="1.5"/>
                <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" fill="currentColor"/>
              </svg>
            </div>
            <h3 class="part-card__title card__title">Centers (6)</h3>
            <p class="part-card__description card__description">Fixed pieces that define each face color. They never move relative to each other — white is always opposite yellow, red opposite orange, blue opposite green.</p>
            <span class="part-card__face badge badge--info">U/D/R/L/F/B</span>
          </article>

          <article class="part-card card">
            <div class="part-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="28" height="28">
                <rect x="4" y="6" width="16" height="12" rx="2" stroke="currentColor" stroke-width="1.5"/>
                <path d="M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <h3 class="part-card__title card__title">Edges (12)</h3>
            <p class="part-card__description card__description">Two-colored pieces between centers. 12 total. Each belongs to exactly two faces (e.g., white-red edge). Orientation matters — flipped edges are unsolved.</p>
            <span class="part-card__face badge badge--easy">UF, UR, UB, UL, DF, DR, DB, DL, FR, FL, BR, BL</span>
          </article>

          <article class="part-card card">
            <div class="part-card__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="28" height="28">
                <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" stroke-width="1.5" fill="currentColor"/>
                <path d="M12 2L2 7" stroke="currentColor" stroke-width="1.5"/>
                <path d="M12 2L22 7" stroke="currentColor" stroke-width="1.5"/>
              </svg>
            </div>
            <h3 class="part-card__title card__title">Corners (8)</h3>
            <p class="part-card__description card__description">Three-colored pieces at cube corners. 8 total. Each belongs to three faces (e.g., white-red-blue). Twisted corners are unsolved — orientation is key.</p>
            <span class="part-card__face badge badge--hard">URF, UFL, ULB, UBR, DFR, DLF, DBL, DRB</span>
          </article>
        </div>
      </div>
    </section>

    <section class="section--lg section--alt" aria-labelledby="interactive-cube-title">
      <div class="container">
        <header class="section__header">
          <h2 id="interactive-cube-title" class="section__title">Interactive Cube</h2>
          <p class="section__subtitle">Turn faces, explore the cube, practice notation. Click face buttons or drag the cube.</p>
        </header>
        <div class="cube-scene-wrapper">
          <div class="cube-scene">
            <div class="cube-scene__canvas" role="region" aria-label="Interactive 3D Rubik's Cube" tabindex="0">
              <canvas id="learn-cube-canvas" class="cube-canvas" data-interactive-cube aria-hidden="true"></canvas>
              <div class="cube-scene__hint">
                <kbd class="kbd">Drag</kbd> rotate
                <kbd class="kbd">Scroll</kbd> zoom
              </div>
            </div>
          </div>

          <div class="cube-controls" role="group" aria-label="Face turn controls">
            <button type="button" class="cube-btn cube-btn--u" data-move="U" aria-label="U — Up face clockwise">
              <span class="cube-btn__face">U</span>
            </button>
            <button type="button" class="cube-btn cube-btn--u" data-move="U'" aria-label="U' — Up face counter-clockwise">
              <span class="cube-btn__face">U'</span>
            </button>
            <button type="button" class="cube-btn cube-btn--r" data-move="R" aria-label="R — Right face clockwise">
              <span class="cube-btn__face">R</span>
            </button>
            <button type="button" class="cube-btn cube-btn--r" data-move="R'" aria-label="R' — Right face counter-clockwise">
              <span class="cube-btn__face">R'</span>
            </button>
            <button type="button" class="cube-btn cube-btn--f" data-move="F" aria-label="F — Front face clockwise">
              <span class="cube-btn__face">F</span>
            </button>
            <button type="button" class="cube-btn cube-btn--f" data-move="F'" aria-label="F' — Front face counter-clockwise">
              <span class="cube-btn__face">F'</span>
            </button>
            <button type="button" class="cube-btn cube-btn--l" data-move="L" aria-label="L — Left face clockwise">
              <span class="cube-btn__face">L</span>
            </button>
            <button type="button" class="cube-btn cube-btn--l" data-move="L'" aria-label="L' — Left face counter-clockwise">
              <span class="cube-btn__face">L'</span>
            </button>
            <button type="button" class="cube-btn cube-btn--b" data-move="B" aria-label="B — Back face clockwise">
              <span class="cube-btn__face">B</span>
            </button>
            <button type="button" class="cube-btn cube-btn--b" data-move="B'" aria-label="B' — Back face counter-clockwise">
              <span class="cube-btn__face">B'</span>
            </button>
            <button type="button" class="cube-btn cube-btn--d" data-move="D" aria-label="D — Down face clockwise">
              <span class="cube-btn__face">D</span>
            </button>
            <button type="button" class="cube-btn cube-btn--d" data-move="D'" aria-label="D' — Down face counter-clockwise">
              <span class="cube-btn__face">D'</span>
            </button>
          </div>

          <div class="cube-controls cube-controls--rotation" role="group" aria-label="Whole-cube rotation controls (x / y / z)">
            <button type="button" class="cube-btn cube-btn--rot" data-rotate="x" aria-label="x — rotate entire cube around R/L axis"><span class="cube-btn__face">x</span></button>
            <button type="button" class="cube-btn cube-btn--rot" data-rotate="y" aria-label="y — rotate entire cube around U/D axis"><span class="cube-btn__face">y</span></button>
            <button type="button" class="cube-btn cube-btn--rot" data-rotate="z" aria-label="z — rotate entire cube around F/B axis"><span class="cube-btn__face">z</span></button>
          </div>

          <div class="cube-controls__actions flex gap-2 cube-scene__actions">
            <button type="button" class="btn btn--outline btn--sm" id="scrambleBtn" data-action="scramble" aria-label="Scramble cube">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true">
                <path d="M21 3a9 9 0 0 1 0 18M3 21a9 9 0 0 1 0-18M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
              </svg>
              Scramble
            </button>
            <button type="button" class="btn btn--primary btn--sm" id="resetBtn" data-action="reset" aria-label="Reset cube to solved">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                <path d="M3 3v5h5"/>
              </svg>
              Reset
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="section--lg" aria-labelledby="notation-title">
      <div class="container">
        <header class="section__header">
          <h2 id="notation-title" class="section__title">Standard Notation</h2>
          <p class="section__subtitle">Singmaster notation — the universal language of cubing.</p>
        </header>

        <div class="notation-grid stagger">
          <div class="notation-group card">
            <h3 class="notation-group__title">Face Turns</h3>
            <div class="notation-table">
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation">U</span>
                </div>
                <div class="notation-cell">Up face (white) clockwise 90°</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation">U'</span>
                </div>
                <div class="notation-cell">Up face counter-clockwise 90°</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation">U2</span>
                </div>
                <div class="notation-cell">Up face 180° (direction irrelevant)</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation">D</span>
                </div>
                <div class="notation-cell">Down face (yellow) clockwise 90°</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation">R</span>
                </div>
                <div class="notation-cell">Right face (red) clockwise 90°</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation">L</span>
                </div>
                <div class="notation-cell">Left face (orange) clockwise 90°</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation">F</span>
                </div>
                <div class="notation-cell">Front face (green) clockwise 90°</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation">B</span>
                </div>
                <div class="notation-cell">Back face (blue) clockwise 90°</div>
              </div>
            </div>
          </div>

          <div class="notation-group card">
            <h3 class="notation-group__title">Wide & Slice Moves</h3>
            <div class="notation-table">
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation cube-notation--wide">r</span>
                </div>
                <div class="notation-cell">Wide R — Right two layers together (lowercase on 3x3)</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation cube-notation--wide">l</span>
                </div>
                <div class="notation-cell">Wide L — Left two layers together (lowercase on 3x3)</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation cube-notation--wide">u</span>
                </div>
                <div class="notation-cell">Wide U — Up two layers together (lowercase on 3x3)</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation cube-notation--slice">M</span>
                </div>
                <div class="notation-cell">Middle slice (between L/R) — follows L</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation cube-notation--slice">E</span>
                </div>
                <div class="notation-cell">Equatorial slice (between U/D) — follows D</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation cube-notation--slice">S</span>
                </div>
                <div class="notation-cell">Standing slice (between F/B) — follows F</div>
              </div>
            </div>
          </div>

          <div class="notation-group card">
            <h3 class="notation-group__title">Cube Rotations</h3>
            <div class="notation-table">
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation cube-notation--rotation">x</span>
                </div>
                <div class="notation-cell">Rotate whole cube on R axis (like R)</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation cube-notation--rotation">y</span>
                </div>
                <div class="notation-cell">Rotate whole cube on U axis (like U)</div>
              </div>
              <div class="notation-row">
                <div class="notation-cell notation-cell--move">
                  <span class="cube-notation cube-notation--rotation">z</span>
                </div>
                <div class="notation-cell">Rotate whole cube on F axis (like F)</div>
              </div>
            </div>
          </div>
        </div>

        <div class="notation-key mt-8 card">
          <h3 class="notation-group__title">Notation Key</h3>
          <div class="key-grid">
            <div class="key-item">
              <span class="key-item__symbol cube-notation">R</span>
              <span class="key-item__desc">Clockwise 90°</span>
            </div>
            <div class="key-item">
              <span class="key-item__symbol cube-notation">R'</span>
              <span class="key-item__desc">Counter-clockwise 90°</span>
            </div>
            <div class="key-item">
              <span class="key-item__symbol cube-notation">R2</span>
              <span class="key-item__desc">180° turn</span>
            </div>
            <div class="key-item">
              <span class="key-item__symbol cube-notation cube-notation--wide">r</span>
              <span class="key-item__desc">Wide move — 2 layers (lowercase on 3x3; "Rw" is 4x4 notation)</span>
            </div>
            <div class="key-item">
              <span class="key-item__symbol cube-notation cube-notation--slice">M</span>
              <span class="key-item__desc">Slice move (inner layer)</span>
            </div>
            <div class="key-item">
              <span class="key-item__symbol cube-notation cube-notation--rotation">x</span>
              <span class="key-item__desc">Whole cube rotation</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section--lg section--alt" aria-labelledby="practice-title">
      <div class="container">
        <header class="section__header">
          <h2 id="practice-title" class="section__title">Practice Drills</h2>
          <p class="section__subtitle">Build muscle memory with guided exercises.</p>
        </header>
        <div class="grid grid--2 stagger">
          <article class="drill-card card">
            <h3 class="drill-card__title card__title">Face Recognition</h3>
            <p class="drill-card__description card__description">Identify each face by center color. Practice U, R, F, L, B, D turns until automatic.</p>
            <div class="drill-card__algo">
              <span class="cube-notation">U R U' R'</span>
            </div>
            <button type="button" class="btn btn--outline btn--sm drill-card__btn" data-algo="U R U' R'">Try on Cube</button>
          </article>

          <article class="drill-card card">
            <h3 class="drill-card__title card__title">Sexy Move</h3>
            <p class="drill-card__description card__description">The fundamental 4-move trigger. Returns cube to original state after 6 repetitions.</p>
            <div class="drill-card__algo">
              <span class="cube-notation">R U R' U'</span>
            </div>
            <button type="button" class="btn btn--primary btn--sm drill-card__btn" data-algo="R U R' U'">Play on Cube</button>
          </article>

          <article class="drill-card card">
            <h3 class="drill-card__title card__title">Sledgehammer</h3>
            <p class="drill-card__description card__description">Mirror of sexy move. Essential for F2L and many OLL/PLL algorithms.</p>
            <div class="drill-card__algo">
              <span class="cube-notation">R' F R F'</span>
            </div>
            <button type="button" class="btn btn--outline btn--sm drill-card__btn" data-algo="R' F R F'">Try on Cube</button>
          </article>

          <article class="drill-card card">
            <h3 class="drill-card__title card__title">Four-Spot Pattern</h3>
            <p class="drill-card__description card__description">Classic beginner pattern. Visualizes how centers stay fixed while edges/corners move.</p>
            <div class="drill-card__algo">
              <span class="cube-notation">M2 E2 S2</span>
            </div>
            <button type="button" class="btn btn--outline btn--sm drill-card__btn" data-algo="M2 E2 S2">Try on Cube</button>
          </article>
        </div>
      </div>
    </section>

    <section class="cta section--lg section--alt" aria-labelledby="next-cta-title">
      <div class="container">
        <div class="cta-card card">
          <div class="cta-card__content">
            <h2 id="next-cta-title" class="cta-card__title">Ready to Solve?</h2>
            <p class="cta-card__description">You know the pieces and the notation. Now learn the 6-step beginner method — your first complete solve awaits.</p>
            <a href="/beginner" class="btn btn--primary btn--lg">Start Beginner Method</a>
          </div>
        </div>
      </div>
    </section>
  `;function ob(){const n=document.querySelectorAll("canvas[data-interactive-cube], #learn-cube-canvas");if(!n.length)return()=>{};const e=[];n.forEach(r=>{const s=new Ja(r,{cubieSize:.95,gap:.05,rotationDuration:.35,ambient:!1});e.push(s);const a=r.closest(".cube-scene-wrapper")||r.closest(".cube-scene")||document;a.querySelectorAll(".cube-btn[data-move]").forEach(c=>{c.addEventListener("click",()=>s.rotateFace(c.dataset.move))}),a.querySelectorAll(".cube-btn[data-rotate]").forEach(c=>{c.addEventListener("click",()=>s.rotateWholeCube(c.dataset.rotate))});const o=a.querySelector('.cube-scene__actions [data-action="scramble"]')||document.getElementById("scrambleBtn"),l=a.querySelector('.cube-scene__actions [data-action="reset"]')||document.getElementById("resetBtn");o&&o.addEventListener("click",()=>s.scramble(20)),l&&l.addEventListener("click",()=>s.reset())}),document.querySelectorAll(".drill-card__btn[data-algo]").forEach(r=>{r.addEventListener("click",()=>{i(e[0],r.dataset.algo)})});function i(r,s){if(!r)return;const a=s.trim().split(/\s+/).filter(Boolean);let o=0;const l=()=>{if(o>=a.length)return;const c=a[o++];r.rotateFace(c,l)};l()}return()=>e.forEach(r=>r.destroy())}function PL(){const n=z.useRef(null);return z.useEffect(()=>ob(),[]),y.jsx("div",{ref:n,dangerouslySetInnerHTML:{__html:AL}})}const DL=`
    <section class="hero section--lg" aria-labelledby="beginner-hero-title">
      <div class="container">
        <div class="hero__content">
          <span class="hero__badge badge badge--easy">Level 02</span>
          <h1 id="beginner-hero-title" class="hero__title display">Beginner Method</h1>
          <p class="hero__subtitle section__subtitle body-lg">The classic 6-step layer-by-layer solve. Memorize 7 algorithms and solve any cube in ~2 minutes. Start here if you're new.</p>
          <nav class="progress-nav" aria-label="Learning progress">
            <a href="/learn" class="progress-nav__item">
              <span class="progress-nav__number">01</span>
              <span class="progress-nav__label">Learn</span>
            </a>
            <a href="/beginner" class="progress-nav__item progress-nav__item--current" aria-current="step">
              <span class="progress-nav__number">02</span>
              <span class="progress-nav__label">Beginner</span>
            </a>
            <a href="/advanced" class="progress-nav__item">
              <span class="progress-nav__number">03</span>
              <span class="progress-nav__label">Advanced</span>
            </a>
            <a href="/pro" class="progress-nav__item">
              <span class="progress-nav__number">04</span>
              <span class="progress-nav__label">Pro</span>
            </a>
          </nav>
        </div>
      </div>
    </section>

    <section class="section--lg" aria-labelledby="beginner-cube-title">
      <div class="container">
        <header class="section__header">
          <h2 id="beginner-cube-title" class="section__title">Interactive Cube</h2>
          <p class="section__subtitle">Turn faces, explore the cube, practice notation. Click face buttons or drag the cube.</p>
        </header>
        <div class="cube-scene-wrapper">
          <div class="cube-scene">
            <div class="cube-scene__canvas" role="region" aria-label="Interactive 3D Rubik's Cube" tabindex="0">
              <canvas id="beginner-cube-canvas" class="cube-canvas" data-interactive-cube aria-hidden="true"></canvas>
              <div class="cube-scene__hint">
                <kbd class="kbd">Drag</kbd> rotate
                <kbd class="kbd">Scroll</kbd> zoom
              </div>
            </div>
          </div>

          <div class="cube-controls" role="group" aria-label="Face turn controls">
            <button type="button" class="cube-btn cube-btn--u" data-move="U" aria-label="U — Up face clockwise">
              <span class="cube-btn__face">U</span>
            </button>
            <button type="button" class="cube-btn cube-btn--u" data-move="U'" aria-label="U' — Up face counter-clockwise">
              <span class="cube-btn__face">U'</span>
            </button>
            <button type="button" class="cube-btn cube-btn--r" data-move="R" aria-label="R — Right face clockwise">
              <span class="cube-btn__face">R</span>
            </button>
            <button type="button" class="cube-btn cube-btn--r" data-move="R'" aria-label="R' — Right face counter-clockwise">
              <span class="cube-btn__face">R'</span>
            </button>
            <button type="button" class="cube-btn cube-btn--f" data-move="F" aria-label="F — Front face clockwise">
              <span class="cube-btn__face">F</span>
            </button>
            <button type="button" class="cube-btn cube-btn--f" data-move="F'" aria-label="F' — Front face counter-clockwise">
              <span class="cube-btn__face">F'</span>
            </button>
            <button type="button" class="cube-btn cube-btn--l" data-move="L" aria-label="L — Left face clockwise">
              <span class="cube-btn__face">L</span>
            </button>
            <button type="button" class="cube-btn cube-btn--l" data-move="L'" aria-label="L' — Left face counter-clockwise">
              <span class="cube-btn__face">L'</span>
            </button>
            <button type="button" class="cube-btn cube-btn--b" data-move="B" aria-label="B — Back face clockwise">
              <span class="cube-btn__face">B</span>
            </button>
            <button type="button" class="cube-btn cube-btn--b" data-move="B'" aria-label="B' — Back face counter-clockwise">
              <span class="cube-btn__face">B'</span>
            </button>
            <button type="button" class="cube-btn cube-btn--d" data-move="D" aria-label="D — Down face clockwise">
              <span class="cube-btn__face">D</span>
            </button>
            <button type="button" class="cube-btn cube-btn--d" data-move="D'" aria-label="D' — Down face counter-clockwise">
              <span class="cube-btn__face">D'</span>
            </button>
          </div>

          <div class="cube-controls" role="group" aria-label="Slice move controls (M / E / S)">
            <button type="button" class="cube-btn cube-btn--rot" data-move="M" aria-label="M — Middle slice, follows L"><span class="cube-btn__face">M</span></button>
            <button type="button" class="cube-btn cube-btn--rot" data-move="M'" aria-label="M' — Middle slice, follows L'"><span class="cube-btn__face">M'</span></button>
            <button type="button" class="cube-btn cube-btn--rot" data-move="E" aria-label="E — Equatorial slice, follows D"><span class="cube-btn__face">E</span></button>
            <button type="button" class="cube-btn cube-btn--rot" data-move="E'" aria-label="E' — Equatorial slice, follows D'"><span class="cube-btn__face">E'</span></button>
            <button type="button" class="cube-btn cube-btn--rot" data-move="S" aria-label="S — Standing slice, follows F"><span class="cube-btn__face">S</span></button>
            <button type="button" class="cube-btn cube-btn--rot" data-move="S'" aria-label="S' — Standing slice, follows F'"><span class="cube-btn__face">S'</span></button>
          </div>

          <div class="cube-controls cube-controls--rotation" role="group" aria-label="Whole-cube rotation controls (x / y / z)">
            <button type="button" class="cube-btn cube-btn--rot" data-rotate="x" aria-label="x — rotate entire cube around R/L axis"><span class="cube-btn__face">x</span></button>
            <button type="button" class="cube-btn cube-btn--rot" data-rotate="y" aria-label="y — rotate entire cube around U/D axis"><span class="cube-btn__face">y</span></button>
            <button type="button" class="cube-btn cube-btn--rot" data-rotate="z" aria-label="z — rotate entire cube around F/B axis"><span class="cube-btn__face">z</span></button>
          </div>

          <div class="cube-controls__actions flex gap-2 cube-scene__actions">
            <button type="button" class="btn btn--outline btn--sm" id="beginnerScrambleBtn" data-action="scramble" aria-label="Scramble cube">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true">
                <path d="M21 3a9 9 0 0 1 0 18M3 21a9 9 0 0 1 0-18M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
              </svg>
              Scramble
            </button>
            <button type="button" class="btn btn--primary btn--sm" id="beginnerResetBtn" data-action="reset" aria-label="Reset cube to solved">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                <path d="M3 3v5h5"/>
              </svg>
              Reset
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="section--lg section--alt" aria-labelledby="method-overview-title">
      <div class="container">
        <header class="section__header">
          <h2 id="method-overview-title" class="section__title">The 6 Steps</h2>
          <p class="section__subtitle">Solve layer by layer — no advanced concepts required.</p>
        </header>
        <div class="grid grid--3 stagger">
          <a href="#step-1" class="step-card card">
            <span class="step-card__number display">01</span>
            <h3 class="step-card__title card__title">Daisy</h3>
            <p class="step-card__description card__description">Place 4 white edge stickers around the yellow center.</p>
          </a>
          <a href="#step-2" class="step-card card">
            <span class="step-card__number display">02</span>
            <h3 class="step-card__title card__title">White Cross</h3>
            <p class="step-card__description card__description">Flip daisy down to form the white cross on bottom.</p>
          </a>
          <a href="#step-3" class="step-card card">
            <span class="step-card__number display">03</span>
            <h3 class="step-card__title card__title">White Corners</h3>
            <p class="step-card__description card__description">Solve all 4 white corner pieces.</p>
          </a>
          <a href="#step-4" class="step-card card">
            <span class="step-card__number display">04</span>
            <h3 class="step-card__title card__title">Second Layer</h3>
            <p class="step-card__description card__description">Insert 4 middle-layer edges.</p>
          </a>
          <a href="#step-5" class="step-card card">
            <span class="step-card__number display">05</span>
            <h3 class="step-card__title card__title">Yellow Cross</h3>
            <p class="step-card__description card__description">Form the yellow cross on top (Algorithm 1).</p>
          </a>
          <a href="#step-6" class="step-card card">
            <span class="step-card__number display">06</span>
            <h3 class="step-card__title card__title">Solve (OLL + PLL)</h3>
            <p class="step-card__description card__description">Orient + permute yellow corners and edges (Algorithms 2–7).</p>
          </a>
        </div>
      </div>
    </section>

    <section id="step-1" class="algo-step section--lg" aria-labelledby="step-1-title">
      <div class="container">
        <div class="algo-step__grid">
          <div class="algo-step__content">
            <span class="algo-step__number caption">Step 01</span>
            <h2 id="step-1-title" class="algo-step__title">Daisy</h2>
            <p class="algo-step__description">Goal: 4 white edge stickers surrounding the <strong>yellow center</strong> (top face). This is the setup for the white cross.</p>
            <ul class="algo-step__list">
              <li>Hold the yellow center facing up.</li>
              <li>Find white edge pieces (the ones with white).</li>
              <li>Move each white edge to sit next to the yellow center.</li>
              <li>No algorithm needed — just position them with intuition.</li>
            </ul>
            <div class="algo-step__hint">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 2"/>
                <path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span>Look for the yellow center on top, build white petals around it.</span>
            </div>
          </div>
          <div class="algo-step__visual">
            <div class="algo-step__canvas-wrapper">
              <canvas data-step-canvas="1" class="algo-step__canvas" aria-label="Daisy step visualization"></canvas>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="step-2" class="algo-step section--lg section--alt" aria-labelledby="step-2-title">
      <div class="container">
        <div class="algo-step__grid">
          <div class="algo-step__content">
            <span class="algo-step__number caption">Step 02</span>
            <h2 id="step-2-title" class="algo-step__title">White Cross</h2>
            <p class="algo-step__description">Goal: Flip the daisy down to form a white cross on the <strong>bottom face</strong> (D). Align each white edge with its center color.</p>
            <ul class="algo-step__list">
              <li>Turn each daisy edge down with F2, R2, L2, or B2.</li>
              <li>Match the side sticker to the center color.</li>
              <li>Repeat for all 4 edges until the cross is aligned.</li>
            </ul>
            <div class="algo-step__hint">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 2"/>
                <path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span>Each edge's side color must line up with its matching center.</span>
            </div>
          </div>
          <div class="algo-step__visual">
            <div class="algo-step__canvas-wrapper">
              <canvas data-step-canvas="2" class="algo-step__canvas" aria-label="White Cross step visualization"></canvas>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="step-3" class="algo-step section--lg" aria-labelledby="step-3-title">
      <div class="container">
        <div class="algo-step__grid">
          <div class="algo-step__content">
            <span class="algo-step__number caption">Step 03</span>
            <h2 id="step-3-title" class="algo-step__title">White Corners</h2>
            <p class="algo-step__description">Goal: Solve all 4 white corners. Find each white corner piece, position it above its target slot, then repeat the right-hand algorithm until it drops in.</p>
            <div class="algo-box card">
              <div class="algo-box__header">
                <span class="algo-box__label caption">Right-Hand Algorithm</span>
              </div>
              <div class="algo-box__notation" data-algo="R U R' U'">
                <span class="cube-notation__move">R</span>
                <span class="cube-notation__move">U</span>
                <span class="cube-notation__move cube-notation__move--prime">R'</span>
                <span class="cube-notation__move">U'</span>
              </div>
            </div>
            <ul class="algo-step__list">
              <li>Find a white corner; bring it above its correct slot on D.</li>
              <li>If white faces right: do <span class="cube-notation">R U R' U'</span> once or twice.</li>
              <li>If white faces front: do <span class="cube-notation">U R U' R'</span> once or twice.</li>
            </ul>
          </div>
          <div class="algo-step__visual">
            <div class="algo-step__canvas-wrapper">
              <canvas data-step-canvas="3" class="algo-step__canvas" aria-label="White Corners step visualization"></canvas>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="step-4" class="algo-step section--lg section--alt" aria-labelledby="step-4-title">
      <div class="container">
        <div class="algo-step__grid">
          <div class="algo-step__content">
            <span class="algo-step__number caption">Step 04</span>
            <h2 id="step-4-title" class="algo-step__title">Second Layer</h2>
            <p class="algo-step__description">Goal: Insert 4 middle-layer edges into the second (E) layer. Use one of two "sexy-sledge" algorithms depending on edge direction.</p>
            <div class="algo-box card">
              <div class="algo-box__header">
                <span class="algo-box__label caption">Left Insert (edge goes left)</span>
              </div>
              <div class="algo-box__notation" data-algo="U' L' U L U F U' F'">
                <span class="cube-notation__move">U'</span>
                <span class="cube-notation__move">L'</span>
                <span class="cube-notation__move">U</span>
                <span class="cube-notation__move">L</span>
                <span class="cube-notation__move">U</span>
                <span class="cube-notation__move">F</span>
                <span class="cube-notation__move">U'</span>
                <span class="cube-notation__move">F'</span>
              </div>
            </div>
            <div class="algo-box card">
              <div class="algo-box__header">
                <span class="algo-box__label caption">Right Insert (edge goes right)</span>
              </div>
              <div class="algo-box__notation" data-algo="U R U' R' U' F' U F">
                <span class="cube-notation__move">U</span>
                <span class="cube-notation__move">R</span>
                <span class="cube-notation__move">U'</span>
                <span class="cube-notation__move">R'</span>
                <span class="cube-notation__move">U'</span>
                <span class="cube-notation__move">F'</span>
                <span class="cube-notation__move">U</span>
                <span class="cube-notation__move">F</span>
              </div>
            </div>
            <ul class="algo-step__list">
              <li>Find an edge in the top layer with no yellow.</li>
              <li>Match its side color to the center, note which way it points.</li>
              <li>Apply the left or right insert algorithm.</li>
            </ul>
          </div>
          <div class="algo-step__visual">
            <div class="algo-step__canvas-wrapper">
              <canvas data-step-canvas="4" class="algo-step__canvas" aria-label="Second Layer step visualization"></canvas>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="step-5" class="algo-step section--lg" aria-labelledby="step-5-title">
      <div class="container">
        <div class="algo-step__grid">
          <div class="algo-step__content">
            <span class="algo-step__number caption">Step 05</span>
            <h2 id="step-5-title" class="algo-step__title">Yellow Cross</h2>
            <p class="algo-step__description">Goal: Form a yellow cross on top (U). Yellow corners don't need to be oriented yet — just the cross shape.</p>
            <div class="algo-box card">
              <div class="algo-box__header">
                <span class="algo-box__label caption">Algorithm 1 — Yellow Cross</span>
              </div>
              <div class="algo-box__notation" data-algo="F R U R' U' F'">
                <span class="cube-notation__move">F</span>
                <span class="cube-notation__move">R</span>
                <span class="cube-notation__move">U</span>
                <span class="cube-notation__move">R'</span>
                <span class="cube-notation__move">U'</span>
                <span class="cube-notation__move">F'</span>
              </div>
            </div>
            <ul class="algo-step__list">
              <li>Dot (0 yellow edges): do Algorithm 1 once → L-shape.</li>
              <li>L-shape: orient toward top-left, do Algorithm 1 → Line.</li>
              <li>Line (horizontal): do Algorithm 1 → Cross.</li>
            </ul>
          </div>
          <div class="algo-step__visual">
            <div class="algo-step__canvas-wrapper">
              <canvas data-step-canvas="5" class="algo-step__canvas" aria-label="Yellow Cross step visualization"></canvas>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="step-6" class="algo-step section--lg section--alt" aria-labelledby="step-6-title">
      <div class="container">
        <div class="algo-step__grid">
          <div class="algo-step__content">
            <span class="algo-step__number caption">Step 06</span>
            <h2 id="step-6-title" class="algo-step__title">Yellow Face (OLL)</h2>
            <p class="algo-step__description">Goal: Make the entire top face yellow. Two algorithms — Sune and Anti-Sune — handle every corner case.</p>

            <div class="algo-box card">
              <div class="algo-box__header"><span class="algo-box__label caption">Algorithm 2 — OLL (Sune)</span></div>
              <div class="algo-box__notation" data-algo="R U R' U R U2 R'">
                <span class="cube-notation__move">R</span><span class="cube-notation__move">U</span><span class="cube-notation__move">R'</span><span class="cube-notation__move">U</span><span class="cube-notation__move">R</span><span class="cube-notation__move">U2</span><span class="cube-notation__move">R'</span>
              </div>
            </div>

            <div class="algo-box card">
              <div class="algo-box__header"><span class="algo-box__label caption">Algorithm 3 — OLL (Anti-Sune)</span></div>
              <div class="algo-box__notation" data-algo="R' U' R U' R' U2 R">
                <span class="cube-notation__move">R'</span><span class="cube-notation__move">U'</span><span class="cube-notation__move">R</span><span class="cube-notation__move">U'</span><span class="cube-notation__move">R'</span><span class="cube-notation__move">U2</span><span class="cube-notation__move">R</span>
              </div>
            </div>

            <ul class="algo-step__list">
              <li>If yellow not all up: use Sune or Anti-Sune (Algorithms 2–3).</li>
              <li>Yellow corners don't need to be in the right place yet — only facing up.</li>
              <li>Rotate the top layer and repeat Sune until the whole top face is yellow.</li>
            </ul>
          </div>
          <div class="algo-step__visual">
            <div class="algo-step__canvas-wrapper">
              <canvas data-step-canvas="6" class="algo-step__canvas" aria-label="OLL step visualization"></canvas>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="step-7" class="algo-step section--lg" aria-labelledby="step-7-title">
      <div class="container">
        <div class="algo-step__grid">
          <div class="algo-step__content">
            <span class="algo-step__number caption">Step 07</span>
            <h2 id="step-7-title" class="algo-step__title">Permute Last Layer (PLL)</h2>
            <p class="algo-step__description">Goal: With the yellow face up, move each last-layer piece to its correct spot. Three algorithms finish the cube.</p>

            <div class="algo-box card">
              <div class="algo-box__header"><span class="algo-box__label caption">Algorithm 4 — PLL (Ua Perm)</span></div>
              <div class="algo-box__notation" data-algo="R U' R U R U R U' R' U' R2">
                <span class="cube-notation__move">R</span><span class="cube-notation__move">U'</span><span class="cube-notation__move">R</span><span class="cube-notation__move">U</span><span class="cube-notation__move">R</span><span class="cube-notation__move">U</span><span class="cube-notation__move">R</span><span class="cube-notation__move">U'</span><span class="cube-notation__move">R'</span><span class="cube-notation__move">U'</span><span class="cube-notation__move">R2</span>
              </div>
            </div>

            <div class="algo-box card">
              <div class="algo-box__header"><span class="algo-box__label caption">Algorithm 5 — PLL (Ub Perm)</span></div>
              <div class="algo-box__notation" data-algo="R2 U R U R' U' R' U' R' U R'">
                <span class="cube-notation__move">R2</span><span class="cube-notation__move">U</span><span class="cube-notation__move">R</span><span class="cube-notation__move">U</span><span class="cube-notation__move">R'</span><span class="cube-notation__move">U'</span><span class="cube-notation__move">R'</span><span class="cube-notation__move">U'</span><span class="cube-notation__move">R'</span><span class="cube-notation__move">U</span><span class="cube-notation__move">R'</span>
              </div>
            </div>

            <div class="algo-box card">
              <div class="algo-box__header"><span class="algo-box__label caption">Algorithm 6 — Corner Cycle (Clockwise)</span></div>
              <div class="algo-box__notation" data-algo="R' F R' B2 R F' R' B2 R2">
                <span class="cube-notation__move cube-notation__move--prime">R'</span><span class="cube-notation__move">F</span><span class="cube-notation__move cube-notation__move--prime">R'</span><span class="cube-notation__move">B2</span><span class="cube-notation__move">R</span><span class="cube-notation__move cube-notation__move--prime">F'</span><span class="cube-notation__move cube-notation__move--prime">R'</span><span class="cube-notation__move">B2</span><span class="cube-notation__move">R2</span>
              </div>
            </div>

            <div class="algo-box card">
              <div class="algo-box__header"><span class="algo-box__label caption">Algorithm 7 — Corner Cycle (Counter-Clockwise)</span></div>
              <div class="algo-box__notation" data-algo="R2 B2 R F R' B2 R F' R">
                <span class="cube-notation__move">R2</span><span class="cube-notation__move">B2</span><span class="cube-notation__move">R</span><span class="cube-notation__move">F</span><span class="cube-notation__move cube-notation__move--prime">R'</span><span class="cube-notation__move">B2</span><span class="cube-notation__move">R</span><span class="cube-notation__move cube-notation__move--prime">F'</span><span class="cube-notation__move">R</span>
              </div>
            </div>

            <ul class="algo-step__list">
              <li>Corners come first: turn the top layer until one corner sits in its correct place (its side colors match).</li>
              <li>Hold that corner at the front-left and apply Algorithm 6 (or 7 for the opposite direction) until every corner is solved.</li>
              <li>Then solve the edges: hold any solved edge at the back and use Algorithm 4 or 5 (Ua/Ub perm) until they match.</li>
            </ul>
            <div class="algo-step__hint">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 2"/>
                <path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span>Solved! If two pieces are swapped, apply the matching algorithm once more.</span>
            </div>
          </div>
          <div class="algo-step__visual">
            <div class="algo-step__canvas-wrapper">
              <canvas data-step-canvas="7" class="algo-step__canvas" aria-label="PLL step visualization"></canvas>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="faq section--lg" aria-labelledby="beginner-faq-title">
      <div class="container">
        <header class="section__header">
          <h2 id="beginner-faq-title" class="section__title">Beginner Method FAQ</h2>
          <p class="section__subtitle">Direct answers to the questions new cubers ask most.</p>
        </header>
        <div class="grid grid--2 stagger">
          <article class="card">
            <h3 class="card__title">How long does it take a beginner to solve a Rubik's Cube?</h3>
            <p class="card__description">Most beginners finish their first successful solve in 10–30 minutes using this method, and drop under 2 minutes after a few hours of practice. For comparison, the official world record is 2.76 seconds, set by Teodor Zajder on February 8, 2026.</p>
          </article>
          <article class="card">
            <h3 class="card__title">What is the easiest way to solve a Rubik's Cube?</h3>
            <p class="card__description">The easiest way is the beginner layer-by-layer method on this page: it breaks the solve into 6 steps and uses only about 5 short algorithms. Advanced methods like CFOP cut your time roughly in half but require memorizing 78 algorithms.</p>
          </article>
          <article class="card">
            <h3 class="card__title">How many algorithms do you need to memorize to solve the cube?</h3>
            <p class="card__description">You need about 5 algorithms for the beginner method, most of them under 8 moves long. Full CFOP requires 78 algorithms: 42 F2L cases, 57 OLL cases, and 21 PLL cases.</p>
          </article>
          <article class="card">
            <h3 class="card__title">What do the letters mean in Rubik's Cube algorithms?</h3>
            <p class="card__description">Each letter names a face you turn clockwise: U (up), D (down), L (left), R (right), F (front), B (back). An apostrophe (like R') means turn that face counterclockwise instead.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="cta section--lg section--alt" aria-labelledby="beginner-cta-title">
      <div class="container">
        <div class="cta-card card">
          <div class="cta-card__content">
            <h2 id="beginner-cta-title" class="cta-card__title">Solved your first cube?</h2>
            <p class="cta-card__description">You've got the fundamentals. Take the next step: Advanced CFOP cuts your solve time in half with smarter algorithms.</p>
            <a href="/advanced" class="btn btn--primary btn--lg">Explore Advanced CFOP</a>
          </div>
        </div>
      </div>
    </section>
  `,hc=(n,e)=>[{cubie:n.cubie,faces:[n.face]},{cubie:e.cubie,faces:[e.face]}],FL={UFR:{cubie:[1,1,1]},URB:{cubie:[1,1,-1]},ULB:{cubie:[-1,1,-1]},UFL:{cubie:[-1,1,1]}},pu={UF:{cubie:[0,1,1]},UR:{cubie:[1,1,0]},UB:{cubie:[0,1,-1]},UL:{cubie:[-1,1,0]}};function av(n){const e=[];e.push({cubie:[0,1,0],faces:[{face:"U",color:n}]});for(const t of Object.values(pu))e.push({cubie:t.cubie,faces:[{face:"U",color:n}]});for(const t of Object.values(FL))e.push({cubie:t.cubie,faces:[{face:"U",color:n}]});return e}function _o(n=[]){const e=[];for(let t=-1;t<=1;t++)for(let i=-1;i<=1;i++){if(n.some(([s,,a])=>s===t&&a===i))continue;const r=[{face:"D",color:"W"}];t===1&&r.push("R"),t===-1&&r.push("L"),i===1&&r.push("F"),i===-1&&r.push("B"),e.push({cubie:[t,-1,i],faces:r})}return e}function af(){return[...hc({cubie:[1,0,1],face:"F"},{cubie:[1,0,1],face:"R"}),...hc({cubie:[-1,0,1],face:"F"},{cubie:[-1,0,1],face:"L"}),...hc({cubie:[1,0,-1],face:"B"},{cubie:[1,0,-1],face:"R"}),...hc({cubie:[-1,0,-1],face:"B"},{cubie:[-1,0,-1],face:"L"})]}const of=()=>[{cubie:[0,0,1],faces:["F"]},{cubie:[1,0,0],faces:["R"]},{cubie:[0,0,-1],faces:["B"]},{cubie:[-1,0,0],faces:["L"]}],NL=n=>[{cubie:[0,1,0],faces:[{face:"U",color:n}]},...Object.values(pu).map(e=>({cubie:e.cubie,faces:[{face:"U",color:n}]}))],IL={UF:"F",UR:"R",UB:"B",UL:"L"},kL={F2L:{default:[{cubie:[0,0,1],faces:["F"]},{cubie:[1,0,0],faces:["R"]},..._o([[1,-1,1]]),{cubie:[1,-1,1],faces:[{face:"D",color:"W"},"F","R"]},{cubie:[1,0,1],faces:["F","R"]}]},OLL:{default:[..._o(),...of(),...af(),...av("Y")]},PLL:{default:[..._o(),...of(),...af(),...av("Y"),...Object.entries(pu).map(([n,e])=>({cubie:e.cubie,faces:[{face:"U",color:"Y"},IL[n]]})),{cubie:[1,1,1],faces:["F","R"]},{cubie:[1,1,-1],faces:["R","B"]},{cubie:[-1,1,-1],faces:["B","L"]},{cubie:[-1,1,1],faces:["L","F"]}]},CROSS:{default:[{cubie:[0,-1,0],faces:[{face:"D",color:"W"}]},{cubie:[0,-1,1],faces:[{face:"D",color:"W"}]},{cubie:[1,-1,0],faces:[{face:"D",color:"W"}]},{cubie:[0,-1,-1],faces:[{face:"D",color:"W"}]},{cubie:[-1,-1,0],faces:[{face:"D",color:"W"}]}]},DAISY:{default:[{cubie:[0,1,0],faces:[{face:"U",color:"Y"}]},...Object.values(pu).map(n=>({cubie:n.cubie,faces:[{face:"U",color:"W"}]}))]},FIRST_LAYER:{default:[..._o()]},SECOND_LAYER:{default:[..._o(),...of(),...af()]},TOP_CROSS:{default:[...NL("Y")]}};function Wa(n){const e=kL[n];return e?e.default:null}const OL={1:{shape:"DAISY",view:"top"},2:{shape:"CROSS",view:"bottom"},3:{shape:"FIRST_LAYER",view:"bottom"},4:{shape:"SECOND_LAYER",view:"f2l"},5:{shape:"TOP_CROSS",view:"top"},6:{shape:"OLL",view:"top"},7:{shape:"PLL",view:"default"}};function BL(){const n=document.querySelectorAll("[data-step-canvas]"),e=new Map,t=new Map;n.forEach(o=>{const l=parseInt(o.dataset.stepCanvas,10),c=OL[l]||{},u=new Ja(o,{cubieSize:.9,gap:.1,rotationDuration:.35,ambient:!1,view:c.view||"default"}),d=Wa(c.shape);d&&u.showShape(d),e.set(l,u),t.set(l,c.shape||null)});function i(o,l){return Wa(o.dataset.shape||t.get(l))}document.querySelectorAll(".algo-box__notation[data-algo]").forEach(o=>{var v;const l=o.dataset.algo,c=o.closest(".algo-step");if(!c)return;const u=parseInt(((v=c.querySelector("[data-step-canvas]"))==null?void 0:v.dataset.stepCanvas)||"0",10),d=e.get(u);if(!d)return;const f=document.createElement("button");f.type="button",f.className="algo-box__display btn btn--outline btn--xs",f.innerHTML=`
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" aria-hidden="true">
        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
      Display
    `,f.setAttribute("aria-label",`Display case: ${l}`),f.addEventListener("click",()=>{d.setupCase(l,i(o,u))});const p=document.createElement("button");p.type="button",p.className="algo-box__play btn btn--primary btn--xs",p.innerHTML=`
      <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
        <path d="M8 5v14l11-7z"/>
      </svg>
      Play
    `,p.setAttribute("aria-label",`Play algorithm: ${l}`);const g=document.createElement("button");g.type="button",g.className="algo-box__stop btn btn--outline btn--xs",g.innerHTML=`
      <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
        <rect x="5" y="5" width="14" height="14" rx="2"/>
      </svg>
      Stop
    `,g.setAttribute("aria-label",`Stop algorithm: ${l}`),g.disabled=!0;const m=document.createElement("select");m.className="algo-box__speed",m.setAttribute("aria-label",`Playback speed: ${l}`),[[.5,"0.5×"],[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]].forEach(([x,S])=>{const M=document.createElement("option");M.value=String(x),M.textContent=S,x===1&&(M.selected=!0),m.appendChild(M)}),m.addEventListener("change",()=>d.setSpeed(m.value)),o.parentElement.insertBefore(p,o.nextSibling),o.parentElement.insertBefore(g,p.nextSibling),o.parentElement.insertBefore(m,g.nextSibling),o.parentElement.insertBefore(f,m.nextSibling);let _=!1;const h=()=>{_=!1,p.disabled=!1,g.disabled=!0,p.innerHTML=`
        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
          <path d="M8 5v14l11-7z"/>
        </svg>
        Replay
      `};g.addEventListener("click",()=>{d.stop(),h()}),p.addEventListener("click",()=>{_||(_=!0,d.setSpeed(m.value),g.disabled=!1,p.disabled=!0,p.innerHTML=`
        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true" class="anim-spin">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="30 30"/>
        </svg>
        Playing...
      `,d.setupCase(l,i(o,u)),setTimeout(()=>{a(d,l,()=>{h()})},60))})}),document.querySelectorAll(".drill-card__btn[data-algo]").forEach(o=>{o.addEventListener("click",()=>{var f;const l=o.dataset.algo,c=o.closest(".algo-step");if(!c)return;const u=parseInt(((f=c.querySelector("[data-step-canvas]"))==null?void 0:f.dataset.stepCanvas)||"0",10),d=e.get(u);d&&a(d,l)})});function a(o,l,c){const u=l.trim().split(/\s+/).filter(Boolean);let d=0;const f=()=>{if(d>=u.length){c&&c();return}const p=u[d++];o.rotateFace(p,f)};f()}return()=>{e.forEach(o=>o.destroy())}}function zL(){return z.useEffect(()=>{const n=BL(),e=ob();return()=>{n&&n(),e&&e()}},[]),y.jsx("div",{dangerouslySetInnerHTML:{__html:DL}})}const GL=`
    <section class="hero section--lg" aria-labelledby="advanced-hero-title">
      <div class="container">
        <div class="hero__content">
          <span class="hero__badge badge badge--medium">Level 03</span>
          <h1 id="advanced-hero-title" class="hero__title display">Advanced CFOP</h1>
          <p class="hero__subtitle section__subtitle body-lg">Cross, F2L, OLL, PLL — the speedcubing standard. 57 OLL + 21 PLL + intuitive F2L. All with interactive 3D playback.</p>
          <nav class="progress-nav" aria-label="Learning progress">
            <a href="/learn" class="progress-nav__item">
              <span class="progress-nav__number">01</span>
              <span class="progress-nav__label">Learn</span>
            </a>
            <a href="/beginner" class="progress-nav__item">
              <span class="progress-nav__number">02</span>
              <span class="progress-nav__label">Beginner</span>
            </a>
            <a href="/advanced" class="progress-nav__item progress-nav__item--current" aria-current="step">
              <span class="progress-nav__number">03</span>
              <span class="progress-nav__label">Advanced</span>
            </a>
            <a href="/pro" class="progress-nav__item">
              <span class="progress-nav__number">04</span>
              <span class="progress-nav__label">Pro</span>
            </a>
          </nav>
        </div>
      </div>
    </section>

        <section class="section--lg" aria-labelledby="algo-search-title">
      <div class="container">
        <header class="section__header">
          <h2 id="algo-search-title" class="section__title">Search Algorithms</h2>
          <p class="section__subtitle">Find any F2L, OLL, or PLL case by name, notation, or description.</p>
        </header>
        <div class="algo-search-bar">
          <input id="algo-search" type="search" autocomplete="off" spellcheck="false"
                 placeholder="Search algorithms &mdash; e.g. Sune, Ua perm, F2L 21..."
                 aria-label="Search algorithms across F2L, OLL and PLL" />
          <span id="algo-search-count" class="algo-search-count" role="status" aria-live="polite"></span>
        </div>
      </div>
    </section>

    <section class="section--lg section--alt" aria-labelledby="cfop-overview-title">
      <div class="container">
        <header class="section__header">
          <h2 id="cfop-overview-title" class="section__title">CFOP Stages</h2>
          <p class="section__subtitle">Four stages, from cross to solved. Master each before moving on.</p>
        </header>
        <div class="grid grid--4 stagger">
          <a href="#cross" class="cfop-card card">
            <span class="cfop-card__number display">C</span>
            <h3 class="cfop-card__title card__title">Cross</h3>
            <p class="cfop-card__description card__description">Intuitive bottom cross in 8 moves avg. Color-neutral preferred.</p>
          </a>
          <a href="#f2l" class="cfop-card card">
            <span class="cfop-card__number display">F2L</span>
            <h3 class="cfop-card__title card__title">F2L</h3>
            <p class="cfop-card__description card__description">42 standard cases. Pair corners/edges, insert to slots. 4 slots.</p>
          </a>
          <a href="#oll" class="cfop-card card">
            <span class="cfop-card__number display">O</span>
            <h3 class="cfop-card__title card__title">OLL</h3>
            <p class="cfop-card__description card__description">57 algorithms orient last layer. Learn 2-look first (10 algs).</p>
          </a>
          <a href="#pll" class="cfop-card card">
            <span class="cfop-card__number display">P</span>
            <h3 class="cfop-card__title card__title">PLL</h3>
            <p class="cfop-card__description card__description">21 algorithms permute last layer. Learn all for full CFOP.</p>
          </a>
        </div>
      </div>
    </section>

    <section id="cross" class="section--lg" aria-labelledby="cross-title">
      <div class="container">
        <header class="section__header">
          <h2 id="cross-title" class="section__title">Cross</h2>
          <p class="section__subtitle">The foundation of every solve. Plan in inspection, execute blind.</p>
        </header>
        <div class="cross-guide grid grid--2 stagger">
          <div class="cross-guide__content">
            <h3 class="cross-guide__title">Color-Neutral Cross</h3>
            <p class="cross-guide__description">Start on any color. Best cross = fewest moves (avg 6–8). Look for easy edges during 15-second inspection.</p>
            <ul class="cross-guide__list">
              <li><strong>Opposite colors:</strong> White/Yellow, Red/Orange, Blue/Green</li>
              <li><strong>Key technique:</strong> Keyhole / multi-slot for extra efficiency</li>
              <li><strong>Practice:</strong> Solve cross blindfolded (just close eyes after inspection)</li>
            </ul>
            <div class="algo-box card">
              <div class="algo-box__header"><span class="algo-box__label caption">Example: White Cross (scramble)</span></div>
              <div class="algo-box__notation" data-algo="F2 U L R' D2">
                <span class="cube-notation__move">F2</span>
                <span class="cube-notation__move">U</span>
                <span class="cube-notation__move">L</span>
                <span class="cube-notation__move">R'</span>
                <span class="cube-notation__move">D2</span>
              </div>
            </div>
          </div>
          <div class="cross-guide__visual">
            <canvas id="cross-canvas" class="algo-canvas" data-algo="F2 U L R' D2" aria-label="Cross example visualization"></canvas>
          </div>
        </div>
      </div>
    </section>

    <section id="f2l" class="section--xl section--alt" aria-labelledby="f2l-title">
      <div class="container">
        <header class="section__header">
          <h2 id="f2l-title" class="section__title">F2L — First Two Layers</h2>
          <p class="section__subtitle">42 standard cases. Intuitive pairing, then insert. Master these for sub-20.</p>
        </header>
        <div class="tabs" role="tablist" aria-label="F2L case categories">
          <button role="tab" class="tab-btn tab-btn--active" aria-selected="true" aria-controls="f2l-basic" id="tab-basic">Basic (1–12)</button>
          <button role="tab" class="tab-btn" aria-selected="false" aria-controls="f2l-advanced" id="tab-advanced">Advanced (13–42)</button>
          <button role="tab" class="tab-btn" aria-selected="false" aria-controls="f2l-special" id="tab-special">Special Cases</button>
        </div>

        <div role="tabpanel" id="f2l-basic" class="tab-panel tab-panel--active" aria-labelledby="tab-basic">
          <div class="algo-grid stagger" id="f2l-basic-grid">
            <!-- Populated by JS -->
          </div>
        </div>

        <div role="tabpanel" id="f2l-advanced" class="tab-panel" aria-labelledby="tab-advanced" hidden>
          <div class="algo-grid stagger" id="f2l-advanced-grid">
            <!-- Populated by JS -->
          </div>
        </div>

        <div role="tabpanel" id="f2l-special" class="tab-panel" aria-labelledby="tab-special" hidden>
          <div class="algo-grid stagger" id="f2l-special-grid">
            <!-- Populated by JS -->
          </div>
        </div>
      </div>
    </section>

    <section id="oll" class="section--xl" aria-labelledby="oll-title">
      <div class="container">
        <header class="section__header">
          <h2 id="oll-title" class="section__title">OLL — Orientation of Last Layer</h2>
          <p class="section__subtitle">57 cases to orient all yellow stickers up. Learn 2-look OLL (10 algs) first.</p>
        </header>
        <div class="tabs" role="tablist" aria-label="OLL case categories">
          <button role="tab" class="tab-btn tab-btn--active" aria-selected="true" aria-controls="oll-2look" id="tab-oll-2look">2-Look OLL (10)</button>
          <button role="tab" class="tab-btn" aria-selected="false" aria-controls="oll-full" id="tab-oll-full">Full OLL (57)</button>
        </div>

        <div role="tabpanel" id="oll-2look" class="tab-panel tab-panel--active" aria-labelledby="tab-oll-2look">
          <h3 class="oll-section-title">Step 1: Orient Edges (3 algs)</h3>
          <div class="algo-grid stagger" id="oll-edges-grid">
            <!-- Populated by JS -->
          </div>
          <h3 class="oll-section-title mt-8">Step 2: Orient Corners (7 algs)</h3>
          <div class="algo-grid stagger" id="oll-corners-grid">
            <!-- Populated by JS -->
          </div>
        </div>

        <div role="tabpanel" id="oll-full" class="tab-panel" aria-labelledby="tab-oll-full" hidden>
          <div class="algo-grid stagger" id="oll-full-grid">
            <!-- Populated by JS -->
          </div>
        </div>
      </div>
    </section>

    <section id="pll" class="section--xl section--alt" aria-labelledby="pll-title">
      <div class="container">
        <header class="section__header">
          <h2 id="pll-title" class="section__title">PLL — Permutation of Last Layer</h2>
          <p class="section__subtitle">21 cases to permute last layer pieces. All required for full CFOP.</p>
        </header>
        <div class="tabs" role="tablist" aria-label="PLL case categories">
          <button role="tab" class="tab-btn tab-btn--active" aria-selected="true" aria-controls="pll-edges" id="tab-pll-edges">Edge Perms (4)</button>
          <button role="tab" class="tab-btn" aria-selected="false" aria-controls="pll-corners" id="tab-pll-corners">Corner Perms (6)</button>
          <button role="tab" class="tab-btn" aria-selected="false" aria-controls="pll-g" id="tab-pll-g">G-Perms (4)</button>
          <button role="tab" class="tab-btn" aria-selected="false" aria-controls="pll-other" id="tab-pll-other">Other (7)</button>
        </div>

        <div role="tabpanel" id="pll-edges" class="tab-panel tab-panel--active" aria-labelledby="tab-pll-edges">
          <div class="algo-grid stagger" id="pll-edges-grid">
            <!-- Populated by JS -->
          </div>
        </div>

        <div role="tabpanel" id="pll-corners" class="tab-panel" aria-labelledby="tab-pll-corners" hidden>
          <div class="algo-grid stagger" id="pll-corners-grid">
            <!-- Populated by JS -->
          </div>
        </div>

        <div role="tabpanel" id="pll-g" class="tab-panel" aria-labelledby="tab-pll-g" hidden>
          <div class="algo-grid stagger" id="pll-g-grid">
            <!-- Populated by JS -->
          </div>
        </div>

        <div role="tabpanel" id="pll-other" class="tab-panel" aria-labelledby="tab-pll-other" hidden>
          <div class="algo-grid stagger" id="pll-other-grid">
            <!-- Populated by JS -->
          </div>
        </div>
      </div>
    </section>

    <section class="cta section--lg section--alt" aria-labelledby="advanced-cta-title">
      <div class="container">
        <div class="cta-card card">
          <div class="cta-card__content">
            <h2 id="advanced-cta-title" class="cta-card__title">Mastered CFOP?</h2>
            <p class="cta-card__description">Sub-15 is within reach. Go Pro: finger tricks, One-Handed, Blindfolded, COLL/ZBLL, competition prep.</p>
            <a href="/pro" class="btn btn--primary btn--lg">Enter Pro Level</a>
          </div>
        </div>
      </div>
    </section>
  `,Lc={basic:[{id:1,name:"Case 1: Basic Insert",algo:"U R U' R'",difficulty:"easy",description:"Corner on top, edge on top, paired correctly"},{id:2,name:"Case 2: Mirror of 1",algo:"U' F' U F",difficulty:"easy",description:"Mirror of Case 1 for left slot"},{id:3,name:"Case 3: Basic Insert (alt)",algo:"R U R'",difficulty:"easy",description:"Corner and edge already paired, just insert"},{id:4,name:"Case 4: Mirror of 3",algo:"F' U' F",difficulty:"easy",description:"Mirror of Case 3 for left slot"},{id:5,name:"Case 5: Split Pair",algo:"U' R U R'",difficulty:"easy",description:"Corner and edge separated, simple insert"},{id:6,name:"Case 6: Mirror of 5",algo:"U F' U' F",difficulty:"easy",description:"Mirror of Case 5"},{id:7,name:"Case 7: Connected Pair",algo:"R U' R'",difficulty:"easy",description:"Corner and edge connected on top"},{id:8,name:"Case 8: Mirror of 7",algo:"F' U F",difficulty:"easy",description:"Mirror of Case 7"},{id:9,name:"Case 9: Simple Case",algo:"U R U' R' U R U' R'",difficulty:"medium",description:"Two-gen insert with setup"},{id:10,name:"Case 10: Mirror of 9",algo:"U' F' U F U' F' U F",difficulty:"medium",description:"Mirror of Case 9"},{id:11,name:"Case 11: Keyhole-ish",algo:"R U2 R' U' R U R'",difficulty:"medium",description:"Corner on top with edge in slot"},{id:12,name:"Case 12: Mirror of 11",algo:"F' U2 F U F' U' F",difficulty:"medium",description:"Mirror of Case 11"}],advanced:[{id:13,name:"Case 13",algo:"U R U' R' U2 R U' R'",difficulty:"medium",description:"Corner on top, edge in wrong place"},{id:14,name:"Case 14",algo:"U' F' U F U2 F' U F",difficulty:"medium",description:"Mirror of 13"},{id:15,name:"Case 15",algo:"R U' R' U R U' R'",difficulty:"medium",description:"Corner pointing up, edge on top"},{id:16,name:"Case 16",algo:"F' U F U' F' U F",difficulty:"medium",description:"Mirror of 15"},{id:17,name:"Case 17",algo:"U R U2 R' U' R U R'",difficulty:"medium",description:"Corner on top, edge in middle layer"},{id:18,name:"Case 18",algo:"U' F' U2 F U F' U' F",difficulty:"medium",description:"Mirror of 17"},{id:19,name:"Case 19",algo:"R U2 R' U R U' R'",difficulty:"medium",description:"Corner on top, edge in slot but flipped"},{id:20,name:"Case 20",algo:"F' U2 F U' F' U F",difficulty:"medium",description:"Mirror of 19"},{id:21,name:"Case 21",algo:"U R U R' U' R U' R'",difficulty:"medium",description:"Corner in slot, edge on top"},{id:22,name:"Case 22",algo:"U' F' U' F U F' U F",difficulty:"medium",description:"Mirror of 21"},{id:23,name:"Case 23",algo:"R U R' U R U' R'",difficulty:"medium",description:"Corner on top, edge in U layer"},{id:24,name:"Case 24",algo:"F' U' F U' F' U F",difficulty:"medium",description:"Mirror of 23"},{id:25,name:"Case 25",algo:"U R U2 R' U R U' R'",difficulty:"hard",description:"Difficult case, corner twisted"},{id:26,name:"Case 26",algo:"U' F' U2 F U' F' U F",difficulty:"hard",description:"Mirror of 25"},{id:27,name:"Case 27",algo:"R U' R' U2 R U' R'",difficulty:"hard",description:"Corner on top, edge in D layer"},{id:28,name:"Case 28",algo:"F' U F U2 F' U F",difficulty:"hard",description:"Mirror of 27"},{id:29,name:"Case 29",algo:"U R U' R' U' R U R'",difficulty:"hard",description:"Complex insertion with setup"},{id:30,name:"Case 30",algo:"U' F' U F U F' U' F",difficulty:"hard",description:"Mirror of 29"},{id:31,name:"Case 31",algo:"R U R' U2 R U' R'",difficulty:"hard",description:"Corner in D layer, edge on top"},{id:32,name:"Case 32",algo:"F' U' F U2 F' U F",difficulty:"hard",description:"Mirror of 31"},{id:33,name:"Case 33",algo:"R U' R' U R U' R'",difficulty:"hard",description:"Both pieces in U layer, separated"},{id:34,name:"Case 34",algo:"F' U F U' F' U F",difficulty:"hard",description:"Mirror of 33"},{id:35,name:"Case 35",algo:"U R U2 R2 F R F'",difficulty:"hard",description:"Uses F move for efficiency"},{id:36,name:"Case 36",algo:"U' F' U2 F2 R' F' R",difficulty:"hard",description:"Mirror of 35"},{id:37,name:"Case 37",algo:"R U' R' U R U2 R'",difficulty:"hard",description:"Corner on top, edge in middle"},{id:38,name:"Case 38",algo:"F' U F U' F' U2 F",difficulty:"hard",description:"Mirror of 37"},{id:39,name:"Case 39",algo:"U R U' R' U2 R U' R'",difficulty:"hard",description:"Complex multi-step case"},{id:40,name:"Case 40",algo:"U' F' U F U2 F' U F",difficulty:"hard",description:"Mirror of 39"},{id:41,name:"Case 41",algo:"R U' R' U2 R U' R'",difficulty:"hard",description:"Corner twisted in place"},{id:42,name:"Case 42",algo:"F' U F U2 F' U F",difficulty:"hard",description:"Mirror of 41"}],special:[{id:"ms1",name:"Multi-Slot 1",algo:"R U R' U' R U R'",difficulty:"medium",description:"Solve two pairs simultaneously"},{id:"ms2",name:"Multi-Slot 2",algo:"U R U' R' U R U' R'",difficulty:"medium",description:"Insert pair while setting up next"},{id:"kh1",name:"Keyhole Insert",algo:"R U R'",difficulty:"easy",description:"Use empty slot as keyhole"},{id:"kh2",name:"Keyhole with Edge",algo:"R U' R' U R U R'",difficulty:"medium",description:"Keyhole with edge already in place"},{id:"ck1",name:"Corner Only",algo:"R U R' U' R U R'",difficulty:"medium",description:"Corner twisted, edge already solved"},{id:"ck2",name:"Edge Only",algo:"U R U' R'",difficulty:"easy",description:"Edge in wrong slot, corner solved"}]},Ac={edges:[{id:"E1",name:"Dot → Cross",algo:"F R U R' U' F' f R U R' U' f'",difficulty:"medium",description:"No edges oriented"},{id:"E2",name:"Line → Cross",algo:"F R U R' U' F'",difficulty:"easy",description:"Two opposite edges oriented"},{id:"E3",name:"L → Cross",algo:"f R U R' U' f'",difficulty:"easy",description:"Two adjacent edges oriented"}],corners:[{id:"C1",name:"Sune",algo:"R U R' U R U2 R'",difficulty:"easy",description:"3 corners need orientation (OLL 27)"},{id:"C2",name:"Anti-Sune",algo:"R U2 R' U' R U' R'",difficulty:"easy",description:"3 corners, mirror of Sune (OLL 26)"},{id:"C3",name:"U / Headlights",algo:"R2 D R' U2 R D' R' U2 R'",difficulty:"medium",description:"2 corners adjacent (OLL 21-22)"},{id:"C4",name:"T",algo:"r U R' U' r' F R F'",difficulty:"medium",description:"2 corners opposite (OLL 23-24)"},{id:"C5",name:"L / Bowtie",algo:"F R' F' r U R U' r'",difficulty:"medium",description:"2 corners, L-shape (OLL 49-50)"},{id:"C6",name:"Pi / Air Jeff",algo:"R U2 R2 U' R2 U' R2 U2 R",difficulty:"hard",description:"No corners oriented (OLL 35-36)"},{id:"C7",name:"H",algo:"R U R' U R U' R' U R U2 R'",difficulty:"hard",description:"2 corners opposite, 2 oriented (OLL 25)"}],full:[{id:1,name:"OLL 1",algo:"R U2 R2 F R F' U2 R' F R F'",difficulty:"hard",description:"Dot - no edges oriented"},{id:2,name:"OLL 2",algo:"F R U R' U' F' f R U R' U' f'",difficulty:"hard",description:"Dot - no edges oriented"},{id:3,name:"OLL 3",algo:"f R U R' U' f' U' F R U R' U' F'",difficulty:"hard",description:"Dot - no edges oriented"},{id:4,name:"OLL 4",algo:"f R U R' U' f' U F R U R' U' F'",difficulty:"hard",description:"Dot - no edges oriented"},{id:5,name:"OLL 5",algo:"r' U2 R U R' U r",difficulty:"easy",description:"Square shape"},{id:6,name:"OLL 6",algo:"r U2 R' U' R U' r'",difficulty:"easy",description:"Square shape"},{id:7,name:"OLL 7",algo:"r U R' U R U2 r'",difficulty:"easy",description:"Lightning shape"},{id:8,name:"OLL 8",algo:"r' U' R U' R' U2 r",difficulty:"easy",description:"Lightning shape"},{id:9,name:"OLL 9",algo:"R U R' U' R' F R R U R' U' F'",difficulty:"hard",description:"Fish shape"},{id:10,name:"OLL 10",algo:"R U R' U R' F R F' R U2 R'",difficulty:"hard",description:"Fish shape"},{id:11,name:"OLL 11",algo:"M R U R' U R U2 R' U M'",difficulty:"medium",description:"Lightning shape"},{id:12,name:"OLL 12",algo:"M' R' U' R U' R' U2 R U' M",difficulty:"medium",description:"Lightning shape"},{id:13,name:"OLL 13",algo:"F U R U2 R' U' R U R' F'",difficulty:"medium",description:"Knight move shape"},{id:14,name:"OLL 14",algo:"R' F R U R' F' R F U' F'",difficulty:"medium",description:"Knight move shape"},{id:15,name:"OLL 15",algo:"r' U' r R' U' R U r' U r",difficulty:"medium",description:"Knight move shape"},{id:16,name:"OLL 16",algo:"r U r' R U R' U' r U' r'",difficulty:"medium",description:"Knight move shape"},{id:17,name:"OLL 17",algo:"R U R' U R' F R F' U2 R' F R F'",difficulty:"hard",description:"Dot - no edges oriented"},{id:18,name:"OLL 18",algo:"R U2 R' R' F R F' U2 M' U R U' r'",difficulty:"hard",description:"Dot - no edges oriented"},{id:19,name:"OLL 19",algo:"M U R U R' U' M' R' F R F'",difficulty:"hard",description:"Dot - no edges oriented"},{id:20,name:"OLL 20",algo:"r U R' U' M2 U R U' R' U' M'",difficulty:"hard",description:"Dot - no edges oriented"},{id:21,name:"OLL 21",algo:"R U R' U R U' R' U R U2 R'",difficulty:"hard",description:"Corner orientation only"},{id:22,name:"OLL 22",algo:"R U2 R2 U' R2 U' R2 U2 R",difficulty:"medium",description:"Corner orientation only"},{id:23,name:"OLL 23",algo:"R2 D R' U2 R D' R' U2 R'",difficulty:"medium",description:"Corner orientation only"},{id:24,name:"OLL 24",algo:"r U R' U' r' F R F'",difficulty:"medium",description:"Corner orientation only"},{id:25,name:"OLL 25",algo:"F' r U R' U' r' F R",difficulty:"medium",description:"Corner orientation only"},{id:26,name:"OLL 26",algo:"R U2 R' U' R U' R'",difficulty:"easy",description:"Corner orientation only"},{id:27,name:"OLL 27",algo:"R U R' U R U2 R'",difficulty:"easy",description:"Corner orientation only"},{id:28,name:"OLL 28",algo:"r U R' U' M U R U' R'",difficulty:"medium",description:"?"},{id:29,name:"OLL 29",algo:"R U R' U' R U' R' F' U' F R U R'",difficulty:"hard",description:"Awkward shape"},{id:30,name:"OLL 30",algo:"F U R U2 R' U' R U2 R' U' F'",difficulty:"hard",description:"Awkward shape"},{id:31,name:"OLL 31",algo:"R' U' F U R U' R' F' R",difficulty:"medium",description:"P shape"},{id:32,name:"OLL 32",algo:"S R U R' U' R' F R f'",difficulty:"medium",description:"P shape"},{id:33,name:"OLL 33",algo:"R U R' U' R' F R F'",difficulty:"medium",description:"T shape"},{id:34,name:"OLL 34",algo:"R U R2 U' R' F R U R U' F'",difficulty:"hard",description:"C shape"},{id:35,name:"OLL 35",algo:"R U2 R2 F R F' R U2 R'",difficulty:"medium",description:"Fish shape"},{id:36,name:"OLL 36",algo:"L' U' L U' L' U L U L F' L' F",difficulty:"hard",description:"W shape"},{id:37,name:"OLL 37",algo:"F R U' R' U' R U R' F'",difficulty:"medium",description:"Fish shape"},{id:38,name:"OLL 38",algo:"R U R' U R U' R' U' R' F R F'",difficulty:"hard",description:"W shape"},{id:39,name:"OLL 39",algo:"L F' L' U' L U F U' L'",difficulty:"medium",description:"Lightning shape"},{id:40,name:"OLL 40",algo:"R' F R U R' U' F' U R",difficulty:"medium",description:"Lightning shape"},{id:41,name:"OLL 41",algo:"R U R' U R U2 R' F R U R' U' F'",difficulty:"hard",description:"Awkward shape"},{id:42,name:"OLL 42",algo:"R' U' R U' R' U2 R F R U R' U' F'",difficulty:"hard",description:"Awkward shape"},{id:43,name:"OLL 43",algo:"R' U' F' U F R",difficulty:"easy",description:"P shape"},{id:44,name:"OLL 44",algo:"f R U R' U' f'",difficulty:"easy",description:"P shape"},{id:45,name:"OLL 45",algo:"F R U R' U' F'",difficulty:"easy",description:"T shape"},{id:46,name:"OLL 46",algo:"R' U' R' F R F' U R",difficulty:"medium",description:"C shape"},{id:47,name:"OLL 47",algo:"F' L' U' L U L' U' L U F",difficulty:"medium",description:"L shape"},{id:48,name:"OLL 48",algo:"F R U R' U' R U R' U' F'",difficulty:"medium",description:"L shape"},{id:49,name:"OLL 49",algo:"r U' r2 U r2 U r2 U' r",difficulty:"medium",description:"L shape"},{id:50,name:"OLL 50",algo:"r' U r2 U' r2 U' r2 U r'",difficulty:"medium",description:"L shape"},{id:51,name:"OLL 51",algo:"f R U R' U' R U R' U' f'",difficulty:"medium",description:"Line shape"},{id:52,name:"OLL 52",algo:"R' F' U' F U' R U R' U R",difficulty:"medium",description:"Line shape"},{id:53,name:"OLL 53",algo:"r' U' R U' R' U R U' R' U2 r",difficulty:"hard",description:"L shape"},{id:54,name:"OLL 54",algo:"r U R' U R U' R' U R U2 r'",difficulty:"hard",description:"L shape"},{id:55,name:"OLL 55",algo:"R U2 R2 U' R U' R' U2 F R F'",difficulty:"hard",description:"Line shape"},{id:56,name:"OLL 56",algo:"r U r' U R U' R' U R U' R' r U' r'",difficulty:"hard",description:"Line shape"},{id:57,name:"OLL 57",algo:"R U R' U' M' U R U' r'",difficulty:"medium",description:"?"}]},Eo={edges:[{id:"Ua",name:"Ua Perm",algo:"R U' R U R U R U' R' U' R2",difficulty:"medium",description:"Cycle 3 edges clockwise"},{id:"Ub",name:"Ub Perm",algo:"R2 U R U R' U' R' U' R' U R'",difficulty:"medium",description:"Cycle 3 edges counter-clockwise"},{id:"H",name:"H Perm",algo:"M2 U M2 U2 M2 U M2",difficulty:"medium",description:"Swap opposite edges"},{id:"Z",name:"Z Perm",algo:"M2 U M2 U M' U2 M2 U2 M' U2",difficulty:"hard",description:"Swap adjacent edges"}],corners:[{id:"Aa",name:"Aa Perm",algo:"x R' U R' D2 R U' R' D2 R2 x'",difficulty:"hard",description:"Cycle 3 corners clockwise"},{id:"Ab",name:"Ab Perm",algo:"x R2 D2 R U R' D2 R U' R x'",difficulty:"hard",description:"Cycle 3 corners counter-clockwise"},{id:"E",name:"E Perm",algo:"x' R U' R' D R U R' D' R U R' D R U' R' D' x",difficulty:"hard",description:"Swap opposite corners + edges"},{id:"F",name:"F Perm",algo:"R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R",difficulty:"hard",description:"Swap adjacent corners + edges"},{id:"Jb",name:"Jb Perm",algo:"R U R' F' R U R' U' R' F R2 U' R'",difficulty:"medium",description:"Swap 2 corners + 2 edges (J perm)"},{id:"Y",name:"Y Perm",algo:"F R U' R' U' R U R' F' R U R' U' R' F R F'",difficulty:"hard",description:"Swap diagonal corners + edges"}],gPerms:[{id:"Ga",name:"Ga Perm",algo:"R2 U R' U R' U' R U' R2 D U' R' U R D'",difficulty:"hard",description:"G perm variant A"},{id:"Gb",name:"Gb Perm",algo:"R' U' R U D' R2 U R' U R U' R U' R2 D",difficulty:"hard",description:"G perm variant B"},{id:"Gc",name:"Gc Perm",algo:"R2 U' R U' R U R' U R2 D' U R U' R' D",difficulty:"hard",description:"G perm variant C"},{id:"Gd",name:"Gd Perm",algo:"R U R' U' D R2 U' R U' R' U R' U R2 D'",difficulty:"hard",description:"G perm variant D"}],other:[{id:"T",name:"T Perm",algo:"R U R' U' R' F R2 U' R' U' R U R' F'",difficulty:"hard",description:"Swap 2 corners + 2 edges (T shape)"},{id:"Ja",name:"Ja Perm",algo:"R' U L' U2 R U' R' U2 R L",difficulty:"medium",description:"Swap 2 corners + 2 edges (J perm mirror)"},{id:"Ra",name:"Ra Perm",algo:"R U' R' U' R U R D R' U' R D' R' U2 R' U'",difficulty:"hard",description:"Swap 2 corners + 2 edges (R perm)"},{id:"Rb",name:"Rb Perm",algo:"R' U R U R' U' R' D' R U R' D R U2 R",difficulty:"hard",description:"Swap 2 corners + 2 edges (R perm mirror)"},{id:"V",name:"V Perm",algo:"R' U R' U' R' U' R' U R U R2",difficulty:"hard",description:"Swap 2 corners + 2 edges (V shape)"},{id:"N",name:"N Perm",algo:"R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'",difficulty:"hard",description:"Swap diagonal corners + edges"},{id:"Na",name:"Na Perm",algo:"R' U R U' R' F' U' F R U R' F R' F' R U' R",difficulty:"hard",description:"N perm variant A"}]};function HL(){const n=[];return Object.entries(Lc).forEach(([e,t])=>{t.forEach(i=>n.push({...i,category:`F2L-${e}`,type:"F2L"}))}),Object.entries(Ac).forEach(([e,t])=>{t.forEach(i=>n.push({...i,category:`OLL-${e}`,type:"OLL"}))}),Object.entries(Eo).forEach(([e,t])=>{t.forEach(i=>n.push({...i,category:`PLL-${e}`,type:"PLL"}))}),n}function VL(){jL(),ZL(),QL(),JL(),eA()}function WL(){Gu.disconnect(),$n.forEach(n=>{n._destroyed||n.destroy()}),$n.clear()}function jL(){document.querySelectorAll('.tabs[role="tablist"]').forEach(e=>{const t=e.querySelectorAll('[role="tab"]'),i=e.parentElement.querySelectorAll('[role="tabpanel"]');t.forEach(r=>{r.addEventListener("click",()=>{const s=r.getAttribute("aria-controls");document.getElementById(s),t.forEach(a=>{a.classList.remove("tab-btn--active"),a.setAttribute("aria-selected","false")}),r.classList.add("tab-btn--active"),r.setAttribute("aria-selected","true"),i.forEach(a=>{a.id===s?(a.classList.add("tab-panel--active"),a.removeAttribute("hidden")):(a.classList.remove("tab-panel--active"),a.setAttribute("hidden",""))})}),r.addEventListener("keydown",s=>{let a=Array.from(t).indexOf(r);s.key==="ArrowRight"?(a=(a+1)%t.length,t[a].click(),t[a].focus()):s.key==="ArrowLeft"?(a=(a-1+t.length)%t.length,t[a].click(),t[a].focus()):s.key==="Home"?(t[0].click(),t[0].focus()):s.key==="End"&&(t[t.length-1].click(),t[t.length-1].focus())})})})}function xs(n,e){const t=document.createElement("article");t.className="algo-card card stagger-item",t.dataset.caseId=n.id,t.dataset.algoType=e;const i=`badge--${n.difficulty}`;return t.innerHTML=`
    <header class="algo-card__header">
      <h3 class="algo-card__title">${n.name}</h3>
      <span class="badge ${i}">${n.difficulty}</span>
    </header>
    <div class="algo-card__visual">
      <canvas class="algo-canvas" data-algo="${n.algo}" data-shape-type="${e}" aria-label="${n.name} visualization"></canvas>
    </div>
    <div class="algo-card__notation algo-box" data-algo="${n.algo}">
      ${XL(n.algo)}
    </div>
    <p class="algo-card__description">${n.description||""}</p>
  `,t}function XL(n){return n.trim().split(/\s+/).filter(Boolean).map(t=>{const i=t.endsWith("'"),r=t.endsWith("2"),s=t[0].toUpperCase();let a="cube-notation__move";return i&&(a+=" prime"),r&&(a+=" double"),`<span class="${a}" aria-label="${s} ${i?"counter-clockwise":r?"180":"clockwise"}">${t}</span>`}).join(" ")}const $n=new Map,$L=8;function qL(n){const e=n.dataset.shapeType,t=new Ja(n,{cubieSize:.9,gap:.1,rotationDuration:.3,ambient:!1,view:e==="F2L"?"f2l":e==="OLL"||e==="PLL"?"top":"default"}),i=Wa(e);return i&&t.setupCase(n.dataset.algo,i),t}function YL(n){let e=$n.get(n);if(e&&!e._destroyed)return e;e&&(e.destroy(),$n.delete(n));for(const[t,i]of $n){if($n.size<$L)break;i._visible||(i.destroy(),$n.delete(t))}return e=qL(n),$n.set(n,e),e}const Gu=new IntersectionObserver(n=>{n.forEach(e=>{const t=e.target;if(e.isIntersecting)YL(t);else{const i=$n.get(t);i&&!i._destroyed&&(i.destroy(),$n.delete(t),i.canvas&&i.canvas!==t&&Gu.observe(i.canvas))}})},{rootMargin:"200px"});function ys(n){const e=document.querySelector(n);if(!e)return;e.querySelectorAll(".algo-canvas[data-algo]").forEach(i=>{Gu.observe(i);const r=i.parentElement,s=i.parentElement.nextElementSibling;s&&s.classList.contains("algo-box")&&lb(s,()=>$n.get(r.querySelector("canvas")),i.dataset.algo,i.dataset.shapeType)})}function lb(n,e,t,i){if(n.querySelector(".algo-box__play"))return;const r=document.createElement("button");r.type="button",r.className="algo-box__display btn btn--outline btn--xs",r.innerHTML=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" aria-hidden="true">
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
    Display
  `,r.setAttribute("aria-label",`Display case: ${t}`),r.addEventListener("click",()=>{const d=e();!d||d._destroyed||d.setupCase(t,Wa(i))}),n.appendChild(r);const s=document.createElement("button");s.type="button",s.className="algo-box__stop btn btn--outline btn--xs",s.innerHTML=`
    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
      <rect x="5" y="5" width="14" height="14" rx="2"/>
    </svg>
    Stop
  `,s.setAttribute("aria-label",`Stop algorithm: ${t}`),s.disabled=!0;const a=document.createElement("select");a.className="algo-box__speed",a.setAttribute("aria-label",`Playback speed: ${t}`),[[.5,"0.5×"],[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]].forEach(([d,f])=>{const p=document.createElement("option");p.value=String(d),p.textContent=f,d===1&&(p.selected=!0),a.appendChild(p)}),a.addEventListener("change",()=>{const d=e();d&&!d._destroyed&&d.setSpeed(a.value)});const o=document.createElement("button");o.type="button",o.className="algo-box__play btn btn--primary btn--xs",o.innerHTML=`
    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
      <path d="M8 5v14l11-7z"/>
    </svg>
    Play
  `,o.setAttribute("aria-label",`Play algorithm: ${t}`),n.appendChild(s),n.appendChild(a),n.appendChild(o);let l=!1,c=null;const u=()=>{l=!1,c=null,o.disabled=!1,s.disabled=!0,o.innerHTML=`
      <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
        <path d="M8 5v14l11-7z"/>
      </svg>
      Replay
    `};s.addEventListener("click",()=>{c&&!c._destroyed&&c.stop(),u()}),o.addEventListener("click",()=>{if(l&&(!c||c._destroyed)&&u(),l)return;const d=e();!d||d._destroyed||(l=!0,c=d,d.setSpeed(a.value),s.disabled=!1,o.disabled=!0,o.innerHTML=`
      <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true" class="anim-spin">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="30 30"/>
      </svg>
      Playing...
    `,d.setupCase(t,Wa(i)),setTimeout(()=>{KL(d,t,()=>{u()})},60))})}function KL(n,e,t){const i=e.trim().split(/\s+/).filter(Boolean);let r=0;const s=()=>{if(r>=i.length){t&&t();return}const a=i[r++];n.rotateFace(a,s)};s()}function ZL(){const n=document.getElementById("f2l-basic-grid");n&&(Lc.basic.forEach(i=>{const r=xs(i,"F2L");n.appendChild(r)}),ys("#f2l-basic-grid"));const e=document.getElementById("f2l-advanced-grid");e&&(Lc.advanced.forEach(i=>{const r=xs(i,"F2L");e.appendChild(r)}),ys("#f2l-advanced-grid"));const t=document.getElementById("f2l-special-grid");t&&(Lc.special.forEach(i=>{const r=xs(i,"F2L");t.appendChild(r)}),ys("#f2l-special-grid"))}function QL(){const n=document.getElementById("oll-edges-grid");n&&(Ac.edges.forEach(i=>{const r=xs(i,"OLL");n.appendChild(r)}),ys("#oll-edges-grid"));const e=document.getElementById("oll-corners-grid");e&&(Ac.corners.forEach(i=>{const r=xs(i,"OLL");e.appendChild(r)}),ys("#oll-corners-grid"));const t=document.getElementById("oll-full-grid");t&&(Ac.full.forEach(i=>{const r=xs(i,"OLL");t.appendChild(r)}),ys("#oll-full-grid"))}function JL(){[{id:"pll-edges-grid",cases:Eo.edges},{id:"pll-corners-grid",cases:Eo.corners},{id:"pll-g-grid",cases:Eo.gPerms},{id:"pll-other-grid",cases:Eo.other}].forEach(({id:e,cases:t})=>{const i=document.getElementById(e);i&&(t.forEach(r=>{const s=xs(r,"PLL");i.appendChild(s)}),ys(`#${e}`))})}function eA(){const n=document.getElementById("cross-canvas");if(!n)return;Gu.observe(n);const e=document.querySelector("#cross .algo-box");e&&lb(e,()=>$n.get(n),n.dataset.algo,n.dataset.shapeType||"CROSS")}function tA(){const n=document.getElementById("algo-search"),e=document.getElementById("algo-search-count");if(!n)return()=>{};const i=Array.from(document.querySelectorAll(".algo-card")).map(c=>({card:c}));function r(c){var m,_,h,v;const u=c.dataset.algoType||"",d=((m=c.querySelector(".algo-card__title"))==null?void 0:m.textContent.trim())||"",f=((_=c.querySelector(".algo-card__notation"))==null?void 0:_.textContent.trim())||"",p=((h=c.querySelector(".algo-card__description"))==null?void 0:h.textContent.trim())||"",g=c.dataset.difficulty||((v=c.querySelector(".badge"))==null?void 0:v.textContent.trim())||"";return`${u} ${d} ${f} ${p} ${g}`.toLowerCase()}const s=Array.from(document.querySelectorAll('[id$="-grid"]'));function a(c){var f;const u=c.trim().toLowerCase();let d=0;for(const p of i){const g=!u||r(p.card).includes(u);p.card.style.display=g?"":"none",g&&d++}for(const p of s){const g=Array.from(p.querySelectorAll(".algo-card")).some(m=>m.style.display!=="none");p.style.display=g?"":"none"}if(u){const p=i.find(m=>m.card.style.display!=="none"),g=p&&p.card.closest(".tab-panel");g&&!g.classList.contains("tab-panel--active")&&((f=document.querySelector(`[role="tab"][aria-controls="${g.id}"]`))==null||f.click())}e&&(e.textContent=u?`${d} result${d===1?"":"s"} for "${c.trim()}"`:"")}const o=()=>a(n.value),l=c=>{c.key==="Escape"&&(n.value="",a(""))};return n.addEventListener("input",o),n.addEventListener("keydown",l),window.__algoSearch={applyFilter:a,getAllAlgorithms:HL},()=>{n.removeEventListener("input",o),n.removeEventListener("keydown",l),delete window.__algoSearch}}function nA(){return z.useEffect(()=>{VL();const n=tA();return()=>{n&&n(),WL()}},[]),y.jsx("div",{dangerouslySetInnerHTML:{__html:GL}})}const iA=`
    <section class="hero section--lg" aria-labelledby="pro-hero-title">
      <div class="container">
        <div class="hero__content">
          <span class="hero__badge badge badge--medium">Level 04</span>
          <h1 id="pro-hero-title" class="hero__title display">Pro Techniques</h1>
          <p class="hero__subtitle section__subtitle body-lg">Finger tricks, Blindfolded, COLL/ZBLL, and competition mastery. The final frontier.</p>
          <nav class="progress-nav" aria-label="Learning progress">
            <a href="/learn" class="progress-nav__item">
              <span class="progress-nav__number">01</span>
              <span class="progress-nav__label">Learn</span>
            </a>
            <a href="/beginner" class="progress-nav__item">
              <span class="progress-nav__number">02</span>
              <span class="progress-nav__label">Beginner</span>
            </a>
            <a href="/advanced" class="progress-nav__item">
              <span class="progress-nav__number">03</span>
              <span class="progress-nav__label">Advanced</span>
            </a>
            <a href="/pro" class="progress-nav__item progress-nav__item--current" aria-current="step">
              <span class="progress-nav__number">04</span>
              <span class="progress-nav__label">Pro</span>
            </a>
          </nav>
        </div>
      </div>
    </section>

    <section class="section--lg section--alt" aria-labelledby="pro-overview-title">
      <div class="container">
        <header class="section__header">
          <h2 id="pro-overview-title" class="section__title">Pro Skill Tree</h2>
          <p class="section__subtitle">Beyond CFOP — specialized disciplines for elite performance.</p>
        </header>
        <div class="grid grid--3 stagger">
          <a href="#finger-tricks" class="pro-card card">
            <span class="pro-card__icon" aria-hidden="true">✋</span>
            <h3 class="pro-card__title card__title">Finger Tricks</h3>
            <p class="pro-card__description card__description">Regripless execution, double flicks, push turns. Sub-10 foundation.</p>
          </a>
          <a href="#blindfolded" class="pro-card card">
            <span class="pro-card__icon" aria-hidden="true">🧠</span>
            <h3 class="pro-card__title card__title">Blindfolded</h3>
            <p class="pro-card__description card__description">3-Style, M2/OP, letter pairs, memo techniques. The memory sport.</p>
          </a>
          <a href="#coll-zbll" class="pro-card card">
            <span class="pro-card__icon" aria-hidden="true">⚡</span>
            <h3 class="pro-card__title card__title">COLL / ZBLL</h3>
            <p class="pro-card__description card__description">40 COLL + 493 ZBLL. One-look last layer. The ultimate grind.</p>
          </a>
        </div>
      </div>
    </section>

    <section id="finger-tricks" class="section--xl" aria-labelledby="finger-tricks-title">
      <div class="container">
        <header class="section__header">
          <h2 id="finger-tricks-title" class="section__title">Finger Tricks</h2>
          <p class="section__subtitle">Regripless turning. Every move flows into the next. This is where sub-10 lives.</p>
        </header>

        <div class="tabs" role="tablist" aria-label="Finger trick categories">
          <button role="tab" class="tab-btn tab-btn--active" aria-selected="true" aria-controls="ft-basics" id="tab-ft-basics">Fundamentals</button>
          <button role="tab" class="tab-btn" aria-selected="false" aria-controls="ft-advanced" id="tab-ft-advanced">Advanced Patterns</button>
          <button role="tab" class="tab-btn" aria-selected="false" aria-controls="ft-alg" id="tab-ft-alg">Algorithm Execution</button>
        </div>

        <div role="tabpanel" id="ft-basics" class="tab-panel tab-panel--active" aria-labelledby="tab-ft-basics">
          <div class="ft-grid stagger" id="ft-basics-grid">
            <!-- Populated by JS -->
          </div>
        </div>

        <div role="tabpanel" id="ft-advanced" class="tab-panel" aria-labelledby="tab-ft-advanced" hidden>
          <div class="ft-grid stagger" id="ft-advanced-grid">
            <!-- Populated by JS -->
          </div>
        </div>

        <div role="tabpanel" id="ft-alg" class="tab-panel" aria-labelledby="tab-ft-alg" hidden>
          <div class="ft-grid stagger" id="ft-alg-grid">
            <!-- Populated by JS -->
          </div>
        </div>
      </div>
    </section>

    <section id="blindfolded" class="section--xl" aria-labelledby="bld-title">
      <div class="container">
        <header class="section__header">
          <h2 id="bld-title" class="section__title">Blindfolded (3BLD)</h2>
          <p class="section__subtitle">Memorize, don't look, solve. 3-Style commutators, M2 edges, OP corners. Pure memory sport.</p>
        </header>

        <div class="tabs" role="tablist" aria-label="Blindfolded categories">
          <button role="tab" class="tab-btn tab-btn--active" aria-selected="true" aria-controls="bld-method" id="tab-bld-method">Methods Overview</button>
          <button role="tab" class="tab-btn" aria-selected="false" aria-controls="bld-edges" id="tab-bld-edges">Edge Methods (M2/3-Style)</button>
          <button role="tab" class="tab-btn" aria-selected="false" aria-controls="bld-corners" id="tab-bld-corners">Corner Methods (OP/3-Style)</button>
          <button role="tab" class="tab-btn" aria-selected="false" aria-controls="bld-memo" id="tab-bld-memo">Memorization</button>
        </div>

        <div role="tabpanel" id="bld-method" class="tab-panel tab-panel--active" aria-labelledby="tab-bld-method">
          <div class="bld-methods grid grid--3 stagger">
            <article class="method-card card">
              <header class="method-card__header">
                <h3 class="method-card__title">Old Pochmann (OP)</h3>
                <span class="badge badge--easy">Beginner</span>
              </header>
              <div class="method-card__body">
                <p class="method-card__description">Classic beginner BLD method. Swap buffer with target using setup moves + T/Y/J perms. ~100 moves per solve.</p>
                <div class="algo-box card">
                  <div class="algo-box__header"><span class="algo-box__label caption">Corner Buffer: UBL</span></div>
                  <div class="algo-box__notation" data-algo="R U' R' U' R U R' F' R U R' U' R' F R">
                    <span class="cube-notation__move">R</span> <span class="cube-notation__move prime">U'</span> <span class="cube-notation__move prime">R'</span> <span class="cube-notation__move prime">U'</span> <span class="cube-notation__move">R</span> <span class="cube-notation__move">U</span> <span class="cube-notation__move prime">R'</span> <span class="cube-notation__move prime">F'</span> <span class="cube-notation__move">R</span> <span class="cube-notation__move">U</span> <span class="cube-notation__move prime">R'</span> <span class="cube-notation__move prime">U'</span> <span class="cube-notation__move prime">R'</span> <span class="cube-notation__move">F</span> <span class="cube-notation__move">R</span>
                  </div>
                </div>
              </div>
            </article>

            <article class="method-card card">
              <header class="method-card__header">
                <h3 class="method-card__title">M2 / OP Hybrid</h3>
                <span class="badge badge--medium">Intermediate</span>
              </header>
              <div class="method-card__body">
                <p class="method-card__description">M2 for edges (faster, fewer moves), OP for corners. Standard intermediate approach. ~70 moves per solve.</p>
                <div class="algo-box card">
                  <div class="algo-box__header"><span class="algo-box__label caption">M2 Edge Swap</span></div>
                  <div class="algo-box__notation" data-algo="M2">
                    <span class="cube-notation__move double">M2</span>
                  </div>
                </div>
              </div>
            </article>

            <article class="method-card card">
              <header class="method-card__header">
                <h3 class="method-card__title">3-Style (Commutators)</h3>
                <span class="badge badge--hard">Advanced</span>
              </header>
              <div class="method-card__body">
                <p class="method-card__description">Full 3-cycle commutators for both edges and corners. 400+ algs but 30-40 moves per solve. World-class standard.</p>
                <div class="algo-box card">
                  <div class="algo-box__header"><span class="algo-box__label caption">Example: [R U R' D2, R U' R']</span></div>
                  <div class="algo-box__notation" data-algo="R U R' D2 R U' R' D2 R U R' D2 R U R' D2">
                    <span class="cube-notation__move">R</span> <span class="cube-notation__move">U</span> <span class="cube-notation__move prime">R'</span> <span class="cube-notation__move double">D2</span> <span class="cube-notation__move">R</span> <span class="cube-notation__move prime">U'</span> <span class="cube-notation__move prime">R'</span> <span class="cube-notation__move double">D2</span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        <div role="tabpanel" id="bld-edges" class="tab-panel" aria-labelledby="tab-bld-edges">
          <div class="algo-grid stagger" id="bld-edges-grid">
            <!-- Populated by JS -->
          </div>
        </div>

        <div role="tabpanel" id="bld-corners" class="tab-panel" aria-labelledby="tab-bld-corners">
          <div class="algo-grid stagger" id="bld-corners-grid">
            <!-- Populated by JS -->
          </div>
        </div>

        <div role="tabpanel" id="bld-memo" class="tab-panel" aria-labelledby="tab-bld-memo">
          <div class="memo-guide grid grid--2 stagger">
            <div class="memo-guide__content">
              <h3 class="memo-guide__title">Memorization Techniques</h3>
              <p class="memo-guide__description">Turn cube states into memorable images. Letter pairs → audio/visual images → journey method.</p>
              <h4 class="memo-guide__subtitle mt-4">Letter Scheme (Speffz)</h4>
              <div class="algo-box card">
                <div class="algo-box__header"><span class="algo-box__label caption">UBL = A, UBR = B, UFL = C, UFR = D...</span></div>
                <div class="algo-box__notation">
                  <span class="cube-notation__move">A</span> <span class="cube-notation__move">B</span> <span class="cube-notation__move">C</span> <span class="cube-notation__move">D</span> <span class="cube-notation__move">E</span> <span class="cube-notation__move">F</span> <span class="cube-notation__move">G</span> <span class="cube-notation__move">H</span>
                </div>
              </div>
              <h4 class="memo-guide__subtitle mt-4">Audio Loop (for edges)</h4>
              <p class="memo-guide__description">Speak letter pairs rhythmically: "AB CD EF GH" → "Apple Butterfly Cat Dog Elephant Fish..." Create vivid, weird images.</p>
              <h4 class="memo-guide__subtitle mt-4">Journey Method (for corners)</h4>
              <p class="memo-guide__description">Place images along a familiar route (your house). Each location = one letter pair. Recall by mentally walking the route.</p>
            </div>
            <div class="memo-guide__visual">
              <canvas id="bld-memo-canvas" class="algo-canvas" data-algo="R U R' U'" aria-label="BLD commutator example"></canvas>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="coll-zbll" class="section--xl section--alt" aria-labelledby="coll-title">
      <div class="container">
        <header class="section__header">
          <h2 id="coll-title" class="section__title">COLL & ZBLL</h2>
          <p class="section__subtitle">One-look last layer. COLL: 40 algs (corners + orientation). ZBLL: 493 algs (full 1LLL). The final frontier.</p>
        </header>

        <div class="tabs" role="tablist" aria-label="COLL/ZBLL categories">
          <button role="tab" class="tab-btn tab-btn--active" aria-selected="true" aria-controls="coll-set" id="tab-coll">COLL (40)</button>
          <button role="tab" class="tab-btn" aria-selected="false" aria-controls="zbll-subset" id="tab-zbll">ZBLL Subsets</button>
          <button role="tab" class="tab-btn" aria-selected="false" aria-controls="zbll-full" id="tab-zbll-full">Full ZBLL (493)</button>
        </div>

        <div role="tabpanel" id="coll-set" class="tab-panel tab-panel--active" aria-labelledby="tab-coll">
          <p class="coll-intro">COLL solves corner orientation + permutation when edges are already oriented (after EO cross). 40 cases, recognizable by corner patterns.</p>
          <div class="tabs" role="tablist" aria-label="COLL subsets">
            <button role="tab" class="tab-btn tab-btn--active" aria-selected="true" aria-controls="coll-sune" id="tab-coll-sune">Sune/Anti-Sune (6)</button>
            <button role="tab" class="tab-btn" aria-selected="false" aria-controls="coll-pi" id="tab-coll-pi">Pi (6)</button>
            <button role="tab" class="tab-btn" aria-selected="false" aria-controls="coll-h" id="tab-coll-h">H (4)</button>
            <button role="tab" class="tab-btn" aria-selected="false" aria-controls="coll-u" id="tab-coll-u">U/T/L (12)</button>
            <button role="tab" class="tab-btn" aria-selected="false" aria-controls="coll-other" id="tab-coll-other">Other (12)</button>
          </div>

          <div role="tabpanel" id="coll-sune" class="tab-panel tab-panel--active" aria-labelledby="tab-coll-sune">
            <div class="algo-grid stagger" id="coll-sune-grid">
              <!-- Populated by JS -->
            </div>
          </div>
          <div role="tabpanel" id="coll-pi" class="tab-panel" aria-labelledby="tab-coll-pi" hidden>
            <div class="algo-grid stagger" id="coll-pi-grid">
              <!-- Populated by JS -->
            </div>
          </div>
          <div role="tabpanel" id="coll-h" class="tab-panel" aria-labelledby="tab-coll-h" hidden>
            <div class="algo-grid stagger" id="coll-h-grid">
              <!-- Populated by JS -->
            </div>
          </div>
          <div role="tabpanel" id="coll-u" class="tab-panel" aria-labelledby="tab-coll-u" hidden>
            <div class="algo-grid stagger" id="coll-u-grid">
              <!-- Populated by JS -->
            </div>
          </div>
          <div role="tabpanel" id="coll-other" class="tab-panel" aria-labelledby="tab-coll-other" hidden>
            <div class="algo-grid stagger" id="coll-other-grid">
              <!-- Populated by JS -->
            </div>
          </div>
        </div>

        <div role="tabpanel" id="zbll-subset" class="tab-panel" aria-labelledby="tab-zbll">
          <p class="coll-intro">ZBLL = ZBLS (Zborowski-Bruchem Last Slot) + 1LLL. Learn in subsets: T, U, L, Pi, H, Sune, Anti-Sune. Each subset ~40-80 algs.</p>
          <div class="zbll-subsets grid grid--3 stagger">
            <article class="zbll-subset-card card">
              <h3 class="zbll-subset-card__title">T-Set (80)</h3>
              <p class="zbll-subset-card__description">Most common, highest ROI. TUL, TUR, TFR, TFL variants.</p>
              <span class="badge badge--hard">80 algs</span>
            </article>
            <article class="zbll-subset-card card">
              <h3 class="zbll-subset-card__title">U-Set (80)</h3>
              <p class="zbll-subset-card__description">Headlights cases. Very recognizable. High frequency in solves.</p>
              <span class="badge badge--hard">80 algs</span>
            </article>
            <article class="zbll-subset-card card">
              <h3 class="zbll-subset-card__title">L-Set (80)</h3>
              <p class="zbll-subset-card__description">Bowtie shape. Good recognition, flows well from F2L.</p>
              <span class="badge badge--hard">80 algs</span>
            </article>
            <article class="zbll-subset-card card">
              <h3 class="zbll-subset-card__title">Pi-Set (80)</h3>
              <p class="zbll-subset-card__description">Air Jeff shape. Symmetric, easy to recognize.</p>
              <span class="badge badge--hard">80 algs</span>
            </article>
            <article class="zbll-subset-card card">
              <h3 class="zbll-subset-card__title">H-Set (40)</h3>
              <p class="zbll-subset-card__description">Pure corner perm. Fewer algs, very fast execution.</p>
              <span class="badge badge--medium">40 algs</span>
            </article>
            <article class="zbll-subset-card card">
              <h3 class="zbll-subset-card__title">Sune/AS (40 each)</h3>
              <p class="zbll-subset-card__description">Fish shapes. Good for OH too. Lower frequency but high value.</p>
              <span class="badge badge--medium">80 algs</span>
            </article>
          </div>
        </div>

        <div role="tabpanel" id="zbll-full" class="tab-panel" aria-labelledby="tab-zbll-full">
          <div class="zbll-stats card">
            <h3 class="zbll-stats__title">Full ZBLL: 493 Algorithms</h3>
            <div class="zbll-stats__grid">
              <div class="zbll-stat">
                <span class="zbll-stat__number display">493</span>
                <span class="zbll-stat__label">Total Algorithms</span>
              </div>
              <div class="zbll-stat">
                <span class="zbll-stat__number display">~6</span>
                <span class="zbll-stat__label">Months to Learn</span>
              </div>
              <div class="zbll-stat">
                <span class="zbll-stat__number display">2.5</span>
                <span class="zbll-stat__label">Sec Avg Benefit</span>
              </div>
              <div class="zbll-stat">
                <span class="zbll-stat__number display">0</span>
                <span class="zbll-stat__label">Regrips (1LLL)</span>
              </div>
            </div>
            <p class="zbll-stats__note">Learning full ZBLL is a 6-12 month commitment. Most cubers learn COLL + subset of ZBLL (T/U/L/Pi = 320 algs) for 80% of benefit.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section--xl" aria-labelledby="comp-title">
      <div class="container">
        <header class="section__header">
          <h2 id="comp-title" class="section__title">Competition Mastery</h2>
          <p class="section__subtitle">From practice room to main stage. Regulations, nerves, hardware, and routine.</p>
        </header>
        <div class="comp-grid grid grid--3 stagger">
          <article class="comp-card card">
            <h3 class="comp-card__title">Regulations</h3>
            <ul class="comp-card__list">
              <li>WCA Regulations (Article 3-4)</li>
              <li>Inspection: 15 seconds max</li>
              <li>Timer: Stackmat Gen 4/5</li>
              <li>DNF: Pop, timeout, misalignment >45°</li>
            </ul>
          </article>
          <article class="comp-card card">
            <h3 class="comp-card__title">Hardware</h3>
            <ul class="comp-card__list">
              <li>Flagship: GAN 14, MoYu WeiLong V10</li>
              <li>Budget: RS3M V5, Tornado V3</li>
              <li>Lube: Weight 1-5 + DNM-37</li>
              <li>Tension: Even, slight corner cut</li>
            </ul>
          </article>
          <article class="comp-card card">
            <h3 class="comp-card__title">Mental Game</h3>
            <ul class="comp-card__list">
              <li>Pre-solve routine (3 breaths)</li>
              <li>Focus on process, not time</li>
              <li>Treat comp like practice</li>
              <li>Log every solve, review weekly</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="cta section--lg section--alt" aria-labelledby="pro-cta-title">
      <div class="container">
        <div class="cta-card card">
          <div class="cta-card__content">
            <h2 id="pro-cta-title" class="cta-card__title">You've Reached the Summit</h2>
            <p class="cta-card__description">From cube parts to 493 ZBLL algorithms. The journey never ends — there's always a faster turn, a better commutator, a cleaner solve. Keep cubing.</p>
            <a href="/" class="btn btn--primary btn--lg">Back to Home</a>
          </div>
        </div>
      </div>
    </section>
  `,lf={basics:[{id:"ft1",name:"R / R' (Index)",algo:"R U R' U'",difficulty:"easy",description:"Index finger push for R, pull for R'. Keep wrist stable."},{id:"ft2",name:"U / U' (Index/Middle)",algo:"U R U' R'",difficulty:"easy",description:"Index for U, middle for U'. Flick, don't push."},{id:"ft3",name:"F / F' (Index)",algo:"F R U R' U' F'",difficulty:"medium",description:"Index finger push for F. Rotate wrist slightly."},{id:"ft4",name:"L / L' (Middle/Ring)",algo:"L' U' L U",difficulty:"medium",description:"Ring for L, middle for L'. Mirror of R moves."},{id:"ft5",name:"Double Flick (R U)",algo:"R U R' U'",difficulty:"easy",description:"Index does R then immediately U in one motion."},{id:"ft6",name:"Sledgehammer",algo:"R' F R F'",difficulty:"medium",description:"Ring finger R', index F, ring R, index F'. Flow as one."},{id:"ft7",name:"Sexy Move",algo:"R U R' U'",difficulty:"easy",description:"Index R, index U, index R', index U'. The foundation."},{id:"ft8",name:"Reverse Sexy",algo:"U R U' R'",difficulty:"easy",description:"Index U, index R, index U', index R'. Mirror flow."}],advanced:[{id:"ft9",name:"Air Jeff / Pi Trigger",algo:"R U2 R2 U' R2 U' R2 U2 R",difficulty:"hard",description:"R U2 with index, R2 with ring+middle, U' with middle..."},{id:"ft10",name:"T Perm Finger Trick",algo:"R U R' U' R' F R2 U' R' U' R U R' F'",difficulty:"hard",description:"Regripless T perm. R U R' U' (sexy), R' F (sledge), R2 U' R' U' R U R' F'."},{id:"ft11",name:"J Perm (Ja) Flow",algo:"R' U L' U2 R U' R' U2 R L",difficulty:"hard",description:"Ring R', index U, thumb L', index U2, index R..."},{id:"ft12",name:"Y Perm Execution",algo:"F R U' R' U' R U R' F' R U R' U' R' F R F'",difficulty:"hard",description:"F (index), R U' R' U' (reverse sexy), R U R' F'..."},{id:"ft13",name:"V Perm Finger Trick",algo:"R' U R' U' R' U' R' U R U R2",difficulty:"hard",description:"All ring/middle fingers. No regrips. Pure flow."},{id:"ft14",name:"E Perm OH Style",algo:"x' R U' R' D R U R' D' R U R' D R U' R' D'",difficulty:"hard",description:"Table abuse for D turns. Wrist rotation replaces regrips."},{id:"ft15",name:"Z Perm Optimization",algo:"M2 U M2 U M' U2 M2 U2 M' U2",difficulty:"hard",description:"Ring for M2, middle for M'. Ring finger M2 U M2..."},{id:"ft16",name:"G Perm (Ga) Flow",algo:"R2 U R' U' R U R U R U' R'",difficulty:"hard",description:"R2 (ring+middle), U (index), R' (ring), U' (middle)..."}],algExecution:[{id:"ft17",name:"OLL 27 (Sune) Optimized",algo:"R U R' U R U2 R'",difficulty:"easy",description:"Index R, index U, ring R', index U, index R, index U2 (double flick), ring R'."},{id:"ft18",name:"OLL 26 (Anti-Sune) Optimized",algo:"R U2 R' U' R U' R'",difficulty:"easy",description:"Index R, index U2, ring R', middle U', index R, middle U', ring R'."},{id:"ft19",name:"PLL Ua Perm",algo:"R U' R U R U R U' R' U' R2",difficulty:"medium",description:"Index R, middle U', index R, index U, index R, index U, ring R', middle U', middle U', ring+middle R2."},{id:"ft20",name:"PLL Ub Perm",algo:"R2 U R U R' U' R' U' R' U R'",difficulty:"medium",description:"Ring+middle R2, index U, index R, index U, ring R', middle U', middle U', ring R', middle U, ring R'."},{id:"ft21",name:"PLL H Perm",algo:"M2 U M2 U2 M2 U M2",difficulty:"medium",description:"Ring M2, index U, ring M2, index U2, ring M2, index U, ring M2. All ring finger."},{id:"ft22",name:"PLL Z Perm",algo:"M2 U M2 U M' U2 M2 U2 M' U2",difficulty:"hard",description:"Ring M2, index U, ring M2, index U, middle M', index U2..."},{id:"ft23",name:"F2L Case 1 (R U R')",algo:"R U R'",difficulty:"easy",description:"Index R, index U, ring R'. The most basic insert."},{id:"ft24",name:"F2L Case 2 (U' F' U F)",algo:"U' F' U F",difficulty:"easy",description:"Middle U', index F', middle U, index F. Left hand mirror."}]},ov={edges:[{id:"bld1",name:"M2 Edge Swap",algo:"M2",difficulty:"easy",description:"Core of M2 method. Swap UF (buffer) with target edge."},{id:"bld2",name:"M2 Setup: UF→UB",algo:"U M2 U'",difficulty:"easy",description:"Setup UB to UF, M2, undo setup."},{id:"bld3",name:"M2 Setup: UF→UL",algo:"L' M2 L",difficulty:"easy",description:"Setup UL to UF via L'."},{id:"bld4",name:"M2 Setup: UF→UR",algo:"R M2 R'",difficulty:"easy",description:"Setup UR to UF via R."},{id:"bld5",name:"M2 Setup: UF→DF",algo:"D M2 D'",difficulty:"easy",description:"Setup DF to UF via D."},{id:"bld6",name:"M2 Setup: UF→DL",algo:"L2 M2 L2",difficulty:"medium",description:"Double setup for DL."},{id:"bld7",name:"M2 Setup: UF→DR",algo:"R2 M2 R2",difficulty:"medium",description:"Double setup for DR."},{id:"bld8",name:"M2 Setup: UF→DB",algo:"D2 M2 D2",difficulty:"medium",description:"Double setup for DB."},{id:"bld9",name:"3-Style Edge Comm: UF-UB-UL",algo:"M' U M U'",difficulty:"medium",description:"Commutator [M', U] = M' U M U'. 3-cycle edges."},{id:"bld10",name:"3-Style Edge Comm: UF-UR-UF",algo:"U' M' U M",difficulty:"medium",description:"Commutator [U', M'] = U' M' U M. 3-cycle."},{id:"bld11",name:"3-Style Edge Comm: UF-DF-DB",algo:"D M' D' M",difficulty:"medium",description:"Commutator [D, M'] = D M' D' M."},{id:"bld12",name:"Parity Fix (M2)",algo:"D' L2 D M2 D' L2 D",difficulty:"medium",description:"Fix parity when odd number of edge targets."}],corners:[{id:"bld13",name:"OP Corner Swap (T-Perm)",algo:"R U R' U' R' F R2 U' R' U' R U R' F'",difficulty:"medium",description:"Old Pochmann corner swap. Buffer UBL ↔ target."},{id:"bld14",name:"OP Setup: UBL→UBR",algo:"R U R' U' R' F R2 U' R' U' R U R' F'",difficulty:"medium",description:"T-perm swaps UBL↔UBR directly. No setup needed."},{id:"bld15",name:"OP Setup: UBL→UFL",algo:"F' R U R' U' R' F R2 U' R' U' R U R' F",difficulty:"medium",description:"F' setup, T-perm, F undo. Swaps UBL↔UFL."},{id:"bld16",name:"OP Setup: UBL→UFR",algo:"R' F R U R' U' R' F R2 U' R' U' R U R' F' R",difficulty:"hard",description:"R' F setup, T-perm, F' R undo."},{id:"bld17",name:"OP Setup: UBL→DFL",algo:"D2 F' R U R' U' R' F R2 U' R' U' R U R' F D2",difficulty:"hard",description:"D2 F' setup, T-perm, F D2 undo."},{id:"bld18",name:"OP Setup: UBL→DBR",algo:"D' F' R U R' U' R' F R2 U' R' U' R U R' F D",difficulty:"hard",description:"D' F' setup, T-perm, F D undo."},{id:"bld19",name:"3-Style Corner Comm: UBL-UBR-UFL",algo:"R U' R' U' R U R' F' R U R' U' R' F R",difficulty:"hard",description:"[R U' R' U', R U R' F'] = T-perm commutator."},{id:"bld20",name:"3-Style Corner Comm: UBL-UFL-UBR",algo:"R U R' F' R U R' U' R' F R2 U' R' U'",difficulty:"hard",description:"[R U R' F', R U R' U'] = J-perm commutator."},{id:"bld21",name:"3-Style Corner Comm: UBL-DFR-DBR",algo:"D R U' R' D' R U R'",difficulty:"medium",description:"[D, R U' R'] = D R U' R' D' R U R'. Simple 3-cycle."},{id:"bld22",name:"Parity Fix (OP)",algo:"R U' R' U' R U R' F' R U R' U' R' F R",difficulty:"medium",description:"T-perm fixes corner parity when odd edge targets."}]},go={sune:[{id:"coll1",name:"Sune 1 (OLL 27)",algo:"R U R' U R U2 R'",difficulty:"easy",description:"Standard Sune. Corners solved, edges cycled."},{id:"coll2",name:"Sune 2",algo:"R U2 R' U' R U R' U' R U' R'",difficulty:"medium",description:"Sune variation. UBL→UBR→UFL."},{id:"coll3",name:"Sune 3",algo:"R U R' U R U' R' U R U2 R'",difficulty:"medium",description:"Sune with extra setup. UBL→UFL→UBR."},{id:"coll4",name:"Anti-Sune 1 (OLL 26)",algo:"R U2 R' U' R U' R'",difficulty:"easy",description:"Standard Anti-Sune. Mirror of Sune."},{id:"coll5",name:"Anti-Sune 2",algo:"R' U' R U' R' U2 R",difficulty:"medium",description:"Anti-Sune variation. UBR→UBL→UFL."},{id:"coll6",name:"Anti-Sune 3",algo:"R U2 R' U' R U R' U' R U' R'",difficulty:"medium",description:"Anti-Sune extended. UBR→UFL→UBL."}],pi:[{id:"coll7",name:"Pi 1 (OLL 35)",algo:"R U2 R2 U' R2 U' R2 U2 R",difficulty:"hard",description:"Pi case. No corners oriented. UBL→UBR→UFL→UFR."},{id:"coll8",name:"Pi 2",algo:"R' U2 R2 U R2 U R2 U2 R'",difficulty:"hard",description:"Pi mirror. Opposite corner cycle."},{id:"coll9",name:"Pi 3",algo:"R U2 R' U' R U R' U' R U' R'",difficulty:"hard",description:"Pi with adjacent swap."},{id:"coll10",name:"Pi 4",algo:"R U2 R2 U' R2 U' R2 U2 R",difficulty:"hard",description:"Pi inverse pattern."},{id:"coll11",name:"Pi 5",algo:"R U R' U R U' R' U R U2 R'",difficulty:"hard",description:"Pi with headlights."},{id:"coll12",name:"Pi 6",algo:"R' U2 R2 U R2 U R2 U2 R'",difficulty:"hard",description:"Pi mirror with headlights."}],h:[{id:"coll13",name:"H 1 (OLL 25)",algo:"R U R' U R U' R' U R U2 R'",difficulty:"hard",description:"H case. Two opposite corners need swap."},{id:"coll14",name:"H 2",algo:"R U2 R' U' R U R' U' R U' R'",difficulty:"hard",description:"H variation. Different corner cycle."},{id:"coll15",name:"H 3",algo:"R' U2 R U R' U' R U R' U R",difficulty:"hard",description:"H mirror."},{id:"coll16",name:"H 4",algo:"R U R' U R U' R' U R U2 R'",difficulty:"hard",description:"H with double swap."}],u:[{id:"coll17",name:"U 1",algo:"R U R' U' R' F R F'",difficulty:"medium",description:"U case (headlights). Adjacent corner swap."},{id:"coll18",name:"U 2",algo:"R' U' R U' R' U2 R2 U R' U R U2 R'",difficulty:"medium",description:"U mirror."},{id:"coll19",name:"U 3",algo:"F R U R' U' F'",difficulty:"easy",description:"U with edges oriented. Simple."},{id:"coll20",name:"U 4",algo:"R' F R' F' R U R U' R' F R U' R' U R U R' F' R",difficulty:"medium",description:"U variation."},{id:"coll21",name:"T 1 (OLL 23)",algo:"r U R' U' r' F R F'",difficulty:"medium",description:"T case. Diagonal corner swap."},{id:"coll22",name:"T 2",algo:"R U R' U' R' F R F'",difficulty:"medium",description:"T mirror."},{id:"coll23",name:"T 3",algo:"F R U R' U' F'",difficulty:"easy",description:"T with edges oriented."},{id:"coll24",name:"T 4",algo:"R' U R U2 R' L' U R U' L",difficulty:"medium",description:"T variation."},{id:"coll25",name:"L 1 (OLL 49)",algo:"F R' F' r U R U' r'",difficulty:"medium",description:"L case (bowtie). Adjacent swap."},{id:"coll26",name:"L 2",algo:"y' r D r' U r D' r' U y R U2 R'",difficulty:"medium",description:"L mirror."},{id:"coll27",name:"L 3",algo:"R' U2 R' D' R U2 R' D R2",difficulty:"medium",description:"L variation."},{id:"coll28",name:"L 4",algo:"R' U' R U' R' U2 R",difficulty:"medium",description:"L inverse."}],other:[{id:"coll29",name:"C 1",algo:"R U R' U' R' F R F'",difficulty:"medium",description:"C case. Corner 3-cycle."},{id:"coll30",name:"C 2",algo:"R U2 R' U' R U' R2 U2 R U R' U R",difficulty:"medium",description:"C mirror."},{id:"coll31",name:"W 1",algo:"F R U' R' U R U2 R' U' R U R' U' F'",difficulty:"hard",description:"W case. Complex cycle."},{id:"coll32",name:"W 2",algo:"R U R' U R U2 R' U' R U R' U R U2 R'",difficulty:"hard",description:"W mirror."},{id:"coll33",name:"Knight 1",algo:"R U R' U' R' F R F'",difficulty:"medium",description:"Knight move pattern."},{id:"coll34",name:"Knight 2",algo:"R' F2 R U2 R U2 R' F2 U' R U' R'",difficulty:"medium",description:"Knight mirror."},{id:"coll35",name:"Awkward 1",algo:"R U R' U R U2 R'",difficulty:"medium",description:"Awkward shape."},{id:"coll36",name:"Awkward 2",algo:"R' U' R U' R' U2 R",difficulty:"medium",description:"Awkward mirror."},{id:"coll37",name:"Fish 1",algo:"r' F2 r U2 R U' r' F M'",difficulty:"medium",description:"Fish shape."},{id:"coll38",name:"Fish 2",algo:"U2 R2 D R' U R D' R' U R' U' R U' R'",difficulty:"medium",description:"Fish mirror."},{id:"coll39",name:"No Corners 1",algo:"R U2 R2 U' R2 U' R2 U2 R",difficulty:"hard",description:"No corners oriented."},{id:"coll40",name:"No Corners 2",algo:"R' U2 R2 U R2 U R2 U2 R'",difficulty:"hard",description:"No corners oriented mirror."}]};function rA(){aA(),fA(),hA(),pA(),dA()}function sA(){$p.disconnect(),Lr.forEach(n=>{n._destroyed||n.destroy()}),Lr.clear()}function aA(){document.querySelectorAll('.tabs[role="tablist"]').forEach(e=>{const t=e.querySelectorAll('[role="tab"]'),i=e.parentElement.querySelectorAll('[role="tabpanel"]');t.forEach(r=>{r.addEventListener("click",()=>{const s=r.getAttribute("aria-controls");document.getElementById(s),t.forEach(a=>{a.classList.remove("tab-btn--active"),a.setAttribute("aria-selected","false")}),r.classList.add("tab-btn--active"),r.setAttribute("aria-selected","true"),i.forEach(a=>{a.id===s?(a.classList.add("tab-panel--active"),a.removeAttribute("hidden")):(a.classList.remove("tab-panel--active"),a.setAttribute("hidden",""))})}),r.addEventListener("keydown",s=>{let a=Array.from(t).indexOf(r);s.key==="ArrowRight"?(s.preventDefault(),a=(a+1)%t.length,t[a].click(),t[a].focus()):s.key==="ArrowLeft"?(s.preventDefault(),a=(a-1+t.length)%t.length,t[a].click(),t[a].focus()):s.key==="Home"?(s.preventDefault(),t[0].click(),t[0].focus()):s.key==="End"&&(s.preventDefault(),t[t.length-1].click(),t[t.length-1].focus())})})})}function Xp(n,e){const t=document.createElement("article");t.className="algo-card card stagger-item",t.dataset.caseId=n.id,t.dataset.algoType=e;const i=`badge--${n.difficulty}`;return t.innerHTML=`
    <header class="algo-card__header">
      <h3 class="algo-card__title">${n.name}</h3>
      <span class="badge ${i}">${n.difficulty}</span>
    </header>
    <div class="algo-card__visual">
      <canvas class="algo-canvas" data-algo="${n.algo}" data-shape-type="${e}" aria-label="${n.name} visualization"></canvas>
    </div>
    <div class="algo-card__notation algo-box" data-algo="${n.algo}">
      ${oA(n.algo)}
    </div>
    <p class="algo-card__description">${n.description||""}</p>
  `,t}function oA(n){return n.trim().split(/\s+/).filter(Boolean).map(t=>{const i=t.endsWith("'"),r=t.endsWith("2"),s=t[0].toUpperCase();let a="cube-notation__move";return i&&(a+=" prime"),r&&(a+=" double"),`<span class="${a}" aria-label="${s} ${i?"counter-clockwise":r?"180":"clockwise"}">${t}</span>`}).join(" ")}const Lr=new Map,lA={COLL:"OLL",ZBLL:"PLL"};function cb(n){return Wa(lA[n]||n)}function cA(n){let e=Lr.get(n);if(e&&!e._destroyed)return e;e&&(e.destroy(),Lr.delete(n));const t=n.dataset.shapeType,i=t==="COLL"||t==="ZBLL";e=new Ja(n,{cubieSize:.9,gap:.1,rotationDuration:.3,ambient:!1,view:i?"top":"default"});const r=cb(t);return r&&e.setupCase(n.dataset.algo,r),Lr.set(n,e),e}const $p=new IntersectionObserver(n=>{n.forEach(e=>{const t=e.target;if(e.isIntersecting)cA(t);else{const i=Lr.get(t);i&&!i._destroyed&&(i.destroy(),Lr.delete(t),i.canvas&&i.canvas!==t&&$p.observe(i.canvas))}})},{rootMargin:"200px"});function qp(n,{display:e=!0}={}){const t=document.querySelector(n);if(!t)return;t.querySelectorAll(".algo-canvas[data-algo]").forEach(r=>{$p.observe(r);const s=r.parentElement,a=r.parentElement.nextElementSibling;a&&a.classList.contains("algo-box")&&ub(a,()=>Lr.get(s.querySelector("canvas")),r.dataset.algo,r.dataset.shapeType,e)})}function ub(n,e,t,i,r=!0){if(n.querySelector(".algo-box__play"))return;const s=cb(i);if(r){const f=document.createElement("button");f.type="button",f.className="algo-box__display btn btn--outline btn--xs",f.innerHTML=`
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" aria-hidden="true">
        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
      Display
    `,f.setAttribute("aria-label",`Display case: ${t}`),f.addEventListener("click",()=>{const p=e();!p||p._destroyed||p.setupCase(t,s)}),n.appendChild(f)}const a=document.createElement("button");a.type="button",a.className="algo-box__stop btn btn--outline btn--xs",a.innerHTML=`
    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
      <rect x="5" y="5" width="14" height="14" rx="2"/>
    </svg>
    Stop
  `,a.setAttribute("aria-label",`Stop algorithm: ${t}`),a.disabled=!0;const o=document.createElement("select");o.className="algo-box__speed",o.setAttribute("aria-label",`Playback speed: ${t}`),[[.5,"0.5×"],[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]].forEach(([f,p])=>{const g=document.createElement("option");g.value=String(f),g.textContent=p,f===1&&(g.selected=!0),o.appendChild(g)}),o.addEventListener("change",()=>{const f=e();f&&!f._destroyed&&f.setSpeed(o.value)});const l=document.createElement("button");l.type="button",l.className="algo-box__play btn btn--primary btn--xs",l.innerHTML=`
    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
      <path d="M8 5v14l11-7z"/>
    </svg>
    Play
  `,l.setAttribute("aria-label",`Play algorithm: ${t}`),n.appendChild(a),n.appendChild(o),n.appendChild(l);let c=!1,u=null;const d=()=>{c=!1,u=null,l.disabled=!1,a.disabled=!0,l.innerHTML=`
      <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
        <path d="M8 5v14l11-7z"/>
      </svg>
      Replay
    `};a.addEventListener("click",()=>{u&&!u._destroyed&&u.stop(),d()}),l.addEventListener("click",()=>{if(c&&(!u||u._destroyed)&&d(),c)return;const f=e();!f||f._destroyed||(c=!0,u=f,f.setSpeed(o.value),a.disabled=!1,l.disabled=!0,l.innerHTML=`
      <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true" class="anim-spin">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="30 30"/>
      </svg>
      Playing...
    `,s?f.setupCase(t,s):f.reset(),setTimeout(()=>{uA(f,t,()=>{d()})},100))})}function uA(n,e,t){const i=e.trim().split(/\s+/).filter(Boolean);let r=0;const s=()=>{if(r>=i.length){t&&t();return}const a=i[r++];n.rotateFace(a,s)};s()}function dA(){var e;const n=document.getElementById("bld-memo-canvas");if(n){const t=new Ja(n,{cubieSize:.85,gap:.05,rotationDuration:.35,ambient:!1});t.camera.position.set(3.5,2.5,4.5),t.camera.lookAt(0,0,0);const i=(e=n.parentElement.previousElementSibling)==null?void 0:e.querySelector(".algo-box");i&&ub(i,t,n.dataset.algo)}}function fA(){[{id:"ft-basics-grid",cases:lf.basics},{id:"ft-advanced-grid",cases:lf.advanced},{id:"ft-alg-grid",cases:lf.algExecution}].forEach(({id:e,cases:t})=>{const i=document.getElementById(e);i&&(t.forEach(r=>{const s=Xp(r,"FingerTricks");i.appendChild(s)}),qp(`#${e}`,{display:!1}))})}function hA(){[{id:"bld-edges-grid",cases:ov.edges},{id:"bld-corners-grid",cases:ov.corners}].forEach(({id:e,cases:t})=>{const i=document.getElementById(e);i&&(t.forEach(r=>{const s=Xp(r,"Blindfolded");i.appendChild(s)}),qp(`#${e}`))})}function pA(){const n=document.querySelector('#coll-set .tabs[role="tablist"]');if(n){const t=n.querySelectorAll('[role="tab"]'),i=n.parentElement.querySelectorAll('[role="tabpanel"]');t.forEach(r=>{r.addEventListener("click",()=>{const s=r.getAttribute("aria-controls");document.getElementById(s),t.forEach(a=>{a.classList.remove("tab-btn--active"),a.setAttribute("aria-selected","false")}),r.classList.add("tab-btn--active"),r.setAttribute("aria-selected","true"),i.forEach(a=>{a.id===s?(a.classList.add("tab-panel--active"),a.removeAttribute("hidden")):(a.classList.remove("tab-panel--active"),a.setAttribute("hidden",""))})})})}[{id:"coll-sune-grid",cases:go.sune},{id:"coll-pi-grid",cases:go.pi},{id:"coll-h-grid",cases:go.h},{id:"coll-u-grid",cases:go.u},{id:"coll-other-grid",cases:go.other}].forEach(({id:t,cases:i})=>{const r=document.getElementById(t);r&&(i.forEach(s=>{const a=Xp(s,"COLL");r.appendChild(a)}),qp(`#${t}`))})}function mA(){return z.useEffect(()=>(rA(),()=>sA()),[]),y.jsx("div",{dangerouslySetInnerHTML:{__html:iA}})}const db={pll:[{name:"Aa Perm",alg:"R U' R U R U R U' R' U' R2",type:"pll"},{name:"Ab Perm",alg:"R2 U R U R' U' R' U' R' U R'",type:"pll"},{name:"Ua Perm",alg:"R U' R U R U R U' R' U' R2",type:"pll"},{name:"Ub Perm",alg:"R2 U R U R' U' R' U' R' U R'",type:"pll"},{name:"H Perm",alg:"M2 U M2 U2 M2 U M2",type:"pll"},{name:"Z Perm",alg:"M2 U M2 U M' U2 M2 U2 M'",type:"pll"},{name:"E Perm",alg:"R U' R' D R U R' D' R U R' D R U' R' D'",type:"pll"},{name:"T Perm",alg:"R U R' U' R' F R2 U' R' U' R U R' F'",type:"pll"},{name:"Y Perm",alg:"F R U' R' U' R U R' F' R U R' U' R' F R F'",type:"pll"},{name:"Jb Perm",alg:"R U R' F' R U R' U' R' F R2 U' R' U'",type:"pll"},{name:"Ja Perm",alg:"R' U L' U2 R U' R' U2 R L U'",type:"pll"},{name:"Ra Perm",alg:"R U R' F' R U2 R' U2 R' F R U R U2 R' U'",type:"pll"},{name:"Rb Perm",alg:"R' U2 R U2 R' F R U R' U' R' F' R2 U'",type:"pll"},{name:"V Perm",alg:"R' U R' U' R' U' R' U R U R2 U R U'",type:"pll"},{name:"F Perm",alg:"R' U R U' R2 U' R' U' R U R' F' R U R' U' R' F R",type:"pll"},{name:"Gd Perm",alg:"R2 U R' U R' U' R U' R2 U' R' U R'",type:"pll"},{name:"Gc Perm",alg:"R2 U' R U' R U R' U R2 U R U' R'",type:"pll"},{name:"Ga Perm",alg:"R' U R' U' R' U' R' U R U R2 U R U'",type:"pll"},{name:"Gb Perm",alg:"R U' R U R U R U' R' U' R2 U' R' U'",type:"pll"},{name:"Nc Perm",alg:"R U R' U' R' F R2 U' R' U' R U R' F'",type:"pll"},{name:"Nb Perm",alg:"R' U L' U2 R U' R' U2 R L U'",type:"pll"}],oll:[{name:"Sune",alg:"R U R' U R U2 R'",type:"oll"},{name:"Anti-Sune",alg:"R' U' R U' R' U2 R",type:"oll"},{name:"H",alg:"R U R' U R U' R' U R U2 R'",type:"oll"},{name:"Pi",alg:"R U2 R2 U' R2 U' R2 U2 R",type:"oll"},{name:"T",alg:"R U R' U' R' F R F'",type:"oll"},{name:"L",alg:"F R' F' R U R U' R'",type:"oll"},{name:"U",alg:"R U R' U R U2 R2 F R F'",type:"oll"}],f2l:[{name:"Case 1",alg:"U R U' R'",type:"f2l"},{name:"Case 2",alg:"U' F' U F",type:"f2l"},{name:"Case 3",alg:"U R U2 R' U R U' R'",type:"f2l"},{name:"Case 4",alg:"U' F' U2 F U' F' U F",type:"f2l"}],coll:[{name:"C1",alg:"R U R' U R U2 R'",type:"coll"},{name:"C2",alg:"R' U' R U' R' U2 R",type:"coll"}],zbll:[],beginner:[{name:"Sexy Move",alg:"R U R' U'",type:"beginner"},{name:"Sledgehammer",alg:"R' F R F'",type:"beginner"},{name:"Right Insert",alg:"U R U' R' U' F' U F",type:"beginner"},{name:"Left Insert",alg:"U' L' U L U F U' F'",type:"beginner"},{name:"Sune",alg:"R U R' U R U2 R'",type:"beginner"},{name:"T-Perm",alg:"R U R' U' R' F R2 U' R' U' R U R' F'",type:"beginner"},{name:"Y-Perm",alg:"F R U' R' U' R U R' F' R U R' U' R' F R F'",type:"beginner"}]},lv={"3x3":{moves:["U","D","L","R","F","B"],suffixes:["","'","2"],length:20},"2x2":{moves:["U","D","L","R","F","B"],suffixes:["","'","2"],length:10},"4x4":{moves:["U","D","L","R","F","B","Uw","Dw","Lw","Rw","Fw","Bw"],suffixes:["","'","2"],length:40},pyraminx:{moves:["U","L","R","B","u","l","r","b"],suffixes:["","'"],length:15},megaminx:{moves:["R","D","U","R'","D'","U'","R2","D2","U2"],suffixes:[""],length:70},skewb:{moves:["R","U","L","B"],suffixes:["","'"],length:10},sq1:{moves:["(1,0)","(0,1)","(-1,0)","(0,-1)","(2,0)","(0,2)","(-2,0)","(0,-2)"],suffixes:["/"],length:20}};function _A(n){const e=n.replace(/[w2']*/g,"");return{U:"UD",D:"UD",L:"LR",R:"LR",F:"FB",B:"FB",u:"UD",d:"UD",l:"LR",r:"LR",f:"FB",b:"FB"}[e]||e}function Th(n){const e=lv[n]||lv["3x3"],t=[];let i=null,r=null;for(let s=0;s<e.length;s++){let a,o,l=0;do{const c=e.moves[Math.floor(Math.random()*e.moves.length)],u=e.suffixes[Math.floor(Math.random()*e.suffixes.length)];a=c+u,o=_A(a),l++}while((o===r||a===i)&&l<10);t.push(a),i=a,r=o}return t.join(" ")}function ke(n){n<0&&(n=0);const e=Math.floor(n/6e4),t=Math.floor(n%6e4/1e3),i=Math.floor(n%1e3/10);return{minutes:e,seconds:t.toString().padStart(2,"0"),centiseconds:i.toString().padStart(2,"0"),raw:n}}function cv(n){return`${Math.ceil(n/1e3)}s`}function gA(n){if(n.length===0)return null;const e=n.filter(o=>o.type!=="dnf"),t=e.map(o=>o.time);if(t.length===0)return null;const r=[...t].sort((o,l)=>o-l)[0],s=t.reduce((o,l)=>o+l,0)/t.length;function a(o){if(e.length<o)return null;const c=e.slice(-o).map(u=>u.time).sort((u,d)=>u-d).slice(1,-1);return c.reduce((u,d)=>u+d,0)/c.length}return{best:r,mean:s,ao5:a(5),ao12:a(12),ao50:a(50),count:n.length}}const fb="cubit_timer_data";function vA(){try{const n=localStorage.getItem(fb);return n?JSON.parse(n):null}catch(n){return console.warn("Failed to load timer data:",n),null}}function xA(n){try{localStorage.setItem(fb,JSON.stringify(n))}catch(e){console.warn("Failed to save timer data:",e)}}let cf=null;function yA(){return cf||(cf=new(window.AudioContext||window.webkitAudioContext)),cf}function Uh(n,e){const t=yA();t.state==="suspended"&&t.resume();const i=t.createOscillator(),r=t.createGain();i.connect(r),r.connect(t.destination),r.gain.value=e;const s=t.currentTime;switch(n){case"beep":i.type="sine",i.frequency.value=1e3,r.gain.setValueAtTime(e,s),r.gain.exponentialRampToValueAtTime(.001,s+.1),i.start(s),i.stop(s+.12);break;case"wood":i.type="triangle",i.frequency.value=400,r.gain.setValueAtTime(e*.8,s),r.gain.exponentialRampToValueAtTime(.001,s+.05),i.start(s),i.stop(s+.06);break;default:i.type="square",i.frequency.value=800,r.gain.setValueAtTime(e,s),r.gain.exponentialRampToValueAtTime(.001,s+.02),i.start(s),i.stop(s+.03);break}}const bA=400;function hb(n){const[e,t]=z.useState(!1),i=z.useRef(!1),r=z.useRef(null),s=z.useCallback(()=>{i.current||(i.current=!0,t(!1),r.current=setTimeout(()=>t(!0),bA))},[]),a=z.useCallback(()=>{i.current&&(clearTimeout(r.current),i.current=!1,t(l=>(l&&n(),!1)))},[n]),o=z.useCallback(()=>{clearTimeout(r.current),i.current=!1,t(!1)},[]);return{isReady:e,begin:s,end:a,cancel:o}}function ml(n,e){const[,t]=z.useState(0),i=z.useRef(null);return z.useEffect(()=>{if(!n)return;const r=()=>{t(s=>s+1),i.current=requestAnimationFrame(r)};return i.current=requestAnimationFrame(r),()=>cancelAnimationFrame(i.current)},[n]),n?Date.now()-e:0}function Yp(n,e){const{enabled:t,onlyDuringSolve:i,bpm:r,sound:s,volume:a}=n;z.useEffect(()=>{if(!t||i&&!e)return;const o=6e4/r;Uh(s,a);const l=setInterval(()=>Uh(s,a),o);return()=>clearInterval(l)},[t,i,r,s,a,e])}const SA=["click","beep","wood"];function MA({metronome:n,setMetronome:e}){const{enabled:t,bpm:i,sound:r,volume:s,onlyDuringSolve:a}=n;return y.jsxs("div",{className:"timer-page__panel",children:[y.jsx("h2",{className:"timer-page__panel-title",children:"Metronome"}),y.jsxs("div",{className:"timer-page__metronome",children:[y.jsxs("div",{className:"timer-page__metronome-header",children:[y.jsx("h3",{className:"timer-page__metronome-title",children:"Metronome"}),y.jsxs("label",{className:"timer-page__toggle",children:[y.jsx("input",{type:"checkbox",checked:t,onChange:o=>e(l=>({...l,enabled:o.target.checked}))}),y.jsx("span",{children:"On"})]})]}),y.jsxs("div",{className:"timer-page__metronome-controls",children:[y.jsx("button",{className:"timer-page__metronome-btn","aria-label":"Slower",onClick:()=>e(o=>({...o,bpm:Math.max(60,o.bpm-5)})),children:y.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",width:"18",height:"18",children:y.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})})}),y.jsx("input",{type:"range",className:"timer-page__metronome-slider",min:"60",max:"300",value:i,"aria-label":"BPM",onChange:o=>e(l=>({...l,bpm:parseInt(o.target.value,10)}))}),y.jsx("button",{className:"timer-page__metronome-btn","aria-label":"Faster",onClick:()=>e(o=>({...o,bpm:Math.min(300,o.bpm+5)})),children:y.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",width:"18",height:"18",children:[y.jsx("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),y.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]})}),y.jsxs("span",{className:"timer-page__metronome-bpm",children:[i," BPM"]})]}),y.jsx("div",{className:"timer-page__metronome-sounds",children:SA.map(o=>y.jsx("button",{className:"timer-page__metronome-sound-btn"+(r===o?" timer-page__metronome-sound-btn--active":""),"data-sound":o,onClick:()=>{e(l=>({...l,sound:o})),Uh(o,s)},children:o[0].toUpperCase()+o.slice(1)},o))}),y.jsxs("label",{className:"timer-page__metronome-volume",children:[y.jsx("span",{children:"Volume"}),y.jsx("input",{type:"range",min:"0",max:"100",value:Math.round(s*100),onChange:o=>e(l=>({...l,volume:parseInt(o.target.value,10)/100}))})]}),y.jsxs("label",{className:"timer-page__toggle",children:[y.jsx("input",{type:"checkbox",checked:a,onChange:o=>e(l=>({...l,onlyDuringSolve:o.target.checked}))}),y.jsx("span",{children:"Only during solve"})]})]})]})}const RA=["3x3","2x2","4x4","5x5","6x6","7x7","pyraminx","megaminx","skewb","sq1","clock"];function EA({solves:n,setSolves:e,puzzle:t,setPuzzle:i,inspectionEnabled:r,metronome:s,setMetronome:a}){const[o,l]=z.useState("idle"),[c,u]=z.useState(()=>Th(t)),[d,f]=z.useState(0),[p,g]=z.useState(0),[m,_]=z.useState(0),h=z.useRef(o);h.current=o;const v=ml(o==="running",d),x=ml(o==="inspection",p),S=Math.max(0,15e3-x);Yp(s,o==="running"||o==="inspection"&&!s.onlyDuringSolve);function M(G=t){u(Th(G))}function R(){l("running"),f(Date.now())}function E(){if(h.current!=="running")return;const G=Date.now()-d;_(G),l("stopped"),e(F=>{const A=[{time:G,scramble:c,puzzle:t,date:Date.now(),type:"normal"},...F];return A.length>1e3?A.slice(0,1e3):A})}z.useEffect(()=>{o==="inspection"&&S<=0&&R()},[o,S]);const{isReady:L,begin:b,end:w,cancel:$}=hb(R);function j(){if(o==="running"){E();return}if(o==="stopped"){M(),l("idle"),_(0);return}if(o==="idle"&&r){l("inspection"),g(Date.now());return}b()}function N(){w()}function B(){$(),(o==="inspection"||o==="running")&&(l("idle"),_(0),M())}z.useEffect(()=>{function G(A){["INPUT","SELECT","TEXTAREA"].includes(A.target.tagName)||(A.code==="Space"?(A.preventDefault(),A.repeat||j()):A.key==="Escape"&&B())}function F(A){A.code==="Space"&&(A.preventDefault(),N())}return document.addEventListener("keydown",G),document.addEventListener("keyup",F),()=>{document.removeEventListener("keydown",G),document.removeEventListener("keyup",F)}},[o,r,c,t,d,p]);const k=gA(n);let K="0.00",X="timer-page__display",P="Press and hold Space or click, then release to start";if(L&&(X+=" timer-page__display--ready"),o==="inspection")K=cv(S),X+=" timer-page__display--inspection",P=L?"Release to start":`Inspection: ${cv(S)} remaining — hold to start early`;else if(o==="running"){const G=ke(v);K=null,X="timer-page__display timer-page__display--running",P="Press Space or click to stop";var W=G}else if(o==="stopped"){var H=ke(m);P="Press Space or click for next scramble"}else L&&(P="Release to start");function oe(G){e(F=>F.filter((A,Y)=>Y!==G))}return y.jsxs("div",{className:"timer-page__mode-panel","data-mode":"classic",children:[y.jsxs("div",{className:"timer-page__timer-area",children:[y.jsxs("div",{className:"timer-page__scramble",role:"region","aria-label":"Scramble",children:[y.jsxs("span",{className:"timer-page__scramble-label",children:["Scramble · ",t]}),y.jsx("span",{children:c})]}),y.jsxs("div",{className:"timer-page__timer",role:"timer","aria-live":"polite","aria-label":"Timer",children:[y.jsx("div",{className:X,tabIndex:0,role:"button","aria-label":"Press and hold Space or click to start timer",onMouseDown:G=>{G.preventDefault(),j()},onMouseUp:N,onMouseLeave:N,onTouchStart:G=>{G.preventDefault(),j()},onTouchEnd:G=>{G.preventDefault(),N()},onKeyDown:G=>{(G.key==="Enter"||G.key===" ")&&!G.repeat&&(G.preventDefault(),j())},onKeyUp:G=>{(G.key==="Enter"||G.key===" ")&&(G.preventDefault(),N())},children:o==="running"?y.jsxs(y.Fragment,{children:[y.jsxs("span",{className:"timer-page__minutes",children:[W.minutes,":",W.seconds]}),y.jsxs("span",{className:"timer-page__decimal",children:[".",W.centiseconds]})]}):o==="stopped"?y.jsxs(y.Fragment,{children:[y.jsxs("span",{className:"timer-page__minutes",children:[H.minutes,":",H.seconds]}),y.jsxs("span",{className:"timer-page__decimal",children:[".",H.centiseconds]})]}):K}),y.jsx("p",{className:"timer-page__instruction",children:P})]}),y.jsxs("div",{className:"timer-page__stats",role:"region","aria-label":"Statistics",children:[[["Best",k==null?void 0:k.best],["Ao5",k==null?void 0:k.ao5],["Ao12",k==null?void 0:k.ao12],["Ao50",k==null?void 0:k.ao50],["Mean",k==null?void 0:k.mean]].map(([G,F])=>y.jsxs("div",{className:"timer-page__stat",children:[y.jsx("span",{className:"timer-page__stat-label",children:G}),F!=null?y.jsxs("span",{className:"timer-page__stat-value",children:[ke(F).minutes,":",ke(F).seconds,y.jsxs("span",{className:"timer-page__decimal",children:[".",ke(F).centiseconds]})]}):y.jsx("span",{className:"timer-page__stat-value timer-page__stat-value--empty",children:"—"})]},G)),y.jsxs("div",{className:"timer-page__stat",children:[y.jsx("span",{className:"timer-page__stat-label",children:"Solves"}),y.jsx("span",{className:"timer-page__stat-value",children:n.length})]})]})]}),y.jsxs("aside",{className:"timer-page__sidebar","aria-label":"Session controls",children:[y.jsxs("div",{className:"timer-page__panel",children:[y.jsx("h2",{className:"timer-page__panel-title",children:"Session"}),y.jsx("select",{className:"timer-page__session-select","aria-label":"Select session",value:t,onChange:G=>{i(G.target.value),M(G.target.value)},children:RA.map(G=>y.jsx("option",{value:G,children:G==="sq1"?"Square-1":G[0].toUpperCase()+G.slice(1)},G))})]}),y.jsxs("div",{className:"timer-page__panel",children:[y.jsx("h2",{className:"timer-page__panel-title",children:"Scramble"}),y.jsxs("div",{className:"timer-page__scramble-type",children:[y.jsx("span",{className:"timer-page__scramble-label",children:t}),y.jsxs("button",{className:"timer-page__scramble-btn","aria-label":"Generate new scramble",onClick:()=>M(),children:[y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:y.jsx("path",{d:"M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"})}),"New Scramble"]})]})]}),y.jsxs("div",{className:"timer-page__panel",children:[y.jsx("h2",{className:"timer-page__panel-title",children:"Last 10 Solves"}),y.jsx("div",{className:"timer-page__solve-list",role:"list","aria-label":"Recent solves",children:n.length===0?y.jsx("div",{className:"timer-page__empty-state",children:y.jsx("p",{children:"No solves yet. Start your first solve!"})}):n.slice(0,10).map((G,F)=>{const A=ke(G.time);return y.jsxs("div",{className:"timer-page__solve-item",children:[y.jsx("span",{className:"timer-page__solve-index",children:F+1}),y.jsxs("span",{className:"timer-page__solve-time",children:[A.minutes,":",A.seconds,".",A.centiseconds]}),y.jsx("button",{className:"timer-page__solve-delete","aria-label":"Delete solve",onClick:()=>oe(F),children:y.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:y.jsx("path",{d:"M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"})})})]},F)})})]}),y.jsx(MA,{metronome:s,setMetronome:a})]})]})}const wA=Object.keys(db);function TA({learned:n,setLearned:e,algStats:t,setAlgStats:i,metronome:r}){const[s,a]=z.useState("pll"),o=db[s]||[],[l,c]=z.useState(0),u=o[l]?{...o[l],id:`${s}-${l}`}:null,[d,f]=z.useState("idle"),[p,g]=z.useState(0),[m,_]=z.useState(0),[h,v]=z.useState([]),[x,S]=z.useState({best:null,avg:null,count:0}),M=z.useRef(d);M.current=d;const R=ml(d==="running",p);Yp(r,d==="running");function E(){f("running"),g(Date.now())}function L(){if(M.current!=="running"||!u)return;const A=Date.now()-p;_(A),f("stopped"),i(Y=>{const ee=Y[u.id]||{best:null,attempts:0,success:0,times:[]},D=[...ee.times,A],Me=ee.best==null||A<ee.best?A:ee.best,ye=D.reduce((le,_e)=>le+_e,0)/D.length;return{...Y,[u.id]:{best:Me,avg:ye,attempts:ee.attempts+1,success:ee.success+1,times:D}}}),v(Y=>{const ee=[{algId:u.id,algName:u.name,time:A,date:Date.now()},...Y];return ee.length>50?ee.slice(0,50):ee}),S(Y=>{const ee=Y.count+1;return{best:Y.best==null||A<Y.best?A:Y.best,avg:(Y.avg==null?0:Y.avg*Y.count+A)/ee,count:ee}})}const{isReady:b,begin:w,end:$,cancel:j}=hb(E);function N(){c(A=>Math.min(A+1,o.length-1)),f("idle"),_(0),j()}function B(){c(A=>Math.max(A-1,0)),f("idle"),_(0),j()}function k(){if(d==="running"){L();return}if(d==="stopped"){f("idle"),_(0),N();return}w()}function K(){$()}z.useEffect(()=>{function A(ee){["INPUT","SELECT","TEXTAREA"].includes(ee.target.tagName)||(ee.code==="Space"?(ee.preventDefault(),ee.repeat||k()):ee.key==="ArrowRight"?N():ee.key==="ArrowLeft"&&B())}function Y(ee){ee.code==="Space"&&(ee.preventDefault(),K())}return document.addEventListener("keydown",A),document.addEventListener("keyup",Y),()=>{document.removeEventListener("keydown",A),document.removeEventListener("keyup",Y)}},[d,l,o.length,p]);function X(){u&&e(A=>{const Y=new Set(A);return Y.has(u.id)?Y.delete(u.id):Y.add(u.id),Y})}const P=u?t[u.id]||{best:null,avg:null,attempts:0,success:0}:{best:null,avg:null,attempts:0,success:0},W=u?n.has(u.id):!1,H=o.filter((A,Y)=>n.has(`${s}-${Y}`)).length,oe=o.length?Math.round(H/o.length*100):0;let G="timer-page__alg-display"+(b?" timer-page__display--ready":""),F=b?"Release to start":"Press and hold Space or click, then release to start";return d==="running"?(G="timer-page__alg-display timer-page__display--running",F="Press Space or click to stop"):d==="stopped"&&(F="Press Space or click for next algorithm"),y.jsxs("div",{className:"timer-page__mode-panel","data-mode":"alg-training",children:[y.jsxs("div",{className:"timer-page__alg-main",children:[y.jsxs("div",{className:"timer-page__panel",children:[y.jsx("div",{className:"timer-page__alg-header",children:y.jsx("select",{className:"timer-page__session-select","aria-label":"Algorithm set",value:s,onChange:A=>{a(A.target.value),c(0),f("idle")},children:wA.map(A=>y.jsx("option",{value:A,children:A.toUpperCase()},A))})}),u&&y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"timer-page__alg-info",children:[y.jsx("span",{className:"timer-page__alg-badge",children:u.type.toUpperCase()}),y.jsx("h3",{className:"timer-page__alg-name",children:u.name}),y.jsx("code",{className:"timer-page__alg-algorithm",children:u.alg})]}),y.jsxs("div",{className:"timer-page__alg-stats",children:[y.jsxs("div",{className:"timer-page__alg-stat",children:[y.jsx("span",{className:"timer-page__alg-stat-label",children:"Best"}),y.jsx("span",{className:"timer-page__alg-stat-value",children:P.best!=null?`${ke(P.best).minutes}:${ke(P.best).seconds}.${ke(P.best).centiseconds}`:"—"})]}),y.jsxs("div",{className:"timer-page__alg-stat",children:[y.jsx("span",{className:"timer-page__alg-stat-label",children:"Avg"}),y.jsx("span",{className:"timer-page__alg-stat-value",children:P.avg!=null?`${ke(P.avg).minutes}:${ke(P.avg).seconds}.${ke(P.avg).centiseconds}`:"—"})]}),y.jsxs("div",{className:"timer-page__alg-stat",children:[y.jsx("span",{className:"timer-page__alg-stat-label",children:"Attempts"}),y.jsx("span",{className:"timer-page__alg-stat-value",children:P.attempts})]}),y.jsxs("div",{className:"timer-page__alg-stat",children:[y.jsx("span",{className:"timer-page__alg-stat-label",children:"Success"}),y.jsx("span",{className:"timer-page__alg-stat-value",children:P.attempts?`${Math.round(P.success/P.attempts*100)}%`:"—%"})]})]}),y.jsxs("div",{className:"timer-page__alg-actions",children:[y.jsxs("button",{className:"timer-page__btn"+(W?"":" timer-page__btn--primary"),"aria-pressed":W,onClick:X,children:[y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[y.jsx("path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14"}),y.jsx("polyline",{points:"22 4 12 14.01 9 11.01"})]}),W?"Mark Unlearned":"Mark Learned"]}),y.jsxs("button",{className:"timer-page__btn","aria-label":"Next algorithm",onClick:N,children:[y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:y.jsx("polygon",{points:"5 3 19 12 5 21 5 3"})}),"Next Algorithm"]}),y.jsxs("button",{className:"timer-page__btn","aria-label":"Previous algorithm",onClick:B,children:[y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:y.jsx("polygon",{points:"19 3 5 12 19 21 19 3"})}),"Previous"]})]})]})]}),y.jsxs("div",{className:"timer-page__alg-timer-area",children:[y.jsxs("div",{className:"timer-page__alg-timer",role:"timer","aria-live":"polite","aria-label":"Algorithm Timer",children:[y.jsx("div",{className:G,tabIndex:0,role:"button",onMouseDown:A=>{A.preventDefault(),k()},onMouseUp:K,onMouseLeave:K,onTouchStart:A=>{A.preventDefault(),k()},onTouchEnd:A=>{A.preventDefault(),K()},onKeyDown:A=>{(A.key==="Enter"||A.key===" ")&&!A.repeat&&(A.preventDefault(),k())},onKeyUp:A=>{(A.key==="Enter"||A.key===" ")&&(A.preventDefault(),K())},children:d==="running"?y.jsxs(y.Fragment,{children:[y.jsxs("span",{className:"timer-page__minutes",children:[ke(R).minutes,":",ke(R).seconds]}),y.jsxs("span",{className:"timer-page__decimal",children:[".",ke(R).centiseconds]})]}):d==="stopped"?y.jsxs(y.Fragment,{children:[y.jsxs("span",{className:"timer-page__minutes",children:[ke(m).minutes,":",ke(m).seconds]}),y.jsxs("span",{className:"timer-page__decimal",children:[".",ke(m).centiseconds]})]}):"0.00"}),y.jsx("p",{className:"timer-page__instruction",children:F})]}),y.jsxs("div",{className:"timer-page__alg-session-stats",children:[y.jsxs("div",{className:"timer-page__stat",children:[y.jsx("span",{className:"timer-page__stat-label",children:"Session Best"}),x.best!=null?y.jsxs("span",{className:"timer-page__stat-value",children:[ke(x.best).minutes,":",ke(x.best).seconds,".",ke(x.best).centiseconds]}):y.jsx("span",{className:"timer-page__stat-value timer-page__stat-value--empty",children:"—"})]}),y.jsxs("div",{className:"timer-page__stat",children:[y.jsx("span",{className:"timer-page__stat-label",children:"Session Avg"}),x.avg!=null?y.jsxs("span",{className:"timer-page__stat-value",children:[ke(x.avg).minutes,":",ke(x.avg).seconds,".",ke(x.avg).centiseconds]}):y.jsx("span",{className:"timer-page__stat-value timer-page__stat-value--empty",children:"—"})]}),y.jsxs("div",{className:"timer-page__stat",children:[y.jsx("span",{className:"timer-page__stat-label",children:"Total Drills"}),y.jsx("span",{className:"timer-page__stat-value",children:x.count})]})]}),y.jsxs("div",{className:"timer-page__alg-history",role:"region","aria-label":"Recent drills",children:[y.jsx("h3",{className:"timer-page__panel-title",children:"Recent Drills"}),y.jsx("div",{className:"timer-page__solve-list",children:h.length===0?y.jsx("div",{className:"timer-page__empty-state",children:y.jsx("p",{children:"No drills yet. Start practicing!"})}):h.slice(0,10).map((A,Y)=>{const ee=ke(A.time);return y.jsxs("div",{className:"timer-page__solve-item",children:[y.jsx("span",{className:"timer-page__solve-index",children:Y+1}),y.jsx("span",{className:"timer-page__solve-time",children:A.algName}),y.jsxs("span",{className:"timer-page__solve-time",children:[ee.minutes,":",ee.seconds,".",ee.centiseconds]})]},Y)})})]})]})]}),y.jsxs("aside",{className:"timer-page__sidebar alg-sidebar","aria-label":"Algorithm library",children:[y.jsxs("div",{className:"timer-page__panel",children:[y.jsx("h2",{className:"timer-page__panel-title",children:"Algorithm Library"}),y.jsx("div",{className:"timer-page__alg-library",role:"listbox","aria-label":"All algorithms in set",children:o.map((A,Y)=>{const ee=`${s}-${Y}`,D=Y===l,Me=n.has(ee);return y.jsxs("div",{className:"timer-page__alg-library-item",role:"option","aria-selected":D,onClick:()=>{c(Y),f("idle")},children:[y.jsxs("div",{className:"timer-page__alg-library-info",children:[y.jsx("span",{className:"timer-page__alg-library-name",children:A.name}),y.jsx("span",{className:"timer-page__alg-library-algo",children:A.alg})]}),Me&&y.jsxs("span",{className:"timer-page__alg-library-learned",children:[y.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:y.jsx("polyline",{points:"20 6 9 17 4 12"})})," Learned"]})]},ee)})})]}),y.jsxs("div",{className:"timer-page__panel",children:[y.jsx("h2",{className:"timer-page__panel-title",children:"Progress"}),y.jsxs("div",{className:"timer-page__progress-overview",children:[y.jsx("div",{className:"timer-page__progress-bar",children:y.jsx("div",{className:"timer-page__progress-fill",style:{width:`${oe}%`}})}),y.jsxs("div",{className:"timer-page__progress-text",children:[H," / ",o.length," learned (",oe,"%)"]})]})]})]})]})}const UA={best:null,avg:null,count:0};function Qs(n){return{name:n,phase:"idle",startTime:0,elapsedTime:0,solves:[],stats:{...UA}}}function CA({player1Name:n,setPlayer1Name:e,player2Name:t,setPlayer2Name:i,metronome:r}){const[s,a]=z.useState("single"),[o,l]=z.useState("idle"),[c,u]=z.useState(3),[d,f]=z.useState(0),[p,g]=z.useState(""),[m,_]=z.useState(()=>Qs(n)),[h,v]=z.useState(()=>Qs(t)),[x,S]=z.useState([]),M=s==="single"?1:s==="ao5"?5:12,R=z.useRef(o);R.current=o;const E=z.useRef(null),L=z.useRef(m);L.current=m;const b=z.useRef(h);b.current=h;const w=ml(m.phase==="running",m.startTime),$=ml(h.phase==="running",h.startTime);Yp(r,o==="running"),z.useEffect(()=>{_(F=>({...F,name:n}))},[n]),z.useEffect(()=>{v(F=>({...F,name:t}))},[t]);function j(){g(Th("3x3"))}function N(){_(Qs(n)),v(Qs(t)),S([]),f(0),j(),k()}function B(){E.current!==null&&(clearInterval(E.current),E.current=null)}function k(){B(),l("countdown"),u(3);let F=3;E.current=setInterval(()=>{F-=1,F>0?u(F):(B(),K())},1e3)}function K(){const F=Date.now();l("running"),_(A=>({...A,phase:"running",startTime:F})),v(A=>({...A,phase:"running",startTime:F}))}function X(F){const A=F===1?_:v,Y=F===1?L.current:b.current;if(Y.phase!=="running")return;const ee=Date.now()-Y.startTime,D=[...Y.solves,{time:ee,scramble:p,date:Date.now()}],Me=Y.stats.best==null||ee<Y.stats.best?ee:Y.stats.best,ye=D.reduce((le,_e)=>le+_e.time,0)/D.length;A(le=>({...le,phase:"stopped",elapsedTime:ee,solves:D,stats:{best:Me,avg:ye,count:D.length}}))}z.useEffect(()=>{if(o==="running"&&m.phase==="stopped"&&h.phase==="stopped"){S(A=>[...A,{p1Name:m.name,p2Name:h.name,p1Time:m.elapsedTime,p2Time:h.elapsedTime,scramble:p}]);const F=d+1;if(f(F),F<M){const A=setTimeout(()=>{_(Y=>({...Y,phase:"idle"})),v(Y=>({...Y,phase:"idle"})),j(),k()},2e3);return()=>clearTimeout(A)}l("finished")}},[m.phase,h.phase]);function P(){B(),l("idle"),f(0),_(Qs(n)),v(Qs(t)),S([]),j()}z.useEffect(()=>{j()},[]),z.useEffect(()=>()=>B(),[]),z.useEffect(()=>{function F(A){["INPUT","SELECT","TEXTAREA"].includes(A.target.tagName)||(A.code==="KeyQ"?L.current.phase==="running"&&X(1):A.code==="KeyP"?b.current.phase==="running"&&X(2):A.key==="Escape"&&P())}return document.addEventListener("keydown",F),()=>document.removeEventListener("keydown",F)},[p]);const W=m.solves.length?m.solves.reduce((F,A)=>F+A.time,0)/m.solves.length:null,H=h.solves.length?h.solves.reduce((F,A)=>F+A.time,0)/h.solves.length:null,oe=W!=null&&H!=null?W<H?1:2:null;function G(F,A,Y,ee,D,Me){let ye="0.00",le="timer-page__race-display",_e=`Starts with countdown · ${Me} or click to stop`;if(A.phase==="running"){const Ue=ke(Y);ye=y.jsxs(y.Fragment,{children:[y.jsxs("span",{className:"timer-page__minutes",children:[Ue.minutes,":",Ue.seconds]}),y.jsxs("span",{className:"timer-page__decimal",children:[".",Ue.centiseconds]})]}),le+=" timer-page__display--running",_e="Solving…"}else if(A.phase==="stopped"){const Ue=ke(A.elapsedTime);ye=y.jsxs(y.Fragment,{children:[y.jsxs("span",{className:"timer-page__minutes",children:[Ue.minutes,":",Ue.seconds]}),y.jsxs("span",{className:"timer-page__decimal",children:[".",Ue.centiseconds]})]}),_e="Solve complete"}return y.jsxs("div",{className:"timer-page__race-player","data-player":F,children:[y.jsxs("div",{className:"timer-page__race-player-header",children:[y.jsxs("span",{className:"timer-page__race-player-label",children:["Player ",F]}),y.jsx("input",{type:"text",className:"timer-page__race-player-name",placeholder:F===1?"Your name":"Friend's name",value:ee,maxLength:16,onChange:Ue=>D(Ue.target.value)})]}),y.jsxs("div",{className:"timer-page__race-timer-area",children:[y.jsxs("div",{className:"timer-page__race-scramble",role:"region","aria-label":"Scramble",children:[y.jsx("span",{className:"timer-page__race-scramble-label",children:"Scramble"}),y.jsx("span",{children:p})]}),y.jsxs("div",{className:"timer-page__race-timer",role:"timer","aria-live":"polite","aria-label":`Player ${F} Timer`,children:[y.jsx("div",{className:le,tabIndex:0,role:"button",onClick:()=>{A.phase==="running"&&X(F)},onKeyDown:Ue=>{(Ue.key==="Enter"||Ue.key===" ")&&A.phase==="running"&&(Ue.preventDefault(),X(F))},children:ye}),y.jsx("p",{className:"timer-page__race-instruction",children:_e})]}),y.jsxs("div",{className:"timer-page__race-stats",role:"region","aria-label":`Player ${F} Statistics`,children:[y.jsxs("div",{className:"timer-page__race-stat",children:[y.jsx("span",{className:"timer-page__race-stat-label",children:"Best"}),y.jsx("span",{className:"timer-page__race-stat-value",children:A.stats.best!=null?`${ke(A.stats.best).minutes}:${ke(A.stats.best).seconds}.${ke(A.stats.best).centiseconds}`:"—"})]}),y.jsxs("div",{className:"timer-page__race-stat",children:[y.jsx("span",{className:"timer-page__race-stat-label",children:"Avg"}),y.jsx("span",{className:"timer-page__race-stat-value",children:A.stats.avg!=null?`${ke(A.stats.avg).minutes}:${ke(A.stats.avg).seconds}.${ke(A.stats.avg).centiseconds}`:"—"})]}),y.jsxs("div",{className:"timer-page__race-stat",children:[y.jsx("span",{className:"timer-page__race-stat-label",children:"Solves"}),y.jsx("span",{className:"timer-page__race-stat-value",children:A.stats.count})]})]})]})]})}return y.jsxs("div",{className:"timer-page__mode-panel","data-mode":"friend-race",children:[y.jsxs("div",{className:"timer-page__race-header",children:[y.jsx("h2",{className:"timer-page__race-title",children:"Friend Race"}),y.jsxs("div",{className:"timer-page__race-controls",children:[y.jsxs("select",{className:"timer-page__race-format","aria-label":"Race format",value:s,onChange:F=>a(F.target.value),disabled:o==="running"||o==="countdown",children:[y.jsx("option",{value:"single",children:"Single Race"}),y.jsx("option",{value:"ao5",children:"Best of 5 (Ao5)"}),y.jsx("option",{value:"ao12",children:"Best of 12 (Ao12)"})]}),o==="idle"||o==="finished"?y.jsxs("button",{className:"timer-page__btn timer-page__btn--primary",onClick:N,children:[y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:y.jsx("polygon",{points:"5 3 19 12 5 21 5 3"})}),"Start Race"]}):y.jsxs("button",{className:"timer-page__btn",onClick:P,children:[y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[y.jsx("path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}),y.jsx("path",{d:"M3 3v5h5"})]}),"Reset Race"]})]})]}),y.jsx("div",{className:"timer-page__race-status","aria-live":"polite",children:y.jsxs("span",{className:"timer-page__race-status-text",children:[o==="idle"&&"Configure players and press Start Race",o==="countdown"&&`Race starts in ${c}...`,o==="running"&&`Solve ${d+1} of ${M}`,o==="finished"&&(oe?`Race finished! Winner: ${oe===1?m.name:h.name}`:"Race finished! Tie")]})}),o==="countdown"&&y.jsx("div",{className:"timer-page__race-countdown",role:"status","aria-live":"assertive",children:y.jsx("span",{className:"timer-page__race-countdown-number",children:c})}),o!=="finished"?y.jsxs("div",{className:"timer-page__race-split",children:[G(1,m,w,n,e,y.jsx("kbd",{children:"Q"})),G(2,h,$,t,i,y.jsx("kbd",{children:"P"}))]}):y.jsxs("div",{className:"timer-page__race-results",children:[y.jsx("h3",{className:"timer-page__panel-title",children:"Race Results"}),y.jsx("div",{className:"timer-page__race-results-content",children:x.map((F,A)=>{const Y=ke(F.p1Time),ee=ke(F.p2Time),D=F.p1Time<F.p2Time?1:2;return y.jsxs("div",{className:"timer-page__race-result-item",children:[y.jsx("span",{className:"timer-page__race-result-rank",children:A+1}),y.jsx("span",{className:"timer-page__race-result-name",children:F.p1Name}),y.jsxs("span",{className:"timer-page__race-result-time"+(D===1?" timer-page__race-result-time--winner":""),children:[Y.minutes,":",Y.seconds,".",Y.centiseconds]}),y.jsx("span",{className:"timer-page__race-result-name",children:F.p2Name}),y.jsxs("span",{className:"timer-page__race-result-time"+(D===2?" timer-page__race-result-time--winner":""),children:[ee.minutes,":",ee.seconds,".",ee.centiseconds]})]},A)})}),y.jsxs("button",{className:"timer-page__btn timer-page__btn--primary",onClick:N,children:[y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[y.jsx("path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}),y.jsx("path",{d:"M3 3v5h5"})]}),"Race Again"]})]})]})}const uf=[{id:"classic",label:"Classic Timer",desc:"Standard speedcubing timer with inspection",icon:y.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[y.jsx("circle",{cx:"12",cy:"12",r:"10"}),y.jsx("path",{d:"M12 6v6l4 2"})]})},{id:"alg-training",label:"Algorithm Training",desc:"Practice OLL, PLL, F2L algorithms with drills",icon:y.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[y.jsx("path",{d:"M12 2L2 7l10 5 10-5-10-5z"}),y.jsx("path",{d:"M2 17l10 5 10-5"}),y.jsx("path",{d:"M2 12l10 5 10-5"})]})},{id:"friend-race",label:"Friend Race",desc:"Split-screen dual timer for local competition",icon:y.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[y.jsx("path",{d:"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"}),y.jsx("circle",{cx:"9",cy:"7",r:"4"}),y.jsx("path",{d:"M23 21v-2a4 4 0 0 0-3-3.87"}),y.jsx("path",{d:"M16 3.13a4 4 0 0 1 0 7.75"})]})}];function LA(){const n=vA()||{},[e,t]=z.useState("classic"),[i,r]=z.useState(n.solves||[]),[s,a]=z.useState(n.puzzle||"3x3"),[o,l]=z.useState(n.inspectionEnabled??!0),[c,u]=z.useState(n.focusMode??!0),[d,f]=z.useState(n.metronome||{enabled:!1,bpm:120,sound:"click",volume:.5,onlyDuringSolve:!0}),[p,g]=z.useState(()=>new Set(n.learned||[])),[m,_]=z.useState(n.algStats||{}),[h,v]=z.useState(n.player1Name||"Player 1"),[x,S]=z.useState(n.player2Name||"Player 2"),[M,R]=z.useState(!1),E=z.useRef(null),L=uf.find(b=>b.id===e)||uf[0];return z.useEffect(()=>{if(!M)return;function b($){E.current&&!E.current.contains($.target)&&R(!1)}function w($){$.key==="Escape"&&R(!1)}return document.addEventListener("mousedown",b),document.addEventListener("keydown",w),()=>{document.removeEventListener("mousedown",b),document.removeEventListener("keydown",w)}},[M]),z.useEffect(()=>{xA({solves:i,puzzle:s,inspectionEnabled:o,focusMode:c,metronome:d,learned:Array.from(p),algStats:m,player1Name:h,player2Name:x})},[i,s,o,c,d,p,m,h,x]),y.jsxs("div",{className:"timer-page","data-focus":c?"on":"off",children:[y.jsx("h1",{className:"timer-page__title",children:"Timer"}),y.jsxs("div",{className:"timer-page__controls",children:[y.jsxs("label",{className:"timer-page__toggle",children:[y.jsx("input",{type:"checkbox",checked:o,onChange:b=>l(b.target.checked)}),y.jsx("span",{children:"15s Inspection"})]}),y.jsxs("label",{className:"timer-page__toggle",children:[y.jsx("input",{type:"checkbox",checked:c,onChange:b=>u(b.target.checked)}),y.jsx("span",{children:"Focus Mode"})]}),y.jsxs("div",{ref:E,style:{position:"relative"},children:[y.jsxs("button",{className:"timer-page__btn","aria-haspopup":"listbox","aria-expanded":M,"aria-controls":"modeList",onClick:()=>R(b=>!b),children:[y.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[y.jsx("rect",{x:"3",y:"3",width:"7",height:"9",rx:"1"}),y.jsx("rect",{x:"14",y:"3",width:"7",height:"9",rx:"1"}),y.jsx("rect",{x:"3",y:"15",width:"7",height:"9",rx:"1"}),y.jsx("rect",{x:"14",y:"15",width:"7",height:"9",rx:"1"})]}),y.jsx("span",{children:L.label}),y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:y.jsx("path",{d:"M6 9l6 6 6-6"})})]}),y.jsx("div",{className:"timer-page__mode-dropdown",id:"modeList",role:"listbox","aria-label":"Timer modes",hidden:!M,children:uf.map(b=>y.jsxs("div",{className:"timer-page__mode-option","data-mode":b.id,role:"option","aria-selected":e===b.id,tabIndex:0,onClick:()=>{t(b.id),R(!1)},onKeyDown:w=>{(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),t(b.id),R(!1))},children:[b.icon,y.jsx("span",{children:b.label}),y.jsx("span",{className:"timer-page__mode-desc",children:b.desc})]},b.id))})]})]}),y.jsxs("div",{className:"timer-page__main",id:"timerMain",children:[e==="classic"&&y.jsx(EA,{solves:i,setSolves:r,puzzle:s,setPuzzle:a,inspectionEnabled:o,metronome:d,setMetronome:f}),e==="alg-training"&&y.jsx(TA,{learned:p,setLearned:g,algStats:m,setAlgStats:_,metronome:d}),e==="friend-race"&&y.jsx(CA,{player1Name:h,setPlayer1Name:v,player2Name:x,setPlayer2Name:S,metronome:d})]})]})}function AA(){const{pathname:n,hash:e}=Ya();return z.useEffect(()=>{if(e){const t=document.getElementById(e.slice(1));if(t){t.scrollIntoView({behavior:"smooth"});return}}window.scrollTo(0,0)},[n,e]),null}function PA(){return y.jsxs($R,{basename:"/",children:[y.jsx(AA,{}),y.jsx(BR,{children:y.jsxs(ar,{element:y.jsx(i1,{}),children:[y.jsx(ar,{path:"/",element:y.jsx(LL,{})}),y.jsx(ar,{path:"/learn",element:y.jsx(PL,{})}),y.jsx(ar,{path:"/beginner",element:y.jsx(zL,{})}),y.jsx(ar,{path:"/advanced",element:y.jsx(nA,{})}),y.jsx(ar,{path:"/pro",element:y.jsx(mA,{})}),y.jsx(ar,{path:"/timer",element:y.jsx(LA,{})})]})})]})}Sx(document.getElementById("root")).render(y.jsx(PA,{}));
