function m_(s,e){for(var t=0;t<e.length;t++){const r=e[t];if(typeof r!="string"&&!Array.isArray(r)){for(const o in r)if(o!=="default"&&!(o in s)){const l=Object.getOwnPropertyDescriptor(r,o);l&&Object.defineProperty(s,o,l.get?l:{enumerable:!0,get:()=>r[o]})}}}return Object.freeze(Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function Eg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var kc={exports:{}},ka={},Bc={exports:{}},mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var em;function g_(){if(em)return mt;em=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),x=Symbol.iterator;function v(O){return O===null||typeof O!="object"?null:(O=x&&O[x]||O["@@iterator"],typeof O=="function"?O:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,R={};function _(O,Q,ke){this.props=O,this.context=Q,this.refs=R,this.updater=ke||M}_.prototype.isReactComponent={},_.prototype.setState=function(O,Q){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,Q,"setState")},_.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function y(){}y.prototype=_.prototype;function b(O,Q,ke){this.props=O,this.context=Q,this.refs=R,this.updater=ke||M}var P=b.prototype=new y;P.constructor=b,E(P,_.prototype),P.isPureReactComponent=!0;var L=Array.isArray,F=Object.prototype.hasOwnProperty,N={current:null},S={key:!0,ref:!0,__self:!0,__source:!0};function C(O,Q,ke){var ne,ge={},Me=null,Ue=null;if(Q!=null)for(ne in Q.ref!==void 0&&(Ue=Q.ref),Q.key!==void 0&&(Me=""+Q.key),Q)F.call(Q,ne)&&!S.hasOwnProperty(ne)&&(ge[ne]=Q[ne]);var _e=arguments.length-2;if(_e===1)ge.children=ke;else if(1<_e){for(var Ge=Array(_e),yt=0;yt<_e;yt++)Ge[yt]=arguments[yt+2];ge.children=Ge}if(O&&O.defaultProps)for(ne in _e=O.defaultProps,_e)ge[ne]===void 0&&(ge[ne]=_e[ne]);return{$$typeof:s,type:O,key:Me,ref:Ue,props:ge,_owner:N.current}}function Y(O,Q){return{$$typeof:s,type:O.type,key:Q,ref:O.ref,props:O.props,_owner:O._owner}}function B(O){return typeof O=="object"&&O!==null&&O.$$typeof===s}function $(O){var Q={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(ke){return Q[ke]})}var se=/\/+/g;function V(O,Q){return typeof O=="object"&&O!==null&&O.key!=null?$(""+O.key):Q.toString(36)}function le(O,Q,ke,ne,ge){var Me=typeof O;(Me==="undefined"||Me==="boolean")&&(O=null);var Ue=!1;if(O===null)Ue=!0;else switch(Me){case"string":case"number":Ue=!0;break;case"object":switch(O.$$typeof){case s:case e:Ue=!0}}if(Ue)return Ue=O,ge=ge(Ue),O=ne===""?"."+V(Ue,0):ne,L(ge)?(ke="",O!=null&&(ke=O.replace(se,"$&/")+"/"),le(ge,Q,ke,"",function(yt){return yt})):ge!=null&&(B(ge)&&(ge=Y(ge,ke+(!ge.key||Ue&&Ue.key===ge.key?"":(""+ge.key).replace(se,"$&/")+"/")+O)),Q.push(ge)),1;if(Ue=0,ne=ne===""?".":ne+":",L(O))for(var _e=0;_e<O.length;_e++){Me=O[_e];var Ge=ne+V(Me,_e);Ue+=le(Me,Q,ke,Ge,ge)}else if(Ge=v(O),typeof Ge=="function")for(O=Ge.call(O),_e=0;!(Me=O.next()).done;)Me=Me.value,Ge=ne+V(Me,_e++),Ue+=le(Me,Q,ke,Ge,ge);else if(Me==="object")throw Q=String(O),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return Ue}function oe(O,Q,ke){if(O==null)return O;var ne=[],ge=0;return le(O,ne,"","",function(Me){return Q.call(ke,Me,ge++)}),ne}function he(O){if(O._status===-1){var Q=O._result;Q=Q(),Q.then(function(ke){(O._status===0||O._status===-1)&&(O._status=1,O._result=ke)},function(ke){(O._status===0||O._status===-1)&&(O._status=2,O._result=ke)}),O._status===-1&&(O._status=0,O._result=Q)}if(O._status===1)return O._result.default;throw O._result}var G={current:null},q={transition:null},j={ReactCurrentDispatcher:G,ReactCurrentBatchConfig:q,ReactCurrentOwner:N};function K(){throw Error("act(...) is not supported in production builds of React.")}return mt.Children={map:oe,forEach:function(O,Q,ke){oe(O,function(){Q.apply(this,arguments)},ke)},count:function(O){var Q=0;return oe(O,function(){Q++}),Q},toArray:function(O){return oe(O,function(Q){return Q})||[]},only:function(O){if(!B(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},mt.Component=_,mt.Fragment=t,mt.Profiler=o,mt.PureComponent=b,mt.StrictMode=r,mt.Suspense=h,mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=j,mt.act=K,mt.cloneElement=function(O,Q,ke){if(O==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+O+".");var ne=E({},O.props),ge=O.key,Me=O.ref,Ue=O._owner;if(Q!=null){if(Q.ref!==void 0&&(Me=Q.ref,Ue=N.current),Q.key!==void 0&&(ge=""+Q.key),O.type&&O.type.defaultProps)var _e=O.type.defaultProps;for(Ge in Q)F.call(Q,Ge)&&!S.hasOwnProperty(Ge)&&(ne[Ge]=Q[Ge]===void 0&&_e!==void 0?_e[Ge]:Q[Ge])}var Ge=arguments.length-2;if(Ge===1)ne.children=ke;else if(1<Ge){_e=Array(Ge);for(var yt=0;yt<Ge;yt++)_e[yt]=arguments[yt+2];ne.children=_e}return{$$typeof:s,type:O.type,key:ge,ref:Me,props:ne,_owner:Ue}},mt.createContext=function(O){return O={$$typeof:c,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},O.Provider={$$typeof:l,_context:O},O.Consumer=O},mt.createElement=C,mt.createFactory=function(O){var Q=C.bind(null,O);return Q.type=O,Q},mt.createRef=function(){return{current:null}},mt.forwardRef=function(O){return{$$typeof:f,render:O}},mt.isValidElement=B,mt.lazy=function(O){return{$$typeof:g,_payload:{_status:-1,_result:O},_init:he}},mt.memo=function(O,Q){return{$$typeof:p,type:O,compare:Q===void 0?null:Q}},mt.startTransition=function(O){var Q=q.transition;q.transition={};try{O()}finally{q.transition=Q}},mt.unstable_act=K,mt.useCallback=function(O,Q){return G.current.useCallback(O,Q)},mt.useContext=function(O){return G.current.useContext(O)},mt.useDebugValue=function(){},mt.useDeferredValue=function(O){return G.current.useDeferredValue(O)},mt.useEffect=function(O,Q){return G.current.useEffect(O,Q)},mt.useId=function(){return G.current.useId()},mt.useImperativeHandle=function(O,Q,ke){return G.current.useImperativeHandle(O,Q,ke)},mt.useInsertionEffect=function(O,Q){return G.current.useInsertionEffect(O,Q)},mt.useLayoutEffect=function(O,Q){return G.current.useLayoutEffect(O,Q)},mt.useMemo=function(O,Q){return G.current.useMemo(O,Q)},mt.useReducer=function(O,Q,ke){return G.current.useReducer(O,Q,ke)},mt.useRef=function(O){return G.current.useRef(O)},mt.useState=function(O){return G.current.useState(O)},mt.useSyncExternalStore=function(O,Q,ke){return G.current.useSyncExternalStore(O,Q,ke)},mt.useTransition=function(){return G.current.useTransition()},mt.version="18.3.1",mt}var tm;function mf(){return tm||(tm=1,Bc.exports=g_()),Bc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nm;function v_(){if(nm)return ka;nm=1;var s=mf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(f,h,p){var g,x={},v=null,M=null;p!==void 0&&(v=""+p),h.key!==void 0&&(v=""+h.key),h.ref!==void 0&&(M=h.ref);for(g in h)r.call(h,g)&&!l.hasOwnProperty(g)&&(x[g]=h[g]);if(f&&f.defaultProps)for(g in h=f.defaultProps,h)x[g]===void 0&&(x[g]=h[g]);return{$$typeof:e,type:f,key:v,ref:M,props:x,_owner:o.current}}return ka.Fragment=t,ka.jsx=c,ka.jsxs=c,ka}var im;function __(){return im||(im=1,kc.exports=v_()),kc.exports}var I=__(),Re=mf();const wg=Eg(Re),x_=m_({__proto__:null,default:wg},[Re]);var fl={},zc={exports:{}},Gn={},Hc={exports:{}},Gc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rm;function S_(){return rm||(rm=1,(function(s){function e(q,j){var K=q.length;q.push(j);e:for(;0<K;){var O=K-1>>>1,Q=q[O];if(0<o(Q,j))q[O]=j,q[K]=Q,K=O;else break e}}function t(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var j=q[0],K=q.pop();if(K!==j){q[0]=K;e:for(var O=0,Q=q.length,ke=Q>>>1;O<ke;){var ne=2*(O+1)-1,ge=q[ne],Me=ne+1,Ue=q[Me];if(0>o(ge,K))Me<Q&&0>o(Ue,ge)?(q[O]=Ue,q[Me]=K,O=Me):(q[O]=ge,q[ne]=K,O=ne);else if(Me<Q&&0>o(Ue,K))q[O]=Ue,q[Me]=K,O=Me;else break e}}return j}function o(q,j){var K=q.sortIndex-j.sortIndex;return K!==0?K:q.id-j.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,f=c.now();s.unstable_now=function(){return c.now()-f}}var h=[],p=[],g=1,x=null,v=3,M=!1,E=!1,R=!1,_=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(q){for(var j=t(p);j!==null;){if(j.callback===null)r(p);else if(j.startTime<=q)r(p),j.sortIndex=j.expirationTime,e(h,j);else break;j=t(p)}}function L(q){if(R=!1,P(q),!E)if(t(h)!==null)E=!0,he(F);else{var j=t(p);j!==null&&G(L,j.startTime-q)}}function F(q,j){E=!1,R&&(R=!1,y(C),C=-1),M=!0;var K=v;try{for(P(j),x=t(h);x!==null&&(!(x.expirationTime>j)||q&&!$());){var O=x.callback;if(typeof O=="function"){x.callback=null,v=x.priorityLevel;var Q=O(x.expirationTime<=j);j=s.unstable_now(),typeof Q=="function"?x.callback=Q:x===t(h)&&r(h),P(j)}else r(h);x=t(h)}if(x!==null)var ke=!0;else{var ne=t(p);ne!==null&&G(L,ne.startTime-j),ke=!1}return ke}finally{x=null,v=K,M=!1}}var N=!1,S=null,C=-1,Y=5,B=-1;function $(){return!(s.unstable_now()-B<Y)}function se(){if(S!==null){var q=s.unstable_now();B=q;var j=!0;try{j=S(!0,q)}finally{j?V():(N=!1,S=null)}}else N=!1}var V;if(typeof b=="function")V=function(){b(se)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,oe=le.port2;le.port1.onmessage=se,V=function(){oe.postMessage(null)}}else V=function(){_(se,0)};function he(q){S=q,N||(N=!0,V())}function G(q,j){C=_(function(){q(s.unstable_now())},j)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(q){q.callback=null},s.unstable_continueExecution=function(){E||M||(E=!0,he(F))},s.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<q?Math.floor(1e3/q):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(q){switch(v){case 1:case 2:case 3:var j=3;break;default:j=v}var K=v;v=j;try{return q()}finally{v=K}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(q,j){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var K=v;v=q;try{return j()}finally{v=K}},s.unstable_scheduleCallback=function(q,j,K){var O=s.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?O+K:O):K=O,q){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=K+Q,q={id:g++,callback:j,priorityLevel:q,startTime:K,expirationTime:Q,sortIndex:-1},K>O?(q.sortIndex=K,e(p,q),t(h)===null&&q===t(p)&&(R?(y(C),C=-1):R=!0,G(L,K-O))):(q.sortIndex=Q,e(h,q),E||M||(E=!0,he(F))),q},s.unstable_shouldYield=$,s.unstable_wrapCallback=function(q){var j=v;return function(){var K=v;v=j;try{return q.apply(this,arguments)}finally{v=K}}}})(Gc)),Gc}var sm;function y_(){return sm||(sm=1,Hc.exports=S_()),Hc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var am;function M_(){if(am)return Gn;am=1;var s=mf(),e=y_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},x={};function v(n){return h.call(x,n)?!0:h.call(g,n)?!1:p.test(n)?x[n]=!0:(g[n]=!0,!1)}function M(n,i,a,u){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,u){if(i===null||typeof i>"u"||M(n,i,a,u))return!0;if(u)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function R(n,i,a,u,d,m,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=w}var _={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){_[n]=new R(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];_[i]=new R(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){_[n]=new R(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){_[n]=new R(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){_[n]=new R(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){_[n]=new R(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){_[n]=new R(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){_[n]=new R(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){_[n]=new R(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function b(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,b);_[i]=new R(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,b);_[i]=new R(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,b);_[i]=new R(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){_[n]=new R(n,1,!1,n.toLowerCase(),null,!1,!1)}),_.xlinkHref=new R("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){_[n]=new R(n,1,!1,n.toLowerCase(),null,!0,!0)});function P(n,i,a,u){var d=_.hasOwnProperty(i)?_[i]:null;(d!==null?d.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,d,u)&&(a=null),u||d===null?v(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,u=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,u?n.setAttributeNS(u,i,a):n.setAttribute(i,a))))}var L=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,F=Symbol.for("react.element"),N=Symbol.for("react.portal"),S=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),Y=Symbol.for("react.profiler"),B=Symbol.for("react.provider"),$=Symbol.for("react.context"),se=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),oe=Symbol.for("react.memo"),he=Symbol.for("react.lazy"),G=Symbol.for("react.offscreen"),q=Symbol.iterator;function j(n){return n===null||typeof n!="object"?null:(n=q&&n[q]||n["@@iterator"],typeof n=="function"?n:null)}var K=Object.assign,O;function Q(n){if(O===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);O=i&&i[1]||""}return`
`+O+n}var ke=!1;function ne(n,i){if(!n||ke)return"";ke=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ue){var u=ue}Reflect.construct(n,[],i)}else{try{i.call()}catch(ue){u=ue}n.call(i.prototype)}else{try{throw Error()}catch(ue){u=ue}n()}}catch(ue){if(ue&&u&&typeof ue.stack=="string"){for(var d=ue.stack.split(`
`),m=u.stack.split(`
`),w=d.length-1,U=m.length-1;1<=w&&0<=U&&d[w]!==m[U];)U--;for(;1<=w&&0<=U;w--,U--)if(d[w]!==m[U]){if(w!==1||U!==1)do if(w--,U--,0>U||d[w]!==m[U]){var H=`
`+d[w].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=w&&0<=U);break}}}finally{ke=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?Q(n):""}function ge(n){switch(n.tag){case 5:return Q(n.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return n=ne(n.type,!1),n;case 11:return n=ne(n.type.render,!1),n;case 1:return n=ne(n.type,!0),n;default:return""}}function Me(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case S:return"Fragment";case N:return"Portal";case Y:return"Profiler";case C:return"StrictMode";case V:return"Suspense";case le:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case $:return(n.displayName||"Context")+".Consumer";case B:return(n._context.displayName||"Context")+".Provider";case se:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case oe:return i=n.displayName||null,i!==null?i:Me(n.type)||"Memo";case he:i=n._payload,n=n._init;try{return Me(n(i))}catch{}}return null}function Ue(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(i);case 8:return i===C?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ge(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function yt(n){var i=Ge(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,m=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(w){u=""+w,m.call(this,w)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(w){u=""+w},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function et(n){n._valueTracker||(n._valueTracker=yt(n))}function wt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),u="";return n&&(u=Ge(n)?n.checked?"true":"false":n.value),n=u,n!==a?(i.setValue(n),!0):!1}function Ct(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ft(n,i){var a=i.checked;return K({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function en(n,i){var a=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;a=_e(i.value!=null?i.value:a),n._wrapperState={initialChecked:u,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ot(n,i){i=i.checked,i!=null&&P(n,"checked",i,!1)}function _n(n,i){Ot(n,i);var a=_e(i.value),u=i.type;if(a!=null)u==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Cn(n,i.type,a):i.hasOwnProperty("defaultValue")&&Cn(n,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Dt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Cn(n,i,a){(i!=="number"||Ct(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Xt=Array.isArray;function tn(n,i,a,u){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&u&&(n[a].defaultSelected=!0)}else{for(a=""+_e(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,u&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function xn(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return K({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function bn(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Xt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:_e(a)}}function W(n,i){var a=_e(i.value),u=_e(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),u!=null&&(n.defaultValue=""+u)}function Pn(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function It(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Nt(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?It(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var be,Yt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,u,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,u,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(be=be||document.createElement("div"),be.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=be.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Je(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var st={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},D=["Webkit","ms","Moz","O"];Object.keys(st).forEach(function(n){D.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),st[i]=st[n]})});function T(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||st.hasOwnProperty(n)&&st[n]?(""+i).trim():i+"px"}function J(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var u=a.indexOf("--")===0,d=T(a,i[a],u);a==="float"&&(a="cssFloat"),u?n.setProperty(a,d):n[a]=d}}var xe=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pe(n,i){if(i){if(xe[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ce(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pe=null;function de(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var fe=null,Te=null,ze=null;function k(n){if(n=Ea(n)){if(typeof fe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ro(i),fe(n.stateNode,n.type,i))}}function ce(n){Te?ze?ze.push(n):ze=[n]:Te=n}function ve(){if(Te){var n=Te,i=ze;if(ze=Te=null,k(n),i)for(n=0;n<i.length;n++)k(i[n])}}function we(n,i){return n(i)}function De(){}var Ie=!1;function nt(n,i,a){if(Ie)return n(i,a);Ie=!0;try{return we(n,i,a)}finally{Ie=!1,(Te!==null||ze!==null)&&(De(),ve())}}function me(n,i){var a=n.stateNode;if(a===null)return null;var u=Ro(a);if(u===null)return null;a=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var ut=!1;if(f)try{var We={};Object.defineProperty(We,"passive",{get:function(){ut=!0}}),window.addEventListener("test",We,We),window.removeEventListener("test",We,We)}catch{ut=!1}function Fe(n,i,a,u,d,m,w,U,H){var ue=Array.prototype.slice.call(arguments,3);try{i.apply(a,ue)}catch(ye){this.onError(ye)}}var ot=!1,kt=null,Sn=!1,us=null,ia={onError:function(n){ot=!0,kt=n}};function lu(n,i,a,u,d,m,w,U,H){ot=!1,kt=null,Fe.apply(ia,arguments)}function oo(n,i,a,u,d,m,w,U,H){if(lu.apply(this,arguments),ot){if(ot){var ue=kt;ot=!1,kt=null}else throw Error(t(198));Sn||(Sn=!0,us=ue)}}function Ei(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function wi(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function cs(n){if(Ei(n)!==n)throw Error(t(188))}function lo(n){var i=n.alternate;if(!i){if(i=Ei(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,u=i;;){var d=a.return;if(d===null)break;var m=d.alternate;if(m===null){if(u=d.return,u!==null){a=u;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===a)return cs(d),n;if(m===u)return cs(d),i;m=m.sibling}throw Error(t(188))}if(a.return!==u.return)a=d,u=m;else{for(var w=!1,U=d.child;U;){if(U===a){w=!0,a=d,u=m;break}if(U===u){w=!0,u=d,a=m;break}U=U.sibling}if(!w){for(U=m.child;U;){if(U===a){w=!0,a=m,u=d;break}if(U===u){w=!0,u=m,a=d;break}U=U.sibling}if(!w)throw Error(t(189))}}if(a.alternate!==u)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ra(n){return n=lo(n),n!==null?Ur(n):null}function Ur(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Ur(n);if(i!==null)return i;n=n.sibling}return null}var sa=e.unstable_scheduleCallback,aa=e.unstable_cancelCallback,Fr=e.unstable_shouldYield,uu=e.unstable_requestPaint,Gt=e.unstable_now,uo=e.unstable_getCurrentPriorityLevel,oa=e.unstable_ImmediatePriority,co=e.unstable_UserBlockingPriority,ds=e.unstable_NormalPriority,fo=e.unstable_LowPriority,A=e.unstable_IdlePriority,z=null,ie=null;function ee(n){if(ie&&typeof ie.onCommitFiberRoot=="function")try{ie.onCommitFiberRoot(z,n,void 0,(n.current.flags&128)===128)}catch{}}var Z=Math.clz32?Math.clz32:Le,Ne=Math.log,Xe=Math.LN2;function Le(n){return n>>>=0,n===0?32:31-(Ne(n)/Xe|0)|0}var Oe=64,Qe=4194304;function tt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function dt(n,i){var a=n.pendingLanes;if(a===0)return 0;var u=0,d=n.suspendedLanes,m=n.pingedLanes,w=a&268435455;if(w!==0){var U=w&~d;U!==0?u=tt(U):(m&=w,m!==0&&(u=tt(m)))}else w=a&~d,w!==0?u=tt(w):m!==0&&(u=tt(m));if(u===0)return 0;if(i!==0&&i!==u&&(i&d)===0&&(d=u&-u,m=i&-i,d>=m||d===16&&(m&4194240)!==0))return i;if((u&4)!==0&&(u|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)a=31-Z(i),d=1<<a,u|=n[a],i&=~d;return u}function Ye(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ht(n,i){for(var a=n.suspendedLanes,u=n.pingedLanes,d=n.expirationTimes,m=n.pendingLanes;0<m;){var w=31-Z(m),U=1<<w,H=d[w];H===-1?((U&a)===0||(U&u)!==0)&&(d[w]=Ye(U,i)):H<=i&&(n.expiredLanes|=U),m&=~U}}function Ut(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function bt(){var n=Oe;return Oe<<=1,(Oe&4194240)===0&&(Oe=64),n}function At(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function $t(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Z(i),n[i]=a}function qe(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-Z(a),m=1<<d;i[d]=0,u[d]=-1,n[d]=-1,a&=~m}}function an(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var u=31-Z(a),d=1<<u;d&i|n[u]&i&&(n[u]|=i),a&=~d}}var Ke=0;function Ti(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var on,ar,li,Ai,xt,Kt=!1,yn=[],Mt=null,Lt=null,ln=null,or=new Map,la=new Map,lr=[],O0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Of(n,i){switch(n){case"focusin":case"focusout":Mt=null;break;case"dragenter":case"dragleave":Lt=null;break;case"mouseover":case"mouseout":ln=null;break;case"pointerover":case"pointerout":or.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":la.delete(i.pointerId)}}function ua(n,i,a,u,d,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:a,eventSystemFlags:u,nativeEvent:m,targetContainers:[d]},i!==null&&(i=Ea(i),i!==null&&ar(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function k0(n,i,a,u,d){switch(i){case"focusin":return Mt=ua(Mt,n,i,a,u,d),!0;case"dragenter":return Lt=ua(Lt,n,i,a,u,d),!0;case"mouseover":return ln=ua(ln,n,i,a,u,d),!0;case"pointerover":var m=d.pointerId;return or.set(m,ua(or.get(m)||null,n,i,a,u,d)),!0;case"gotpointercapture":return m=d.pointerId,la.set(m,ua(la.get(m)||null,n,i,a,u,d)),!0}return!1}function kf(n){var i=Or(n.target);if(i!==null){var a=Ei(i);if(a!==null){if(i=a.tag,i===13){if(i=wi(a),i!==null){n.blockedOn=i,xt(n.priority,function(){li(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ho(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=du(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var u=new a.constructor(a.type,a);Pe=u,a.target.dispatchEvent(u),Pe=null}else return i=Ea(a),i!==null&&ar(i),n.blockedOn=a,!1;i.shift()}return!0}function Bf(n,i,a){ho(n)&&a.delete(i)}function B0(){Kt=!1,Mt!==null&&ho(Mt)&&(Mt=null),Lt!==null&&ho(Lt)&&(Lt=null),ln!==null&&ho(ln)&&(ln=null),or.forEach(Bf),la.forEach(Bf)}function ca(n,i){n.blockedOn===i&&(n.blockedOn=null,Kt||(Kt=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,B0)))}function da(n){function i(d){return ca(d,n)}if(0<yn.length){ca(yn[0],n);for(var a=1;a<yn.length;a++){var u=yn[a];u.blockedOn===n&&(u.blockedOn=null)}}for(Mt!==null&&ca(Mt,n),Lt!==null&&ca(Lt,n),ln!==null&&ca(ln,n),or.forEach(i),la.forEach(i),a=0;a<lr.length;a++)u=lr[a],u.blockedOn===n&&(u.blockedOn=null);for(;0<lr.length&&(a=lr[0],a.blockedOn===null);)kf(a),a.blockedOn===null&&lr.shift()}var fs=L.ReactCurrentBatchConfig,po=!0;function z0(n,i,a,u){var d=Ke,m=fs.transition;fs.transition=null;try{Ke=1,cu(n,i,a,u)}finally{Ke=d,fs.transition=m}}function H0(n,i,a,u){var d=Ke,m=fs.transition;fs.transition=null;try{Ke=4,cu(n,i,a,u)}finally{Ke=d,fs.transition=m}}function cu(n,i,a,u){if(po){var d=du(n,i,a,u);if(d===null)Cu(n,i,u,mo,a),Of(n,u);else if(k0(d,n,i,a,u))u.stopPropagation();else if(Of(n,u),i&4&&-1<O0.indexOf(n)){for(;d!==null;){var m=Ea(d);if(m!==null&&on(m),m=du(n,i,a,u),m===null&&Cu(n,i,u,mo,a),m===d)break;d=m}d!==null&&u.stopPropagation()}else Cu(n,i,u,null,a)}}var mo=null;function du(n,i,a,u){if(mo=null,n=de(u),n=Or(n),n!==null)if(i=Ei(n),i===null)n=null;else if(a=i.tag,a===13){if(n=wi(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return mo=n,null}function zf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(uo()){case oa:return 1;case co:return 4;case ds:case fo:return 16;case A:return 536870912;default:return 16}default:return 16}}var ur=null,fu=null,go=null;function Hf(){if(go)return go;var n,i=fu,a=i.length,u,d="value"in ur?ur.value:ur.textContent,m=d.length;for(n=0;n<a&&i[n]===d[n];n++);var w=a-n;for(u=1;u<=w&&i[a-u]===d[m-u];u++);return go=d.slice(n,1<u?1-u:void 0)}function vo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function _o(){return!0}function Gf(){return!1}function Xn(n){function i(a,u,d,m,w){this._reactName=a,this._targetInst=d,this.type=u,this.nativeEvent=m,this.target=w,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(a=n[U],this[U]=a?a(m):m[U]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?_o:Gf,this.isPropagationStopped=Gf,this}return K(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=_o)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=_o)},persist:function(){},isPersistent:_o}),i}var hs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hu=Xn(hs),fa=K({},hs,{view:0,detail:0}),G0=Xn(fa),pu,mu,ha,xo=K({},fa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ha&&(ha&&n.type==="mousemove"?(pu=n.screenX-ha.screenX,mu=n.screenY-ha.screenY):mu=pu=0,ha=n),pu)},movementY:function(n){return"movementY"in n?n.movementY:mu}}),Vf=Xn(xo),V0=K({},xo,{dataTransfer:0}),W0=Xn(V0),X0=K({},fa,{relatedTarget:0}),gu=Xn(X0),q0=K({},hs,{animationName:0,elapsedTime:0,pseudoElement:0}),j0=Xn(q0),Y0=K({},hs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),$0=Xn(Y0),K0=K({},hs,{data:0}),Wf=Xn(K0),Z0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Q0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},J0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ev(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=J0[n])?!!i[n]:!1}function vu(){return ev}var tv=K({},fa,{key:function(n){if(n.key){var i=Z0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=vo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Q0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vu,charCode:function(n){return n.type==="keypress"?vo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?vo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),nv=Xn(tv),iv=K({},xo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xf=Xn(iv),rv=K({},fa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vu}),sv=Xn(rv),av=K({},hs,{propertyName:0,elapsedTime:0,pseudoElement:0}),ov=Xn(av),lv=K({},xo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),uv=Xn(lv),cv=[9,13,27,32],_u=f&&"CompositionEvent"in window,pa=null;f&&"documentMode"in document&&(pa=document.documentMode);var dv=f&&"TextEvent"in window&&!pa,qf=f&&(!_u||pa&&8<pa&&11>=pa),jf=" ",Yf=!1;function $f(n,i){switch(n){case"keyup":return cv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Kf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ps=!1;function fv(n,i){switch(n){case"compositionend":return Kf(i);case"keypress":return i.which!==32?null:(Yf=!0,jf);case"textInput":return n=i.data,n===jf&&Yf?null:n;default:return null}}function hv(n,i){if(ps)return n==="compositionend"||!_u&&$f(n,i)?(n=Hf(),go=fu=ur=null,ps=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return qf&&i.locale!=="ko"?null:i.data;default:return null}}var pv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!pv[n.type]:i==="textarea"}function Qf(n,i,a,u){ce(u),i=wo(i,"onChange"),0<i.length&&(a=new hu("onChange","change",null,a,u),n.push({event:a,listeners:i}))}var ma=null,ga=null;function mv(n){gh(n,0)}function So(n){var i=xs(n);if(wt(i))return n}function gv(n,i){if(n==="change")return i}var Jf=!1;if(f){var xu;if(f){var Su="oninput"in document;if(!Su){var eh=document.createElement("div");eh.setAttribute("oninput","return;"),Su=typeof eh.oninput=="function"}xu=Su}else xu=!1;Jf=xu&&(!document.documentMode||9<document.documentMode)}function th(){ma&&(ma.detachEvent("onpropertychange",nh),ga=ma=null)}function nh(n){if(n.propertyName==="value"&&So(ga)){var i=[];Qf(i,ga,n,de(n)),nt(mv,i)}}function vv(n,i,a){n==="focusin"?(th(),ma=i,ga=a,ma.attachEvent("onpropertychange",nh)):n==="focusout"&&th()}function _v(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return So(ga)}function xv(n,i){if(n==="click")return So(i)}function Sv(n,i){if(n==="input"||n==="change")return So(i)}function yv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ui=typeof Object.is=="function"?Object.is:yv;function va(n,i){if(ui(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),u=Object.keys(i);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var d=a[u];if(!h.call(i,d)||!ui(n[d],i[d]))return!1}return!0}function ih(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function rh(n,i){var a=ih(n);n=0;for(var u;a;){if(a.nodeType===3){if(u=n+a.textContent.length,n<=i&&u>=i)return{node:a,offset:i-n};n=u}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=ih(a)}}function sh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?sh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function ah(){for(var n=window,i=Ct();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Ct(n.document)}return i}function yu(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Mv(n){var i=ah(),a=n.focusedElem,u=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&sh(a.ownerDocument.documentElement,a)){if(u!==null&&yu(a)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,m=Math.min(u.start,d);u=u.end===void 0?m:Math.min(u.end,d),!n.extend&&m>u&&(d=u,u=m,m=d),d=rh(a,m);var w=rh(a,u);d&&w&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==w.node||n.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),m>u?(n.addRange(i),n.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Ev=f&&"documentMode"in document&&11>=document.documentMode,ms=null,Mu=null,_a=null,Eu=!1;function oh(n,i,a){var u=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Eu||ms==null||ms!==Ct(u)||(u=ms,"selectionStart"in u&&yu(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),_a&&va(_a,u)||(_a=u,u=wo(Mu,"onSelect"),0<u.length&&(i=new hu("onSelect","select",null,i,a),n.push({event:i,listeners:u}),i.target=ms)))}function yo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var gs={animationend:yo("Animation","AnimationEnd"),animationiteration:yo("Animation","AnimationIteration"),animationstart:yo("Animation","AnimationStart"),transitionend:yo("Transition","TransitionEnd")},wu={},lh={};f&&(lh=document.createElement("div").style,"AnimationEvent"in window||(delete gs.animationend.animation,delete gs.animationiteration.animation,delete gs.animationstart.animation),"TransitionEvent"in window||delete gs.transitionend.transition);function Mo(n){if(wu[n])return wu[n];if(!gs[n])return n;var i=gs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in lh)return wu[n]=i[a];return n}var uh=Mo("animationend"),ch=Mo("animationiteration"),dh=Mo("animationstart"),fh=Mo("transitionend"),hh=new Map,ph="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function cr(n,i){hh.set(n,i),l(i,[n])}for(var Tu=0;Tu<ph.length;Tu++){var Au=ph[Tu],wv=Au.toLowerCase(),Tv=Au[0].toUpperCase()+Au.slice(1);cr(wv,"on"+Tv)}cr(uh,"onAnimationEnd"),cr(ch,"onAnimationIteration"),cr(dh,"onAnimationStart"),cr("dblclick","onDoubleClick"),cr("focusin","onFocus"),cr("focusout","onBlur"),cr(fh,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Av=new Set("cancel close invalid load scroll toggle".split(" ").concat(xa));function mh(n,i,a){var u=n.type||"unknown-event";n.currentTarget=a,oo(u,i,void 0,n),n.currentTarget=null}function gh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var u=n[a],d=u.event;u=u.listeners;e:{var m=void 0;if(i)for(var w=u.length-1;0<=w;w--){var U=u[w],H=U.instance,ue=U.currentTarget;if(U=U.listener,H!==m&&d.isPropagationStopped())break e;mh(d,U,ue),m=H}else for(w=0;w<u.length;w++){if(U=u[w],H=U.instance,ue=U.currentTarget,U=U.listener,H!==m&&d.isPropagationStopped())break e;mh(d,U,ue),m=H}}}if(Sn)throw n=us,Sn=!1,us=null,n}function Bt(n,i){var a=i[Iu];a===void 0&&(a=i[Iu]=new Set);var u=n+"__bubble";a.has(u)||(vh(i,n,2,!1),a.add(u))}function Ru(n,i,a){var u=0;i&&(u|=4),vh(a,n,u,i)}var Eo="_reactListening"+Math.random().toString(36).slice(2);function Sa(n){if(!n[Eo]){n[Eo]=!0,r.forEach(function(a){a!=="selectionchange"&&(Av.has(a)||Ru(a,!1,n),Ru(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Eo]||(i[Eo]=!0,Ru("selectionchange",!1,i))}}function vh(n,i,a,u){switch(zf(i)){case 1:var d=z0;break;case 4:d=H0;break;default:d=cu}a=d.bind(null,i,a,n),d=void 0,!ut||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),u?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function Cu(n,i,a,u,d){var m=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var w=u.tag;if(w===3||w===4){var U=u.stateNode.containerInfo;if(U===d||U.nodeType===8&&U.parentNode===d)break;if(w===4)for(w=u.return;w!==null;){var H=w.tag;if((H===3||H===4)&&(H=w.stateNode.containerInfo,H===d||H.nodeType===8&&H.parentNode===d))return;w=w.return}for(;U!==null;){if(w=Or(U),w===null)return;if(H=w.tag,H===5||H===6){u=m=w;continue e}U=U.parentNode}}u=u.return}nt(function(){var ue=m,ye=de(a),Ee=[];e:{var Se=hh.get(n);if(Se!==void 0){var He=hu,je=n;switch(n){case"keypress":if(vo(a)===0)break e;case"keydown":case"keyup":He=nv;break;case"focusin":je="focus",He=gu;break;case"focusout":je="blur",He=gu;break;case"beforeblur":case"afterblur":He=gu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=Vf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=W0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=sv;break;case uh:case ch:case dh:He=j0;break;case fh:He=ov;break;case"scroll":He=G0;break;case"wheel":He=uv;break;case"copy":case"cut":case"paste":He=$0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=Xf}var $e=(i&4)!==0,Jt=!$e&&n==="scroll",te=$e?Se!==null?Se+"Capture":null:Se;$e=[];for(var X=ue,re;X!==null;){re=X;var Ae=re.stateNode;if(re.tag===5&&Ae!==null&&(re=Ae,te!==null&&(Ae=me(X,te),Ae!=null&&$e.push(ya(X,Ae,re)))),Jt)break;X=X.return}0<$e.length&&(Se=new He(Se,je,null,a,ye),Ee.push({event:Se,listeners:$e}))}}if((i&7)===0){e:{if(Se=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",Se&&a!==Pe&&(je=a.relatedTarget||a.fromElement)&&(Or(je)||je[Bi]))break e;if((He||Se)&&(Se=ye.window===ye?ye:(Se=ye.ownerDocument)?Se.defaultView||Se.parentWindow:window,He?(je=a.relatedTarget||a.toElement,He=ue,je=je?Or(je):null,je!==null&&(Jt=Ei(je),je!==Jt||je.tag!==5&&je.tag!==6)&&(je=null)):(He=null,je=ue),He!==je)){if($e=Vf,Ae="onMouseLeave",te="onMouseEnter",X="mouse",(n==="pointerout"||n==="pointerover")&&($e=Xf,Ae="onPointerLeave",te="onPointerEnter",X="pointer"),Jt=He==null?Se:xs(He),re=je==null?Se:xs(je),Se=new $e(Ae,X+"leave",He,a,ye),Se.target=Jt,Se.relatedTarget=re,Ae=null,Or(ye)===ue&&($e=new $e(te,X+"enter",je,a,ye),$e.target=re,$e.relatedTarget=Jt,Ae=$e),Jt=Ae,He&&je)t:{for($e=He,te=je,X=0,re=$e;re;re=vs(re))X++;for(re=0,Ae=te;Ae;Ae=vs(Ae))re++;for(;0<X-re;)$e=vs($e),X--;for(;0<re-X;)te=vs(te),re--;for(;X--;){if($e===te||te!==null&&$e===te.alternate)break t;$e=vs($e),te=vs(te)}$e=null}else $e=null;He!==null&&_h(Ee,Se,He,$e,!1),je!==null&&Jt!==null&&_h(Ee,Jt,je,$e,!0)}}e:{if(Se=ue?xs(ue):window,He=Se.nodeName&&Se.nodeName.toLowerCase(),He==="select"||He==="input"&&Se.type==="file")var Ze=gv;else if(Zf(Se))if(Jf)Ze=Sv;else{Ze=_v;var it=vv}else(He=Se.nodeName)&&He.toLowerCase()==="input"&&(Se.type==="checkbox"||Se.type==="radio")&&(Ze=xv);if(Ze&&(Ze=Ze(n,ue))){Qf(Ee,Ze,a,ye);break e}it&&it(n,Se,ue),n==="focusout"&&(it=Se._wrapperState)&&it.controlled&&Se.type==="number"&&Cn(Se,"number",Se.value)}switch(it=ue?xs(ue):window,n){case"focusin":(Zf(it)||it.contentEditable==="true")&&(ms=it,Mu=ue,_a=null);break;case"focusout":_a=Mu=ms=null;break;case"mousedown":Eu=!0;break;case"contextmenu":case"mouseup":case"dragend":Eu=!1,oh(Ee,a,ye);break;case"selectionchange":if(Ev)break;case"keydown":case"keyup":oh(Ee,a,ye)}var rt;if(_u)e:{switch(n){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else ps?$f(n,a)&&(at="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&(qf&&a.locale!=="ko"&&(ps||at!=="onCompositionStart"?at==="onCompositionEnd"&&ps&&(rt=Hf()):(ur=ye,fu="value"in ur?ur.value:ur.textContent,ps=!0)),it=wo(ue,at),0<it.length&&(at=new Wf(at,n,null,a,ye),Ee.push({event:at,listeners:it}),rt?at.data=rt:(rt=Kf(a),rt!==null&&(at.data=rt)))),(rt=dv?fv(n,a):hv(n,a))&&(ue=wo(ue,"onBeforeInput"),0<ue.length&&(ye=new Wf("onBeforeInput","beforeinput",null,a,ye),Ee.push({event:ye,listeners:ue}),ye.data=rt))}gh(Ee,i)})}function ya(n,i,a){return{instance:n,listener:i,currentTarget:a}}function wo(n,i){for(var a=i+"Capture",u=[];n!==null;){var d=n,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=me(n,a),m!=null&&u.unshift(ya(n,m,d)),m=me(n,i),m!=null&&u.push(ya(n,m,d))),n=n.return}return u}function vs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function _h(n,i,a,u,d){for(var m=i._reactName,w=[];a!==null&&a!==u;){var U=a,H=U.alternate,ue=U.stateNode;if(H!==null&&H===u)break;U.tag===5&&ue!==null&&(U=ue,d?(H=me(a,m),H!=null&&w.unshift(ya(a,H,U))):d||(H=me(a,m),H!=null&&w.push(ya(a,H,U)))),a=a.return}w.length!==0&&n.push({event:i,listeners:w})}var Rv=/\r\n?/g,Cv=/\u0000|\uFFFD/g;function xh(n){return(typeof n=="string"?n:""+n).replace(Rv,`
`).replace(Cv,"")}function To(n,i,a){if(i=xh(i),xh(n)!==i&&a)throw Error(t(425))}function Ao(){}var bu=null,Pu=null;function Nu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Lu=typeof setTimeout=="function"?setTimeout:void 0,bv=typeof clearTimeout=="function"?clearTimeout:void 0,Sh=typeof Promise=="function"?Promise:void 0,Pv=typeof queueMicrotask=="function"?queueMicrotask:typeof Sh<"u"?function(n){return Sh.resolve(null).then(n).catch(Nv)}:Lu;function Nv(n){setTimeout(function(){throw n})}function Du(n,i){var a=i,u=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(u===0){n.removeChild(d),da(i);return}u--}else a!=="$"&&a!=="$?"&&a!=="$!"||u++;a=d}while(a);da(i)}function dr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function yh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var _s=Math.random().toString(36).slice(2),Ri="__reactFiber$"+_s,Ma="__reactProps$"+_s,Bi="__reactContainer$"+_s,Iu="__reactEvents$"+_s,Lv="__reactListeners$"+_s,Dv="__reactHandles$"+_s;function Or(n){var i=n[Ri];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Bi]||a[Ri]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=yh(n);n!==null;){if(a=n[Ri])return a;n=yh(n)}return i}n=a,a=n.parentNode}return null}function Ea(n){return n=n[Ri]||n[Bi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function xs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ro(n){return n[Ma]||null}var Uu=[],Ss=-1;function fr(n){return{current:n}}function zt(n){0>Ss||(n.current=Uu[Ss],Uu[Ss]=null,Ss--)}function Ft(n,i){Ss++,Uu[Ss]=n.current,n.current=i}var hr={},Mn=fr(hr),On=fr(!1),kr=hr;function ys(n,i){var a=n.type.contextTypes;if(!a)return hr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in a)d[m]=i[m];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function kn(n){return n=n.childContextTypes,n!=null}function Co(){zt(On),zt(Mn)}function Mh(n,i,a){if(Mn.current!==hr)throw Error(t(168));Ft(Mn,i),Ft(On,a)}function Eh(n,i,a){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return a;u=u.getChildContext();for(var d in u)if(!(d in i))throw Error(t(108,Ue(n)||"Unknown",d));return K({},a,u)}function bo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||hr,kr=Mn.current,Ft(Mn,n),Ft(On,On.current),!0}function wh(n,i,a){var u=n.stateNode;if(!u)throw Error(t(169));a?(n=Eh(n,i,kr),u.__reactInternalMemoizedMergedChildContext=n,zt(On),zt(Mn),Ft(Mn,n)):zt(On),Ft(On,a)}var zi=null,Po=!1,Fu=!1;function Th(n){zi===null?zi=[n]:zi.push(n)}function Iv(n){Po=!0,Th(n)}function pr(){if(!Fu&&zi!==null){Fu=!0;var n=0,i=Ke;try{var a=zi;for(Ke=1;n<a.length;n++){var u=a[n];do u=u(!0);while(u!==null)}zi=null,Po=!1}catch(d){throw zi!==null&&(zi=zi.slice(n+1)),sa(oa,pr),d}finally{Ke=i,Fu=!1}}return null}var Ms=[],Es=0,No=null,Lo=0,Jn=[],ei=0,Br=null,Hi=1,Gi="";function zr(n,i){Ms[Es++]=Lo,Ms[Es++]=No,No=n,Lo=i}function Ah(n,i,a){Jn[ei++]=Hi,Jn[ei++]=Gi,Jn[ei++]=Br,Br=n;var u=Hi;n=Gi;var d=32-Z(u)-1;u&=~(1<<d),a+=1;var m=32-Z(i)+d;if(30<m){var w=d-d%5;m=(u&(1<<w)-1).toString(32),u>>=w,d-=w,Hi=1<<32-Z(i)+d|a<<d|u,Gi=m+n}else Hi=1<<m|a<<d|u,Gi=n}function Ou(n){n.return!==null&&(zr(n,1),Ah(n,1,0))}function ku(n){for(;n===No;)No=Ms[--Es],Ms[Es]=null,Lo=Ms[--Es],Ms[Es]=null;for(;n===Br;)Br=Jn[--ei],Jn[ei]=null,Gi=Jn[--ei],Jn[ei]=null,Hi=Jn[--ei],Jn[ei]=null}var qn=null,jn=null,Vt=!1,ci=null;function Rh(n,i){var a=ri(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Ch(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,qn=n,jn=dr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,qn=n,jn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Br!==null?{id:Hi,overflow:Gi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ri(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,qn=n,jn=null,!0):!1;default:return!1}}function Bu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function zu(n){if(Vt){var i=jn;if(i){var a=i;if(!Ch(n,i)){if(Bu(n))throw Error(t(418));i=dr(a.nextSibling);var u=qn;i&&Ch(n,i)?Rh(u,a):(n.flags=n.flags&-4097|2,Vt=!1,qn=n)}}else{if(Bu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Vt=!1,qn=n}}}function bh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;qn=n}function Do(n){if(n!==qn)return!1;if(!Vt)return bh(n),Vt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Nu(n.type,n.memoizedProps)),i&&(i=jn)){if(Bu(n))throw Ph(),Error(t(418));for(;i;)Rh(n,i),i=dr(i.nextSibling)}if(bh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){jn=dr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}jn=null}}else jn=qn?dr(n.stateNode.nextSibling):null;return!0}function Ph(){for(var n=jn;n;)n=dr(n.nextSibling)}function ws(){jn=qn=null,Vt=!1}function Hu(n){ci===null?ci=[n]:ci.push(n)}var Uv=L.ReactCurrentBatchConfig;function wa(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var u=a.stateNode}if(!u)throw Error(t(147,n));var d=u,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(w){var U=d.refs;w===null?delete U[m]:U[m]=w},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Io(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Nh(n){var i=n._init;return i(n._payload)}function Lh(n){function i(te,X){if(n){var re=te.deletions;re===null?(te.deletions=[X],te.flags|=16):re.push(X)}}function a(te,X){if(!n)return null;for(;X!==null;)i(te,X),X=X.sibling;return null}function u(te,X){for(te=new Map;X!==null;)X.key!==null?te.set(X.key,X):te.set(X.index,X),X=X.sibling;return te}function d(te,X){return te=Mr(te,X),te.index=0,te.sibling=null,te}function m(te,X,re){return te.index=re,n?(re=te.alternate,re!==null?(re=re.index,re<X?(te.flags|=2,X):re):(te.flags|=2,X)):(te.flags|=1048576,X)}function w(te){return n&&te.alternate===null&&(te.flags|=2),te}function U(te,X,re,Ae){return X===null||X.tag!==6?(X=Lc(re,te.mode,Ae),X.return=te,X):(X=d(X,re),X.return=te,X)}function H(te,X,re,Ae){var Ze=re.type;return Ze===S?ye(te,X,re.props.children,Ae,re.key):X!==null&&(X.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===he&&Nh(Ze)===X.type)?(Ae=d(X,re.props),Ae.ref=wa(te,X,re),Ae.return=te,Ae):(Ae=rl(re.type,re.key,re.props,null,te.mode,Ae),Ae.ref=wa(te,X,re),Ae.return=te,Ae)}function ue(te,X,re,Ae){return X===null||X.tag!==4||X.stateNode.containerInfo!==re.containerInfo||X.stateNode.implementation!==re.implementation?(X=Dc(re,te.mode,Ae),X.return=te,X):(X=d(X,re.children||[]),X.return=te,X)}function ye(te,X,re,Ae,Ze){return X===null||X.tag!==7?(X=Yr(re,te.mode,Ae,Ze),X.return=te,X):(X=d(X,re),X.return=te,X)}function Ee(te,X,re){if(typeof X=="string"&&X!==""||typeof X=="number")return X=Lc(""+X,te.mode,re),X.return=te,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case F:return re=rl(X.type,X.key,X.props,null,te.mode,re),re.ref=wa(te,null,X),re.return=te,re;case N:return X=Dc(X,te.mode,re),X.return=te,X;case he:var Ae=X._init;return Ee(te,Ae(X._payload),re)}if(Xt(X)||j(X))return X=Yr(X,te.mode,re,null),X.return=te,X;Io(te,X)}return null}function Se(te,X,re,Ae){var Ze=X!==null?X.key:null;if(typeof re=="string"&&re!==""||typeof re=="number")return Ze!==null?null:U(te,X,""+re,Ae);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case F:return re.key===Ze?H(te,X,re,Ae):null;case N:return re.key===Ze?ue(te,X,re,Ae):null;case he:return Ze=re._init,Se(te,X,Ze(re._payload),Ae)}if(Xt(re)||j(re))return Ze!==null?null:ye(te,X,re,Ae,null);Io(te,re)}return null}function He(te,X,re,Ae,Ze){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return te=te.get(re)||null,U(X,te,""+Ae,Ze);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case F:return te=te.get(Ae.key===null?re:Ae.key)||null,H(X,te,Ae,Ze);case N:return te=te.get(Ae.key===null?re:Ae.key)||null,ue(X,te,Ae,Ze);case he:var it=Ae._init;return He(te,X,re,it(Ae._payload),Ze)}if(Xt(Ae)||j(Ae))return te=te.get(re)||null,ye(X,te,Ae,Ze,null);Io(X,Ae)}return null}function je(te,X,re,Ae){for(var Ze=null,it=null,rt=X,at=X=0,mn=null;rt!==null&&at<re.length;at++){rt.index>at?(mn=rt,rt=null):mn=rt.sibling;var Tt=Se(te,rt,re[at],Ae);if(Tt===null){rt===null&&(rt=mn);break}n&&rt&&Tt.alternate===null&&i(te,rt),X=m(Tt,X,at),it===null?Ze=Tt:it.sibling=Tt,it=Tt,rt=mn}if(at===re.length)return a(te,rt),Vt&&zr(te,at),Ze;if(rt===null){for(;at<re.length;at++)rt=Ee(te,re[at],Ae),rt!==null&&(X=m(rt,X,at),it===null?Ze=rt:it.sibling=rt,it=rt);return Vt&&zr(te,at),Ze}for(rt=u(te,rt);at<re.length;at++)mn=He(rt,te,at,re[at],Ae),mn!==null&&(n&&mn.alternate!==null&&rt.delete(mn.key===null?at:mn.key),X=m(mn,X,at),it===null?Ze=mn:it.sibling=mn,it=mn);return n&&rt.forEach(function(Er){return i(te,Er)}),Vt&&zr(te,at),Ze}function $e(te,X,re,Ae){var Ze=j(re);if(typeof Ze!="function")throw Error(t(150));if(re=Ze.call(re),re==null)throw Error(t(151));for(var it=Ze=null,rt=X,at=X=0,mn=null,Tt=re.next();rt!==null&&!Tt.done;at++,Tt=re.next()){rt.index>at?(mn=rt,rt=null):mn=rt.sibling;var Er=Se(te,rt,Tt.value,Ae);if(Er===null){rt===null&&(rt=mn);break}n&&rt&&Er.alternate===null&&i(te,rt),X=m(Er,X,at),it===null?Ze=Er:it.sibling=Er,it=Er,rt=mn}if(Tt.done)return a(te,rt),Vt&&zr(te,at),Ze;if(rt===null){for(;!Tt.done;at++,Tt=re.next())Tt=Ee(te,Tt.value,Ae),Tt!==null&&(X=m(Tt,X,at),it===null?Ze=Tt:it.sibling=Tt,it=Tt);return Vt&&zr(te,at),Ze}for(rt=u(te,rt);!Tt.done;at++,Tt=re.next())Tt=He(rt,te,at,Tt.value,Ae),Tt!==null&&(n&&Tt.alternate!==null&&rt.delete(Tt.key===null?at:Tt.key),X=m(Tt,X,at),it===null?Ze=Tt:it.sibling=Tt,it=Tt);return n&&rt.forEach(function(p_){return i(te,p_)}),Vt&&zr(te,at),Ze}function Jt(te,X,re,Ae){if(typeof re=="object"&&re!==null&&re.type===S&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case F:e:{for(var Ze=re.key,it=X;it!==null;){if(it.key===Ze){if(Ze=re.type,Ze===S){if(it.tag===7){a(te,it.sibling),X=d(it,re.props.children),X.return=te,te=X;break e}}else if(it.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===he&&Nh(Ze)===it.type){a(te,it.sibling),X=d(it,re.props),X.ref=wa(te,it,re),X.return=te,te=X;break e}a(te,it);break}else i(te,it);it=it.sibling}re.type===S?(X=Yr(re.props.children,te.mode,Ae,re.key),X.return=te,te=X):(Ae=rl(re.type,re.key,re.props,null,te.mode,Ae),Ae.ref=wa(te,X,re),Ae.return=te,te=Ae)}return w(te);case N:e:{for(it=re.key;X!==null;){if(X.key===it)if(X.tag===4&&X.stateNode.containerInfo===re.containerInfo&&X.stateNode.implementation===re.implementation){a(te,X.sibling),X=d(X,re.children||[]),X.return=te,te=X;break e}else{a(te,X);break}else i(te,X);X=X.sibling}X=Dc(re,te.mode,Ae),X.return=te,te=X}return w(te);case he:return it=re._init,Jt(te,X,it(re._payload),Ae)}if(Xt(re))return je(te,X,re,Ae);if(j(re))return $e(te,X,re,Ae);Io(te,re)}return typeof re=="string"&&re!==""||typeof re=="number"?(re=""+re,X!==null&&X.tag===6?(a(te,X.sibling),X=d(X,re),X.return=te,te=X):(a(te,X),X=Lc(re,te.mode,Ae),X.return=te,te=X),w(te)):a(te,X)}return Jt}var Ts=Lh(!0),Dh=Lh(!1),Uo=fr(null),Fo=null,As=null,Gu=null;function Vu(){Gu=As=Fo=null}function Wu(n){var i=Uo.current;zt(Uo),n._currentValue=i}function Xu(n,i,a){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===a)break;n=n.return}}function Rs(n,i){Fo=n,Gu=As=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Bn=!0),n.firstContext=null)}function ti(n){var i=n._currentValue;if(Gu!==n)if(n={context:n,memoizedValue:i,next:null},As===null){if(Fo===null)throw Error(t(308));As=n,Fo.dependencies={lanes:0,firstContext:n}}else As=As.next=n;return i}var Hr=null;function qu(n){Hr===null?Hr=[n]:Hr.push(n)}function Ih(n,i,a,u){var d=i.interleaved;return d===null?(a.next=a,qu(i)):(a.next=d.next,d.next=a),i.interleaved=a,Vi(n,u)}function Vi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var mr=!1;function ju(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Uh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Wi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function gr(n,i,a){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Et&2)!==0){var d=u.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),u.pending=i,Vi(n,a)}return d=u.interleaved,d===null?(i.next=i,qu(u)):(i.next=d.next,d.next=i),u.interleaved=i,Vi(n,a)}function Oo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,an(n,a)}}function Fh(n,i){var a=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var d=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var w={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?d=m=w:m=m.next=w,a=a.next}while(a!==null);m===null?d=m=i:m=m.next=i}else d=m=i;a={baseState:u.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:u.shared,effects:u.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function ko(n,i,a,u){var d=n.updateQueue;mr=!1;var m=d.firstBaseUpdate,w=d.lastBaseUpdate,U=d.shared.pending;if(U!==null){d.shared.pending=null;var H=U,ue=H.next;H.next=null,w===null?m=ue:w.next=ue,w=H;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,U=ye.lastBaseUpdate,U!==w&&(U===null?ye.firstBaseUpdate=ue:U.next=ue,ye.lastBaseUpdate=H))}if(m!==null){var Ee=d.baseState;w=0,ye=ue=H=null,U=m;do{var Se=U.lane,He=U.eventTime;if((u&Se)===Se){ye!==null&&(ye=ye.next={eventTime:He,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var je=n,$e=U;switch(Se=i,He=a,$e.tag){case 1:if(je=$e.payload,typeof je=="function"){Ee=je.call(He,Ee,Se);break e}Ee=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=$e.payload,Se=typeof je=="function"?je.call(He,Ee,Se):je,Se==null)break e;Ee=K({},Ee,Se);break e;case 2:mr=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,Se=d.effects,Se===null?d.effects=[U]:Se.push(U))}else He={eventTime:He,lane:Se,tag:U.tag,payload:U.payload,callback:U.callback,next:null},ye===null?(ue=ye=He,H=Ee):ye=ye.next=He,w|=Se;if(U=U.next,U===null){if(U=d.shared.pending,U===null)break;Se=U,U=Se.next,Se.next=null,d.lastBaseUpdate=Se,d.shared.pending=null}}while(!0);if(ye===null&&(H=Ee),d.baseState=H,d.firstBaseUpdate=ue,d.lastBaseUpdate=ye,i=d.shared.interleaved,i!==null){d=i;do w|=d.lane,d=d.next;while(d!==i)}else m===null&&(d.shared.lanes=0);Wr|=w,n.lanes=w,n.memoizedState=Ee}}function Oh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],d=u.callback;if(d!==null){if(u.callback=null,u=a,typeof d!="function")throw Error(t(191,d));d.call(u)}}}var Ta={},Ci=fr(Ta),Aa=fr(Ta),Ra=fr(Ta);function Gr(n){if(n===Ta)throw Error(t(174));return n}function Yu(n,i){switch(Ft(Ra,i),Ft(Aa,n),Ft(Ci,Ta),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Nt(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Nt(i,n)}zt(Ci),Ft(Ci,i)}function Cs(){zt(Ci),zt(Aa),zt(Ra)}function kh(n){Gr(Ra.current);var i=Gr(Ci.current),a=Nt(i,n.type);i!==a&&(Ft(Aa,n),Ft(Ci,a))}function $u(n){Aa.current===n&&(zt(Ci),zt(Aa))}var qt=fr(0);function Bo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Ku=[];function Zu(){for(var n=0;n<Ku.length;n++)Ku[n]._workInProgressVersionPrimary=null;Ku.length=0}var zo=L.ReactCurrentDispatcher,Qu=L.ReactCurrentBatchConfig,Vr=0,jt=null,un=null,hn=null,Ho=!1,Ca=!1,ba=0,Fv=0;function En(){throw Error(t(321))}function Ju(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!ui(n[a],i[a]))return!1;return!0}function ec(n,i,a,u,d,m){if(Vr=m,jt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,zo.current=n===null||n.memoizedState===null?zv:Hv,n=a(u,d),Ca){m=0;do{if(Ca=!1,ba=0,25<=m)throw Error(t(301));m+=1,hn=un=null,i.updateQueue=null,zo.current=Gv,n=a(u,d)}while(Ca)}if(zo.current=Wo,i=un!==null&&un.next!==null,Vr=0,hn=un=jt=null,Ho=!1,i)throw Error(t(300));return n}function tc(){var n=ba!==0;return ba=0,n}function bi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?jt.memoizedState=hn=n:hn=hn.next=n,hn}function ni(){if(un===null){var n=jt.alternate;n=n!==null?n.memoizedState:null}else n=un.next;var i=hn===null?jt.memoizedState:hn.next;if(i!==null)hn=i,un=n;else{if(n===null)throw Error(t(310));un=n,n={memoizedState:un.memoizedState,baseState:un.baseState,baseQueue:un.baseQueue,queue:un.queue,next:null},hn===null?jt.memoizedState=hn=n:hn=hn.next=n}return hn}function Pa(n,i){return typeof i=="function"?i(n):i}function nc(n){var i=ni(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=un,d=u.baseQueue,m=a.pending;if(m!==null){if(d!==null){var w=d.next;d.next=m.next,m.next=w}u.baseQueue=d=m,a.pending=null}if(d!==null){m=d.next,u=u.baseState;var U=w=null,H=null,ue=m;do{var ye=ue.lane;if((Vr&ye)===ye)H!==null&&(H=H.next={lane:0,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null}),u=ue.hasEagerState?ue.eagerState:n(u,ue.action);else{var Ee={lane:ye,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null};H===null?(U=H=Ee,w=u):H=H.next=Ee,jt.lanes|=ye,Wr|=ye}ue=ue.next}while(ue!==null&&ue!==m);H===null?w=u:H.next=U,ui(u,i.memoizedState)||(Bn=!0),i.memoizedState=u,i.baseState=w,i.baseQueue=H,a.lastRenderedState=u}if(n=a.interleaved,n!==null){d=n;do m=d.lane,jt.lanes|=m,Wr|=m,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function ic(n){var i=ni(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=a.dispatch,d=a.pending,m=i.memoizedState;if(d!==null){a.pending=null;var w=d=d.next;do m=n(m,w.action),w=w.next;while(w!==d);ui(m,i.memoizedState)||(Bn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,u]}function Bh(){}function zh(n,i){var a=jt,u=ni(),d=i(),m=!ui(u.memoizedState,d);if(m&&(u.memoizedState=d,Bn=!0),u=u.queue,rc(Vh.bind(null,a,u,n),[n]),u.getSnapshot!==i||m||hn!==null&&hn.memoizedState.tag&1){if(a.flags|=2048,Na(9,Gh.bind(null,a,u,d,i),void 0,null),pn===null)throw Error(t(349));(Vr&30)!==0||Hh(a,i,d)}return d}function Hh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=jt.updateQueue,i===null?(i={lastEffect:null,stores:null},jt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Gh(n,i,a,u){i.value=a,i.getSnapshot=u,Wh(i)&&Xh(n)}function Vh(n,i,a){return a(function(){Wh(i)&&Xh(n)})}function Wh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!ui(n,a)}catch{return!0}}function Xh(n){var i=Vi(n,1);i!==null&&pi(i,n,1,-1)}function qh(n){var i=bi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Pa,lastRenderedState:n},i.queue=n,n=n.dispatch=Bv.bind(null,jt,n),[i.memoizedState,n]}function Na(n,i,a,u){return n={tag:n,create:i,destroy:a,deps:u,next:null},i=jt.updateQueue,i===null?(i={lastEffect:null,stores:null},jt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(u=a.next,a.next=n,n.next=u,i.lastEffect=n)),n}function jh(){return ni().memoizedState}function Go(n,i,a,u){var d=bi();jt.flags|=n,d.memoizedState=Na(1|i,a,void 0,u===void 0?null:u)}function Vo(n,i,a,u){var d=ni();u=u===void 0?null:u;var m=void 0;if(un!==null){var w=un.memoizedState;if(m=w.destroy,u!==null&&Ju(u,w.deps)){d.memoizedState=Na(i,a,m,u);return}}jt.flags|=n,d.memoizedState=Na(1|i,a,m,u)}function Yh(n,i){return Go(8390656,8,n,i)}function rc(n,i){return Vo(2048,8,n,i)}function $h(n,i){return Vo(4,2,n,i)}function Kh(n,i){return Vo(4,4,n,i)}function Zh(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Qh(n,i,a){return a=a!=null?a.concat([n]):null,Vo(4,4,Zh.bind(null,i,n),a)}function sc(){}function Jh(n,i){var a=ni();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&Ju(i,u[1])?u[0]:(a.memoizedState=[n,i],n)}function ep(n,i){var a=ni();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&Ju(i,u[1])?u[0]:(n=n(),a.memoizedState=[n,i],n)}function tp(n,i,a){return(Vr&21)===0?(n.baseState&&(n.baseState=!1,Bn=!0),n.memoizedState=a):(ui(a,i)||(a=bt(),jt.lanes|=a,Wr|=a,n.baseState=!0),i)}function Ov(n,i){var a=Ke;Ke=a!==0&&4>a?a:4,n(!0);var u=Qu.transition;Qu.transition={};try{n(!1),i()}finally{Ke=a,Qu.transition=u}}function np(){return ni().memoizedState}function kv(n,i,a){var u=Sr(n);if(a={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null},ip(n))rp(i,a);else if(a=Ih(n,i,a,u),a!==null){var d=Ln();pi(a,n,u,d),sp(a,i,u)}}function Bv(n,i,a){var u=Sr(n),d={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null};if(ip(n))rp(i,d);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var w=i.lastRenderedState,U=m(w,a);if(d.hasEagerState=!0,d.eagerState=U,ui(U,w)){var H=i.interleaved;H===null?(d.next=d,qu(i)):(d.next=H.next,H.next=d),i.interleaved=d;return}}catch{}finally{}a=Ih(n,i,d,u),a!==null&&(d=Ln(),pi(a,n,u,d),sp(a,i,u))}}function ip(n){var i=n.alternate;return n===jt||i!==null&&i===jt}function rp(n,i){Ca=Ho=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function sp(n,i,a){if((a&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,an(n,a)}}var Wo={readContext:ti,useCallback:En,useContext:En,useEffect:En,useImperativeHandle:En,useInsertionEffect:En,useLayoutEffect:En,useMemo:En,useReducer:En,useRef:En,useState:En,useDebugValue:En,useDeferredValue:En,useTransition:En,useMutableSource:En,useSyncExternalStore:En,useId:En,unstable_isNewReconciler:!1},zv={readContext:ti,useCallback:function(n,i){return bi().memoizedState=[n,i===void 0?null:i],n},useContext:ti,useEffect:Yh,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Go(4194308,4,Zh.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Go(4194308,4,n,i)},useInsertionEffect:function(n,i){return Go(4,2,n,i)},useMemo:function(n,i){var a=bi();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var u=bi();return i=a!==void 0?a(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=kv.bind(null,jt,n),[u.memoizedState,n]},useRef:function(n){var i=bi();return n={current:n},i.memoizedState=n},useState:qh,useDebugValue:sc,useDeferredValue:function(n){return bi().memoizedState=n},useTransition:function(){var n=qh(!1),i=n[0];return n=Ov.bind(null,n[1]),bi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var u=jt,d=bi();if(Vt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),pn===null)throw Error(t(349));(Vr&30)!==0||Hh(u,i,a)}d.memoizedState=a;var m={value:a,getSnapshot:i};return d.queue=m,Yh(Vh.bind(null,u,m,n),[n]),u.flags|=2048,Na(9,Gh.bind(null,u,m,a,i),void 0,null),a},useId:function(){var n=bi(),i=pn.identifierPrefix;if(Vt){var a=Gi,u=Hi;a=(u&~(1<<32-Z(u)-1)).toString(32)+a,i=":"+i+"R"+a,a=ba++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Fv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Hv={readContext:ti,useCallback:Jh,useContext:ti,useEffect:rc,useImperativeHandle:Qh,useInsertionEffect:$h,useLayoutEffect:Kh,useMemo:ep,useReducer:nc,useRef:jh,useState:function(){return nc(Pa)},useDebugValue:sc,useDeferredValue:function(n){var i=ni();return tp(i,un.memoizedState,n)},useTransition:function(){var n=nc(Pa)[0],i=ni().memoizedState;return[n,i]},useMutableSource:Bh,useSyncExternalStore:zh,useId:np,unstable_isNewReconciler:!1},Gv={readContext:ti,useCallback:Jh,useContext:ti,useEffect:rc,useImperativeHandle:Qh,useInsertionEffect:$h,useLayoutEffect:Kh,useMemo:ep,useReducer:ic,useRef:jh,useState:function(){return ic(Pa)},useDebugValue:sc,useDeferredValue:function(n){var i=ni();return un===null?i.memoizedState=n:tp(i,un.memoizedState,n)},useTransition:function(){var n=ic(Pa)[0],i=ni().memoizedState;return[n,i]},useMutableSource:Bh,useSyncExternalStore:zh,useId:np,unstable_isNewReconciler:!1};function di(n,i){if(n&&n.defaultProps){i=K({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function ac(n,i,a,u){i=n.memoizedState,a=a(u,i),a=a==null?i:K({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Xo={isMounted:function(n){return(n=n._reactInternals)?Ei(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var u=Ln(),d=Sr(n),m=Wi(u,d);m.payload=i,a!=null&&(m.callback=a),i=gr(n,m,d),i!==null&&(pi(i,n,d,u),Oo(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var u=Ln(),d=Sr(n),m=Wi(u,d);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=gr(n,m,d),i!==null&&(pi(i,n,d,u),Oo(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Ln(),u=Sr(n),d=Wi(a,u);d.tag=2,i!=null&&(d.callback=i),i=gr(n,d,u),i!==null&&(pi(i,n,u,a),Oo(i,n,u))}};function ap(n,i,a,u,d,m,w){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,m,w):i.prototype&&i.prototype.isPureReactComponent?!va(a,u)||!va(d,m):!0}function op(n,i,a){var u=!1,d=hr,m=i.contextType;return typeof m=="object"&&m!==null?m=ti(m):(d=kn(i)?kr:Mn.current,u=i.contextTypes,m=(u=u!=null)?ys(n,d):hr),i=new i(a,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Xo,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=m),i}function lp(n,i,a,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,u),i.state!==n&&Xo.enqueueReplaceState(i,i.state,null)}function oc(n,i,a,u){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},ju(n);var m=i.contextType;typeof m=="object"&&m!==null?d.context=ti(m):(m=kn(i)?kr:Mn.current,d.context=ys(n,m)),d.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(ac(n,i,m,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&Xo.enqueueReplaceState(d,d.state,null),ko(n,a,d,u),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function bs(n,i){try{var a="",u=i;do a+=ge(u),u=u.return;while(u);var d=a}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:d,digest:null}}function lc(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function uc(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Vv=typeof WeakMap=="function"?WeakMap:Map;function up(n,i,a){a=Wi(-1,a),a.tag=3,a.payload={element:null};var u=i.value;return a.callback=function(){Qo||(Qo=!0,wc=u),uc(n,i)},a}function cp(n,i,a){a=Wi(-1,a),a.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var d=i.value;a.payload=function(){return u(d)},a.callback=function(){uc(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){uc(n,i),typeof u!="function"&&(_r===null?_r=new Set([this]):_r.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),a}function dp(n,i,a){var u=n.pingCache;if(u===null){u=n.pingCache=new Vv;var d=new Set;u.set(i,d)}else d=u.get(i),d===void 0&&(d=new Set,u.set(i,d));d.has(a)||(d.add(a),n=i_.bind(null,n,i,a),i.then(n,n))}function fp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function hp(n,i,a,u,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Wi(-1,1),i.tag=2,gr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var Wv=L.ReactCurrentOwner,Bn=!1;function Nn(n,i,a,u){i.child=n===null?Dh(i,null,a,u):Ts(i,n.child,a,u)}function pp(n,i,a,u,d){a=a.render;var m=i.ref;return Rs(i,d),u=ec(n,i,a,u,m,d),a=tc(),n!==null&&!Bn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Xi(n,i,d)):(Vt&&a&&Ou(i),i.flags|=1,Nn(n,i,u,d),i.child)}function mp(n,i,a,u,d){if(n===null){var m=a.type;return typeof m=="function"&&!Nc(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,gp(n,i,m,u,d)):(n=rl(a.type,null,u,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&d)===0){var w=m.memoizedProps;if(a=a.compare,a=a!==null?a:va,a(w,u)&&n.ref===i.ref)return Xi(n,i,d)}return i.flags|=1,n=Mr(m,u),n.ref=i.ref,n.return=i,i.child=n}function gp(n,i,a,u,d){if(n!==null){var m=n.memoizedProps;if(va(m,u)&&n.ref===i.ref)if(Bn=!1,i.pendingProps=u=m,(n.lanes&d)!==0)(n.flags&131072)!==0&&(Bn=!0);else return i.lanes=n.lanes,Xi(n,i,d)}return cc(n,i,a,u,d)}function vp(n,i,a){var u=i.pendingProps,d=u.children,m=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(Ns,Yn),Yn|=a;else{if((a&1073741824)===0)return n=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ft(Ns,Yn),Yn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=m!==null?m.baseLanes:a,Ft(Ns,Yn),Yn|=u}else m!==null?(u=m.baseLanes|a,i.memoizedState=null):u=a,Ft(Ns,Yn),Yn|=u;return Nn(n,i,d,a),i.child}function _p(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function cc(n,i,a,u,d){var m=kn(a)?kr:Mn.current;return m=ys(i,m),Rs(i,d),a=ec(n,i,a,u,m,d),u=tc(),n!==null&&!Bn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Xi(n,i,d)):(Vt&&u&&Ou(i),i.flags|=1,Nn(n,i,a,d),i.child)}function xp(n,i,a,u,d){if(kn(a)){var m=!0;bo(i)}else m=!1;if(Rs(i,d),i.stateNode===null)jo(n,i),op(i,a,u),oc(i,a,u,d),u=!0;else if(n===null){var w=i.stateNode,U=i.memoizedProps;w.props=U;var H=w.context,ue=a.contextType;typeof ue=="object"&&ue!==null?ue=ti(ue):(ue=kn(a)?kr:Mn.current,ue=ys(i,ue));var ye=a.getDerivedStateFromProps,Ee=typeof ye=="function"||typeof w.getSnapshotBeforeUpdate=="function";Ee||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(U!==u||H!==ue)&&lp(i,w,u,ue),mr=!1;var Se=i.memoizedState;w.state=Se,ko(i,u,w,d),H=i.memoizedState,U!==u||Se!==H||On.current||mr?(typeof ye=="function"&&(ac(i,a,ye,u),H=i.memoizedState),(U=mr||ap(i,a,U,u,Se,H,ue))?(Ee||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=H),w.props=u,w.state=H,w.context=ue,u=U):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{w=i.stateNode,Uh(n,i),U=i.memoizedProps,ue=i.type===i.elementType?U:di(i.type,U),w.props=ue,Ee=i.pendingProps,Se=w.context,H=a.contextType,typeof H=="object"&&H!==null?H=ti(H):(H=kn(a)?kr:Mn.current,H=ys(i,H));var He=a.getDerivedStateFromProps;(ye=typeof He=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(U!==Ee||Se!==H)&&lp(i,w,u,H),mr=!1,Se=i.memoizedState,w.state=Se,ko(i,u,w,d);var je=i.memoizedState;U!==Ee||Se!==je||On.current||mr?(typeof He=="function"&&(ac(i,a,He,u),je=i.memoizedState),(ue=mr||ap(i,a,ue,u,Se,je,H)||!1)?(ye||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(u,je,H),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(u,je,H)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=je),w.props=u,w.state=je,w.context=H,u=ue):(typeof w.componentDidUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),u=!1)}return dc(n,i,a,u,m,d)}function dc(n,i,a,u,d,m){_p(n,i);var w=(i.flags&128)!==0;if(!u&&!w)return d&&wh(i,a,!1),Xi(n,i,m);u=i.stateNode,Wv.current=i;var U=w&&typeof a.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&w?(i.child=Ts(i,n.child,null,m),i.child=Ts(i,null,U,m)):Nn(n,i,U,m),i.memoizedState=u.state,d&&wh(i,a,!0),i.child}function Sp(n){var i=n.stateNode;i.pendingContext?Mh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Mh(n,i.context,!1),Yu(n,i.containerInfo)}function yp(n,i,a,u,d){return ws(),Hu(d),i.flags|=256,Nn(n,i,a,u),i.child}var fc={dehydrated:null,treeContext:null,retryLane:0};function hc(n){return{baseLanes:n,cachePool:null,transitions:null}}function Mp(n,i,a){var u=i.pendingProps,d=qt.current,m=!1,w=(i.flags&128)!==0,U;if((U=w)||(U=n!==null&&n.memoizedState===null?!1:(d&2)!==0),U?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Ft(qt,d&1),n===null)return zu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=u.children,n=u.fallback,m?(u=i.mode,m=i.child,w={mode:"hidden",children:w},(u&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=w):m=sl(w,u,0,null),n=Yr(n,u,a,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=hc(a),i.memoizedState=fc,n):pc(i,w));if(d=n.memoizedState,d!==null&&(U=d.dehydrated,U!==null))return Xv(n,i,w,u,U,d,a);if(m){m=u.fallback,w=i.mode,d=n.child,U=d.sibling;var H={mode:"hidden",children:u.children};return(w&1)===0&&i.child!==d?(u=i.child,u.childLanes=0,u.pendingProps=H,i.deletions=null):(u=Mr(d,H),u.subtreeFlags=d.subtreeFlags&14680064),U!==null?m=Mr(U,m):(m=Yr(m,w,a,null),m.flags|=2),m.return=i,u.return=i,u.sibling=m,i.child=u,u=m,m=i.child,w=n.child.memoizedState,w=w===null?hc(a):{baseLanes:w.baseLanes|a,cachePool:null,transitions:w.transitions},m.memoizedState=w,m.childLanes=n.childLanes&~a,i.memoizedState=fc,u}return m=n.child,n=m.sibling,u=Mr(m,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=a),u.return=i,u.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=u,i.memoizedState=null,u}function pc(n,i){return i=sl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function qo(n,i,a,u){return u!==null&&Hu(u),Ts(i,n.child,null,a),n=pc(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Xv(n,i,a,u,d,m,w){if(a)return i.flags&256?(i.flags&=-257,u=lc(Error(t(422))),qo(n,i,w,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=u.fallback,d=i.mode,u=sl({mode:"visible",children:u.children},d,0,null),m=Yr(m,d,w,null),m.flags|=2,u.return=i,m.return=i,u.sibling=m,i.child=u,(i.mode&1)!==0&&Ts(i,n.child,null,w),i.child.memoizedState=hc(w),i.memoizedState=fc,m);if((i.mode&1)===0)return qo(n,i,w,null);if(d.data==="$!"){if(u=d.nextSibling&&d.nextSibling.dataset,u)var U=u.dgst;return u=U,m=Error(t(419)),u=lc(m,u,void 0),qo(n,i,w,u)}if(U=(w&n.childLanes)!==0,Bn||U){if(u=pn,u!==null){switch(w&-w){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(u.suspendedLanes|w))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,Vi(n,d),pi(u,n,d,-1))}return Pc(),u=lc(Error(t(421))),qo(n,i,w,u)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=r_.bind(null,n),d._reactRetry=i,null):(n=m.treeContext,jn=dr(d.nextSibling),qn=i,Vt=!0,ci=null,n!==null&&(Jn[ei++]=Hi,Jn[ei++]=Gi,Jn[ei++]=Br,Hi=n.id,Gi=n.overflow,Br=i),i=pc(i,u.children),i.flags|=4096,i)}function Ep(n,i,a){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),Xu(n.return,i,a)}function mc(n,i,a,u,d){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:d}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=u,m.tail=a,m.tailMode=d)}function wp(n,i,a){var u=i.pendingProps,d=u.revealOrder,m=u.tail;if(Nn(n,i,u.children,a),u=qt.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Ep(n,a,i);else if(n.tag===19)Ep(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Ft(qt,u),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&Bo(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),mc(i,!1,d,a,m);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&Bo(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}mc(i,!0,a,null,m);break;case"together":mc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function jo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Xi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Wr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Mr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Mr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function qv(n,i,a){switch(i.tag){case 3:Sp(i),ws();break;case 5:kh(i);break;case 1:kn(i.type)&&bo(i);break;case 4:Yu(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,d=i.memoizedProps.value;Ft(Uo,u._currentValue),u._currentValue=d;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(Ft(qt,qt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Mp(n,i,a):(Ft(qt,qt.current&1),n=Xi(n,i,a),n!==null?n.sibling:null);Ft(qt,qt.current&1);break;case 19:if(u=(a&i.childLanes)!==0,(n.flags&128)!==0){if(u)return wp(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Ft(qt,qt.current),u)break;return null;case 22:case 23:return i.lanes=0,vp(n,i,a)}return Xi(n,i,a)}var Tp,gc,Ap,Rp;Tp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},gc=function(){},Ap=function(n,i,a,u){var d=n.memoizedProps;if(d!==u){n=i.stateNode,Gr(Ci.current);var m=null;switch(a){case"input":d=ft(n,d),u=ft(n,u),m=[];break;case"select":d=K({},d,{value:void 0}),u=K({},u,{value:void 0}),m=[];break;case"textarea":d=xn(n,d),u=xn(n,u),m=[];break;default:typeof d.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=Ao)}pe(a,u);var w;a=null;for(ue in d)if(!u.hasOwnProperty(ue)&&d.hasOwnProperty(ue)&&d[ue]!=null)if(ue==="style"){var U=d[ue];for(w in U)U.hasOwnProperty(w)&&(a||(a={}),a[w]="")}else ue!=="dangerouslySetInnerHTML"&&ue!=="children"&&ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&ue!=="autoFocus"&&(o.hasOwnProperty(ue)?m||(m=[]):(m=m||[]).push(ue,null));for(ue in u){var H=u[ue];if(U=d!=null?d[ue]:void 0,u.hasOwnProperty(ue)&&H!==U&&(H!=null||U!=null))if(ue==="style")if(U){for(w in U)!U.hasOwnProperty(w)||H&&H.hasOwnProperty(w)||(a||(a={}),a[w]="");for(w in H)H.hasOwnProperty(w)&&U[w]!==H[w]&&(a||(a={}),a[w]=H[w])}else a||(m||(m=[]),m.push(ue,a)),a=H;else ue==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,U=U?U.__html:void 0,H!=null&&U!==H&&(m=m||[]).push(ue,H)):ue==="children"?typeof H!="string"&&typeof H!="number"||(m=m||[]).push(ue,""+H):ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&(o.hasOwnProperty(ue)?(H!=null&&ue==="onScroll"&&Bt("scroll",n),m||U===H||(m=[])):(m=m||[]).push(ue,H))}a&&(m=m||[]).push("style",a);var ue=m;(i.updateQueue=ue)&&(i.flags|=4)}},Rp=function(n,i,a,u){a!==u&&(i.flags|=4)};function La(n,i){if(!Vt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function wn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,u=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,u|=d.subtreeFlags&14680064,u|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,u|=d.subtreeFlags,u|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=u,n.childLanes=a,i}function jv(n,i,a){var u=i.pendingProps;switch(ku(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wn(i),null;case 1:return kn(i.type)&&Co(),wn(i),null;case 3:return u=i.stateNode,Cs(),zt(On),zt(Mn),Zu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(Do(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ci!==null&&(Rc(ci),ci=null))),gc(n,i),wn(i),null;case 5:$u(i);var d=Gr(Ra.current);if(a=i.type,n!==null&&i.stateNode!=null)Ap(n,i,a,u,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return wn(i),null}if(n=Gr(Ci.current),Do(i)){u=i.stateNode,a=i.type;var m=i.memoizedProps;switch(u[Ri]=i,u[Ma]=m,n=(i.mode&1)!==0,a){case"dialog":Bt("cancel",u),Bt("close",u);break;case"iframe":case"object":case"embed":Bt("load",u);break;case"video":case"audio":for(d=0;d<xa.length;d++)Bt(xa[d],u);break;case"source":Bt("error",u);break;case"img":case"image":case"link":Bt("error",u),Bt("load",u);break;case"details":Bt("toggle",u);break;case"input":en(u,m),Bt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!m.multiple},Bt("invalid",u);break;case"textarea":bn(u,m),Bt("invalid",u)}pe(a,m),d=null;for(var w in m)if(m.hasOwnProperty(w)){var U=m[w];w==="children"?typeof U=="string"?u.textContent!==U&&(m.suppressHydrationWarning!==!0&&To(u.textContent,U,n),d=["children",U]):typeof U=="number"&&u.textContent!==""+U&&(m.suppressHydrationWarning!==!0&&To(u.textContent,U,n),d=["children",""+U]):o.hasOwnProperty(w)&&U!=null&&w==="onScroll"&&Bt("scroll",u)}switch(a){case"input":et(u),Dt(u,m,!0);break;case"textarea":et(u),Pn(u);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(u.onclick=Ao)}u=d,i.updateQueue=u,u!==null&&(i.flags|=4)}else{w=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=It(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=w.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=w.createElement(a,{is:u.is}):(n=w.createElement(a),a==="select"&&(w=n,u.multiple?w.multiple=!0:u.size&&(w.size=u.size))):n=w.createElementNS(n,a),n[Ri]=i,n[Ma]=u,Tp(n,i,!1,!1),i.stateNode=n;e:{switch(w=Ce(a,u),a){case"dialog":Bt("cancel",n),Bt("close",n),d=u;break;case"iframe":case"object":case"embed":Bt("load",n),d=u;break;case"video":case"audio":for(d=0;d<xa.length;d++)Bt(xa[d],n);d=u;break;case"source":Bt("error",n),d=u;break;case"img":case"image":case"link":Bt("error",n),Bt("load",n),d=u;break;case"details":Bt("toggle",n),d=u;break;case"input":en(n,u),d=ft(n,u),Bt("invalid",n);break;case"option":d=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},d=K({},u,{value:void 0}),Bt("invalid",n);break;case"textarea":bn(n,u),d=xn(n,u),Bt("invalid",n);break;default:d=u}pe(a,d),U=d;for(m in U)if(U.hasOwnProperty(m)){var H=U[m];m==="style"?J(n,H):m==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Yt(n,H)):m==="children"?typeof H=="string"?(a!=="textarea"||H!=="")&&Je(n,H):typeof H=="number"&&Je(n,""+H):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?H!=null&&m==="onScroll"&&Bt("scroll",n):H!=null&&P(n,m,H,w))}switch(a){case"input":et(n),Dt(n,u,!1);break;case"textarea":et(n),Pn(n);break;case"option":u.value!=null&&n.setAttribute("value",""+_e(u.value));break;case"select":n.multiple=!!u.multiple,m=u.value,m!=null?tn(n,!!u.multiple,m,!1):u.defaultValue!=null&&tn(n,!!u.multiple,u.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=Ao)}switch(a){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return wn(i),null;case 6:if(n&&i.stateNode!=null)Rp(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(a=Gr(Ra.current),Gr(Ci.current),Do(i)){if(u=i.stateNode,a=i.memoizedProps,u[Ri]=i,(m=u.nodeValue!==a)&&(n=qn,n!==null))switch(n.tag){case 3:To(u.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&To(u.nodeValue,a,(n.mode&1)!==0)}m&&(i.flags|=4)}else u=(a.nodeType===9?a:a.ownerDocument).createTextNode(u),u[Ri]=i,i.stateNode=u}return wn(i),null;case 13:if(zt(qt),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vt&&jn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Ph(),ws(),i.flags|=98560,m=!1;else if(m=Do(i),u!==null&&u.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Ri]=i}else ws(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;wn(i),m=!1}else ci!==null&&(Rc(ci),ci=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(qt.current&1)!==0?cn===0&&(cn=3):Pc())),i.updateQueue!==null&&(i.flags|=4),wn(i),null);case 4:return Cs(),gc(n,i),n===null&&Sa(i.stateNode.containerInfo),wn(i),null;case 10:return Wu(i.type._context),wn(i),null;case 17:return kn(i.type)&&Co(),wn(i),null;case 19:if(zt(qt),m=i.memoizedState,m===null)return wn(i),null;if(u=(i.flags&128)!==0,w=m.rendering,w===null)if(u)La(m,!1);else{if(cn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(w=Bo(n),w!==null){for(i.flags|=128,La(m,!1),u=w.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=a,a=i.child;a!==null;)m=a,n=u,m.flags&=14680066,w=m.alternate,w===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=w.childLanes,m.lanes=w.lanes,m.child=w.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=w.memoizedProps,m.memoizedState=w.memoizedState,m.updateQueue=w.updateQueue,m.type=w.type,n=w.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ft(qt,qt.current&1|2),i.child}n=n.sibling}m.tail!==null&&Gt()>Ls&&(i.flags|=128,u=!0,La(m,!1),i.lanes=4194304)}else{if(!u)if(n=Bo(w),n!==null){if(i.flags|=128,u=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),La(m,!0),m.tail===null&&m.tailMode==="hidden"&&!w.alternate&&!Vt)return wn(i),null}else 2*Gt()-m.renderingStartTime>Ls&&a!==1073741824&&(i.flags|=128,u=!0,La(m,!1),i.lanes=4194304);m.isBackwards?(w.sibling=i.child,i.child=w):(a=m.last,a!==null?a.sibling=w:i.child=w,m.last=w)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=Gt(),i.sibling=null,a=qt.current,Ft(qt,u?a&1|2:a&1),i):(wn(i),null);case 22:case 23:return bc(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(Yn&1073741824)!==0&&(wn(i),i.subtreeFlags&6&&(i.flags|=8192)):wn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Yv(n,i){switch(ku(i),i.tag){case 1:return kn(i.type)&&Co(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Cs(),zt(On),zt(Mn),Zu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return $u(i),null;case 13:if(zt(qt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ws()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return zt(qt),null;case 4:return Cs(),null;case 10:return Wu(i.type._context),null;case 22:case 23:return bc(),null;case 24:return null;default:return null}}var Yo=!1,Tn=!1,$v=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function Ps(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(u){Zt(n,i,u)}else a.current=null}function vc(n,i,a){try{a()}catch(u){Zt(n,i,u)}}var Cp=!1;function Kv(n,i){if(bu=po,n=ah(),yu(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var d=u.anchorOffset,m=u.focusNode;u=u.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var w=0,U=-1,H=-1,ue=0,ye=0,Ee=n,Se=null;t:for(;;){for(var He;Ee!==a||d!==0&&Ee.nodeType!==3||(U=w+d),Ee!==m||u!==0&&Ee.nodeType!==3||(H=w+u),Ee.nodeType===3&&(w+=Ee.nodeValue.length),(He=Ee.firstChild)!==null;)Se=Ee,Ee=He;for(;;){if(Ee===n)break t;if(Se===a&&++ue===d&&(U=w),Se===m&&++ye===u&&(H=w),(He=Ee.nextSibling)!==null)break;Ee=Se,Se=Ee.parentNode}Ee=He}a=U===-1||H===-1?null:{start:U,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(Pu={focusedElem:n,selectionRange:a},po=!1,Ve=i;Ve!==null;)if(i=Ve,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ve=n;else for(;Ve!==null;){i=Ve;try{var je=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var $e=je.memoizedProps,Jt=je.memoizedState,te=i.stateNode,X=te.getSnapshotBeforeUpdate(i.elementType===i.type?$e:di(i.type,$e),Jt);te.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var re=i.stateNode.containerInfo;re.nodeType===1?re.textContent="":re.nodeType===9&&re.documentElement&&re.removeChild(re.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){Zt(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Ve=n;break}Ve=i.return}return je=Cp,Cp=!1,je}function Da(n,i,a){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var d=u=u.next;do{if((d.tag&n)===n){var m=d.destroy;d.destroy=void 0,m!==void 0&&vc(i,a,m)}d=d.next}while(d!==u)}}function $o(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var u=a.create;a.destroy=u()}a=a.next}while(a!==i)}}function _c(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function bp(n){var i=n.alternate;i!==null&&(n.alternate=null,bp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ri],delete i[Ma],delete i[Iu],delete i[Lv],delete i[Dv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Pp(n){return n.tag===5||n.tag===3||n.tag===4}function Np(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Pp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function xc(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Ao));else if(u!==4&&(n=n.child,n!==null))for(xc(n,i,a),n=n.sibling;n!==null;)xc(n,i,a),n=n.sibling}function Sc(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(Sc(n,i,a),n=n.sibling;n!==null;)Sc(n,i,a),n=n.sibling}var gn=null,fi=!1;function vr(n,i,a){for(a=a.child;a!==null;)Lp(n,i,a),a=a.sibling}function Lp(n,i,a){if(ie&&typeof ie.onCommitFiberUnmount=="function")try{ie.onCommitFiberUnmount(z,a)}catch{}switch(a.tag){case 5:Tn||Ps(a,i);case 6:var u=gn,d=fi;gn=null,vr(n,i,a),gn=u,fi=d,gn!==null&&(fi?(n=gn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):gn.removeChild(a.stateNode));break;case 18:gn!==null&&(fi?(n=gn,a=a.stateNode,n.nodeType===8?Du(n.parentNode,a):n.nodeType===1&&Du(n,a),da(n)):Du(gn,a.stateNode));break;case 4:u=gn,d=fi,gn=a.stateNode.containerInfo,fi=!0,vr(n,i,a),gn=u,fi=d;break;case 0:case 11:case 14:case 15:if(!Tn&&(u=a.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){d=u=u.next;do{var m=d,w=m.destroy;m=m.tag,w!==void 0&&((m&2)!==0||(m&4)!==0)&&vc(a,i,w),d=d.next}while(d!==u)}vr(n,i,a);break;case 1:if(!Tn&&(Ps(a,i),u=a.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=a.memoizedProps,u.state=a.memoizedState,u.componentWillUnmount()}catch(U){Zt(a,i,U)}vr(n,i,a);break;case 21:vr(n,i,a);break;case 22:a.mode&1?(Tn=(u=Tn)||a.memoizedState!==null,vr(n,i,a),Tn=u):vr(n,i,a);break;default:vr(n,i,a)}}function Dp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new $v),i.forEach(function(u){var d=s_.bind(null,n,u);a.has(u)||(a.add(u),u.then(d,d))})}}function hi(n,i){var a=i.deletions;if(a!==null)for(var u=0;u<a.length;u++){var d=a[u];try{var m=n,w=i,U=w;e:for(;U!==null;){switch(U.tag){case 5:gn=U.stateNode,fi=!1;break e;case 3:gn=U.stateNode.containerInfo,fi=!0;break e;case 4:gn=U.stateNode.containerInfo,fi=!0;break e}U=U.return}if(gn===null)throw Error(t(160));Lp(m,w,d),gn=null,fi=!1;var H=d.alternate;H!==null&&(H.return=null),d.return=null}catch(ue){Zt(d,i,ue)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Ip(i,n),i=i.sibling}function Ip(n,i){var a=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(hi(i,n),Pi(n),u&4){try{Da(3,n,n.return),$o(3,n)}catch($e){Zt(n,n.return,$e)}try{Da(5,n,n.return)}catch($e){Zt(n,n.return,$e)}}break;case 1:hi(i,n),Pi(n),u&512&&a!==null&&Ps(a,a.return);break;case 5:if(hi(i,n),Pi(n),u&512&&a!==null&&Ps(a,a.return),n.flags&32){var d=n.stateNode;try{Je(d,"")}catch($e){Zt(n,n.return,$e)}}if(u&4&&(d=n.stateNode,d!=null)){var m=n.memoizedProps,w=a!==null?a.memoizedProps:m,U=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{U==="input"&&m.type==="radio"&&m.name!=null&&Ot(d,m),Ce(U,w);var ue=Ce(U,m);for(w=0;w<H.length;w+=2){var ye=H[w],Ee=H[w+1];ye==="style"?J(d,Ee):ye==="dangerouslySetInnerHTML"?Yt(d,Ee):ye==="children"?Je(d,Ee):P(d,ye,Ee,ue)}switch(U){case"input":_n(d,m);break;case"textarea":W(d,m);break;case"select":var Se=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var He=m.value;He!=null?tn(d,!!m.multiple,He,!1):Se!==!!m.multiple&&(m.defaultValue!=null?tn(d,!!m.multiple,m.defaultValue,!0):tn(d,!!m.multiple,m.multiple?[]:"",!1))}d[Ma]=m}catch($e){Zt(n,n.return,$e)}}break;case 6:if(hi(i,n),Pi(n),u&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,m=n.memoizedProps;try{d.nodeValue=m}catch($e){Zt(n,n.return,$e)}}break;case 3:if(hi(i,n),Pi(n),u&4&&a!==null&&a.memoizedState.isDehydrated)try{da(i.containerInfo)}catch($e){Zt(n,n.return,$e)}break;case 4:hi(i,n),Pi(n);break;case 13:hi(i,n),Pi(n),d=n.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(Ec=Gt())),u&4&&Dp(n);break;case 22:if(ye=a!==null&&a.memoizedState!==null,n.mode&1?(Tn=(ue=Tn)||ye,hi(i,n),Tn=ue):hi(i,n),Pi(n),u&8192){if(ue=n.memoizedState!==null,(n.stateNode.isHidden=ue)&&!ye&&(n.mode&1)!==0)for(Ve=n,ye=n.child;ye!==null;){for(Ee=Ve=ye;Ve!==null;){switch(Se=Ve,He=Se.child,Se.tag){case 0:case 11:case 14:case 15:Da(4,Se,Se.return);break;case 1:Ps(Se,Se.return);var je=Se.stateNode;if(typeof je.componentWillUnmount=="function"){u=Se,a=Se.return;try{i=u,je.props=i.memoizedProps,je.state=i.memoizedState,je.componentWillUnmount()}catch($e){Zt(u,a,$e)}}break;case 5:Ps(Se,Se.return);break;case 22:if(Se.memoizedState!==null){Op(Ee);continue}}He!==null?(He.return=Se,Ve=He):Op(Ee)}ye=ye.sibling}e:for(ye=null,Ee=n;;){if(Ee.tag===5){if(ye===null){ye=Ee;try{d=Ee.stateNode,ue?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(U=Ee.stateNode,H=Ee.memoizedProps.style,w=H!=null&&H.hasOwnProperty("display")?H.display:null,U.style.display=T("display",w))}catch($e){Zt(n,n.return,$e)}}}else if(Ee.tag===6){if(ye===null)try{Ee.stateNode.nodeValue=ue?"":Ee.memoizedProps}catch($e){Zt(n,n.return,$e)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;ye===Ee&&(ye=null),Ee=Ee.return}ye===Ee&&(ye=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:hi(i,n),Pi(n),u&4&&Dp(n);break;case 21:break;default:hi(i,n),Pi(n)}}function Pi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Pp(a)){var u=a;break e}a=a.return}throw Error(t(160))}switch(u.tag){case 5:var d=u.stateNode;u.flags&32&&(Je(d,""),u.flags&=-33);var m=Np(n);Sc(n,m,d);break;case 3:case 4:var w=u.stateNode.containerInfo,U=Np(n);xc(n,U,w);break;default:throw Error(t(161))}}catch(H){Zt(n,n.return,H)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Zv(n,i,a){Ve=n,Up(n)}function Up(n,i,a){for(var u=(n.mode&1)!==0;Ve!==null;){var d=Ve,m=d.child;if(d.tag===22&&u){var w=d.memoizedState!==null||Yo;if(!w){var U=d.alternate,H=U!==null&&U.memoizedState!==null||Tn;U=Yo;var ue=Tn;if(Yo=w,(Tn=H)&&!ue)for(Ve=d;Ve!==null;)w=Ve,H=w.child,w.tag===22&&w.memoizedState!==null?kp(d):H!==null?(H.return=w,Ve=H):kp(d);for(;m!==null;)Ve=m,Up(m),m=m.sibling;Ve=d,Yo=U,Tn=ue}Fp(n)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,Ve=m):Fp(n)}}function Fp(n){for(;Ve!==null;){var i=Ve;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Tn||$o(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!Tn)if(a===null)u.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:di(i.type,a.memoizedProps);u.componentDidUpdate(d,a.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&Oh(i,m,u);break;case 3:var w=i.updateQueue;if(w!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Oh(i,w,a)}break;case 5:var U=i.stateNode;if(a===null&&i.flags&4){a=U;var H=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&a.focus();break;case"img":H.src&&(a.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ue=i.alternate;if(ue!==null){var ye=ue.memoizedState;if(ye!==null){var Ee=ye.dehydrated;Ee!==null&&da(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Tn||i.flags&512&&_c(i)}catch(Se){Zt(i,i.return,Se)}}if(i===n){Ve=null;break}if(a=i.sibling,a!==null){a.return=i.return,Ve=a;break}Ve=i.return}}function Op(n){for(;Ve!==null;){var i=Ve;if(i===n){Ve=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Ve=a;break}Ve=i.return}}function kp(n){for(;Ve!==null;){var i=Ve;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{$o(4,i)}catch(H){Zt(i,a,H)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var d=i.return;try{u.componentDidMount()}catch(H){Zt(i,d,H)}}var m=i.return;try{_c(i)}catch(H){Zt(i,m,H)}break;case 5:var w=i.return;try{_c(i)}catch(H){Zt(i,w,H)}}}catch(H){Zt(i,i.return,H)}if(i===n){Ve=null;break}var U=i.sibling;if(U!==null){U.return=i.return,Ve=U;break}Ve=i.return}}var Qv=Math.ceil,Ko=L.ReactCurrentDispatcher,yc=L.ReactCurrentOwner,ii=L.ReactCurrentBatchConfig,Et=0,pn=null,nn=null,vn=0,Yn=0,Ns=fr(0),cn=0,Ia=null,Wr=0,Zo=0,Mc=0,Ua=null,zn=null,Ec=0,Ls=1/0,qi=null,Qo=!1,wc=null,_r=null,Jo=!1,xr=null,el=0,Fa=0,Tc=null,tl=-1,nl=0;function Ln(){return(Et&6)!==0?Gt():tl!==-1?tl:tl=Gt()}function Sr(n){return(n.mode&1)===0?1:(Et&2)!==0&&vn!==0?vn&-vn:Uv.transition!==null?(nl===0&&(nl=bt()),nl):(n=Ke,n!==0||(n=window.event,n=n===void 0?16:zf(n.type)),n)}function pi(n,i,a,u){if(50<Fa)throw Fa=0,Tc=null,Error(t(185));$t(n,a,u),((Et&2)===0||n!==pn)&&(n===pn&&((Et&2)===0&&(Zo|=a),cn===4&&yr(n,vn)),Hn(n,u),a===1&&Et===0&&(i.mode&1)===0&&(Ls=Gt()+500,Po&&pr()))}function Hn(n,i){var a=n.callbackNode;ht(n,i);var u=dt(n,n===pn?vn:0);if(u===0)a!==null&&aa(a),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(a!=null&&aa(a),i===1)n.tag===0?Iv(zp.bind(null,n)):Th(zp.bind(null,n)),Pv(function(){(Et&6)===0&&pr()}),a=null;else{switch(Ti(u)){case 1:a=oa;break;case 4:a=co;break;case 16:a=ds;break;case 536870912:a=A;break;default:a=ds}a=Yp(a,Bp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Bp(n,i){if(tl=-1,nl=0,(Et&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ds()&&n.callbackNode!==a)return null;var u=dt(n,n===pn?vn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=il(n,u);else{i=u;var d=Et;Et|=2;var m=Gp();(pn!==n||vn!==i)&&(qi=null,Ls=Gt()+500,qr(n,i));do try{t_();break}catch(U){Hp(n,U)}while(!0);Vu(),Ko.current=m,Et=d,nn!==null?i=0:(pn=null,vn=0,i=cn)}if(i!==0){if(i===2&&(d=Ut(n),d!==0&&(u=d,i=Ac(n,d))),i===1)throw a=Ia,qr(n,0),yr(n,u),Hn(n,Gt()),a;if(i===6)yr(n,u);else{if(d=n.current.alternate,(u&30)===0&&!Jv(d)&&(i=il(n,u),i===2&&(m=Ut(n),m!==0&&(u=m,i=Ac(n,m))),i===1))throw a=Ia,qr(n,0),yr(n,u),Hn(n,Gt()),a;switch(n.finishedWork=d,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:jr(n,zn,qi);break;case 3:if(yr(n,u),(u&130023424)===u&&(i=Ec+500-Gt(),10<i)){if(dt(n,0)!==0)break;if(d=n.suspendedLanes,(d&u)!==u){Ln(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Lu(jr.bind(null,n,zn,qi),i);break}jr(n,zn,qi);break;case 4:if(yr(n,u),(u&4194240)===u)break;for(i=n.eventTimes,d=-1;0<u;){var w=31-Z(u);m=1<<w,w=i[w],w>d&&(d=w),u&=~m}if(u=d,u=Gt()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*Qv(u/1960))-u,10<u){n.timeoutHandle=Lu(jr.bind(null,n,zn,qi),u);break}jr(n,zn,qi);break;case 5:jr(n,zn,qi);break;default:throw Error(t(329))}}}return Hn(n,Gt()),n.callbackNode===a?Bp.bind(null,n):null}function Ac(n,i){var a=Ua;return n.current.memoizedState.isDehydrated&&(qr(n,i).flags|=256),n=il(n,i),n!==2&&(i=zn,zn=a,i!==null&&Rc(i)),n}function Rc(n){zn===null?zn=n:zn.push.apply(zn,n)}function Jv(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var u=0;u<a.length;u++){var d=a[u],m=d.getSnapshot;d=d.value;try{if(!ui(m(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function yr(n,i){for(i&=~Mc,i&=~Zo,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Z(i),u=1<<a;n[a]=-1,i&=~u}}function zp(n){if((Et&6)!==0)throw Error(t(327));Ds();var i=dt(n,0);if((i&1)===0)return Hn(n,Gt()),null;var a=il(n,i);if(n.tag!==0&&a===2){var u=Ut(n);u!==0&&(i=u,a=Ac(n,u))}if(a===1)throw a=Ia,qr(n,0),yr(n,i),Hn(n,Gt()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,jr(n,zn,qi),Hn(n,Gt()),null}function Cc(n,i){var a=Et;Et|=1;try{return n(i)}finally{Et=a,Et===0&&(Ls=Gt()+500,Po&&pr())}}function Xr(n){xr!==null&&xr.tag===0&&(Et&6)===0&&Ds();var i=Et;Et|=1;var a=ii.transition,u=Ke;try{if(ii.transition=null,Ke=1,n)return n()}finally{Ke=u,ii.transition=a,Et=i,(Et&6)===0&&pr()}}function bc(){Yn=Ns.current,zt(Ns)}function qr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,bv(a)),nn!==null)for(a=nn.return;a!==null;){var u=a;switch(ku(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Co();break;case 3:Cs(),zt(On),zt(Mn),Zu();break;case 5:$u(u);break;case 4:Cs();break;case 13:zt(qt);break;case 19:zt(qt);break;case 10:Wu(u.type._context);break;case 22:case 23:bc()}a=a.return}if(pn=n,nn=n=Mr(n.current,null),vn=Yn=i,cn=0,Ia=null,Mc=Zo=Wr=0,zn=Ua=null,Hr!==null){for(i=0;i<Hr.length;i++)if(a=Hr[i],u=a.interleaved,u!==null){a.interleaved=null;var d=u.next,m=a.pending;if(m!==null){var w=m.next;m.next=d,u.next=w}a.pending=u}Hr=null}return n}function Hp(n,i){do{var a=nn;try{if(Vu(),zo.current=Wo,Ho){for(var u=jt.memoizedState;u!==null;){var d=u.queue;d!==null&&(d.pending=null),u=u.next}Ho=!1}if(Vr=0,hn=un=jt=null,Ca=!1,ba=0,yc.current=null,a===null||a.return===null){cn=1,Ia=i,nn=null;break}e:{var m=n,w=a.return,U=a,H=i;if(i=vn,U.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var ue=H,ye=U,Ee=ye.tag;if((ye.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var Se=ye.alternate;Se?(ye.updateQueue=Se.updateQueue,ye.memoizedState=Se.memoizedState,ye.lanes=Se.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var He=fp(w);if(He!==null){He.flags&=-257,hp(He,w,U,m,i),He.mode&1&&dp(m,ue,i),i=He,H=ue;var je=i.updateQueue;if(je===null){var $e=new Set;$e.add(H),i.updateQueue=$e}else je.add(H);break e}else{if((i&1)===0){dp(m,ue,i),Pc();break e}H=Error(t(426))}}else if(Vt&&U.mode&1){var Jt=fp(w);if(Jt!==null){(Jt.flags&65536)===0&&(Jt.flags|=256),hp(Jt,w,U,m,i),Hu(bs(H,U));break e}}m=H=bs(H,U),cn!==4&&(cn=2),Ua===null?Ua=[m]:Ua.push(m),m=w;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var te=up(m,H,i);Fh(m,te);break e;case 1:U=H;var X=m.type,re=m.stateNode;if((m.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||re!==null&&typeof re.componentDidCatch=="function"&&(_r===null||!_r.has(re)))){m.flags|=65536,i&=-i,m.lanes|=i;var Ae=cp(m,U,i);Fh(m,Ae);break e}}m=m.return}while(m!==null)}Wp(a)}catch(Ze){i=Ze,nn===a&&a!==null&&(nn=a=a.return);continue}break}while(!0)}function Gp(){var n=Ko.current;return Ko.current=Wo,n===null?Wo:n}function Pc(){(cn===0||cn===3||cn===2)&&(cn=4),pn===null||(Wr&268435455)===0&&(Zo&268435455)===0||yr(pn,vn)}function il(n,i){var a=Et;Et|=2;var u=Gp();(pn!==n||vn!==i)&&(qi=null,qr(n,i));do try{e_();break}catch(d){Hp(n,d)}while(!0);if(Vu(),Et=a,Ko.current=u,nn!==null)throw Error(t(261));return pn=null,vn=0,cn}function e_(){for(;nn!==null;)Vp(nn)}function t_(){for(;nn!==null&&!Fr();)Vp(nn)}function Vp(n){var i=jp(n.alternate,n,Yn);n.memoizedProps=n.pendingProps,i===null?Wp(n):nn=i,yc.current=null}function Wp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=jv(a,i,Yn),a!==null){nn=a;return}}else{if(a=Yv(a,i),a!==null){a.flags&=32767,nn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{cn=6,nn=null;return}}if(i=i.sibling,i!==null){nn=i;return}nn=i=n}while(i!==null);cn===0&&(cn=5)}function jr(n,i,a){var u=Ke,d=ii.transition;try{ii.transition=null,Ke=1,n_(n,i,a,u)}finally{ii.transition=d,Ke=u}return null}function n_(n,i,a,u){do Ds();while(xr!==null);if((Et&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=a.lanes|a.childLanes;if(qe(n,m),n===pn&&(nn=pn=null,vn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Jo||(Jo=!0,Yp(ds,function(){return Ds(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=ii.transition,ii.transition=null;var w=Ke;Ke=1;var U=Et;Et|=4,yc.current=null,Kv(n,a),Ip(a,n),Mv(Pu),po=!!bu,Pu=bu=null,n.current=a,Zv(a),uu(),Et=U,Ke=w,ii.transition=m}else n.current=a;if(Jo&&(Jo=!1,xr=n,el=d),m=n.pendingLanes,m===0&&(_r=null),ee(a.stateNode),Hn(n,Gt()),i!==null)for(u=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],u(d.value,{componentStack:d.stack,digest:d.digest});if(Qo)throw Qo=!1,n=wc,wc=null,n;return(el&1)!==0&&n.tag!==0&&Ds(),m=n.pendingLanes,(m&1)!==0?n===Tc?Fa++:(Fa=0,Tc=n):Fa=0,pr(),null}function Ds(){if(xr!==null){var n=Ti(el),i=ii.transition,a=Ke;try{if(ii.transition=null,Ke=16>n?16:n,xr===null)var u=!1;else{if(n=xr,xr=null,el=0,(Et&6)!==0)throw Error(t(331));var d=Et;for(Et|=4,Ve=n.current;Ve!==null;){var m=Ve,w=m.child;if((Ve.flags&16)!==0){var U=m.deletions;if(U!==null){for(var H=0;H<U.length;H++){var ue=U[H];for(Ve=ue;Ve!==null;){var ye=Ve;switch(ye.tag){case 0:case 11:case 15:Da(8,ye,m)}var Ee=ye.child;if(Ee!==null)Ee.return=ye,Ve=Ee;else for(;Ve!==null;){ye=Ve;var Se=ye.sibling,He=ye.return;if(bp(ye),ye===ue){Ve=null;break}if(Se!==null){Se.return=He,Ve=Se;break}Ve=He}}}var je=m.alternate;if(je!==null){var $e=je.child;if($e!==null){je.child=null;do{var Jt=$e.sibling;$e.sibling=null,$e=Jt}while($e!==null)}}Ve=m}}if((m.subtreeFlags&2064)!==0&&w!==null)w.return=m,Ve=w;else e:for(;Ve!==null;){if(m=Ve,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Da(9,m,m.return)}var te=m.sibling;if(te!==null){te.return=m.return,Ve=te;break e}Ve=m.return}}var X=n.current;for(Ve=X;Ve!==null;){w=Ve;var re=w.child;if((w.subtreeFlags&2064)!==0&&re!==null)re.return=w,Ve=re;else e:for(w=X;Ve!==null;){if(U=Ve,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:$o(9,U)}}catch(Ze){Zt(U,U.return,Ze)}if(U===w){Ve=null;break e}var Ae=U.sibling;if(Ae!==null){Ae.return=U.return,Ve=Ae;break e}Ve=U.return}}if(Et=d,pr(),ie&&typeof ie.onPostCommitFiberRoot=="function")try{ie.onPostCommitFiberRoot(z,n)}catch{}u=!0}return u}finally{Ke=a,ii.transition=i}}return!1}function Xp(n,i,a){i=bs(a,i),i=up(n,i,1),n=gr(n,i,1),i=Ln(),n!==null&&($t(n,1,i),Hn(n,i))}function Zt(n,i,a){if(n.tag===3)Xp(n,n,a);else for(;i!==null;){if(i.tag===3){Xp(i,n,a);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(_r===null||!_r.has(u))){n=bs(a,n),n=cp(i,n,1),i=gr(i,n,1),n=Ln(),i!==null&&($t(i,1,n),Hn(i,n));break}}i=i.return}}function i_(n,i,a){var u=n.pingCache;u!==null&&u.delete(i),i=Ln(),n.pingedLanes|=n.suspendedLanes&a,pn===n&&(vn&a)===a&&(cn===4||cn===3&&(vn&130023424)===vn&&500>Gt()-Ec?qr(n,0):Mc|=a),Hn(n,i)}function qp(n,i){i===0&&((n.mode&1)===0?i=1:(i=Qe,Qe<<=1,(Qe&130023424)===0&&(Qe=4194304)));var a=Ln();n=Vi(n,i),n!==null&&($t(n,i,a),Hn(n,a))}function r_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),qp(n,a)}function s_(n,i){var a=0;switch(n.tag){case 13:var u=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),qp(n,a)}var jp;jp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||On.current)Bn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Bn=!1,qv(n,i,a);Bn=(n.flags&131072)!==0}else Bn=!1,Vt&&(i.flags&1048576)!==0&&Ah(i,Lo,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;jo(n,i),n=i.pendingProps;var d=ys(i,Mn.current);Rs(i,a),d=ec(null,i,u,n,d,a);var m=tc();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,kn(u)?(m=!0,bo(i)):m=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,ju(i),d.updater=Xo,i.stateNode=d,d._reactInternals=i,oc(i,u,n,a),i=dc(null,i,u,!0,m,a)):(i.tag=0,Vt&&m&&Ou(i),Nn(null,i,d,a),i=i.child),i;case 16:u=i.elementType;e:{switch(jo(n,i),n=i.pendingProps,d=u._init,u=d(u._payload),i.type=u,d=i.tag=o_(u),n=di(u,n),d){case 0:i=cc(null,i,u,n,a);break e;case 1:i=xp(null,i,u,n,a);break e;case 11:i=pp(null,i,u,n,a);break e;case 14:i=mp(null,i,u,di(u.type,n),a);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:di(u,d),cc(n,i,u,d,a);case 1:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:di(u,d),xp(n,i,u,d,a);case 3:e:{if(Sp(i),n===null)throw Error(t(387));u=i.pendingProps,m=i.memoizedState,d=m.element,Uh(n,i),ko(i,u,null,a);var w=i.memoizedState;if(u=w.element,m.isDehydrated)if(m={element:u,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){d=bs(Error(t(423)),i),i=yp(n,i,u,a,d);break e}else if(u!==d){d=bs(Error(t(424)),i),i=yp(n,i,u,a,d);break e}else for(jn=dr(i.stateNode.containerInfo.firstChild),qn=i,Vt=!0,ci=null,a=Dh(i,null,u,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ws(),u===d){i=Xi(n,i,a);break e}Nn(n,i,u,a)}i=i.child}return i;case 5:return kh(i),n===null&&zu(i),u=i.type,d=i.pendingProps,m=n!==null?n.memoizedProps:null,w=d.children,Nu(u,d)?w=null:m!==null&&Nu(u,m)&&(i.flags|=32),_p(n,i),Nn(n,i,w,a),i.child;case 6:return n===null&&zu(i),null;case 13:return Mp(n,i,a);case 4:return Yu(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=Ts(i,null,u,a):Nn(n,i,u,a),i.child;case 11:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:di(u,d),pp(n,i,u,d,a);case 7:return Nn(n,i,i.pendingProps,a),i.child;case 8:return Nn(n,i,i.pendingProps.children,a),i.child;case 12:return Nn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(u=i.type._context,d=i.pendingProps,m=i.memoizedProps,w=d.value,Ft(Uo,u._currentValue),u._currentValue=w,m!==null)if(ui(m.value,w)){if(m.children===d.children&&!On.current){i=Xi(n,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var U=m.dependencies;if(U!==null){w=m.child;for(var H=U.firstContext;H!==null;){if(H.context===u){if(m.tag===1){H=Wi(-1,a&-a),H.tag=2;var ue=m.updateQueue;if(ue!==null){ue=ue.shared;var ye=ue.pending;ye===null?H.next=H:(H.next=ye.next,ye.next=H),ue.pending=H}}m.lanes|=a,H=m.alternate,H!==null&&(H.lanes|=a),Xu(m.return,a,i),U.lanes|=a;break}H=H.next}}else if(m.tag===10)w=m.type===i.type?null:m.child;else if(m.tag===18){if(w=m.return,w===null)throw Error(t(341));w.lanes|=a,U=w.alternate,U!==null&&(U.lanes|=a),Xu(w,a,i),w=m.sibling}else w=m.child;if(w!==null)w.return=m;else for(w=m;w!==null;){if(w===i){w=null;break}if(m=w.sibling,m!==null){m.return=w.return,w=m;break}w=w.return}m=w}Nn(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,u=i.pendingProps.children,Rs(i,a),d=ti(d),u=u(d),i.flags|=1,Nn(n,i,u,a),i.child;case 14:return u=i.type,d=di(u,i.pendingProps),d=di(u.type,d),mp(n,i,u,d,a);case 15:return gp(n,i,i.type,i.pendingProps,a);case 17:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:di(u,d),jo(n,i),i.tag=1,kn(u)?(n=!0,bo(i)):n=!1,Rs(i,a),op(i,u,d),oc(i,u,d,a),dc(null,i,u,!0,n,a);case 19:return wp(n,i,a);case 22:return vp(n,i,a)}throw Error(t(156,i.tag))};function Yp(n,i){return sa(n,i)}function a_(n,i,a,u){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ri(n,i,a,u){return new a_(n,i,a,u)}function Nc(n){return n=n.prototype,!(!n||!n.isReactComponent)}function o_(n){if(typeof n=="function")return Nc(n)?1:0;if(n!=null){if(n=n.$$typeof,n===se)return 11;if(n===oe)return 14}return 2}function Mr(n,i){var a=n.alternate;return a===null?(a=ri(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function rl(n,i,a,u,d,m){var w=2;if(u=n,typeof n=="function")Nc(n)&&(w=1);else if(typeof n=="string")w=5;else e:switch(n){case S:return Yr(a.children,d,m,i);case C:w=8,d|=8;break;case Y:return n=ri(12,a,i,d|2),n.elementType=Y,n.lanes=m,n;case V:return n=ri(13,a,i,d),n.elementType=V,n.lanes=m,n;case le:return n=ri(19,a,i,d),n.elementType=le,n.lanes=m,n;case G:return sl(a,d,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case B:w=10;break e;case $:w=9;break e;case se:w=11;break e;case oe:w=14;break e;case he:w=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ri(w,a,i,d),i.elementType=n,i.type=u,i.lanes=m,i}function Yr(n,i,a,u){return n=ri(7,n,u,i),n.lanes=a,n}function sl(n,i,a,u){return n=ri(22,n,u,i),n.elementType=G,n.lanes=a,n.stateNode={isHidden:!1},n}function Lc(n,i,a){return n=ri(6,n,null,i),n.lanes=a,n}function Dc(n,i,a){return i=ri(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function l_(n,i,a,u,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=At(0),this.expirationTimes=At(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=At(0),this.identifierPrefix=u,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function Ic(n,i,a,u,d,m,w,U,H){return n=new l_(n,i,a,U,H),i===1?(i=1,m===!0&&(i|=8)):i=0,m=ri(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:u,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ju(m),n}function u_(n,i,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:u==null?null:""+u,children:n,containerInfo:i,implementation:a}}function $p(n){if(!n)return hr;n=n._reactInternals;e:{if(Ei(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(kn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(kn(a))return Eh(n,a,i)}return i}function Kp(n,i,a,u,d,m,w,U,H){return n=Ic(a,u,!0,n,d,m,w,U,H),n.context=$p(null),a=n.current,u=Ln(),d=Sr(a),m=Wi(u,d),m.callback=i??null,gr(a,m,d),n.current.lanes=d,$t(n,d,u),Hn(n,u),n}function al(n,i,a,u){var d=i.current,m=Ln(),w=Sr(d);return a=$p(a),i.context===null?i.context=a:i.pendingContext=a,i=Wi(m,w),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=gr(d,i,w),n!==null&&(pi(n,d,w,m),Oo(n,d,w)),w}function ol(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Zp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Uc(n,i){Zp(n,i),(n=n.alternate)&&Zp(n,i)}function c_(){return null}var Qp=typeof reportError=="function"?reportError:function(n){console.error(n)};function Fc(n){this._internalRoot=n}ll.prototype.render=Fc.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));al(n,i,null,null)},ll.prototype.unmount=Fc.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Xr(function(){al(null,n,null,null)}),i[Bi]=null}};function ll(n){this._internalRoot=n}ll.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ai();n={blockedOn:null,target:n,priority:i};for(var a=0;a<lr.length&&i!==0&&i<lr[a].priority;a++);lr.splice(a,0,n),a===0&&kf(n)}};function Oc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ul(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Jp(){}function d_(n,i,a,u,d){if(d){if(typeof u=="function"){var m=u;u=function(){var ue=ol(w);m.call(ue)}}var w=Kp(i,u,n,0,null,!1,!1,"",Jp);return n._reactRootContainer=w,n[Bi]=w.current,Sa(n.nodeType===8?n.parentNode:n),Xr(),w}for(;d=n.lastChild;)n.removeChild(d);if(typeof u=="function"){var U=u;u=function(){var ue=ol(H);U.call(ue)}}var H=Ic(n,0,!1,null,null,!1,!1,"",Jp);return n._reactRootContainer=H,n[Bi]=H.current,Sa(n.nodeType===8?n.parentNode:n),Xr(function(){al(i,H,a,u)}),H}function cl(n,i,a,u,d){var m=a._reactRootContainer;if(m){var w=m;if(typeof d=="function"){var U=d;d=function(){var H=ol(w);U.call(H)}}al(i,w,n,d)}else w=d_(a,i,n,d,u);return ol(w)}on=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=tt(i.pendingLanes);a!==0&&(an(i,a|1),Hn(i,Gt()),(Et&6)===0&&(Ls=Gt()+500,pr()))}break;case 13:Xr(function(){var u=Vi(n,1);if(u!==null){var d=Ln();pi(u,n,1,d)}}),Uc(n,1)}},ar=function(n){if(n.tag===13){var i=Vi(n,134217728);if(i!==null){var a=Ln();pi(i,n,134217728,a)}Uc(n,134217728)}},li=function(n){if(n.tag===13){var i=Sr(n),a=Vi(n,i);if(a!==null){var u=Ln();pi(a,n,i,u)}Uc(n,i)}},Ai=function(){return Ke},xt=function(n,i){var a=Ke;try{return Ke=n,i()}finally{Ke=a}},fe=function(n,i,a){switch(i){case"input":if(_n(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var u=a[i];if(u!==n&&u.form===n.form){var d=Ro(u);if(!d)throw Error(t(90));wt(u),_n(u,d)}}}break;case"textarea":W(n,a);break;case"select":i=a.value,i!=null&&tn(n,!!a.multiple,i,!1)}},we=Cc,De=Xr;var f_={usingClientEntryPoint:!1,Events:[Ea,xs,Ro,ce,ve,Cc]},Oa={findFiberByHostInstance:Or,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},h_={bundleType:Oa.bundleType,version:Oa.version,rendererPackageName:Oa.rendererPackageName,rendererConfig:Oa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:L.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ra(n),n===null?null:n.stateNode},findFiberByHostInstance:Oa.findFiberByHostInstance||c_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var dl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!dl.isDisabled&&dl.supportsFiber)try{z=dl.inject(h_),ie=dl}catch{}}return Gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=f_,Gn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Oc(i))throw Error(t(200));return u_(n,i,null,a)},Gn.createRoot=function(n,i){if(!Oc(n))throw Error(t(299));var a=!1,u="",d=Qp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=Ic(n,1,!1,null,null,a,!1,u,d),n[Bi]=i.current,Sa(n.nodeType===8?n.parentNode:n),new Fc(i)},Gn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ra(i),n=n===null?null:n.stateNode,n},Gn.flushSync=function(n){return Xr(n)},Gn.hydrate=function(n,i,a){if(!ul(i))throw Error(t(200));return cl(null,n,i,!0,a)},Gn.hydrateRoot=function(n,i,a){if(!Oc(n))throw Error(t(405));var u=a!=null&&a.hydratedSources||null,d=!1,m="",w=Qp;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),i=Kp(i,null,n,1,a??null,d,!1,m,w),n[Bi]=i.current,Sa(n),u)for(n=0;n<u.length;n++)a=u[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new ll(i)},Gn.render=function(n,i,a){if(!ul(i))throw Error(t(200));return cl(null,n,i,!1,a)},Gn.unmountComponentAtNode=function(n){if(!ul(n))throw Error(t(40));return n._reactRootContainer?(Xr(function(){cl(null,null,n,!1,function(){n._reactRootContainer=null,n[Bi]=null})}),!0):!1},Gn.unstable_batchedUpdates=Cc,Gn.unstable_renderSubtreeIntoContainer=function(n,i,a,u){if(!ul(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return cl(n,i,a,!1,u)},Gn.version="18.3.1-next-f1338f8080-20240426",Gn}var om;function Tg(){if(om)return zc.exports;om=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),zc.exports=M_(),zc.exports}var lm;function E_(){if(lm)return fl;lm=1;var s=Tg();return fl.createRoot=s.createRoot,fl.hydrateRoot=s.hydrateRoot,fl}var w_=E_();const T_=Eg(w_);Tg();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ka(){return Ka=Object.assign?Object.assign.bind():function(s){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(s[r]=t[r])}return s},Ka.apply(null,arguments)}var Nr;(function(s){s.Pop="POP",s.Push="PUSH",s.Replace="REPLACE"})(Nr||(Nr={}));const um="popstate";function A_(s){s===void 0&&(s={});function e(o,l){let{pathname:c="/",search:f="",hash:h=""}=as(o.location.hash.substr(1));return!c.startsWith("/")&&!c.startsWith(".")&&(c="/"+c),Sd("",{pathname:c,search:f,hash:h},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function t(o,l){let c=o.document.querySelector("base"),f="";if(c&&c.getAttribute("href")){let h=o.location.href,p=h.indexOf("#");f=p===-1?h:h.slice(0,p)}return f+"#"+(typeof l=="string"?l:Ag(l))}function r(o,l){gf(o.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(l)+")")}return C_(e,t,r,s)}function sn(s,e){if(s===!1||s===null||typeof s>"u")throw new Error(e)}function gf(s,e){if(!s){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function R_(){return Math.random().toString(36).substr(2,8)}function cm(s,e){return{usr:s.state,key:s.key,idx:e}}function Sd(s,e,t,r){return t===void 0&&(t=null),Ka({pathname:typeof s=="string"?s:s.pathname,search:"",hash:""},typeof e=="string"?as(e):e,{state:t,key:e&&e.key||r||R_()})}function Ag(s){let{pathname:e="/",search:t="",hash:r=""}=s;return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function as(s){let e={};if(s){let t=s.indexOf("#");t>=0&&(e.hash=s.substr(t),s=s.substr(0,t));let r=s.indexOf("?");r>=0&&(e.search=s.substr(r),s=s.substr(0,r)),s&&(e.pathname=s)}return e}function C_(s,e,t,r){r===void 0&&(r={});let{window:o=document.defaultView,v5Compat:l=!1}=r,c=o.history,f=Nr.Pop,h=null,p=g();p==null&&(p=0,c.replaceState(Ka({},c.state,{idx:p}),""));function g(){return(c.state||{idx:null}).idx}function x(){f=Nr.Pop;let _=g(),y=_==null?null:_-p;p=_,h&&h({action:f,location:R.location,delta:y})}function v(_,y){f=Nr.Push;let b=Sd(R.location,_,y);t&&t(b,_),p=g()+1;let P=cm(b,p),L=R.createHref(b);try{c.pushState(P,"",L)}catch(F){if(F instanceof DOMException&&F.name==="DataCloneError")throw F;o.location.assign(L)}l&&h&&h({action:f,location:R.location,delta:1})}function M(_,y){f=Nr.Replace;let b=Sd(R.location,_,y);t&&t(b,_),p=g();let P=cm(b,p),L=R.createHref(b);c.replaceState(P,"",L),l&&h&&h({action:f,location:R.location,delta:0})}function E(_){let y=o.location.origin!=="null"?o.location.origin:o.location.href,b=typeof _=="string"?_:Ag(_);return b=b.replace(/ $/,"%20"),sn(y,"No window.location.(origin|href) available to create URL for href: "+b),new URL(b,y)}let R={get action(){return f},get location(){return s(o,c)},listen(_){if(h)throw new Error("A history only accepts one active listener");return o.addEventListener(um,x),h=_,()=>{o.removeEventListener(um,x),h=null}},createHref(_){return e(o,_)},createURL:E,encodeLocation(_){let y=E(_);return{pathname:y.pathname,search:y.search,hash:y.hash}},push:v,replace:M,go(_){return c.go(_)}};return R}var dm;(function(s){s.data="data",s.deferred="deferred",s.redirect="redirect",s.error="error"})(dm||(dm={}));function b_(s,e,t){return t===void 0&&(t="/"),P_(s,e,t)}function P_(s,e,t,r){let o=typeof e=="string"?as(e):e,l=bg(o.pathname||"/",t);if(l==null)return null;let c=Rg(s);N_(c);let f=null,h=V_(l);for(let p=0;f==null&&p<c.length;++p)f=z_(c[p],h);return f}function Rg(s,e,t,r){e===void 0&&(e=[]),t===void 0&&(t=[]),r===void 0&&(r="");let o=(l,c,f)=>{let h={relativePath:f===void 0?l.path||"":f,caseSensitive:l.caseSensitive===!0,childrenIndex:c,route:l};h.relativePath.startsWith("/")&&(sn(h.relativePath.startsWith(r),'Absolute route path "'+h.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),h.relativePath=h.relativePath.slice(r.length));let p=ts([r,h.relativePath]),g=t.concat(h);l.children&&l.children.length>0&&(sn(l.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+p+'".')),Rg(l.children,e,g,p)),!(l.path==null&&!l.index)&&e.push({path:p,score:k_(p,l.index),routesMeta:g})};return s.forEach((l,c)=>{var f;if(l.path===""||!((f=l.path)!=null&&f.includes("?")))o(l,c);else for(let h of Cg(l.path))o(l,c,h)}),e}function Cg(s){let e=s.split("/");if(e.length===0)return[];let[t,...r]=e,o=t.endsWith("?"),l=t.replace(/\?$/,"");if(r.length===0)return o?[l,""]:[l];let c=Cg(r.join("/")),f=[];return f.push(...c.map(h=>h===""?l:[l,h].join("/"))),o&&f.push(...c),f.map(h=>s.startsWith("/")&&h===""?"/":h)}function N_(s){s.sort((e,t)=>e.score!==t.score?t.score-e.score:B_(e.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}const L_=/^:[\w-]+$/,D_=3,I_=2,U_=1,F_=10,O_=-2,fm=s=>s==="*";function k_(s,e){let t=s.split("/"),r=t.length;return t.some(fm)&&(r+=O_),e&&(r+=I_),t.filter(o=>!fm(o)).reduce((o,l)=>o+(L_.test(l)?D_:l===""?U_:F_),r)}function B_(s,e){return s.length===e.length&&s.slice(0,-1).every((r,o)=>r===e[o])?s[s.length-1]-e[e.length-1]:0}function z_(s,e,t){let{routesMeta:r}=s,o={},l="/",c=[];for(let f=0;f<r.length;++f){let h=r[f],p=f===r.length-1,g=l==="/"?e:e.slice(l.length)||"/",x=H_({path:h.relativePath,caseSensitive:h.caseSensitive,end:p},g),v=h.route;if(!x)return null;Object.assign(o,x.params),c.push({params:o,pathname:ts([l,x.pathname]),pathnameBase:q_(ts([l,x.pathnameBase])),route:v}),x.pathnameBase!=="/"&&(l=ts([l,x.pathnameBase]))}return c}function H_(s,e){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let[t,r]=G_(s.path,s.caseSensitive,s.end),o=e.match(t);if(!o)return null;let l=o[0],c=l.replace(/(.)\/+$/,"$1"),f=o.slice(1);return{params:r.reduce((p,g,x)=>{let{paramName:v,isOptional:M}=g;if(v==="*"){let R=f[x]||"";c=l.slice(0,l.length-R.length).replace(/(.)\/+$/,"$1")}const E=f[x];return M&&!E?p[v]=void 0:p[v]=(E||"").replace(/%2F/g,"/"),p},{}),pathname:l,pathnameBase:c,pattern:s}}function G_(s,e,t){e===void 0&&(e=!1),t===void 0&&(t=!0),gf(s==="*"||!s.endsWith("*")||s.endsWith("/*"),'Route path "'+s+'" will be treated as if it were '+('"'+s.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+s.replace(/\*$/,"/*")+'".'));let r=[],o="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(c,f,h)=>(r.push({paramName:f,isOptional:h!=null}),h?"/?([^\\/]+)?":"/([^\\/]+)"));return s.endsWith("*")?(r.push({paramName:"*"}),o+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?o+="\\/*$":s!==""&&s!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,e?void 0:"i"),r]}function V_(s){try{return s.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return gf(!1,'The URL path "'+s+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),s}}function bg(s,e){if(e==="/")return s;if(!s.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,r=s.charAt(t);return r&&r!=="/"?null:s.slice(t)||"/"}function W_(s,e){e===void 0&&(e="/");let{pathname:t,search:r="",hash:o=""}=typeof s=="string"?as(s):s,l;return t?(t=Lg(t),t.startsWith("/")?l=hm(t.substring(1),"/"):l=hm(t,e)):l=e,{pathname:l,search:j_(r),hash:Y_(o)}}function hm(s,e){let t=e.replace(/\/+$/,"").split("/");return s.split("/").forEach(o=>{o===".."?t.length>1&&t.pop():o!=="."&&t.push(o)}),t.length>1?t.join("/"):"/"}function Vc(s,e,t,r){return"Cannot include a '"+s+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function X_(s){return s.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Pg(s,e){let t=X_(s);return e?t.map((r,o)=>o===t.length-1?r.pathname:r.pathnameBase):t.map(r=>r.pathnameBase)}function Ng(s,e,t,r){r===void 0&&(r=!1);let o;typeof s=="string"?o=as(s):(o=Ka({},s),sn(!o.pathname||!o.pathname.includes("?"),Vc("?","pathname","search",o)),sn(!o.pathname||!o.pathname.includes("#"),Vc("#","pathname","hash",o)),sn(!o.search||!o.search.includes("#"),Vc("#","search","hash",o)));let l=s===""||o.pathname==="",c=l?"/":o.pathname,f;if(c==null)f=t;else{let x=e.length-1;if(!r&&c.startsWith("..")){let v=c.split("/");for(;v[0]==="..";)v.shift(),x-=1;o.pathname=v.join("/")}f=x>=0?e[x]:"/"}let h=W_(o,f),p=c&&c!=="/"&&c.endsWith("/"),g=(l||c===".")&&t.endsWith("/");return!h.pathname.endsWith("/")&&(p||g)&&(h.pathname+="/"),h}const Lg=s=>s.replace(/\/\/+/g,"/"),ts=s=>Lg(s.join("/")),q_=s=>s.replace(/\/+$/,"").replace(/^\/*/,"/"),j_=s=>!s||s==="?"?"":s.startsWith("?")?s:"?"+s,Y_=s=>!s||s==="#"?"":s.startsWith("#")?s:"#"+s;function $_(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}const Dg=["post","put","patch","delete"];new Set(Dg);const K_=["get",...Dg];new Set(K_);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Za(){return Za=Object.assign?Object.assign.bind():function(s){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(s[r]=t[r])}return s},Za.apply(null,arguments)}const vf=Re.createContext(null),Z_=Re.createContext(null),no=Re.createContext(null),nu=Re.createContext(null),os=Re.createContext({outlet:null,matches:[],isDataRoute:!1}),Ig=Re.createContext(null);function io(){return Re.useContext(nu)!=null}function iu(){return io()||sn(!1),Re.useContext(nu).location}function Ug(s){Re.useContext(no).static||Re.useLayoutEffect(s)}function Q_(){let{isDataRoute:s}=Re.useContext(os);return s?dx():J_()}function J_(){io()||sn(!1);let s=Re.useContext(vf),{basename:e,future:t,navigator:r}=Re.useContext(no),{matches:o}=Re.useContext(os),{pathname:l}=iu(),c=JSON.stringify(Pg(o,t.v7_relativeSplatPath)),f=Re.useRef(!1);return Ug(()=>{f.current=!0}),Re.useCallback(function(p,g){if(g===void 0&&(g={}),!f.current)return;if(typeof p=="number"){r.go(p);return}let x=Ng(p,JSON.parse(c),l,g.relative==="path");s==null&&e!=="/"&&(x.pathname=x.pathname==="/"?e:ts([e,x.pathname])),(g.replace?r.replace:r.push)(x,g.state,g)},[e,r,c,l,s])}function ex(s,e){return tx(s,e)}function tx(s,e,t,r){io()||sn(!1);let{navigator:o}=Re.useContext(no),{matches:l}=Re.useContext(os),c=l[l.length-1],f=c?c.params:{};c&&c.pathname;let h=c?c.pathnameBase:"/";c&&c.route;let p=iu(),g;if(e){var x;let _=typeof e=="string"?as(e):e;h==="/"||(x=_.pathname)!=null&&x.startsWith(h)||sn(!1),g=_}else g=p;let v=g.pathname||"/",M=v;if(h!=="/"){let _=h.replace(/^\//,"").split("/");M="/"+v.replace(/^\//,"").split("/").slice(_.length).join("/")}let E=b_(s,{pathname:M}),R=ax(E&&E.map(_=>Object.assign({},_,{params:Object.assign({},f,_.params),pathname:ts([h,o.encodeLocation?o.encodeLocation(_.pathname).pathname:_.pathname]),pathnameBase:_.pathnameBase==="/"?h:ts([h,o.encodeLocation?o.encodeLocation(_.pathnameBase).pathname:_.pathnameBase])})),l,t,r);return e&&R?Re.createElement(nu.Provider,{value:{location:Za({pathname:"/",search:"",hash:"",state:null,key:"default"},g),navigationType:Nr.Pop}},R):R}function nx(){let s=cx(),e=$_(s)?s.status+" "+s.statusText:s instanceof Error?s.message:JSON.stringify(s),t=s instanceof Error?s.stack:null,o={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return Re.createElement(Re.Fragment,null,Re.createElement("h2",null,"Unexpected Application Error!"),Re.createElement("h3",{style:{fontStyle:"italic"}},e),t?Re.createElement("pre",{style:o},t):null,null)}const ix=Re.createElement(nx,null);class rx extends Re.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?Re.createElement(os.Provider,{value:this.props.routeContext},Re.createElement(Ig.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function sx(s){let{routeContext:e,match:t,children:r}=s,o=Re.useContext(vf);return o&&o.static&&o.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(o.staticContext._deepestRenderedBoundaryId=t.route.id),Re.createElement(os.Provider,{value:e},r)}function ax(s,e,t,r){var o;if(e===void 0&&(e=[]),t===void 0&&(t=null),r===void 0&&(r=null),s==null){var l;if(!t)return null;if(t.errors)s=t.matches;else if((l=r)!=null&&l.v7_partialHydration&&e.length===0&&!t.initialized&&t.matches.length>0)s=t.matches;else return null}let c=s,f=(o=t)==null?void 0:o.errors;if(f!=null){let g=c.findIndex(x=>x.route.id&&(f==null?void 0:f[x.route.id])!==void 0);g>=0||sn(!1),c=c.slice(0,Math.min(c.length,g+1))}let h=!1,p=-1;if(t&&r&&r.v7_partialHydration)for(let g=0;g<c.length;g++){let x=c[g];if((x.route.HydrateFallback||x.route.hydrateFallbackElement)&&(p=g),x.route.id){let{loaderData:v,errors:M}=t,E=x.route.loader&&v[x.route.id]===void 0&&(!M||M[x.route.id]===void 0);if(x.route.lazy||E){h=!0,p>=0?c=c.slice(0,p+1):c=[c[0]];break}}}return c.reduceRight((g,x,v)=>{let M,E=!1,R=null,_=null;t&&(M=f&&x.route.id?f[x.route.id]:void 0,R=x.route.errorElement||ix,h&&(p<0&&v===0?(fx("route-fallback"),E=!0,_=null):p===v&&(E=!0,_=x.route.hydrateFallbackElement||null)));let y=e.concat(c.slice(0,v+1)),b=()=>{let P;return M?P=R:E?P=_:x.route.Component?P=Re.createElement(x.route.Component,null):x.route.element?P=x.route.element:P=g,Re.createElement(sx,{match:x,routeContext:{outlet:g,matches:y,isDataRoute:t!=null},children:P})};return t&&(x.route.ErrorBoundary||x.route.errorElement||v===0)?Re.createElement(rx,{location:t.location,revalidation:t.revalidation,component:R,error:M,children:b(),routeContext:{outlet:null,matches:y,isDataRoute:!0}}):b()},null)}var Fg=(function(s){return s.UseBlocker="useBlocker",s.UseRevalidator="useRevalidator",s.UseNavigateStable="useNavigate",s})(Fg||{}),Og=(function(s){return s.UseBlocker="useBlocker",s.UseLoaderData="useLoaderData",s.UseActionData="useActionData",s.UseRouteError="useRouteError",s.UseNavigation="useNavigation",s.UseRouteLoaderData="useRouteLoaderData",s.UseMatches="useMatches",s.UseRevalidator="useRevalidator",s.UseNavigateStable="useNavigate",s.UseRouteId="useRouteId",s})(Og||{});function ox(s){let e=Re.useContext(vf);return e||sn(!1),e}function lx(s){let e=Re.useContext(Z_);return e||sn(!1),e}function ux(s){let e=Re.useContext(os);return e||sn(!1),e}function kg(s){let e=ux(),t=e.matches[e.matches.length-1];return t.route.id||sn(!1),t.route.id}function cx(){var s;let e=Re.useContext(Ig),t=lx(),r=kg();return e!==void 0?e:(s=t.errors)==null?void 0:s[r]}function dx(){let{router:s}=ox(Fg.UseNavigateStable),e=kg(Og.UseNavigateStable),t=Re.useRef(!1);return Ug(()=>{t.current=!0}),Re.useCallback(function(o,l){l===void 0&&(l={}),t.current&&(typeof o=="number"?s.navigate(o):s.navigate(o,Za({fromRouteId:e},l)))},[s,e])}const pm={};function fx(s,e,t){pm[s]||(pm[s]=!0)}function hx(s,e){s==null||s.v7_startTransition,s==null||s.v7_relativeSplatPath}function px(s){let{to:e,replace:t,state:r,relative:o}=s;io()||sn(!1);let{future:l,static:c}=Re.useContext(no),{matches:f}=Re.useContext(os),{pathname:h}=iu(),p=Q_(),g=Ng(e,Pg(f,l.v7_relativeSplatPath),h,o==="path"),x=JSON.stringify(g);return Re.useEffect(()=>p(JSON.parse(x),{replace:t,state:r,relative:o}),[p,x,o,t,r]),null}function yd(s){sn(!1)}function mx(s){let{basename:e="/",children:t=null,location:r,navigationType:o=Nr.Pop,navigator:l,static:c=!1,future:f}=s;io()&&sn(!1);let h=e.replace(/^\/*/,"/"),p=Re.useMemo(()=>({basename:h,navigator:l,static:c,future:Za({v7_relativeSplatPath:!1},f)}),[h,f,l,c]);typeof r=="string"&&(r=as(r));let{pathname:g="/",search:x="",hash:v="",state:M=null,key:E="default"}=r,R=Re.useMemo(()=>{let _=bg(g,h);return _==null?null:{location:{pathname:_,search:x,hash:v,state:M,key:E},navigationType:o}},[h,g,x,v,M,E,o]);return R==null?null:Re.createElement(no.Provider,{value:p},Re.createElement(nu.Provider,{children:t,value:R}))}function gx(s){let{children:e,location:t}=s;return ex(Md(e),t)}new Promise(()=>{});function Md(s,e){e===void 0&&(e=[]);let t=[];return Re.Children.forEach(s,(r,o)=>{if(!Re.isValidElement(r))return;let l=[...e,o];if(r.type===Re.Fragment){t.push.apply(t,Md(r.props.children,l));return}r.type!==yd&&sn(!1),!r.props.index||!r.props.children||sn(!1);let c={id:r.props.id||l.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(c.children=Md(r.props.children,l)),t.push(c)}),t}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */const vx="6";try{window.__reactRouterVersion=vx}catch{}const _x="startTransition",mm=x_[_x];function xx(s){let{basename:e,children:t,future:r,window:o}=s,l=Re.useRef();l.current==null&&(l.current=A_({window:o,v5Compat:!0}));let c=l.current,[f,h]=Re.useState({action:c.action,location:c.location}),{v7_startTransition:p}=r||{},g=Re.useCallback(x=>{p&&mm?mm(()=>h(x)):h(x)},[h,p]);return Re.useLayoutEffect(()=>c.listen(g),[c,g]),Re.useEffect(()=>hx(r),[r]),Re.createElement(mx,{basename:e,children:t,location:f.location,navigationType:f.action,navigator:c,future:r})}var gm;(function(s){s.UseScrollRestoration="useScrollRestoration",s.UseSubmit="useSubmit",s.UseSubmitFetcher="useSubmitFetcher",s.UseFetcher="useFetcher",s.useViewTransitionState="useViewTransitionState"})(gm||(gm={}));var vm;(function(s){s.UseFetcher="useFetcher",s.UseFetchers="useFetchers",s.UseScrollRestoration="useScrollRestoration"})(vm||(vm={}));const Sx=()=>{const{pathname:s}=iu();return Re.useEffect(()=>{window.scrollTo(0,0)},[s]),null};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _f="188",yx=0,_m=1,Mx=2,zl=1,Ex=2,Xa=3,ns=0,Wn=1,Ji=2,js=0,$a=1,xm=2,Sm=3,ym=4,wx=5,qs=100,Tx=101,Ax=102,Rx=103,Cx=104,bx=200,Px=201,Nx=202,Lx=203,Bg=204,zg=205,Dx=206,Ix=207,Ux=208,Fx=209,Ox=210,kx=211,Bx=212,zx=213,Hx=214,Ed=0,wd=1,Td=2,Qa=3,Ad=4,Rd=5,Cd=6,bd=7,Hg=0,Gx=1,Vx=2,nr=0,Gg=1,Vg=2,Wg=3,Xg=4,qg=5,jg=6,Yg=7,$g=300,Dr=301,is=302,Hl=303,Gl=304,Pd=1e3,tr=1001,Nd=1002,Qt=1003,Wc=1004,Mm=1005,Vn=1006,Wx=1007,$s=1008,Zn=1009,Kg=1010,Zg=1011,Ja=1012,xf=1013,Oi=1014,xi=1015,ki=1016,Sf=1017,yf=1018,Ks=1020,Qg=35902,Jg=35899,e0=1021,t0=1022,Ui=1023,rr=1026,er=1027,n0=1028,Mf=1029,rs=1030,Ef=1031,wf=1033,Vl=33776,Wl=33777,Xl=33778,ql=33779,Ld=35840,Dd=35841,Id=35842,Ud=35843,Fd=36196,Od=37492,kd=37496,Bd=37488,zd=37489,Yl=37490,Hd=37491,Gd=37808,Vd=37809,Wd=37810,Xd=37811,qd=37812,jd=37813,Yd=37814,$d=37815,Kd=37816,Zd=37817,Qd=37818,Jd=37819,ef=37820,tf=37821,nf=36492,rf=36494,sf=36495,af=36283,of=36284,$l=36285,lf=36286,Xx=3200,uf=0,qx=1,br="",ai="srgb",Kl="srgb-linear",Zl="linear",Pt="srgb",Xc=7680,jx=519,Yx=512,$x=513,Kx=514,i0=515,Zx=516,Qx=517,r0=518,s0=519,Jx=35044,Em="300 es",Si=2e3,eo=2001;function eS(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ql(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tS(){const s=Ql("canvas");return s.style.display="block",s}const wm={};function Tm(...s){const e="THREE."+s.shift();console.log(e,...s)}function a0(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function lt(...s){s=a0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Rt(...s){s=a0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function yi(...s){const e=s.join(" ");e in wm||(wm[e]=!0,lt(...s))}function nS(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const iS={[Ed]:Ed,[Td]:Cd,[Ad]:Ad,[Qa]:Rd,[wd]:wd,[Cd]:Td,[bd]:bd,[Rd]:Qa};class ls{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qc=Math.PI/180,cf=180/Math.PI;function ro(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(An[s&255]+An[s>>8&255]+An[s>>16&255]+An[s>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[r&255]+An[r>>8&255]+An[r>>16&255]+An[r>>24&255]).toLowerCase()}function vt(s,e,t){return Math.max(e,Math.min(t,s))}function rS(s,e){return(s%e+e)%e}function jc(s,e,t){return(1-t)*s+t*e}function df(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Tf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sS(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function aS(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Df=class Df{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(vt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*o+e.x,this.y=l*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Df.prototype.isVector2=!0;let gt=Df;class Js{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,c,f){let h=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3],v=l[c+0],M=l[c+1],E=l[c+2],R=l[c+3];if(x!==R||h!==v||p!==M||g!==E){let _=h*v+p*M+g*E+x*R;_<0&&(v=-v,M=-M,E=-E,R=-R,_=-_);let y=1-f;if(_<.9995){const b=Math.acos(_),P=Math.sin(b);y=Math.sin(y*b)/P,f=Math.sin(f*b)/P,h=h*y+v*f,p=p*y+M*f,g=g*y+E*f,x=x*y+R*f}else{h=h*y+v*f,p=p*y+M*f,g=g*y+E*f,x=x*y+R*f;const b=1/Math.sqrt(h*h+p*p+g*g+x*x);h*=b,p*=b,g*=b,x*=b}}e[t]=h,e[t+1]=p,e[t+2]=g,e[t+3]=x}static multiplyQuaternionsFlat(e,t,r,o,l,c){const f=r[o],h=r[o+1],p=r[o+2],g=r[o+3],x=l[c],v=l[c+1],M=l[c+2],E=l[c+3];return e[t]=f*E+g*x+h*M-p*v,e[t+1]=h*E+g*v+p*x-f*M,e[t+2]=p*E+g*M+f*v-h*x,e[t+3]=g*E-f*x-h*v-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,c=e._order,f=Math.cos,h=Math.sin,p=f(r/2),g=f(o/2),x=f(l/2),v=h(r/2),M=h(o/2),E=h(l/2);switch(c){case"XYZ":this._x=v*g*x+p*M*E,this._y=p*M*x-v*g*E,this._z=p*g*E+v*M*x,this._w=p*g*x-v*M*E;break;case"YXZ":this._x=v*g*x+p*M*E,this._y=p*M*x-v*g*E,this._z=p*g*E-v*M*x,this._w=p*g*x+v*M*E;break;case"ZXY":this._x=v*g*x-p*M*E,this._y=p*M*x+v*g*E,this._z=p*g*E+v*M*x,this._w=p*g*x-v*M*E;break;case"ZYX":this._x=v*g*x-p*M*E,this._y=p*M*x+v*g*E,this._z=p*g*E-v*M*x,this._w=p*g*x+v*M*E;break;case"YZX":this._x=v*g*x+p*M*E,this._y=p*M*x+v*g*E,this._z=p*g*E-v*M*x,this._w=p*g*x-v*M*E;break;case"XZY":this._x=v*g*x-p*M*E,this._y=p*M*x-v*g*E,this._z=p*g*E+v*M*x,this._w=p*g*x+v*M*E;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],c=t[1],f=t[5],h=t[9],p=t[2],g=t[6],x=t[10],v=r+f+x;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(g-h)*M,this._y=(l-p)*M,this._z=(c-o)*M}else if(r>f&&r>x){const M=2*Math.sqrt(1+r-f-x);this._w=(g-h)/M,this._x=.25*M,this._y=(o+c)/M,this._z=(l+p)/M}else if(f>x){const M=2*Math.sqrt(1+f-r-x);this._w=(l-p)/M,this._x=(o+c)/M,this._y=.25*M,this._z=(h+g)/M}else{const M=2*Math.sqrt(1+x-r-f);this._w=(c-o)/M,this._x=(l+p)/M,this._y=(h+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,c=e._w,f=t._x,h=t._y,p=t._z,g=t._w;return this._x=r*g+c*f+o*p-l*h,this._y=o*g+c*h+l*f-r*p,this._z=l*g+c*p+r*h-o*f,this._w=c*g-r*f-o*h-l*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,c=e._w,f=this.dot(e);f<0&&(r=-r,o=-o,l=-l,c=-c,f=-f);let h=1-t;if(f<.9995){const p=Math.acos(f),g=Math.sin(p);h=Math.sin(h*p)/g,t=Math.sin(t*p)/g,this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this._onChangeCallback()}else this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const If=class If{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Am.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Am.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,c=e.y,f=e.z,h=e.w,p=2*(c*o-f*r),g=2*(f*t-l*o),x=2*(l*r-c*t);return this.x=t+h*p+c*x-f*g,this.y=r+h*g+f*p-l*x,this.z=o+h*x+l*g-c*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,c=t.x,f=t.y,h=t.z;return this.x=o*h-l*f,this.y=l*c-r*h,this.z=r*f-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(vt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};If.prototype.isVector3=!0;let ae=If;const Yc=new ae,Am=new Js,Uf=class Uf{constructor(e,t,r,o,l,c,f,h,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,f,h,p)}set(e,t,r,o,l,c,f,h,p){const g=this.elements;return g[0]=e,g[1]=o,g[2]=f,g[3]=t,g[4]=l,g[5]=h,g[6]=r,g[7]=c,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],f=r[3],h=r[6],p=r[1],g=r[4],x=r[7],v=r[2],M=r[5],E=r[8],R=o[0],_=o[3],y=o[6],b=o[1],P=o[4],L=o[7],F=o[2],N=o[5],S=o[8];return l[0]=c*R+f*b+h*F,l[3]=c*_+f*P+h*N,l[6]=c*y+f*L+h*S,l[1]=p*R+g*b+x*F,l[4]=p*_+g*P+x*N,l[7]=p*y+g*L+x*S,l[2]=v*R+M*b+E*F,l[5]=v*_+M*P+E*N,l[8]=v*y+M*L+E*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],f=e[5],h=e[6],p=e[7],g=e[8];return t*c*g-t*f*p-r*l*g+r*f*h+o*l*p-o*c*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],f=e[5],h=e[6],p=e[7],g=e[8],x=g*c-f*p,v=f*h-g*l,M=p*l-c*h,E=t*x+r*v+o*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/E;return e[0]=x*R,e[1]=(o*p-g*r)*R,e[2]=(f*r-o*c)*R,e[3]=v*R,e[4]=(g*t-o*h)*R,e[5]=(o*l-f*t)*R,e[6]=M*R,e[7]=(r*h-p*t)*R,e[8]=(c*t-r*l)*R,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,c,f){const h=Math.cos(l),p=Math.sin(l);return this.set(r*h,r*p,-r*(h*c+p*f)+c+e,-o*p,o*h,-o*(-p*c+h*f)+f+t,0,0,1),this}scale(e,t){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($c.makeScale(e,t)),this}rotate(e){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($c.makeRotation(-e)),this}translate(e,t){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Uf.prototype.isMatrix3=!0;let ct=Uf;const $c=new ct,Rm=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cm=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oS(){const s={enabled:!0,workingColorSpace:Kl,spaces:{},convert:function(o,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===Pt&&(o.r=ir(o.r),o.g=ir(o.g),o.b=ir(o.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Pt&&(o.r=Ys(o.r),o.g=Ys(o.g),o.b=Ys(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===br?Zl:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,c){return o.copy(this.spaces[c].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Kl]:{primaries:e,whitePoint:r,transfer:Zl,toXYZ:Rm,fromXYZ:Cm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:e,whitePoint:r,transfer:Pt,toXYZ:Rm,fromXYZ:Cm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),s}const St=oS();function ir(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Is;class lS{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Is===void 0&&(Is=Ql("canvas")),Is.width=e.width,Is.height=e.height;const o=Is.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Is}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ql("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=ir(l[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ir(t[r]/255)*255):t[r]=ir(t[r]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uS=0;class Af{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uS++}),this.uuid=ro(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,f=o.length;c<f;c++)o[c].isDataTexture?l.push(Kc(o[c].image)):l.push(Kc(o[c]))}else l=Kc(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Kc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?lS.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}let cS=0;const Zc=new ae;class In extends ls{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,r=tr,o=tr,l=Vn,c=$s,f=Ui,h=Zn,p=In.DEFAULT_ANISOTROPY,g=br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=ro(),this.name="",this.source=new Af(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=p,this.format=f,this.internalFormat=null,this.type=h,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$g)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pd:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case Nd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pd:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case Nd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=$g;In.DEFAULT_ANISOTROPY=1;const Ff=class Ff{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=vt(e.w,-1,1);this.w=2*Math.acos(t);const r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,p=h[0],g=h[4],x=h[8],v=h[1],M=h[5],E=h[9],R=h[2],_=h[6],y=h[10];if(Math.abs(g-v)<.01&&Math.abs(x-R)<.01&&Math.abs(E-_)<.01){if(Math.abs(g+v)<.1&&Math.abs(x+R)<.1&&Math.abs(E+_)<.1&&Math.abs(p+M+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(p+1)/2,L=(M+1)/2,F=(y+1)/2,N=(g+v)/4,S=(x+R)/4,C=(E+_)/4;return P>L&&P>F?P<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(P),o=N/r,l=S/r):L>F?L<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(L),r=N/o,l=C/o):F<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(F),r=S/l,o=C/l),this.set(r,o,l,t),this}let b=Math.sqrt((_-E)*(_-E)+(x-R)*(x-R)+(v-g)*(v-g));return Math.abs(b)<.001&&(b=1),this.x=(_-E)/b,this.y=(x-R)/b,this.z=(v-g)/b,this.w=Math.acos((p+M+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ff.prototype.isVector4=!0;let Ht=Ff;class dS extends ls{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new In({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++){const f=this.textures[l],h=f.images?f.images[0]:f.image;h.width=e,h.height=t,h.depth=r,f.isData3DTexture!==!0&&(f.isArrayTexture=h.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Af(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends dS{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class o0 extends In{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fS extends In{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const tu=class tu{constructor(e,t,r,o,l,c,f,h,p,g,x,v,M,E,R,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,f,h,p,g,x,v,M,E,R,_)}set(e,t,r,o,l,c,f,h,p,g,x,v,M,E,R,_){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=l,y[5]=c,y[9]=f,y[13]=h,y[2]=p,y[6]=g,y[10]=x,y[14]=v,y[3]=M,y[7]=E,y[11]=R,y[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tu().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Us.setFromMatrixColumn(e,0).length(),l=1/Us.setFromMatrixColumn(e,1).length(),c=1/Us.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,c=Math.cos(r),f=Math.sin(r),h=Math.cos(o),p=Math.sin(o),g=Math.cos(l),x=Math.sin(l);if(e.order==="XYZ"){const v=c*g,M=c*x,E=f*g,R=f*x;t[0]=h*g,t[4]=-h*x,t[8]=p,t[1]=M+E*p,t[5]=v-R*p,t[9]=-f*h,t[2]=R-v*p,t[6]=E+M*p,t[10]=c*h}else if(e.order==="YXZ"){const v=h*g,M=h*x,E=p*g,R=p*x;t[0]=v+R*f,t[4]=E*f-M,t[8]=c*p,t[1]=c*x,t[5]=c*g,t[9]=-f,t[2]=M*f-E,t[6]=R+v*f,t[10]=c*h}else if(e.order==="ZXY"){const v=h*g,M=h*x,E=p*g,R=p*x;t[0]=v-R*f,t[4]=-c*x,t[8]=E+M*f,t[1]=M+E*f,t[5]=c*g,t[9]=R-v*f,t[2]=-c*p,t[6]=f,t[10]=c*h}else if(e.order==="ZYX"){const v=c*g,M=c*x,E=f*g,R=f*x;t[0]=h*g,t[4]=E*p-M,t[8]=v*p+R,t[1]=h*x,t[5]=R*p+v,t[9]=M*p-E,t[2]=-p,t[6]=f*h,t[10]=c*h}else if(e.order==="YZX"){const v=c*h,M=c*p,E=f*h,R=f*p;t[0]=h*g,t[4]=R-v*x,t[8]=E*x+M,t[1]=x,t[5]=c*g,t[9]=-f*g,t[2]=-p*g,t[6]=M*x+E,t[10]=v-R*x}else if(e.order==="XZY"){const v=c*h,M=c*p,E=f*h,R=f*p;t[0]=h*g,t[4]=-x,t[8]=p*g,t[1]=v*x+R,t[5]=c*g,t[9]=M*x-E,t[2]=E*x-M,t[6]=f*g,t[10]=R*x+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hS,e,pS)}lookAt(e,t,r){const o=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),wr.crossVectors(r,$n),wr.lengthSq()===0&&(Math.abs(r.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),wr.crossVectors(r,$n)),wr.normalize(),hl.crossVectors($n,wr),o[0]=wr.x,o[4]=hl.x,o[8]=$n.x,o[1]=wr.y,o[5]=hl.y,o[9]=$n.y,o[2]=wr.z,o[6]=hl.z,o[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],f=r[4],h=r[8],p=r[12],g=r[1],x=r[5],v=r[9],M=r[13],E=r[2],R=r[6],_=r[10],y=r[14],b=r[3],P=r[7],L=r[11],F=r[15],N=o[0],S=o[4],C=o[8],Y=o[12],B=o[1],$=o[5],se=o[9],V=o[13],le=o[2],oe=o[6],he=o[10],G=o[14],q=o[3],j=o[7],K=o[11],O=o[15];return l[0]=c*N+f*B+h*le+p*q,l[4]=c*S+f*$+h*oe+p*j,l[8]=c*C+f*se+h*he+p*K,l[12]=c*Y+f*V+h*G+p*O,l[1]=g*N+x*B+v*le+M*q,l[5]=g*S+x*$+v*oe+M*j,l[9]=g*C+x*se+v*he+M*K,l[13]=g*Y+x*V+v*G+M*O,l[2]=E*N+R*B+_*le+y*q,l[6]=E*S+R*$+_*oe+y*j,l[10]=E*C+R*se+_*he+y*K,l[14]=E*Y+R*V+_*G+y*O,l[3]=b*N+P*B+L*le+F*q,l[7]=b*S+P*$+L*oe+F*j,l[11]=b*C+P*se+L*he+F*K,l[15]=b*Y+P*V+L*G+F*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],c=e[1],f=e[5],h=e[9],p=e[13],g=e[2],x=e[6],v=e[10],M=e[14],E=e[3],R=e[7],_=e[11],y=e[15],b=h*M-p*v,P=f*M-p*x,L=f*v-h*x,F=c*M-p*g,N=c*v-h*g,S=c*x-f*g;return t*(R*b-_*P+y*L)-r*(E*b-_*F+y*N)+o*(E*P-R*F+y*S)-l*(E*L-R*N+_*S)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],c=e[5],f=e[9],h=e[2],p=e[6],g=e[10];return t*(c*g-f*p)-r*(l*g-f*h)+o*(l*p-c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],f=e[5],h=e[6],p=e[7],g=e[8],x=e[9],v=e[10],M=e[11],E=e[12],R=e[13],_=e[14],y=e[15],b=t*f-r*c,P=t*h-o*c,L=t*p-l*c,F=r*h-o*f,N=r*p-l*f,S=o*p-l*h,C=g*R-x*E,Y=g*_-v*E,B=g*y-M*E,$=x*_-v*R,se=x*y-M*R,V=v*y-M*_,le=b*V-P*se+L*$+F*B-N*Y+S*C;if(le===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const oe=1/le;return e[0]=(f*V-h*se+p*$)*oe,e[1]=(o*se-r*V-l*$)*oe,e[2]=(R*S-_*N+y*F)*oe,e[3]=(v*N-x*S-M*F)*oe,e[4]=(h*B-c*V-p*Y)*oe,e[5]=(t*V-o*B+l*Y)*oe,e[6]=(_*L-E*S-y*P)*oe,e[7]=(g*S-v*L+M*P)*oe,e[8]=(c*se-f*B+p*C)*oe,e[9]=(r*B-t*se-l*C)*oe,e[10]=(E*N-R*L+y*b)*oe,e[11]=(x*L-g*N-M*b)*oe,e[12]=(f*Y-c*$-h*C)*oe,e[13]=(t*$-r*Y+o*C)*oe,e[14]=(R*P-E*F-_*b)*oe,e[15]=(g*F-x*P+v*b)*oe,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,c=e.x,f=e.y,h=e.z,p=l*c,g=l*f;return this.set(p*c+r,p*f-o*h,p*h+o*f,0,p*f+o*h,g*f+r,g*h-o*c,0,p*h-o*f,g*h+o*c,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,c){return this.set(1,r,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,c=t._y,f=t._z,h=t._w,p=l+l,g=c+c,x=f+f,v=l*p,M=l*g,E=l*x,R=c*g,_=c*x,y=f*x,b=h*p,P=h*g,L=h*x,F=r.x,N=r.y,S=r.z;return o[0]=(1-(R+y))*F,o[1]=(M+L)*F,o[2]=(E-P)*F,o[3]=0,o[4]=(M-L)*N,o[5]=(1-(v+y))*N,o[6]=(_+b)*N,o[7]=0,o[8]=(E+P)*S,o[9]=(_-b)*S,o[10]=(1-(v+R))*S,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let c=Us.set(o[0],o[1],o[2]).length();const f=Us.set(o[4],o[5],o[6]).length(),h=Us.set(o[8],o[9],o[10]).length();l<0&&(c=-c),mi.copy(this);const p=1/c,g=1/f,x=1/h;return mi.elements[0]*=p,mi.elements[1]*=p,mi.elements[2]*=p,mi.elements[4]*=g,mi.elements[5]*=g,mi.elements[6]*=g,mi.elements[8]*=x,mi.elements[9]*=x,mi.elements[10]*=x,t.setFromRotationMatrix(mi),r.x=c,r.y=f,r.z=h,this}makePerspective(e,t,r,o,l,c,f=Si,h=!1){const p=this.elements,g=2*l/(t-e),x=2*l/(r-o),v=(t+e)/(t-e),M=(r+o)/(r-o);let E,R;if(h)E=l/(c-l),R=c*l/(c-l);else if(f===Si)E=-(c+l)/(c-l),R=-2*c*l/(c-l);else if(f===eo)E=-c/(c-l),R=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=x,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=R,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,l,c,f=Si,h=!1){const p=this.elements,g=2/(t-e),x=2/(r-o),v=-(t+e)/(t-e),M=-(r+o)/(r-o);let E,R;if(h)E=1/(c-l),R=c/(c-l);else if(f===Si)E=-2/(c-l),R=-(c+l)/(c-l);else if(f===eo)E=-1/(c-l),R=-l/(c-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=x,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=E,p[14]=R,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};tu.prototype.isMatrix4=!0;let Wt=tu;const Us=new ae,mi=new Wt,hS=new ae(0,0,0),pS=new ae(1,1,1),wr=new ae,hl=new ae,$n=new ae,bm=new Wt,Pm=new Js;class Ir{constructor(e=0,t=0,r=0,o=Ir.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],c=o[4],f=o[8],h=o[1],p=o[5],g=o[9],x=o[2],v=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(f,M),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-x,l),this._z=0);break;case"ZXY":this._x=Math.asin(vt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-x,M),this._z=Math.atan2(-c,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-vt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-c,p));break;case"YZX":this._z=Math.asin(vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-x,l)):(this._x=0,this._y=Math.atan2(f,M));break;case"XZY":this._z=Math.asin(-vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-g,M),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return bm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pm.setFromEuler(this),this.setFromQuaternion(Pm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ir.DEFAULT_ORDER="XYZ";class l0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mS=0;const Nm=new ae,Fs=new Js,ji=new Wt,pl=new ae,Ba=new ae,gS=new ae,vS=new Js,Lm=new ae(1,0,0),Dm=new ae(0,1,0),Im=new ae(0,0,1),Um={type:"added"},_S={type:"removed"},Os={type:"childadded",child:null},Qc={type:"childremoved",child:null};let Jc=!0,ed=!0;class Qn extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mS++}),this.uuid=ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qn.DEFAULT_UP.clone();const e=new ae,t=new Ir,r=new Js,o=new ae(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Wt},normalMatrix:{value:new ct}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Jc,this.matrixWorldAutoUpdate=ed,this.matrixWorldNeedsUpdate=!1,this.layers=new l0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Lm,e)}rotateY(e){return this.rotateOnAxis(Dm,e)}rotateZ(e){return this.rotateOnAxis(Im,e)}translateOnAxis(e,t){return Nm.copy(e).applyQuaternion(this.quaternion),this.position.add(Nm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lm,e)}translateY(e){return this.translateOnAxis(Dm,e)}translateZ(e){return this.translateOnAxis(Im,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?pl.copy(e):pl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Ba,pl,this.up):ji.lookAt(pl,Ba,this.up),this.quaternion.setFromRotationMatrix(ji),o&&(ji.extractRotation(o.matrixWorld),Fs.setFromRotationMatrix(ji),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Um),Os.child=e,this.dispatchEvent(Os),Os.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_S),Qc.child=e,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Um),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,gS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,vS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0,r)}return r}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(f,h){return f[h.uuid]===void 0&&(f[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const h=f.shapes;if(Array.isArray(h))for(let p=0,g=h.length;p<g;p++){const x=h[p];l(e.shapes,x)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let h=0,p=this.material.length;h<p;h++)f.push(l(e.materials,this.material[h]));o.material=f}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const h=this.animations[f];o.animations.push(l(e.animations,h))}}if(t){const f=c(e.geometries),h=c(e.materials),p=c(e.textures),g=c(e.images),x=c(e.shapes),v=c(e.skeletons),M=c(e.animations),E=c(e.nodes);f.length>0&&(r.geometries=f),h.length>0&&(r.materials=h),p.length>0&&(r.textures=p),g.length>0&&(r.images=g),x.length>0&&(r.shapes=x),v.length>0&&(r.skeletons=v),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=o,r;function c(f){const h=[];for(const p in f){const g=f[p];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ed}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ed=e}}Qn.DEFAULT_UP=new ae(0,1,0);class qa extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xS={type:"move"};class td{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,c=null;const f=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){c=!0;for(const R of e.hand.values()){const _=t.getJointPose(R,r),y=this._getHandJoint(p,R);_!==null&&(y.matrix.fromArray(_.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=_.radius),y.visible=_!==null}const g=p.joints["index-finger-tip"],x=p.joints["thumb-tip"],v=g.position.distanceTo(x.position),M=.02,E=.005;p.inputState.pinching&&v>M+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&v<=M-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(xS)))}return f!==null&&(f.visible=o!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new qa;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const u0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},$r={h:0,s:0,l:0};function nd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class _t{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=St.workingColorSpace){return this.r=e,this.g=t,this.b=r,St.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=St.workingColorSpace){if(e=rS(e,1),t=vt(t,0,1),r=vt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=nd(c,l,e+1/3),this.g=nd(c,l,e),this.b=nd(c,l,e-1/3)}return St.colorSpaceToWorking(this,o),this}setStyle(e,t=ai){function r(l){l!==void 0&&parseFloat(l)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],f=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){const r=u0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return St.workingToColorSpace(Rn.copy(this),e),Math.round(vt(Rn.r*255,0,255))*65536+Math.round(vt(Rn.g*255,0,255))*256+Math.round(vt(Rn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Rn.copy(this),t);const r=Rn.r,o=Rn.g,l=Rn.b,c=Math.max(r,o,l),f=Math.min(r,o,l);let h,p;const g=(f+c)/2;if(f===c)h=0,p=0;else{const x=c-f;switch(p=g<=.5?x/(c+f):x/(2-c-f),c){case r:h=(o-l)/x+(o<l?6:0);break;case o:h=(l-r)/x+2;break;case l:h=(r-o)/x+4;break}h/=6}return e.h=h,e.s=p,e.l=g,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=ai){St.workingToColorSpace(Rn.copy(this),e);const t=Rn.r,r=Rn.g,o=Rn.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL($r),gi.s===0&&(gi.h=$r.h),$r.s===0&&($r.h=gi.h);const r=jc(gi.h,$r.h,t),o=jc(gi.s,$r.s,t),l=jc(gi.l,$r.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new _t;_t.NAMES=u0;class SS extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ir,this.environmentIntensity=1,this.environmentRotation=new Ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const vi=new ae,Yi=new ae,id=new ae,$i=new ae,ks=new ae,Bs=new ae,Fm=new ae,rd=new ae,sd=new ae,ad=new ae,od=new Ht,ld=new Ht,ud=new Ht;class Pr{constructor(e=new ae,t=new ae,r=new ae){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),vi.subVectors(e,t),o.cross(vi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){vi.subVectors(o,t),Yi.subVectors(r,t),id.subVectors(e,t);const c=vi.dot(vi),f=vi.dot(Yi),h=vi.dot(id),p=Yi.dot(Yi),g=Yi.dot(id),x=c*p-f*f;if(x===0)return l.set(0,0,0),null;const v=1/x,M=(p*h-f*g)*v,E=(c*g-f*h)*v;return l.set(1-M-E,E,M)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,r,o,l,c,f,h){return this.getBarycoord(e,t,r,o,$i)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,$i.x),h.addScaledVector(c,$i.y),h.addScaledVector(f,$i.z),h)}static getInterpolatedAttribute(e,t,r,o,l,c){return od.setScalar(0),ld.setScalar(0),ud.setScalar(0),od.fromBufferAttribute(e,t),ld.fromBufferAttribute(e,r),ud.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(od,l.x),c.addScaledVector(ld,l.y),c.addScaledVector(ud,l.z),c}static isFrontFacing(e,t,r,o){return vi.subVectors(r,t),Yi.subVectors(e,t),vi.cross(Yi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),vi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Pr.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Pr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let c,f;ks.subVectors(o,r),Bs.subVectors(l,r),rd.subVectors(e,r);const h=ks.dot(rd),p=Bs.dot(rd);if(h<=0&&p<=0)return t.copy(r);sd.subVectors(e,o);const g=ks.dot(sd),x=Bs.dot(sd);if(g>=0&&x<=g)return t.copy(o);const v=h*x-g*p;if(v<=0&&h>=0&&g<=0&&h-g>0)return c=h/(h-g),t.copy(r).addScaledVector(ks,c);ad.subVectors(e,l);const M=ks.dot(ad),E=Bs.dot(ad);if(E>=0&&M<=E)return t.copy(l);const R=M*p-h*E;if(R<=0&&p>=0&&E<=0)return f=p/(p-E),t.copy(r).addScaledVector(Bs,f);const _=g*E-M*x;if(_<=0&&x-g>=0&&M-E>=0)return Fm.subVectors(l,o),f=(x-g)/(x-g+(M-E)),t.copy(o).addScaledVector(Fm,f);const y=1/(_+R+v);return c=R*y,f=v*y,t.copy(r).addScaledVector(ks,c).addScaledVector(Bs,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class so{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,f=l.count;c<f;c++)e.isMesh===!0?e.getVertexPosition(c,_i):_i.fromBufferAttribute(l,c),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ml.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ml.copy(r.boundingBox)),ml.applyMatrix4(e.matrixWorld),this.union(ml)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(za),gl.subVectors(this.max,za),zs.subVectors(e.a,za),Hs.subVectors(e.b,za),Gs.subVectors(e.c,za),!cd(yS,zs,Hs,Gs,gl)))return!1;Tr.subVectors(Hs,zs),Ar.subVectors(Gs,Hs),Kr.subVectors(zs,Gs);let t=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-Kr.z,Kr.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,Kr.z,0,-Kr.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-Kr.y,Kr.x,0];return cd(t,zs,Hs,Gs,gl)?(vl.crossVectors(Tr,Ar),t=[vl.x,vl.y,vl.z],cd(t,zs,Hs,Gs,gl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ki=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],_i=new ae,ml=new so,zs=new ae,Hs=new ae,Gs=new ae,Tr=new ae,Ar=new ae,Kr=new ae,za=new ae,gl=new ae,vl=new ae,Zr=new ae,yS=[1,0,0,0,1,0,0,0,1];function cd(s,e,t,r,o){for(let l=0,c=s.length-3;l<=c;l+=3){Zr.fromArray(s,l);const f=o.x*Math.abs(Zr.x)+o.y*Math.abs(Zr.y)+o.z*Math.abs(Zr.z),h=e.dot(Zr),p=t.dot(Zr),g=r.dot(Zr);if(Math.max(-Math.max(h,p,g),Math.min(h,p,g))>f)return!1}return!0}const rn=new ae,_l=new gt;let MS=0;class Lr extends ls{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:MS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Jx,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=e!==void 0?Tf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sS(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):aS(e,this.array)}}class c0 extends Lr{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class d0 extends Lr{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Un extends Lr{constructor(e,t,r){super(new Float32Array(e),t,r)}}const ES=new so,Ha=new ae,dd=new ae;class ru{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):ES.setFromPoints(e).getCenter(r);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);const t=Ha.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Ha,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(dd)),this.expandByPoint(Ha.copy(e.center).sub(dd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let wS=0;const si=new Wt,fd=new Qn,Vs=new ae,Kn=new so,Ga=new so,Ni=new ae,xl=new ae,Sl=new ae;class Mi extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wS++}),this.uuid=ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eS(e)?d0:c0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ct().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,r){return si.makeTranslation(e,t,r),this.applyMatrix4(si),this}scale(e,t,r){return si.makeScale(e,t,r),this.applyMatrix4(si),this}lookAt(e){return fd.lookAt(e),fd.updateMatrix(),this.applyMatrix4(fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Un(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new so);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Kn.setFromBufferAttribute(l),this.morphTargetsRelative?(xl.addVectors(this.boundingBox.min,Kn.min),Sl.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(xl),this.boundingBox.expandByPoint(Sl)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ru);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){const r=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const f=t[l];Ga.setFromBufferAttribute(f),this.morphTargetsRelative?(xl.addVectors(Kn.min,Ga.min),Sl.addVectors(Kn.max,Ga.max),Kn.expandByPoint(xl),Kn.expandByPoint(Sl)):(Kn.expandByPoint(Ga.min),Kn.expandByPoint(Ga.max))}Kn.getCenter(r);let o=0;for(let l=0,c=e.count;l<c;l++)Ni.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(Ni));if(t)for(let l=0,c=t.length;l<c;l++){const f=t[l],h=this.morphTargetsRelative;for(let p=0,g=f.count;p<g;p++)Ni.fromBufferAttribute(f,p),h&&(Vs.fromBufferAttribute(e,p),Ni.add(Vs)),o=Math.max(o,r.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==r.count)&&(c=new Lr(new Float32Array(4*r.count),4),this.setAttribute("tangent",c));const f=[],h=[],p=new Uint8Array(r.count);for(let Y=0;Y<r.count;Y++)f[Y]=new ae,h[Y]=new ae;const g=new ae,x=new ae,v=new ae,M=new gt,E=new gt,R=new gt,_=new ae,y=new ae;function b(Y,B,$){p[Y]=p[B]=p[$]=1,g.fromBufferAttribute(r,Y),x.fromBufferAttribute(r,B),v.fromBufferAttribute(r,$),M.fromBufferAttribute(l,Y),E.fromBufferAttribute(l,B),R.fromBufferAttribute(l,$),x.sub(g),v.sub(g),E.sub(M),R.sub(M);const se=1/(E.x*R.y-R.x*E.y);isFinite(se)&&(_.copy(x).multiplyScalar(R.y).addScaledVector(v,-E.y).multiplyScalar(se),y.copy(v).multiplyScalar(E.x).addScaledVector(x,-R.x).multiplyScalar(se),f[Y].add(_),f[B].add(_),f[$].add(_),h[Y].add(y),h[B].add(y),h[$].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let Y=0,B=P.length;Y<B;++Y){const $=P[Y],se=$.start,V=$.count;for(let le=se,oe=Math.min(e.count,se+V);le<oe;le+=3)b(e.getX(le+0),e.getX(le+1),e.getX(le+2))}const L=new ae,F=new ae,N=new ae,S=new ae;function C(Y){N.fromBufferAttribute(o,Y),S.copy(N);const B=f[Y];L.copy(B),L.sub(N.multiplyScalar(N.dot(B))).normalize(),L.lengthSq()===0&&(Math.abs(S.x)<.9?L.set(1,0,0):L.set(0,1,0),L.crossVectors(S,L).normalize()),F.crossVectors(S,B);const se=F.dot(h[Y])<0?-1:1;c.setXYZW(Y,L.x,L.y,L.z,se)}for(let Y=0,B=r.count;Y<B;++Y)p[Y]&&C(Y);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Lr(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,M=r.count;v<M;v++)r.setXYZ(v,0,0,0);const o=new ae,l=new ae,c=new ae,f=new ae,h=new ae,p=new ae,g=new ae,x=new ae;if(e)for(let v=0,M=e.count;v<M;v+=3){const E=e.getX(v+0),R=e.getX(v+1),_=e.getX(v+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,R),c.fromBufferAttribute(t,_),g.subVectors(c,l),x.subVectors(o,l),g.cross(x),f.fromBufferAttribute(r,E),h.fromBufferAttribute(r,R),p.fromBufferAttribute(r,_),f.add(g),h.add(g),p.add(g),r.setXYZ(E,f.x,f.y,f.z),r.setXYZ(R,h.x,h.y,h.z),r.setXYZ(_,p.x,p.y,p.z)}else for(let v=0,M=t.count;v<M;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),c.fromBufferAttribute(t,v+2),g.subVectors(c,l),x.subVectors(o,l),g.cross(x),r.setXYZ(v+0,g.x,g.y,g.z),r.setXYZ(v+1,g.x,g.y,g.z),r.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(f,h){const p=f.array,g=f.itemSize,x=f.normalized,v=new p.constructor(h.length*g);let M=0,E=0;for(let R=0,_=h.length;R<_;R++){f.isInterleavedBufferAttribute?M=h[R]*f.data.stride+f.offset:M=h[R]*g;for(let y=0;y<g;y++)v[E++]=p[M++]}return new Lr(v,g,x)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mi,r=this.index.array,o=this.attributes;for(const f in o){const h=o[f],p=e(h,r);t.setAttribute(f,p)}const l=this.morphAttributes;for(const f in l){const h=[],p=l[f];for(let g=0,x=p.length;g<x;g++){const v=p[g],M=e(v,r);h.push(M)}t.morphAttributes[f]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let f=0,h=c.length;f<h;f++){const p=c[f];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const p=r[h];e.data.attributes[h]=p.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],g=[];for(let x=0,v=p.length;x<v;x++){const M=p[x];g.push(M.toJSON(e.data))}g.length>0&&(o[h]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(t))}const l=e.morphAttributes;for(const p in l){const g=[],x=l[p];for(let v=0,M=x.length;v<M;v++)g.push(x[v].clone(t));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let p=0,g=c.length;p<g;p++){const x=c[p];this.addGroup(x.start,x.count,x.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hd=new ae,TS=new ae,AS=new ct;class Cr{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=hd.subVectors(r,t).cross(TS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(hd),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(o,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||AS.getNormalMatrix(e),o=this.coplanarPoint(hd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let RS=0;class ea extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:RS++}),this.uuid=ro(),this.name="",this.type="Material",this.blending=$a,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bg,this.blendDst=zg,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xc,this.stencilZFail=Xc,this.stencilZPass=Xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const c=[];for(const f in l){const h=l[f];delete h.metadata,c.push(h)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Cr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new gt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zi=new ae,pd=new ae,yl=new ae,Ml=new ae;class f0{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){pd.copy(e).add(t).multiplyScalar(.5),yl.copy(t).sub(e).normalize(),Ml.copy(this.origin).sub(pd);const l=e.distanceTo(t)*.5,c=-this.direction.dot(yl),f=Ml.dot(this.direction),h=-Ml.dot(yl),p=Ml.lengthSq(),g=Math.abs(1-c*c);let x,v,M,E;if(g>0)if(x=c*h-f,v=c*f-h,E=l*g,x>=0)if(v>=-E)if(v<=E){const R=1/g;x*=R,v*=R,M=x*(x+c*v+2*f)+v*(c*x+v+2*h)+p}else v=l,x=Math.max(0,-(c*v+f)),M=-x*x+v*(v+2*h)+p;else v=-l,x=Math.max(0,-(c*v+f)),M=-x*x+v*(v+2*h)+p;else v<=-E?(x=Math.max(0,-(-c*l+f)),v=x>0?-l:Math.min(Math.max(-l,-h),l),M=-x*x+v*(v+2*h)+p):v<=E?(x=0,v=Math.min(Math.max(-l,-h),l),M=v*(v+2*h)+p):(x=Math.max(0,-(c*l+f)),v=x>0?l:Math.min(Math.max(-l,-h),l),M=-x*x+v*(v+2*h)+p);else v=c>0?-l:l,x=Math.max(0,-(c*v+f)),M=-x*x+v*(v+2*h)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,x),o&&o.copy(pd).addScaledVector(yl,v),M}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);const r=Zi.dot(this.direction),o=Zi.dot(Zi)-r*r,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),f=r-c,h=r+c;return h<0?null:f<0?this.at(h,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,c,f,h;const p=1/this.direction.x,g=1/this.direction.y,x=1/this.direction.z,v=this.origin;return p>=0?(r=(e.min.x-v.x)*p,o=(e.max.x-v.x)*p):(r=(e.max.x-v.x)*p,o=(e.min.x-v.x)*p),g>=0?(l=(e.min.y-v.y)*g,c=(e.max.y-v.y)*g):(l=(e.max.y-v.y)*g,c=(e.min.y-v.y)*g),r>c||l>o||((l>r||isNaN(r))&&(r=l),(c<o||isNaN(o))&&(o=c),x>=0?(f=(e.min.z-v.z)*x,h=(e.max.z-v.z)*x):(f=(e.max.z-v.z)*x,h=(e.min.z-v.z)*x),r>h||f>o)||((f>r||r!==r)&&(r=f),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,r,o,l){const c=this.origin,f=this.direction,h=f.x,p=f.y,g=f.z,x=e.x-c.x,v=e.y-c.y,M=e.z-c.z,E=t.x-c.x,R=t.y-c.y,_=t.z-c.z,y=r.x-c.x,b=r.y-c.y,P=r.z-c.z,L=Math.abs(h),F=Math.abs(p),N=Math.abs(g);let S,C,Y,B,$,se,V,le,oe,he,G,q;if(L>=F&&L>=N?(Y=h,se=x,oe=E,q=y,h>=0?(S=p,C=g,B=v,$=M,V=R,le=_,he=b,G=P):(S=g,C=p,B=M,$=v,V=_,le=R,he=P,G=b)):F>=N?(Y=p,se=v,oe=R,q=b,p>=0?(S=g,C=h,B=M,$=x,V=_,le=E,he=P,G=y):(S=h,C=g,B=x,$=M,V=E,le=_,he=y,G=P)):(Y=g,se=M,oe=_,q=P,g>=0?(S=h,C=p,B=x,$=v,V=E,le=R,he=y,G=b):(S=p,C=h,B=v,$=x,V=R,le=E,he=b,G=y)),Y===0)return null;const j=S/Y,K=C/Y,O=1/Y,Q=B-j*se,ke=$-K*se,ne=V-j*oe,ge=le-K*oe,Me=he-j*q,Ue=G-K*q,_e=Me*ge-Ue*ne,Ge=Q*Ue-ke*Me,yt=ne*ke-ge*Q;if(o){if(_e<0||Ge<0||yt<0)return null}else if((_e<0||Ge<0||yt<0)&&(_e>0||Ge>0||yt>0))return null;const et=_e+Ge+yt;if(et===0)return null;const wt=O*(_e*se+Ge*oe+yt*q);return(et>0?wt<0:wt>0)?null:this.at(wt/et,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class CS extends ea{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.combine=Hg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Om=new Wt,Qr=new f0,El=new ru,km=new ae,wl=new ae,Tl=new ae,Al=new ae,Bm=new ae,zm=new ae,Hm=new ae,Rl=new gt,Cl=new gt,bl=new gt,md=new Ht,Pl=new Ht,Gm=new ae,Nl=new ae;class sr extends Qn{constructor(e=new Mi,t=new CS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){const o=this.geometry,l=o.attributes[e],c=o.morphAttributes[e],f=o.morphTargetsRelative;r.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(c&&h){Pl.setScalar(0);for(let p=0,g=c.length;p<g;p++){const x=h[p];x!==0&&(md.fromBufferAttribute(c[p],t),f?Pl.addScaledVector(md,x):Pl.addScaledVector(md.sub(r),x))}r.add(Pl)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),El.copy(r.boundingSphere),El.applyMatrix4(l),Qr.copy(e.ray).recast(e.near),!(El.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(El,km)===null||Qr.origin.distanceToSquared(km)>(e.far-e.near)**2))&&(Om.copy(l).invert(),Qr.copy(e.ray).applyMatrix4(Om),!(r.boundingBox!==null&&Qr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,r){let o;const l=this.geometry,c=this.material,f=l.index,h=l.attributes.position,p=l.attributes.uv,g=l.attributes.uv1,x=l.attributes.normal,v=l.groups,M=l.drawRange;if(f!==null)if(Array.isArray(c))for(let E=0,R=v.length;E<R;E++){const _=v[E],y=c[_.materialIndex],b=Math.max(_.start,M.start),P=Math.min(f.count,Math.min(_.start+_.count,M.start+M.count));for(let L=b,F=P;L<F;L+=3){const N=f.getX(L),S=f.getX(L+1),C=f.getX(L+2);o=Ll(this,y,e,r,p,g,x,N,S,C),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),R=Math.min(f.count,M.start+M.count);for(let _=E,y=R;_<y;_+=3){const b=f.getX(_),P=f.getX(_+1),L=f.getX(_+2);o=Ll(this,c,e,r,p,g,x,b,P,L),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(c))for(let E=0,R=v.length;E<R;E++){const _=v[E],y=c[_.materialIndex],b=Math.max(_.start,M.start),P=Math.min(h.count,Math.min(_.start+_.count,M.start+M.count));for(let L=b,F=P;L<F;L+=3){const N=L,S=L+1,C=L+2;o=Ll(this,y,e,r,p,g,x,N,S,C),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),R=Math.min(h.count,M.start+M.count);for(let _=E,y=R;_<y;_+=3){const b=_,P=_+1,L=_+2;o=Ll(this,c,e,r,p,g,x,b,P,L),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}}}function bS(s,e,t,r,o,l,c,f){let h;if(e.side===Wn?h=r.intersectTriangle(c,l,o,!0,f):h=r.intersectTriangle(o,l,c,e.side===ns,f),h===null)return null;Nl.copy(f),Nl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Nl);return p<t.near||p>t.far?null:{distance:p,point:Nl.clone(),object:s}}function Ll(s,e,t,r,o,l,c,f,h,p){s.getVertexAttribute("position",f,wl),s.getVertexAttribute("position",h,Tl),s.getVertexAttribute("position",p,Al);const g=bS(s,e,t,r,wl,Tl,Al,Gm);if(g){const x=new ae;Pr.getBarycoord(Gm,wl,Tl,Al,x),o&&(s.getVertexAttribute("uv",f,Rl),s.getVertexAttribute("uv",h,Cl),s.getVertexAttribute("uv",p,bl),g.uv=new gt().addScaledVector(Rl,x.x).addScaledVector(Cl,x.y).addScaledVector(bl,x.z)),l&&(s.getVertexAttribute("uv1",f,Rl),s.getVertexAttribute("uv1",h,Cl),s.getVertexAttribute("uv1",p,bl),g.uv1=new gt().addScaledVector(Rl,x.x).addScaledVector(Cl,x.y).addScaledVector(bl,x.z)),c&&(s.getVertexAttribute("normal",f,Bm),s.getVertexAttribute("normal",h,zm),s.getVertexAttribute("normal",p,Hm),g.normal=new ae().addScaledVector(Bm,x.x).addScaledVector(zm,x.y).addScaledVector(Hm,x.z),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const v={a:f,b:h,c:p,normal:new ae,materialIndex:0};Pr.getNormal(wl,Tl,Al,v.normal),g.face=v,g.barycoord=x}return g}class PS extends In{constructor(e=null,t=1,r=1,o,l,c,f,h,p=Qt,g=Qt,x,v){super(null,c,f,h,p,g,o,l,x,v),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jr=new ru,NS=new gt(.5,.5),Dl=new ae;class to{constructor(e=new Cr,t=new Cr,r=new Cr,o=new Cr,l=new Cr,c=new Cr){this.planes=[e,t,r,o,l,c]}set(e,t,r,o,l,c){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(o),f[4].copy(l),f[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Si,r=!1){const o=this.planes,l=e.elements,c=l[0],f=l[1],h=l[2],p=l[3],g=l[4],x=l[5],v=l[6],M=l[7],E=l[8],R=l[9],_=l[10],y=l[11],b=l[12],P=l[13],L=l[14],F=l[15];if(o[0].setComponents(p-c,M-g,y-E,F-b).normalize(),o[1].setComponents(p+c,M+g,y+E,F+b).normalize(),o[2].setComponents(p+f,M+x,y+R,F+P).normalize(),o[3].setComponents(p-f,M-x,y-R,F-P).normalize(),r)o[4].setComponents(h,v,_,L).normalize(),o[5].setComponents(p-h,M-v,y-_,F-L).normalize();else if(o[4].setComponents(p-h,M-v,y-_,F-L).normalize(),t===Si)o[5].setComponents(p+h,M+v,y+_,F+L).normalize();else if(t===eo)o[5].setComponents(h,v,_,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){Jr.center.set(0,0,0);const t=NS.distanceTo(e.center);return Jr.radius=.7071067811865476+t,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Dl.x=o.normal.x>0?e.max.x:e.min.x,Dl.y=o.normal.y>0?e.max.y:e.min.y,Dl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Vm=new Wt;class Rf{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];Vm.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new to),r[o].setFromProjectionMatrix(Vm,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new to),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Rf().copy(this)}}class h0 extends ea{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Wm=new Wt,ff=new f0,Il=new ru,Ul=new ae;class LS extends Qn{constructor(e=new Mi,t=new h0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Il.copy(r.boundingSphere),Il.applyMatrix4(o),Il.radius+=l,e.ray.intersectsSphere(Il)===!1)return;Wm.copy(o).invert(),ff.copy(e.ray).applyMatrix4(Wm);const f=l/o.getMaxScaleOnAxis(),h=f*f,p=r.index,x=r.attributes.position;if(p!==null){const v=Math.max(0,c.start),M=Math.min(p.count,c.start+c.count);for(let E=v,R=M;E<R;E++){const _=p.getX(E);Ul.fromBufferAttribute(x,_),Xm(Ul,_,h,o,e,t,this)}}else{const v=Math.max(0,c.start),M=Math.min(x.count,c.start+c.count);for(let E=v,R=M;E<R;E++)Ul.fromBufferAttribute(x,E),Xm(Ul,E,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function Xm(s,e,t,r,o,l,c){const f=ff.distanceSqToPoint(s);if(f<t){const h=new ae;ff.closestPointToPoint(s,h),h.applyMatrix4(r);const p=o.ray.origin.distanceTo(h);if(p<o.near||p>o.far)return;l.push({distance:p,distanceToRay:Math.sqrt(f),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class p0 extends In{constructor(e=[],t=Dr,r,o,l,c,f,h,p,g){super(e,t,r,o,l,c,f,h,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zs extends In{constructor(e,t,r=Oi,o,l,c,f=Qt,h=Qt,p,g=rr,x=1){if(g!==rr&&g!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:t,depth:x};super(v,o,l,c,f,h,g,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Af(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class m0 extends Zs{constructor(e,t=Oi,r=Dr,o,l,c=Qt,f=Qt,h,p=rr){const g={width:e,height:e,depth:1},x=[g,g,g,g,g,g];super(e,e,t,r,o,l,c,f,h,p),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class g0 extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ao extends Mi{constructor(e=1,t=1,r=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:c};const f=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const h=[],p=[],g=[],x=[];let v=0,M=0;E("z","y","x",-1,-1,r,t,e,c,l,0),E("z","y","x",1,-1,r,t,-e,c,l,1),E("x","z","y",1,1,e,r,t,o,c,2),E("x","z","y",1,-1,e,r,-t,o,c,3),E("x","y","z",1,-1,e,t,r,o,l,4),E("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new Un(p,3)),this.setAttribute("normal",new Un(g,3)),this.setAttribute("uv",new Un(x,2));function E(R,_,y,b,P,L,F,N,S,C,Y){const B=L/S,$=F/C,se=L/2,V=F/2,le=N/2,oe=S+1,he=C+1;let G=0,q=0;const j=new ae;for(let K=0;K<he;K++){const O=K*$-V;for(let Q=0;Q<oe;Q++){const ke=Q*B-se;j[R]=ke*b,j[_]=O*P,j[y]=le,p.push(j.x,j.y,j.z),j[R]=0,j[_]=0,j[y]=N>0?1:-1,g.push(j.x,j.y,j.z),x.push(Q/S),x.push(1-K/C),G+=1}}for(let K=0;K<C;K++)for(let O=0;O<S;O++){const Q=v+O+oe*K,ke=v+O+oe*(K+1),ne=v+(O+1)+oe*(K+1),ge=v+(O+1)+oe*K;h.push(Q,ke,ge),h.push(ke,ne,ge),q+=6}f.addGroup(M,q,Y),M+=q,v+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ao(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class su extends Mi{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,c=t/2,f=Math.floor(r),h=Math.floor(o),p=f+1,g=h+1,x=e/f,v=t/h,M=[],E=[],R=[],_=[];for(let y=0;y<g;y++){const b=y*v-c;for(let P=0;P<p;P++){const L=P*x-l;E.push(L,-b,0),R.push(0,0,1),_.push(P/f),_.push(1-y/h)}}for(let y=0;y<h;y++)for(let b=0;b<f;b++){const P=b+p*y,L=b+p*(y+1),F=b+1+p*(y+1),N=b+1+p*y;M.push(P,L,N),M.push(L,F,N)}this.setIndex(M),this.setAttribute("position",new Un(E,3)),this.setAttribute("normal",new Un(R,3)),this.setAttribute("uv",new Un(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new su(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cf extends Mi{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,c=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:c,thetaLength:f},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(c+f,Math.PI);let p=0;const g=[],x=new ae,v=new ae,M=[],E=[],R=[],_=[];for(let y=0;y<=r;y++){const b=[],P=y/r,L=c+P*f,F=e*Math.cos(L),N=Math.sqrt(e*e-F*F);let S=0;y===0&&c===0?S=.5/t:y===r&&h===Math.PI&&(S=-.5/t);for(let C=0;C<=t;C++){const Y=C/t,B=o+Y*l;x.x=-N*Math.cos(B),x.y=F,x.z=N*Math.sin(B),E.push(x.x,x.y,x.z),v.copy(x).normalize(),R.push(v.x,v.y,v.z),_.push(Y+S,1-P),b.push(p++)}g.push(b)}for(let y=0;y<r;y++)for(let b=0;b<t;b++){const P=g[y][b+1],L=g[y][b],F=g[y+1][b],N=g[y+1][b+1];(y!==0||c>0)&&M.push(P,L,N),(y!==r-1||h<Math.PI)&&M.push(L,F,N)}this.setIndex(M),this.setAttribute("position",new Un(E,3)),this.setAttribute("normal",new Un(R,3)),this.setAttribute("uv",new Un(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class bf extends Mi{constructor(e=1,t=.4,r=64,o=8,l=2,c=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:r,radialSegments:o,p:l,q:c},r=Math.floor(r),o=Math.floor(o);const f=[],h=[],p=[],g=[],x=new ae,v=new ae,M=new ae,E=new ae,R=new ae,_=new ae,y=new ae;for(let P=0;P<=r;++P){const L=P/r*l*Math.PI*2;b(L,l,c,e,M),b(L+.01,l,c,e,E),_.subVectors(E,M),y.addVectors(E,M),R.crossVectors(_,y),y.crossVectors(R,_),R.normalize(),y.normalize();for(let F=0;F<=o;++F){const N=F/o*Math.PI*2,S=-t*Math.cos(N),C=t*Math.sin(N);x.x=M.x+(S*y.x+C*R.x),x.y=M.y+(S*y.y+C*R.y),x.z=M.z+(S*y.z+C*R.z),h.push(x.x,x.y,x.z),v.subVectors(x,M).normalize(),p.push(v.x,v.y,v.z),g.push(P/r),g.push(F/o)}}for(let P=1;P<=r;P++)for(let L=1;L<=o;L++){const F=(o+1)*(P-1)+(L-1),N=(o+1)*P+(L-1),S=(o+1)*P+L,C=(o+1)*(P-1)+L;f.push(F,N,C),f.push(N,S,C)}this.setIndex(f),this.setAttribute("position",new Un(h,3)),this.setAttribute("normal",new Un(p,3)),this.setAttribute("uv",new Un(g,2));function b(P,L,F,N,S){const C=Math.cos(P),Y=Math.sin(P),B=F/L*P,$=Math.cos(B);S.x=N*(2+$)*.5*C,S.y=N*(2+$)*Y*.5,S.z=N*Math.sin(B)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bf(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}function Qs(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(qm(o))o.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(qm(o[0])){const l=[];for(let c=0,f=o.length;c<f;c++)l[c]=o[c].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function Dn(s){const e={};for(let t=0;t<s.length;t++){const r=Qs(s[t]);for(const o in r)e[o]=r[o]}return e}function qm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function DS(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function v0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const IS={clone:Qs,merge:Dn};var US=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,FS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ss extends ea{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=US,this.fragmentShader=FS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=DS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new _t().setHex(o.value);break;case"v2":this.uniforms[r].value=new gt().fromArray(o.value);break;case"v3":this.uniforms[r].value=new ae().fromArray(o.value);break;case"v4":this.uniforms[r].value=new Ht().fromArray(o.value);break;case"m3":this.uniforms[r].value=new ct().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Wt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class OS extends ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class kS extends ea{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uf,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jm extends kS{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class BS extends ea{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zS extends ea{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Pf extends Qn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const gd=new Wt,Ym=new ae,$m=new ae;class _0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ym.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ym),$m.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($m),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){gd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(gd,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,c=o?o.z/l.x:1,f=o?o.w/l.y:1,h=o?o.x/l.x:0,p=o?o.y/l.y:0;e.coordinateSystem===eo||e.reversedDepth?t.set(.5*c,0,0,.5*c+h,0,.5*f,0,.5*f+p,0,0,1,0,0,0,0,1):t.set(.5*c,0,0,.5*c+h,0,.5*f,0,.5*f+p,0,0,.5,.5,0,0,0,1),t.multiply(gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Fl=new ae,Ol=new Js,Li=new ae;class x0 extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fl,Ol,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){const o=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(Fl,Ol,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,Li.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const Rr=new ae,Km=new gt,Zm=new gt;class oi extends x0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=cf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cf*2*Math.atan(Math.tan(qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,Km,Zm),t.subVectors(Zm,Km)}setViewOffset(e,t,r,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qc*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,p=c.fullHeight;l+=c.offsetX*o/h,t-=c.offsetY*r/p,o*=c.width/h,r*=c.height/p}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class HS extends _0{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0}}class Qm extends Pf{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new HS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class S0 extends x0{constructor(e=-1,t=1,r=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,c=r+e,f=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,c=l+p*this.view.width,f-=g*this.view.offsetY,h=f-g*this.view.height}this.projectionMatrix.makeOrthographic(l,c,f,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class GS extends _0{constructor(){super(new S0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class VS extends Pf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qn.DEFAULT_UP),this.updateMatrix(),this.target=new Qn,this.shadow=new GS}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class WS extends Pf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ws=-90,Xs=1;class Nf extends Qn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new oi(Ws,Xs,e,t);o.layers=this.layers,this.add(o);const l=new oi(Ws,Xs,e,t);l.layers=this.layers,this.add(l);const c=new oi(Ws,Xs,e,t);c.layers=this.layers,this.add(c);const f=new oi(Ws,Xs,e,t);f.layers=this.layers,this.add(f);const h=new oi(Ws,Xs,e,t);h.layers=this.layers,this.add(h);const p=new oi(Ws,Xs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,c,f,h]=t;for(const p of t)this.remove(p);if(e===Si)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===eo)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,f,h,p,g]=this.children,x=e.getRenderTarget(),v=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,2,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,3,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(r,4,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.mipmapsAutoUpdate=R,e.setRenderTarget(r,5,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(x,v,M),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class XS extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class qS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,lt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Jm(s,e,t,r){const o=jS(r);switch(t){case e0:return s*e;case n0:return s*e/o.components*o.byteLength;case Mf:return s*e/o.components*o.byteLength;case rs:return s*e*2/o.components*o.byteLength;case Ef:return s*e*2/o.components*o.byteLength;case t0:return s*e*3/o.components*o.byteLength;case Ui:return s*e*4/o.components*o.byteLength;case wf:return s*e*4/o.components*o.byteLength;case Vl:case Wl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xl:case ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dd:case Ud:return Math.max(s,16)*Math.max(e,8)/4;case Ld:case Id:return Math.max(s,8)*Math.max(e,8)/2;case Fd:case Od:case Bd:case zd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case kd:case Yl:case Hd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case qd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case jd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case $d:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Kd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Jd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ef:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case tf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case nf:case rf:case sf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case af:case of:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $l:case lf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jS(s){switch(s){case Zn:case Kg:return{byteLength:1,components:1};case Ja:case Zg:case ki:return{byteLength:2,components:1};case Sf:case yf:return{byteLength:2,components:4};case Oi:case xf:case xi:return{byteLength:4,components:1};case Qg:case Jg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_f}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_f);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function y0(){let s=null,e=!1,t=null,r=null;function o(l,c){r=s.requestAnimationFrame(o),t(l,c)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function YS(s){const e=new WeakMap;function t(h,p){const g=h.array,x=h.usage,v=g.byteLength,M=s.createBuffer();s.bindBuffer(p,M),s.bufferData(p,g,x),h.onUploadCallback();let E;if(g instanceof Float32Array)E=s.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)E=s.HALF_FLOAT;else if(g instanceof Uint16Array)E=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=s.SHORT;else if(g instanceof Uint32Array)E=s.UNSIGNED_INT;else if(g instanceof Int32Array)E=s.INT;else if(g instanceof Int8Array)E=s.BYTE;else if(g instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:M,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:v}}function r(h,p,g){const x=p.array,v=p.updateRanges;if(s.bindBuffer(g,h),v.length===0)s.bufferSubData(g,0,x);else{v.sort(o);let M=0;for(let E=1;E<v.length;E++){const R=v[M],_=v[E];_.start<=R.start+R.count+1?R.count=Math.max(R.count,_.start+_.count-R.start):(++M,v[M]=_)}v.length=M+1;for(let E=0,R=v.length;E<R;E++){const _=v[E];s.bufferSubData(g,_.start*x.BYTES_PER_ELEMENT,x,_.start,_.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(h,p){return h.start-p.start}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(s.deleteBuffer(p.buffer),e.delete(h))}function f(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const x=e.get(h);(!x||x.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,t(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,h,p),g.version=h.version}}return{get:l,remove:c,update:f}}var $S=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,KS=`#ifdef USE_ALPHAHASH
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
#endif`,ZS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ey=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ty=`#ifdef USE_AOMAP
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
#endif`,ny=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iy=`#ifdef USE_BATCHING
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
#endif`,ry=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ay=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ly=`#ifdef USE_IRIDESCENCE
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
#endif`,uy=`#ifdef USE_BUMPMAP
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
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,my=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_y=`#define PI 3.141592653589793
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
} // validated`,xy=`vec3 transformedNormal = objectNormal;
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
#endif`,Sy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,My=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ey=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ty=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Ny=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ly=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uy=`#ifdef USE_GRADIENTMAP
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
}`,Fy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Oy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,By=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zy=`#ifdef USE_ANISOTROPY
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
#endif`,Hy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xy=`PhysicalMaterial material;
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
#endif`,qy=`uniform sampler2D dfgLUT;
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
}`,jy=`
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
#endif`,Yy=`#if defined( RE_IndirectDiffuse )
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
#endif`,$y=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ky=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rM=`#if defined( USE_POINTS_UV )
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
#endif`,sM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lM=`#if defined( USE_MORPHCOLORS )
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
#endif`,uM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cM=`#ifdef USE_MORPHTARGETS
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
#endif`,dM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vM=`#ifdef USE_NORMALMAP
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
#endif`,_M=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DM=`float getShadowMask() {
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
}`,IM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UM=`#ifdef USE_SKINNING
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
#endif`,FM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OM=`#ifdef USE_SKINNING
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
#endif`,kM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GM=`#ifdef USE_TRANSMISSION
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
#endif`,VM=`#ifdef USE_TRANSMISSION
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
#endif`,WM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const YM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$M=`uniform sampler2D t2D;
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
}`,KM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZM=`uniform float backgroundBlurriness;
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
}`,QM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eE=`#include <common>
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
}`,tE=`#if DEPTH_PACKING == 3200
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
}`,nE=`#define DISTANCE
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
}`,iE=`#define DISTANCE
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
}`,rE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aE=`uniform float scale;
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
}`,oE=`uniform vec3 diffuse;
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
}`,lE=`#include <common>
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
}`,uE=`uniform vec3 diffuse;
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
}`,cE=`#define LAMBERT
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
}`,dE=`#define LAMBERT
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
}`,fE=`#define MATCAP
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
}`,hE=`#define MATCAP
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
}`,pE=`#define NORMAL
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
}`,mE=`#define NORMAL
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
}`,gE=`#define PHONG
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
}`,vE=`#define PHONG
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
}`,_E=`#define STANDARD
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
}`,xE=`#define STANDARD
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
}`,SE=`#define TOON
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
}`,yE=`#define TOON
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
}`,ME=`uniform float size;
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
}`,EE=`uniform vec3 diffuse;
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
}`,wE=`#include <common>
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
}`,TE=`uniform vec3 color;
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
}`,AE=`uniform float rotation;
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
}`,RE=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:$S,alphahash_pars_fragment:KS,alphamap_fragment:ZS,alphamap_pars_fragment:QS,alphatest_fragment:JS,alphatest_pars_fragment:ey,aomap_fragment:ty,aomap_pars_fragment:ny,batching_pars_vertex:iy,batching_vertex:ry,begin_vertex:sy,beginnormal_vertex:ay,bsdfs:oy,iridescence_fragment:ly,bumpmap_pars_fragment:uy,clipping_planes_fragment:cy,clipping_planes_pars_fragment:dy,clipping_planes_pars_vertex:fy,clipping_planes_vertex:hy,color_fragment:py,color_pars_fragment:my,color_pars_vertex:gy,color_vertex:vy,common:_y,defaultnormal_vertex:xy,displacementmap_pars_vertex:Sy,displacementmap_vertex:yy,emissivemap_fragment:My,emissivemap_pars_fragment:Ey,colorspace_fragment:wy,colorspace_pars_fragment:Ty,envmap_fragment:Ay,envmap_common_pars_fragment:Ry,envmap_pars_fragment:Cy,envmap_pars_vertex:by,envmap_physical_pars_fragment:zy,envmap_vertex:Py,fog_vertex:Ny,fog_pars_vertex:Ly,fog_fragment:Dy,fog_pars_fragment:Iy,gradientmap_pars_fragment:Uy,lightmap_pars_fragment:Fy,lights_lambert_fragment:Oy,lights_lambert_pars_fragment:ky,lights_pars_begin:By,lights_toon_fragment:Hy,lights_toon_pars_fragment:Gy,lights_phong_fragment:Vy,lights_phong_pars_fragment:Wy,lights_physical_fragment:Xy,lights_physical_pars_fragment:qy,lights_fragment_begin:jy,lights_fragment_maps:Yy,lights_fragment_end:$y,lightprobes_pars_fragment:Ky,logdepthbuf_fragment:Zy,logdepthbuf_pars_fragment:Qy,logdepthbuf_pars_vertex:Jy,logdepthbuf_vertex:eM,map_fragment:tM,map_pars_fragment:nM,map_particle_fragment:iM,map_particle_pars_fragment:rM,metalnessmap_fragment:sM,metalnessmap_pars_fragment:aM,morphinstance_vertex:oM,morphcolor_vertex:lM,morphnormal_vertex:uM,morphtarget_pars_vertex:cM,morphtarget_vertex:dM,normal_fragment_begin:fM,normal_fragment_maps:hM,normal_pars_fragment:pM,normal_pars_vertex:mM,normal_vertex:gM,normalmap_pars_fragment:vM,clearcoat_normal_fragment_begin:_M,clearcoat_normal_fragment_maps:xM,clearcoat_pars_fragment:SM,iridescence_pars_fragment:yM,opaque_fragment:MM,packing:EM,premultiplied_alpha_fragment:wM,project_vertex:TM,dithering_fragment:AM,dithering_pars_fragment:RM,roughnessmap_fragment:CM,roughnessmap_pars_fragment:bM,shadowmap_pars_fragment:PM,shadowmap_pars_vertex:NM,shadowmap_vertex:LM,shadowmask_pars_fragment:DM,skinbase_vertex:IM,skinning_pars_vertex:UM,skinning_vertex:FM,skinnormal_vertex:OM,specularmap_fragment:kM,specularmap_pars_fragment:BM,tonemapping_fragment:zM,tonemapping_pars_fragment:HM,transmission_fragment:GM,transmission_pars_fragment:VM,uv_pars_fragment:WM,uv_pars_vertex:XM,uv_vertex:qM,worldpos_vertex:jM,background_vert:YM,background_frag:$M,backgroundCube_vert:KM,backgroundCube_frag:ZM,cube_vert:QM,cube_frag:JM,depth_vert:eE,depth_frag:tE,distance_vert:nE,distance_frag:iE,equirect_vert:rE,equirect_frag:sE,linedashed_vert:aE,linedashed_frag:oE,meshbasic_vert:lE,meshbasic_frag:uE,meshlambert_vert:cE,meshlambert_frag:dE,meshmatcap_vert:fE,meshmatcap_frag:hE,meshnormal_vert:pE,meshnormal_frag:mE,meshphong_vert:gE,meshphong_frag:vE,meshphysical_vert:_E,meshphysical_frag:xE,meshtoon_vert:SE,meshtoon_frag:yE,points_vert:ME,points_frag:EE,shadow_vert:wE,shadow_frag:TE,sprite_vert:AE,sprite_frag:RE};class Lf extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new p0(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ao(5,5,5),l=new ss({name:"CubemapFromEquirect",uniforms:Qs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Wn,blending:js});l.uniforms.tEquirect.value=t;const c=new sr(o,l),f=t.minFilter;return t.minFilter===$s&&(t.minFilter=Vn),new Nf(1,10,this).update(e,c),t.minFilter=f,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(l)}}class M0{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Nf(1,10,null),this._boxMesh=new sr(new ao(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===Dr||e.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=tg(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eg(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const c=e.width>>t;e.viewport.set(0,0,c,c),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Jl(s,e,t){return new Lf(s,{minFilter:$s,generateMipmaps:e,type:ki,colorSpace:Kl,depthBuffer:t})}function ta(s,e,t){return new ss({name:s,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:Wn,blending:js,depthTest:!1,depthWrite:!1})}function eg(s){return ta(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tg(s){return ta(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const CE=256,ng=256,bE=512;class PE{constructor(e){this._cubeMapGenerator=new M0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){const o=t*9-1,l=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,c=Math.min(Math.max(df(6/l),16),CE),f=Math.min(2*c,ng),h=2/f,p=2/c,g=Math.max(Math.sqrt(Math.max(l*l-p*p/3-h*h/6,0)),.25*p);r!==null&&r.width!==c&&(r.dispose(),r=null),r===null&&(r=Jl(c,!1,!1),r.texture.minFilter=Vn);const x=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=NE());const v=this._blurMaterial.uniforms;return v.envMap.value=x.texture,v.falloff.value=-.5/(g*g),v.level.value=Math.log2(x.width/f),v.sourceSize.value=f,v.radius.value=c>16?Math.ceil(4*g/h):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===Dr||e.mapping===is?t[0].width||t[0].image.width:t.width/8,l=Math.min(Math.max(df(o),ng),bE);return this._sourceTarget!==null&&this._sourceTarget.width!==l&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jl(l,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function NE(){return ta("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Be={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Ii={basic:{uniforms:Dn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Dn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Dn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Dn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Dn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new _t(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Dn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Dn([Be.points,Be.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Dn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Dn([Be.common,Be.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Dn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Dn([Be.sprite,Be.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Dn([Be.common,Be.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Dn([Be.lights,Be.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ii.physical={uniforms:Dn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const kl={r:0,b:0,g:0},LE=new Wt,E0=new ct;E0.set(-1,0,0,0,1,0,0,0,1);function DE(s,e,t,r,o,l){const c=new _t(0);let f=o===!0?0:1,h,p,g=null,x=0,v=null,M=new WeakMap,E=null;function R(F){let N=F.isScene===!0?F.background:null;if(N&&N.isTexture){const S=N.mapping;(S===Dr||S===is||S===Hl||S===Gl)&&F.backgroundBlurriness>0&&N.isPMREMTexture===!1?N=_(F):N=e.get(N)}return N}function _(F){const N=F.background;let S=M.get(F);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},M.set(F,S));const C=F.backgroundBlurriness;if(S.texture!==N||S.version!==N.pmremVersion||S.blurriness!==C){const Y=N.image;if(!(Y&&(N.isCubeTexture===!0?Y.length===6&&Y.includes(void 0)===!1:Y.height>0)))return null;E===null&&(E=new PE(s)),S.renderTarget=E.fromTexture(N,C,S.renderTarget),S.texture!==N&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),N.addEventListener("dispose",S.onTextureDispose),S.texture=N),S.version=N.pmremVersion,S.blurriness=C}return S.renderTarget.texture}function y(F){let N=!1;const S=R(F);S===null?P(c,f):S&&S.isColor&&(P(S,1),N=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,l):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||N)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(F,N){const S=R(N);S&&S.isCubeTexture?(p===void 0&&(p=new sr(new ao(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:Qs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(C,Y,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=S,p.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(LE.makeRotationFromEuler(N.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(E0),p.material.toneMapped=St.getTransfer(S.colorSpace)!==Pt,(g!==S||x!==S.version||v!==s.toneMapping)&&(p.material.needsUpdate=!0,g=S,x=S.version,v=s.toneMapping),p.layers.enableAll(),F.unshift(p,p.geometry,p.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new sr(new su(2,2),new ss({name:"BackgroundMaterial",uniforms:Qs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.toneMapped=St.getTransfer(S.colorSpace)!==Pt,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(g!==S||x!==S.version||v!==s.toneMapping)&&(h.material.needsUpdate=!0,g=S,x=S.version,v=s.toneMapping),h.layers.enableAll(),F.unshift(h,h.geometry,h.material,0,0,null))}function P(F,N){F.getRGB(kl,v0(s)),t.buffers.color.setClear(kl.r,kl.g,kl.b,N,l)}function L(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),M=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return c},setClearColor:function(F,N=1){c.set(F),f=N,P(c,f)},getClearAlpha:function(){return f},setClearAlpha:function(F){f=F,P(c,f)},render:y,addToRenderList:b,dispose:L}}function IE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=v(null);let l=o,c=!1;function f($,se,V,le,oe){let he=!1;const G=x($,le,V,se);l!==G&&(l=G,p(l.object)),he=M($,le,V,oe),he&&E($,le,V,oe),oe!==null&&e.update(oe,s.ELEMENT_ARRAY_BUFFER),(he||c)&&(c=!1,L($,se,V,le),oe!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function h(){return s.createVertexArray()}function p($){return s.bindVertexArray($)}function g($){return s.deleteVertexArray($)}function x($,se,V,le){const oe=le.wireframe===!0;let he=r[se.id];he===void 0&&(he={},r[se.id]=he);const G=$.isInstancedMesh===!0?$.id:0;let q=he[G];q===void 0&&(q={},he[G]=q);let j=q[V.id];j===void 0&&(j={},q[V.id]=j);let K=j[oe];return K===void 0&&(K=v(h()),j[oe]=K),K}function v($){const se=[],V=[],le=[];for(let oe=0;oe<t;oe++)se[oe]=0,V[oe]=0,le[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:se,enabledAttributes:V,attributeDivisors:le,object:$,attributes:{},index:null}}function M($,se,V,le){const oe=l.attributes,he=se.attributes;let G=0;const q=V.getAttributes();for(const j in q)if(q[j].location>=0){const O=oe[j];let Q=he[j];if(Q===void 0&&(j==="instanceMatrix"&&$.instanceMatrix&&(Q=$.instanceMatrix),j==="instanceColor"&&$.instanceColor&&(Q=$.instanceColor)),O===void 0||O.attribute!==Q||Q&&O.data!==Q.data)return!0;G++}return l.attributesNum!==G||l.index!==le}function E($,se,V,le){const oe={},he=se.attributes;let G=0;const q=V.getAttributes();for(const j in q)if(q[j].location>=0){let O=he[j];O===void 0&&(j==="instanceMatrix"&&$.instanceMatrix&&(O=$.instanceMatrix),j==="instanceColor"&&$.instanceColor&&(O=$.instanceColor));const Q={};Q.attribute=O,O&&O.data&&(Q.data=O.data),oe[j]=Q,G++}l.attributes=oe,l.attributesNum=G,l.index=le}function R(){const $=l.newAttributes;for(let se=0,V=$.length;se<V;se++)$[se]=0}function _($){y($,0)}function y($,se){const V=l.newAttributes,le=l.enabledAttributes,oe=l.attributeDivisors;V[$]=1,le[$]===0&&(s.enableVertexAttribArray($),le[$]=1),oe[$]!==se&&(s.vertexAttribDivisor($,se),oe[$]=se)}function b(){const $=l.newAttributes,se=l.enabledAttributes;for(let V=0,le=se.length;V<le;V++)se[V]!==$[V]&&(s.disableVertexAttribArray(V),se[V]=0)}function P($,se,V,le,oe,he,G){G===!0?s.vertexAttribIPointer($,se,V,oe,he):s.vertexAttribPointer($,se,V,le,oe,he)}function L($,se,V,le){R();const oe=le.attributes,he=V.getAttributes(),G=se.defaultAttributeValues;for(const q in he){const j=he[q];if(j.location>=0){let K=oe[q];if(K===void 0&&(q==="instanceMatrix"&&$.instanceMatrix&&(K=$.instanceMatrix),q==="instanceColor"&&$.instanceColor&&(K=$.instanceColor)),K!==void 0){const O=K.normalized,Q=K.itemSize,ke=e.get(K);if(ke===void 0)continue;const ne=ke.buffer,ge=ke.type,Me=ke.bytesPerElement,Ue=ge===s.INT||ge===s.UNSIGNED_INT||K.gpuType===xf;if(K.isInterleavedBufferAttribute){const _e=K.data,Ge=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,yt=K.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let et=0;et<j.locationSize;et++)y(j.location+et,_e.meshPerAttribute);$.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let et=0;et<j.locationSize;et++)_(j.location+et);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let et=0;et<j.locationSize;et++)P(j.location+et,Q/j.locationSize,ge,O,Ge*Me,(yt+Q/j.locationSize*et)*Me,Ue)}else{if(K.isInstancedBufferAttribute){for(let _e=0;_e<j.locationSize;_e++)y(j.location+_e,K.meshPerAttribute);$.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _e=0;_e<j.locationSize;_e++)_(j.location+_e);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let _e=0;_e<j.locationSize;_e++)P(j.location+_e,Q/j.locationSize,ge,O,Q*Me,Q/j.locationSize*_e*Me,Ue)}}else if(G!==void 0){const O=G[q];if(O!==void 0)switch(O.length){case 2:s.vertexAttrib2fv(j.location,O);break;case 3:s.vertexAttrib3fv(j.location,O);break;case 4:s.vertexAttrib4fv(j.location,O);break;default:s.vertexAttrib1fv(j.location,O)}}}}b()}function F(){Y();for(const $ in r){const se=r[$];for(const V in se){const le=se[V];for(const oe in le){const he=le[oe];for(const G in he)g(he[G].object),delete he[G];delete le[oe]}}delete r[$]}}function N($){if(r[$.id]===void 0)return;const se=r[$.id];for(const V in se){const le=se[V];for(const oe in le){const he=le[oe];for(const G in he)g(he[G].object),delete he[G];delete le[oe]}}delete r[$.id]}function S($){for(const se in r){const V=r[se];for(const le in V){const oe=V[le];if(oe[$.id]===void 0)continue;const he=oe[$.id];for(const G in he)g(he[G].object),delete he[G];delete oe[$.id]}}}function C($){for(const se in r){const V=r[se],le=$.isInstancedMesh===!0?$.id:0,oe=V[le];if(oe!==void 0){for(const he in oe){const G=oe[he];for(const q in G)g(G[q].object),delete G[q];delete oe[he]}delete V[le],Object.keys(V).length===0&&delete r[se]}}}function Y(){B(),c=!0,l!==o&&(l=o,p(l.object))}function B(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:Y,resetDefaultState:B,dispose:F,releaseStatesOfGeometry:N,releaseStatesOfObject:C,releaseStatesOfProgram:S,initAttributes:R,enableAttribute:_,disableUnusedAttributes:b}}function UE(s,e,t){let r;function o(h){r=h}function l(h,p){s.drawArrays(r,h,p),t.update(p,r,1)}function c(h,p,g){g!==0&&(s.drawArraysInstanced(r,h,p,g),t.update(p,r,g))}function f(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,p,0,g);let v=0;for(let M=0;M<g;M++)v+=p[M];t.update(v,r,1)}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function FE(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(S){return!(S!==Ui&&r.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(S){const C=S===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Zn&&S!==xi&&!C&&r.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function h(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const g=h(p);g!==p&&(lt("WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&x===!1;t.reversedDepthBuffer===!0&&x===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&x===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),L=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=s.getParameter(s.MAX_SAMPLES),N=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:f,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:x,maxTextures:M,maxVertexTextures:E,maxTextureSize:R,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:L,maxSamples:F,samples:N}}function OE(s){const e=this;let t=null,r=0,o=!1,l=!1;const c=new Cr,f=new ct,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(x,v){const M=x.length!==0||v||r!==0||o;return o=v,r=x.length,M},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,v){t=g(x,v,0)},this.setState=function(x,v,M){const E=x.clippingPlanes,R=x.clipIntersection,_=x.clipShadows,y=s.get(x);if(!o||E===null||E.length===0||l&&!_)l?g(null):p();else{const b=l?0:r,P=b*4;let L=y.clippingState||null;h.value=L,L=g(E,v,P,M);for(let F=0;F!==P;++F)L[F]=t[F];y.clippingState=L,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=b}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(x,v,M,E){const R=x!==null?x.length:0;let _=null;if(R!==0){if(_=h.value,E!==!0||_===null){const y=M+R*4,b=v.matrixWorldInverse;f.getNormalMatrix(b),(_===null||_.length<y)&&(_=new Float32Array(y));for(let P=0,L=M;P!==R;++P,L+=4)c.copy(x[P]).applyMatrix4(b,f),c.normal.toArray(_,L),_[L+3]=c.constant}h.value=_,h.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,_}}const ig=256,kE=3,BE=20,w0=256,T0=16,zE=3,HE=new ae,GE=new _t;class eu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new M0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:c=256,position:f=HE}=l,h=this._renderer;this._setSize(c);const p=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);const x=h.autoClear,v=h.autoClearColor,M=h.autoClearDepth,E=h.autoClearStencil,R=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,R===null&&(e.background=h.getClearColor(GE));const _=new Nf(r,o,g);return _.position.copy(f),_.update(h,e),h.autoClear=x,h.autoClearColor=v,h.autoClearDepth=M,h.autoClearStencil=E,e.background=R,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ig,df(e))}_fromTexture(e,t){e.mapping===Dr||e.mapping===is?this._setSize(e.image.length===0?ig:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=Jl(e,!1,!1),r=Math.log2(e)-kE;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Jl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VE(),this._integrationMaterial=WE());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/T0);for(let c=0;c<=r;c++){const f=eu.lodToRoughness(c,r);if(c>r-zE)l.roughness.value=f,this._cubeMapGenerator.render(e,c,this._integrationMaterial);else{const h=f>0?Math.log2(t)+.5*Math.log2(6/(w0*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=h,this._cubeMapGenerator.render(e,c,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=XE());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._cubeMapGenerator.render(e,0,r),o.envMap.value=e.texture,this._cubeMapGenerator.render(l,0,r)}}function VE(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${w0}u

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
	`)}function WE(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T0}},`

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
	`)}function XE(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${BE}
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
	`)}function qE(s){let e=new WeakMap,t=new WeakMap,r=null;function o(v,M=!1){return v==null?null:M?c(v):l(v)}function l(v){if(v&&v.isTexture){const M=v.mapping;if(M===Hl||M===Gl)if(e.has(v)){const E=e.get(v).texture;return f(E,v.mapping)}else{const E=v.image;if(E&&E.height>0){const R=new Lf(E.height);return R.fromEquirectangularTexture(s,v),e.set(v,R),v.addEventListener("dispose",p),f(R.texture,v.mapping)}else return null}}return v}function c(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const M=v.mapping,E=M===Hl||M===Gl,R=M===Dr||M===is;if(E||R){let _=t.get(v);const y=_!==void 0?_.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==y)return r===null&&(r=new eu(s)),_=E?r.fromEquirectangular(v,_):r.fromCubemap(v,_),_.texture.pmremVersion=v.pmremVersion,t.set(v,_),_.texture;if(_!==void 0)return _.texture;{const b=v.image;return E&&b&&b.height>0||R&&b&&h(b)?(r===null&&(r=new eu(s)),_=E?r.fromEquirectangular(v):r.fromCubemap(v),_.texture.pmremVersion=v.pmremVersion,t.set(v,_),v.addEventListener("dispose",g),_.texture):null}}}return v}function f(v,M){return M===Hl?v.mapping=Dr:M===Gl&&(v.mapping=is),v}function h(v){let M=0;const E=6;for(let R=0;R<E;R++)v[R]!==void 0&&M++;return M===E}function p(v){const M=v.target;M.removeEventListener("dispose",p);const E=e.get(M);E!==void 0&&(e.delete(M),E.dispose())}function g(v){const M=v.target;M.removeEventListener("dispose",g);const E=t.get(M);E!==void 0&&(t.delete(M),E.dispose())}function x(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:x}}function jE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&yi("WebGLRenderer: "+r+" extension not supported."),o}}}function YE(s,e,t,r){const o={},l=new WeakMap,c=new FinalizationRegistry(E=>delete o[E]);function f(E){h(E.target)}function h(E){E.index!==null&&e.remove(E.index);for(const _ in E.attributes)e.remove(E.attributes[_]);E.removeEventListener("dispose",f),delete o[E.id],c.unregister(E);const R=l.get(E);R&&(e.remove(R),l.delete(E)),r.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function p(E,R){return o[R.id]!==void 0||(R.addEventListener("dispose",f),o[R.id]=new WeakRef(R),c.register(R,R.id,R),t.memory.geometries++),R}function g(E){const R=E.attributes;for(const _ in R)e.update(R[_],s.ARRAY_BUFFER)}function x(E){const R=E.index,_=E.attributes.position;let y=0;if(_===void 0)return;const b=R!==null?R.count:_.count-1,P=_.count>=65535?d0:c0,L=new P(Math.ceil(b/3)*6,1),F=L.array;if(R!==null){const S=R.array;y=R.version;for(let C=0,Y=0;C<b;C+=3){const B=S[C+0],$=S[C+1],se=S[C+2];F[Y++]=B,F[Y++]=$,F[Y++]=$,F[Y++]=se,F[Y++]=se,F[Y++]=B}}else{y=_.version;for(let S=0,C=0;S<b;S+=3){const Y=S+0,B=S+1,$=S+2;F[C++]=Y,F[C++]=B,F[C++]=B,F[C++]=$,F[C++]=$,F[C++]=Y}}L.version=y;const N=l.get(E);N&&e.remove(N),l.set(E,L)}function v(E){const R=l.get(E);if(R){const _=E.index;_!==null&&R.version<_.version&&x(E)}else x(E);return l.get(E)}function M(){for(const E in o){const R=o[E].deref();R!==void 0&&h(R)}}return{get:p,update:g,getWireframeAttribute:v,dispose:M}}function $E(s,e,t){let r;function o(x){r=x}let l,c;function f(x){l=x.type,c=x.bytesPerElement}function h(x,v){s.drawElements(r,v,l,x*c),t.update(v,r,1)}function p(x,v,M){M!==0&&(s.drawElementsInstanced(r,v,l,x*c,M),t.update(v,r,M))}function g(x,v,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,l,x,0,M);let R=0;for(let _=0;_<M;_++)R+=v[_];t.update(R,r,1)}this.setMode=o,this.setIndex=f,this.render=h,this.renderInstances=p,this.renderMultiDraw=g}function KE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,f){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=f*(l/3);break;case s.LINES:t.lines+=f*(l/2);break;case s.LINE_STRIP:t.lines+=f*(l-1);break;case s.LINE_LOOP:t.lines+=f*l;break;case s.POINTS:t.points+=f*l;break;default:Rt("WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function ZE(s,e,t){const r=new WeakMap,o=new Ht;function l(c,f,h){const p=c.morphTargetInfluences,g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,x=g!==void 0?g.length:0;let v=r.get(f);if(v===void 0||v.count!==x){let B=function(){C.dispose(),r.delete(f),f.removeEventListener("dispose",B)};var M=B;v!==void 0&&v.texture.dispose();const E=f.morphAttributes.position!==void 0,R=f.morphAttributes.normal!==void 0,_=f.morphAttributes.color!==void 0,y=f.morphAttributes.position||[],b=f.morphAttributes.normal||[],P=f.morphAttributes.color||[];let L=0;E===!0&&(L=1),R===!0&&(L=2),_===!0&&(L=3);let F=f.attributes.position.count*L,N=1;F>e.maxTextureSize&&(N=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const S=new Float32Array(F*N*4*x),C=new o0(S,F,N,x);C.type=xi,C.needsUpdate=!0;const Y=L*4;for(let $=0;$<x;$++){const se=y[$],V=b[$],le=P[$],oe=F*N*4*$;for(let he=0;he<se.count;he++){const G=he*Y;E===!0&&(o.fromBufferAttribute(se,he),S[oe+G+0]=o.x,S[oe+G+1]=o.y,S[oe+G+2]=o.z,S[oe+G+3]=0),R===!0&&(o.fromBufferAttribute(V,he),S[oe+G+4]=o.x,S[oe+G+5]=o.y,S[oe+G+6]=o.z,S[oe+G+7]=0),_===!0&&(o.fromBufferAttribute(le,he),S[oe+G+8]=o.x,S[oe+G+9]=o.y,S[oe+G+10]=o.z,S[oe+G+11]=le.itemSize===4?o.w:1)}}v={count:x,texture:C,size:new gt(F,N)},r.set(f,v),f.addEventListener("dispose",B)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let E=0;for(let _=0;_<p.length;_++)E+=p[_];const R=f.morphTargetsRelative?1:1-E;h.getUniforms().setValue(s,"morphTargetBaseInfluence",R),h.getUniforms().setValue(s,"morphTargetInfluences",p)}h.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:l}}function QE(s,e,t,r,o){let l=new WeakMap;function c(p){const g=o.render.frame,x=p.geometry,v=e.get(p,x);if(l.get(v)!==g&&(e.update(v),l.set(v,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==g&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const M=p.skeleton;l.get(M)!==g&&(M.update(),l.set(M,g))}return v}function f(){l=new WeakMap}function h(p){const g=p.target;g.removeEventListener("dispose",h),r.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:c,dispose:f}}const JE={[Gg]:"LINEAR_TONE_MAPPING",[Vg]:"REINHARD_TONE_MAPPING",[Wg]:"CINEON_TONE_MAPPING",[Xg]:"ACES_FILMIC_TONE_MAPPING",[jg]:"AGX_TONE_MAPPING",[Yg]:"NEUTRAL_TONE_MAPPING",[qg]:"CUSTOM_TONE_MAPPING"};function ew(s,e,t,r,o,l){const c=new Fi(e,t,{type:s,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,h=null,p=null;const g=new Mi;g.setAttribute("position",new Un([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Un([0,2,0,0,2,0],2));const x=new OS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new sr(g,x),M=new S0(-1,1,1,-1,0,1);let E=null,R=null,_=!1,y,b=null,P=[],L=!1,F=performance.now();this.setSize=function(N,S){c.setSize(N,S),f!==null&&f.setSize(N,S),h!==null&&h.setSize(N,S);for(let C=0;C<P.length;C++){const Y=P[C];Y.setSize&&Y.setSize(N,S)}},this.setEffects=function(N){P=N,L=P.length>0&&P[0].isRenderPass===!0;const S=c.width,C=c.height;P.length>0&&f===null&&(f=new Fi(S,C,{type:ki,depthBuffer:!1,stencilBuffer:!1}),h=new Fi(S,C,{type:ki,depthBuffer:!1,stencilBuffer:!1}));const Y=o===!0&&P.some(B=>B.needsDepthTexture===!0);Y!==(c.depthTexture!==null)&&(Y===!0&&p===null&&(p=new Zs(S,C),l===!0&&(p.format=er,p.type=Ks)),c.dispose(),c.depthTexture=Y?p:null,c.resolveDepthBuffer=Y,c.storeMultisampledDepthBuffer=Y);for(let B=0;B<P.length;B++){const $=P[B];$.setSize&&$.setSize(S,C),Y&&$.needsDepthTexture===!0&&$.setDepthTexture&&$.setDepthTexture(p)}},this.begin=function(N,S){if(_||N.toneMapping===nr&&P.length===0)return!1;if(b=S,S!==null){const C=S.width,Y=S.height;(c.width!==C||c.height!==Y)&&this.setSize(C,Y)}return L===!1&&N.setRenderTarget(c),y=N.toneMapping,N.toneMapping=nr,!0},this.hasRenderPass=function(){return L},this.end=function(N){N.toneMapping=y,_=!0;const S=performance.now(),C=(S-F)/1e3;F=S;let Y=c,B=f;for(let $=0;$<P.length;$++){const se=P[$];se.enabled!==!1&&(se.render(N,B,Y,C),se.needsSwap!==!1&&(Y=B,B=B===f?h:f))}if(E!==N.outputColorSpace||R!==N.toneMapping){E=N.outputColorSpace,R=N.toneMapping,x.defines={},St.getTransfer(E)===Pt&&(x.defines.SRGB_TRANSFER="");const $=JE[R];$&&(x.defines[$]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=Y.texture,N.setRenderTarget(b),N.render(v,M),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){c.dispose(),f!==null&&f.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),g.dispose(),x.dispose()}}const A0=new In,R0=new Zs(1,1),C0=new m0(1),b0=new o0,P0=new fS,N0=new p0,rg=[],sg=[],ag=new Float32Array(16),og=new Float32Array(9),lg=new Float32Array(4);function na(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=rg[o];if(l===void 0&&(l=new Float32Array(o),rg[o]=l),e!==0){r.toArray(l,0);for(let c=1,f=0;c!==e;++c)f+=t,s[c].toArray(l,f)}return l}function dn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function fn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function au(s,e){let t=sg[e];t===void 0&&(t=new Int32Array(e),sg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function tw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function nw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2fv(this.addr,e),fn(t,e)}}function iw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;s.uniform3fv(this.addr,e),fn(t,e)}}function rw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4fv(this.addr,e),fn(t,e)}}function sw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,r))return;lg.set(r),s.uniformMatrix2fv(this.addr,!1,lg),fn(t,r)}}function aw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,r))return;og.set(r),s.uniformMatrix3fv(this.addr,!1,og),fn(t,r)}}function ow(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,r))return;ag.set(r),s.uniformMatrix4fv(this.addr,!1,ag),fn(t,r)}}function lw(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function uw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2iv(this.addr,e),fn(t,e)}}function cw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3iv(this.addr,e),fn(t,e)}}function dw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4iv(this.addr,e),fn(t,e)}}function fw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function hw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2uiv(this.addr,e),fn(t,e)}}function pw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3uiv(this.addr,e),fn(t,e)}}function mw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4uiv(this.addr,e),fn(t,e)}}function ou(s){return s.version===0&&(s.compareFunction=s0,s.needsUpdate=!0),s}function gw(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?l=ou(R0):l=A0,t.setTexture2D(e||l,o)}function vw(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||P0,o)}function _w(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_CUBE_SHADOW?l=ou(C0):l=N0,t.setTextureCube(e||l,o)}function xw(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||b0,o)}function Sw(s){switch(s){case 5126:return tw;case 35664:return nw;case 35665:return iw;case 35666:return rw;case 35674:return sw;case 35675:return aw;case 35676:return ow;case 5124:case 35670:return lw;case 35667:case 35671:return uw;case 35668:case 35672:return cw;case 35669:case 35673:return dw;case 5125:return fw;case 36294:return hw;case 36295:return pw;case 36296:return mw;case 35678:case 36198:case 36298:case 36306:case 35682:return gw;case 35679:case 36299:case 36307:return vw;case 35680:case 36300:case 36308:case 36293:return _w;case 36289:case 36303:case 36311:case 36292:return xw}}function yw(s,e){s.uniform1fv(this.addr,e)}function Mw(s,e){const t=na(e,this.size,2);s.uniform2fv(this.addr,t)}function Ew(s,e){const t=na(e,this.size,3);s.uniform3fv(this.addr,t)}function ww(s,e){const t=na(e,this.size,4);s.uniform4fv(this.addr,t)}function Tw(s,e){const t=na(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Aw(s,e){const t=na(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Rw(s,e){const t=na(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Cw(s,e){s.uniform1iv(this.addr,e)}function bw(s,e){s.uniform2iv(this.addr,e)}function Pw(s,e){s.uniform3iv(this.addr,e)}function Nw(s,e){s.uniform4iv(this.addr,e)}function Lw(s,e){s.uniform1uiv(this.addr,e)}function Dw(s,e){s.uniform2uiv(this.addr,e)}function Iw(s,e){s.uniform3uiv(this.addr,e)}function Uw(s,e){s.uniform4uiv(this.addr,e)}function Fw(s,e,t){const r=this.cache,o=e.length,l=au(t,o);dn(r,l)||(s.uniform1iv(this.addr,l),fn(r,l));let c;this.type===s.SAMPLER_2D_SHADOW?c=ou(R0):c=A0;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||c,l[f])}function Ow(s,e,t){const r=this.cache,o=e.length,l=au(t,o);dn(r,l)||(s.uniform1iv(this.addr,l),fn(r,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||P0,l[c])}function kw(s,e,t){const r=this.cache,o=e.length,l=au(t,o);dn(r,l)||(s.uniform1iv(this.addr,l),fn(r,l));let c;this.type===s.SAMPLER_CUBE_SHADOW?c=ou(C0):c=N0;for(let f=0;f!==o;++f)t.setTextureCube(e[f]||c,l[f])}function Bw(s,e,t){const r=this.cache,o=e.length,l=au(t,o);dn(r,l)||(s.uniform1iv(this.addr,l),fn(r,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||b0,l[c])}function zw(s){switch(s){case 5126:return yw;case 35664:return Mw;case 35665:return Ew;case 35666:return ww;case 35674:return Tw;case 35675:return Aw;case 35676:return Rw;case 5124:case 35670:return Cw;case 35667:case 35671:return bw;case 35668:case 35672:return Pw;case 35669:case 35673:return Nw;case 5125:return Lw;case 36294:return Dw;case 36295:return Iw;case 36296:return Uw;case 35678:case 36198:case 36298:case 36306:case 35682:return Fw;case 35679:case 36299:case 36307:return Ow;case 35680:case 36300:case 36308:case 36293:return kw;case 36289:case 36303:case 36311:case 36292:return Bw}}class Hw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=Sw(t.type)}}class Gw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zw(t.type)}}class Vw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const f=o[l];f.setValue(e,t[f.id],r)}}}const vd=/(\w+)(\])?(\[|\.)?/g;function ug(s,e){s.seq.push(e),s.map[e.id]=e}function Ww(s,e,t){const r=s.name,o=r.length;for(vd.lastIndex=0;;){const l=vd.exec(r),c=vd.lastIndex;let f=l[1];const h=l[2]==="]",p=l[3];if(h&&(f=f|0),p===void 0||p==="["&&c+2===o){ug(t,p===void 0?new Hw(f,s,e):new Gw(f,s,e));break}else{let x=t.map[f];x===void 0&&(x=new Vw(f),ug(t,x)),t=x}}}class jl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const f=e.getActiveUniform(t,c),h=e.getUniformLocation(t,f.name);Ww(f,h,this)}const o=[],l=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(c):l.push(c);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,c=t.length;l!==c;++l){const f=t[l],h=r[f.id];h.needsUpdate!==!1&&f.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function cg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const Xw=37297;let qw=0;function jw(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const f=c+1;r.push(`${f===e?">":" "} ${f}: ${t[c]}`)}return r.join(`
`)}const dg=new ct;function Yw(s){St._getMatrix(dg,St.workingColorSpace,s);const e=`mat3( ${dg.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(s)){case Zl:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function fg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const f=parseInt(c[1]);return t.toUpperCase()+`

`+l+`

`+jw(s.getShaderSource(e),f)}else return l}function $w(s,e){const t=Yw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Kw={[Gg]:"Linear",[Vg]:"Reinhard",[Wg]:"Cineon",[Xg]:"ACESFilmic",[jg]:"AgX",[Yg]:"Neutral",[qg]:"Custom"};function Zw(s,e){const t=Kw[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bl=new ae;function Qw(){St.getLuminanceCoefficients(Bl);const s=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function e1(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function t1(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),c=l.name;let f=1;l.type===s.FLOAT_MAT2&&(f=2),l.type===s.FLOAT_MAT3&&(f=3),l.type===s.FLOAT_MAT4&&(f=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:f}}return t}function ja(s){return s!==""}function hg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const n1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(s){return s.replace(n1,i1)}function i1(s,e){const t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hf(t)}const r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mg(s){return s.replace(r1,s1)}function s1(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function gg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const a1={[zl]:"SHADOWMAP_TYPE_PCF",[Xa]:"SHADOWMAP_TYPE_VSM"};function o1(s){return a1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const l1={[is]:"ENVMAP_MODE_REFRACTION"};function u1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":l1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const c1={[Hg]:"ENVMAP_BLENDING_MULTIPLY",[Gx]:"ENVMAP_BLENDING_MIX",[Vx]:"ENVMAP_BLENDING_ADD"};function d1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":c1[s.combine]||"ENVMAP_BLENDING_NONE"}function f1(s,e,t,r){const o=s.getContext(),l=t.defines;let c=t.vertexShader,f=t.fragmentShader;const h=o1(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=u1(t),x=d1(t),v=Jw(t),M=e1(l),E=o.createProgram();let R,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ja).join(`
`),R.length>0&&(R+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ja).join(`
`),_.length>0&&(_+=`
`)):(R=[gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),_=[gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMap?"#define "+x:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nr?"#define TONE_MAPPING":"",t.toneMapping!==nr?pt.tonemapping_pars_fragment:"",t.toneMapping!==nr?Zw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,$w("linearToOutputTexel",t.outputColorSpace),Qw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),c=hf(c),c=hg(c,t),c=pg(c,t),f=hf(f),f=hg(f,t),f=pg(f,t),c=mg(c),f=mg(f),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,R=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,_=["#define varying in",t.glslVersion===Em?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Em?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const b=y+R+c,P=y+_+f,L=cg(o,o.VERTEX_SHADER,b),F=cg(o,o.FRAGMENT_SHADER,P);o.attachShader(E,L),o.attachShader(E,F),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function N(B){if(s.debug.checkShaderErrors){const $=o.getProgramInfoLog(E)||"",se=o.getShaderInfoLog(L)||"",V=o.getShaderInfoLog(F)||"",le=$.trim(),oe=se.trim(),he=V.trim();let G=!0,q=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,L,F);else{const j=fg(o,L,"vertex"),K=fg(o,F,"fragment");Rt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+le+`
`+j+`
`+K)}else le!==""?lt("WebGLProgram: Program Info Log:",le):(oe===""||he==="")&&(q=!1);q&&(B.diagnostics={runnable:G,programLog:le,vertexShader:{log:oe,prefix:R},fragmentShader:{log:he,prefix:_}})}o.deleteShader(L),o.deleteShader(F),S=new jl(o,E),C=t1(o,E)}let S;this.getUniforms=function(){return S===void 0&&N(this),S};let C;this.getAttributes=function(){return C===void 0&&N(this),C};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=o.getProgramParameter(E,Xw)),Y},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qw++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=L,this.fragmentShader=F,this}let h1=0;class p1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new m1(e),t.set(e,r)),r}}class m1{constructor(e){this.id=h1++,this.code=e,this.usedTimes=0}}function g1(s){return s===rs||s===Yl||s===$l}function v1(s,e,t,r,o,l){const c=new l0,f=new p1,h=new Set,p=[],g=new Map,x=r.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(S){return h.add(S),S===0?"uv":`uv${S}`}function E(S,C,Y,B,$,se){const V=B.fog,le=$.geometry,oe=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,he=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,G=e.get(S.envMap||oe,he),q=v[S.type];let j=r.precision;S.precision!==null&&(j=r.getMaxPrecision(S.precision),j!==S.precision&&lt("WebGLProgram.getParameters:",S.precision,"not supported, using",j,"instead."));const K=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,O=K!==void 0?K.length:0;let Q=0;le.morphAttributes.position!==void 0&&(Q=1),le.morphAttributes.normal!==void 0&&(Q=2),le.morphAttributes.color!==void 0&&(Q=3);let ke,ne,ge,Me;if(q){const Fe=Ii[q];ke=Fe.vertexShader,ne=Fe.fragmentShader}else{ke=S.vertexShader,ne=S.fragmentShader;const Fe=f.getVertexShaderStage(S),ot=f.getFragmentShaderStage(S);f.update(S,Fe,ot),ge=Fe.id,Me=ot.id}const Ue=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),Ge=$.isInstancedMesh===!0,yt=$.isBatchedMesh===!0,et=!!S.map,wt=!!S.matcap,Ct=!!G,ft=Ct&&G.isPMREMTexture===!0,en=!!S.aoMap,Ot=!!S.lightMap,_n=!!S.bumpMap&&S.wireframe===!1,Dt=!!S.normalMap,Cn=!!S.displacementMap,Xt=!!S.emissiveMap,tn=!!S.metalnessMap,xn=!!S.roughnessMap,bn=S.anisotropy>0,W=S.clearcoat>0,Pn=S.diffuseRoughness>0,It=S.dispersion>0,Nt=S.retroreflectivity>0,be=S.iridescence>0,Yt=S.sheen>0,Je=S.transmission>0,st=bn&&!!S.anisotropyMap,D=W&&!!S.clearcoatMap,T=W&&!!S.clearcoatNormalMap,J=W&&!!S.clearcoatRoughnessMap,xe=Pn&&!!S.diffuseRoughnessMap,pe=be&&!!S.iridescenceMap,Ce=be&&!!S.iridescenceThicknessMap,Pe=Yt&&!!S.sheenColorMap,de=Yt&&!!S.sheenRoughnessMap,fe=!!S.specularMap,Te=!!S.specularColorMap,ze=!!S.specularIntensityMap,k=Je&&!!S.transmissionMap,ce=Je&&!!S.thicknessMap,ve=!!S.gradientMap,we=!!S.alphaMap,De=S.alphaTest>0,Ie=!!S.alphaHash,nt=!!S.extensions;let me=nr;S.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(me=s.toneMapping);const ut=ft?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,We={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:ke,fragmentShader:ne,defines:S.defines,customVertexShaderID:ge,customFragmentShaderID:Me,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:j,batching:yt,batchingColor:yt&&$._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&$.instanceColor!==null,instancingMorph:Ge&&$.morphTexture!==null,outputColorSpace:Ue===null?s.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:et,matcap:wt,envMap:Ct,envMapMode:Ct&&G.mapping,envMapPMREM:ft,envMapMaxLod:ft?ut.length-1:null,envMapSize:ft?ut[0].width:null,aoMap:en,lightMap:Ot,bumpMap:_n,normalMap:Dt,displacementMap:Cn,emissiveMap:Xt,normalMapObjectSpace:Dt&&S.normalMapType===qx,normalMapTangentSpace:Dt&&S.normalMapType===uf,packedNormalMap:Dt&&S.normalMapType===uf&&g1(S.normalMap.format),metalnessMap:tn,roughnessMap:xn,anisotropy:bn,anisotropyMap:st,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:Pn,diffuseRoughnessMap:xe,dispersion:It,retroreflection:Nt,iridescence:be,iridescenceMap:pe,iridescenceThicknessMap:Ce,sheen:Yt,sheenColorMap:Pe,sheenRoughnessMap:de,specularMap:fe,specularColorMap:Te,specularIntensityMap:ze,transmission:Je,transmissionMap:k,thicknessMap:ce,gradientMap:ve,opaque:S.transparent===!1&&S.blending===$a&&S.alphaToCoverage===!1,alphaMap:we,alphaTest:De,alphaHash:Ie,combine:S.combine,mapUv:et&&M(S.map.channel),aoMapUv:en&&M(S.aoMap.channel),lightMapUv:Ot&&M(S.lightMap.channel),bumpMapUv:_n&&M(S.bumpMap.channel),normalMapUv:Dt&&M(S.normalMap.channel),displacementMapUv:Cn&&M(S.displacementMap.channel),emissiveMapUv:Xt&&M(S.emissiveMap.channel),metalnessMapUv:tn&&M(S.metalnessMap.channel),roughnessMapUv:xn&&M(S.roughnessMap.channel),anisotropyMapUv:st&&M(S.anisotropyMap.channel),clearcoatMapUv:D&&M(S.clearcoatMap.channel),clearcoatNormalMapUv:T&&M(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&M(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&M(S.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&M(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&M(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&M(S.sheenColorMap.channel),sheenRoughnessMapUv:de&&M(S.sheenRoughnessMap.channel),specularMapUv:fe&&M(S.specularMap.channel),specularColorMapUv:Te&&M(S.specularColorMap.channel),specularIntensityMapUv:ze&&M(S.specularIntensityMap.channel),transmissionMapUv:k&&M(S.transmissionMap.channel),thicknessMapUv:ce&&M(S.thicknessMap.channel),alphaMapUv:we&&M(S.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(Dt||bn),vertexNormals:!!le.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!le.attributes.uv&&(et||we),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||le.attributes.normal===void 0&&Dt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:_e,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:le.attributes.position!==void 0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:Q,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:se.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&Y.length>0,shadowMapType:s.shadowMap.type,toneMapping:me,decodeVideoTexture:et&&S.map.isVideoTexture===!0&&St.getTransfer(S.map.colorSpace)===Pt,decodeVideoTextureEmissive:Xt&&S.emissiveMap.isVideoTexture===!0&&St.getTransfer(S.emissiveMap.colorSpace)===Pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ji,flipSided:S.side===Wn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:nt&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&S.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return We.vertexUv1s=h.has(1),We.vertexUv2s=h.has(2),We.vertexUv3s=h.has(3),h.clear(),We}function R(S){const C=[];if(S.shaderID?C.push(S.shaderID):(C.push(S.customVertexShaderID),C.push(S.customFragmentShaderID)),S.defines!==void 0)for(const Y in S.defines)C.push(Y),C.push(S.defines[Y]);return S.isRawShaderMaterial===!1&&(_(C,S),y(C,S)),C.push(S.customProgramCacheKey),C.join()}function _(S,C){S.push(C.precision),S.push(C.outputColorSpace),S.push(C.envMapMode),S.push(C.envMapPMREM),S.push(C.envMapMaxLod),S.push(C.envMapSize),S.push(C.mapUv),S.push(C.alphaMapUv),S.push(C.lightMapUv),S.push(C.aoMapUv),S.push(C.bumpMapUv),S.push(C.normalMapUv),S.push(C.displacementMapUv),S.push(C.emissiveMapUv),S.push(C.metalnessMapUv),S.push(C.roughnessMapUv),S.push(C.anisotropyMapUv),S.push(C.clearcoatMapUv),S.push(C.clearcoatNormalMapUv),S.push(C.clearcoatRoughnessMapUv),S.push(C.diffuseRoughnessMapUv),S.push(C.iridescenceMapUv),S.push(C.iridescenceThicknessMapUv),S.push(C.sheenColorMapUv),S.push(C.sheenRoughnessMapUv),S.push(C.specularMapUv),S.push(C.specularColorMapUv),S.push(C.specularIntensityMapUv),S.push(C.transmissionMapUv),S.push(C.thicknessMapUv),S.push(C.combine),S.push(C.fogExp2),S.push(C.sizeAttenuation),S.push(C.morphTargetsCount),S.push(C.numSunLights),S.push(C.numDirLights),S.push(C.numPointLights),S.push(C.numSpotLights),S.push(C.numSpotLightMaps),S.push(C.numHemiLights),S.push(C.numRectAreaLights),S.push(C.numSunLightShadows),S.push(C.numDirLightShadows),S.push(C.numPointLightShadows),S.push(C.numSpotLightShadows),S.push(C.numSpotLightShadowsWithMaps),S.push(C.numLightProbeGrids),S.push(C.shadowMapType),S.push(C.toneMapping),S.push(C.numClippingPlanes),S.push(C.numClipIntersection),S.push(C.depthPacking)}function y(S,C){c.disableAll(),C.instancing&&c.enable(0),C.instancingColor&&c.enable(1),C.instancingMorph&&c.enable(2),C.matcap&&c.enable(3),C.envMap&&c.enable(4),C.normalMapObjectSpace&&c.enable(5),C.normalMapTangentSpace&&c.enable(6),C.clearcoat&&c.enable(7),C.iridescence&&c.enable(8),C.alphaTest&&c.enable(9),C.vertexColors&&c.enable(10),C.vertexAlphas&&c.enable(11),C.vertexUv1s&&c.enable(12),C.vertexUv2s&&c.enable(13),C.vertexUv3s&&c.enable(14),C.vertexTangents&&c.enable(15),C.anisotropy&&c.enable(16),C.alphaHash&&c.enable(17),C.batching&&c.enable(18),C.dispersion&&c.enable(19),C.retroreflection&&c.enable(24),C.diffuseRoughness&&c.enable(25),C.batchingColor&&c.enable(20),C.gradientMap&&c.enable(21),C.packedNormalMap&&c.enable(22),C.vertexNormals&&c.enable(23),S.push(c.mask),c.disableAll(),C.fog&&c.enable(0),C.useFog&&c.enable(1),C.flatShading&&c.enable(2),C.logarithmicDepthBuffer&&c.enable(3),C.reversedDepthBuffer&&c.enable(4),C.skinning&&c.enable(5),C.morphTargets&&c.enable(6),C.morphNormals&&c.enable(7),C.morphColors&&c.enable(8),C.premultipliedAlpha&&c.enable(9),C.shadowMapEnabled&&c.enable(10),C.doubleSided&&c.enable(11),C.flipSided&&c.enable(12),C.useDepthPacking&&c.enable(13),C.dithering&&c.enable(14),C.transmission&&c.enable(15),C.sheen&&c.enable(16),C.opaque&&c.enable(17),C.pointsUvs&&c.enable(18),C.decodeVideoTexture&&c.enable(19),C.decodeVideoTextureEmissive&&c.enable(20),C.alphaToCoverage&&c.enable(21),C.numLightProbeGrids>0&&c.enable(22),C.hasPositionAttribute&&c.enable(23),S.push(c.mask)}function b(S){const C=v[S.type];let Y;if(C){const B=Ii[C];Y=IS.clone(B.uniforms)}else Y=S.uniforms;return Y}function P(S,C){let Y=g.get(C);return Y!==void 0?++Y.usedTimes:(Y=new f1(s,C,S,o),p.push(Y),g.set(C,Y)),Y}function L(S){if(--S.usedTimes===0){const C=p.indexOf(S);p[C]=p[p.length-1],p.pop(),g.delete(S.cacheKey),S.destroy()}}function F(S){f.remove(S)}function N(){f.dispose()}return{getParameters:E,getProgramCacheKey:R,getUniforms:b,acquireProgram:P,releaseProgram:L,releaseShaderCache:F,programs:p,dispose:N}}function _1(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let f=s.get(c);return f===void 0&&(f={},s.set(c,f)),f}function r(c){s.delete(c)}function o(c,f,h){s.get(c)[f]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function x1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function vg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function _g(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function c(v){let M=0;return v.isInstancedMesh&&(M+=2),v.isSkinnedMesh&&(M+=1),M}function f(v,M,E,R,_,y){let b=s[e];return b===void 0?(b={id:v.id,object:v,geometry:M,material:E,materialVariant:c(v),groupOrder:R,renderOrder:v.renderOrder,z:_,group:y},s[e]=b):(b.id=v.id,b.object=v,b.geometry=M,b.material=E,b.materialVariant=c(v),b.groupOrder=R,b.renderOrder=v.renderOrder,b.z=_,b.group=y),e++,b}function h(v,M,E,R,_,y,b){b.reversedDepth===!0&&(_=-_);const P=f(v,M,E,R,_,y);E.transmission>0?r.push(P):E.transparent===!0?o.push(P):t.push(P)}function p(v,M,E,R,_,y){const b=f(v,M,E,R,_,y);E.transmission>0?r.unshift(b):E.transparent===!0?o.unshift(b):t.unshift(b)}function g(v,M){t.length>1&&t.sort(v||x1),r.length>1&&r.sort(M||vg),o.length>1&&o.sort(M||vg)}function x(){for(let v=e,M=s.length;v<M;v++){const E=s[v];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:h,unshift:p,finish:x,sort:g}}function S1(){let s=new WeakMap;function e(r,o){const l=s.get(r);let c;return l===void 0?(c=new _g,s.set(r,[c])):o>=l.length?(c=new _g,l.push(c)):c=l[o],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function y1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ae,color:new _t};break;case"SpotLight":t={position:new ae,direction:new ae,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return s[e.id]=t,t}}}function M1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let E1=0;function w1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function T1(s){const e=new y1,t=M1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new ae,l=new Wt,c=new Wt;function f(p){let g=0,x=0,v=0,M=0,E=0,R=0,_=0,y=0,b=0,P=0,L=0,F=0,N=0,S=0,C=0,Y=0;p.sort(w1);for(let $=0,se=p.length;$<se;$++){const V=p[$],le=V.color,oe=V.intensity,he=V.distance;let G=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===rs?G=V.shadow.map.texture:G=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)g+=le.r*oe,x+=le.g*oe,v+=le.b*oe;else if(V.isSunLight){const q=e.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const j=V.shadow,K=t.get(V);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),r.sunShadow[E]=K,r.sunShadowMap[E]=G;const O=j.getViewportCount();for(let Q=0;Q<O;Q++)r.sunShadowMatrix[R+Q]=j.getMatrix(Q),r.sunShadowCascade[R+Q]=j._cascadeData[Q];R+=O,E++}r.sun[M]=q,M++}else if(V.isDirectionalLight){const q=e.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const j=V.shadow,K=t.get(V);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,r.directionalShadow[_]=K,r.directionalShadowMap[_]=G,r.directionalShadowMatrix[_]=V.shadow.matrix,F++}r.directional[_]=q,_++}else if(V.isSpotLight){const q=e.get(V);q.position.setFromMatrixPosition(V.matrixWorld),q.color.copy(le).multiplyScalar(oe),q.distance=he,q.coneCos=Math.cos(V.angle),q.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),q.decay=V.decay,r.spot[b]=q;const j=V.shadow;if(V.map&&(r.spotLightMap[C]=V.map,C++,j.updateMatrices(V),V.castShadow&&Y++),r.spotLightMatrix[b]=j.matrix,V.castShadow){const K=t.get(V);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,r.spotShadow[b]=K,r.spotShadowMap[b]=G,S++}b++}else if(V.isRectAreaLight){const q=e.get(V);q.color.copy(le).multiplyScalar(oe),q.halfWidth.set(V.width*.5,0,0),q.halfHeight.set(0,V.height*.5,0),r.rectArea[P]=q,P++}else if(V.isPointLight){const q=e.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),q.distance=V.distance,q.decay=V.decay,V.castShadow){const j=V.shadow,K=t.get(V);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,K.shadowCameraNear=j.camera.near,K.shadowCameraFar=j.camera.far,r.pointShadow[y]=K,r.pointShadowMap[y]=G,r.pointShadowMatrix[y]=V.shadow.matrix,N++}r.point[y]=q,y++}else if(V.isHemisphereLight){const q=e.get(V);q.skyColor.copy(V.color).multiplyScalar(oe),q.groundColor.copy(V.groundColor).multiplyScalar(oe),r.hemi[L]=q,L++}}P>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=x,r.ambient[2]=v;const B=r.hash;(B.sunLength!==M||B.directionalLength!==_||B.pointLength!==y||B.spotLength!==b||B.rectAreaLength!==P||B.hemiLength!==L||B.numSunShadows!==E||B.numDirectionalShadows!==F||B.numPointShadows!==N||B.numSpotShadows!==S||B.numSpotMaps!==C)&&(r.sun.length=M,r.directional.length=_,r.spot.length=b,r.rectArea.length=P,r.point.length=y,r.hemi.length=L,r.sunShadow.length=E,r.sunShadowMap.length=E,r.sunShadowMatrix.length=R,r.sunShadowCascade.length=R,r.directionalShadow.length=F,r.directionalShadowMap.length=F,r.directionalShadowMatrix.length=F,r.pointShadow.length=N,r.pointShadowMap.length=N,r.pointShadowMatrix.length=N,r.spotShadow.length=S,r.spotShadowMap.length=S,r.spotLightMatrix.length=S+C-Y,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=Y,B.sunLength=M,B.directionalLength=_,B.pointLength=y,B.spotLength=b,B.rectAreaLength=P,B.hemiLength=L,B.numSunShadows=E,B.numDirectionalShadows=F,B.numPointShadows=N,B.numSpotShadows=S,B.numSpotMaps=C,r.version=E1++)}function h(p,g){let x=0,v=0,M=0,E=0,R=0,_=0;const y=g.matrixWorldInverse;for(let b=0,P=p.length;b<P;b++){const L=p[b];if(L.isSunLight){const F=r.sun[x];F.direction.setFromMatrixPosition(L.matrixWorld),F.direction.transformDirection(y),x++}else if(L.isDirectionalLight){const F=r.directional[v];F.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),F.direction.sub(o),F.direction.transformDirection(y),v++}else if(L.isSpotLight){const F=r.spot[E];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(y),F.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),F.direction.sub(o),F.direction.transformDirection(y),E++}else if(L.isRectAreaLight){const F=r.rectArea[R];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(y),c.identity(),l.copy(L.matrixWorld),l.premultiply(y),c.extractRotation(l),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),F.halfWidth.applyMatrix4(c),F.halfHeight.applyMatrix4(c),R++}else if(L.isPointLight){const F=r.point[M];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(y),M++}else if(L.isHemisphereLight){const F=r.hemi[_];F.direction.setFromMatrixPosition(L.matrixWorld),F.direction.transformDirection(y),_++}}}return{setup:f,setupView:h,state:r}}function xg(s){const e=new T1(s),t=[],r=[],o=[];function l(x){g.camera=x,t.length=0,r.length=0,o.length=0}function c(x){x.isLightProbeGrid?o.push(x):t.push(x)}function f(x){r.push(x)}function h(){e.setup(t),o.sort((x,v)=>x.priority-v.priority||x.id-v.id)}function p(x){e.setupView(t,x)}const g={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:g,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:f}}function A1(s){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let f;return c===void 0?(f=new xg(s),e.set(o,[f])):l>=c.length?(f=new xg(s),c.push(f)):f=c[l],f}function r(){e=new WeakMap}return{get:t,dispose:r}}const R1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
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
}`,b1=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],P1=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],Sg=new Wt,Va=new ae,_d=new ae;function N1(s,e,t){let r=new to;const o=new gt,l=new gt,c=new Ht,f=new BS,h=new zS,p={},g=t.maxTextureSize,x={[ns]:Wn,[Wn]:ns,[Ji]:Ji},v=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:R1,fragmentShader:C1}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const E=new Mi;E.setAttribute("position",new Lr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new sr(E,v),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zl;let y=this.type;this.render=function(N,S,C){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||N.length===0)return;this.type===Ex&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zl);const Y=s.getRenderTarget(),B=s.getActiveCubeFace(),$=s.getActiveMipmapLevel(),se=s.state;se.setBlending(js),se.buffers.depth.getReversed()===!0?se.buffers.color.setClear(0,0,0,0):se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);const V=y!==this.type;V&&S.traverse(function(le){le.material&&(Array.isArray(le.material)?le.material.forEach(oe=>oe.needsUpdate=!0):le.material.needsUpdate=!0)});for(let le=0,oe=N.length;le<oe;le++){const he=N[le],G=he.shadow;if(G===void 0){lt("WebGLShadowMap:",he,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);const q=G.getFrameExtents();o.multiply(q),l.copy(G.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/q.x),o.x=l.x*q.x,G.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/q.y),o.y=l.y*q.y,G.mapSize.y=l.y));const j=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=j,G.map===null||V===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Xa){if(he.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Fi(o.x,o.y,{format:rs,type:ki,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),G.map.texture.name=he.name+".shadowMap",G.map.depthTexture=new Zs(o.x,o.y,xi),G.map.depthTexture.name=he.name+".shadowMapDepth",G.map.depthTexture.format=rr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt}else he.isPointLight?(G.map=new Lf(o.x),G.map.depthTexture=new m0(o.x,Oi)):(G.map=new Fi(o.x,o.y),G.map.depthTexture=new Zs(o.x,o.y,Oi)),G.map.depthTexture.name=he.name+".shadowMap",G.map.depthTexture.format=rr,this.type===zl?(G.map.depthTexture.compareFunction=j?r0:i0,G.map.depthTexture.minFilter=Vn,G.map.depthTexture.magFilter=Vn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==o.x||G.map.height!==o.y)&&G.map.setSize(o.x,o.y);const K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();he.isPointLight!==!0&&G.updateMatrices(he,C);const O=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:C.layers;for(let Q=0;Q<K;Q++){const ke=G.getCamera(Q);if(he.isPointLight){const ne=G.camera,ge=G.matrix,Me=he.distance||ne.far;Me!==ne.far&&(ne.far=Me,ne.updateProjectionMatrix()),Va.setFromMatrixPosition(he.matrixWorld),ne.position.copy(Va),_d.copy(ne.position),_d.add(b1[Q]),ne.up.copy(P1[Q]),ne.lookAt(_d),ne.updateMatrixWorld(),ge.makeTranslation(-Va.x,-Va.y,-Va.z),Sg.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Sg,ne.coordinateSystem,ne.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,Q),s.clear();else{Q===0&&(s.setRenderTarget(G.map),s.clear());const ne=G.getViewport(Q);c.set(l.x*ne.x,l.y*ne.y,l.x*ne.z,l.y*ne.w),se.viewport(c)}r=G.getFrustum(Q),L(S,C,ke,he,O,this.type)}G.isPointLightShadow!==!0&&this.type===Xa&&b(G,C),G.needsUpdate=!1}y=this.type,_.needsUpdate=!1,s.setRenderTarget(Y,B,$)};function b(N,S){const C=e.update(R);v.defines.VSM_SAMPLES!==N.blurSamples&&(v.defines.VSM_SAMPLES=N.blurSamples,M.defines.VSM_SAMPLES=N.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),N.mapPass===null?N.mapPass=new Fi(o.x,o.y,{format:rs,type:ki}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),v.uniforms.shadow_pass.value=N.map.depthTexture,v.uniforms.resolution.value.set(N.map.width,N.map.height),v.uniforms.radius.value=N.radius,s.setRenderTarget(N.mapPass),s.clear(),s.renderBufferDirect(S,null,C,v,R,null),M.uniforms.shadow_pass.value=N.mapPass.texture,M.uniforms.resolution.value.set(N.map.width,N.map.height),M.uniforms.radius.value=N.radius,s.setRenderTarget(N.map),s.clear(),s.renderBufferDirect(S,null,C,M,R,null)}function P(N,S,C,Y){let B=null;const $=C.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if($!==void 0)B=$;else if(B=C.isPointLight===!0?h:f,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const se=B.uuid,V=S.uuid;let le=p[se];le===void 0&&(le={},p[se]=le);let oe=le[V];oe===void 0&&(oe=B.clone(),le[V]=oe,S.addEventListener("dispose",F)),B=oe}if(B.visible=S.visible,B.wireframe=S.wireframe,Y===Xa?B.side=S.shadowSide!==null?S.shadowSide:S.side:B.side=S.shadowSide!==null?S.shadowSide:x[S.side],B.alphaMap=S.alphaMap,B.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,B.map=S.map,B.clipShadows=S.clipShadows,B.clippingPlanes=S.clippingPlanes,B.clipIntersection=S.clipIntersection,B.displacementMap=S.displacementMap,B.displacementScale=S.displacementScale,B.displacementBias=S.displacementBias,B.wireframeLinewidth=S.wireframeLinewidth,B.linewidth=S.linewidth,C.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const se=s.properties.get(B);se.light=C}return B}function L(N,S,C,Y,B,$){if(N.visible===!1)return;if(N.layers.test(B)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&$===Xa)&&(!N.frustumCulled||N.intersectsFrustum(r))){N.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,N.matrixWorld);const le=e.update(N),oe=N.material;if(Array.isArray(oe)){const he=le.groups;for(let G=0,q=he.length;G<q;G++){const j=he[G],K=oe[j.materialIndex];if(K&&K.visible){const O=P(N,K,Y,$);N.onBeforeShadow(s,N,S,C,le,O,j),s.renderBufferDirect(C,null,le,O,N,j),N.onAfterShadow(s,N,S,C,le,O,j)}}}else if(oe.visible){const he=P(N,oe,Y,$);N.onBeforeShadow(s,N,S,C,le,he,null),s.renderBufferDirect(C,null,le,he,N,null),N.onAfterShadow(s,N,S,C,le,he,null)}}const V=N.children;for(let le=0,oe=V.length;le<oe;le++)L(V[le],S,C,Y,B,$)}function F(N){N.target.removeEventListener("dispose",F);for(const C in p){const Y=p[C],B=N.target.uuid;B in Y&&(Y[B].dispose(),delete Y[B])}}}function L1(s,e){function t(){let k=!1;const ce=new Ht;let ve=null;const we=new Ht(0,0,0,0);return{setMask:function(De){ve!==De&&!k&&(s.colorMask(De,De,De,De),ve=De)},setLocked:function(De){k=De},setClear:function(De,Ie,nt,me,ut){ut===!0&&(De*=me,Ie*=me,nt*=me),ce.set(De,Ie,nt,me),we.equals(ce)===!1&&(s.clearColor(De,Ie,nt,me),we.copy(ce))},reset:function(){k=!1,ve=null,we.set(-1,0,0,0)}}}function r(){let k=!1,ce=!1,ve=null,we=null,De=null;return{setReversed:function(Ie){if(ce!==Ie){const nt=e.get("EXT_clip_control");Ie?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),ce=Ie;const me=De;De=null,this.setClear(me)}},getReversed:function(){return ce},setTest:function(Ie){Ie?_e(s.DEPTH_TEST):Ge(s.DEPTH_TEST)},setMask:function(Ie){ve!==Ie&&!k&&(s.depthMask(Ie),ve=Ie)},setFunc:function(Ie){if(ce&&(Ie=iS[Ie]),we!==Ie){switch(Ie){case Ed:s.depthFunc(s.NEVER);break;case wd:s.depthFunc(s.ALWAYS);break;case Td:s.depthFunc(s.LESS);break;case Qa:s.depthFunc(s.LEQUAL);break;case Ad:s.depthFunc(s.EQUAL);break;case Rd:s.depthFunc(s.GEQUAL);break;case Cd:s.depthFunc(s.GREATER);break;case bd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}we=Ie}},setLocked:function(Ie){k=Ie},setClear:function(Ie){De!==Ie&&(De=Ie,ce&&(Ie=1-Ie),s.clearDepth(Ie))},reset:function(){k=!1,ve=null,we=null,De=null,ce=!1}}}function o(){let k=!1,ce=null,ve=null,we=null,De=null,Ie=null,nt=null,me=null,ut=null;return{setTest:function(We){k||(We?_e(s.STENCIL_TEST):Ge(s.STENCIL_TEST))},setMask:function(We){ce!==We&&!k&&(s.stencilMask(We),ce=We)},setFunc:function(We,Fe,ot){(ve!==We||we!==Fe||De!==ot)&&(s.stencilFunc(We,Fe,ot),ve=We,we=Fe,De=ot)},setOp:function(We,Fe,ot){(Ie!==We||nt!==Fe||me!==ot)&&(s.stencilOp(We,Fe,ot),Ie=We,nt=Fe,me=ot)},setLocked:function(We){k=We},setClear:function(We){ut!==We&&(s.clearStencil(We),ut=We)},reset:function(){k=!1,ce=null,ve=null,we=null,De=null,Ie=null,nt=null,me=null,ut=null}}}const l=new t,c=new r,f=new o;let h={};const p=new WeakMap;let g={},x={},v={},M=new WeakMap,E=[],R=null,_=!1,y=null,b=null,P=null,L=null,F=null,N=null,S=null,C=new _t(0,0,0),Y=0,B=!1,$=null,se=null,V=null,le=null,oe=null;const he=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,q=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=q>=1):j.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=q>=2);let K=null,O={};const Q=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),ne=new Ht().fromArray(Q),ge=new Ht().fromArray(ke);function Me(k,ce,ve,we){const De=new Uint8Array(4),Ie=s.createTexture();s.bindTexture(k,Ie),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let nt=0;nt<ve;nt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(ce,0,s.RGBA,1,1,we,0,s.RGBA,s.UNSIGNED_BYTE,De):s.texImage2D(ce+nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,De);return Ie}const Ue={};Ue[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),Ue[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ue[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),f.setClear(0),_e(s.DEPTH_TEST),c.setFunc(Qa),Dt(!1),Cn(_m),_e(s.CULL_FACE),Ot(js);function _e(k){g[k]!==!0&&(s.enable(k),g[k]=!0)}function Ge(k){g[k]!==!1&&(s.disable(k),g[k]=!1)}function yt(k,ce){return k===s.FRAMEBUFFER?v[s.DRAW_FRAMEBUFFER]===ce&&v[s.READ_FRAMEBUFFER]===ce?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ce),v[s.DRAW_FRAMEBUFFER]=ce,v[s.READ_FRAMEBUFFER]=ce,!0):v[k]===ce?!1:(s.bindFramebuffer(k,ce),v[k]=ce,!0)}function et(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),v[k]||null}function wt(k,ce){let ve=E,we=!1;if(k){ve=M.get(ce),ve===void 0&&(ve=[],M.set(ce,ve));const De=k.textures;if(ve.length!==De.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let Ie=0,nt=De.length;Ie<nt;Ie++)ve[Ie]=s.COLOR_ATTACHMENT0+Ie;ve.length=De.length,we=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,we=!0);we&&s.drawBuffers(ve)}function Ct(k){return R!==k?(s.useProgram(k),R=k,!0):!1}const ft={[qs]:s.FUNC_ADD,[Tx]:s.FUNC_SUBTRACT,[Ax]:s.FUNC_REVERSE_SUBTRACT};ft[Rx]=s.MIN,ft[Cx]=s.MAX;const en={[bx]:s.ZERO,[Px]:s.ONE,[Nx]:s.SRC_COLOR,[Bg]:s.SRC_ALPHA,[Ox]:s.SRC_ALPHA_SATURATE,[Ux]:s.DST_COLOR,[Dx]:s.DST_ALPHA,[Lx]:s.ONE_MINUS_SRC_COLOR,[zg]:s.ONE_MINUS_SRC_ALPHA,[Fx]:s.ONE_MINUS_DST_COLOR,[Ix]:s.ONE_MINUS_DST_ALPHA,[kx]:s.CONSTANT_COLOR,[Bx]:s.ONE_MINUS_CONSTANT_COLOR,[zx]:s.CONSTANT_ALPHA,[Hx]:s.ONE_MINUS_CONSTANT_ALPHA};function Ot(k,ce,ve,we,De,Ie,nt,me,ut,We){if(k===js){_===!0&&(Ge(s.BLEND),_=!1);return}if(_===!1&&(_e(s.BLEND),_=!0),k!==wx){if(k!==y||We!==B){if((b!==qs||F!==qs)&&(s.blendEquation(s.FUNC_ADD),b=qs,F=qs),We)switch(k){case $a:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xm:s.blendFunc(s.ONE,s.ONE);break;case Sm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ym:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Rt("WebGLState: Invalid blending: ",k);break}else switch(k){case $a:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xm:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Sm:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ym:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",k);break}P=null,L=null,N=null,S=null,C.set(0,0,0),Y=0,y=k,B=We}return}De=De||ce,Ie=Ie||ve,nt=nt||we,(ce!==b||De!==F)&&(s.blendEquationSeparate(ft[ce],ft[De]),b=ce,F=De),(ve!==P||we!==L||Ie!==N||nt!==S)&&(s.blendFuncSeparate(en[ve],en[we],en[Ie],en[nt]),P=ve,L=we,N=Ie,S=nt),(me.equals(C)===!1||ut!==Y)&&(s.blendColor(me.r,me.g,me.b,ut),C.copy(me),Y=ut),y=k,B=!1}function _n(k,ce){k.side===Ji?Ge(s.CULL_FACE):_e(s.CULL_FACE);let ve=k.side===Wn;ce&&(ve=!ve),Dt(ve),k.blending===$a&&k.transparent===!1?Ot(js):Ot(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),c.setFunc(k.depthFunc),c.setTest(k.depthTest),c.setMask(k.depthWrite),l.setMask(k.colorWrite);const we=k.stencilWrite;f.setTest(we),we&&(f.setMask(k.stencilWriteMask),f.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),f.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),tn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):Ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(k){$!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),$=k)}function Cn(k){k!==yx?(_e(s.CULL_FACE),k!==se&&(k===_m?s.cullFace(s.BACK):k===Mx?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ge(s.CULL_FACE),se=k}function Xt(k){k!==V&&(G&&s.lineWidth(k),V=k)}function tn(k,ce,ve){k?(_e(s.POLYGON_OFFSET_FILL),(le!==ce||oe!==ve)&&(le=ce,oe=ve,c.getReversed()&&(ce=-ce,ve=-ve),s.polygonOffset(ce,ve))):Ge(s.POLYGON_OFFSET_FILL)}function xn(k){k?_e(s.SCISSOR_TEST):Ge(s.SCISSOR_TEST)}function bn(k){k===void 0&&(k=s.TEXTURE0+he-1),K!==k&&(s.activeTexture(k),K=k)}function W(k,ce,ve){ve===void 0&&(K===null?ve=s.TEXTURE0+he-1:ve=K);let we=O[ve];we===void 0&&(we={type:void 0,texture:void 0},O[ve]=we),(we.type!==k||we.texture!==ce)&&(K!==ve&&(s.activeTexture(ve),K=ve),s.bindTexture(k,ce||Ue[k]),we.type=k,we.texture=ce)}function Pn(){const k=O[K];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function It(){try{s.compressedTexImage2D(...arguments)}catch(k){Rt("WebGLState:",k)}}function Nt(){try{s.compressedTexImage3D(...arguments)}catch(k){Rt("WebGLState:",k)}}function be(){try{s.texSubImage2D(...arguments)}catch(k){Rt("WebGLState:",k)}}function Yt(){try{s.texSubImage3D(...arguments)}catch(k){Rt("WebGLState:",k)}}function Je(){try{s.compressedTexSubImage2D(...arguments)}catch(k){Rt("WebGLState:",k)}}function st(){try{s.compressedTexSubImage3D(...arguments)}catch(k){Rt("WebGLState:",k)}}function D(){try{s.texStorage2D(...arguments)}catch(k){Rt("WebGLState:",k)}}function T(){try{s.texStorage3D(...arguments)}catch(k){Rt("WebGLState:",k)}}function J(){try{s.texImage2D(...arguments)}catch(k){Rt("WebGLState:",k)}}function xe(){try{s.texImage3D(...arguments)}catch(k){Rt("WebGLState:",k)}}function pe(k){return x[k]!==void 0?x[k]:s.getParameter(k)}function Ce(k,ce){x[k]!==ce&&(s.pixelStorei(k,ce),x[k]=ce)}function Pe(k){ne.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),ne.copy(k))}function de(k){ge.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),ge.copy(k))}function fe(k,ce){let ve=p.get(ce);ve===void 0&&(ve=new WeakMap,p.set(ce,ve));let we=ve.get(k);we===void 0&&(we=s.getUniformBlockIndex(ce,k.name),s.uniformBlockBinding(ce,we,we),ve.set(k,we))}function Te(k,ce,ve){const De=p.get(ce).get(k);h[De]!==ve&&(s.bindBufferBase(s.UNIFORM_BUFFER,De,ve),h[De]=ve)}function ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),g={},x={},K=null,O={},v={},h={},M=new WeakMap,E=[],R=null,_=!1,y=null,b=null,P=null,L=null,F=null,N=null,S=null,C=new _t(0,0,0),Y=0,B=!1,$=null,se=null,V=null,le=null,oe=null,ne.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),f.reset()}return{buffers:{color:l,depth:c,stencil:f},enable:_e,disable:Ge,bindFramebuffer:yt,getBoundFramebuffer:et,drawBuffers:wt,useProgram:Ct,setBlending:Ot,setMaterial:_n,setFlipSided:Dt,setCullFace:Cn,setLineWidth:Xt,setPolygonOffset:tn,setScissorTest:xn,activeTexture:bn,bindTexture:W,unbindTexture:Pn,compressedTexImage2D:It,compressedTexImage3D:Nt,texImage2D:J,texImage3D:xe,pixelStorei:Ce,getParameter:pe,updateUBOMapping:fe,uniformBlockBinding:Te,texStorage2D:D,texStorage3D:T,texSubImage2D:be,texSubImage3D:Yt,compressedTexSubImage2D:Je,compressedTexSubImage3D:st,scissor:Pe,viewport:de,reset:ze}}function D1(s,e,t,r,o,l,c){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new gt,g=new WeakMap,x=new Set;let v;const M=new WeakMap,E=new Set,R=new FinalizationRegistry(D=>E.delete(D));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(D,T){return _?new OffscreenCanvas(D,T):Ql("canvas")}function b(D,T,J){let xe=1;const pe=st(D);if((pe.width>J||pe.height>J)&&(xe=J/Math.max(pe.width,pe.height)),xe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Ce=Math.floor(xe*pe.width),Pe=Math.floor(xe*pe.height);v===void 0&&(v=y(Ce,Pe));const de=T?y(Ce,Pe):v;return de.width=Ce,de.height=Pe,de.getContext("2d").drawImage(D,0,0,Ce,Pe),lt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ce+"x"+Pe+")."),de}else return"data"in D&&lt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),D;return D}function P(D){return D.type===xi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function L(D){s.generateMipmap(D)}function F(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function N(D,T,J,xe,pe,Ce=!1){if(D!==null){if(s[D]!==void 0)return s[D];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Pe;xe&&(Pe=e.get("EXT_texture_norm16"),Pe||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=T;if(T===s.RED&&(J===s.FLOAT&&(de=s.R32F),J===s.HALF_FLOAT&&(de=s.R16F),J===s.UNSIGNED_BYTE&&(de=s.R8),J===s.UNSIGNED_SHORT&&Pe&&(de=Pe.R16_EXT),J===s.SHORT&&Pe&&(de=Pe.R16_SNORM_EXT)),T===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(de=s.R8UI),J===s.UNSIGNED_SHORT&&(de=s.R16UI),J===s.UNSIGNED_INT&&(de=s.R32UI),J===s.BYTE&&(de=s.R8I),J===s.SHORT&&(de=s.R16I),J===s.INT&&(de=s.R32I)),T===s.RG&&(J===s.FLOAT&&(de=s.RG32F),J===s.HALF_FLOAT&&(de=s.RG16F),J===s.UNSIGNED_BYTE&&(de=s.RG8),J===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RG16_EXT),J===s.SHORT&&Pe&&(de=Pe.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(de=s.RG8UI),J===s.UNSIGNED_SHORT&&(de=s.RG16UI),J===s.UNSIGNED_INT&&(de=s.RG32UI),J===s.BYTE&&(de=s.RG8I),J===s.SHORT&&(de=s.RG16I),J===s.INT&&(de=s.RG32I)),T===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(de=s.RGB8UI),J===s.UNSIGNED_SHORT&&(de=s.RGB16UI),J===s.UNSIGNED_INT&&(de=s.RGB32UI),J===s.BYTE&&(de=s.RGB8I),J===s.SHORT&&(de=s.RGB16I),J===s.INT&&(de=s.RGB32I)),T===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(de=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(de=s.RGBA16UI),J===s.UNSIGNED_INT&&(de=s.RGBA32UI),J===s.BYTE&&(de=s.RGBA8I),J===s.SHORT&&(de=s.RGBA16I),J===s.INT&&(de=s.RGBA32I)),T===s.RGB&&(J===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RGB16_EXT),J===s.SHORT&&Pe&&(de=Pe.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(de=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(de=s.R11F_G11F_B10F)),T===s.RGBA){const fe=Ce?Zl:St.getTransfer(pe);J===s.FLOAT&&(de=s.RGBA32F),J===s.HALF_FLOAT&&(de=s.RGBA16F),J===s.UNSIGNED_BYTE&&(de=fe===Pt?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&Pe&&(de=Pe.RGBA16_EXT),J===s.SHORT&&Pe&&(de=Pe.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(de=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(de=s.RGB5_A1)}return(de===s.R16F||de===s.R32F||de===s.RG16F||de===s.RG32F||de===s.RGBA16F||de===s.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function S(D,T){let J;return D?T===null||T===Oi||T===Ks?J=s.DEPTH24_STENCIL8:T===xi?J=s.DEPTH32F_STENCIL8:T===Ja&&(J=s.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Oi||T===Ks?J=s.DEPTH_COMPONENT24:T===xi?J=s.DEPTH_COMPONENT32F:T===Ja&&(J=s.DEPTH_COMPONENT16),J}function C(D,T){return P(D)===!0||D.isFramebufferTexture&&D.minFilter!==Qt&&D.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function Y(D){const T=new WeakRef(D);r.get(D).__ref=T,E.add(T),R.register(D,T,T)}function B(D){const T=r.get(D).__ref;T!==void 0&&(E.delete(T),R.unregister(T))}function $(D){V(D.target)}function se(D){le(D.target)}function V(D){D.removeEventListener("dispose",$),B(D),he(D),D.isVideoTexture&&g.delete(D),D.isHTMLTexture&&x.delete(D)}function le(D){D.removeEventListener("dispose",se),B(D),q(D)}function oe(){for(const D of E){const T=D.deref();T!==void 0&&(T.isRenderTarget===!0?le(T):V(T))}E.clear(),x.clear()}function he(D){const T=r.get(D);if(T.__webglInit===void 0)return;const J=D.source,xe=M.get(J);if(xe){const pe=xe[T.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&G(D),Object.keys(xe).length===0&&M.delete(J)}r.remove(D)}function G(D){const T=r.get(D);s.deleteTexture(T.__webglTexture);const J=D.source,xe=M.get(J);delete xe[T.__cacheKey],c.memory.textures--}function q(D){const T=r.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();const J=D.depthTexture;if(J&&J.renderTarget===D&&V(J),D.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(T.__webglFramebuffer[pe]))for(let Ce=0;Ce<T.__webglFramebuffer[pe].length;Ce++)s.deleteFramebuffer(T.__webglFramebuffer[pe][Ce]);else s.deleteFramebuffer(T.__webglFramebuffer[pe]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[pe])}else{if(Array.isArray(T.__webglFramebuffer))for(let pe=0;pe<T.__webglFramebuffer.length;pe++)s.deleteFramebuffer(T.__webglFramebuffer[pe]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pe=0;pe<T.__webglColorRenderbuffer.length;pe++)T.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[pe]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const xe=D.textures;for(let pe=0,Ce=xe.length;pe<Ce;pe++){const Pe=r.get(xe[pe]);Pe.__webglTexture&&(s.deleteTexture(Pe.__webglTexture),c.memory.textures--),r.remove(xe[pe])}r.remove(D)}let j=0;function K(){j=0}function O(){return j}function Q(D){j=D}function ke(){const D=j;return D>=o.maxTextures&&lt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+o.maxTextures),j+=1,D}function ne(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function ge(D,T){const J=r.get(D);if(D.isVideoTexture&&Yt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){const xe=D.image;if(xe===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(J,D,T);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+T)}function Me(D,T){const J=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){Ot(J,D,T);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+T)}function Ue(D,T){const J=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){Ot(J,D,T);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+T)}function _e(D,T){const J=r.get(D);if(D.version>0&&J.__version!==D.version){_n(J,D,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+T)}const Ge={[Pd]:s.REPEAT,[tr]:s.CLAMP_TO_EDGE,[Nd]:s.MIRRORED_REPEAT},yt={[Qt]:s.NEAREST,[Wc]:s.NEAREST_MIPMAP_NEAREST,[Mm]:s.NEAREST_MIPMAP_LINEAR,[Vn]:s.LINEAR,[Wx]:s.LINEAR_MIPMAP_NEAREST,[$s]:s.LINEAR_MIPMAP_LINEAR},et={[Yx]:s.NEVER,[s0]:s.ALWAYS,[$x]:s.LESS,[i0]:s.LEQUAL,[Kx]:s.EQUAL,[r0]:s.GEQUAL,[Zx]:s.GREATER,[Qx]:s.NOTEQUAL};function wt(D,T){let J=T.magFilter,xe=T.minFilter;if(T.type===xi&&T.format!==rr&&T.format!==er&&e.has("OES_texture_float_linear")===!1&&((J!==Qt||xe!==Qt&&xe!==Wc)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Qt,xe=xe!==Qt&&xe!==Vn&&T.mipmaps.length>0?Wc:Qt),s.texParameteri(D,s.TEXTURE_WRAP_S,Ge[T.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Ge[T.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Ge[T.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,yt[J]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,yt[xe]),T.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,et[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qt||T.minFilter!==Mm&&T.minFilter!==$s||T.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const pe=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Ct(D,T){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",$),Y(T));const xe=T.source;let pe=M.get(xe);pe===void 0&&(pe={},M.set(xe,pe));const Ce=ne(T);if(Ce!==D.__cacheKey){pe[Ce]===void 0&&(pe[Ce]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,J=!0),pe[Ce].usedTimes++;const Pe=pe[D.__cacheKey];Pe!==void 0&&(pe[D.__cacheKey].usedTimes--,Pe.usedTimes===0&&G(T)),D.__cacheKey=Ce,D.__webglTexture=pe[Ce].texture}return J}function ft(D,T,J){return Math.floor(Math.floor(D/J)/T)}function en(D,T,J,xe){const Ce=D.updateRanges;if(Ce.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,J,xe,T.data);else{Ce.sort((ze,k)=>ze.start-k.start);let Pe=0;for(let ze=1;ze<Ce.length;ze++){const k=Ce[Pe],ce=Ce[ze],ve=k.start+k.count,we=ft(ce.start,T.width,4),De=ft(k.start,T.width,4);ce.start<=ve+1&&we===De&&ft(ce.start+ce.count-1,T.width,4)===we?k.count=Math.max(k.count,ce.start+ce.count-k.start):(++Pe,Ce[Pe]=ce)}Ce.length=Pe+1;const de=t.getParameter(s.UNPACK_ROW_LENGTH),fe=t.getParameter(s.UNPACK_SKIP_PIXELS),Te=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let ze=0,k=Ce.length;ze<k;ze++){const ce=Ce[ze],ve=Math.floor(ce.start/4),we=Math.ceil(ce.count/4),De=ve%T.width,Ie=Math.floor(ve/T.width),nt=we,me=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,De),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(s.TEXTURE_2D,0,De,Ie,nt,me,J,xe,T.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,de),t.pixelStorei(s.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Te)}}function Ot(D,T,J){let xe=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xe=s.TEXTURE_3D);const pe=Ct(D,T),Ce=T.source;t.bindTexture(xe,D.__webglTexture,s.TEXTURE0+J);const Pe=r.get(Ce);if(Ce.version!==Pe.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const me=St.getPrimaries(St.workingColorSpace),ut=T.colorSpace===br?null:St.getPrimaries(T.colorSpace),We=T.colorSpace===br||me===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let fe=b(T.image,!1,o.maxTextureSize);fe=Je(T,fe);const Te=l.convert(T.format,T.colorSpace),ze=l.convert(T.type);let k=N(T.internalFormat,Te,ze,T.normalized,T.colorSpace,T.isVideoTexture);wt(xe,T);let ce;const ve=T.mipmaps,we=T.isVideoTexture!==!0,De=Pe.__version===void 0||pe===!0,Ie=Ce.dataReady,nt=C(T,fe);if(T.isDepthTexture)k=S(T.format===er,T.type),De&&(we?t.texStorage2D(s.TEXTURE_2D,1,k,fe.width,fe.height):t.texImage2D(s.TEXTURE_2D,0,k,fe.width,fe.height,0,Te,ze,null));else if(T.isDataTexture)if(ve.length>0){we&&De&&t.texStorage2D(s.TEXTURE_2D,nt,k,ve[0].width,ve[0].height);for(let me=0,ut=ve.length;me<ut;me++)ce=ve[me],we?Ie&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,ce.width,ce.height,Te,ze,ce.data):t.texImage2D(s.TEXTURE_2D,me,k,ce.width,ce.height,0,Te,ze,ce.data);T.generateMipmaps=!1}else we?(De&&t.texStorage2D(s.TEXTURE_2D,nt,k,fe.width,fe.height),Ie&&en(T,fe,Te,ze)):t.texImage2D(s.TEXTURE_2D,0,k,fe.width,fe.height,0,Te,ze,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){we&&De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,k,ve[0].width,ve[0].height,fe.depth);for(let me=0,ut=ve.length;me<ut;me++)if(ce=ve[me],T.format!==Ui)if(Te!==null)if(we){if(Ie)if(T.layerUpdates.size>0){const We=Jm(ce.width,ce.height,T.format,T.type);for(const Fe of T.layerUpdates){const ot=ce.data.subarray(Fe*We/ce.data.BYTES_PER_ELEMENT,(Fe+1)*We/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,Fe,ce.width,ce.height,1,Te,ot)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,ce.width,ce.height,fe.depth,Te,ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,k,ce.width,ce.height,fe.depth,0,ce.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,ce.width,ce.height,fe.depth,Te,ze,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,k,ce.width,ce.height,fe.depth,0,Te,ze,ce.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{we&&De&&t.texStorage2D(s.TEXTURE_2D,nt,k,ve[0].width,ve[0].height);for(let me=0,ut=ve.length;me<ut;me++)ce=ve[me],T.format!==Ui?Te!==null?we?Ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,ce.width,ce.height,Te,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,me,k,ce.width,ce.height,0,ce.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Ie&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,ce.width,ce.height,Te,ze,ce.data):t.texImage2D(s.TEXTURE_2D,me,k,ce.width,ce.height,0,Te,ze,ce.data)}else if(T.isDataArrayTexture)if(we){if(De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,k,fe.width,fe.height,fe.depth),Ie)if(T.layerUpdates.size>0){const me=Jm(fe.width,fe.height,T.format,T.type);for(const ut of T.layerUpdates){const We=fe.data.subarray(ut*me/fe.data.BYTES_PER_ELEMENT,(ut+1)*me/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ut,fe.width,fe.height,1,Te,ze,We)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Te,ze,fe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,k,fe.width,fe.height,fe.depth,0,Te,ze,fe.data);else if(T.isData3DTexture)we?(De&&t.texStorage3D(s.TEXTURE_3D,nt,k,fe.width,fe.height,fe.depth),Ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Te,ze,fe.data)):t.texImage3D(s.TEXTURE_3D,0,k,fe.width,fe.height,fe.depth,0,Te,ze,fe.data);else if(T.isFramebufferTexture){if(De)if(we)t.texStorage2D(s.TEXTURE_2D,nt,k,fe.width,fe.height);else{let me=fe.width,ut=fe.height;for(let We=0;We<nt;We++)t.texImage2D(s.TEXTURE_2D,We,k,me,ut,0,Te,ze,null),me>>=1,ut>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const me=s.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==me){me.appendChild(fe),x.add(T),me.onpaint=ot=>{const kt=ot.changedElements;for(const Sn of x)kt.includes(Sn.image)&&(Sn.needsUpdate=!0)},me.requestPaint();return}let ut;try{ut=me.getElementImageDefaultSize(fe)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;me.requestPaint();return}const We=Math.ceil(ut.width),Fe=Math.ceil(ut.height);if(We===0||Fe===0)return;(De||D.__width!==We||D.__height!==Fe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,We,Fe,0,s.RGBA,s.UNSIGNED_BYTE,null),D.__width=We,D.__height=Fe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,fe,{width:We,height:Fe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ve.length>0){if(we&&De){const me=st(ve[0]);t.texStorage2D(s.TEXTURE_2D,nt,k,me.width,me.height)}for(let me=0,ut=ve.length;me<ut;me++)ce=ve[me],we?Ie&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Te,ze,ce):t.texImage2D(s.TEXTURE_2D,me,k,Te,ze,ce);T.generateMipmaps=!1}else if(we){if(De){const me=st(fe);t.texStorage2D(s.TEXTURE_2D,nt,k,me.width,me.height)}Ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,ze,fe)}else t.texImage2D(s.TEXTURE_2D,0,k,Te,ze,fe);P(T)&&T.mipmapsAutoUpdate===!0&&L(xe),Pe.__version=Ce.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function _n(D,T,J){if(T.image.length!==6)return;const xe=Ct(D,T),pe=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+J);const Ce=r.get(pe);if(pe.version!==Ce.__version||xe===!0){t.activeTexture(s.TEXTURE0+J);const Pe=St.getPrimaries(St.workingColorSpace),de=T.colorSpace===br?null:St.getPrimaries(T.colorSpace),fe=T.colorSpace===br||Pe===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Te=T.isCompressedTexture||T.image[0].isCompressedTexture,ze=T.image[0]&&T.image[0].isDataTexture,k=[];for(let Fe=0;Fe<6;Fe++)!Te&&!ze?k[Fe]=b(T.image[Fe],!0,o.maxCubemapSize):k[Fe]=ze?T.image[Fe].image:T.image[Fe],k[Fe]=Je(T,k[Fe]);const ce=k[0],ve=l.convert(T.format,T.colorSpace),we=l.convert(T.type);let De=N(T.internalFormat,ve,we,T.normalized,T.colorSpace);const Ie=T.isVideoTexture!==!0,nt=Ce.__version===void 0||xe===!0,me=pe.dataReady;let ut=C(T,ce);wt(s.TEXTURE_CUBE_MAP,T);let We;if(T.isDepthTexture){if(De=S(T.format===er,T.type),nt)if(Ie)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,De,ce.width,ce.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,De,ce.width,ce.height,0,ve,we,null)}else if(Te){Ie&&nt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,De,ce.width,ce.height);for(let Fe=0;Fe<6;Fe++){We=k[Fe].mipmaps;for(let ot=0;ot<We.length;ot++){const kt=We[ot];T.format!==Ui?ve!==null?Ie?me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot,0,0,kt.width,kt.height,ve,kt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot,De,kt.width,kt.height,0,kt.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot,0,0,kt.width,kt.height,ve,we,kt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot,De,kt.width,kt.height,0,ve,we,kt.data)}}}else{if(We=T.mipmaps,Ie&&nt){We.length>0&&ut++;const Fe=st(k[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,De,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(ze){Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,k[Fe].width,k[Fe].height,ve,we,k[Fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,De,k[Fe].width,k[Fe].height,0,ve,we,k[Fe].data);for(let ot=0;ot<We.length;ot++){const Sn=We[ot].image[Fe].image;Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot+1,0,0,Sn.width,Sn.height,ve,we,Sn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot+1,De,Sn.width,Sn.height,0,ve,we,Sn.data)}}else{Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,ve,we,k[Fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,De,ve,we,k[Fe]);for(let ot=0;ot<We.length;ot++){const kt=We[ot];Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot+1,0,0,ve,we,kt.image[Fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,ot+1,De,ve,we,kt.image[Fe])}}}P(T)&&T.mipmapsAutoUpdate===!0&&L(s.TEXTURE_CUBE_MAP),Ce.__version=pe.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Dt(D,T,J,xe,pe,Ce){const Pe=l.convert(J.format,J.colorSpace),de=l.convert(J.type),fe=N(J.internalFormat,Pe,de,J.normalized,J.colorSpace),Te=r.get(T),ze=r.get(J);if(ze.__renderTarget=T,!Te.__hasExternalTextures){const k=Math.max(1,T.width>>Ce),ce=Math.max(1,T.height>>Ce);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ce,fe,k,ce,T.depth,0,Pe,de,null):t.texImage2D(pe,Ce,fe,k,ce,0,Pe,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),be(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,pe,ze.__webglTexture,0,Nt(T)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,pe,ze.__webglTexture,Ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Cn(D,T,J){if(s.bindRenderbuffer(s.RENDERBUFFER,D),T.depthBuffer){const xe=T.depthTexture,pe=xe&&xe.isDepthTexture?xe.type:null,Ce=S(T.stencilBuffer,pe),Pe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;be(T)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(T),Ce,T.width,T.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(T),Ce,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,D)}else{const xe=T.textures;for(let pe=0;pe<xe.length;pe++){const Ce=xe[pe],Pe=l.convert(Ce.format,Ce.colorSpace),de=l.convert(Ce.type),fe=N(Ce.internalFormat,Pe,de,Ce.normalized,Ce.colorSpace);be(T)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt(T),fe,T.width,T.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt(T),fe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,fe,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xt(D,T,J){const xe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=r.get(T.depthTexture);pe.__renderTarget=T;const Ce=xe?T.depthTexture.image[0]:T.depthTexture.image;(!pe.__webglTexture||Ce.width!==T.width||Ce.height!==T.height)&&(Ce.width=T.width,Ce.height=T.height,T.depthTexture.needsUpdate=!0),xe?_e(T.depthTexture,0):ge(T.depthTexture,0);const Pe=pe.__webglTexture,de=Nt(T),fe=xe?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,Te=T.depthTexture.format===er?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===rr)be(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,fe,Pe,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,Te,fe,Pe,0);else if(T.depthTexture.format===er)be(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,fe,Pe,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,Te,fe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tn(D){const T=r.get(D),J=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const xe=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xe){const pe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xe.removeEventListener("dispose",pe)};xe.addEventListener("dispose",pe),T.__depthDisposeCallback=pe}T.__boundDepthTexture=xe}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let xe=0;xe<6;xe++)Xt(T.__webglFramebuffer[xe],D,xe);else D.texture.mipmaps.length>0?Xt(T.__webglFramebuffer[0],D,0):Xt(T.__webglFramebuffer,D,0);else if(J){T.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[xe]),T.__webglDepthbuffer[xe]===void 0)T.__webglDepthbuffer[xe]=s.createRenderbuffer(),Cn(T.__webglDepthbuffer[xe],D,!1);else{const pe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=T.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Ce)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Cn(T.__webglDepthbuffer,D,!1);else{const pe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function xn(D,T,J){const xe=r.get(D);T!==void 0&&Dt(xe.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&tn(D)}function bn(D){const T=D.texture,J=r.get(D),xe=r.get(T);D.addEventListener("dispose",se),Y(D);const pe=D.textures,Ce=D.isWebGLCubeRenderTarget===!0,Pe=pe.length>1;if(Pe||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=T.version,c.memory.textures++),Ce){J.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps.length>0){J.__webglFramebuffer[de]=[];for(let fe=0;fe<T.mipmaps.length;fe++)J.__webglFramebuffer[de][fe]=s.createFramebuffer()}else J.__webglFramebuffer[de]=s.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)J.__webglFramebuffer[de]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let de=0,fe=pe.length;de<fe;de++){const Te=r.get(pe[de]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),c.memory.textures++)}if(D.samples>0&&be(D)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let de=0;de<pe.length;de++){const fe=pe[de];J.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[de]);const Te=l.convert(fe.format,fe.colorSpace),ze=l.convert(fe.type),k=N(fe.internalFormat,Te,ze,fe.normalized,fe.colorSpace,D.isXRRenderTarget===!0),ce=Nt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,k,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,J.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),Cn(J.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),wt(s.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)Dt(J.__webglFramebuffer[de][fe],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,fe);else Dt(J.__webglFramebuffer[de],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);P(T)?L(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let de=0,fe=pe.length;de<fe;de++){const Te=pe[de],ze=r.get(Te);let k=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(k=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(k,ze.__webglTexture),wt(k,Te),Dt(J.__webglFramebuffer,D,Te,s.COLOR_ATTACHMENT0+de,k,0),P(Te)&&L(k)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(de=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,xe.__webglTexture),wt(de,T),T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)Dt(J.__webglFramebuffer[fe],D,T,s.COLOR_ATTACHMENT0,de,fe);else Dt(J.__webglFramebuffer,D,T,s.COLOR_ATTACHMENT0,de,0);P(T)?L(de):T.mipmaps.length>0&&s.texParameteri(de,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&tn(D)}function W(D){const T=D.textures;for(let J=0,xe=T.length;J<xe;J++){const pe=T[J];if(P(pe)&&pe.mipmapsAutoUpdate===!0){const Ce=F(D),Pe=r.get(pe).__webglTexture;t.bindTexture(Ce,Pe),L(Ce),t.unbindTexture()}}}const Pn=[];function It(D){if(D.samples>0){if(be(D)===!1){const T=D.textures,J=D.width,xe=D.height;let pe=s.COLOR_BUFFER_BIT;const Ce=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=r.get(D),de=T.length>1;if(de)for(let Te=0;Te<T.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Te=0;Te<T.length;Te++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Te]);const ze=r.get(T[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ze,0)}s.blitFramebuffer(0,0,J,xe,0,0,J,xe,pe,s.NEAREST),h===!0&&(Pn.length=0,Pn.push(s.COLOR_ATTACHMENT0+Te),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Pn.push(Ce),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let Te=0;Te<T.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Te]);const ze=r.get(T[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&h){const T=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Nt(D){return Math.min(o.maxSamples,D.samples)}function be(D){const T=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Yt(D){const T=c.render.frame;g.get(D)!==T&&(g.set(D,T),D.update())}function Je(D,T){const J=D.colorSpace,xe=D.format,pe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==Kl&&J!==br&&(St.getTransfer(J)===Pt?(xe!==Ui||pe!==Zn)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",J)),T}function st(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(p.width=D.naturalWidth||D.width,p.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(p.width=D.displayWidth,p.height=D.displayHeight):(p.width=D.width,p.height=D.height),p}this.allocateTextureUnit=ke,this.resetTextureUnits=K,this.getTextureUnits=O,this.setTextureUnits=Q,this.setTexture2D=ge,this.setTexture2DArray=Me,this.setTexture3D=Ue,this.setTextureCube=_e,this.rebindTextures=xn,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=tn,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=be,this.dispose=oe}function I1(s,e){function t(r,o=br){let l;const c=St.getTransfer(o);if(r===Zn)return s.UNSIGNED_BYTE;if(r===Sf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===yf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Qg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Jg)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Kg)return s.BYTE;if(r===Zg)return s.SHORT;if(r===Ja)return s.UNSIGNED_SHORT;if(r===xf)return s.INT;if(r===Oi)return s.UNSIGNED_INT;if(r===xi)return s.FLOAT;if(r===ki)return s.HALF_FLOAT;if(r===e0)return s.ALPHA;if(r===t0)return s.RGB;if(r===Ui)return s.RGBA;if(r===rr)return s.DEPTH_COMPONENT;if(r===er)return s.DEPTH_STENCIL;if(r===n0)return s.RED;if(r===Mf)return s.RED_INTEGER;if(r===rs)return s.RG;if(r===Ef)return s.RG_INTEGER;if(r===wf)return s.RGBA_INTEGER;if(r===Vl||r===Wl||r===Xl||r===ql)if(c===Pt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Vl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Wl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Xl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ql)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Vl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Wl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Xl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ql)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ld||r===Dd||r===Id||r===Ud)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Ld)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Dd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Id)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ud)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Fd||r===Od||r===kd||r===Bd||r===zd||r===Yl||r===Hd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Fd||r===Od)return c===Pt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===kd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===Bd)return l.COMPRESSED_R11_EAC;if(r===zd)return l.COMPRESSED_SIGNED_R11_EAC;if(r===Yl)return l.COMPRESSED_RG11_EAC;if(r===Hd)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Gd||r===Vd||r===Wd||r===Xd||r===qd||r===jd||r===Yd||r===$d||r===Kd||r===Zd||r===Qd||r===Jd||r===ef||r===tf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Gd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Vd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Wd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===qd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===jd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Yd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===$d)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Kd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Zd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Qd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Jd)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ef)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===tf)return c===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===nf||r===rf||r===sf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===nf)return c===Pt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===rf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===sf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===af||r===of||r===$l||r===lf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===af)return l.COMPRESSED_RED_RGTC1_EXT;if(r===of)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$l)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===lf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ks?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const U1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F1=`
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

}`;class O1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new g0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new ss({vertexShader:U1,fragmentShader:F1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sr(new su(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k1 extends ls{constructor(e,t){super();const r=this;let o=null,l=1,c=null,f="local-floor",h=1,p=null,g=null,x=null,v=null,M=null,E=null;const R=typeof XRWebGLBinding<"u",_=new O1,y={},b=t.getContextAttributes();let P=null,L=null;const F=[],N=[],S=new gt;let C=null,Y=null;const B=new oi;B.viewport=new Ht;const $=new oi;$.viewport=new Ht;const se=[B,$],V=new XS;let le=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ge=F[ne];return ge===void 0&&(ge=new td,F[ne]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ne){let ge=F[ne];return ge===void 0&&(ge=new td,F[ne]=ge),ge.getGripSpace()},this.getHand=function(ne){let ge=F[ne];return ge===void 0&&(ge=new td,F[ne]=ge),ge.getHandSpace()};function he(ne){const ge=N.indexOf(ne.inputSource);if(ge===-1)return;const Me=F[ge];Me!==void 0&&(Me.update(ne.inputSource,ne.frame,p||c),Me.dispatchEvent({type:ne.type,data:ne.inputSource}))}function G(){o.removeEventListener("select",he),o.removeEventListener("selectstart",he),o.removeEventListener("selectend",he),o.removeEventListener("squeeze",he),o.removeEventListener("squeezestart",he),o.removeEventListener("squeezeend",he),o.removeEventListener("end",G),o.removeEventListener("inputsourceschange",q);for(let ne=0;ne<F.length;ne++){const ge=N[ne];ge!==null&&(N[ne]=null,F[ne].disconnect(ge))}le=null,oe=null,_.reset();for(const ne in y)delete y[ne];if(e.setRenderTarget(P),M=null,v=null,x=null,o=null,L=null,ke.stop(),r.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),Y!==null){const ne=Y.camera;ne.fov=Y.fov,ne.zoom=Y.zoom,ne.updateProjectionMatrix(),Y=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){l=ne,r.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){f=ne,r.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(ne){p=ne},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return x===null&&R&&(x=new XRWebGLBinding(o,t)),x},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(ne){if(o=ne,o!==null){if(P=e.getRenderTarget(),o.addEventListener("select",he),o.addEventListener("selectstart",he),o.addEventListener("selectend",he),o.addEventListener("squeeze",he),o.addEventListener("squeezestart",he),o.addEventListener("squeezeend",he),o.addEventListener("end",G),o.addEventListener("inputsourceschange",q),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ue=null,_e=null;b.depth&&(_e=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=b.stencil?er:rr,Ue=b.stencil?Ks:Oi);const Ge={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:l};x=this.getBinding(),v=x.createProjectionLayer(Ge),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new Fi(v.textureWidth,v.textureHeight,{format:Ui,type:Zn,depthTexture:new Zs(v.textureWidth,v.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,Me),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new Fi(M.framebufferWidth,M.framebufferHeight,{format:Ui,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(h),p=null,c=await o.requestReferenceSpace(f),ke.setContext(o),ke.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(ne){for(let ge=0;ge<ne.removed.length;ge++){const Me=ne.removed[ge],Ue=N.indexOf(Me);Ue>=0&&(N[Ue]=null,F[Ue].disconnect(Me))}for(let ge=0;ge<ne.added.length;ge++){const Me=ne.added[ge];let Ue=N.indexOf(Me);if(Ue===-1){for(let Ge=0;Ge<F.length;Ge++)if(Ge>=N.length){N.push(Me),Ue=Ge;break}else if(N[Ge]===null){N[Ge]=Me,Ue=Ge;break}if(Ue===-1)break}const _e=F[Ue];_e&&_e.connect(Me)}}function j(ne,ge){ge===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ge.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(o===null)return;let ge=ne.near,Me=ne.far;_.texture!==null&&(_.depthNear>0&&(ge=_.depthNear),_.depthFar>0&&(Me=_.depthFar)),V.near=$.near=B.near=ge,V.far=$.far=B.far=Me,(le!==V.near||oe!==V.far)&&(o.updateRenderState({depthNear:V.near,depthFar:V.far}),le=V.near,oe=V.far),V.layers.mask=ne.layers.mask|6,B.layers.mask=V.layers.mask&-5,$.layers.mask=V.layers.mask&-3;const Ue=ne.parent,_e=V.cameras;j(V,Ue);for(let Ge=0;Ge<_e.length;Ge++)j(_e[Ge],Ue);V.projectionMatrix.copy(B.projectionMatrix),V.projectionMatrixInverse.copy(B.projectionMatrixInverse),Y===null&&ne.isPerspectiveCamera&&(Y={camera:ne,fov:ne.fov,zoom:ne.zoom}),K(ne,V,Ue)};function K(ne,ge,Me){Me===null?ne.matrix.copy(ge.matrixWorld):(ne.matrix.copy(Me.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ge.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ge.projectionMatrix),ne.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=cf*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(v===null&&M===null))return h},this.setFoveation=function(ne){h=ne,v!==null&&(v.fixedFoveation=ne),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=ne)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(V)},this.getCameraTexture=function(ne){return y[ne]};let O=null;function Q(ne,ge){if(g=ge.getViewerPose(p||c),E=ge,g!==null){const Me=g.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let Ue=!1;Me.length!==V.cameras.length&&(V.cameras.length=0,Ue=!0);for(let et=0;et<Me.length;et++){const wt=Me[et];let Ct=null;if(M!==null)Ct=M.getViewport(wt);else{const en=x.getViewSubImage(v,wt);Ct=en.viewport,et===0&&(e.setRenderTargetTextures(L,en.colorTexture,en.depthStencilTexture),e.setRenderTarget(L))}let ft=se[et];ft===void 0&&(ft=new oi,ft.layers.enable(et),ft.viewport=new Ht,se[et]=ft),ft.matrix.fromArray(wt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(wt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),et===0&&(V.matrix.copy(ft.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ue===!0&&V.cameras.push(ft)}const _e=o.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&R){x=r.getBinding();const et=x.getDepthInformation(Me[0]);et&&et.isValid&&et.texture&&_.init(et,o.renderState)}if(_e&&_e.includes("camera-access")&&R){e.state.unbindTexture(),x=r.getBinding();for(let et=0;et<Me.length;et++){const wt=Me[et].camera;if(wt){let Ct=y[wt];Ct||(Ct=new g0,y[wt]=Ct);const ft=x.getCameraImage(wt);Ct.sourceTexture=ft}}}}for(let Me=0;Me<F.length;Me++){const Ue=N[Me],_e=F[Me];Ue!==null&&_e!==void 0&&_e.update(Ue,ge,p||c)}O&&O(ne,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),E=null}const ke=new y0;ke.setAnimationLoop(Q),this.setAnimationLoop=function(ne){O=ne},this.dispose=function(){}}}const B1=new Wt,L0=new ct;L0.set(-1,0,0,0,1,0,0,0,1);function z1(s,e){function t(_,y){_.matrixAutoUpdate===!0&&_.updateMatrix(),y.value.copy(_.matrix)}function r(_,y){y.color.getRGB(_.fogColor.value,v0(s)),y.isFog?(_.fogNear.value=y.near,_.fogFar.value=y.far):y.isFogExp2&&(_.fogDensity.value=y.density)}function o(_,y,b,P,L){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?l(_,y):y.isMeshLambertMaterial?(l(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(l(_,y),x(_,y)):y.isMeshPhongMaterial?(l(_,y),g(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(l(_,y),v(_,y),y.isMeshPhysicalMaterial&&M(_,y,L)):y.isMeshMatcapMaterial?(l(_,y),E(_,y)):y.isMeshDepthMaterial?l(_,y):y.isMeshDistanceMaterial?(l(_,y),R(_,y)):y.isMeshNormalMaterial?l(_,y):y.isLineBasicMaterial?(c(_,y),y.isLineDashedMaterial&&f(_,y)):y.isPointsMaterial?h(_,y,b,P):y.isSpriteMaterial?p(_,y):y.isShadowMaterial?(_.color.value.copy(y.color),_.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(_,y){_.opacity.value=y.opacity,y.color&&_.diffuse.value.copy(y.color),y.emissive&&_.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(_.map.value=y.map,t(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.bumpMap&&(_.bumpMap.value=y.bumpMap,t(y.bumpMap,_.bumpMapTransform),_.bumpScale.value=y.bumpScale,y.side===Wn&&(_.bumpScale.value*=-1)),y.normalMap&&(_.normalMap.value=y.normalMap,t(y.normalMap,_.normalMapTransform),_.normalScale.value.copy(y.normalScale),y.side===Wn&&_.normalScale.value.negate()),y.displacementMap&&(_.displacementMap.value=y.displacementMap,t(y.displacementMap,_.displacementMapTransform),_.displacementScale.value=y.displacementScale,_.displacementBias.value=y.displacementBias),y.emissiveMap&&(_.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,_.emissiveMapTransform)),y.specularMap&&(_.specularMap.value=y.specularMap,t(y.specularMap,_.specularMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest);const b=e.get(y),P=b.envMap,L=b.envMapRotation;P&&(_.envMap.value=P,_.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler(L)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(L0),_.reflectivity.value=y.reflectivity,_.ior.value=y.ior,_.refractionRatio.value=y.refractionRatio),y.lightMap&&(_.lightMap.value=y.lightMap,_.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,_.lightMapTransform)),y.aoMap&&(_.aoMap.value=y.aoMap,_.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,_.aoMapTransform))}function c(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,y.map&&(_.map.value=y.map,t(y.map,_.mapTransform))}function f(_,y){_.dashSize.value=y.dashSize,_.totalSize.value=y.dashSize+y.gapSize,_.scale.value=y.scale}function h(_,y,b,P){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.size.value=y.size*b,_.scale.value=P*.5,y.map&&(_.map.value=y.map,t(y.map,_.uvTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function p(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.rotation.value=y.rotation,y.map&&(_.map.value=y.map,t(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function g(_,y){_.specular.value.copy(y.specular),_.shininess.value=Math.max(y.shininess,1e-4)}function x(_,y){y.gradientMap&&(_.gradientMap.value=y.gradientMap)}function v(_,y){_.metalness.value=y.metalness,y.metalnessMap&&(_.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,_.metalnessMapTransform)),_.roughness.value=y.roughness,y.roughnessMap&&(_.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,_.roughnessMapTransform)),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)}function M(_,y,b){_.ior.value=y.ior,y.diffuseRoughness>0&&(_.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),y.sheen>0&&(_.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),_.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(_.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,_.sheenColorMapTransform)),y.sheenRoughnessMap&&(_.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,_.sheenRoughnessMapTransform))),y.clearcoat>0&&(_.clearcoat.value=y.clearcoat,_.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(_.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,_.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(_.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Wn&&_.clearcoatNormalScale.value.negate())),y.dispersion>0&&(_.dispersion.value=y.dispersion),y.retroreflectivity>0&&(_.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(_.iridescence.value=y.iridescence,_.iridescenceIOR.value=y.iridescenceIOR,_.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(_.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,_.iridescenceMapTransform)),y.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),y.transmission>0&&(_.transmission.value=y.transmission,_.transmissionSamplerMap.value=b.texture,_.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(_.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,_.transmissionMapTransform)),_.thickness.value=y.thickness,y.thicknessMap&&(_.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=y.attenuationDistance,_.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(_.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(_.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=y.specularIntensity,_.specularColor.value.copy(y.specularColor),y.specularColorMap&&(_.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,_.specularColorMapTransform)),y.specularIntensityMap&&(_.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,_.specularIntensityMapTransform))}function E(_,y){y.matcap&&(_.matcap.value=y.matcap)}function R(_,y){const b=e.get(y).light;_.referencePosition.value.setFromMatrixPosition(b.matrixWorld),_.nearDistance.value=b.shadow.camera.near,_.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function H1(s,e,t,r){let o={},l={};function c(b,P){const L=P.program;r.uniformBlockBinding(b,L,o[b.id])}function f(b,P){let L=o[b.id];L===void 0&&(E(b),L=h(b),o[b.id]=L,b.addEventListener("dispose",_));const F=P.program;r.updateUBOMapping(b,F);const N=e.render.frame;l[b.id]!==N&&(p(b),l[b.id]=N)}function h(b){const P=s.createBuffer(),L=b.__size,F=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,P),s.bufferData(s.UNIFORM_BUFFER,L,F),s.bindBuffer(s.UNIFORM_BUFFER,null),P}function p(b){const P=o[b.id],L=b.uniforms,F=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let N=0,S=L.length;N<S;N++){const C=L[N];if(Array.isArray(C))for(let Y=0,B=C.length;Y<B;Y++)g(C[Y],N,Y,F);else g(C,N,0,F)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(b,P,L,F){if(v(b,P,L,F)===!0){const N=b.__offset,S=b.value;if(Array.isArray(S)){let C=0;for(let Y=0;Y<S.length;Y++){const B=S[Y],$=R(B,!0);x(B,b.__data,C),C+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else x(S,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,N,b.__data)}}function x(b,P,L){typeof b=="number"||typeof b=="boolean"?P[L]=b:b.isMatrix3?(P[L]=b.elements[0],P[L+1]=b.elements[1],P[L+2]=b.elements[2],P[L+3]=0,P[L+4]=b.elements[3],P[L+5]=b.elements[4],P[L+6]=b.elements[5],P[L+7]=0,P[L+8]=b.elements[6],P[L+9]=b.elements[7],P[L+10]=b.elements[8],P[L+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-L),L):b.toArray(P,L)}function v(b,P,L,F){const N=b.value,S=P+"_"+L;if(Array.isArray(N)){F[S]===void 0&&(F[S]=[]);const C=F[S];let Y=!1;for(let B=0;B<N.length;B++)M(N[B],C,B)===!0&&(Y=!0);return Y}return M(N,F,S)}function M(b,P,L){if(P[L]===void 0)return typeof b=="number"||typeof b=="boolean"?P[L]=b:ArrayBuffer.isView(b)?P[L]=b.slice():P[L]=b.clone(),!0;{const F=P[L];if(typeof b=="number"||typeof b=="boolean"){if(F!==b)return P[L]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(F.equals(b)===!1)return F.copy(b),!0}}return!1}function E(b){const P=b.uniforms;let L=0;const F=16;for(let S=0,C=P.length;S<C;S++){const Y=Array.isArray(P[S])?P[S]:[P[S]];for(let B=0,$=Y.length;B<$;B++){const se=Y[B],V=Array.isArray(se.value)?se.value:[se.value],le=Array.isArray(P[S])||Array.isArray(se.value);let oe=L;for(let G=0,q=V.length;G<q;G++){const j=V[G],K=R(j,le),O=L%F,Q=O%K.boundary,ke=O+Q;L+=Q,ke!==0&&F-ke<K.storage&&(L+=F-ke),G===0&&(oe=L),L+=K.storage}const he=se.type==="int"?Int32Array:se.type==="uint"?Uint32Array:Float32Array;se.__data=new he((L-oe)/Float32Array.BYTES_PER_ELEMENT),se.__offset=oe}}const N=L%F;return N>0&&(L+=F-N),b.__size=L,b.__cache={},this}function R(b,P){const L={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(L.boundary=4,L.storage=4):b.isVector2?(L.boundary=8,L.storage=8):b.isVector3||b.isColor?(L.boundary=16,L.storage=12):b.isVector4?(L.boundary=16,L.storage=16):b.isMatrix3?(L.boundary=16,L.storage=48):b.isMatrix4?(L.boundary=16,L.storage=64):b.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(L.boundary=16,L.storage=b.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function _(b){const P=b.target;P.removeEventListener("dispose",_),s.deleteBuffer(o[P.id]),delete o[P.id],delete l[P.id]}function y(){for(const b in o)s.deleteBuffer(o[b]);o={},l={}}return{bind:c,update:f,dispose:y}}const G1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Di=null;function V1(){return Di===null&&(Di=new PS(G1,16,16,rs,ki),Di.name="DFG_LUT",Di.minFilter=Vn,Di.magFilter=Vn,Di.wrapS=tr,Di.wrapT=tr,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}class W1{constructor(e={}){const{canvas:t=tS(),context:r=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:f=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:v=!1,outputBufferType:M=Zn}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=c;const R=M,_=new Set([wf,Ef,Mf]),y=new Set([Zn,Oi,Ja,Ks,Sf,yf]),b=new Uint32Array(4),P=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]};let F=null,N=null;const S=[],C=[];let Y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let $=!1,se=null,V=null,le=null,oe=null;this._outputColorSpace=ai;let he=0,G=0,q=null,j=-1,K=null;const O=new Ht,Q=new Ht;let ke=null;const ne=new _t(0);let ge=0,Me=t.width,Ue=t.height,_e=1,Ge=null,yt=null;const et=new Ht(0,0,Me,Ue),wt=new Ht(0,0,Me,Ue);let Ct=!1;const ft=new to,en=new Rf;let Ot=!1,_n=!1;const Dt=new Wt,Cn=new ae,Xt=new Ht,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xn=!1;function bn(){return q===null?_e:1}let W=r;function Pn(A,z){return t.getContext(A,z)}let It,Nt,be,Yt,Je,st,D,T,J,xe,pe,Ce,Pe,de,fe,Te,ze,k,ce,ve,we,De,Ie;try{const A={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_f}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),W===null){const z="webgl2";if(W=Pn(z,A),W===null)throw Pn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(A){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Rt("WebGLRenderer: "+A.message),A}function nt(){It=new jE(W),It.init(),we=new I1(W,It),Nt=new FE(W,It,e,we),be=new L1(W,It),Nt.reversedDepthBuffer&&v&&be.buffers.depth.setReversed(!0),V=W.createFramebuffer(),le=W.createFramebuffer(),oe=W.createFramebuffer(),Yt=new KE(W),Je=new _1,st=new D1(W,It,be,Je,Nt,we,Yt),D=new qE(B),T=new YS(W),De=new IE(W,T),J=new YE(W,T,Yt,De),xe=new QE(W,J,T,De,Yt),k=new ZE(W,Nt,st),fe=new OE(Je),pe=new v1(B,D,It,Nt,De,fe),Ce=new z1(B,Je),Pe=new S1,de=new A1(It),ze=new DE(B,D,be,xe,E,h),Te=new N1(B,xe,Nt),Ie=new H1(W,Yt,Nt,be),ce=new UE(W,It,Yt),ve=new $E(W,It,Yt),Yt.programs=pe.programs,B.capabilities=Nt,B.extensions=It,B.properties=Je,B.renderLists=Pe,B.shadowMap=Te,B.state=be,B.info=Yt}R!==Zn&&(Y=new ew(R,t.width,t.height,f,o,l));const me=new k1(B,W);this.xr=me,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const A=It.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=It.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A===void 0||A===_e||(_e=A,this.setSize(Me,Ue,!1))},this.getSize=function(A){return A.set(Me,Ue)},this.setSize=function(A,z,ie=!0){if(me.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=A,Ue=z,t.width=Math.floor(A*_e),t.height=Math.floor(z*_e),ie===!0&&(t.style.width=A+"px",t.style.height=z+"px"),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Me*_e,Ue*_e).floor()},this.setDrawingBufferSize=function(A,z,ie){Me=A,Ue=z,_e=ie,t.width=Math.floor(A*ie),t.height=Math.floor(z*ie),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(R===Zn){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(O)},this.getViewport=function(A){return A.copy(et)},this.setViewport=function(A,z,ie,ee){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,z,ie,ee),be.viewport(O.copy(et).multiplyScalar(bn()).round())},this.getScissor=function(A){return A.copy(wt)},this.setScissor=function(A,z,ie,ee){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,z,ie,ee),be.scissor(Q.copy(wt).multiplyScalar(bn()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(A){be.setScissorTest(Ct=A)},this.setOpaqueSort=function(A){Ge=A},this.setTransparentSort=function(A){yt=A},this.getClearColor=function(A){return A.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,ie=!0){let ee=0;if(A){let Z=!1;if(q!==null){const Ne=q.texture.format;Z=_.has(Ne)}if(Z){const Ne=q.texture.type,Xe=y.has(Ne),Le=ze.getClearColor(),Oe=ze.getClearAlpha(),Qe=Le.r,tt=Le.g,dt=Le.b;Xe?(b[0]=Qe,b[1]=tt,b[2]=dt,b[3]=Oe,W.clearBufferuiv(W.COLOR,0,b)):(P[0]=Qe,P[1]=tt,P[2]=dt,P[3]=Oe,W.clearBufferiv(W.COLOR,0,P))}else ee|=W.COLOR_BUFFER_BIT}z&&(ee|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(ee|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&W.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),se=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Y!==null&&Y.dispose(),ze.dispose(),Pe.dispose(),de.dispose(),st.dispose(),Je.dispose(),D.dispose(),xe.dispose(),J.dispose(),De.dispose(),Ie.dispose(),pe.dispose(),me.dispose(),me.removeEventListener("sessionstart",oo),me.removeEventListener("sessionend",Ei),wi.stop()};function ut(A){A.preventDefault(),Tm("WebGLRenderer: Context Lost."),$=!0}function We(){Tm("WebGLRenderer: Context Restored."),$=!1;const A=Yt.autoReset,z=Te.enabled,ie=Te.autoUpdate,ee=Te.needsUpdate,Z=Te.type;nt(),Yt.autoReset=A,Te.enabled=z,Te.autoUpdate=ie,Te.needsUpdate=ee,Te.type=Z}function Fe(A){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ot(A){const z=A.target;z.removeEventListener("dispose",ot),kt(z)}function kt(A){Sn(A),Je.remove(A)}function Sn(A){const z=Je.get(A).programs;z!==void 0&&(z.forEach(function(ie){pe.releaseProgram(ie)}),(A.isShaderMaterial||A.isNodeMaterial)&&pe.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,ie,ee,Z,Ne){z===null&&(z=tn);const Xe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Le=oa(A,z,ie,ee,Z);be.setMaterial(ee,Xe);let Oe=ie.index,Qe=1;if(ee.wireframe===!0){if(Oe=J.getWireframeAttribute(ie),Oe===void 0)return;Qe=2}const tt=ie.drawRange,dt=ie.attributes.position;let Ye=tt.start*Qe,ht=(tt.start+tt.count)*Qe;Ne!==null&&(Ye=Math.max(Ye,Ne.start*Qe),ht=Math.min(ht,(Ne.start+Ne.count)*Qe)),Oe!==null?(Ye=Math.max(Ye,0),ht=Math.min(ht,Oe.count)):dt!=null&&(Ye=Math.max(Ye,0),ht=Math.min(ht,dt.count));const Ut=ht-Ye;if(Ut<0||Ut===1/0)return;De.setup(Z,ee,Le,ie,Oe);let bt,At=ce;if(Oe!==null&&(bt=T.get(Oe),At=ve,At.setIndex(bt)),Z.isMesh)ee.wireframe===!0?(be.setLineWidth(ee.wireframeLinewidth*bn()),At.setMode(W.LINES)):At.setMode(W.TRIANGLES);else if(Z.isLine){let $t=ee.linewidth;$t===void 0&&($t=1),be.setLineWidth($t*bn()),Z.isLineSegments?At.setMode(W.LINES):Z.isLineLoop?At.setMode(W.LINE_LOOP):At.setMode(W.LINE_STRIP)}else Z.isPoints?At.setMode(W.POINTS):Z.isSprite&&At.setMode(W.TRIANGLES);if(Z.isBatchedMesh)if(It.get("WEBGL_multi_draw"))At.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const $t=Z._multiDrawStarts,qe=Z._multiDrawCounts,an=Z._multiDrawCount,Ke=Oe?T.get(Oe).bytesPerElement:1,Ti=Je.get(ee).currentProgram.getUniforms();for(let on=0;on<an;on++)Ti.setValue(W,"_gl_DrawID",on),At.render($t[on]/Ke,qe[on])}else if(Z.isInstancedMesh)At.renderInstances(Ye,Ut,Z.count);else if(ie.isInstancedBufferGeometry){const $t=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,qe=Math.min(ie.instanceCount,$t);At.renderInstances(Ye,Ut,qe)}else At.render(Ye,Ut)};function us(A,z,ie,ee){se!==null&&A.isNodeMaterial&&se.setObject(ee,A),Ot===!0&&fe.setState(A,ie,!1),A.transparent===!0&&A.side===Ji&&A.forceSinglePass===!1?(A.side=Wn,A.needsUpdate=!0,Fr(A,z,ee),A.side=ns,A.needsUpdate=!0,Fr(A,z,ee),A.side=Ji):Fr(A,z,ee)}this.compile=function(A,z,ie=null){ie===null&&(ie=A),se!==null&&se.renderStart(A,z,ie),N=de.get(ie),N.init(z),C.push(N),ie.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(N.pushLight(Z),Z.castShadow&&N.pushShadow(Z))}),A!==ie&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(N.pushLight(Z),Z.castShadow&&N.pushShadow(Z))}),N.setupLights(),se!==null&&se.updateLights(N.state.lightsArray),_n=this.localClippingEnabled,Ot=fe.init(this.clippingPlanes,_n),Ot===!0&&fe.setGlobalState(this.clippingPlanes,z),se!==null&&Te.render(N.state.shadowsArray,ie,z);const ee=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Ne=Z.material;if(Ne)if(Array.isArray(Ne))for(let Xe=0;Xe<Ne.length;Xe++){const Le=Ne[Xe];us(Le,ie,z,Z),ee.add(Le)}else us(Ne,ie,z,Z),ee.add(Ne)}),N=C.pop(),se!==null&&se.renderEnd(),ee},this.compileAsync=function(A,z,ie=null){const ee=this.compile(A,z,ie);return new Promise(Z=>{function Ne(){if(ee.forEach(function(Xe){const Oe=Je.get(Xe).currentProgram;(Oe===void 0||Oe.isReady())&&ee.delete(Xe)}),ee.size===0){Z(A);return}setTimeout(Ne,10)}It.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let ia=null;function lu(A){ia&&ia(A)}function oo(){wi.stop()}function Ei(){wi.start()}const wi=new y0;wi.setAnimationLoop(lu),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(A){ia=A,me.setAnimationLoop(A),A===null?wi.stop():wi.start()},me.addEventListener("sessionstart",oo),me.addEventListener("sessionend",Ei),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;se!==null&&se.renderStart(A,z);const ie=me.enabled===!0&&me.isPresenting===!0,ee=Y!==null&&(q===null||ie)&&Y.begin(B,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(z),z=me.getCamera()),A.isScene===!0&&A.onBeforeRender(B,A,z,q),N=de.get(A,C.length),N.init(z),N.state.textureUnits=st.getTextureUnits(),C.push(N),Dt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?en.setFromArrayCamera(z):ft.setFromProjectionMatrix(Dt,Si,z.reversedDepth),_n=this.localClippingEnabled,Ot=fe.init(this.clippingPlanes,_n),F=Pe.get(A,S.length),F.init(),S.push(F),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){const Xe=B.xr.getDepthSensingMesh();Xe!==null&&cs(Xe,z,-1/0,B.sortObjects)}cs(A,z,0,B.sortObjects),F.finish(),se!==null&&se.updateLights(N.state.lightsArray),B.sortObjects===!0&&F.sort(Ge,yt),xn=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,xn&&ze.addToRenderList(F,A),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&fe.beginShadows();const Z=N.state.shadowsArray;if(Te.render(Z,A,z),Ot===!0&&fe.endShadows(),(ee&&Y.hasRenderPass())===!1){const Xe=F.opaque,Le=F.transmissive;if(N.setupLights(),z.isArrayCamera){const Oe=z.cameras;if(Le.length>0)for(let Qe=0,tt=Oe.length;Qe<tt;Qe++){const dt=Oe[Qe];ra(Xe,Le,A,dt)}xn&&ze.render(A);for(let Qe=0,tt=Oe.length;Qe<tt;Qe++){const dt=Oe[Qe];lo(F,A,dt,dt.viewport)}}else Le.length>0&&ra(Xe,Le,A,z),xn&&ze.render(A),lo(F,A,z)}q!==null&&G===0&&(st.updateMultisampleRenderTarget(q),st.updateRenderTargetMipmap(q)),ee&&Y.end(B),A.isScene===!0&&A.onAfterRender(B,A,z),De.resetDefaultState(),j=-1,K=null,C.pop(),C.length>0?(N=C[C.length-1],st.setTextureUnits(N.state.textureUnits),Ot===!0&&fe.setGlobalState(B.clippingPlanes,N.state.camera)):N=null,S.pop(),S.length>0?F=S[S.length-1]:F=null,se!==null&&se.renderEnd()};function cs(A,z,ie,ee){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)N.pushLight(A),A.castShadow&&N.pushShadow(A);else if(A.isSprite){const Xe=z.isArrayCamera?en:ft;if(!A.frustumCulled||A.intersectsFrustum(Xe)){ee&&Xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Dt);const Le=xe.update(A),Oe=A.material;Oe.visible&&F.push(A,Le,Oe,ie,Xt.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){const Xe=z.isArrayCamera?en:ft;if(!A.frustumCulled||A.intersectsFrustum(Xe)){const Le=xe.update(A),Oe=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Xt.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Xt.copy(Le.boundingSphere.center)),Xt.applyMatrix4(A.matrixWorld).applyMatrix4(Dt)),Array.isArray(Oe)){const Qe=Le.groups;for(let tt=0,dt=Qe.length;tt<dt;tt++){const Ye=Qe[tt],ht=Oe[Ye.materialIndex];ht&&ht.visible&&F.push(A,Le,ht,ie,Xt.z,Ye,z)}}else Oe.visible&&F.push(A,Le,Oe,ie,Xt.z,null,z)}}}const Ne=A.children;for(let Xe=0,Le=Ne.length;Xe<Le;Xe++)cs(Ne[Xe],z,ie,ee)}function lo(A,z,ie,ee){const{opaque:Z,transmissive:Ne,transparent:Xe}=A;N.setupLightsView(ie),Ot===!0&&fe.setGlobalState(B.clippingPlanes,ie),ee&&be.viewport(O.copy(ee)),Z.length>0&&Ur(Z,z,ie),Ne.length>0&&Ur(Ne,z,ie),Xe.length>0&&Ur(Xe,z,ie),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ra(A,z,ie,ee){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[ee.id]===void 0){const Ye=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[ee.id]=new Fi(1,1,{generateMipmaps:!0,type:Ye?ki:Zn,minFilter:$s,samples:Math.max(4,Nt.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const Ne=N.state.transmissionRenderTarget[ee.id],Xe=ee.viewport||O;Ne.setSize(Xe.z*B.transmissionResolutionScale,Xe.w*B.transmissionResolutionScale);const Le=B.getRenderTarget(),Oe=B.getActiveCubeFace(),Qe=B.getActiveMipmapLevel();B.setRenderTarget(Ne),B.getClearColor(ne),ge=B.getClearAlpha(),ge<1&&B.setClearColor(16777215,.5),B.clear(),xn&&ze.render(ie);const tt=B.toneMapping;B.toneMapping=nr;const dt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),N.setupLightsView(ee),Ot===!0&&fe.setGlobalState(B.clippingPlanes,ee),Ur(A,ie,ee),st.updateMultisampleRenderTarget(Ne),st.updateRenderTargetMipmap(Ne),It.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ht=0,Ut=z.length;ht<Ut;ht++){const bt=z[ht],{object:At,geometry:$t,material:qe,group:an}=bt;if(qe.side===Ji&&At.layers.test(ee.layers)){const Ke=qe.side;qe.side=Wn,qe.needsUpdate=!0,sa(At,ie,ee,$t,qe,an),qe.side=Ke,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(st.updateMultisampleRenderTarget(Ne),st.updateRenderTargetMipmap(Ne))}B.setRenderTarget(Le,Oe,Qe),B.setClearColor(ne,ge),dt!==void 0&&(ee.viewport=dt),B.toneMapping=tt}function Ur(A,z,ie){const ee=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,Ne=A.length;Z<Ne;Z++){const Xe=A[Z],{object:Le,geometry:Oe,group:Qe}=Xe;let tt=Xe.material;tt.allowOverride===!0&&ee!==null&&(tt=ee),Le.layers.test(ie.layers)&&sa(Le,z,ie,Oe,tt,Qe)}}function sa(A,z,ie,ee,Z,Ne){se!==null&&Z.isNodeMaterial&&se.setObject(A,Z),A.onBeforeRender(B,z,ie,ee,Z,Ne),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(B,z,ie,ee,A,Ne),Z.transparent===!0&&Z.side===Ji&&Z.forceSinglePass===!1?(Z.side=Wn,Z.needsUpdate=!0,B.renderBufferDirect(ie,z,ee,Z,A,Ne),Z.side=ns,Z.needsUpdate=!0,B.renderBufferDirect(ie,z,ee,Z,A,Ne),Z.side=Ji):B.renderBufferDirect(ie,z,ee,Z,A,Ne),A.onAfterRender(B,z,ie,ee,Z,Ne)}function aa(A){let z=0;for(const ie of A)ie.texture!==null&&z++;return z}function Fr(A,z,ie){z.isScene!==!0&&(z=tn);const ee=Je.get(A),Z=N.state.lights,Ne=N.state.shadowsArray,Xe=Z.state.version,Le=pe.getParameters(A,Z.state,Ne,z,ie,N.state.lightProbeGridArray),Oe=pe.getProgramCacheKey(Le);let Qe=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,ee.fog=z.fog;const tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=D.get(A.envMap||ee.environment,tt),ee.envMapRotation=ee.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Qe===void 0&&(A.addEventListener("dispose",ot),Qe=new Map,ee.programs=Qe,ee.programVariants=new Map);let dt=Qe.get(Oe);if(dt!==void 0){if(ee.currentProgram===dt&&ee.lightsStateVersion===Xe)return uo(A,Le),dt}else Le.uniforms=pe.getUniforms(A),se!==null&&A.isNodeMaterial&&se.build(A,ie,Le),A.onBeforeCompile(Le,B),dt=pe.acquireProgram(Le,Oe),Qe.set(Oe,dt),ee.uniforms=Le.uniforms;const Ye=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ye.clippingPlanes=fe.uniform),uo(A,Le),ee.needsLights=ds(A),ee.lightsStateVersion=Xe,ee.needsLights&&(Ye.ambientLightColor.value=Z.state.ambient,Ye.sunLights.value=Z.state.sun,Ye.sunLightShadows.value=Z.state.sunShadow,Ye.directionalLights.value=Z.state.directional,Ye.directionalLightShadows.value=Z.state.directionalShadow,Ye.spotLights.value=Z.state.spot,Ye.spotLightShadows.value=Z.state.spotShadow,Ye.rectAreaLights.value=Z.state.rectArea,Ye.ltc_1.value=Z.state.rectAreaLTC1,Ye.ltc_2.value=Z.state.rectAreaLTC2,Ye.pointLights.value=Z.state.point,Ye.pointLightShadows.value=Z.state.pointShadow,Ye.hemisphereLights.value=Z.state.hemi,Ye.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ye.sunShadowCascade.value=Z.state.sunShadowCascade,Ye.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ye.spotLightMatrix.value=Z.state.spotLightMatrix,Ye.spotLightMap.value=Z.state.spotLightMap,Ye.pointShadowMatrix.value=Z.state.pointShadowMatrix),ee.numLightProbeGrids=aa(N.state.lightProbeGridArray),ee.currentProgram=dt,ee.uniformsList=null,dt}function uu(A,z,ie,ee,Z){const Ne=Je.get(A),Xe=Ne.currentProgram.id+","+ee+","+Z;let Le=Ne.programVariants.get(Xe);return Le===void 0?(Le=Fr(A,z,ie),Ne.programVariants.set(Xe,Le)):(Ne.currentProgram=Le,Ne.uniformsList=null,Ne.outputColorSpace=ee,Ne.toneMapping=Z),Le}function Gt(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=jl.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function uo(A,z){const ie=Je.get(A);ie.outputColorSpace=z.outputColorSpace,ie.batching=z.batching,ie.batchingColor=z.batchingColor,ie.instancing=z.instancing,ie.instancingColor=z.instancingColor,ie.instancingMorph=z.instancingMorph,ie.skinning=z.skinning,ie.morphTargets=z.morphTargets,ie.morphNormals=z.morphNormals,ie.morphColors=z.morphColors,ie.morphTargetsCount=z.morphTargetsCount,ie.numClippingPlanes=z.numClippingPlanes,ie.numIntersection=z.numClipIntersection,ie.vertexAlphas=z.vertexAlphas,ie.vertexTangents=z.vertexTangents,ie.toneMapping=z.toneMapping}function oa(A,z,ie,ee,Z){z.isScene!==!0&&(z=tn),st.resetTextureUnits();const Ne=z.fog,Xe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?z.environment:null,Le=q===null?B.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:St.workingColorSpace,Oe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Qe=D.get(ee.envMap||Xe,Oe),tt=ee.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,dt=!!ie.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ye=!!ie.morphAttributes.position,ht=!!ie.morphAttributes.normal,Ut=!!ie.morphAttributes.color;let bt=nr;ee.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(bt=B.toneMapping);const At=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,$t=At!==void 0?At.length:0,qe=Je.get(ee),an=N.state.lights;if(Ot===!0&&(_n===!0||A!==K)){const Mt=A===K&&ee.id===j;fe.setState(ee,A,Mt)}let Ke=!1,Ti=!1;ee.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==an.state.version||Z.isBatchedMesh&&qe.batching===!1||!Z.isBatchedMesh&&qe.batching===!0||Z.isBatchedMesh&&qe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&qe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&qe.instancing===!1||!Z.isInstancedMesh&&qe.instancing===!0||Z.isSkinnedMesh&&qe.skinning===!1||!Z.isSkinnedMesh&&qe.skinning===!0||Z.isInstancedMesh&&qe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&qe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&qe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&qe.instancingMorph===!1&&Z.morphTexture!==null||qe.envMap!==Qe||ee.fog===!0&&qe.fog!==Ne||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==fe.numPlanes||qe.numIntersection!==fe.numIntersection)||qe.vertexAlphas!==tt||qe.vertexTangents!==dt||qe.morphTargets!==Ye||qe.morphNormals!==ht||qe.morphColors!==Ut||qe.morphTargetsCount!==$t||qe.numLightProbeGrids!==aa(N.state.lightProbeGridArray)?Ke=!0:(qe.outputColorSpace!==Le||qe.toneMapping!==bt)&&(Ti=!0):(Ke=!0,qe.__version=ee.version);let on=qe.currentProgram;(Ke===!0||Ti===!0)&&(on=Ti===!0?uu(ee,z,Z,Le,bt):Fr(ee,z,Z),se&&ee.isNodeMaterial&&se.onUpdateProgram(ee,on,qe));let ar=!1,li=!1,Ai=!1;const xt=on.getUniforms(),Kt=qe.uniforms;if(be.useProgram(on.program)&&(ar=!0,li=!0,Ai=!0),ee.id!==j&&(j=ee.id,li=!0),ar||K!==A){be.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(W,"projectionMatrix",A.projectionMatrix),xt.setValue(W,"viewMatrix",A.matrixWorldInverse);const Lt=xt.map.cameraPosition;Lt!==void 0&&Lt.setValue(W,Cn.setFromMatrixPosition(A.matrixWorld)),Nt.logarithmicDepthBuffer&&xt.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&xt.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,li=!0,Ai=!0)}if(qe.needsLights&&(an.state.sunShadowMap.length>0&&xt.setValue(W,"sunShadowMap",an.state.sunShadowMap,st),an.state.directionalShadowMap.length>0&&xt.setValue(W,"directionalShadowMap",an.state.directionalShadowMap,st),an.state.spotShadowMap.length>0&&xt.setValue(W,"spotShadowMap",an.state.spotShadowMap,st),an.state.pointShadowMap.length>0&&xt.setValue(W,"pointShadowMap",an.state.pointShadowMap,st)),Z.isSkinnedMesh){xt.setOptional(W,Z,"bindMatrix"),xt.setOptional(W,Z,"bindMatrixInverse");const Mt=Z.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),xt.setValue(W,"boneTexture",Mt.boneTexture,st))}Z.isBatchedMesh&&(xt.setOptional(W,Z,"batchingTexture"),xt.setValue(W,"batchingTexture",Z._matricesTexture,st),xt.setOptional(W,Z,"batchingIdTexture"),xt.setValue(W,"batchingIdTexture",Z._indirectTexture,st),xt.setOptional(W,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xt.setValue(W,"batchingColorTexture",Z._colorsTexture,st));const yn=ie.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&k.update(Z,ie,on),(li||qe.receiveShadow!==Z.receiveShadow)&&(qe.receiveShadow=Z.receiveShadow,xt.setValue(W,"receiveShadow",Z.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&z.environment!==null&&(Kt.envMapIntensity.value=z.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=V1()),li){if(xt.setValue(W,"toneMappingExposure",B.toneMappingExposure),qe.needsLights&&co(Kt,Ai),Ne&&ee.fog===!0&&Ce.refreshFogUniforms(Kt,Ne),Ce.refreshMaterialUniforms(Kt,ee,_e,Ue,N.state.transmissionRenderTarget[A.id]),qe.needsLights&&qe.numLightProbeGrids>0){const Mt=L;let Lt=0;for(const ln of N.state.lightProbeGridArray)ln.texture!==null&&(Mt.textures[Lt]=ln.texture,Mt.min[Lt]=ln.boundingBox.min,Mt.max[Lt]=ln.boundingBox.max,Mt.resolution[Lt]=ln.resolution,Mt.intensity[Lt]=ln.intensity,Lt++);for(const ln in Mt)Mt[ln].length=Lt;Kt.probesSH.value=Mt.textures,Kt.probesMin.value=Mt.min,Kt.probesMax.value=Mt.max,Kt.probesResolution.value=Mt.resolution,Kt.probesIntensity.value=Mt.intensity}jl.upload(W,Gt(qe),Kt,st)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(jl.upload(W,Gt(qe),Kt,st),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&xt.setValue(W,"center",Z.center),xt.setValue(W,"modelViewMatrix",Z.modelViewMatrix),xt.setValue(W,"normalMatrix",Z.normalMatrix),xt.setValue(W,"modelMatrix",Z.matrixWorld),ee.uniformsGroups!==void 0){const Mt=ee.uniformsGroups;for(let Lt=0,ln=Mt.length;Lt<ln;Lt++){const or=Mt[Lt];Ie.update(or,on),Ie.bind(or,on)}}return on}function co(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function ds(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return he},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,z,ie){const ee=Je.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Je.get(A.texture).__webglTexture=z,Je.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ie,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){const ie=Je.get(A);ie.__webglFramebuffer=z,ie.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,ie=0){q=A,he=z,G=ie;let ee=null,Z=!1,Ne=!1;if(A){const Le=Je.get(A);if(Le.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(W.FRAMEBUFFER,Le.__webglFramebuffer),O.copy(A.viewport),Q.copy(A.scissor),ke=A.scissorTest,be.viewport(O),be.scissor(Q),be.setScissorTest(ke),j=-1;return}else if(Le.__webglFramebuffer===void 0)st.setupRenderTarget(A);else if(Le.__hasExternalTextures)st.rebindTextures(A,Je.get(A.texture).__webglTexture,Je.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const tt=A.depthTexture;if(Le.__boundDepthTexture!==tt){if(tt!==null&&Je.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(A)}}const Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ne=!0);const Qe=Je.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qe[z])?ee=Qe[z][ie]:ee=Qe[z],Z=!0):A.samples>0&&st.useMultisampledRTT(A)===!1?ee=Je.get(A).__webglMultisampledFramebuffer:Array.isArray(Qe)?ee=Qe[ie]:ee=Qe,O.copy(A.viewport),Q.copy(A.scissor),ke=A.scissorTest}else O.copy(et).multiplyScalar(_e).round(),Q.copy(wt).multiplyScalar(_e).round(),ke=Ct;if(ie!==0&&(ee=V),be.bindFramebuffer(W.FRAMEBUFFER,ee)&&be.drawBuffers(A,ee),be.viewport(O),be.scissor(Q),be.setScissorTest(ke),Z){const Le=Je.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,Le.__webglTexture,ie)}else if(Ne){const Le=z;for(let Oe=0;Oe<A.textures.length;Oe++){const Qe=Je.get(A.textures[Oe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Oe,Qe.__webglTexture,ie,Le)}}else if(A!==null&&ie!==0){const Le=Je.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Le.__webglTexture,ie)}j=-1};function fo(A){const z=Je.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Nt.textureFormatReadable(A.format),z.__typeReadable=Nt.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,ie,ee,Z,Ne,Xe,Le=0){if(!(A&&A.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Oe=Oe[Xe]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){const Qe=be.getBoundFramebuffer(W.READ_FRAMEBUFFER);be.bindFramebuffer(W.READ_FRAMEBUFFER,Oe);try{const tt=A.textures[Le],dt=tt.format,Ye=tt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Le);const ht=fo(tt);if(ht.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-ee&&ie>=0&&ie<=A.height-Z&&W.readPixels(z,ie,ee,Z,we.convert(dt),we.convert(Ye),Ne)}finally{be.bindFramebuffer(W.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(A,z,ie,ee,Z,Ne,Xe,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Oe=Oe[Xe]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(z>=0&&z<=A.width-ee&&ie>=0&&ie<=A.height-Z){const Qe=be.getBoundFramebuffer(W.READ_FRAMEBUFFER);be.bindFramebuffer(W.READ_FRAMEBUFFER,Oe);const tt=A.textures[Le],dt=tt.format,Ye=tt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Le);const ht=fo(tt);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ut=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ut),W.bufferData(W.PIXEL_PACK_BUFFER,Ne.byteLength,W.STREAM_READ),W.readPixels(z,ie,ee,Z,we.convert(dt),we.convert(Ye),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(W.READ_FRAMEBUFFER,Qe);const bt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await nS(W,bt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ut),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ne),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ut),W.deleteSync(bt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,ie=0){const ee=Math.pow(2,-ie),Z=Math.floor(A.image.width*ee),Ne=Math.floor(A.image.height*ee),Xe=z!==null?z.x:0,Le=z!==null?z.y:0;st.setTexture2D(A,0),be.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ie,0,0,Xe,Le,Z,Ne),be.unbindTexture()},this.copyTextureToTexture=function(A,z,ie=null,ee=null,Z=0,Ne=0){let Xe,Le,Oe,Qe,tt,dt,Ye,ht,Ut;const bt=A.isCompressedTexture?A.mipmaps[Ne]:A.image;if(ie!==null)Xe=ie.max.x-ie.min.x,Le=ie.max.y-ie.min.y,Oe=ie.isBox3?ie.max.z-ie.min.z:1,Qe=ie.min.x,tt=ie.min.y,dt=ie.isBox3?ie.min.z:0;else{const xt=Math.pow(2,-Z);Xe=Math.floor(A.width*xt),Le=Math.floor(A.height*xt),A.isDataArrayTexture?Oe=bt.depth:A.isData3DTexture?Oe=Math.floor(bt.depth*xt):Oe=1,Qe=0,tt=0,dt=0}ee!==null?(Ye=ee.x,ht=ee.y,Ut=ee.z):(Ye=0,ht=0,Ut=0);const At=we.convert(z.format),$t=we.convert(z.type);let qe;z.isData3DTexture?(st.setTexture3D(z,0),qe=W.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(st.setTexture2DArray(z,0),qe=W.TEXTURE_2D_ARRAY):(st.setTexture2D(z,0),qe=W.TEXTURE_2D),be.activeTexture(W.TEXTURE0),be.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,z.flipY),be.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),be.pixelStorei(W.UNPACK_ALIGNMENT,z.unpackAlignment);const an=be.getParameter(W.UNPACK_ROW_LENGTH),Ke=be.getParameter(W.UNPACK_IMAGE_HEIGHT),Ti=be.getParameter(W.UNPACK_SKIP_PIXELS),on=be.getParameter(W.UNPACK_SKIP_ROWS),ar=be.getParameter(W.UNPACK_SKIP_IMAGES);be.pixelStorei(W.UNPACK_ROW_LENGTH,bt.width),be.pixelStorei(W.UNPACK_IMAGE_HEIGHT,bt.height),be.pixelStorei(W.UNPACK_SKIP_PIXELS,Qe),be.pixelStorei(W.UNPACK_SKIP_ROWS,tt),be.pixelStorei(W.UNPACK_SKIP_IMAGES,dt);const li=A.isDataArrayTexture||A.isData3DTexture,Ai=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const xt=Je.get(A),Kt=Je.get(z),yn=Je.get(xt.__renderTarget),Mt=Je.get(Kt.__renderTarget);be.bindFramebuffer(W.READ_FRAMEBUFFER,yn.__webglFramebuffer),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Lt=0;Lt<Oe;Lt++)li&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Je.get(A).__webglTexture,Z,dt+Lt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Je.get(z).__webglTexture,Ne,Ut+Lt)),W.blitFramebuffer(Qe,tt,Qe+Xe,tt+Le,Ye,ht,Ye+Xe,ht+Le,W.DEPTH_BUFFER_BIT,W.NEAREST);be.bindFramebuffer(W.READ_FRAMEBUFFER,null),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Je.has(A)){const xt=Je.get(A),Kt=Je.get(z);be.bindFramebuffer(W.READ_FRAMEBUFFER,le),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,oe);for(let yn=0;yn<Oe;yn++)li?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xt.__webglTexture,Z,dt+yn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xt.__webglTexture,Z),Ai?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Kt.__webglTexture,Ne,Ut+yn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Kt.__webglTexture,Ne),Z!==0?W.blitFramebuffer(Qe,tt,Qe+Xe,tt+Le,Ye,ht,Ye+Xe,ht+Le,W.COLOR_BUFFER_BIT,W.NEAREST):Ai?W.copyTexSubImage3D(qe,Ne,Ye,ht,Ut+yn,Qe,tt,Xe,Le):W.copyTexSubImage2D(qe,Ne,Ye,ht,Qe,tt,Xe,Le);be.bindFramebuffer(W.READ_FRAMEBUFFER,null),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ai?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(qe,Ne,Ye,ht,Ut,Xe,Le,Oe,At,$t,bt.data):z.isCompressedArrayTexture?W.compressedTexSubImage3D(qe,Ne,Ye,ht,Ut,bt.width,bt.height,Oe,At,bt.data):W.texSubImage3D(qe,Ne,Ye,ht,Ut,Xe,Le,Oe,At,$t,bt):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ne,Ye,ht,Xe,Le,At,$t,bt.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ne,Ye,ht,bt.width,bt.height,At,bt.data):W.texSubImage2D(W.TEXTURE_2D,Ne,Ye,ht,Xe,Le,At,$t,bt);be.pixelStorei(W.UNPACK_ROW_LENGTH,an),be.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ke),be.pixelStorei(W.UNPACK_SKIP_PIXELS,Ti),be.pixelStorei(W.UNPACK_SKIP_ROWS,on),be.pixelStorei(W.UNPACK_SKIP_IMAGES,ar),Ne===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&W.generateMipmap(qe),be.unbindTexture()},this.initRenderTarget=function(A){Je.get(A).__webglFramebuffer===void 0&&st.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?st.setTextureCube(A,0):A.isData3DTexture?st.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?st.setTexture2DArray(A,0):st.setTexture2D(A,0),be.unbindTexture()},this.resetState=function(){he=0,G=0,q=null,be.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}const X1=()=>{const s=Re.useRef(null);return Re.useEffect(()=>{var he;const e=s.current;if(!e)return;const t=typeof window<"u"&&((he=window.matchMedia)==null?void 0:he.call(window,"(prefers-reduced-motion: reduce)").matches),r=e.clientWidth||window.innerWidth,o=e.clientHeight||680,l=new SS,c=new oi(42,r/o,.1,100);c.position.set(0,.2,6.4);const f=new W1({antialias:!0,alpha:!0,powerPreference:"high-performance"});f.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),f.setSize(r,o),e.innerHTML="",e.appendChild(f.domElement),l.add(new WS(16775149,2.2));const h=new VS(16777215,1.8);h.position.set(4,6,5),l.add(h);const p=new Qm(16486972,5.5,18);p.position.set(2.5,1.5,3.5),l.add(p);const g=new Qm(16622767,4,18);g.position.set(-3,-1,3),l.add(g);const x=new qa;x.position.set(2.1,0,0),l.add(x);const v=new bf(1.45,.36,180,32,2,3),M=new jm({color:16628340,emissive:16701354,emissiveIntensity:.22,roughness:.22,metalness:.05,clearcoat:1,clearcoatRoughness:.12,transparent:!0,opacity:.58}),E=new sr(v,M);x.add(E);const R=[{r:.42,x:-2.2,y:1.25,z:-.6,color:16347926,opacity:.35},{r:.26,x:1.9,y:-1.35,z:.4,color:16478597,opacity:.32},{r:.55,x:-4.2,y:-.8,z:-1.8,color:16628340,opacity:.3}],_=[],y=[];R.forEach((G,q)=>{const j=new Cf(G.r,32,32),K=new jm({color:G.color,roughness:.18,clearcoat:.9,transparent:!0,opacity:G.opacity}),O=new sr(j,K);O.position.set(G.x,G.y,G.z),O.userData={baseY:G.y,idx:q},x.add(O),_.push(O),y.push(j,K)});const b=75,P=new Float32Array(b*3);for(let G=0;G<b;G++)P[G*3]=(Math.random()-.5)*12,P[G*3+1]=(Math.random()-.5)*6,P[G*3+2]=(Math.random()-.5)*4;const L=new Mi;L.setAttribute("position",new Lr(P,3));const F=new h0({color:15357964,size:.065,transparent:!0,opacity:.32}),N=new LS(L,F);l.add(N);let S=0,C=0,Y=0;const B=()=>{S=Math.min(1,window.scrollY/Math.max(1,window.innerHeight*1.4))},$=G=>{C=G.clientX/window.innerWidth*2-1,Y=-(G.clientY/window.innerHeight)*2+1},se=()=>{if(!e)return;const G=e.clientWidth||window.innerWidth,q=e.clientHeight||680;c.aspect=G/q,c.updateProjectionMatrix(),f.setSize(G,q)};window.addEventListener("scroll",B,{passive:!0}),window.addEventListener("mousemove",$,{passive:!0}),window.addEventListener("resize",se);const V=new qS;let le=0;const oe=()=>{le=requestAnimationFrame(oe);const G=V.getElapsedTime();t||(x.position.x=2-S*1.8+C*.25,x.position.y=Math.sin(G*.6)*.14-S*.6+Y*.18,E.rotation.y=G*.18+S*1.4,E.rotation.x=G*.11+Y*.2,_.forEach(q=>{const j=q.userData.idx||0;q.position.y=q.userData.baseY+Math.sin(G*.9+j*1.4)*.18}),N.rotation.y=G*.03+C*.08),f.render(l,c)};return oe(),()=>{cancelAnimationFrame(le),window.removeEventListener("scroll",B),window.removeEventListener("mousemove",$),window.removeEventListener("resize",se),v.dispose(),M.dispose(),y.forEach(G=>G.dispose()),L.dispose(),F.dispose(),f.dispose()}},[]),I.jsx("div",{ref:s,className:"absolute inset-0 pointer-events-none overflow-hidden","aria-hidden":"true"})},Wa=[{id:"quantra",name:"Spark Life OS",category:"personal",sourceLabel:"Offline-First Android App",plainBenefit:"Private finance, workouts & wellness — 100% on your phone",description:"An all-in-one personal command centre for daily spending, fitness routines, and wellness tracking. Your data stays strictly on your device with optional Google Drive backup and zero central server.",realOutcome:"Zero Central Server · On-Device Privacy",linkUrl:"https://github.com/varunst26official-alt/Quantra-Life-OS-",hasLiveTry:!0},{id:"menuza",name:"SeptaMenu",category:"business",sourceLabel:"Digital QR Menu & Catering",plainBenefit:"Turns printed menus into a real flip-book in English & Tamil",description:"Customers scan a table QR code with zero app install, flip through dishes with real photos, build catering banana-leaf quotes, and send neat order requests straight to WhatsApp.",realOutcome:"Printable QR Stickers · WhatsApp Orders",linkUrl:"https://github.com/varunst26official-alt/SeptaMenu",hasLiveTry:!0},{id:"eventza",name:"SeptaEvents",category:"business",sourceLabel:"Events & Celebrations",plainBenefit:"3-step instant quote builder for event vendors (EN / தமிழ்)",description:"Built for wedding photographers, decorators, makeup artists & caterers — branded storefront via 1 QR or bio link, 3-step interactive estimate builder, and structured WhatsApp booking inquiries in under 60 seconds.",realOutcome:"3-Step ₹ Quote · WhatsApp Bookings",linkUrl:"https://github.com/varunst26official-alt/septaspark-social-launch",hasLiveTry:!0}];/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q1=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),D0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var j1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y1=Re.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:c,...f},h)=>Re.createElement("svg",{ref:h,...j1,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:D0("lucide",o),...f},[...c.map(([p,g])=>Re.createElement(p,g)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fn=(s,e)=>{const t=Re.forwardRef(({className:r,...o},l)=>Re.createElement(Y1,{ref:l,iconNode:e,className:D0(`lucide-${q1(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=Fn("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=Fn("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0=Fn("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U0=Fn("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $1=Fn("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const es=Fn("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K1=Fn("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z1=Fn("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q1=Fn("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J1=Fn("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eT=Fn("MessageSquareHeart",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M14.8 7.5a1.84 1.84 0 0 0-2.6 0l-.2.3-.3-.3a1.84 1.84 0 1 0-2.4 2.8L12 13l2.7-2.7c.9-.9.8-2.1.1-2.8",key:"1blaws"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0=Fn("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tT=Fn("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pf=Fn("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nT=Fn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),iT=({slug:s,name:e,onRequestSimilar:t})=>{const[r,o]=Re.useState("Coffee & Tiffin · ₹180 · Food"),[l,c]=Re.useState(["Morning Walk · 4,800 steps · Done","Groceries · ₹640 · Personal"]),[f,h]=Re.useState(2),[p,g]=Re.useState(50),x=()=>{r.trim()&&(c(M=>[r.trim(),...M].slice(0,4)),o(""))},v=s.toLowerCase();return I.jsxs("div",{className:"rounded-2xl border border-[#F2D5C4] bg-white p-6 sm:p-7 space-y-4 shadow-sm text-[#1F1D1B]",children:[I.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-[#F5E6DC]",children:[I.jsxs("div",{className:"flex items-center gap-2 text-[#EA580C] text-xs font-bold uppercase tracking-wider",children:[I.jsx(F0,{className:"w-4 h-4"}),I.jsxs("span",{children:["Interactive Preview · ",e]})]}),t&&I.jsx("button",{type:"button",onClick:()=>t(e),className:"text-xs font-bold text-[#EA580C] hover:underline",children:"Want this for your business? Request Preview →"})]}),v.includes("quantra")?I.jsxs("div",{className:"space-y-3",children:[I.jsxs("div",{className:"flex items-center gap-2 text-base font-bold",children:[I.jsx(pf,{className:"w-4 h-4 text-[#EA580C]"}),I.jsx("span",{children:"On-Device Daily Log Preview (Zero Server)"})]}),I.jsx("p",{className:"text-sm text-[#6B5E57]",children:"Try adding a quick expense or habit note — just like Spark Life OS, everything stays local in your browser with zero account required:"}),I.jsxs("div",{className:"flex flex-wrap gap-2",children:[I.jsx("input",{value:r,onChange:M=>o(M.target.value),placeholder:"e.g. Fuel · ₹500 · Commute",className:"flex-1 min-w-[220px] rounded-xl bg-[#FFF9F5] border border-[#EED6C8] p-3 text-xs text-[#1F1D1B]"}),I.jsx("button",{type:"button",onClick:x,className:"px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors",children:"Save Locally"})]}),I.jsx("div",{className:"space-y-1.5 pt-1",children:l.map((M,E)=>I.jsxs("div",{className:"p-2.5 rounded-xl bg-[#FFF9F5] border border-[#F2DFD3] text-xs flex items-center gap-2",children:[I.jsx(es,{className:"w-3.5 h-3.5 text-emerald-600 shrink-0"}),I.jsx("span",{children:M})]},E))})]}):v.includes("menuza")?I.jsxs("div",{className:"space-y-3",children:[I.jsxs("div",{className:"flex items-center gap-2 text-base font-bold",children:[I.jsx(I0,{className:"w-4 h-4 text-[#EA580C]"}),I.jsx("span",{children:"Instant SeptaMenu Order Request Preview"})]}),I.jsx("p",{className:"text-sm text-[#6B5E57]",children:"Adjust quantity to see the clean WhatsApp order message customers send straight to the restaurant desk:"}),I.jsxs("div",{className:"p-4 rounded-xl bg-[#FFF9F5] border border-[#EED6C8] flex items-center justify-between flex-wrap gap-4",children:[I.jsxs("div",{children:[I.jsx("div",{className:"text-xs font-bold text-[#1F1D1B]",children:"Masala Dosa (மசாலா தோசை)"}),I.jsxs("div",{className:"text-xs text-[#6B5E57]",children:["₹110 each · Subtotal: ₹",f*110]})]}),I.jsxs("div",{className:"flex items-center gap-2",children:[I.jsx("button",{type:"button",onClick:()=>h(M=>Math.max(1,M-1)),className:"w-8 h-8 rounded-full bg-white border border-[#EED6C8] font-bold text-sm hover:border-[#EA580C]",children:"-"}),I.jsx("span",{className:"w-6 text-center font-bold text-sm",children:f}),I.jsx("button",{type:"button",onClick:()=>h(M=>M+1),className:"w-8 h-8 rounded-full bg-[#EA580C] text-white font-bold text-sm hover:bg-[#C2410C]",children:"+"})]})]}),I.jsxs("div",{className:"p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium",children:["WhatsApp Preview: “Table T04 — ",f,"x Masala Dosa (₹",f*110,"). Please confirm!”"]})]}):I.jsxs("div",{className:"space-y-3",children:[I.jsxs("div",{className:"flex items-center gap-2 text-base font-bold",children:[I.jsx(U0,{className:"w-4 h-4 text-[#EA580C]"}),I.jsx("span",{children:"SeptaEvents Guest Booklet & Catering Estimate"})]}),I.jsx("p",{className:"text-sm text-[#6B5E57]",children:"Slide guest count to preview how SeptaEvents organizes your schedule, venue pin, and meal estimate inside one scannable link:"}),I.jsxs("div",{className:"p-4 rounded-xl bg-[#FFF9F5] border border-[#EED6C8] space-y-2",children:[I.jsxs("div",{className:"flex justify-between text-xs font-bold",children:[I.jsx("span",{children:"Expected Guests"}),I.jsxs("span",{className:"text-[#EA580C]",children:[p," guests"]})]}),I.jsx("input",{type:"range",min:20,max:500,step:10,value:p,onChange:M=>g(Number(M.target.value)),className:"w-full accent-[#EA580C]"}),I.jsxs("div",{className:"text-xs text-[#5A4D46]",children:["Estimated banquet meals: ",I.jsxs("strong",{children:["₹",(p*350).toLocaleString("en-IN")]})," (sample ₹350/plate) · 1 QR standee covers all event updates."]})]})]})]})},Ya="septasparktechnology@gmail.com",rT=`https://formsubmit.co/ajax/${Ya}`,sT=({presetScope:s,presetMessage:e})=>{const[t,r]=Re.useState(""),[o,l]=Re.useState(""),[c,f]=Re.useState(""),[h,p]=Re.useState("SeptaMenu — Digital Flip-Book Menu"),[g,x]=Re.useState(""),[v,M]=Re.useState("idle"),[E,R]=Re.useState(""),[_,y]=Re.useState(!1);Re.useEffect(()=>{s&&p(s),e&&x(e)},[s,e]);const b=()=>`[SeptaSpark Inquiry] ${h} — ${c||t||"New Client"}`,P=()=>[`Name: ${t||"N/A"}`,`Reply Email: ${o||"N/A"}`,`Business / Event: ${c||"N/A"}`,`Product: ${h}`,"","Details:",g||"(No additional notes provided)"].join(`
`),L=`mailto:${Ya}?subject=${encodeURIComponent(b())}&body=${encodeURIComponent(P())}`,F=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(Ya)}&su=${encodeURIComponent(b())}&body=${encodeURIComponent(P())}`,N=async C=>{C.preventDefault(),M("sending"),R("");try{(await fetch(rT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({name:t,email:o,company:c,scope:h,message:g,_subject:b()})})).ok?M("sent"):(M("error"),R("Replace TARGET_GMAIL in GmailInquiryConnector.tsx with your real SeptaSpark email to activate direct sending."))}catch{M("error"),R("Direct send requires replacing TARGET_GMAIL with your real email address. You can also copy the message below.")}},S=async()=>{await navigator.clipboard.writeText(`To: ${Ya}
Subject: ${b()}

${P()}`),y(!0),setTimeout(()=>y(!1),2e3)};return v==="sent"?I.jsxs("div",{className:"p-8 rounded-2xl bg-white border border-[#F2D5C4] shadow-md space-y-4",children:[I.jsxs("div",{className:"inline-flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold uppercase",children:[I.jsx(es,{className:"w-4 h-4"}),I.jsx("span",{children:"Inquiry Sent"})]}),I.jsx("h3",{className:"text-2xl font-extrabold text-[#1F1D1B]",children:"Thanks for reaching out!"}),I.jsx("p",{className:"text-sm text-[#5A4D46]",children:"We'll reply with a tailored preview plan shortly."}),I.jsx("button",{type:"button",onClick:()=>M("idle"),className:"px-4 py-2 text-xs font-bold uppercase tracking-wider border border-[#EED6C8] rounded-full hover:bg-[#EA580C] hover:text-white transition-colors",children:"Send Another Inquiry"})]}):I.jsx("div",{className:"p-6 sm:p-8 rounded-2xl bg-white border border-[#F2D5C4] space-y-5 shadow-lg shadow-orange-950/5",children:I.jsxs("form",{onSubmit:N,className:"space-y-5",children:[I.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-2 border-b border-neutral-200 pb-4",children:[I.jsxs("div",{className:"flex items-center gap-2",children:[I.jsx(J1,{className:"w-4 h-4 text-[#EA580C]"}),I.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#1F1D1B]",children:["Direct Inquiry → ",Ya]})]}),I.jsx("span",{className:"text-[11px] font-mono text-[#6B5E57]",children:"Direct Inbox + Gmail Web Ready"})]}),I.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[I.jsxs("label",{className:"block space-y-1",children:[I.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Your Name *"}),I.jsx("input",{required:!0,value:t,onChange:C=>r(C.target.value),placeholder:"Arun Kumar",className:"w-full px-3.5 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]"})]}),I.jsxs("label",{className:"block space-y-1",children:[I.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Email *"}),I.jsx("input",{required:!0,type:"email",value:o,onChange:C=>l(C.target.value),placeholder:"you@example.com",className:"w-full px-3.5 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]"})]})]}),I.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[I.jsxs("label",{className:"block space-y-1",children:[I.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Business / Event"}),I.jsx("input",{value:c,onChange:C=>f(C.target.value),placeholder:"Cafe / Event Name",className:"w-full px-3.5 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]"})]}),I.jsxs("label",{className:"block space-y-1",children:[I.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Product"}),I.jsxs("select",{value:h,onChange:C=>p(C.target.value),className:"w-full px-3 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]",children:[I.jsx("option",{children:"SeptaMenu — Digital Flip-Book Menu"}),I.jsx("option",{children:"Spark Life OS — Private Android App"}),I.jsx("option",{children:"SeptaEvents — Digital Event Booklet"})]})]})]}),I.jsxs("label",{className:"block space-y-1",children:[I.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Project Details *"}),I.jsx("textarea",{required:!0,rows:4,value:g,onChange:C=>x(C.target.value),placeholder:"Tell us about your menu, app needs, or upcoming event...",className:"w-full px-3.5 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]"})]}),v==="error"&&I.jsxs("div",{className:"p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2 text-xs text-amber-900",children:[I.jsx($1,{className:"w-4 h-4 shrink-0 mt-0.5 text-amber-700"}),I.jsx("span",{children:E})]}),I.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-1",children:[I.jsxs("button",{type:"submit",disabled:v==="sending",className:"inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold transition-colors disabled:opacity-60",children:[I.jsx(tT,{className:"w-4 h-4"}),I.jsx("span",{children:v==="sending"?"Sending...":"Send Inquiry Now"})]}),I.jsxs("a",{href:F,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-[#1F1D1B] hover:bg-[#EA580C] text-white text-xs font-bold transition-colors",children:[I.jsx(Q1,{className:"w-3.5 h-3.5"}),I.jsx("span",{children:"Gmail Web"})]}),I.jsx("a",{href:L,className:"inline-flex items-center gap-1.5 px-3.5 py-3 rounded-full border border-[#EED6C8] text-[#1F1D1B] hover:border-[#EA580C] text-xs font-bold transition-colors",children:I.jsx("span",{children:"Mail App"})}),I.jsxs("button",{type:"button",onClick:S,className:"inline-flex items-center gap-1.5 px-3.5 py-3 rounded-full border border-[#EED6C8] text-[#1F1D1B] hover:border-[#EA580C] text-xs font-bold transition-colors",children:[I.jsx(Z1,{className:"w-3.5 h-3.5"}),I.jsx("span",{children:_?"Copied!":"Copy Brief"})]})]})]})})},xd=[{id:"menuza",label:"Customers pinch-zoom a heavy PDF menu or price list on phones",demoId:"menuza",scope:"SeptaMenu — Digital Flip-Book Menu",timeline:"Live phone preview first · Zero app install",reply:"SeptaMenu turns your printed menu into a tactile burgundy-and-gold flip-book in English and Tamil, complete with printable QR table standees and 1-tap WhatsApp order requests."},{id:"quantra",label:"I want to track money, workouts & habits without cloud servers",demoId:"quantra",scope:"Spark Life OS — Private Android App",timeline:"100% on-device · Optional Google Drive backup",reply:"Spark Life OS keeps your personal finances, workouts, and wellness data strictly on your phone with zero central server, zero ads, and optional private backup."},{id:"eventza",label:"Guests keep losing event schedules, venue pins & menus in PDFs",demoId:"eventza",scope:"SeptaEvents — Digital Event Booklet",timeline:"1 QR scan · Instant updates",reply:"SeptaEvents brings every event detail—schedules, Google Maps pins, meal options, and catering estimates—into one calm mobile booklet guests open with a single scan."}],aT=[{step:"01 · Live Working Proof First",title:"Inspect Before Committing",detail:"For menus, catalogs, or event booklets, we build a working preview tailored to your name and content so you test it right on your phone first."},{step:"02 · Privacy-First Design",title:"Zero Unnecessary Accounts",detail:"Customers scan and browse with no app download, and personal apps like Spark Life OS store everything strictly on your own device."},{step:"03 · Built for Everyday Use",title:"Simple, Calm & Bilingual",detail:"Clear navigation, English & Tamil support where needed, printable QR standees, and plain-English handover with zero jargon."}],Qi=({children:s,delay:e=0,className:t="",id:r})=>{const o=Re.useRef(null),[l,c]=Re.useState(!1);return Re.useEffect(()=>{const f=o.current;if(!f)return;const h=new IntersectionObserver(p=>{var g;(g=p[0])!=null&&g.isIntersecting&&(c(!0),h.disconnect())},{threshold:.1});return h.observe(f),()=>h.disconnect()},[]),I.jsx("div",{id:r,ref:o,style:{transitionDelay:`${e}ms`},className:`transition-all duration-700 ease-out ${l?"opacity-100 translate-y-0 scale-100":"opacity-0 translate-y-7 scale-[0.98]"} ${t}`,children:s})},oT=()=>{const[s,e]=Re.useState("all"),[t,r]=Re.useState("quantra"),[o,l]=Re.useState("menuza"),[c,f]=Re.useState(null),[h,p]=Re.useState(void 0),[g,x]=Re.useState(void 0),[v,M]=Re.useState(0);Re.useEffect(()=>{const P=()=>{const L=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);M(Math.round(window.scrollY/L*100))};return window.addEventListener("scroll",P,{passive:!0}),()=>window.removeEventListener("scroll",P)},[]);const E=s==="all"?Wa:Wa.filter(P=>P.category===s),R=Wa.find(P=>P.id===t)||Wa[0],_=P=>{var L;f(null),r(P),(L=document.getElementById("live-demo"))==null||L.scrollIntoView({behavior:"smooth"})},y=P=>{var L;f(null),p(P.toLowerCase().includes("quantra")?"Spark Life OS — Private Android App":P.toLowerCase().includes("eventza")?"SeptaEvents — Digital Event Booklet":"SeptaMenu — Digital Flip-Book Menu"),x(`Hi SeptaSpark team — I saw "${P}" and would like to try a preview.`),(L=document.getElementById("contact"))==null||L.scrollIntoView({behavior:"smooth"})},b=P=>{var L;(L=document.getElementById(P))==null||L.scrollIntoView({behavior:"smooth"})};return I.jsxs("div",{className:"min-h-screen bg-[#FFF3EB] text-[#1F1D1B] font-sans selection:bg-[#EA580C] selection:text-white",children:[I.jsx("div",{className:"fixed top-0 left-0 right-0 h-1 z-50 bg-[#FCE2D2]",children:I.jsx("div",{className:"h-full bg-gradient-to-r from-[#EA580C] to-[#FB7185] transition-[width] duration-75",style:{width:`${v}%`}})}),I.jsx("header",{className:"sticky top-0 z-40 bg-[#FFF3EB]/85 backdrop-blur-md border-b border-[#F2D8C7]",children:I.jsxs("div",{className:"max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4",children:[I.jsxs("button",{type:"button",onClick:()=>b("top"),className:"flex items-center gap-2.5 font-extrabold text-lg tracking-tight text-[#1F1D1B]",children:[I.jsx("img",{src:"./septaspark-logo.jpg",alt:"SeptaSpark logo",className:"w-8 h-8 rounded-xl object-cover object-center bg-[#090d16] shadow-sm border border-[#EED6C8]"}),I.jsx("span",{children:"SeptaSpark Technologies"})]}),I.jsxs("nav",{className:"hidden md:flex items-center gap-7 text-sm font-medium text-[#5A4D46]",children:[I.jsx("button",{type:"button",onClick:()=>b("services"),className:"hover:text-[#EA580C] transition-colors",children:"What We Build"}),I.jsx("button",{type:"button",onClick:()=>b("showcase"),className:"hover:text-[#EA580C] transition-colors",children:"Our 3 Products"}),I.jsx("button",{type:"button",onClick:()=>b("live-demo"),className:"hover:text-[#EA580C] transition-colors",children:"Try Live Demos"}),I.jsx("button",{type:"button",onClick:()=>b("process"),className:"hover:text-[#EA580C] transition-colors",children:"How We Work"})]}),I.jsx("div",{className:"flex items-center gap-2.5",children:I.jsx("button",{type:"button",onClick:()=>b("contact"),className:"px-4 py-2.5 rounded-full bg-[#1F1D1B] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm",children:"Get a Free Demo"})})]})}),I.jsxs("section",{id:"top",className:"relative overflow-hidden bg-[#FFF3EB]",children:[I.jsx(X1,{}),I.jsx("div",{className:"relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-20 sm:pt-24 sm:pb-28",children:I.jsxs("div",{className:"max-w-2xl space-y-6",children:[I.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur border border-[#F2D5C4] text-xs font-semibold text-[#C2410C] shadow-sm",children:[I.jsx("span",{className:"w-2 h-2 rounded-full bg-[#EA580C] animate-pulse"}),I.jsx("span",{children:"SeptaSpark Technologies · Spark Life OS · SeptaMenu · SeptaEvents"})]}),I.jsx("h1",{className:"text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#1F1D1B]",children:"Empowering a Smarter World with Calm Software."}),I.jsxs("p",{className:"text-lg sm:text-xl text-[#5A4D46] leading-relaxed",children:["Practical, privacy-first apps built for real life: offline personal finance, tactile bilingual QR menus, and seamless digital event booklets."," ",I.jsx("strong",{className:"text-[#1F1D1B]",children:"Inspect a working preview before you commit."})]}),I.jsxs("div",{className:"flex flex-wrap items-center gap-3.5 pt-2",children:[I.jsxs("button",{type:"button",onClick:()=>b("contact"),className:"inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold shadow-md shadow-orange-500/20 transition-all hover:-translate-y-0.5",children:[I.jsx("span",{children:"Request a Custom Preview"}),I.jsx(yg,{className:"w-4 h-4"})]}),I.jsxs("button",{type:"button",onClick:()=>b("showcase"),className:"inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/90 hover:bg-white border border-[#EED6C8] text-[#1F1D1B] text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5",children:[I.jsx(F0,{className:"w-4 h-4 text-[#EA580C]"}),I.jsx("span",{children:"Explore Real Examples"})]})]}),I.jsxs("div",{className:"pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#6B5E57]",children:[I.jsxs("span",{className:"flex items-center gap-1.5",children:[I.jsx(es,{className:"w-4 h-4 text-[#EA580C]"})," Working preview before payment"]}),I.jsxs("span",{className:"flex items-center gap-1.5",children:[I.jsx(es,{className:"w-4 h-4 text-[#EA580C]"})," Plain-English handover & support"]}),I.jsxs("span",{className:"flex items-center gap-1.5",children:[I.jsx(es,{className:"w-4 h-4 text-[#EA580C]"})," 100% transparent code & ownership"]})]})]})})]}),I.jsx("section",{id:"services",className:"bg-white border-y border-[#F2E4DA] py-20",children:I.jsxs("div",{className:"max-w-6xl mx-auto px-6 space-y-16",children:[I.jsx(Qi,{className:"rounded-3xl bg-[#FFF9F5] border border-[#F2DFD3] p-6 sm:p-8 shadow-sm",children:I.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",children:[I.jsxs("div",{className:"lg:col-span-6 space-y-4",children:[I.jsxs("div",{className:"inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#EA580C]",children:[I.jsx(K1,{className:"w-4 h-4"}),I.jsx("span",{children:"Interactive Fit Finder · 30 Seconds"})]}),I.jsx("h2",{className:"text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1F1D1B]",children:"What are you trying to solve right now?"}),I.jsx("div",{className:"space-y-2",children:xd.map(P=>I.jsxs("button",{type:"button",onClick:()=>l(P.id),className:`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold border transition-all flex items-center justify-between gap-2 ${o===P.id?"bg-[#EA580C] border-[#EA580C] text-white shadow-sm":"bg-white border-[#EED6C8] text-[#1F1D1B] hover:border-[#EA580C]"}`,children:[I.jsx("span",{children:P.label}),I.jsx(yg,{className:"w-4 h-4 shrink-0"})]},P.id))})]}),(()=>{const P=xd.find(L=>L.id===o)||xd[0];return I.jsxs("div",{className:"lg:col-span-6 rounded-2xl bg-white border border-[#F2D5C4] p-6 space-y-4 shadow-sm",children:[I.jsxs("div",{className:"text-xs font-bold uppercase tracking-wider text-[#EA580C]",children:["Recommended Approach • ",P.timeline]}),I.jsx("h3",{className:"text-xl font-extrabold text-[#1F1D1B]",children:P.scope}),I.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:P.reply}),I.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[I.jsx("button",{type:"button",onClick:()=>_(P.demoId),className:"px-4 py-2.5 rounded-full bg-[#FFE8D9] hover:bg-[#EA580C] text-[#9A3412] hover:text-white text-xs font-bold transition-colors",children:"Try Matching Demo"}),I.jsx("button",{type:"button",onClick:()=>{p(P.scope),x(`Hi SeptaSpark team — we selected "${P.label}" and would like a preview.`),b("contact")},className:"px-5 py-2.5 rounded-full bg-[#1F1D1B] hover:bg-[#EA580C] text-white text-xs font-bold transition-colors",children:"Ask Our Team →"})]})]})})()]})}),I.jsxs("div",{children:[I.jsxs(Qi,{className:"max-w-2xl mb-10 space-y-2",children:[I.jsx("div",{className:"text-xs font-bold uppercase tracking-widest text-[#EA580C]",children:"What We Can Build For You"}),I.jsx("h2",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight",children:"Simple, reliable solutions for everyday business bottlenecks."})]}),I.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[{id:"quantra",icon:pf,title:"Spark Life OS",text:"Offline-first Android companion for personal finance, workouts, and wellness—100% private on your phone with optional Drive backup."},{id:"menuza",icon:I0,title:"SeptaMenu",text:"Bilingual EN/TA flip-book QR menu for restaurants & cafes with printable table stickers, card scanning, and WhatsApp order requests."},{id:"eventza",icon:U0,title:"SeptaEvents",text:"Digital event & wedding booklet bringing schedules, venue pins, meal menus, and guest updates into one clean QR scan."}].map((P,L)=>I.jsx(Qi,{delay:L*100,children:I.jsxs("div",{onClick:()=>_(P.id),className:"cursor-pointer h-full rounded-2xl bg-[#FFF9F5] border border-[#F2DFD3] p-7 space-y-3 hover:shadow-md hover:border-[#EA580C]/50 transition-all",children:[I.jsx("div",{className:"w-11 h-11 rounded-xl bg-[#FFE8D9] text-[#EA580C] flex items-center justify-center",children:I.jsx(P.icon,{className:"w-5 h-5"})}),I.jsx("h3",{className:"text-xl font-bold text-[#1F1D1B]",children:P.title}),I.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:P.text}),I.jsx("div",{className:"pt-2 text-xs font-bold text-[#EA580C]",children:"Try Interactive Example →"})]})},P.title))})]})]})}),I.jsx("section",{id:"showcase",className:"bg-[#FFF3EB] py-20",children:I.jsxs("div",{className:"max-w-6xl mx-auto px-6 space-y-10",children:[I.jsxs(Qi,{className:"flex flex-wrap items-end justify-between gap-4",children:[I.jsxs("div",{className:"max-w-xl space-y-2",children:[I.jsx("div",{className:"text-xs font-bold uppercase tracking-widest text-[#EA580C]",children:"January 2027 Launch Lineup"}),I.jsx("h2",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight",children:"Three flagship builds—ready to explore."})]}),I.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"all",label:"All 3 Products"},{id:"personal",label:"Personal & Finance"},{id:"business",label:"Hospitality & Events"}].map(P=>I.jsx("button",{type:"button",onClick:()=>e(P.id),className:`px-4 py-2 rounded-full text-xs font-bold transition-all ${s===P.id?"bg-[#EA580C] text-white shadow-sm":"bg-white text-[#5A4D46] border border-[#EED6C8] hover:border-[#EA580C]"}`,children:P.label},P.id))})]}),I.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",children:E.map((P,L)=>I.jsx(Qi,{delay:L%3*90,children:I.jsxs("article",{className:"h-full rounded-2xl bg-white border border-[#F2DFD3] p-6 flex flex-col justify-between shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300",children:[I.jsxs("div",{className:"space-y-3",children:[I.jsx("div",{className:"text-[11px] font-bold uppercase tracking-wider text-[#EA580C]",children:P.sourceLabel}),I.jsx("h3",{className:"text-xl font-extrabold text-[#1F1D1B]",children:P.name}),I.jsx("div",{className:"text-xs font-semibold text-[#9A3412] bg-[#FFF3EB] px-3 py-1.5 rounded-lg inline-block",children:P.plainBenefit}),I.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:P.description})]}),I.jsxs("div",{className:"pt-4 mt-5 border-t border-[#F7EAE1] flex items-center justify-between gap-2",children:[I.jsxs("span",{className:"text-xs font-semibold text-[#1F1D1B] flex items-center gap-1",children:[I.jsx(es,{className:"w-3.5 h-3.5 text-emerald-600 shrink-0"}),P.realOutcome]}),I.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[I.jsx("button",{type:"button",onClick:()=>_(P.id),className:"px-3 py-1.5 rounded-full bg-[#FFE8D9] hover:bg-[#EA580C] text-[#9A3412] hover:text-white text-xs font-bold transition-colors",children:"Try Preview"}),I.jsxs("button",{type:"button",onClick:()=>f(P),className:"text-xs font-bold text-[#5A4D46] hover:text-[#EA580C] inline-flex items-center gap-0.5",children:["Details ",I.jsx(Mg,{className:"w-3.5 h-3.5"})]})]})]})]})},P.id))})]})}),I.jsx("section",{id:"live-demo",className:"bg-white border-y border-[#F2E4DA] py-20",children:I.jsxs("div",{className:"max-w-6xl mx-auto px-6 space-y-16",children:[I.jsxs(Qi,{className:"space-y-6",children:[I.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-4",children:[I.jsxs("div",{children:[I.jsx("div",{className:"text-xs font-bold uppercase tracking-widest text-[#EA580C] mb-1",children:"Interactive Sandbox"}),I.jsx("h2",{className:"text-3xl font-extrabold tracking-tight",children:"See how our tools work before we build yours"})]}),I.jsx("div",{className:"flex flex-wrap gap-2",children:Wa.map(P=>I.jsx("button",{type:"button",onClick:()=>r(P.id),className:`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${t===P.id?"bg-[#1F1D1B] text-white":"bg-[#FFF3EB] text-[#5A4D46] hover:bg-[#FFE4D1]"}`,children:P.name},P.id))})]}),I.jsx(iT,{slug:R.id,name:R.name,onRequestSimilar:y})]}),I.jsxs(Qi,{id:"process",className:"space-y-8 pt-4",children:[I.jsxs("div",{className:"max-w-2xl",children:[I.jsx("div",{className:"text-xs font-bold uppercase tracking-widest text-[#EA580C] mb-1",children:"Why Teams Work With Us"}),I.jsx("h2",{className:"text-3xl font-extrabold tracking-tight",children:"Reliable delivery, full ownership, and working proof first."})]}),I.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:aT.map(P=>I.jsxs("div",{className:"rounded-2xl bg-[#FFF9F5] border border-[#F2DFD3] p-6 flex flex-col justify-between space-y-3",children:[I.jsxs("div",{className:"flex items-center justify-between",children:[I.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#EA580C]",children:P.step}),I.jsx(pf,{className:"w-4 h-4 text-[#EA580C]"})]}),I.jsx("h3",{className:"text-lg font-extrabold text-[#1F1D1B]",children:P.title}),I.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:P.detail})]},P.step))})]})]})}),I.jsx("section",{id:"contact",className:"bg-[#FFE8D9] py-20",children:I.jsxs("div",{className:"max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start",children:[I.jsxs(Qi,{className:"lg:col-span-5 space-y-4",children:[I.jsxs("div",{className:"text-xs font-bold uppercase tracking-widest text-[#C2410C] flex items-center gap-1.5",children:[I.jsx(eT,{className:"w-4 h-4"}),I.jsx("span",{children:"Direct Team Connection"})]}),I.jsx("h2",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1F1D1B]",children:"Talk directly with the builders—no middlemen."}),I.jsxs("p",{className:"text-base text-[#5A4D46] leading-relaxed",children:["Interested in ",I.jsx("strong",{children:"Spark Life OS"}),", ",I.jsx("strong",{children:"SeptaMenu"}),", or ",I.jsx("strong",{children:"SeptaEvents"}),"? Send a note to ",I.jsx("strong",{children:"septasparktechnology@gmail.com"})," and we'll share a focused preview tailored for your use case."]}),I.jsxs("div",{className:"pt-2 space-y-1.5 text-sm text-[#5A4D46]",children:[I.jsxs("div",{children:[I.jsx("strong",{children:"Email:"})," ",I.jsx("a",{href:"mailto:septasparktechnology@gmail.com",className:"text-[#EA580C] hover:underline",children:"septasparktechnology@gmail.com"})]}),I.jsxs("div",{children:[I.jsx("strong",{children:"GitHub Hub:"})," ",I.jsx("a",{href:"https://github.com/SeptaSpark",target:"_blank",rel:"noreferrer",className:"text-[#EA580C] hover:underline",children:"github.com/SeptaSpark"})]}),I.jsxs("div",{children:[I.jsx("strong",{children:"Instagram:"})," ",I.jsx("a",{href:"https://www.instagram.com/septaspark/",target:"_blank",rel:"noreferrer",className:"text-[#EA580C] hover:underline",children:"@septaspark"})]}),I.jsxs("div",{children:[I.jsx("strong",{children:"LinkedIn:"})," ",I.jsx("a",{href:"https://www.linkedin.com/in/septaspark-undefined-a63b31459/",target:"_blank",rel:"noreferrer",className:"text-[#EA580C] hover:underline",children:"SeptaSpark on LinkedIn"})]})]}),I.jsxs("div",{className:"pt-2 flex items-center gap-3",children:[I.jsx("img",{src:"./septaspark-logo.jpg",alt:"SeptaSpark",className:"w-11 h-11 rounded-xl object-cover bg-[#090d16] border border-[#EED6C8]"}),I.jsxs("div",{className:"text-xs text-[#5A4D46] leading-snug",children:[I.jsx("strong",{className:"text-[#1F1D1B] block text-sm",children:"SeptaSpark Technologies"}),"Empowering a Smarter World with Intelligent Solutions"]})]})]}),I.jsx(Qi,{delay:100,className:"lg:col-span-7",children:I.jsx(sT,{presetScope:h,presetMessage:g})})]})}),I.jsx("footer",{className:"bg-white border-t border-[#F2E4DA] py-8",children:I.jsxs("div",{className:"max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B5E57]",children:[I.jsxs("div",{className:"flex items-center gap-2",children:[I.jsx("img",{src:"./septaspark-logo.jpg",alt:"SeptaSpark",className:"w-5 h-5 rounded-md object-cover bg-[#090d16]"}),I.jsx("span",{children:"© 2027 SeptaSpark Technologies · Built with React & Three.js"})]}),I.jsxs("div",{className:"flex flex-wrap items-center gap-5",children:[I.jsx("button",{type:"button",onClick:()=>b("services"),className:"hover:text-[#EA580C]",children:"Products"}),I.jsx("button",{type:"button",onClick:()=>b("showcase"),className:"hover:text-[#EA580C]",children:"Showcase"}),I.jsx("button",{type:"button",onClick:()=>b("live-demo"),className:"hover:text-[#EA580C]",children:"Live Demos"}),I.jsx("a",{href:"https://www.instagram.com/septaspark/",target:"_blank",rel:"noreferrer",className:"hover:text-[#EA580C]",children:"Instagram"}),I.jsx("a",{href:"https://www.linkedin.com/in/septaspark-undefined-a63b31459/",target:"_blank",rel:"noreferrer",className:"hover:text-[#EA580C]",children:"LinkedIn"}),I.jsx("a",{href:"https://github.com/SeptaSpark",target:"_blank",rel:"noreferrer",className:"hover:text-[#EA580C]",children:"SeptaSpark GitHub"}),I.jsx("a",{href:"mailto:septasparktechnology@gmail.com",className:"hover:text-[#EA580C]",children:"septasparktechnology@gmail.com"})]})]})}),c&&I.jsx("div",{className:"fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4",onClick:()=>f(null),children:I.jsxs("div",{className:"bg-white border border-[#F2D5C4] rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-5 relative",onClick:P=>P.stopPropagation(),children:[I.jsx("button",{type:"button",onClick:()=>f(null),"aria-label":"Close details",className:"absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FFF3EB] hover:bg-[#FFE4D1] flex items-center justify-center text-[#1F1D1B]",children:I.jsx(nT,{className:"w-4 h-4"})}),I.jsxs("div",{className:"space-y-2 pr-8",children:[I.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-[#EA580C]",children:c.sourceLabel}),I.jsx("h3",{className:"text-2xl font-extrabold text-[#1F1D1B]",children:c.name}),I.jsx("div",{className:"text-xs font-semibold text-[#9A3412] bg-[#FFF3EB] px-3 py-1.5 rounded-lg inline-block",children:c.plainBenefit})]}),I.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:c.description}),I.jsxs("div",{className:"p-4 rounded-xl bg-[#FFF9F5] border border-[#F2DFD3] text-xs space-y-1.5",children:[I.jsx("div",{className:"font-bold text-[#1F1D1B]",children:"Key Outcome:"}),I.jsxs("div",{className:"flex items-center gap-1.5 text-emerald-700 font-semibold",children:[I.jsx(es,{className:"w-4 h-4 shrink-0"}),I.jsx("span",{children:c.realOutcome})]})]}),I.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[I.jsx("button",{type:"button",onClick:()=>_(c.id),className:"px-4 py-2.5 rounded-full bg-[#FFE8D9] hover:bg-[#EA580C] text-[#9A3412] hover:text-white text-xs font-bold transition-colors",children:"Try Live Sandbox"}),I.jsx("button",{type:"button",onClick:()=>y(c.name),className:"px-5 py-2.5 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors",children:"Build Similar for My Business"}),I.jsxs("a",{href:c.linkUrl,target:"_blank",rel:"noreferrer",className:"ml-auto inline-flex items-center gap-1 text-xs font-bold text-[#5A4D46] hover:text-[#EA580C]",children:["External Link ",I.jsx(Mg,{className:"w-3.5 h-3.5"})]})]})]})})]})},lT=()=>I.jsxs(I.Fragment,{children:[I.jsx(Sx,{}),I.jsxs(gx,{children:[I.jsx(yd,{path:"/",element:I.jsx(oT,{})}),I.jsx(yd,{path:"*",element:I.jsx(px,{to:"/",replace:!0})})]})]});T_.createRoot(document.getElementById("root")).render(I.jsx(wg.StrictMode,{children:I.jsx(xx,{children:I.jsx(lT,{})})}));
